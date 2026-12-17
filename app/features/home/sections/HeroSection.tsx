import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "~/content/profile";
import { ButtonLink } from "~/components/ui/Button";
import { BentoGrid } from "~/components/layout/BentoGrid";
import { publishedProjects } from "~/content/projects";

export function HeroSection() {
  return (
    <section
      id="beranda"
      tabIndex={-1}
      aria-labelledby="home-title"
      className="home-hero"
    >
      <BentoGrid className="items-center">
        <div className="col-span-4 space-y-6 lg:col-span-7">
          <p className="text-sm font-medium text-link">Portofolio pribadi</p>
          <h1 id="home-title">
            Halo, saya <br />
            <span>{profile.name}</span>
          </h1>
          <p className="font-heading text-2xl font-semibold text-content">
            {profile.role}
          </p>
          {import.meta.env.DEV && (
            <>
              <p className="max-w-prose text-secondary">
                Saya berfokus membangun antarmuka web yang responsif, nyaman
                digunakan, dan memiliki interaksi yang rapi.
              </p>
              <p className="text-xs text-muted">
                Deskripsi sementara untuk review.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink href="/#karya">
                  Lihat Karya <ArrowDown size={18} aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/#kontak" variant="secondary">
                  Hubungi Saya <ArrowUpRight size={18} aria-hidden="true" />
                </ButtonLink>
              </div>
            </>
          )}
          {!import.meta.env.DEV && publishedProjects.length > 0 && (
            <div>
              <ButtonLink href="/#karya">
                Lihat Karya <ArrowDown size={18} aria-hidden="true" />
              </ButtonLink>
            </div>
          )}
        </div>
        <div className="hero-art col-span-4 lg:col-span-5" aria-hidden="true">
          <div className="hero-moon" />
          <div className="hero-horizon" />
          <div className="hero-figure">
            <div className="figure-head" />
            <div className="figure-body" />
          </div>
          <div className="hero-brush" />
        </div>
      </BentoGrid>
    </section>
  );
}
