import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Palette, Server, Sparkles, Users } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import './Skills.css';

const ICON_MAP = {
  Globe,
  Code2,
  Server,
  Palette,
  Sparkles,
  Users,
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section id="skills" className="section-block skills">
      <div className="container">
        <SectionHeading
          kicker="03 / Technical Skills"
          title="Tools, languages & creative systems."
          subtitle="A practical stack spanning frontend engineering, core programming, backend APIs, UI/UX design, and AI-assisted workflows."
        />

        <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`skills__filter-btn ${activeCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveCategory('all')}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`skills__filter-btn ${activeCategory === category.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="skills__grid">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName] || Code2;
            const glowColor =
              category.accent === 'violet'
                ? 'rgba(139, 92, 246, 0.2)'
                : category.accent === 'blue'
                ? 'rgba(59, 130, 246, 0.2)'
                : category.accent === 'pink'
                ? 'rgba(236, 72, 153, 0.18)'
                : 'rgba(34, 211, 238, 0.2)';

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard className="skills__card" maxTilt={7} glowColor={glowColor}>
                  <div className="skills__card-inner">
                    <div className="skills__card-header">
                      <span className={`skills__icon skills__icon--${category.accent}`}>
                        <Icon size={21} />
                      </span>
                      <div>
                        <h3 className="skills__card-title">{category.title}</h3>
                        <p className="skills__card-sub">{category.subtitle}</p>
                      </div>
                    </div>

                    <ul className="skills__pill-list">
                      {category.items.map((skill) => (
                        <li key={skill} className="skills__pill">
                          <span className="skills__pill-dot" aria-hidden="true" />
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
