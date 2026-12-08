import { motion } from 'framer-motion';
import { Award, ExternalLink, FolderCheck } from 'lucide-react';
import { CERTIFICATIONS_CONFIG } from '../data/certifications';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import './EditableSections.css';

export function Certifications() {
  const { headline, note, items } = CERTIFICATIONS_CONFIG;

  return (
    <section id="certifications" className="section-block editable-section">
      <div className="container">
        <SectionHeading
          kicker="07 / Certifications"
          title={headline}
          subtitle={note}
        />

        {items.length > 0 ? (
          <div className="editable-grid">
            {items.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <TiltCard className="editable-card" maxTilt={5}>
                  <div className="editable-card__inner">
                    <div className="editable-card__top">
                      <span className="editable-card__badge">
                        {cert.category || cert.date}
                      </span>
                      <Award size={18} className="editable-card__icon" />
                    </div>
                    <h3 className="editable-card__title">{cert.title}</h3>
                    <p className="editable-card__org">{cert.issuer}</p>
                    {cert.summary && (
                      <p className="editable-card__summary">{cert.summary}</p>
                    )}
                    {cert.tags?.length > 0 && (
                      <div className="editable-card__tags">
                        {cert.tags.map((tag) => (
                          <span key={tag} className="editable-card__tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editable-card__link"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink size={15} />
                      </a>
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
                    <FolderCheck size={15} />
                    <span>Editable Credential Vault</span>
                  </span>
                  <h3 className="editable-placeholder__title">
                    Ready for Verified Certificates &amp; Badges
                  </h3>
                  <p className="editable-placeholder__desc">{note}</p>
                </div>
                <div className="editable-placeholder__right">
                  <div className="editable-placeholder__stat">
                    <Award size={18} />
                    <span>Zero Placeholder Claims</span>
                  </div>
                  <code className="editable-placeholder__code">src/data/certifications.js</code>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        )}
      </div>
    </section>
  );
}
