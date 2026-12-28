import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";

const fieldClass = "h-12 rounded-xl bg-background px-4 text-base md:text-sm";

function err(id: string, message: string | undefined) {
  return message ? (
    <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
      {message}
    </p>
  ) : null;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: "", email: "", subject: "", message: "", website: "" },
  });
  const { errors } = form.formState;

  const mutation = useMutation({
    mutationFn: (values: ContactInput) => send({ data: values }),
    onSuccess: (res) => {
      if (res.ok) {
        setSent(true);
        form.reset();
      } else {
        toast.error("Your message could not be sent. Please try again.");
      }
    },
    onError: () => toast.error("Your message could not be sent. Please try again."),
  });

  if (sent) {
    return (
      <div role="status" className="flex h-full min-h-80 flex-col items-center justify-center gap-4 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-secondary text-primary">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h3 className="text-2xl font-semibold">Message sent</h3>
        <p className="max-w-sm text-muted-foreground">
          Thank you for reaching out. Your message has been received.
        </p>
        <Button variant="soft" size="pill-sm" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
      className="grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input
            id="fullName"
            autoComplete="name"
            placeholder="Your full name"
            className={fieldClass}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...form.register("fullName")}
          />
          {err("fullName", errors.fullName?.message)}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...form.register("email")}
          />
          {err("email", errors.email?.message)}
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="subject">Subject</Label>
        <Input
          id="subject"
          placeholder="What is this about?"
          className={fieldClass}
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...form.register("subject")}
        />
        {err("subject", errors.subject?.message)}
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={6}
          placeholder="Write your message here"
          className="rounded-xl bg-background px-4 py-3 text-base md:text-sm"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...form.register("message")}
        />
        {err("message", errors.message?.message)}
      </div>
      {/* Hidden from people; bots that fill it are stored but not emailed. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...form.register("website")} />
      </div>
      <Button type="submit" variant="hero" size="pill" disabled={mutation.isPending} className="justify-self-start">
        {mutation.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
        {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
