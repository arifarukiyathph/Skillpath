/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SkillPathProvider, useSkillPath } from './context/SkillPathContext';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './screens/HomeScreen';
import { SkillAssessmentScreen } from './screens/SkillAssessmentScreen';
import { SkillGapResultScreen } from './screens/SkillGapResultScreen';
import { LearningRoadmapScreen } from './screens/LearningRoadmapScreen';
import { ProjectRecommendationsScreen } from './screens/ProjectRecommendationsScreen';
import { JobDescriptionAnalyzerScreen } from './screens/JobDescriptionAnalyzerScreen';
import { LogInScreen } from './screens/LogInScreen';
import { SignUpScreen } from './screens/SignUpScreen';

const SkillPathRouter: React.FC = () => {
  const { screen } = useSkillPath();

  if (screen === 'login') {
    return <LogInScreen />;
  }

  if (screen === 'signup') {
    return <SignUpScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <Navbar />
      {screen === 'home' && <HomeScreen />}
      {screen === 'assessment' && <SkillAssessmentScreen />}
      {screen === 'results' && <SkillGapResultScreen />}
      {screen === 'roadmap' && <LearningRoadmapScreen />}
      {screen === 'projects' && <ProjectRecommendationsScreen />}
      {screen === 'analyzer' && <JobDescriptionAnalyzerScreen />}
    </div>
  );
};

export default function App() {
  return (
    <SkillPathProvider>
      <SkillPathRouter />
    </SkillPathProvider>
  );
}
