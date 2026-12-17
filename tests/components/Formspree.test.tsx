// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FormspreeContactForm } from "~/features/contact/components/FormspreeContactForm";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
function fillAndSubmit() {
  fireEvent.change(screen.getByLabelText("Nama"), {
    target: { value: "Pengujian" },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "qa@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Pesan"), {
    target: { value: "Pesan pengujian dengan jaringan mock." },
  });
  fireEvent.submit(screen.getByRole("form"));
}
describe("Installed Formspree SDK adapter", () => {
  it("sends via the SDK and clears values only after provider confirmation", async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ next: "/" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<FormspreeContactForm formId="qatest" />);
    fillAndSubmit();
    await screen.findByText(/Pesan berhasil diterima layanan/);
    expect(screen.getByLabelText("Nama")).toHaveValue("");
    expect(fetchMock.mock.calls.length).toBe(1);
  });
  it("maps server validation to Indonesian field errors and preserves values", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              errors: [
                { field: "email", code: "TYPE_EMAIL", message: "invalid" },
              ],
            }),
            { status: 422, headers: { "Content-Type": "application/json" } },
          ),
      ),
    );
    render(<FormspreeContactForm formId="qatest" />);
    fillAndSubmit();
    await waitFor(() =>
      expect(screen.getByLabelText("Email")).toHaveAttribute(
        "aria-invalid",
        "true",
      ),
    );
    expect(screen.getByLabelText("Nama")).toHaveValue("Pengujian");
  });
  it("handles inactive forms without reporting success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              errors: [{ code: "INACTIVE", message: "inactive" }],
            }),
            { status: 403, headers: { "Content-Type": "application/json" } },
          ),
      ),
    );
    render(<FormspreeContactForm formId="qatest" />);
    fillAndSubmit();
    await screen.findByText(
      "Layanan kontak belum tersedia. Silakan kembali lagi nanti.",
    );
    expect(screen.getByRole("button", { name: "Kirim Pesan" })).toBeDisabled();
  });
  it.each(["rate-limit", "network"])(
    "keeps %s failures uncertain without retries",
    async (mode) => {
      const fetchMock = vi.fn(async () => {
        if (mode === "network") throw new Error("offline");
        return new Response(JSON.stringify({ error: "rate limited" }), {
          status: 429,
          headers: { "Content-Type": "application/json" },
        });
      });
      vi.stubGlobal("fetch", fetchMock);
      render(<FormspreeContactForm formId="qatest" />);
      fillAndSubmit();
      await screen.findByText(/Status pengiriman belum dapat dikonfirmasi/);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(screen.getByLabelText("Nama")).toHaveValue("Pengujian");
    },
  );
});
