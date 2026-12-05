"use client";
import React, { useState } from "react";
import emailjs from "emailjs-com";
import Section from "./ui/Section";
import CopyButton from "./ui/CopyButton";
import { buttonPrimary } from "./ui/button";
import { PROFILE } from "../data/profile";

interface FormData {
  from_name: string;
  reply_to: string;
  message: string;
}

const inputField =
  "mt-1.5 w-full rounded-lg border border-gray-300 bg-surface-elevated px-4 py-2.5 text-[0.9375rem] text-content placeholder:text-gray-400 focus:border-gray-900 focus:outline-none disabled:opacity-50 dark:border-gray-700 dark:focus:border-gray-300";

const labelClass = "text-[0.9375rem] font-medium text-content";

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    from_name: "",
    reply_to: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmitTime, setLastSubmitTime] = useState(0);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const now = Date.now();
    if (now - lastSubmitTime < 60_000) {
      setSubmitStatus({ type: "error", message: "Please wait a minute before sending another message." });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formData as unknown as Record<string, unknown>,
        process.env.NEXT_PUBLIC_EMAILJS_USER_ID!
      );
      setLastSubmitTime(Date.now());
      setSubmitStatus({
        type: "success",
        message: "Message sent. I will reply within 24 hours.",
      });
      setFormData({ from_name: "", reply_to: "", message: "" });
    } catch (error) {
      console.error("Error sending email:", error);
      setSubmitStatus({
        type: "error",
        message: `Message not sent. Email ${PROFILE.email} directly instead.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" title="Contact" note="Replies within 24 hours">
      <p className="text-lg leading-relaxed text-content">
        Hiring for AppSec or AI Security, or need your first security
        engineer? Email is fastest. I reply within 24 hours to hiring
        managers, founders and recruiters.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
        <a
          href={`mailto:${PROFILE.email}`}
          className="font-display text-xl font-semibold tracking-tight text-content underline decoration-gray-400 underline-offset-[0.2em] hover:text-accent hover:decoration-current dark:decoration-gray-500 sm:text-2xl"
        >
          {PROFILE.email}
        </a>
        <CopyButton
          value={PROFILE.email}
          label="Copy email address"
          className="inline-flex h-8 items-center gap-1.5 rounded px-1.5 text-sm text-content-subtle hover:bg-gray-100 hover:text-content dark:hover:bg-gray-800"
        >
          Copy
        </CopyButton>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
        <a href={PROFILE.resume} target="_blank" rel="noopener" className="link">Resume (PDF)</a>
      </p>

      <form onSubmit={handleSubmit} className="mt-12 space-y-5 border-t border-divider pt-8">
        <p className="text-[0.9375rem] text-content-muted">Or send a message from here.</p>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="from_name" className={labelClass}>Name</label>
            <input
              id="from_name"
              type="text"
              name="from_name"
              autoComplete="name"
              value={formData.from_name}
              onChange={(e) => setFormData({ ...formData, from_name: e.target.value })}
              required
              disabled={isSubmitting}
              className={inputField}
            />
          </div>
          <div>
            <label htmlFor="reply_to" className={labelClass}>Email</label>
            <input
              id="reply_to"
              type="email"
              name="reply_to"
              autoComplete="email"
              value={formData.reply_to}
              onChange={(e) => setFormData({ ...formData, reply_to: e.target.value })}
              required
              disabled={isSubmitting}
              className={inputField}
            />
          </div>
        </div>
        <div>
          <label htmlFor="message" className={labelClass}>Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
            disabled={isSubmitting}
            rows={5}
            className={`${inputField} resize-y`}
          />
        </div>

        {submitStatus.message && (
          <p
            role="status"
            aria-live="polite"
            className={`text-[0.9375rem] ${
              submitStatus.type === "success"
                ? "text-green-700 dark:text-green-400"
                : "text-red-700 dark:text-red-400"
            }`}
          >
            {submitStatus.message}
          </p>
        )}

        <button type="submit" disabled={isSubmitting} className={`${buttonPrimary} disabled:opacity-50`}>
          {isSubmitting ? "Sending" : "Send message"}
        </button>
      </form>
    </Section>
  );
}
