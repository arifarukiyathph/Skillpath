import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  CAREER_TRACKS,
  CareerTrack,
  IMPORTANCE_ORDER,
  IMPORTANCE_WEIGHTS,
  RecommendedProject,
  RoadmapResource,
  SkillImportance,
  SkillItem,
  getDefaultCheckedSkillsMap,
  getTrackById,
} from '../data/careerData';

export type ScreenId =
  | 'home'
  | 'assessment'
  | 'results'
  | 'roadmap'
  | 'projects'
  | 'analyzer'
  | 'login'
  | 'signup';

export interface MissingSkillSummary {
  id: string;
  name: string;
  title: string;
  reason: string;
  importance: SkillImportance;
  skill: SkillItem;
}

export interface GeneratedRoadmapWeek {
  id: string;
  weekNumber: number;
  title: string;
  description: string;
  resources: RoadmapResource[];
  isCapstone?: boolean;
  importance?: SkillImportance;
}

export interface RankedProject {
  project: RecommendedProject;
  matchedMissingCount: number;
}

export interface ReadinessMetrics {
  matchPercent: number;
  knownCount: number;
  missingCount: number;
  estWeeks: number;
  missingSkills: MissingSkillSummary[];
  knownSkillNames: string[];
  summaryCopy: string;
}

interface SkillPathContextValue {
  screen: ScreenId;
  navigate: (screen: ScreenId) => void;
  selectedTrackId: string;
  selectedTrack: CareerTrack;
  selectTrack: (trackId: string, goToAssessment?: boolean) => void;
  checkedSkills: string[];
  checkedByTrack: Record<string, string[]>;
  toggleSkill: (skillId: string) => void;
  readiness: ReadinessMetrics;
  generatedRoadmap: GeneratedRoadmapWeek[];
  recommendedProjects: RankedProject[];
  completedWeeks: string[];
  toggleWeekCompleted: (weekId: string) => void;
  startedProjects: string[];
  toggleProjectStarted: (projectId: string) => void;
  jdInputs: Record<string, string>;
  setJdInputForTrack: (trackId: string, text: string) => void;
}

const STORAGE_KEY = 'skillpath_app_state_v2';

interface PersistedState {
  selectedTrackId: string;
  checkedByTrack: Record<string, string[]>;
  completedWeeks: string[];
  startedProjects: string[];
}

function loadPersistedState(): PersistedState {
  const defaults: PersistedState = {
    selectedTrackId: 'python-developer',
    checkedByTrack: getDefaultCheckedSkillsMap(),
    completedWeeks: [],
    startedProjects: [],
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const validTrack = CAREER_TRACKS.some((t) => t.id === parsed.selectedTrackId)
      ? (parsed.selectedTrackId as string)
      : defaults.selectedTrackId;
    return {
      selectedTrackId: validTrack,
      checkedByTrack: {
        ...defaults.checkedByTrack,
        ...(parsed.checkedByTrack ?? {}),
      },
      completedWeeks: Array.isArray(parsed.completedWeeks) ? parsed.completedWeeks : [],
      startedProjects: Array.isArray(parsed.startedProjects) ? parsed.startedProjects : [],
    };
  } catch {
    return defaults;
  }
}

const SCREEN_TITLES: Record<ScreenId, string> = {
  home: 'SkillPath — Choose Your Career',
  assessment: 'SkillPath — Skill Assessment',
  results: 'SkillPath — Skill Gap Result',
  roadmap: 'SkillPath — Learning Roadmap',
  projects: 'SkillPath — Project Recommendations',
  analyzer: 'SkillPath — Job Description Analyzer',
  login: 'SkillPath — Log In',
  signup: 'SkillPath — Sign Up',
};

const SkillPathContext = createContext<SkillPathContextValue | null>(null);

