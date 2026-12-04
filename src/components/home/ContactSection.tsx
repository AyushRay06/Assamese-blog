"use client";

import * as React from "react";
import { Riffle } from "@lucasmarkes/hairline/react";
import { Send, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { DeckledPaper } from "@/components/ui/DeckledPaper";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ContactSection() {
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = React.useState("");
  const [successNotice, setSuccessNotice] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    setErrorMessage("");
    setSuccessNotice("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to deliver message");
      }

      setStatus("success");
      setSuccessNotice(data.message || "Message delivered successfully.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      toast.success(data.message || "Message delivered successfully.");
    } catch (err: unknown) {
      console.error(err);
      const msg = err instanceof Error ? err.message : "An unexpected error occurred. Please try again.";
      setStatus("error");
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Minimal Greeting & Riffle Figure (Card catalog / correspondence tray) */}
          <ScrollReveal direction="left" className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                Correspondence
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
                Get in{" "}
                <span className="italic text-[#1b365d]">Touch</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Reach out regarding research collaborations, speaking invitations, or academic correspondence.
              </p>
            </div>

            {/* Riffle Figure: Free-standing, pure figure without any box, tag, or caption */}
            <div className="w-full max-w-[280px] sm:max-w-[320px]">
              <div className="relative aspect-[5/4] w-full select-none cursor-pointer">
                <Riffle
                  intensity={0.7}
                  play={true}
                  className="w-full h-full"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Deckled Paper Correspondence Sheet with Minimal Underline Inputs */}
          <ScrollReveal direction="right" delay={100} className="lg:col-span-7">
            <DeckledPaper tone="cream" contentClassName="p-7 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {status === "success" && (
                  <div className="flex items-start gap-3 rounded-lg border border-[#1b365d]/25 bg-[#1b365d]/5 p-4 text-[#1b365d]">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1b365d] mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <p className="font-semibold text-sm">Message Delivered</p>
                      <p className="mt-0.5 text-muted-foreground">
                        {successNotice || "Your inquiry has been received and logged to the portal. Inquiries can also be viewed inside the Admin Portal."}
                      </p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div className="flex items-start gap-3 border border-destructive/30 bg-destructive/5 p-4 text-destructive">
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed">
                      <p className="font-semibold text-sm">Submission Error</p>
                      <p className="mt-0.5">{errorMessage}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full border-0 border-b border-border/90 bg-transparent px-0 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/45 focus:border-[#1b365d] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="Your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border-0 border-b border-border/90 bg-transparent px-0 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/45 focus:border-[#1b365d] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Inquiry topic"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full border-0 border-b border-border/90 bg-transparent px-0 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/45 focus:border-[#1b365d] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border-0 border-b border-border/90 bg-transparent px-0 py-2.5 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/45 focus:border-[#1b365d] focus:outline-none transition-colors resize-y"
                  />
                </div>

                <div className="flex items-center justify-end pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#1b365d] text-white pl-5 pr-2 py-2 text-xs font-mono uppercase tracking-wider transition-all hover:bg-[#132744] disabled:opacity-50 cursor-pointer active:scale-95"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </form>
            </DeckledPaper>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
export default ContactSection;
