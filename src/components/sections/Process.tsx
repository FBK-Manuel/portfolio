import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import { PROCESS_STEPS } from '@/data/constants';
import SectionHeading from '@/components/ui/SectionHeading';
import { FiSearch, FiLayout, FiCode, FiCheckCircle, FiUploadCloud, FiLifeBuoy } from 'react-icons/fi';

const stepIcons = [
  <FiSearch key="1" size={20} />,
  <FiLayout key="2" size={20} />,
  <FiCode key="3" size={20} />,
  <FiCheckCircle key="4" size={20} />,
  <FiUploadCloud key="5" size={20} />,
  <FiLifeBuoy key="6" size={20} />,
];

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-32 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Development Process"
          subtitle="A structured approach to building products that work."
        />

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line - Desktop */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--border-color)] to-transparent" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8"
          >
            {PROCESS_STEPS.map((step, index) => {
              const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
              return (
                <motion.div
                  key={step.number}
                  ref={ref}
                  initial="hidden"
                  animate={isVisible ? 'visible' : 'hidden'}
                  variants={fadeInUp}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Step Number & Icon */}
                  <div className="relative z-10 w-24 h-24 rounded-full bg-[var(--bg-card)] border-2 border-[var(--border-color)] flex flex-col items-center justify-center gap-1 hover:border-[var(--accent)] hover:shadow-lg hover:shadow-[var(--accent)]/10 transition-all duration-300">
                    <span className="text-xs font-bold text-[var(--accent)]">
                      {step.number}
                    </span>
                    <span className="text-[var(--accent)]">
                      {stepIcons[index]}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="mt-4 space-y-2">
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-[200px]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
