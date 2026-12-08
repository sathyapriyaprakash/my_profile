import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from '../ui/MagneticButton';
import './Footer.css';

export function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__name">{PROFILE.name}</span>
          <span className="footer__sub">
            {PROFILE.college} · {PROFILE.location}
          </span>
        </div>

        <div className="footer__socials">
          <a
            href={`mailto:${PROFILE.contact.email}`}
            aria-label="Email"
            className="footer__icon-link"
          >
            <Mail size={17} />
          </a>
          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="footer__icon-link"
          >
            <Github size={17} />
          </a>
          <a
            href={PROFILE.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="footer__icon-link"
          >
            <Linkedin size={17} />
          </a>
        </div>

        <div className="footer__right">
          <span className="footer__copy">
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <MagneticButton
            variant="icon"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
