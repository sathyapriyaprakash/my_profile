import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import './Contact.css';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', subject: '', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  const handleComposeSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Sathyapriya,\n\n${formState.message.trim()}\n\nBest,\n${formState.name.trim()}`
    );
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-block contact">
      <div className="container">
        <SectionHeading
          kicker="08 / Contact"
          title="Let's build something remarkable together."
          subtitle="Reach out for web development collaborations, Java engineering discussions, UI/UX projects, or internship opportunities."
        />

        <div className="contact__grid">
          <motion.div
            className="contact__channels"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
          >
            <TiltCard className="contact__card" maxTilt={5}>
              <div className="contact__card-inner">
                <span className="contact__card-kicker">Direct Email</span>
                <a href={`mailto:${PROFILE.contact.email}`} className="contact__email-link">
                  <Mail size={20} />
                  <span>{PROFILE.contact.email}</span>
                </a>
                <div className="contact__email-actions">
                  <MagneticButton href={`mailto:${PROFILE.contact.email}`} variant="primary">
                    <span>Send Email</span>
                    <ArrowUpRight size={16} />
                  </MagneticButton>
                  <MagneticButton variant="glass" onClick={handleCopyEmail}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>

            <div className="contact__social-grid">
              <TiltCard className="contact__social-card" maxTilt={6}>
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-inner"
                >
                  <span className="contact__social-icon">
                    <Github size={20} />
                  </span>
                  <div>
                    <span className="contact__social-label">GitHub</span>
                    <p className="contact__social-handle">@sathyapriyaprakash</p>
                  </div>
                  <ArrowUpRight size={17} className="contact__social-arrow" />
                </a>
              </TiltCard>

              <TiltCard className="contact__social-card" maxTilt={6}>
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-inner"
                >
                  <span className="contact__social-icon">
                    <Linkedin size={20} />
                  </span>
                  <div>
                    <span className="contact__social-label">LinkedIn</span>
                    <p className="contact__social-handle">in/sathyapriyaprakash</p>
                  </div>
                  <ArrowUpRight size={17} className="contact__social-arrow" />
                </a>
              </TiltCard>
            </div>

            <div className="contact__location glass-surface">
              <MapPin size={18} className="contact__location-icon" />
              <span>{PROFILE.contact.location}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <TiltCard className="contact__form-card" maxTilt={4}>
              <form className="contact__form" onSubmit={handleComposeSubmit}>
                <h3 className="contact__form-title">Quick Message Composer</h3>
                <p className="contact__form-sub">
                  Draft a message below to launch your default mail client pre-addressed to{' '}
                  {PROFILE.contact.email}.
                </p>

                <label className="contact__field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    placeholder="e.g. Ananya"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  />
                </label>

                <label className="contact__field">
                  <span>Subject</span>
                  <input
                    type="text"
                    placeholder="Internship / Collaboration / Project Inquiry"
                    value={formState.subject}
                    onChange={(e) => setFormState((s) => ({ ...s, subject: e.target.value }))}
                  />
                </label>

                <label className="contact__field">
                  <span>Message</span>
                  <textarea
                    rows={4}
                    placeholder="Share a quick note about your project or opportunity..."
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    required
                  />
                </label>

                <MagneticButton type="submit" variant="primary" className="contact__submit">
                  <Send size={16} />
                  <span>Open in Mail App</span>
                </MagneticButton>
              </form>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
