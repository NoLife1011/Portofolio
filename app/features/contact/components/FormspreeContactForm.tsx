import { useSubmit } from "@formspree/react";
import { ContactForm } from "./ContactForm";
import { messages } from "~/content/messages";
import type { ContactErrors, ContactResult } from "../contact.types";

function ConnectedForm({ formId }: { formId: string }) {
  const send = useSubmit(formId);
  async function submit(
    payload: { name: string; email: string; message: string },
    honeypot: string,
  ): Promise<ContactResult> {
    const result = await send({ ...payload, _gotcha: honeypot });
    if (result.kind === "success") return { status: "success" };
    const codes = result.getFormErrors().map((error) => error.code);
    if (
      codes.some((code) =>
        ["INACTIVE", "BLOCKED", "FORM_NOT_FOUND", "PROJECT_NOT_FOUND"].includes(
          code,
        ),
      )
    )
      return { status: "unavailable", message: messages.contact.unavailable };
    const errors: ContactErrors = {};
    for (const field of ["name", "email", "message"] as const) {
      if (result.getFieldErrors(field).length)
        errors[field] = messages.contact.limits[field];
    }
    return {
      status: "error",
      errors,
      message: Object.keys(errors).length
        ? messages.contact.rejected
        : messages.contact.uncertain,
    };
  }
  return <ContactForm submit={submit} />;
}

export function FormspreeContactForm({ formId }: { formId: string }) {
  if (!/^[a-zA-Z0-9]+$/.test(formId)) return <ContactForm />;
  return <ConnectedForm key={formId} formId={formId} />;
}
