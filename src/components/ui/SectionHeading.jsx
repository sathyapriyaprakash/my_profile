import { motion } from 'framer-motion';
import './SectionHeading.css';

export function SectionHeading({ kicker, title, subtitle, align = 'left' }) {
  return (
    <motion.div
      className={`section-heading section-heading--${align}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="section-heading__kicker-row">
        <span className="section-heading__line" aria-hidden="true" />
        <span className="mono-kicker">{kicker}</span>
      </div>
      <h2 className="section-heading__title">{title}</h2>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </motion.div>
  );
}
