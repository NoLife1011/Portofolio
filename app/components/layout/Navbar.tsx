import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, Orbit, X } from "lucide-react";
import { navigation } from "~/content/navigation";
import { IconButton } from "~/components/ui/IconButton";
import { Container } from "./Container";

export function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("beranda");
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (location.pathname !== "/") return;
    const sections = navigation.map((item) => document.getElementById(item.id));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-96px 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => {
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu() {
    setOpen(false);
  }

  const items = navigation.map((item) => (
    <Link
      key={item.id}
      to={item.href}
      onClick={() => {
        closeMenu();
        setActive(item.id);
      }}
      aria-current={
        location.pathname === "/" && active === item.id ? "location" : undefined
      }
      className="flex min-h-11 items-center rounded-input px-4 text-base text-secondary underline-offset-8 hover:text-content aria-[current=location]:font-semibold aria-[current=location]:text-content aria-[current=location]:underline md:text-sm"
    >
      {item.label}
    </Link>
  ));

  return (
    <header
      className="sticky top-4 z-20 mb-4"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          closeMenu();
          trigger.current?.focus();
        }
      }}
    >
      <Container>
        <div className="rounded-editorial border border-subtle bg-surface p-2 md:rounded-full">
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/#beranda"
              className="flex min-h-11 items-center rounded-input px-4 font-heading font-bold"
              onClick={closeMenu}
            >
              <Orbit
                size={21}
                aria-hidden="true"
                className="mr-2 hidden shrink-0 text-link sm:block"
              />
              Farrel R P
            </Link>
            <nav
              aria-label="Navigasi utama"
              className="hidden items-center gap-1 md:flex"
            >
              {items}
            </nav>
            <div className="md:hidden">
              <IconButton
                ref={trigger}
                label={open ? "Tutup menu" : "Buka menu"}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                onClick={() => setOpen(!open)}
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </IconButton>
            </div>
          </div>
          <nav
            id="mobile-navigation"
            aria-label="Navigasi mobile"
            hidden={!open}
            className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain border-t border-subtle p-2 md:hidden"
          >
            {items}
          </nav>
        </div>
      </Container>
    </header>
  );
}
