import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ProfileFrame } from '../components/ui/ProfileFrame';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import './About.css';

const HIGHLIGHT_ICONS = [MapPin, GraduationCap, Terminal, Sparkles];

export function About() {
  return (
    <section id="about" className="section-block about">
      <div className="container">
        <SectionHeading
          kicker="01 / About Me"
          title="Crafting interfaces where engineering meets visual clarity."
          subtitle="Computer Science Engineering student combining full-stack curiosity, Java fundamentals, and AI-assisted workflows."
        />

        <div className="about__grid">
          <motion.div
            className="about__portrait-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProfileFrame
              src={PROFILE.image}
              alt={PROFILE.imageAlt}
              variant="about"
              badgeText={PROFILE.location}
            />
          </motion.div>

          <div className="about__content-col">
            <motion.div
              className="about__bio glass-surface"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="about__paragraph">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <div className="about__highlights">
              {PROFILE.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <TiltCard className="about__highlight-card" maxTilt={6}>
                      <div className="about__highlight-inner">
                        <span className="about__highlight-icon">
                          <Icon size={18} />
                        </span>
                        <div>
                          <span className="about__highlight-label">{item.label}</span>
                          <p className="about__highlight-value">{item.value}</p>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
