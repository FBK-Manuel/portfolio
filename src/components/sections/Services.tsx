import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import { services } from '@/data/services';
import SectionHeading from '@/components/ui/SectionHeading';
import { FiLayers, FiServer, FiSmartphone, FiCloud, FiCreditCard, FiZap } from 'react-icons/fi';

const iconMap: Record<string, React.ReactNode> = {
  layers: <FiLayers size={24} />,
  server: <FiServer size={24} />,
  smartphone: <FiSmartphone size={24} />,
  cloud: <FiCloud size={24} />,
  'credit-card': <FiCreditCard size={24} />,
  plug: <FiZap size={24} />,
};

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What I Can Build"
          subtitle="Comprehensive development services covering the full product lifecycle."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
            return (
              <motion.div
                key={service.id}
                ref={ref}
                initial="hidden"
                animate={isVisible ? 'visible' : 'hidden'}
                variants={fadeInUp}
                className="group bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 hover:shadow-xl hover:border-[var(--accent)]/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)] mb-4 group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                  {iconMap[service.icon] || <FiLayers size={24} />}
                </div>
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
