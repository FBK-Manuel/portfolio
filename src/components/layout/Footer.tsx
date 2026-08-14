import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { PERSONAL_INFO, NAV_LINKS } from '@/data/constants';

export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

 

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-[var(--text-primary)]">
              {PERSONAL_INFO.shortName}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Full-Stack Developer building web, mobile, and backend systems.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/FBK-Manuel/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={20} />
              </a>
              <a
                href="https://linkedin.com/in/nweke-emmanuel-somtochi-73770024b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={20} />
              </a>
              <a
                href="mailto:somtochinwekee@gmail.com"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                aria-label="Email"
              >
                <FiMail size={20} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm text-[var(--text-primary)] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm text-[var(--text-primary)] mb-4">
              Contact
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="mailto:somtochinwekee@gmail.com"
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                >
                  somtochinwekee@gmail.com
                </a>
              </li>
              <li>
                <span className="text-sm text-[var(--text-muted)]">
                  {PERSONAL_INFO.location}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border-color)] text-center">
          <p className="text-sm text-[var(--text-muted)]">
            © {new Date().getFullYear()} {PERSONAL_INFO.shortName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
