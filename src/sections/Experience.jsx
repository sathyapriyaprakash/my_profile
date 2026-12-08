import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Rocket } from 'lucide-react';
import { EXPERIENCE_CONFIG } from '../data/experience';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import './EditableSections.css';

export function Experience() {
  const { statusBadge, headline, note, entries } = EXPERIENCE_CONFIG;

  return (
    <section id="experience" className="section-block editable-section">
      <div className="container">
        <SectionHeading
          kicker="06 / Experience"
          title={headline}
          subtitle={note}
        />

        {entries.length > 0 ? (
          <div className="editable-grid">
            {entries.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <TiltCard className="editable-card" maxTilt={5}>
                  <div className="editable-card__inner">
                    <div className="editable-card__top">
                      <span className="editable-card__badge">
                        {entry.domain || entry.period}
                      </span>
                      {entry.location ? (
                        <span className="editable-card__meta">
                          <MapPin size={14} />
                          {entry.location}
                        </span>
                      ) : (
                        <span className="editable-card__meta">
                          <Briefcase size={14} />
                          {entry.period}
                        </span>
                      )}
                    </div>
                    <h3 className="editable-card__title">{entry.organization}</h3>
                    <p className="editable-card__org">{entry.role}</p>
                    {entry.summary && (
                      <p className="editable-card__summary">{entry.summary}</p>
                    )}
                    {entry.bullets?.length > 0 && (
                      <ul className="editable-card__bullets">
                        {entry.bullets.map((point, pointIdx) => (
                          <li key={pointIdx}>{point}</li>
                        ))}
                      </ul>
                    )}
                    {entry.tags?.length > 0 && (
                      <div className="editable-card__tags">
                        {entry.tags.map((tag) => (
                          <span key={tag} className="editable-card__tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65 }}
          >
            <TiltCard className="editable-placeholder" maxTilt={4}>
              <div className="editable-placeholder__inner">
                <div className="editable-placeholder__left">
                  <span className="editable-placeholder__pill">
                    <Rocket size={15} />
                    <span>{statusBadge}</span>
                  </span>
                  <h3 className="editable-placeholder__title">
                    Actively Seeking Web Development &amp; Software Internships
                  </h3>
                  <p className="editable-placeholder__desc">
                    Currently in Third Year B.E. Computer Science Engineering at K.S.R. College of
                    Engineering, building real-world React, Java, and AI-integrated projects.{' '}
                    {note}
                  </p>
                </div>
                <div className="editable-placeholder__right">
                  <div className="editable-placeholder__stat">
                    <Briefcase size={18} />
                    <span>Frontend · Full-Stack · Java</span>
                  </div>
                  <div className="editable-placeholder__stat">
                    <Calendar size={18} />
                    <span>Available for Internships</span>
                  </div>
                  <MagneticButton href="#contact" variant="primary">
                    Discuss an Opportunity
                  </MagneticButton>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        )}
      </div>
    </section>
  );
}
