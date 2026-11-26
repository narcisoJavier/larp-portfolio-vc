"use client";
import React, { memo, useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { resumeData } from '@/data/resumeData';
import { containerVariants, cardVariants, headingVariants } from './shared';
import { Check, Copy, FileText, Loader2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/StudioIcons';
import { submitInquiry } from '@/lib/inquiryClient';

type FieldName = 'sender_name' | 'sender_email' | 'subject' | 'message';

const FIELD_ERROR_COPY: Record<FieldName, string> = {
  sender_name: 'Please enter your name or organization.',
  sender_email: 'Enter a valid email address in the format you@example.com.',
  subject: 'Please enter a short subject for your message.',
  message: 'Please include a few details in your message.',
};

export const ContactSection = memo(function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inquiryStatus, setInquiryStatus] = useState<string | null>(null);
  const [inquiryError, setInquiryError] = useState(false);
  const [serverDeliveryError, setServerDeliveryError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [invalidFields, setInvalidFields] = useState<Record<FieldName, boolean>>({
    sender_name: false,
    sender_email: false,
    subject: false,
    message: false,
  });

  const [formState, setFormState] = useState({
    sender_name: '',
    sender_email: '',
    subject: '',
    message: '',
    website: '',
  });

  const queueAnnouncement = useCallback((message: string) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    setAnnouncement('');
    announceTimerRef.current = setTimeout(() => {
      setAnnouncement(message);
    }, 350);
  }, []);

  const syncFieldValidity = useCallback(
    (field: FieldName, el: HTMLInputElement | HTMLTextAreaElement, announce: boolean) => {
      const isInvalid = !el.validity.valid;
      el.classList.toggle('user-invalid-fallback', isInvalid);
      setInvalidFields((prev) =>
        prev[field] === isInvalid ? prev : { ...prev, [field]: isInvalid },
      );
      if (isInvalid && announce) {
        queueAnnouncement(FIELD_ERROR_COPY[field]);
      }
    },
    [queueAnnouncement],
  );

  const copyEmail = useCallback(() => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(resumeData.personalInfo.email);
    }
    setCopiedEmail(true);
    queueAnnouncement('Email address copied to clipboard.');
    setTimeout(() => setCopiedEmail(false), 2400);
  }, [queueAnnouncement]);

  const handleInquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const controls: FieldName[] = ['sender_name', 'sender_email', 'subject', 'message'];
      let firstInvalidEl: HTMLElement | null = null;
      const nextInvalid: Record<FieldName, boolean> = {
        sender_name: false,
        sender_email: false,
        subject: false,
        message: false,
      };

      for (const name of controls) {
        const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null;
        if (el && !el.validity.valid) {
          el.classList.add('user-invalid-fallback');
          nextInvalid[name] = true;
          if (!firstInvalidEl) firstInvalidEl = el;
        }
      }

      setInvalidFields(nextInvalid);
      setInquiryError(true);
      setServerDeliveryError(false);
      setInquiryStatus('Please review the highlighted fields before sending.');
      firstInvalidEl?.focus();
      return;
    }

    setIsSubmitting(true);
    setInquiryError(false);
    setServerDeliveryError(false);
    setInquiryStatus(null);

    try {
      await submitInquiry(formState);
      setInquiryError(false);
      setServerDeliveryError(false);
      setInquiryStatus('Message sent. Thank you for reaching out.');
      setFormState({ sender_name: '', sender_email: '', subject: '', message: '', website: '' });
      setInvalidFields({
        sender_name: false,
        sender_email: false,
        subject: false,
        message: false,
      });
      form?.querySelectorAll('.user-invalid-fallback').forEach((node) => {
        node.classList.remove('user-invalid-fallback');
      });
      setTimeout(() => setInquiryStatus(null), 6000);
    } catch (error) {
      setInquiryError(true);
      setServerDeliveryError(true);
      setInquiryStatus(
        error instanceof Error
          ? error.message
          : 'Unable to deliver message right now. Please email directly.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 w-full bg-[#151E1C] text-[#F2F5F2] relative overflow-x-clip"
    >
      {/* Diagonal Transition Cut Mirroring Hero Cordillera Slope */}
      <div aria-hidden="true" className="relative h-12 sm:h-20 w-full bg-[#151E1C] overflow-hidden">
        <div
          className="absolute inset-0 bg-[#D5DBD5]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
        />
      </div>

      {/* Single polite live region for post-interaction field validation announcements */}
      <div aria-live="polite" className="visually-hidden">
        {announcement}
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
        className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-16 sm:pb-24 space-y-12"
      >
        {/* Poster-Scale Direct Email Centerpiece on Wet Basalt */}
        <motion.div
          variants={headingVariants}
          className="border-b-2 border-[#2C3B37] pb-8 space-y-4"
        >
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#F07A67] font-semibold">
            Direct Email
          </p>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <a
              href={`mailto:${resumeData.personalInfo.email}`}
              className="font-display font-extrabold uppercase tracking-tight leading-[0.95] text-[#F2F5F2] hover:text-[#F07A67] transition-colors break-all sm:break-normal text-[clamp(1.75rem,5.8vw,4.75rem)] py-1 inline-block"
            >
              {resumeData.personalInfo.email}
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="self-start lg:self-auto shrink-0 min-h-[44px] px-4 bg-[#F5F7F4] border border-[#F5F7F4] hover:bg-[#B83B28] hover:border-[#B83B28] hover:text-white text-xs font-mono font-semibold uppercase tracking-wider text-[#151E1C] rounded-[2px] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-[#1C5949]" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedEmail ? 'Copied' : 'Copy email'}</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column (5 cols): Twilight Basalt Details Block */}
          <motion.div
            variants={cardVariants}
            className="lg:col-span-5 bg-[#1D2926] border border-[#2C3B37] text-[#F2F5F2] p-6 sm:p-8 rounded-[2px] space-y-7"
          >
            <div className="space-y-2.5">
              <span className="inline-block px-2.5 py-1 bg-[#B83B28] text-white text-[11px] font-mono font-semibold uppercase tracking-wider rounded-[2px]">
                Availability
              </span>
              <p className="text-lg sm:text-xl font-bold text-[#F2F5F2] leading-snug">
                Open to SWE, backend, and full-stack internships or roles.
              </p>
              <p className="text-sm text-[#BCC6C1] leading-relaxed">
                Graduating June 2027 from Saint Louis University. Available for remote teams or
                relocation across the Philippines.
              </p>
            </div>

            <dl className="border-t border-[#2C3B37] divide-y divide-[#2C3B37] text-sm">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#96A59F]">
                  Location
                </dt>
                <dd className="font-medium text-[#F2F5F2] text-right">
                  {resumeData.personalInfo.location} · GMT+8
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-xs font-mono uppercase tracking-wider text-[#96A59F]">
                  Email
                </dt>
                <dd className="font-mono text-xs text-[#F2F5F2] text-right">
                  {resumeData.personalInfo.email}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={resumeData.personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 border border-[#697B75] hover:border-[#F2F5F2] text-xs font-mono font-semibold text-[#F2F5F2] rounded-[2px] inline-flex items-center gap-2 transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={resumeData.personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 border border-[#697B75] hover:border-[#F2F5F2] text-xs font-mono font-semibold text-[#F2F5F2] rounded-[2px] inline-flex items-center gap-2 transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>

              <a
                href="/api/resume"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 bg-[#F5F7F4] text-[#151E1C] hover:bg-[#B83B28] hover:text-white text-xs font-mono font-semibold rounded-[2px] inline-flex items-center gap-2 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column (7 cols): Kiln-Fired Glossy Porcelain Inquiry Form */}
          <motion.div
            variants={cardVariants}
            className="lg:col-span-7 ceramic-glazed text-[#151E1C] p-6 sm:p-8 lg:p-10 rounded-[2px]"
          >
            <div className="pb-5 mb-6 border-b border-[#D5DBD5] flex items-baseline justify-between gap-4">
              <h2 className="inline-flex items-center gap-2.5 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#151E1C]">
                <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#B83B28]" />
                <span>Send a message</span>
              </h2>
              <span className="text-xs font-mono text-[#4F5C57]">All fields required</span>
            </div>

            <form
              ref={formRef}
              id="inquiry-form"
              onSubmit={handleInquirySubmit}
              noValidate
              className="space-y-5"
            >
              {/* Honeypot anti-spam field */}
              <input
                name="website"
                value={formState.website}
                onChange={(e) => setFormState((p) => ({ ...p, website: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px opacity-0"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="inquiry-sender-name"
                    className="block text-xs font-mono uppercase tracking-wider text-[#36423E] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="inquiry-sender-name"
                    name="sender_name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.sender_name}
                    aria-invalid={invalidFields.sender_name ? 'true' : 'false'}
                    aria-describedby={invalidFields.sender_name ? 'sender-name-error' : undefined}
                    onChange={(e) => {
                      setFormState((p) => ({ ...p, sender_name: e.target.value }));
                      if (invalidFields.sender_name) {
                        syncFieldValidity('sender_name', e.currentTarget, false);
                      }
                    }}
                    onBlur={(e) => syncFieldValidity('sender_name', e.currentTarget, true)}
                    placeholder="Your name"
                    className="editorial-input w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm rounded-[2px]"
                  />
                  <p id="sender-name-error" className="editorial-field-error text-xs mt-1.5">
                    {FIELD_ERROR_COPY.sender_name}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-sender-email"
                    className="block text-xs font-mono uppercase tracking-wider text-[#36423E] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="inquiry-sender-email"
                    name="sender_email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formState.sender_email}
                    aria-invalid={invalidFields.sender_email ? 'true' : 'false'}
                    aria-describedby={invalidFields.sender_email ? 'sender-email-error' : undefined}
                    onChange={(e) => {
                      setFormState((p) => ({ ...p, sender_email: e.target.value }));
                      if (invalidFields.sender_email) {
                        syncFieldValidity('sender_email', e.currentTarget, false);
                      }
                    }}
                    onBlur={(e) => syncFieldValidity('sender_email', e.currentTarget, true)}
                    placeholder="you@example.com"
                    className="editorial-input w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm rounded-[2px]"
                  />
                  <p id="sender-email-error" className="editorial-field-error text-xs mt-1.5">
                    {FIELD_ERROR_COPY.sender_email}
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-[#36423E] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="inquiry-subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  aria-invalid={invalidFields.subject ? 'true' : 'false'}
                  aria-describedby={invalidFields.subject ? 'subject-error' : undefined}
                  onChange={(e) => {
                    setFormState((p) => ({ ...p, subject: e.target.value }));
                    if (invalidFields.subject) {
                      syncFieldValidity('subject', e.currentTarget, false);
                    }
                  }}
                  onBlur={(e) => syncFieldValidity('subject', e.currentTarget, true)}
                  placeholder="Project, internship, or role"
                  className="editorial-input w-full min-h-[46px] px-3.5 py-2.5 text-base sm:text-sm rounded-[2px]"
                />
                <p id="subject-error" className="editorial-field-error text-xs mt-1.5">
                  {FIELD_ERROR_COPY.subject}
                </p>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#36423E] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  aria-invalid={invalidFields.message ? 'true' : 'false'}
                  aria-describedby={invalidFields.message ? 'message-error' : undefined}
                  onChange={(e) => {
                    setFormState((p) => ({ ...p, message: e.target.value }));
                    if (invalidFields.message) {
                      syncFieldValidity('message', e.currentTarget, false);
                    }
                  }}
                  onBlur={(e) => syncFieldValidity('message', e.currentTarget, true)}
                  placeholder="Share context, timeline, or how we can work together."
                  className="editorial-input w-full px-3.5 py-2.5 text-base sm:text-sm rounded-[2px] resize-y"
                />
                <p id="message-error" className="editorial-field-error text-xs mt-1.5">
                  {FIELD_ERROR_COPY.message}
                </p>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="editorial-btn-accent min-h-[46px] px-6 text-xs font-bold uppercase tracking-wider rounded-[2px] inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                {inquiryStatus && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-xs font-medium ${
                      inquiryError ? 'text-[#992E1E]' : 'text-[#1C5949]'
                    }`}
                  >
                    {inquiryStatus}
                    {serverDeliveryError && (
                      <>
                        {' '}
                        <a
                          href={`mailto:${resumeData.personalInfo.email}`}
                          className="underline underline-offset-4 font-semibold hover:text-[#151E1C]"
                        >
                          Email {resumeData.personalInfo.email}
                        </a>
                      </>
                    )}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
});

export default ContactSection;
