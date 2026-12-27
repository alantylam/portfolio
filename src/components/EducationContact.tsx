import { useState } from 'react';
import { Check, Copy, GraduationCap, Mail } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { handleCardPointerMove, useInView } from '../hooks/useInView';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import './EducationContact.css';

export function EducationContact() {
  const { ref, isVisible } = useInView<HTMLElement>(0.1);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopied(false);
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      <section id="contact" className="section section-subtle" ref={ref}>
        <div className="container">
          <div className={`edu-card surface-card reveal ${isVisible ? 'is-visible' : ''}`} onMouseMove={handleCardPointerMove}>
            <div className="edu-left">
              <div className="edu-icon-wrap" aria-hidden="true">
                <GraduationCap size={22} strokeWidth={1.8} />
              </div>
              <div>
                <div className="edu-eyebrow">Education</div>
                <h3 className="edu-institution">{EDUCATION.institution}</h3>
                <p className="edu-degree">{EDUCATION.degree}</p>
              </div>
            </div>
            <div className="edu-right">
              <div className="edu-period">{EDUCATION.period}</div>
              <div className="edu-location">{EDUCATION.location}</div>
            </div>
          </div>

          <div className={`contact-block reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
            <span className="section-eyebrow">Get in Touch</span>
            <h2 className="contact-title">Let’s build something reliable.</h2>
            <p className="contact-subtitle">
              Always open to connecting with fellow engineers, discussing distributed systems, or
              exploring impactful opportunities.
            </p>

            <div className="contact-actions">
              <button
                id="copy-email-btn"
                type="button"
                className={`btn btn-primary contact-copy-btn ${copied ? 'is-copied' : ''}`}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={17} strokeWidth={2.2} /> : <Copy size={16} strokeWidth={2} />}
                {copied ? 'Email copied' : PROFILE.email}
              </button>

              <a href={`mailto:${PROFILE.email}`} className="btn btn-secondary">
                <Mail size={16} strokeWidth={1.9} />
                Send Email
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <GitHubIcon size={16} />
                GitHub
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <LinkedInIcon size={16} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-copy">
            © {new Date().getFullYear()} {PROFILE.displayName}. Built with React, TypeScript &amp;
            Vite.
          </div>
          <div className="footer-links">
            <a href="#top">Back to top</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
