import { motion } from 'framer-motion';
import { Project } from '@/types';
import { FiGithub, FiExternalLink, FiX, FiCheck } from 'react-icons/fi';
import { useEffect } from 'react';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-[var(--bg-primary)] border-b border-[var(--border-color)] p-6 flex items-center justify-between z-10 rounded-t-2xl">
          <div>
            <span className="text-xs font-medium text-[var(--accent)] uppercase tracking-wider">
              {project.category}
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-1">
              {project.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
            aria-label="Close modal"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Description */}
          <div>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[var(--bg-secondary)] rounded-xl p-5 border border-[var(--border-color)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
                The Problem
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="bg-[var(--bg-secondary)] rounded-xl p-5 border border-[var(--border-color)]">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
                The Solution
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* My Role */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              My Role
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-secondary)] rounded-xl p-5 border border-[var(--border-color)]">
              {project.myRole}
            </p>
          </div>

          {/* Architecture */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              Architecture
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-secondary)] rounded-xl p-5 border border-[var(--border-color)]">
              {project.architecture}
            </p>
          </div>

          {/* Challenges */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              Challenges & Solutions
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-secondary)] rounded-xl p-5 border border-[var(--border-color)]">
              {project.challenges}
            </p>
          </div>

          {/* Results */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              Results
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-secondary)] rounded-xl p-5 border border-[var(--border-color)]">
              {project.results}
            </p>
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              Key Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.keyFeatures.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 bg-[var(--bg-secondary)] rounded-lg p-3 border border-[var(--border-color)]"
                >
                  <FiCheck size={16} className="text-[var(--accent)] flex-shrink-0" />
                  <span className="text-sm text-[var(--text-secondary)]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider mb-3">
              Technologies
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm font-medium bg-[var(--accent)]/10 text-[var(--accent)] rounded-lg border border-[var(--accent)]/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-[var(--border-color)]">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--bg-secondary)] text-[var(--text-primary)] font-medium rounded-lg hover:bg-[var(--border-color)] transition-colors border border-[var(--border-color)]"
              >
                <FiGithub size={16} />
                View Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white font-medium rounded-lg hover:bg-[var(--accent-hover)] transition-colors"
              >
                <FiExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