export const SkillPathProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadPersistedState(), []);

  const [screen, setScreen] = useState<ScreenId>('home');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(initial.selectedTrackId);
  const [checkedByTrack, setCheckedByTrack] = useState<Record<string, string[]>>(
    initial.checkedByTrack
  );
  const [completedWeeks, setCompletedWeeks] = useState<string[]>(initial.completedWeeks);
  const [startedProjects, setStartedProjects] = useState<string[]>(initial.startedProjects);
  const [jdInputs, setJdInputs] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const track of CAREER_TRACKS) {
      map[track.id] = track.sampleJd;
    }
    return map;
  });

  useEffect(() => {
    document.title = SCREEN_TITLES[screen] ?? 'SkillPath';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [screen]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        selectedTrackId,
        checkedByTrack,
        completedWeeks,
        startedProjects,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [selectedTrackId, checkedByTrack, completedWeeks, startedProjects]);

  const navigate = useCallback((nextScreen: ScreenId) => {
    setScreen(nextScreen);
  }, []);

  const selectTrack = useCallback((trackId: string, goToAssessment = true) => {
    setSelectedTrackId(trackId);
    if (goToAssessment) {
      setScreen('assessment');
    }
  }, []);

  const selectedTrack = useMemo(() => getTrackById(selectedTrackId), [selectedTrackId]);
  const checkedSkills = useMemo(
    () => checkedByTrack[selectedTrackId] ?? [],
    [checkedByTrack, selectedTrackId]
  );

  const toggleSkill = useCallback(
    (skillId: string) => {
      setCheckedByTrack((prev) => {
        const current = prev[selectedTrackId] ?? [];
        const exists = current.includes(skillId);
        const updated = exists
          ? current.filter((id) => id !== skillId)
          : [...current, skillId];
        return { ...prev, [selectedTrackId]: updated };
      });
    },
    [selectedTrackId]
  );

  const toggleWeekCompleted = useCallback((weekId: string) => {
    setCompletedWeeks((prev) =>
      prev.includes(weekId) ? prev.filter((id) => id !== weekId) : [...prev, weekId]
    );
  }, []);

  const toggleProjectStarted = useCallback((projectId: string) => {
    setStartedProjects((prev) =>
      prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId]
    );
  }, []);

  const setJdInputForTrack = useCallback((trackId: string, text: string) => {
    setJdInputs((prev) => ({ ...prev, [trackId]: text }));
  }, []);

  // Weighted readiness calculation (High=3, Medium=2, Low=1)
  const readiness = useMemo<ReadinessMetrics>(() => {
    const knownSet = new Set(checkedSkills);
    const totalWeight = selectedTrack.skills.reduce(
      (sum, s) => sum + IMPORTANCE_WEIGHTS[s.importance],
      0
    );
    const earnedWeight = selectedTrack.skills
      .filter((s) => knownSet.has(s.id))
      .reduce((sum, s) => sum + IMPORTANCE_WEIGHTS[s.importance], 0);

    const matchPercent = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0;

    const missingSkills: MissingSkillSummary[] = selectedTrack.skills
      .filter((s) => !knownSet.has(s.id))
      .map((s) => ({
        id: s.id,
        name: s.name,
        title: s.gapTitle,
        reason: s.gapReason,
        importance: s.importance,
        skill: s,
      }))
      .sort((a, b) => IMPORTANCE_ORDER[a.importance] - IMPORTANCE_ORDER[b.importance]);

    const knownSkillNames = selectedTrack.skills
      .filter((s) => knownSet.has(s.id))
      .map((s) => s.name);

    const knownCount = knownSkillNames.length;
    const missingCount = missingSkills.length;
    // 1 week per missing skill + 1 final week to build a portfolio project
    const estWeeks = missingCount + 1;

    let summaryCopy: string;
    if (knownCount === 0) {
      summaryCopy = `You are starting fresh on the ${selectedTrack.name} path. Follow the structured week-by-week plan below to build core fundamentals and ship a portfolio project.`;
    } else if (missingCount === 0) {
      summaryCopy = `Excellent! You already cover all ${selectedTrack.skills.length} core ${selectedTrack.name} skills. Spend a focused project week building and polishing portfolio pieces for interviews.`;
    } else {
      const topKnown = knownSkillNames.slice(0, 3).join(', ');
      const topMissing = missingSkills
        .slice(0, 2)
        .map((m) => m.name)
        .join(' and ');
      summaryCopy = `You already have a solid foundation in ${topKnown}. Focus on ${topMissing} next to become interview-ready for ${selectedTrack.name} roles.`;
    }

    return {
      matchPercent,
      knownCount,
      missingCount,
      estWeeks,
      missingSkills,
      knownSkillNames,
      summaryCopy,
    };
  }, [checkedSkills, selectedTrack]);

  // Recommend top 3 projects tailored to the user's missing skills
  const recommendedProjects = useMemo<RankedProject[]>(() => {
    const missingIds = new Set(readiness.missingSkills.map((m) => m.id));
    const scored = selectedTrack.projects.map((project, originalIndex) => {
      const matchedMissingCount = project.coversSkillIds.filter((id) => missingIds.has(id)).length;
      return { project, matchedMissingCount, originalIndex };
    });

    scored.sort((a, b) => {
      if (b.matchedMissingCount !== a.matchedMissingCount) {
        return b.matchedMissingCount - a.matchedMissingCount;
      }
      return a.originalIndex - b.originalIndex;
    });

    return scored.slice(0, 3).map(({ project, matchedMissingCount }) => ({
      project,
      matchedMissingCount,
    }));
  }, [readiness.missingSkills, selectedTrack.projects]);

  // Dynamic week-by-week roadmap: 1 week per missing skill + final project week
  const generatedRoadmap = useMemo<GeneratedRoadmapWeek[]>(() => {
    const skillWeeks: GeneratedRoadmapWeek[] = readiness.missingSkills.map((missing, index) => ({
      id: `${selectedTrack.id}-week-${missing.id}`,
      weekNumber: index + 1,
      title: `Week ${index + 1}: ${missing.title}`,
      description: missing.skill.roadmapSummary,
      resources: missing.skill.resources,
      importance: missing.importance,
    }));

    const topProject = recommendedProjects[0]?.project;
    const finalWeekNumber = skillWeeks.length + 1;
    const capstoneWeek: GeneratedRoadmapWeek = {
      id: `${selectedTrack.id}-week-capstone`,
      weekNumber: finalWeekNumber,
      title: `Week ${finalWeekNumber}: Build a Portfolio Project`,
      description: topProject
        ? `Apply everything you learned by building "${topProject.title}". ${topProject.whatYouBuild} Push clean commits and a clear README to GitHub.`
        : `Combine your ${selectedTrack.name} skills into a complete portfolio project, write a strong README, and deploy a working demo.`,
      resources: selectedTrack.capstoneResources,
      isCapstone: true,
    };

    return [...skillWeeks, capstoneWeek];
  }, [readiness.missingSkills, recommendedProjects, selectedTrack]);

  const value: SkillPathContextValue = {
    screen,
    navigate,
    selectedTrackId,
    selectedTrack,
    selectTrack,
    checkedSkills,
    checkedByTrack,
    toggleSkill,
    readiness,
    generatedRoadmap,
    recommendedProjects,
    completedWeeks,
    toggleWeekCompleted,
    startedProjects,
    toggleProjectStarted,
    jdInputs,
    setJdInputForTrack,
  };

  return <SkillPathContext.Provider value={value}>{children}</SkillPathContext.Provider>;
};

export function useSkillPath(): SkillPathContextValue {
  const ctx = useContext(SkillPathContext);
  if (!ctx) {
    throw new Error('useSkillPath must be used inside SkillPathProvider');
  }
  return ctx;
}
