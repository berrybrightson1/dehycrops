"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";

const ENQUIRY_EMAIL = "dehycrops@gmail.com";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(2, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface ContactFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultSubject?: string;
}

export function ContactFormModal({
  open,
  onOpenChange,
  defaultSubject = "",
}: ContactFormModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject: defaultSubject },
  });

  useEffect(() => {
    if (open) setValue("subject", defaultSubject);
  }, [open, defaultSubject, setValue]);

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || undefined,
          subject: data.subject,
          message: data.message,
        }),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && result?.ok) {
        reset();
        onOpenChange(false);
        toast.success("Message sent", {
          description: "We'll respond within 24 hours.",
        });
        return;
      }
      // API unavailable or misconfigured (e.g. missing RESEND_API_KEY): fallback to mailto
      const fallbackBody = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        data.phone ? `Phone: ${data.phone}` : "",
        ``,
        data.message,
      ]
        .filter(Boolean)
        .join("\n");
      const mailto = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(fallbackBody)}`;
      window.location.href = mailto;
      reset();
      onOpenChange(false);
      const useFallback = result?.fallback === "mailto" || res.status === 503;
      toast.success("Opening your email client", {
        description: useFallback
          ? "Direct send isn't set up on this server. Your message is ready to send from your email app."
          : `Your enquiry will be sent to ${ENQUIRY_EMAIL}. We'll respond within 24 hours.`,
      });
    } catch {
      toast.error("Submission failed", {
        description: "Please check your internet connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {defaultSubject === "Partnership Inquiry" ? "Partner With Us" : "Contact Us"}
          </DialogTitle>
          <DialogDescription>
            Your message is sent directly to us. We typically respond within 24 hours. If our server isn&apos;t configured to send email, your mail app will open instead.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1.5 block text-sm font-medium text-dehy-green"
            >
              Name
            </label>
            <Input
              id="name"
              placeholder="Your name"
              {...register("name")}
              className={errors.name ? "border-red-500" : ""}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-dehy-green"
            >
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
            )}
          </div>
          <div>
            <label
              htmlFor="phone"
              className="mb-1.5 block text-sm font-medium text-dehy-green"
            >
              Phone
            </label>
            <Input
              id="phone"
              type="tel"
              placeholder="+233 XX XXX XXXX"
              {...register("phone")}
            />
          </div>
          <div>
            <label
              htmlFor="subject"
              className="mb-1.5 block text-sm font-medium text-dehy-green"
            >
              Subject
            </label>
            <Input
              id="subject"
              placeholder="What is this regarding?"
              {...register("subject")}
              className={errors.subject ? "border-red-500" : ""}
            />
            {errors.subject && (
              <p className="mt-1 text-sm text-red-600">
                {errors.subject.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="message"
              className="mb-1.5 block text-sm font-medium text-dehy-green"
            >
              Message
            </label>
            <Textarea
              id="message"
              placeholder="Your message..."
              rows={4}
              {...register("message")}
              className={errors.message ? "border-red-500" : ""}
            />
            {errors.message && (
              <p className="mt-1 text-sm text-red-600">
                {errors.message.message}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending…
              </>
            ) : (
              "Send via Email"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
