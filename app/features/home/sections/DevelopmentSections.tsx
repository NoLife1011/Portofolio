import { useState } from "react";
import { ArrowUpRight, Code2, Layers3, Wrench } from "lucide-react";
import { BentoGrid } from "~/components/layout/BentoGrid";
import { Section } from "~/components/layout/Section";
import { SectionHeading } from "~/components/layout/SectionHeading";
import { Card } from "~/components/ui/Card";
import { Button } from "~/components/ui/Button";
import { Tag } from "~/components/ui/Tag";
import { ContactSection } from "~/features/contact/components/ContactSection";
import { publishedProjects } from "~/content/projects";
import { ProjectsSection } from "~/features/projects/components/ProjectsSection";

const previews = ["Tampilan utama", "Komponen", "Interaksi"];
const categories = [
  { title: "Dasar Web", icon: Code2 },
  { title: "Komponen & Interaksi", icon: Layers3 },
  { title: "Alat Pengembangan", icon: Wrench },
];

function PreviewArtwork({ view = 0 }: { view?: number }) {
  return (
    <div className="preview-art" data-view={view} aria-hidden="true">
      <div className="preview-window">
        <div className="preview-toolbar">
          <span />
          <span />
          <span />
        </div>
        <div className="preview-content">
          <div className="preview-sidebar" />
          <div className="preview-panels">
            <div />
            <div />
            <div />
            <div />
          </div>
        </div>
      </div>
    </div>
  );
}

// Development placeholders are removed from static builds by the route guard.
export function DevelopmentSections() {
  const [preview, setPreview] = useState(0);
  return (
    <>
      {!publishedProjects.some((project) => project.featured) && (
        <Section aria-labelledby="featured-title" className="home-featured">
          <SectionHeading
            id="featured-title"
            title="Ruang untuk karya unggulan."
            description="Pratinjau sementara. Screenshot dan informasi proyek asli menyusul."
          />
          <BentoGrid>
            <Card variant="project" className="col-span-4 p-0! lg:col-span-8">
              <PreviewArtwork view={preview} />
              <div className="space-y-2 p-[var(--card-padding)]">
                <Tag>Placeholder</Tag>
                <h3>{previews[preview]}</h3>
                <p className="text-sm text-secondary">
                  Ilustrasi tata letak untuk pemeriksaan tampilan.
                </p>
              </div>
            </Card>
            <div
              className="col-span-4 flex flex-col gap-4"
              aria-label="Pilihan pratinjau"
              role="group"
            >
              {previews.map((label, index) => (
                <button
                  type="button"
                  key={label}
                  aria-pressed={preview === index}
                  onClick={() => setPreview(index)}
                  className="preview-choice rounded-project border border-functional bg-surface p-6 text-left text-content aria-pressed:bg-elevated"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="font-heading font-semibold">{label}</span>
                    <span aria-hidden="true">
                      {preview === index ? "✓" : "+"}
                    </span>
                  </span>
                  <span className="mt-2 block text-sm text-secondary">
                    {preview === index
                      ? "Sedang ditampilkan"
                      : "Lihat pratinjau"}
                  </span>
                </button>
              ))}
            </div>
          </BentoGrid>
        </Section>
      )}
      <Section id="tentang" tabIndex={-1} aria-labelledby="about-title">
        <SectionHeading id="about-title" title="Sedikit tentang saya." />
        <BentoGrid className="items-stretch">
          <Card className="col-span-4 space-y-6 lg:col-span-7">
            <Tag>Draf bio · perlu konfirmasi</Tag>
            <p className="max-w-prose text-secondary">
              Saya sedang mengembangkan kemampuan di bidang frontend dengan
              fokus pada tata letak responsif, komponen antarmuka, dan interaksi
              web. Portofolio ini menjadi tempat saya membagikan proyek serta
              proses belajar saya.
            </p>
          </Card>
          <Card className="photo-placeholder col-span-4 flex items-center justify-center lg:col-span-5">
            <p className="text-sm text-secondary">
              Foto atau avatar akan ditambahkan.
            </p>
          </Card>
        </BentoGrid>
      </Section>
      <Section id="keahlian" tabIndex={-1} aria-labelledby="skills-title">
        <SectionHeading
          id="skills-title"
          title="Keahlian & alat pengembangan."
          description="Kategori sementara. Daftar kemampuan menunggu konfirmasi."
        />
        <BentoGrid>
          {categories.map(({ title, icon: Icon }) => (
            <Card key={title} variant="skill" className="col-span-4 space-y-5">
              <Icon size={24} className="text-link" aria-hidden="true" />
              <h3>{title}</h3>
              <p className="text-sm text-secondary">
                Kemampuan yang sudah dipelajari akan ditambahkan di sini.
              </p>
            </Card>
          ))}
        </BentoGrid>
      </Section>
      <Section aria-labelledby="journey-title">
        <SectionHeading id="journey-title" title="Perjalanan belajar." />
        <div className="journey-placeholder">
          <p className="text-secondary">
            Riwayat belajar dan pengalaman akan ditambahkan setelah
            dikonfirmasi.
          </p>
        </div>
      </Section>
      {!publishedProjects.length && (
        <Section id="karya" tabIndex={-1} aria-labelledby="projects-title">
          <SectionHeading
            id="projects-title"
            title="Karya"
            description="Tiga ruang untuk proyek asli. Konten dan gambar akan ditambahkan."
          />
          <BentoGrid>
            {[1, 2, 3].map((number) => (
              <Card key={number} variant="project" className="col-span-4 p-0!">
                <PreviewArtwork view={number - 1} />
                <div className="space-y-4 p-[var(--card-padding)]">
                  <Tag>Placeholder</Tag>
                  <h3>Proyek 0{number}</h3>
                  <p className="text-sm text-secondary">
                    Konten dan gambar proyek akan ditambahkan.
                  </p>
                  <Button variant="secondary" disabled>
                    Detail belum tersedia{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </Card>
            ))}
          </BentoGrid>
        </Section>
      )}
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
