import React from 'react';
import { useSkillPath } from '../context/SkillPathContext';
import { SkillImportance } from '../data/careerData';

const RING_CIRCUMFERENCE = 427.26;

function getPriorityBadgeClasses(importance: SkillImportance): string {
  switch (importance) {
    case 'High':
      return 'bg-dark-error-container text-dark-on-error-container';
    case 'Medium':
      return 'bg-warning-container text-on-warning-container';
    case 'Low':
    default:
      return 'bg-dark-surface-container-highest text-dark-on-surface-variant';
  }
}

export const SkillGapResultScreen: React.FC = () => {
  const { selectedTrack, readiness, navigate } = useSkillPath();
  const dashOffset = Number(
    (RING_CIRCUMFERENCE * (1 - readiness.matchPercent / 100)).toFixed(2)
  );

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
      {/* Readiness Hero Card */}
      <section className="rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-center gap-gutter-xl">
        {/* Large Circular Progress Indicator */}
        <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
          <svg
            className="w-44 h-44 -rotate-90"
            viewBox="0 0 160 160"
            role="img"
            aria-label={`${readiness.matchPercent}% Match readiness score`}
          >
            <circle
              cx="80"
              cy="80"
              r="68"
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
              className="text-dark-surface-container-highest"
            />
            <circle
              cx="80"
              cy="80"
              r="68"
              fill="none"
              stroke="currentColor"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              className="text-dark-primary transition-[stroke-dashoffset] duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface tabular-nums">
              {readiness.matchPercent}%
            </span>
            <span className="font-label text-label-md text-dark-primary">Match</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-gutter-md text-center md:text-left">
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            Your {selectedTrack.name} Readiness
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            {readiness.summaryCopy}
          </p>

          <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-xs">
            <div className="rounded-md bg-dark-surface-container-low px-gutter-md py-3 flex flex-col">
              <span className="font-headline text-title-lg text-dark-primary tabular-nums">
                {readiness.knownCount}
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                Skills Known
              </span>
            </div>
            <div className="rounded-md bg-dark-surface-container-low px-gutter-md py-3 flex flex-col">
              <span className="font-headline text-title-lg text-dark-secondary tabular-nums">
                {readiness.missingCount}
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                Missing Skills
              </span>
            </div>
            <div className="rounded-md bg-dark-surface-container-low px-gutter-md py-3 flex flex-col">
              <span className="font-headline text-title-lg text-dark-on-surface tabular-nums">
                {readiness.estWeeks} {readiness.estWeeks === 1 ? 'wk' : 'wks'}
              </span>
              <span className="font-label text-label-md text-dark-on-surface-variant">
                Est. Time
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Ranked Missing Skills */}
      <section aria-labelledby="missing-skills-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 id="missing-skills-heading" className="font-headline text-headline-md text-dark-on-surface">
            Ranked Missing Skills
          </h2>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            Ordered by fresher interview impact
          </span>
        </div>

        {readiness.missingSkills.length > 0 ? (
          <div className="flex flex-col gap-gutter-sm">
            {readiness.missingSkills.map((skill) => (
              <article
                key={skill.id}
                className="rounded-lg bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-md md:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-dark-on-surface">{skill.title}</h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {skill.reason}
                  </p>
                </div>
                <div className="shrink-0">
                  <span
                    role="status"
                    className={`inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full font-label text-label-md ${getPriorityBadgeClasses(
                      skill.importance
                    )}`}
                  >
                    <span>{skill.importance} Priority</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-headline-md text-success shrink-0" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-dark-on-surface">
                  No missing core skills
                </h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  You checked every skill on the {selectedTrack.name} checklist. Move straight to your
                  portfolio project week to sharpen your interview showcase.
                </p>
              </div>
            </div>
          </article>
        )}
      </section>

      {/* Next Step Actions */}
      <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => navigate('assessment')}
          className="inline-flex items-center justify-center sm:justify-start gap-gutter-xs text-dark-on-surface-variant hover:text-dark-primary font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            tune
          </span>
          <span>Edit Skill Assessment</span>
        </button>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => navigate('projects')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Projects</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('roadmap')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Learning Roadmap</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </section>
    </main>
  );
};
