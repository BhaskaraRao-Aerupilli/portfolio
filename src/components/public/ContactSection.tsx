'use client';

import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Github,
  Linkedin,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import SectionHeading from '@/components/ui/SectionHeading';
import type { SiteSettingsData } from '@/types';

interface ContactSectionProps {
  settings: SiteSettingsData;
}

export default function ContactSection({ settings }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      toast.success('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Could not copy email address.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed');
      }

      setSubmitted(true);
      toast.success('Message sent successfully.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send message.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const labelClass =
    'mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted';

  return (
    <section id="contact" className="section-shell px-6 max-w-editorial mx-auto">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build Something Together"
        description="Open to data engineering roles, software engineering internships, and technical collaborations. I usually respond within 24 hours."
        align="center"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Contact details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="card-premium p-6 sm:p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-3">
              Email
            </p>
            <div className="flex items-start justify-between gap-3">
              <a
                href={`mailto:${settings.email}`}
                className="font-display text-[14px] sm:text-lg md:text-xl font-semibold tracking-tight text-ink hover:text-accent transition-colors break-words leading-snug"
              >
                {settings.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-surface-secondary text-ink-secondary transition-colors hover:border-[color:var(--accent)] hover:text-accent"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="mt-3 text-xs text-ink-muted leading-relaxed">
              Prefer email? Send a message directly and I&apos;ll get back to you shortly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="card-premium p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent mb-3">
                <MapPin className="w-4 h-4" />
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted mb-1">
                Location
              </p>
              <p className="text-sm font-medium text-ink leading-snug">{settings.location}</p>
            </div>

            <div className="card-premium p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent mb-3">
                <Mail className="w-4 h-4" />
              </span>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted mb-1">
                Availability
              </p>
              <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink leading-snug">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Open to opportunities
              </p>
            </div>
          </div>

          {(settings.githubUrl || settings.linkedinUrl) && (
            <div className="card-premium p-6 sm:p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted mb-4">
                Find me online
              </p>
              <div className="flex items-center gap-3">
                {settings.githubUrl && (
                  <a
                    href={settings.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary flex-1 px-4 py-2.5 text-xs"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {settings.linkedinUrl && (
                  <a
                    href={settings.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary flex-1 px-4 py-2.5 text-xs"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="card-premium relative overflow-hidden p-6 sm:p-8">
            <div
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent via-accent-2 to-accent-3"
              aria-hidden="true"
            />

            {submitted ? (
              <div className="py-14 text-center space-y-4">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-white shadow-[0_18px_40px_-12px_rgba(79,107,255,0.7)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  Message received
                </h3>
                <p className="text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. I will review your message and respond shortly.
                </p>
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn btn-secondary px-5"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className={labelClass}>
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Opportunity, collaboration, or inquiry"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share details about the role, project, or opportunity..."
                    className="input-field resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary px-6 py-3"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                  <p className="inline-flex items-center gap-1.5 text-[11px] text-ink-muted leading-relaxed">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    Your details are only used to respond to your inquiry.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
