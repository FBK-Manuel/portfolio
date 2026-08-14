import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { fadeInUp, slideInLeft } from '@/utils/animations';
import { experiences } from '@/data/experience';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Professional Experience"
          subtitle="A track record of building production-grade applications across various industries."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[var(--border-color)] md:-translate-x-px" />

          {experiences.map((exp, index) => {
            const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
            const isLeft = index % 2 === 0;

            return (
              <div
                key={exp.id}
                ref={ref}
                className={`relative mb-12 md:mb-0 md:grid md:grid-cols-2 md:gap-8 ${
                  index > 0 ? 'md:mt-12' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 top-0 w-3 h-3 bg-[var(--accent)] rounded-full border-2 border-[var(--bg-primary)] md:-translate-x-1.5 z-10" />

                {/* Content */}
                <motion.div
                  initial="hidden"
                  animate={isVisible ? 'visible' : 'hidden'}
                  variants={isLeft ? slideInLeft : fadeInUp}
                  className={`pl-12 md:pl-0 ${
                    isLeft ? 'md:col-start-1 md:text-right md:pr-8' : 'md:col-start-2 md:pl-8'
                  }`}
                >
                  <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 hover:shadow-lg hover:border-[var(--accent)]/20 transition-all duration-300">
                    <span className="text-sm font-medium text-[var(--accent)]">
                      {exp.date}
                    </span>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mt-1">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-[var(--text-secondary)] mt-1">
                      {exp.company}
                    </p>
                    <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded border border-[var(--border-color)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-2">
                      {exp.contributions.slice(0, 3).map((contribution, i) => (
                        <li
                          key={i}
                          className="text-sm text-[var(--text-muted)] flex items-start gap-2"
                        >
                          <span className="text-[var(--accent)] mt-1">›</span>
                          {contribution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
