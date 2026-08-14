import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import { PERSONAL_INFO, STATS } from '@/data/constants';
import SectionHeading from '@/components/ui/SectionHeading';

export default function About() {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={PERSONAL_INFO.aboutHeadline}
          subtitle="A developer who bridges the gap between technical complexity and user experience."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="space-y-6"
          >
            {PERSONAL_INFO.aboutContent.map((paragraph, index) => (
              <motion.p
                key={index}
                variants={fadeInUp}
                className="text-[var(--text-secondary)] leading-relaxed text-lg"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 pt-4">
              {['Clean Architecture', 'Maintainable Code', 'Security', 'Performance', 'Scalability', 'User Experience'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-sm font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded-lg border border-[var(--border-color)]"
                  >
                    {tag}
                  </span>
                )
              )}
            </motion.div>
          </motion.div>

          {/* Skills Visual */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="space-y-4"
          >
            {[
              { label: 'Frontend Development', value: 95 },
              { label: 'Backend Engineering', value: 92 },
              { label: 'API Development', value: 90 },
              // { label: 'Mobile Development', value: 85 },
              { label: 'Database Architecture', value: 88 },
              { label: 'System Integration', value: 87 },
            ].map((skill) => (
              <motion.div key={skill.label} variants={fadeInUp} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium text-[var(--text-primary)]">{skill.label}</span>
                  <span className="text-[var(--text-muted)]">{skill.value}%</span>
                </div>
                <div className="h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                    className="h-full bg-[var(--accent)] rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          ref={statsRef}
          initial="hidden"
          animate={statsVisible ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 text-center hover:border-[var(--accent)]/30 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-bold text-[var(--accent)] mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
