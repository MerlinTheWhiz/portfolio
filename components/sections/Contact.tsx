"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ScrambleText from "@/components/ui/ScrambleText";
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  Loader2,
  CheckCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import {
  validateField,
  ContactForm,
  ContactFormErrors,
} from "@/lib/validation";

export default function ContactSection() {
  const t = useTranslations("contact");
  const tv = useTranslations("validation");
  const ttoast = useTranslations("toasts");

  function validateWithT(field: keyof ContactForm, value: string): string {
    const raw = validateField(field, value);
    const map: Record<string, string> = {
      "Name is required": tv("nameRequired"),
      "Name must be at least 2 characters": tv("nameMinLength"),
      "Name must be under 50 characters": tv("nameMaxLength"),
      "Email is required": tv("emailRequired"),
      "Enter a valid email": tv("emailInvalid"),
      "Message is required": tv("messageRequired"),
      "Message must be at least 10 characters": tv("messageMinLength"),
      "Message must be under 2000 characters": tv("messageMaxLength"),
    };
    return map[raw] ?? raw;
  }
  const [formState, setFormState] = useState<ContactForm>({
    name: "",
    email: "",
    message: "",
    company: "",
  });

  const [formErrors, setFormErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 🔹 Real-time validation handler
  const handleChange = (field: keyof ContactForm, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => ({
      ...prev,
      [field]: validateWithT(field, value) || undefined,
    }));
  };

  // 🔹 Form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Final frontend validation
    const finalErrors: ContactFormErrors = {
      name: validateWithT("name", formState.name),
      email: validateWithT("email", formState.email),
      message: validateWithT("message", formState.message),
    };
    setFormErrors(finalErrors);

    if (Object.values(finalErrors).some(Boolean)) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await res.json();

      if (!res.ok) {
        const backendError = data.error || ttoast("errorDefault");
        toast.error(backendError);
        return;
      }
      toast.success(ttoast("success"));
      setIsSubmitted(true);
      setFormState({ name: "", email: "", message: "", company: "" });
      setFormErrors({});
    } catch (err) {
      console.error("Network error:", err);
      toast.error(ttoast("errorNetwork"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t("email"),
      value: t("emailValue"),
      href: "mailto:michaelnathan505@gmail.com",
    },
    { icon: MapPin, label: t("location"), value: t("locationValue"), href: "#" },
  ];

  return (
    <section id="contact" className="py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(5,126,246,0.05),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 bg-accent-primary/10 text-accent-primary text-sm font-medium rounded-full mb-6">
              {t("badge")}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
              {t("headingPrefix")}{" "}
              <ScrambleText text={t("emphasizedWord")} className="text-accent-primary" as="span" />{" "}
              {t("headingSuffix")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-text-muted">
              {t("description")}
            </p>

            <div className="mt-12 space-y-6">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-300 border-border-default group-hover:border-accent-primary group-hover:ring-1 group-hover:ring-accent-primary group-hover:ring-inset bg-[#dbeafe] dark:bg-background-card dark:group-hover:bg-accent-primary/5">
                    <Icon className="w-6 h-6 transition-colors duration-300 text-text-muted group-hover:text-accent-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">{label}</p>
                    <p className="sm:text-lg font-medium group-hover:text-accent-primary transition-colors duration-300">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Download Resume */}
            <a
              href="/resume.pdf"
              download
              className="mt-12 inline-flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all duration-300 group border-border-default hover:border-accent-primary hover:ring-1 hover:ring-accent-primary hover:ring-inset hover:bg-[#dbeafe] dark:hover:bg-background-card hover:scale-105"
            >
              <span className="font-medium">{t("downloadResume")}</span>
              <ArrowUpRight className="w-5 h-5 transition-colors duration-300 text-text-muted group-hover:text-accent-primary" />
            </a>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
          >
            <div className="p-8 md:p-10 rounded-3xl border dark:bg-background-card bg-background border-border-default shadow-lg">
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{t("successTitle")}</h3>
                  <p className="text-text-muted">
                    {t("successMessage")}
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-6 text-accent-primary hover:text-accent-hover bg-transparent border-none cursor-pointer"
                  >
                    {t("sendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-text-secondary">
                      {t("formName")}
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder={t("namePlaceholder")}
                      required
                      className={`w-full h-14 rounded-xl px-4 transition-all bg-background-card dark:bg-background border border-border-default text-text-primary placeholder:text-text-muted focus:border-accent-primary/50 focus:ring focus:ring-accent-primary/20 ${formErrors.name ? "border-red-500" : ""}`}
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-text-secondary">
                      {t("formEmail")}
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder={t("emailPlaceholder")}
                      required
                      className={`w-full h-14 rounded-xl px-4 transition-all bg-background-card dark:bg-background border border-border-default text-text-primary placeholder:text-text-muted focus:border-accent-primary/50 focus:ring focus:ring-accent-primary/20 ${formErrors.email ? "border-red-500" : ""}`}
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium mb-2 text-text-secondary">
                      {t("formMessage")}
                    </label>
                    <textarea
                      value={formState.message}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value.length <= 2000)
                          handleChange("message", value);
                      }}
                      placeholder={t("messagePlaceholder")}
                      required
                      rows={5}
                      className={`w-full rounded-xl px-4 py-2 transition-all resize-none dark:bg-background border border-border-default placeholder:text-text-muted bg-background-card text-text-primary focus:border-accent-primary/50 focus:ring focus:ring-accent-primary/20 ${formErrors.message ? "border-red-500" : ""}`}
                    />
                    <p className="text-sm text-text-muted mt-1">
                      {t("charCount", { count: formState.message.length })}
                    </p>
                    {formErrors.message && (
                      <p className="mt-1 text-sm text-red-500">
                        {formErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Honeypot */}
                  <input
                    type="text"
                    value={formState.company}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        company: e.target.value,
                      }))
                    }
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-accent-primary hover:cursor-pointer hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-accent-primary/20 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> {t("sending")}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" /> {t("sendMessage")}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
