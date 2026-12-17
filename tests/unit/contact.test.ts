import { describe, expect, it, vi } from "vitest";
import {
  normalizeContact,
  validateContact,
} from "~/features/contact/contact.validation";
import { waitForSubmission } from "~/features/contact/contact.service";

const valid = {
  name: "Farrel",
  email: "qa@example.com",
  message: "Pesan pengujian lokal.",
};
describe("Contact validation and transport boundaries", () => {
  it("trims valid values and rejects whitespace and invalid bounds", () => {
    expect(normalizeContact({ ...valid, name: " Farrel " }).name).toBe(
      "Farrel",
    );
    expect(validateContact(valid)).toEqual({});
    expect(
      validateContact({ name: " ", email: "invalid", message: "short" }),
    ).toHaveProperty("name");
    expect(
      validateContact({
        ...valid,
        name: "x".repeat(101),
        message: "x".repeat(3001),
      }),
    ).toHaveProperty("message");
    expect(
      validateContact({ ...valid, email: "a".repeat(255) + "@example.com" }),
    ).toHaveProperty("email");
  });
  it("keeps success dependent on explicit provider confirmation", async () => {
    await expect(
      waitForSubmission(Promise.resolve({ status: "success" })),
    ).resolves.toEqual({ status: "success" });
    await expect(
      waitForSubmission(Promise.reject(new Error("offline"))),
    ).resolves.toMatchObject({ status: "error" });
  });
  it("treats a timeout as uncertain without automatically retrying", async () => {
    vi.useFakeTimers();
    try {
      const pending = waitForSubmission(new Promise(() => {}), 100);
      await vi.advanceTimersByTimeAsync(100);
      await expect(pending).resolves.toMatchObject({
        status: "error",
        message: expect.stringContaining("belum dapat dikonfirmasi"),
      });
    } finally {
      vi.useRealTimers();
    }
  });
});
