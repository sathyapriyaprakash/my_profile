import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/education';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Education.css';

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const sectionRef = useRef(null);
  const progressLineRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current.querySelector('.edu__timeline'),
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.edu__item', {
        opacity: 0,
        y: 36,
        duration: 0.75,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.edu__timeline',
          start: 'top 92%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="education" ref={sectionRef} className="section-block education">
      <div className="container">
        <SectionHeading
          kicker="02 / Education"
          title="Academic foundation & engineering journey."
          subtitle="Building strong Computer Science fundamentals alongside consistent academic performance."
        />

        <div className="edu__timeline">
          <div className="edu__rail" aria-hidden="true">
            <div ref={progressLineRef} className="edu__rail-progress" />
          </div>

          <div className="edu__items">
            {EDUCATION.map((item, idx) => {
              const Icon = idx === 0 ? GraduationCap : idx === 1 ? BookOpen : Award;
              return (
                <article key={item.id} className={`edu__item edu__item--${item.accent}`}>
                  <div className="edu__node" aria-hidden="true">
                    <span className="edu__node-core" />
                  </div>

                  <TiltCard className="edu__card" maxTilt={5}>
                    <div className="edu__card-inner">
                      <div className="edu__card-top">
                        <span className="edu__period">{item.period}</span>
                        <span className="edu__metric">{item.metric}</span>
                      </div>

                      <div className="edu__title-row">
                        <span className="edu__icon">
                          <Icon size={20} />
                        </span>
                        <div>
                          <h3 className="edu__institution">{item.institution}</h3>
                          <p className="edu__program">{item.program}</p>
                        </div>
                      </div>

                      <div className="edu__footer">
                        <span className="edu__detail">{item.detail}</span>
                        <span className="edu__location">
                          <MapPin size={14} />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
