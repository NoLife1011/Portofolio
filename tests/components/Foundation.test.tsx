// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button, ButtonLink } from "~/components/ui/Button";
import { IconButton } from "~/components/ui/IconButton";
import { Input } from "~/components/ui/Input";
import { Textarea } from "~/components/ui/Textarea";
import { Alert } from "~/components/ui/Alert";

afterEach(cleanup);

describe("Design foundation behavior", () => {
  it("blocks disabled and loading actions and preserves navigation semantics", () => {
    const action = vi.fn();
    render(
      <>
        <Button disabled onClick={action}>
          Belum tersedia
        </Button>
        <Button loading onClick={action}>
          Kirim
        </Button>
        <ButtonLink href="#example">Lihat contoh</ButtonLink>
      </>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Belum tersedia" }));
    fireEvent.click(screen.getByRole("button", { name: "Sedang memproses…" }));
    expect(action).not.toHaveBeenCalled();
    expect(
      screen.getByRole("button", { name: "Sedang memproses…" }),
    ).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("link", { name: "Lihat contoh" })).toHaveAttribute(
      "href",
      "#example",
    );
  });

  it("associates generated labels and error descriptions with distinct fields", () => {
    render(
      <>
        <Input label="Nama" hint="Isi nama" />
        <Input label="Email" error="Email tidak valid" />
        <Textarea label="Pesan" error="Pesan diperlukan" />
      </>,
    );
    const email = screen.getByRole("textbox", { name: "Email" });
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAccessibleDescription("Email tidak valid");
    expect(
      screen.getByRole("textbox", { name: "Nama" }),
    ).toHaveAccessibleDescription("Isi nama");
    expect(
      screen.getByRole("textbox", { name: "Pesan" }),
    ).toHaveAccessibleDescription("Pesan diperlukan");
  });

  it("names icon controls and announces errors", () => {
    const action = vi.fn();
    render(
      <>
        <IconButton label="Buka menu" onClick={action}>
          <span>+</span>
        </IconButton>
        <Alert tone="error">Terjadi kesalahan</Alert>
      </>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Buka menu" }));
    expect(action).toHaveBeenCalledOnce();
    expect(screen.getByRole("alert")).toHaveTextContent("Terjadi kesalahan");
  });
});
