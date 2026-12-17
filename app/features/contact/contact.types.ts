export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}
export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;
export type ContactResult =
  | { status: "success" }
  | {
      status: "error" | "unavailable";
      message: string;
      errors?: ContactErrors;
    };
export type ContactSubmit = (
  payload: ContactPayload,
  honeypot: string,
) => Promise<ContactResult>;
