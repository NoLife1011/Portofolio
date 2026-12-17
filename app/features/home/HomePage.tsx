import { Container } from "~/components/layout/Container";
import { HeroSection } from "./sections/HeroSection";
import { DevelopmentSections } from "./sections/DevelopmentSections";
import { FoundationPreview } from "./FoundationPreview";
import { ProjectsSection } from "~/features/projects/components/ProjectsSection";
import { ContactSection } from "~/features/contact/components/ContactSection";
import { site } from "~/content/site";
import { profile } from "~/content/profile";
import { profileStructuredData, serializeStructuredData } from "~/lib/seo";

export function HomePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-canvas text-content"
    >
      <Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData(
              profileStructuredData(profile.name, profile.role, site.origin),
            ),
          }}
        />
        {import.meta.env.DEV && (
          <p className="development-notice text-xs text-muted">
            Pratinjau desktop · konten bertanda draf dan placeholder menunggu
            data asli.
          </p>
        )}
        <HeroSection />
        <ProjectsSection featuredOnly />
        {import.meta.env.DEV && (
          <>
            <div className="home-sections">
              <DevelopmentSections />
            </div>
            <details className="my-12 border-t border-subtle pt-6">
              <summary className="cursor-pointer text-sm text-link">
                Lihat komponen dasar
              </summary>
              <FoundationPreview />
            </details>
          </>
        )}
        {!import.meta.env.DEV && (
          <>
            <ProjectsSection />
            <ContactSection />
          </>
        )}
      </Container>
    </main>
  );
}
