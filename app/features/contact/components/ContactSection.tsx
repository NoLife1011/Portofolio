import { contact, hasPublicContact } from "~/content/contact";
import { messages } from "~/content/messages";
import { Section } from "~/components/layout/Section";
import { SectionHeading } from "~/components/layout/SectionHeading";
import { BentoGrid } from "~/components/layout/BentoGrid";
import { Card } from "~/components/ui/Card";
import { lazy, Suspense } from "react";
import { ContactForm } from "./ContactForm";

const FormspreeContactForm = lazy(() =>
  import("./FormspreeContactForm").then((module) => ({
    default: module.FormspreeContactForm,
  })),
);

export function ContactSection() {
  if (!import.meta.env.DEV && !hasPublicContact) return null;
  return (
    <Section id="kontak" tabIndex={-1} aria-labelledby="contact-title">
      <SectionHeading id="contact-title" title={messages.contact.title} />
      <BentoGrid>
        <Card className="col-span-4 lg:col-span-7">
          {contact.formId ? (
            <Suspense fallback={<ContactForm />}>
              <FormspreeContactForm formId={contact.formId} />
            </Suspense>
          ) : (
            <ContactForm />
          )}
        </Card>
        <Card className="col-span-4 space-y-5 lg:col-span-5">
          <h3>Mulai dari sebuah percakapan.</h3>
          {contact.email && (
            <a
              className="block text-link underline"
              href={`mailto:${contact.email}`}
            >
              Email
            </a>
          )}
          {contact.github && (
            <a className="block text-link underline" href={contact.github}>
              GitHub
            </a>
          )}
          {contact.linkedin && (
            <a className="block text-link underline" href={contact.linkedin}>
              LinkedIn
            </a>
          )}
          {!contact.email && !contact.github && !contact.linkedin && (
            <p className="text-secondary">
              Saluran kontak akan ditambahkan setelah tersedia.
            </p>
          )}
        </Card>
      </BentoGrid>
    </Section>
  );
}
