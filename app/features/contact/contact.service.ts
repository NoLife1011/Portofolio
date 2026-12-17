import type { ContactResult } from "./contact.types";
import { messages } from "~/content/messages";

// A timeout cannot establish whether the remote provider received a request.
export async function waitForSubmission(
  operation: Promise<ContactResult>,
  timeoutMs = 15000,
): Promise<ContactResult> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<ContactResult>((resolve) => {
    timer = setTimeout(
      () => resolve({ status: "error", message: messages.contact.uncertain }),
      timeoutMs,
    );
  });
  try {
    return await Promise.race([operation, timeout]);
  } catch {
    return { status: "error", message: messages.contact.uncertain };
  } finally {
    clearTimeout(timer);
  }
}
