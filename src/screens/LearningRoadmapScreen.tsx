import React from 'react';
import { useSkillPath } from '../context/SkillPathContext';
import { ResourceType } from '../data/careerData';

function getResourceTypeColor(type: ResourceType): string {
  switch (type) {
    case 'YouTube':
      return 'text-dark-error';
    case 'Official Docs':
      return 'text-dark-primary';
    case 'Free Course':
    default:
      return 'text-dark-secondary';
  }
}

export const LearningRoadmapScreen: React.FC = () => {
  const { selectedTrack, generatedRoadmap, completedWeeks, toggleWeekCompleted, navigate } =
    useSkillPath();

  const weeks = generatedRoadmap;
  const firstIncompleteIndex = weeks.findIndex((w) => !completedWeeks.includes(w.id));

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            {selectedTrack.name} Learning Roadmap
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
            A {weeks.length}-week study plan built from your missing skills, ending with a hands-on
            portfolio project week.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('projects')}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-lg hover:opacity-90 shrink-0 transition-opacity duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            folder_code
          </span>
          <span>View Projects</span>
        </button>
      </section>

      {/* Dynamic Week-by-Week Timeline */}
      <ol className="relative flex flex-col gap-gutter-lg" aria-label="Weekly learning timeline">
        {weeks.map((week, idx) => {
          const isCompleted = completedWeeks.includes(week.id);
          const isUpNext = idx === firstIncompleteIndex;
          const isLast = idx === weeks.length - 1;
          const gridCols =
            week.resources.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-3';

          return (
            <li key={week.id} className="flex gap-gutter-md md:gap-gutter-lg">
              <div className="flex flex-col items-center shrink-0">
                <button
                  type="button"
                  onClick={() => toggleWeekCompleted(week.id)}
                  aria-label={
                    isCompleted
                      ? `Mark Week ${week.weekNumber} as incomplete`
                      : `Mark Week ${week.weekNumber} as completed`
                  }
                  title={isCompleted ? 'Mark incomplete' : 'Mark week completed'}
                  className={`w-10 h-10 rounded-full font-label text-label-lg flex items-center justify-center tabular-nums transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer ${
                    isCompleted
                      ? 'bg-success text-on-success'
                      : isUpNext
                        ? 'bg-dark-primary text-dark-on-primary'
                        : week.isCapstone
                          ? 'bg-dark-secondary-container text-dark-on-secondary-container hover:opacity-90'
                          : 'bg-dark-surface-container-highest text-dark-on-surface hover:bg-dark-surface-bright'
                  }`}
                >
                  {isCompleted ? (
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check
                    </span>
                  ) : (
                    `W${week.weekNumber}`
                  )}
                </button>
                {!isLast && <div className="w-0.5 flex-1 bg-dark-outline-variant/50 mt-2" />}
              </div>

              <article className="flex-1 rounded-lg bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-xs">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <h2 className="font-headline text-title-lg text-dark-on-surface">
                      {week.title}
                    </h2>
                    <div className="flex items-center gap-gutter-sm">
                      {week.isCapstone && (
                        <span className="px-3 py-1 rounded-full bg-dark-secondary-container/50 text-dark-secondary font-label text-label-md">
                          Final Project Week
                        </span>
                      )}
                      {isCompleted ? (
                        <button
                          type="button"
                          onClick={() => toggleWeekCompleted(week.id)}
                          className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          Completed
                        </button>
                      ) : isUpNext ? (
                        <button
                          type="button"
                          onClick={() => toggleWeekCompleted(week.id)}
                          className="px-3 py-1 rounded-full bg-dark-primary-container/20 text-dark-primary font-label text-label-md hover:bg-dark-primary-container/30 transition-colors cursor-pointer"
                        >
                          Up Next
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => toggleWeekCompleted(week.id)}
                          className="px-3 py-1 rounded-full bg-dark-surface-container-highest text-dark-on-surface-variant font-label text-label-md hover:text-dark-on-surface transition-colors cursor-pointer"
                        >
                          Mark Done
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    {week.description}
                  </p>
                </header>

                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-md text-dark-on-surface">
                    Free Resources
                  </span>
                  <div className={`grid ${gridCols} gap-gutter-sm`}>
                    {week.resources.map((resource) => (
                      <a
                        key={resource.title}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant/40 px-gutter-md py-3 flex flex-col gap-gutter-xs hover:bg-dark-surface-container-high hover:border-dark-primary/50 transition-colors duration-state-change ease-state-change"
                      >
                        <span
                          className={`font-label text-label-sm ${getResourceTypeColor(
                            resource.type
                          )}`}
                        >
                          {resource.type}
                        </span>
                        <span className="font-label text-label-md text-dark-on-surface">
                          {resource.title}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      {/* What's Next Section */}
      <section
        aria-labelledby="roadmap-whats-next-heading"
        className="rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="roadmap-whats-next-heading"
            className="font-headline text-headline-md text-dark-on-surface"
          >
            What&apos;s next?
          </h2>
          {weeks.length > 0 && weeks.every((w) => completedWeeks.includes(w.id)) ? (
            <div
              role="status"
              className="mt-1 rounded-md bg-success-container/60 border border-success/40 px-gutter-md py-3 flex items-center gap-gutter-sm text-on-success-container"
            >
              <span
                className="material-symbols-outlined text-title-lg text-success shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <p className="font-body text-body-md text-on-success-container">
                Congratulations! You&apos;ve completed every week of your {selectedTrack.name}{' '}
                roadmap. Put your new skills to the test below.
              </p>
            </div>
          ) : (
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Keep your momentum going—build portfolio projects, re-check your updated skills, or
              match your profile against real job postings.
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('projects')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              folder_code
            </span>
            <span>View recommended projects</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('assessment')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              fact_check
            </span>
            <span>Re-check my skills</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('analyzer')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-surface-container-high border border-dark-outline-variant/60 text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              description
            </span>
            <span>Analyse a job description</span>
          </button>
        </div>
      </section>
    </main>
  );
};
