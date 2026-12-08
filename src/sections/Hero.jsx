import { lazy, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MagneticButton } from '../components/ui/MagneticButton';
import { ProfileFrame } from '../components/ui/ProfileFrame';
import './Hero.css';

const HeroCanvas = lazy(() =>
  import('../components/three/HeroCanvas').then((mod) => ({ default: mod.HeroCanvas }))
);

export function Hero({ pointerRef }) {
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  const handleScrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResumeClick = (event) => {
    if (PROFILE.resumePath) return;
    event.preventDefault();
    setResumeNoticeOpen(true);
  };

  return (
    <section id="home" className="hero">
      {/* Interactive 3D Liquid Glass & Particle Canvas */}
      <div className="hero__canvas-wrap" aria-hidden="true">
        <Suspense fallback={<div className="hero__canvas-fallback" />}>
          <HeroCanvas pointerRef={pointerRef} />
        </Suspense>
      </div>

      {/* Atmospheric Radial Depth Mask */}
      <div className="hero__vignette" aria-hidden="true" />

      <div className="container hero__container">
        <div className="hero__grid">
          {/* Left Column: Bold Editorial Typography & CTAs */}
          <div className="hero__content">
            <motion.div
              className="hero__greeting-pill glass-surface"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="hero__pulse-dot" aria-hidden="true" />
              <span className="mono-kicker">{PROFILE.greeting}</span>
            </motion.div>

            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="hero__title-first">SATHYAPRIYA</span>
              <span className="hero__title-last gradient-text">PRAKASH</span>
            </motion.h1>

            <motion.div
              className="hero__roles"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {PROFILE.roles.map((role, idx) => (
                <span key={role} className="hero__role-item">
                  <span>{role}</span>
                  {idx < PROFILE.roles.length - 1 && (
                    <span className="hero__role-sep" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </motion.div>

            <motion.p
              className="hero__tagline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              {PROFILE.heroTagline}
            </motion.p>

            <motion.div
              className="hero__cta-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagneticButton
                href="#projects"
                variant="primary"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo('#projects');
                }}
              >
                <span>View My Projects</span>
                <ArrowUpRight size={18} />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumePath || '#resume'}
                variant="glass"
                download={Boolean(PROFILE.resumePath)}
                onClick={handleResumeClick}
              >
                <Download size={17} />
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="hero__meta-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="hero__socials">
                <MagneticButton
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="icon"
                  aria-label="GitHub Profile"
                >
                  <Github size={19} />
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="icon"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={19} />
                </MagneticButton>
                <MagneticButton
                  href={`mailto:${PROFILE.contact.email}`}
                  variant="icon"
                  aria-label="Send Email"
                >
                  <Mail size={19} />
                </MagneticButton>
              </div>

              <div className="hero__location">
                <MapPin size={15} className="hero__location-icon" />
                <span>{PROFILE.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Profile Portrait Layered with 3D Depth */}
          <motion.div
            className="hero__visual-stage"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero__portrait-cluster">
              <ProfileFrame
                src={PROFILE.image}
                alt={PROFILE.imageAlt}
                variant="hero"
                badgeText="CSE · 3rd Year"
              />
              <div className="hero__glass-chip glass-surface">
                <span className="hero__chip-label">Institution</span>
                <span className="hero__chip-value">{PROFILE.college}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          className="hero__scroll-indicator"
          onClick={() => handleScrollTo('#about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          aria-label="Scroll to About section"
        >
          <span className="hero__scroll-text">Scroll to explore</span>
          <span className="hero__scroll-pill">
            <ArrowDown size={15} className="hero__scroll-arrow" />
          </span>
        </motion.button>
      </div>

      {/* Resume Modal when no static PDF is uploaded yet */}
      <AnimatePresence>
        {resumeNoticeOpen && (
          <motion.div
            className="resume-modal__backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeNoticeOpen(false)}
          >
            <motion.div
              className="resume-modal glass-surface"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-modal-title"
            >
              <button
                type="button"
                className="resume-modal__close"
                onClick={() => setResumeNoticeOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
              <span className="mono-kicker">Resume Ready</span>
              <h3 id="resume-modal-title" className="resume-modal__title">
                Request or Add Resume PDF
              </h3>
              <p className="resume-modal__desc">
                Drop your resume PDF at <code>public/resume.pdf</code> and set{' '}
                <code>resumePath: &apos;/resume.pdf&apos;</code> in{' '}
                <code>src/data/profile.js</code> to enable one-click downloads, or
                reach out directly via email.
              </p>
              <div className="resume-modal__actions">
                <MagneticButton
                  href={`mailto:${PROFILE.contact.email}?subject=Resume%20Request%20-%20Sathyapriya%20Prakash`}
                  variant="primary"
                >
                  <Mail size={16} />
                  <span>Request via Email</span>
                </MagneticButton>
                <MagneticButton
                  variant="glass"
                  onClick={() => setResumeNoticeOpen(false)}
                >
                  Close
                </MagneticButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
