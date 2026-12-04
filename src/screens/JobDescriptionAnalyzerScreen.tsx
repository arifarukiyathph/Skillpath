import React, { useMemo, useState, useEffect } from 'react';
import { useSkillPath } from '../context/SkillPathContext';
import { CAREER_TRACKS, EXTRA_JD_SKILLS } from '../data/careerData';

interface AnalyzedSkill {
  id: string;
  label: string;
  known: boolean;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesKeyword(text: string, keyword: string): boolean {
  const escaped = escapeRegExp(keyword.trim().toLowerCase());
  if (!escaped) return false;
  // Use non-alphanumeric boundary checks so e.g. "java" does not match "javascript"
  // and "git" does not match "digital", while still matching "c++", "ci/cd", "a/b test".
  const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
  return regex.test(text);
}

export const JobDescriptionAnalyzerScreen: React.FC = () => {
  const { selectedTrack, checkedSkills, jdInputs, setJdInputForTrack, navigate } = useSkillPath();

  const currentDraft = jdInputs[selectedTrack.id] ?? selectedTrack.sampleJd;
  const [analyzedText, setAnalyzedText] = useState<string>(currentDraft);

  useEffect(() => {
    setAnalyzedText(jdInputs[selectedTrack.id] ?? selectedTrack.sampleJd);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTrack.id]);

  const analysis = useMemo(() => {
    const text = analyzedText.trim();
    if (!text) {
      return { known: [] as AnalyzedSkill[], missing: [] as AnalyzedSkill[], total: 0 };
    }

    const knownSet = new Set(checkedSkills);
    const knownLabels = new Set(
      selectedTrack.skills
        .filter((s) => knownSet.has(s.id))
        .map((s) => s.jdLabel.toLowerCase())
    );

    const seenLabels = new Set<string>();
    const results: AnalyzedSkill[] = [];

    // 1. Match against the active role's full skill list first
    for (const skill of selectedTrack.skills) {
      const labelKey = skill.jdLabel.toLowerCase();
      if (seenLabels.has(labelKey)) continue;
      const matched = skill.jdKeywords.some((kw) => matchesKeyword(text, kw));
      if (matched) {
        seenLabels.add(labelKey);
        results.push({
          id: skill.id,
          label: skill.jdLabel,
          known: knownSet.has(skill.id),
        });
      }
    }

    // 2. Match against all other career roles' skill lists
    for (const track of CAREER_TRACKS) {
      if (track.id === selectedTrack.id) continue;
      for (const skill of track.skills) {
        const labelKey = skill.jdLabel.toLowerCase();
        if (seenLabels.has(labelKey)) continue;
        const matched = skill.jdKeywords.some((kw) => matchesKeyword(text, kw));
        if (matched) {
          seenLabels.add(labelKey);
          results.push({
            id: skill.id,
            label: skill.jdLabel,
            known: knownLabels.has(labelKey),
          });
        }
      }
    }

    // 3. Match against extended industry skills catalog
    for (const extra of EXTRA_JD_SKILLS) {
      const labelKey = extra.label.toLowerCase();
      if (seenLabels.has(labelKey)) continue;
      const matched = extra.keywords.some((kw) => matchesKeyword(text, kw));
      if (matched) {
        seenLabels.add(labelKey);
        results.push({
          id: extra.id,
          label: extra.label,
          known: knownLabels.has(labelKey),
        });
      }
    }

    const known = results.filter((r) => r.known);
    const missing = results.filter((r) => !r.known);
    return { known, missing, total: results.length };
  }, [analyzedText, selectedTrack, checkedSkills]);

  const handleAnalyse = () => {
    setAnalyzedText(currentDraft);
  };

  return (
    <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
      <section className="flex flex-col gap-gutter-xs">
        <h1 className="font-display text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
          Job Description Analyzer
        </h1>
        <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
          Paste a job posting below to instantly spot which required skills you already know and
          which ones you are missing.
        </p>
      </section>

      {/* JD Input Card */}
      <section className="rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <label htmlFor="jd-input" className="font-title text-title-md text-dark-on-surface">
            Paste Job Description
          </label>
          {currentDraft !== selectedTrack.sampleJd && (
            <button
              type="button"
              onClick={() => {
                setJdInputForTrack(selectedTrack.id, selectedTrack.sampleJd);
                setAnalyzedText(selectedTrack.sampleJd);
              }}
              className="font-label text-label-md text-dark-secondary hover:underline cursor-pointer"
            >
              Reset sample JD
            </button>
          )}
        </div>
        <textarea
          id="jd-input"
          rows={7}
          value={currentDraft}
          onChange={(e) => setJdInputForTrack(selectedTrack.id, e.target.value)}
          placeholder="Paste the full job description here..."
          className="w-full rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline font-body text-body-md p-gutter-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
        />

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-md">
          <span className="font-body text-body-md text-dark-on-surface-variant">
            Matched against your {selectedTrack.name} profile
          </span>
          <button
            type="button"
            onClick={handleAnalyse}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Analyse</span>
          </button>
        </div>
      </section>

      {/* Analysis Result Card */}
      <section
        aria-labelledby="jd-result-heading"
        className="rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col gap-gutter-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 id="jd-result-heading" className="font-headline text-headline-md text-dark-on-surface">
            Skills Found in Description
          </h2>
          <span className="px-3 py-1 rounded-full bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-md tabular-nums">
            {analysis.known.length} of {analysis.total} matched
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {/* Green: You know this */}
          <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/40 p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-success" aria-hidden="true">
                check_circle
              </span>
              <h3 className="font-title text-title-md text-dark-on-surface">You know this</h3>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              {analysis.known.length > 0 ? (
                analysis.known.map((item) => (
                  <span
                    key={item.id}
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-success-container text-on-success-container font-label text-label-md"
                  >
                    <span>{item.label}</span>
                  </span>
                ))
              ) : (
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  No checked skills matched yet. Update your{' '}
                  <button
                    type="button"
                    onClick={() => navigate('assessment')}
                    className="text-dark-primary hover:underline cursor-pointer"
                  >
                    skill assessment
                  </button>{' '}
                  or paste a fuller job description.
                </p>
              )}
            </div>
          </div>

          {/* Red: Missing */}
          <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/40 p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-dark-error" aria-hidden="true">
                cancel
              </span>
              <h3 className="font-title text-title-md text-dark-on-surface">Missing</h3>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              {analysis.missing.length > 0 ? (
                analysis.missing.map((item) => (
                  <span
                    key={item.id}
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-dark-error-container text-dark-on-error-container font-label text-label-md"
                  >
                    <span>{item.label}</span>
                  </span>
                ))
              ) : (
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {analysis.total > 0
                    ? 'You match every detected skill in this job description.'
                    : 'No recognizable technical skills detected in the pasted text.'}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What's Next Section */}
      <section
        aria-labelledby="analyzer-whats-next-heading"
        className="rounded-xl bg-dark-surface-container border border-dark-outline-variant/40 p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="analyzer-whats-next-heading"
            className="font-headline text-headline-md text-dark-on-surface"
          >
            What&apos;s next?
          </h2>
          <p className="font-body text-body-md text-dark-on-surface-variant">
            Close the missing skills spotted above with your weekly study plan, update your skill
            checklist, or try a different career track.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => navigate('roadmap')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-opacity duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              route
            </span>
            <span>View learning roadmap</span>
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
            onClick={() => navigate('projects')}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-dark-surface-container-high border border-dark-outline-variant/60 text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-highest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              folder_code
            </span>
            <span>View recommended projects</span>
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
    </main>
  );
};
