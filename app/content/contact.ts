const configuredId = import.meta.env.VITE_FORMSPREE_FORM_ID?.trim() ?? "";

export const contact = {
  formId: /^[a-zA-Z0-9]+$/.test(configuredId) ? configuredId : "",
  email: "",
  github: "",
  linkedin: "",
};

export const hasPublicContact = Boolean(
  contact.formId || contact.email || contact.github || contact.linkedin,
);
