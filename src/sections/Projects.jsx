import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Coffee,
  Cpu,
  FileSearch,
  Gamepad2,
  Github,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import './Projects.css';

function ProjectMockup({ type }) {
  if (type === 'pokequest') {
    return (
      <div className="mockup mockup--pokequest" aria-hidden="true">
        <div className="mockup__topbar">
          <span className="mockup__pill-live">PokéAPI Live</span>
          <span className="mockup__code-tag">Team Builder · Compare</span>
        </div>
        <div className="mockup__poke-grid">
          <div className="mockup__poke-card">
            <Gamepad2 size={20} className="mockup__icon-cyan" />
            <span className="mockup__poke-name">Discovery</span>
            <span className="mockup__poke-meta">Search &amp; Filter</span>
          </div>
          <div className="mockup__poke-card">
            <Layers size={20} className="mockup__icon-violet" />
            <span className="mockup__poke-name">Collection</span>
            <span className="mockup__poke-meta">Compare Stats</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'resume-ai') {
    return (
      <div className="mockup mockup--resume" aria-hidden="true">
        <div className="mockup__topbar">
          <span className="mockup__pill-live mockup__pill-live--violet">Gemini API</span>
          <span className="mockup__code-tag">Streamlit · PDF Engine</span>
        </div>
        <div className="mockup__pipeline">
          <div className="mockup__step">
            <FileSearch size={18} className="mockup__icon-violet" />
            <span>Resume Parse</span>
          </div>
          <span className="mockup__arrow">→</span>
          <div className="mockup__step">
            <Cpu size={18} className="mockup__icon-cyan" />
            <span>Skill Extraction</span>
          </div>
          <span className="mockup__arrow">→</span>
          <div className="mockup__step">
            <Sparkles size={18} className="mockup__icon-blue" />
            <span>Career Paths</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup mockup--cafe" aria-hidden="true">
      <div className="mockup__topbar">
        <span className="mockup__pill-live mockup__pill-live--blue">Responsive UI</span>
        <span className="mockup__code-tag">HTML · CSS · JS</span>
      </div>
      <div className="mockup__cafe-menu">
        <div className="mockup__cafe-header">
          <Coffee size={19} className="mockup__icon-cyan" />
          <span>Curated Cafe Menu</span>
        </div>
        <div className="mockup__cafe-rows">
          <div className="mockup__cafe-row">
            <span>Espresso Craft</span>
            <span className="mockup__cafe-line" />
            <span>Signature</span>
          </div>
          <div className="mockup__cafe-row">
            <span>Artisan Pastries</span>
            <span className="mockup__cafe-line" />
            <span>Fresh</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-block projects">
      <div className="container">
        <SectionHeading
          kicker="05 / Featured Projects"
          title="Interactive builds & applied problem solving."
          subtitle="Selected web applications and AI-powered tools built with clean architecture, modern APIs, and responsive design."
        />

        <div className="projects__list">
          {PROJECTS.map((project, idx) => {
            const glowColor =
              project.accent === 'violet'
                ? 'rgba(139, 92, 246, 0.22)'
                : project.accent === 'blue'
                ? 'rgba(59, 130, 246, 0.2)'
                : 'rgba(34, 211, 238, 0.22)';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.04 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard className="project-card" maxTilt={4.5} glowColor={glowColor}>
                  <div className="project-card__grid">
                    <div className="project-card__info">
                      <div className="project-card__meta">
                        <span className="project-card__index">{project.index}</span>
                        <span className="project-card__category">{project.category}</span>
                      </div>

                      <h3 className="project-card__title">{project.title}</h3>
                      <p className="project-card__summary">{project.summary}</p>

                      <ul className="project-card__highlights">
                        {project.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>

                      <div className="project-card__tags">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="project-card__tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-card__actions">
                        {project.liveUrl && (
                          <MagneticButton
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="primary"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight size={17} />
                          </MagneticButton>
                        )}
                        {project.githubUrl && (
                          <MagneticButton
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="glass"
                          >
                            <Github size={17} />
                            <span>Source Code</span>
                          </MagneticButton>
                        )}
                        {!project.liveUrl && !project.githubUrl && (
                          <span className="project-card__private-note">
                            Local / Academic AI Project Build
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="project-card__visual">
                      <ProjectMockup type={project.mockupType} />
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
