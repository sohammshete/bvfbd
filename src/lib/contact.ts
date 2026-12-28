import { z } from "zod";

// Shared by the contact form and the server code that stores each message.
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name must be under 100 characters"),
  email: z
    .string()
    .trim()
    .max(255, "Email must be under 255 characters")
    .pipe(z.email("Please enter a valid email address")),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject")
    .max(150, "Subject must be under 150 characters"),
  message: z
    .string()
    .trim()
    .min(10, "Message should be at least 10 characters")
    .max(2000, "Message must be under 2000 characters"),
  // Hidden field a person leaves empty; bots fill it.
  website: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
