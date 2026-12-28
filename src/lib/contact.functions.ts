import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { fullName, email, subject, message, website } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, full_name: fullName, email, subject, message });
    if (error) {
      console.error("contact submission not stored", error.message);
      return { ok: false as const };
    }
    if (website) return { ok: true as const }; // a bot or a check: stored, not emailed

    // Emails the project's owner on every run, in the preview too.
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New portfolio contact message",
        text: `Name: ${fullName}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
