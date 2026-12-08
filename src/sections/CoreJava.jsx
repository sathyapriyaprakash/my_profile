import { useState } from 'react';
import { motion } from 'framer-motion';
import { Braces, Cpu, Layers } from 'lucide-react';
import { CORE_JAVA_PILLARS } from '../data/skills';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TiltCard } from '../components/ui/TiltCard';
import './CoreJava.css';

const JAVA_SNIPPETS = {
  oop: `public abstract class DigitalSolution {
    private final String developer = "Sathyapriya";

    public abstract void architect();

    public String summary() {
        return developer + " · Clean OOP & Modularity";
    }
}`,
  dsa: `public int binarySearch(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
  collections: `Map<String, List<String>> skillGraph = new HashMap<>();
skillGraph.put("Backend", List.of("Java", "Node.js", "MongoDB"));
skillGraph.put("Frontend", List.of("React", "Vite", "CSS3"));

skillGraph.forEach((domain, stack) ->
    System.out.println(domain + " -> " + String.join(", ", stack))
);`,
  'clean-code': `public record ProblemSpec(String input, String constraint) {
    public boolean isValid() {
        return input != null && !input.isBlank();
    }
}`,
};

export function CoreJava() {
  const [selectedId, setSelectedId] = useState(CORE_JAVA_PILLARS[0].id);

  return (
    <section id="core-java" className="section-block core-java">
      <div className="container">
        <SectionHeading
          kicker="04 / Core Java"
          title="Structured Java problem solving & OOP mastery."
          subtitle="Applying object-oriented design, collections, and algorithmic thinking to write predictable, maintainable code."
        />

        <div className="java__layout">
          <div className="java__pillars">
            {CORE_JAVA_PILLARS.map((pillar, idx) => {
              const isSelected = pillar.id === selectedId;
              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  className={`java__pillar-btn glass-surface ${isSelected ? 'is-selected' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <div className="java__pillar-top">
                    <span className="java__pillar-tag">{pillar.tag}</span>
                    <Cpu size={16} className="java__pillar-icon" />
                  </div>
                  <h3 className="java__pillar-title">{pillar.title}</h3>
                  <p className="java__pillar-desc">{pillar.description}</p>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard className="java__inspector" maxTilt={5}>
              <div className="java__inspector-bar">
                <div className="java__dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="java__filename">
                  <Braces size={14} />
                  {selectedId}.java
                </span>
                <span className="java__badge">
                  <Layers size={13} />
                  Core Java
                </span>
              </div>
              <pre className="java__code">
                <code>{JAVA_SNIPPETS[selectedId]}</code>
              </pre>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
