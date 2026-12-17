import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button, ButtonLink } from "~/components/ui/Button";
import { IconButton } from "~/components/ui/IconButton";
import { Card } from "~/components/ui/Card";
import { Tag } from "~/components/ui/Tag";
import { Alert } from "~/components/ui/Alert";
import { Input } from "~/components/ui/Input";
import { Textarea } from "~/components/ui/Textarea";
import { Section } from "~/components/layout/Section";
import { SectionHeading } from "~/components/layout/SectionHeading";
import { BentoGrid } from "~/components/layout/BentoGrid";

// Development-only component gallery, removed from production by the route guard.
export function FoundationPreview() {
  const [count, setCount] = useState(0);
  return (
    <Section aria-labelledby="foundation-title">
      <SectionHeading
        id="foundation-title"
        title="Fondasi Desain"
        description="Pratinjau komponen untuk pemeriksaan lokal. Font menggunakan fallback sampai aset berlisensi tersedia."
      />
      <BentoGrid>
        <Card className="col-span-4 space-y-5 lg:col-span-8">
          <h3>Tombol dan navigasi</h3>
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => setCount(count + 1)}>Coba tombol</Button>
            <Button variant="secondary">Sekunder</Button>
            <Button variant="ghost">Aksi ringan</Button>
            <ButtonLink href="#foundation-fields" variant="secondary">
              Ke contoh input
            </ButtonLink>
            <IconButton
              label="Tambah hitungan"
              onClick={() => setCount(count + 1)}
            >
              <ArrowRight size={20} />
            </IconButton>
          </div>
          <p role="status">Tombol ditekan {count} kali.</p>
          <div className="flex flex-wrap gap-3">
            <Button disabled>Belum tersedia</Button>
            <Button loading>Proses</Button>
            <Button large>Tombol besar</Button>
          </div>
        </Card>
        <Card variant="skill" className="col-span-4 space-y-4">
          <h3>Tag dan kartu</h3>
          <Tag>Contoh komponen</Tag>
          <p className="text-secondary">
            Kartu informasi dengan ukuran yang mengikuti ruang tersedia.
          </p>
        </Card>
        <Card
          id="foundation-fields"
          className="col-span-4 space-y-5 lg:col-span-8"
        >
          <h3>Input dan pesan kesalahan</h3>
          <Input
            label="Nama contoh"
            hint="Gunakan data uji untuk pemeriksaan lokal."
          />
          <Input
            label="Email contoh"
            type="email"
            defaultValue="contoh"
            error="Masukkan alamat email yang valid."
          />
          <Textarea
            label="Pesan contoh"
            hint="Contoh ini tidak mengirim pesan."
          />
          <Input label="Input dinonaktifkan" disabled />
        </Card>
        <div className="col-span-4 space-y-4">
          <Alert>Informasi untuk pemeriksaan komponen.</Alert>
          <Alert tone="warning">Periksa kembali isian contoh.</Alert>
          <Alert tone="error">Contoh pesan kesalahan.</Alert>
          <Alert tone="success">
            Contoh status berhasil untuk pemeriksaan komponen.
          </Alert>
        </div>
        <Card
          variant="project"
          className="col-span-4 md:col-span-8 lg:col-span-6"
        >
          <h3>Kartu proyek</h3>
          <p>Contoh bentuk komponen.</p>
        </Card>
        <Card
          variant="atmospheric"
          className="col-span-4 min-h-30 md:col-span-8 lg:col-span-6"
          aria-hidden="true"
        />
      </BentoGrid>
    </Section>
  );
}
