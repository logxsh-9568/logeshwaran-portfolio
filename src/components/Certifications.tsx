import React, { useRef, useEffect } from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS, CERTIFICATIONS_SUMMARY } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const Certifications: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
        .fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' })
        .fromTo(cardRef.current, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }, '-=0.25');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      <div ref={titleRef} className="flex flex-col items-center text-center mb-10 md:mb-12 z-10">
        <span className="text-[#a31515] font-bold uppercase text-xs sm:text-sm md:text-base tracking-[0.2em] mb-2">
          Verified Milestones
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight uppercase text-white text-center">
          CERTIFICATIONS &amp; ACHIEVEMENTS
        </h2>
        <div className="w-20 h-1.5 bg-[#a31515] mt-3 rounded-full" />
      </div>

      <div ref={cardRef} className="relative w-full max-w-5xl z-10">
        <div className="red-halo" aria-hidden="true" />
        <div className="glass glass-panel-card relative rounded-3xl p-5 sm:p-7 md:p-10 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="glass-chip-red w-12 h-12 rounded-2xl flex items-center justify-center text-white shrink-0">
                <Award className="w-6 h-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">
                  {CERTIFICATIONS_SUMMARY.headline}
                </h3>
                <p className="text-xs md:text-sm text-gray-400 mt-1">
                  {CERTIFICATIONS_SUMMARY.note}
                </p>
              </div>
            </div>
            <span className="glass-chip px-4 py-2 rounded-full text-sm font-black text-red-400 shrink-0 self-start sm:self-center">
              {CERTIFICATIONS_SUMMARY.totalCount} Certificates
            </span>
          </div>

          {CERTIFICATIONS.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="glass glass-grid-card rounded-2xl p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <h4 className="font-bold text-base text-white">{cert.title}</h4>
                    <p className="text-xs text-gray-400 mt-1">
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ''}
                    </p>
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${cert.title} credential`}
                      className="glass-chip p-2 rounded-full text-gray-200 hover:text-white shrink-0"
                    >
                      <ExternalLink className="w-4 h-4 text-red-400" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
