import { useState, useEffect } from 'react';
import { ThemeController } from './ThemeController';
import type { BreadcrumbItem } from '../types';
import githubIconDark from '../assets/images/github/resized_GitHub_Invertocat_Black.png';
import githubIconLight from '../assets/images/github/resized_GitHub_Invertocat_White.png';
import linkedinIconDark from '../assets/images/github/resized_InBug-Black.png';
import linkedinIconLight from '../assets/images/github/resized_InBug-White.png';

import siteIcon from '../assets/images/icon.JPG';

type NavLink = { label: string; href: string };

type HeaderProps = {
  title?: string;
  subtitle?: string;
  links: NavLink[];
  breadcrumbs: BreadcrumbItem[];
  isHomePage: boolean;
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  minimal?: boolean;
};

export function Header({
  title,
  subtitle,
  links,
  breadcrumbs,
  isHomePage,
  theme,
  onThemeChange,
  minimal = false
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (minimal) {
    return (
      <header className="sticky top-0 z-40 w-full transition-all duration-300">
        <div
          className={`w-full transition-all duration-300 ${
            isScrolled
              ? 'bg-base-100/90 backdrop-blur-md shadow-md border-b border-base-content/10 py-3'
              : 'bg-base-100/70 backdrop-blur-sm border-b border-base-content/5 py-4'
          }`}
        >
          <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
            <a
              href="/"
              aria-label="Axyl Carefoot-Schulz home"
              className="flex min-w-0 items-center gap-2.5 font-bold tracking-tight text-base-content hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-1"
            >
              <img
                src={siteIcon}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-lg object-cover shadow-sm ring-1 ring-base-content/10"
              />
              <span className="whitespace-nowrap text-base sm:text-lg">Axyl Carefoot-Schulz</span>
            </a>

            <div className="flex shrink-0 items-center pl-1 border-l border-base-content/15">
              <ThemeController theme={theme} onChange={onThemeChange} />
            </div>
          </div>
        </div>
      </header>
    );
  }

  const socialIconMap = {
    github: theme === 'dark' ? githubIconLight : githubIconDark,
    linkedin: theme === 'dark' ? linkedinIconLight : linkedinIconDark
  } as const;

  // Filter regular text links vs icon/external buttons
  const resumeLink = links.find((link) => link.label === 'Résumé');
  const navItems = links.filter((link) => link !== resumeLink && !/github|linkedin/i.test(link.label));
  const githubLink = links.find((l) => /github/i.test(l.label));
  const linkedinLink = links.find((l) => /linkedin/i.test(l.label));

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Navbar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-base-100/90 backdrop-blur-md shadow-md border-b border-base-content/10 py-3'
            : 'bg-base-100/70 backdrop-blur-sm border-b border-base-content/5 py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="/"
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-base-content hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg px-1"
          >
            <img
              src={siteIcon}
              alt="Axyl Carefoot-Schulz"
              width={32}
              height={32}
              className="h-8 w-8 rounded-lg object-cover shadow-sm ring-1 ring-base-content/10"
            />
            <span className="hidden xl:inline whitespace-nowrap">Axyl Carefoot-Schulz</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Main Navigation">
            {navItems.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap text-base-content/85 hover:text-primary hover:bg-base-200/80 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {resumeLink && (
              <a
                href={resumeLink.href}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex btn btn-outline btn-primary btn-xs sm:btn-sm rounded-full font-medium"
              >
                Résumé (PDF)
              </a>
            )}

            {githubLink && (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-circle btn-sm"
                aria-label="GitHub Profile"
              >
                <img
                  src={socialIconMap.github}
                  alt=""
                  className="w-4 h-4 object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            )}

            {linkedinLink && (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-circle btn-sm"
                aria-label="LinkedIn Profile"
              >
                <img
                  src={socialIconMap.linkedin}
                  alt=""
                  className="w-4 h-4 object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            )}

            <div className="pl-1 border-l border-base-content/15">
              <ThemeController theme={theme} onChange={onThemeChange} />
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden btn btn-ghost btn-circle btn-sm ml-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-base-content/10 bg-base-100/95 px-4 pt-3 pb-5 space-y-2 mt-3 shadow-lg animate-in slide-in-from-top-2">
            <nav className="flex flex-col space-y-1">
              {navItems.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-base-content/90 hover:bg-base-200 hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              {resumeLink && (
                <a
                  href={resumeLink.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-primary hover:bg-base-200 transition-colors font-semibold"
                >
                  📄 View Résumé (PDF)
                </a>
              )}
            </nav>
          </div>
        )}
      </div>

      {/* Subpage Breadcrumb / Title Bar (Only on non-homepages) */}
      {!isHomePage && (
        <div className={`bg-base-200/60 border-b border-base-content/10 ${title ? 'py-5' : 'py-3'}`}>
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <div>
                {breadcrumbs.length > 0 && (
                  <nav aria-label="Breadcrumb" className={title ? 'mb-2' : undefined}>
                    <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-base-content/60">
                      {breadcrumbs.map((item, index) => (
                        <li key={`${item.href}-${item.label}`} className="flex items-center gap-1.5">
                          {index > 0 && (
                            <span aria-hidden="true" className="text-base-content/35">
                              /
                            </span>
                          )}
                          {item.current ? (
                            <span aria-current="page" className="text-base-content/80">
                              {item.label}
                            </span>
                          ) : (
                            <a href={item.href} className="hover:text-primary hover:underline">
                              {item.label}
                            </a>
                          )}
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                {title && (
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
                    {title}
                  </p>
                )}
                {subtitle && (
                  <p className="mt-1 text-sm text-base-content/75 max-w-3xl leading-relaxed">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
