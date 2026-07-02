"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn, Section } from "@/components/ui/Section";
import { contactSchema, type ContactFormData } from "@/lib/validations";
import { submitMessage } from "@/services/messages";
import { cn } from "@/lib/utils";

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      await submitMessage(data);
      toast.success("Message sent successfully!");
      reset();
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  const inputClass = cn(
    "w-full rounded-xl glass px-4 py-3 text-sm outline-none transition-colors focus:border-indigo-500/50",
    "placeholder:text-muted",
  );

  return (
    <Section id="contact" subtitle="Get in Touch" title="Let's Work Together">
      <FadeIn>
        <Card className="mx-auto max-w-2xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  {...register("name")}
                  className={inputClass}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className={inputClass}
                  placeholder="you@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
                )}
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">
                Subject
              </label>
              <input
                id="subject"
                {...register("subject")}
                className={inputClass}
                placeholder="Project inquiry"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-400">{errors.subject.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                {...register("message")}
                className={cn(inputClass, "resize-none")}
                placeholder="Tell me about your project..."
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
              )}
            </div>
            <Button type="submit" loading={isSubmitting} className="w-full sm:w-auto">
              Send Message
            </Button>
          </form>
        </Card>
      </FadeIn>
    </Section>
  );
}
