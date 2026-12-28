import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opening",
  message: "We would like to talk about a data analytics internship.",
  website: "",
};

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects empty name, subject or message", () => {
    expect(contactSchema.safeParse({ ...valid, fullName: " " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });
});
