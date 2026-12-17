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
import { ContactForm } from "~/features/contact/components/ContactForm";
import type { ContactResult } from "~/features/contact/contact.types";

afterEach(cleanup);
function fill() {
  fireEvent.change(screen.getByLabelText("Nama"), {
    target: { value: "Farrel" },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "qa@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Pesan"), {
    target: { value: "Pesan pengujian lokal." },
  });
}
describe("Contact form behavior", () => {
  it("disables sending when no provider is configured", () => {
    render(<ContactForm />);
    expect(screen.getByRole("button", { name: "Kirim Pesan" })).toBeDisabled();
  });
  it("focuses the first invalid field without sending", () => {
    const submit = vi.fn();
    render(<ContactForm submit={submit} />);
    fireEvent.submit(screen.getByRole("form"));
    expect(screen.getByLabelText("Nama")).toHaveFocus();
    expect(screen.getByLabelText("Nama")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(submit).not.toHaveBeenCalled();
  });
  it("locks concurrent submissions and resets input only after success", async () => {
    let finish!: (result: ContactResult) => void;
    const submit = vi.fn(
      () =>
        new Promise<ContactResult>((resolve) => {
          finish = resolve;
        }),
    );
    render(<ContactForm submit={submit} />);
    fill();
    fireEvent.submit(screen.getByRole("form"));
    fireEvent.submit(screen.getByRole("form"));
    await waitFor(() => expect(submit).toHaveBeenCalledTimes(1));
    expect(screen.getByLabelText("Nama")).toHaveValue("Farrel");
    finish({ status: "success" });
    await waitFor(() => expect(screen.getByLabelText("Nama")).toHaveValue(""));
  });
  it("retains input after errors and blocks the honeypot", async () => {
    const submit = vi.fn(async (): Promise<ContactResult> => ({
      status: "error",
      message: "Pengujian error",
    }));
    render(<ContactForm submit={submit} />);
    fill();
    fireEvent.submit(screen.getByRole("form"));
    await screen.findByText("Pengujian error");
    expect(screen.getByLabelText("Pesan")).toHaveValue(
      "Pesan pengujian lokal.",
    );
    fireEvent.change(screen.getByLabelText("Biarkan kosong"), {
      target: { value: "bot" },
    });
    fireEvent.submit(screen.getByRole("form"));
    expect(submit).toHaveBeenCalledTimes(1);
  });
});
