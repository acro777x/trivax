import React, { useEffect, useState } from 'react';
import FooterSocials from '@/components/ui/FooterSocials';
import { serviceLines } from '@/domains/services/components/service-data';
import { getInquiryWebmailUrl, openEmailInquiry } from '@/shared/lib/email-inquiry';
import { ArrowLeft, Check, Layers, Mail, MapPin, MessageSquare } from 'lucide-react';

interface ContactSectionProps {
  isStandalonePage?: boolean;
  initialService?: string | null;
  onBack?: () => void;
}

const SERVICE_OPTIONS = [
  'E-Commerce & Store UX',
  'Website & Performance',
  'Guided CX & Discovery',
  'WhatsApp Automation',
  'Email & Retention',
  'Payments & Checkout',
  'Analytics & Tracking',
  'Technical SEO & Schema',
  'AI & RAG Chatbots',
  'SaaS & Product Build',
  'Cloud & DevOps',
  'Cybersecurity & VAPT',
  'Custom APIs & Webhooks',
  'UI/UX & Design Systems',
];

function buildServiceTemplate(serviceName: string): string {
  if (!serviceName) return '';
  const lower = serviceName.toLowerCase();
  const matched = serviceLines.find(
    (s) =>
      s.title.toLowerCase() === lower ||
      s.title.toLowerCase().includes(lower.split('&')[0].trim()) ||
      lower.includes(s.title.toLowerCase().split('&')[0].trim())
  );

  if (matched) {
    const topDeliverables = matched.deliverables.slice(0, 3).map((d) => `- ${d}`).join('\n');
    return `Service interested in: ${serviceName}\n\nKey areas we want to cover:\n${topDeliverables}\n\nTimeline & current setup:\n`;
  }

  return `Service interested in: ${serviceName}\n\nWhat we are looking to build or improve:\n\nTarget timeline:\n`;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  isStandalonePage = false,
  initialService = null,
  onBack,
}) => {
  const [selectedService, setSelectedService] = useState<string>(initialService || '');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: initialService ? buildServiceTemplate(initialService) : '',
  });
  const [attachmentName, setAttachmentName] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
      setFormData((prev) => ({
        ...prev,
        message: buildServiceTemplate(initialService),
      }));
    }
  }, [initialService]);

  const handleServiceChange = (value: string) => {
    setSelectedService(value);
    setFormData((prev) => ({
      ...prev,
      message: value ? buildServiceTemplate(value) : '',
    }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitStatus('loading');

    const subject = selectedService
      ? `Project Inquiry (${selectedService}) from ${formData.name} — Kavirox`
      : `New Project Inquiry from ${formData.name} — Kavirox`;

    const bodyLines = [
      'Hello Kavirox Team,',
      '',
      'I would like to discuss a project with Kavirox.',
      '',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone ? `Phone: ${formData.phone}` : null,
      selectedService ? `Selected Service: ${selectedService}` : null,
      attachmentName ? `Attached Requirement File (please attach manually in email): ${attachmentName}` : null,
      '',
      'Project Overview:',
      formData.message || '(No message provided)',
      '',
      'Looking forward to hearing from you.',
    ]
      .filter((line) => line !== null)
      .join('\n');

    const webmailUrl = getInquiryWebmailUrl({
      source: selectedService ? `Service: ${selectedService}` : 'Discuss a Project Page',
      customSubject: subject,
      customBody: bodyLines,
    });

    const mailtoUrl = `mailto:info@kavirox.space?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines)}`;

    setTimeout(() => {
      setSubmitStatus('success');
      const isMobile =
        /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768;
      if (isMobile) {
        window.location.href = mailtoUrl;
      } else {
        const opened = window.open(webmailUrl, '_blank');
        if (!opened) {
          window.location.href = mailtoUrl;
        }
      }

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 4000);
    }, 350);
  };

  const allOptions = Array.from(
    new Set([
      ...SERVICE_OPTIONS,
      ...serviceLines.map((s) => s.title),
      ...(selectedService ? [selectedService] : []),
    ])
  );

  return (
    <section
      id="contact"
      className={`relative w-full ${isStandalonePage ? 'pt-6 pb-20' : 'py-20 sm:py-28'} bg-bg`}
      aria-label="Discuss a Project"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
        {isStandalonePage && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono text-text-muted hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to home</span>
          </button>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Headline, Trust Pills & Contact Directory */}
          <div className="lg:col-span-6 space-y-8 pt-2">
            <div className="space-y-4">
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] text-text tracking-tight leading-[1.15]">
                Building The Digital Infrastructure Behind{' '}
                <span className="text-primary">Modern Business</span>
              </h1>
              <p className="text-text-muted text-sm sm:text-base leading-relaxed max-w-xl">
                Have an idea, an existing website that needs work, or a digital product you want to
                build? Tell us a little about your project. We&apos;ll review your requirements and
                get back to you with the next steps.
              </p>
            </div>

            {/* 3 Trust Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                'Free consultation',
                'NDA on request',
                'Reply within 1 business day',
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface border border-line text-xs font-medium text-text"
                >
                  <Check className="w-3.5 h-3.5 text-primary stroke-[2.5]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>

            {/* Contact Info Directory Rows */}
            <div className="divide-y divide-line border-t border-line">
              <a
                href="mailto:info@kavirox.space"
                className="flex items-center gap-4 py-4 group transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Email
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-text group-hover:text-primary transition-colors">
                    info@kavirox.space
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 py-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Incubation &amp; Studio
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-text">
                    AIC-GBU, Greater Noida
                  </span>
                </div>
              </div>

              <a
                href="/portfolio"
                className="flex items-center gap-4 py-4 group transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Portfolio
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-text group-hover:text-primary transition-colors">
                    Explore 7 products &amp; projects
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => openEmailInquiry({ source: 'Discuss a Project Directory' })}
                className="w-full flex items-center gap-4 py-4 text-left group transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Quick Inquiry
                  </span>
                  <span className="font-display font-bold text-sm sm:text-base text-text group-hover:text-primary transition-colors">
                    Message us directly
                  </span>
                </div>
              </button>
            </div>

            {/* Social Links */}
            <div className="pt-1">
              <FooterSocials />
            </div>
          </div>

          {/* Right Column: Elevated White Form Card */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-white border border-line shadow-[0_18px_50px_rgba(10,13,10,0.06)] p-6 sm:p-10 space-y-5"
            >
              <div className="space-y-1.5 mb-2">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-text tracking-tight">
                  Tell Us About Your Project
                </h2>
                <p className="text-xs sm:text-sm text-text-muted">
                  Fill this in and we&apos;ll come back with next steps, a timeline and a ballpark.
                </p>
              </div>

              {/* Service Selector (Auto-filled when clicked from Services) */}
              <div className="space-y-1.5">
                <label htmlFor="discuss-service" className="block text-xs font-medium text-text">
                  Service
                </label>
                <select
                  id="discuss-service"
                  value={selectedService}
                  onChange={(e) => handleServiceChange(e.target.value)}
                  className="w-full rounded-lg bg-surface-2 border border-transparent focus:border-primary focus:bg-white px-3.5 py-2.5 text-sm text-text focus:outline-none transition-colors"
                >
                  <option value="">Select a service (optional)</option>
                  {allOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="discuss-name" className="block text-xs font-medium text-text">
                  Name<span className="text-primary ml-0.5">*</span>
                </label>
                <input
                  id="discuss-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  className={`w-full rounded-lg bg-surface-2 border px-3.5 py-2.5 text-sm text-text focus:outline-none focus:bg-white transition-colors ${
                    errors.name ? 'border-red-500' : 'border-transparent focus:border-primary'
                  }`}
                />
                {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="discuss-email" className="block text-xs font-medium text-text">
                  Email<span className="text-primary ml-0.5">*</span>
                </label>
                <input
                  id="discuss-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  className={`w-full rounded-lg bg-surface-2 border px-3.5 py-2.5 text-sm text-text focus:outline-none focus:bg-white transition-colors ${
                    errors.email ? 'border-red-500' : 'border-transparent focus:border-primary'
                  }`}
                />
                {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
              </div>

              {/* Phone Number */}
              <div className="space-y-1.5">
                <label htmlFor="discuss-phone" className="block text-xs font-medium text-text">
                  Phone Number
                </label>
                <input
                  id="discuss-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-lg bg-surface-2 border border-transparent focus:border-primary focus:bg-white px-3.5 py-2.5 text-sm text-text focus:outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="discuss-message" className="block text-xs font-medium text-text">
                  Message
                </label>
                <textarea
                  id="discuss-message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-lg bg-surface-2 border border-transparent focus:border-primary focus:bg-white px-3.5 py-2.5 text-sm text-text focus:outline-none transition-colors resize-y"
                />
              </div>

              {/* Attach Your Requirement */}
              <div className="space-y-1.5">
                <label htmlFor="discuss-file" className="block text-xs font-medium text-text">
                  Attach Your Requirement
                </label>
                <input
                  id="discuss-file"
                  type="file"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setAttachmentName(file ? file.name : '');
                  }}
                  className="block w-full text-xs text-text-muted file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border file:border-line file:text-xs file:font-medium file:bg-surface file:text-text hover:file:border-primary cursor-pointer"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitStatus === 'loading'}
                  className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-ink font-display font-bold text-sm px-7 py-3 hover:brightness-110 transition-all active:scale-95 disabled:opacity-70 cursor-pointer"
                >
                  {submitStatus === 'loading'
                    ? 'Preparing...'
                    : submitStatus === 'success'
                    ? 'Opened email draft'
                    : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
