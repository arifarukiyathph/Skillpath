import React, { useState } from 'react';
import { useSkillPath } from '../context/SkillPathContext';
import { RecommendedProject } from '../data/careerData';

export const ProjectRecommendationsScreen: React.FC = () => {
  const {
    selectedTrack,
    readiness,
    recommendedProjects,
    startedProjects,
    toggleProjectStarted,
    navigate,
  } = useSkillPath();
  const [activeProject, setActiveProject] = useState<RecommendedProject | null>(null);

  const missingSkillIdSet = new Set(readiness.missingSkills.map((m) => m.id));

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-4 md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={() => navigate('roadmap')}
          className="inline-flex items-center gap-gutter-xs text-dark-on-surface-variant hover:text-dark-primary font-label text-label-lg w-fit transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Roadmap</span>
        </button>
        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
          Recommended Projects
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
          Hands-on portfolio builds tailored to your {selectedTrack.name} gaps so you have real code
          to talk about in interviews.
        </p>
      </div>

      {/* Project Cards Grid */}
      <section
        aria-label="Recommended projects"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
      >
        {recommendedProjects.map(({ project, matchedMissingCount }) => {
          const isPrimary = project.iconTone === 'primary';
          const isStarted = startedProjects.includes(project.id);

          return (
            <article
              key={project.id}
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              className="group h-full rounded-lg bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col justify-between gap-gutter-lg hover:bg-dark-surface-container-high hover:border-dark-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${
                        isPrimary
                          ? 'bg-dark-primary-container/20 text-dark-primary'
                          : 'bg-dark-secondary-container/40 text-dark-secondary'
                      }`}
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {project.icon}
                      </span>
                    </span>
                    {isStarted ? (
                      <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                        In Progress
                      </span>
                    ) : matchedMissingCount > 0 ? (
                      <span className="font-label text-label-sm text-dark-primary tabular-nums">
                        Closes {matchedMissingCount} {matchedMissingCount === 1 ? 'gap' : 'gaps'}
                      </span>
                    ) : null}
                  </div>
                  <h2 className="font-headline text-title-lg text-dark-on-surface text-balance group-hover:text-dark-primary transition-colors duration-state-change">
                    {project.title}
                  </h2>
                </header>

                <ul className="flex flex-wrap gap-gutter-sm" aria-label="Skills covered">
                  {project.skills.map((skill) => {
                    const isGap = skill.skillId ? missingSkillIdSet.has(skill.skillId) : false;
                    return (
                      <li
                        key={skill.label}
                        className={`px-3 py-1 rounded-full bg-dark-surface-container-highest font-label text-label-md ${
                          isGap ? 'text-dark-primary' : 'text-dark-on-surface'
                        }`}
                      >
                        {skill.label}
                      </li>
                    );
                  })}
                </ul>

                <div className="flex flex-col gap-gutter-sm">
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    <span className="font-label text-dark-on-surface">Build: </span>
                    {project.whatYouBuild}
                  </p>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    <span className="font-label text-dark-on-surface">Learn: </span>
                    {project.whatYouLearn}
                  </p>
                </div>
              </div>

              <footer className="pt-gutter-sm border-t border-dark-outline-variant/30 flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-md text-dark-secondary">
                  {project.milestone}
                </span>
                <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
                  {project.hours}
                </span>
              </footer>
            </article>
          );
        })}
      </section>

      {/* What's Next Section */}
      <section
        aria-labelledby="projects-whats-next-heading"
        className="rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="projects-whats-next-heading"
            className="font-headline text-headline-md text-dark-on-surface"
          >
            What&apos;s next?
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Update your progress after building, test your profile against real job postings, or
            explore another fresher track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('assessment')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              fact_check
            </span>
            <span>Re-check my skills</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('analyzer')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-secondary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              description
            </span>
            <span>Analyse a job description</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-surface-container-high border border-dark-outline-variant/60 text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              explore
            </span>
            <span>Explore another career</span>
          </button>
        </div>
      </section>

      {/* Starter Blueprint Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-scrim/70 px-4 py-6"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl bg-dark-surface-container border border-dark-outline-variant/60 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-secondary">
                  {activeProject.milestone} · {activeProject.hours}
                </span>
                <h2
                  id="project-modal-title"
                  className="font-headline text-headline-md text-dark-on-surface"
                >
                  {activeProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project guide"
                className="w-9 h-9 rounded-md bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface flex items-center justify-center shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="flex flex-col gap-gutter-sm">
              <p className="font-body text-body-md text-dark-on-surface-variant">
                <span className="font-label text-dark-on-surface">What you will build: </span>
                {activeProject.whatYouBuild}
              </p>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                <span className="font-label text-dark-on-surface">What you will learn: </span>
                {activeProject.whatYouLearn}
              </p>
            </div>

            <div className="rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant/40 px-gutter-md py-3">
              <span className="block font-label text-label-sm text-dark-on-surface-variant mb-1">
                Suggested Repository Layout
              </span>
              <code className="font-mono text-body-md text-dark-primary break-all">
                {activeProject.folderHint}
              </code>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-dark-on-surface">
                Implementation Checklist
              </h3>
              <ol className="flex flex-col gap-gutter-sm">
                {activeProject.starterSteps.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-gutter-sm font-body text-body-md text-dark-on-surface-variant"
                  >
                    <span className="font-label text-label-md text-dark-primary tabular-nums shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <footer className="pt-gutter-sm border-t border-dark-outline-variant/30 flex flex-wrap items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-gutter-md py-2.5 rounded-md bg-dark-surface-container-high text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-highest transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => toggleProjectStarted(activeProject.id)}
                className={`px-gutter-lg py-2.5 rounded-md font-label text-label-lg transition-opacity cursor-pointer ${
                  startedProjects.includes(activeProject.id)
                    ? 'bg-success-container text-on-success-container hover:opacity-90'
                    : 'bg-dark-primary text-dark-on-primary hover:opacity-90'
                }`}
              >
                {startedProjects.includes(activeProject.id)
                  ? 'Marked In Progress'
                  : 'Start Building Project'}
              </button>
            </footer>
          </div>
        </div>
      )}
    </main>
  );
};
