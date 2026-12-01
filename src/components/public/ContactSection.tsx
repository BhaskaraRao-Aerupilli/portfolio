'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Loader2, CheckCircle2 } from 'lucide-react';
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

  return (
    <section id="contact" className="py-24 px-6 max-w-editorial mx-auto">
      <SectionHeading
        eyebrow="Contact"
        title="Get in Touch"
        description="Open to data engineering roles, software engineering internships, and technical collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="card-clean p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3.5">
              <Mail className="w-4 h-4 text-accent mt-1 shrink-0" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Email
                </p>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-sm font-medium text-ink hover:text-accent transition-colors break-all"
                >
                  {settings.email}
                </a>
              </div>
            </div>

            {settings.phone && (
              <div className="flex items-start gap-3.5 pt-4 border-t border-hairline">
                <Phone className="w-4 h-4 text-accent mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1">
                    Phone
                  </p>
                  <a
                    href={`tel:${settings.phone}`}
                    className="text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3.5 pt-4 border-t border-hairline">
              <MapPin className="w-4 h-4 text-accent mt-1 shrink-0" />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1">
                  Location
                </p>
                <p className="text-sm font-medium text-ink">{settings.location}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-hairline flex items-center gap-3">
              {settings.githubUrl && (
                <a
                  href={settings.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-hairline bg-surface-secondary hover:bg-canvas text-xs font-medium text-ink transition-colors"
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
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-hairline bg-surface-secondary hover:bg-canvas text-xs font-medium text-ink transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="card-clean p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-accent mx-auto" />
                <h3 className="text-lg font-semibold text-ink">Message Received</h3>
                <p className="text-sm text-ink-secondary max-w-md mx-auto">
                  Thank you for reaching out. I will review your message and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center px-4 py-2 rounded-lg border border-hairline text-xs font-medium text-ink hover:bg-surface-secondary transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Opportunity, collaboration, or inquiry"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share details about the role or project..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:border-accent transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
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
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
