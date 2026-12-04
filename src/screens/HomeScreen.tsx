import React from 'react';
import { CAREER_TRACKS } from '../data/careerData';
import { useSkillPath } from '../context/SkillPathContext';

export const HomeScreen: React.FC = () => {
  const { selectTrack } = useSkillPath();

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
      {/* Hero Section */}
      <section className="max-w-3xl flex flex-col gap-gutter-md">
        <h1 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
          Know exactly what to learn for your dream IT job
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
          Built for B.Tech graduates and freshers. Pick a target role below to check your current
          skills, find your exact gaps, and get a week-by-week study plan.
        </p>
      </section>

      {/* Choose Your Career Grid */}
      <section aria-labelledby="career-roles-heading" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 id="career-roles-heading" className="font-headline text-headline-md text-dark-on-surface">
            Choose your target role
          </h2>
          <span className="font-label text-label-md text-dark-secondary">
            5 fresher-friendly tracks
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {CAREER_TRACKS.map((track) => {
            const isPrimary = track.accent === 'primary';
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => selectTrack(track.id, true)}
                className={`group text-left h-full rounded-lg bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col justify-between gap-gutter-lg hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 transition-colors duration-state-change ease-state-change cursor-pointer ${
                  isPrimary
                    ? 'hover:border-dark-primary/60 focus-visible:ring-dark-primary'
                    : 'hover:border-dark-secondary/60 focus-visible:ring-dark-secondary'
                }`}
              >
                <div className="flex flex-col gap-gutter-md w-full">
                  <header className="flex items-center justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-md">
                      <span
                        className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${
                          isPrimary
                            ? 'bg-dark-primary-container/20 text-dark-primary'
                            : 'bg-dark-secondary-container/40 text-dark-secondary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                          {track.icon}
                        </span>
                      </span>
                      <h3 className="font-headline text-title-lg text-dark-on-surface">
                        {track.name}
                      </h3>
                    </div>
                    <span
                      className={`material-symbols-outlined text-title-md text-dark-outline transition-colors duration-state-change ease-state-change ${
                        isPrimary ? 'group-hover:text-dark-primary' : 'group-hover:text-dark-secondary'
                      }`}
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </header>

                  <ul className="flex flex-wrap gap-gutter-sm" aria-label={`Key skills for ${track.name}`}>
                    {track.previewSkills.map((skillLabel) => (
                      <li
                        key={skillLabel}
                        className="px-3 py-1 rounded-full bg-dark-surface-container-highest text-dark-on-surface font-label text-label-md"
                      >
                        {skillLabel}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full pt-gutter-sm border-t border-dark-outline-variant/30 flex items-center justify-between">
                  <span
                    className={`font-label text-label-md ${
                      isPrimary ? 'text-dark-primary' : 'text-dark-secondary'
                    }`}
                  >
                    Start skill check
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
                    {track.skills.length} skills
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
