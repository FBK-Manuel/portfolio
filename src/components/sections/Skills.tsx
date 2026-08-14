import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import { skillCategories } from '@/data/skills';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-32 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Technologies & Tools"
          subtitle="The technologies I use to build scalable, reliable, and maintainable applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => {
            const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
            return (
              <motion.div
                key={category.name}
                ref={ref}
                initial="hidden"
                animate={isVisible ? 'visible' : 'hidden'}
                variants={staggerContainer}
                className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 hover:shadow-lg hover:border-[var(--accent)]/20 transition-all duration-300"
                style={{ transitionDelay: `${catIndex * 50}ms` }}
              >
                <motion.h3
                  variants={fadeInUp}
                  className="text-lg font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                  {category.name}
                </motion.h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => (
                    <motion.span
                      key={skill.name}
                      variants={fadeInUp}
                      custom={index}
                      className="px-3 py-1.5 text-sm font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded-lg border border-[var(--border-color)] hover:border-[var(--accent)]/30 hover:text-[var(--accent)] transition-colors cursor-default"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
