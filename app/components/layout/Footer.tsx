import { Link } from "react-router";
import { Orbit } from "lucide-react";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="space-footer border-t border-subtle py-6 text-sm text-secondary">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-2">
            <Orbit
              size={18}
              aria-hidden="true"
              className="shrink-0 text-link"
            />
            Farrel R P · Frontend Developer
          </p>
          <Link
            to="/#beranda"
            className="inline-flex min-h-11 items-center text-link underline underline-offset-4"
          >
            Kembali ke beranda
          </Link>
        </div>
      </Container>
    </footer>
  );
}
