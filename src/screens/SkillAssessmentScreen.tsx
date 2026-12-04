import React from 'react';
import { useSkillPath } from '../context/SkillPathContext';
import { SkillImportance } from '../data/careerData';

function getImportanceColor(importance: SkillImportance): string {
  switch (importance) {
    case 'High':
      return 'text-dark-error';
    case 'Medium':
      return 'text-warning';
    case 'Low':
    default:
      return 'text-dark-on-surface-variant';
  }
}

export const SkillAssessmentScreen: React.FC = () => {
  const { selectedTrack, checkedSkills, toggleSkill, navigate } = useSkillPath();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('results');
  };

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-4 md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
      <div>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="inline-flex items-center gap-gutter-xs text-dark-on-surface-variant hover:text-dark-primary font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Career Roles</span>
        </button>
      </div>

      <section className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
            {selectedTrack.name} Skill Assessment
          </h1>
          <span className="px-3 py-1 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-md tabular-nums">
            {checkedSkills.length} of {selectedTrack.skills.length} checked
          </span>
        </div>
        <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
          Check the skills you are already comfortable with. Be honest—this builds your personalized
          learning roadmap.
        </p>
      </section>

      {/* Checklist Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col gap-gutter-lg"
      >
        <fieldset className="flex flex-col gap-gutter-sm">
          <legend className="font-title text-title-md text-dark-on-surface mb-gutter-sm">
            Core Skills for {selectedTrack.name}
          </legend>

          {selectedTrack.skills.map((skill) => {
            const isChecked = checkedSkills.includes(skill.id);
            return (
              <label
                key={skill.id}
                className="flex items-center justify-between gap-gutter-md px-gutter-md py-4 rounded-md bg-dark-surface-container-low border border-dark-outline-variant/40 hover:bg-dark-surface-container-high cursor-pointer transition-colors duration-state-change ease-state-change"
              >
                <div className="flex items-center gap-gutter-md">
                  <input
                    type="checkbox"
                    name="skills"
                    value={skill.id}
                    checked={isChecked}
                    onChange={() => toggleSkill(skill.id)}
                    className="skillpath-checkbox w-5 h-5 shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-body text-body-lg text-dark-on-surface">
                      {skill.name}
                    </span>
                    <span className="font-body text-body-md text-dark-on-surface-variant">
                      {skill.description}
                    </span>
                  </div>
                </div>
                <div className="hidden sm:flex flex-col items-end shrink-0 gap-0.5">
                  <span
                    className={`font-label text-label-sm ${
                      skill.categoryTone === 'primary' ? 'text-dark-primary' : 'text-dark-secondary'
                    }`}
                  >
                    {skill.category}
                  </span>
                  <span className={`font-label text-label-sm ${getImportanceColor(skill.importance)}`}>
                    {skill.importance} importance
                  </span>
                </div>
              </label>
            );
          })}
        </fieldset>

        <div className="pt-gutter-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-md">
          <span className="font-body text-body-md text-dark-on-surface-variant">
            Takes less than 30 seconds to calculate your readiness score.
          </span>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              auto_awesome
            </span>
            <span>Analyse My Skills</span>
          </button>
        </div>
      </form>
    </main>
  );
};
