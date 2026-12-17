import { Link } from "react-router";
import { Container } from "./Container";

export function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-[60vh] py-[var(--section-space)]"
    >
      <Container>
        <div className="max-w-prose space-y-6">
          <h1>Halaman tidak ditemukan</h1>
          <p className="text-secondary">
            Alamat ini belum tersedia. Silakan kembali ke beranda.
          </p>
          <Link
            to="/#beranda"
            className="inline-flex min-h-11 items-center text-link underline underline-offset-4"
          >
            Kembali ke beranda
          </Link>
        </div>
      </Container>
    </main>
  );
}
