import React, { useState } from 'react';
import { ScreenId, useSkillPath } from '../context/SkillPathContext';
import { SkillPathLogo } from './SkillPathLogo';

export const Navbar: React.FC = () => {
  const { screen, navigate } = useSkillPath();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeSection = screen === 'home' || screen === 'assessment' || screen === 'results';
  const isRoadmapSection = screen === 'roadmap' || screen === 'projects';
  const isAnalyzerSection = screen === 'analyzer';

  const handleNav = (target: ScreenId) => {
    setMobileOpen(false);
    navigate(target);
  };

  const navLinkClasses = (active: boolean) =>
    active
      ? 'px-gutter-md py-2 rounded-md bg-dark-surface-container-high text-dark-primary font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer'
      : 'px-gutter-md py-2 rounded-md text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer';

  const mobileLinkClasses = (active: boolean) =>
    active
      ? 'block w-full text-left px-gutter-md py-2.5 rounded-md bg-dark-surface-container-high text-dark-primary font-label text-label-lg cursor-pointer'
      : 'block w-full text-left px-gutter-md py-2.5 rounded-md text-dark-on-surface-variant hover:bg-dark-surface-container font-label text-label-lg cursor-pointer';

  return (
    <header className="sticky top-0 z-30 bg-dark-surface-container-low border-b border-dark-outline-variant/40">
      <div className="max-w-6xl mx-auto px-4 md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <SkillPathLogo onClick={() => handleNav('home')} />

        <div className="hidden md:flex items-center gap-gutter-lg">
          <nav aria-label="Primary navigation" className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleNav('home')}
              aria-current={isHomeSection ? 'page' : undefined}
              className={navLinkClasses(isHomeSection)}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('roadmap')}
              aria-current={isRoadmapSection ? 'page' : undefined}
              className={navLinkClasses(isRoadmapSection)}
            >
              Roadmap
            </button>
            <button
              type="button"
              onClick={() => handleNav('analyzer')}
              aria-current={isAnalyzerSection ? 'page' : undefined}
              className={navLinkClasses(isAnalyzerSection)}
            >
              Job Analyzer
            </button>
          </nav>

          <div className="flex items-center gap-gutter-sm pl-gutter-md border-l border-dark-outline-variant/40">
            <button
              type="button"
              onClick={() => handleNav('login')}
              className="px-gutter-md py-2 rounded-md text-dark-on-surface hover:bg-dark-surface-container font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => handleNav('signup')}
              className="px-gutter-md py-2 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-dark-surface-container-high text-dark-on-surface hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-dark-outline-variant/40 bg-dark-surface-container-low px-4 py-3 flex flex-col gap-gutter-xs"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-current={isHomeSection ? 'page' : undefined}
            className={mobileLinkClasses(isHomeSection)}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('roadmap')}
            aria-current={isRoadmapSection ? 'page' : undefined}
            className={mobileLinkClasses(isRoadmapSection)}
          >
            Roadmap
          </button>
          <button
            type="button"
            onClick={() => handleNav('analyzer')}
            aria-current={isAnalyzerSection ? 'page' : undefined}
            className={mobileLinkClasses(isAnalyzerSection)}
          >
            Job Analyzer
          </button>
          <div className="pt-gutter-xs mt-gutter-xs border-t border-dark-outline-variant/40 flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleNav('login')}
              className="flex-1 text-center px-gutter-md py-2.5 rounded-md bg-dark-surface-container text-dark-on-surface font-label text-label-lg cursor-pointer"
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => handleNav('signup')}
              className="flex-1 text-center px-gutter-md py-2.5 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
