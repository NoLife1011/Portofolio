import type { ContactErrors, ContactPayload } from "./contact.types";
import { messages } from "~/content/messages";

export function normalizeContact(payload: ContactPayload): ContactPayload {
  return {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
  };
}

export function validateContact(payload: ContactPayload): ContactErrors {
  const data = normalizeContact(payload);
  const errors: ContactErrors = {};
  if (data.name.length < 2 || data.name.length > 100)
    errors.name = messages.contact.limits.name;
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = messages.contact.limits.email;
  if (data.message.length < 10 || data.message.length > 3000)
    errors.message = messages.contact.limits.message;
  return errors;
}
