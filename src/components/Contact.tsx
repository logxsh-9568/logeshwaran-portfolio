import React, { useRef, useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { VenomButton } from './VenomButton';
import { CONTACT_COPY, SITE, SOCIALS, WHATSAPP_URL } from '../data/portfolioData';
import { AlertCircle, FileDown, Loader2, Mail, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_9r7cbgd';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_59hvnqw';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'kpHbOinNchYWLJ_fx';

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const SUBMIT_COOLDOWN_MS = 10_000;
const MIN_FORM_FILL_MS = 1_200;

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const mountedAtRef = useRef<number>(Date.now());
  const submittingRef = useRef<boolean>(false);
  const lastSentAtRef = useRef<number>(0);

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
        .fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' })
        .fromTo(cardRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.3');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent concurrent duplicate submissions
    if (submittingRef.current) return;
    setErrorMessage(null);

    // Basic spam protection: honeypot field & minimum human fill time
    if (formData.website.trim().length > 0) {
      return;
    }
    if (Date.now() - mountedAtRef.current < MIN_FORM_FILL_MS) {
      setErrorMessage('Please take a moment to review your details before sending.');
      return;
    }
    if (Date.now() - lastSentAtRef.current < SUBMIT_COOLDOWN_MS) {
      setErrorMessage('Please wait a few seconds before sending another message.');
      return;
    }

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanMessage = formData.message.trim();

    if (cleanName.length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters).');
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (cleanMessage.length < 5) {
      setErrorMessage('Please enter a message (at least 5 characters).');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    const submittedTime = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: cleanName,
          email: cleanEmail,
          message: cleanMessage,
          time: submittedTime,
          reply_to: cleanEmail,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
          blockHeadless: true,
          limitRate: {
            id: 'logxsh-portfolio-contact',
            throttle: SUBMIT_COOLDOWN_MS,
          },
        }
      );

      lastSentAtRef.current = Date.now();
      setFormData({ name: '', email: '', message: '', website: '' });
      setSubmitted(true);
    } catch (err) {
      const detail =
        err && typeof err === 'object' && 'text' in err && typeof err.text === 'string'
          ? err.text
          : null;
      setErrorMessage(
        detail
          ? `Unable to send message (${detail}). Please try again or email ${SITE.email} directly.`
          : `Unable to send message right now. Please try again or email ${SITE.email} directly.`
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-20 md:py-28 px-4 sm:px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* Section Title */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-10 md:mb-14 z-10">
        <span className="text-[#a31515] font-bold uppercase text-xs sm:text-sm md:text-base tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img src="/assets/icon.svg" alt="" aria-hidden="true" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
          Get In Touch
        </span>
        <h2
          className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight uppercase text-white"
        >
          CONTACT
        </h2>
        <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
      </div>

      {/* Card Form */}
      <div className="relative w-full max-w-4xl z-10">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${SITE.name} on WhatsApp`}
          className="whatsapp-card glass glass-hover mb-8 flex items-center gap-4 rounded-3xl px-6 py-5 md:px-8 relative z-10"
        >
          <span className="whatsapp-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">WhatsApp</span>
            <span className="text-base sm:text-lg md:text-xl font-extrabold text-gray-100">{SITE.phoneDisplay}</span>
          </span>
          <span className="whatsapp-cta ml-auto hidden shrink-0 text-xs font-bold uppercase tracking-wider sm:block">Chat now →</span>
        </a>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 relative z-10">
          <a
            href={`tel:+${SITE.phone}`}
            className="glass glass-hover flex items-center gap-4 rounded-3xl px-6 py-5 md:px-7"
          >
            <span className="glass-chip grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-red-500">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Call</span>
              <span className="text-base sm:text-lg font-extrabold text-gray-100">{SITE.phoneDisplay}</span>
            </span>
          </a>
          <div className="glass flex items-center gap-4 rounded-3xl px-6 py-5 md:px-7">
            <span className="glass-chip grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-red-500">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Location</span>
              <span className="text-sm sm:text-base font-extrabold text-gray-100">{SITE.location}</span>
            </span>
          </div>
        </div>
        <a
          href={SITE.resumeUrl}
          download="Logeshwaran_R_Resume.pdf"
          className="glass glass-hover mb-8 flex items-center gap-4 rounded-3xl px-6 py-5 md:px-8 relative z-10"
        >
          <span className="glass-chip grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-red-500">
            <FileDown className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Resume</span>
            <span className="text-base sm:text-lg font-extrabold text-gray-100">Logeshwaran_R_Resume.pdf</span>
          </span>
          <span className="ml-auto hidden shrink-0 text-xs font-bold uppercase tracking-wider text-red-400 sm:block">Download CV →</span>
        </a>
        <div className="red-halo" style={{ inset: '-14% -10%' }} aria-hidden="true" />
      <div
        ref={cardRef}
        className="glass glass-panel-card w-full p-5 sm:p-8 md:p-14 rounded-3xl relative z-10"
      >
        {submitted ? (
          <div className="py-12 flex flex-col items-center text-center" role="status" aria-live="polite">
            <div className="glass-red w-16 h-16 text-white rounded-full flex items-center justify-center text-3xl font-black mb-4 animate-bounce">
              ✓
            </div>
            <h3 className="text-3xl font-black uppercase tracking-tight text-white mb-3">
              Message Sent!
            </h3>
            <p className="text-lg text-gray-300 font-medium max-w-md mb-6">
              Thanks for reaching out! Your message has been delivered directly to {SITE.email}.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="glass-chip px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-gray-200 hover:text-white transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="flex flex-col gap-7">
            <div className="flex flex-col gap-2 text-center sm:text-left">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">
                {CONTACT_COPY.heading}
              </h3>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                {CONTACT_COPY.description}
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
                {SOCIALS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-chip px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-200 hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Direct Email Header Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full glass-chip flex items-center justify-center text-red-500 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Direct Inquiries</span>
                  <a href={`mailto:${SITE.email}`} className="text-xs sm:text-sm md:text-base font-bold text-white hover:text-red-400 transition-colors break-all">
                    {SITE.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${SITE.available ? 'bg-emerald-500 animate-pulse' : 'bg-gray-500'}`} />
                <span className={`text-xs font-mono uppercase tracking-wider ${SITE.available ? 'text-emerald-400' : 'text-gray-400'}`}>
                  {SITE.available ? 'Open To Internships & Collaborations' : 'Currently Unavailable'}
                </span>
              </div>
            </div>

            {/* Honeypot anti-spam field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={(e) => setFormData((prev) => ({ ...prev, website: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="contact-name" className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-gray-400">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  disabled={isSubmitting}
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3.5 sm:px-6 sm:py-5 glass-input rounded-2xl sm:rounded-3xl text-base sm:text-lg md:text-xl font-medium text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all disabled:opacity-60"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="contact-email" className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-gray-400">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  disabled={isSubmitting}
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@domain.com"
                  className="w-full px-4 py-3.5 sm:px-6 sm:py-5 glass-input rounded-2xl sm:rounded-3xl text-base sm:text-lg md:text-xl font-medium text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all disabled:opacity-60"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-gray-400">
                Message &amp; Opportunity Details
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                disabled={isSubmitting}
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Share details about your internship, project collaboration, or inquiry..."
                className="w-full px-4 py-3.5 sm:px-6 sm:py-5 glass-input rounded-2xl sm:rounded-3xl text-base sm:text-lg md:text-xl font-medium text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all resize-none disabled:opacity-60"
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-red-500/40 bg-red-950/40 px-5 py-4 text-sm text-red-200"
              >
                <AlertCircle className="h-5 w-5 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex flex-col items-center gap-3 mt-2">
              <VenomButton
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                ariaLabel={isSubmitting ? 'Sending message' : 'Send Message'}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </VenomButton>
              {isSubmitting && (
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gray-400">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-red-400" aria-hidden="true" />
                  Delivering via EmailJS...
                </span>
              )}
            </div>
          </form>
        )}
      </div>
      </div>
    </section>
  );
};
