import { useRef, useState, type FormEvent } from "react";
import { Input } from "~/components/ui/Input";
import { Textarea } from "~/components/ui/Textarea";
import { Button } from "~/components/ui/Button";
import { Alert } from "~/components/ui/Alert";
import { messages } from "~/content/messages";
import { normalizeContact, validateContact } from "../contact.validation";
import { waitForSubmission } from "../contact.service";
import type { ContactErrors, ContactSubmit } from "../contact.types";

const labels = messages.contact;
export function ContactForm({ submit }: { submit?: ContactSubmit }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<
    "idle" | "invalid" | "submitting" | "success" | "error" | "unavailable"
  >(submit ? "idle" : "unavailable");
  const [notice, setNotice] = useState(submit ? "" : labels.unavailable);
  const inFlight = useRef(false);

  function focusError(form: HTMLFormElement, fieldErrors: ContactErrors) {
    const field = (["name", "email", "message"] as const).find(
      (key) => fieldErrors[key],
    );
    if (field) form.querySelector<HTMLElement>(`[name="${field}"]`)?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!submit || inFlight.current || status === "unavailable") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = normalizeContact({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    });
    const fieldErrors = validateContact(payload);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) {
      setStatus("invalid");
      setNotice(labels.invalid);
      focusError(form, fieldErrors);
      return;
    }
    if (data.get("_gotcha")) {
      setStatus("error");
      setNotice(labels.rejected);
      return;
    }
    inFlight.current = true;
    setStatus("submitting");
    setNotice(labels.sending);
    try {
      const result = await waitForSubmission(
        Promise.resolve().then(() => submit(payload, "")),
      );
      setStatus(result.status);
      if (result.status === "success") {
        form.reset();
        setNotice(labels.success);
      } else {
        setErrors(result.errors ?? {});
        setNotice(result.message);
        focusError(form, result.errors ?? {});
      }
    } finally {
      inFlight.current = false;
    }
  }

  const unavailable = !submit || status === "unavailable";
  const busy = status === "submitting";
  return (
    <form
      method="post"
      noValidate
      aria-label="Formulir kontak"
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <noscript>
        <p>Aktifkan JavaScript untuk mengirim pesan melalui formulir ini.</p>
      </noscript>
      <Input
        name="name"
        label={labels.name}
        autoComplete="name"
        required
        minLength={2}
        maxLength={100}
        error={errors.name}
        disabled={unavailable}
        readOnly={busy}
      />
      <Input
        name="email"
        type="email"
        label={labels.email}
        autoComplete="email"
        required
        maxLength={254}
        error={errors.email}
        disabled={unavailable}
        readOnly={busy}
      />
      <Textarea
        name="message"
        label={labels.message}
        required
        minLength={10}
        maxLength={3000}
        error={errors.message}
        disabled={unavailable}
        readOnly={busy}
      />
      <div hidden aria-hidden="true">
        <label>
          Biarkan kosong
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="text-sm text-secondary">{labels.privacy}</p>
      <Button
        type="submit"
        disabled={unavailable}
        loading={busy}
        loadingLabel={labels.sending}
      >
        {labels.send}
      </Button>
      {notice && (
        <Alert
          tone={
            status === "success"
              ? "success"
              : status === "error" || status === "invalid"
                ? "error"
                : "info"
          }
        >
          {notice}
        </Alert>
      )}
    </form>
  );
}
