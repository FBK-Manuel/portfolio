import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import { projects } from '@/data/projects';
import { Project } from '@/types';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectModal from '@/components/projects/ProjectModal';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 lg:py-32 bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of projects that demonstrate full-stack development, system architecture, and problem-solving capabilities."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => {
            const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
            return (
              <motion.div
                key={project.id}
                ref={ref}
                initial="hidden"
                animate={isVisible ? 'visible' : 'hidden'}
                variants={fadeInUp}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl overflow-hidden hover:shadow-xl hover:border-[var(--accent)]/30 transition-all duration-300 h-full flex flex-col">
                  {/* Project Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-[var(--accent)]/10 to-[var(--accent)]/5 flex items-center justify-center border-b border-[var(--border-color)]">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center">
                        <span className="text-2xl font-bold text-[var(--accent)]">
                          {project.name.charAt(0)}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-medium bg-[var(--bg-secondary)] text-[var(--text-secondary)] rounded border border-[var(--border-color)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs font-medium text-[var(--text-muted)]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 mt-6 pt-4 border-t border-[var(--border-color)]">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                        >
                          <FiGithub size={14} />
                          Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                        >
                          <FiExternalLink size={14} />
                          Live Demo
                        </a>
                      )}
                      <span className="text-sm text-[var(--accent)] ml-auto font-medium">
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
