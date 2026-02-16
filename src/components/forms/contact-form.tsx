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
import { Loader2, MessageCircle } from "lucide-react";

const ENQUIRY_EMAIL = "dehycrops@gmail.com";
const WHATSAPP_NUMBER = "233546059061";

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
  submitToWhatsApp?: boolean;
}

export function ContactFormModal({
  open,
  onOpenChange,
  defaultSubject = "",
  submitToWhatsApp = false,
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
      if (submitToWhatsApp) {
        const lines = [
          `Hi, I'm interested in partnering with Dehy Crops.`,
          ``,
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.phone ? `Phone: ${data.phone}` : null,
          ``,
          `Message: ${data.message}`,
        ].filter(Boolean);
        const message = encodeURIComponent(lines.join("\n"));
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
        reset();
        onOpenChange(false);
        toast.success("Opening WhatsApp", {
          description: "Your message is ready. Complete the chat to send.",
        });
      } else {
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
        const result = res.ok ? await res.json().catch(() => ({})) : null;
        if (res.ok && result?.ok) {
          reset();
          onOpenChange(false);
          toast.success("Message sent", {
            description: "We'll respond within 24 hours.",
          });
          return;
        }
        const fallbackBody = [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          data.phone ? `Phone: ${data.phone}` : "",
          ``,
          data.message,
        ].filter(Boolean).join("\n");
        const mailto = `mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(fallbackBody)}`;
        window.location.href = mailto;
        reset();
        onOpenChange(false);
        toast.success("Opening your email client", {
          description: `Your enquiry will be sent to ${ENQUIRY_EMAIL}. We'll respond within 24 hours.`,
        });
      }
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
            {submitToWhatsApp ? "Partner With Us" : "Contact Us"}
          </DialogTitle>
          <DialogDescription>
            {submitToWhatsApp
              ? "Fill out the form below. When you submit, we will open WhatsApp with your message ready to send."
              : `Fill out the form below to email us at ${ENQUIRY_EMAIL}. We'll respond within 24 hours. Prefer WhatsApp? Use the link below.`}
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
                {submitToWhatsApp ? "Opening WhatsApp..." : "Opening email..."}
              </>
            ) : submitToWhatsApp ? (
              "Submit & Open WhatsApp"
            ) : (
              "Send via Email"
            )}
          </Button>
          {!submitToWhatsApp && (
            <p className="text-center text-sm text-dehy-green/70">
              Or{" "}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-dehy-lime hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                contact us on WhatsApp (054 605 9061)
              </a>
            </p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
