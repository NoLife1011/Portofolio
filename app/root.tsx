import type { ReactNode } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
} from "react-router";
import "./styles/index.css";
import { Navbar } from "~/components/layout/Navbar";
import { Footer } from "~/components/layout/Footer";
import { RouteFocus } from "~/components/layout/RouteFocus";
import { NotFound } from "~/components/layout/NotFound";
import { site } from "~/content/site";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Indexing is enabled only as part of the approved release configuration. */}
        <meta
          name="robots"
          content={site.indexable ? "index, follow" : "noindex, nofollow"}
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function HydrateFallback() {
  return <main>Memuat aplikasi pengembangan…</main>;
}

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Lewati ke konten utama
      </a>
      <Navbar />
      <RouteFocus />
      <Outlet />
      <Footer />
    </>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />;
  return (
    <main id="main-content" tabIndex={-1} className="p-6">
      <h1>Halaman belum dapat dimuat</h1>
      <p>
        Silakan muat ulang halaman atau{" "}
        <a href="/" className="text-link underline">
          kembali ke beranda
        </a>
        .
      </p>
    </main>
  );
}
