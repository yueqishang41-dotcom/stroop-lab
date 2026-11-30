import React, { useState, useEffect } from 'react';
import { getProgress } from './utils/storage';
import { LEVEL_CONFIG } from './utils/levelConfig';
import MainLanding from './components/MainLanding';
import LevelRouter from './components/LevelRouter';
import OverviewPage from './components/OverviewPage';

export default function App() {
  const [currentLevel, setCurrentLevel] = useState(null); // null = 着陆页
  const [levelPhase, setLevelPhase] = useState('landing');
  const [progress, setProgress] = useState(getProgress());
  const [showOverview, setShowOverview] = useState(false);

  // 更新进度数据
  const refreshProgress = () => {
    setProgress(getProgress());
  };

  // 进入某一层
  const enterLevel = (level) => {
    setCurrentLevel(level);
    setLevelPhase('landing');
  };

  // 返回主页
  const backToHome = () => {
    setCurrentLevel(null);
    setLevelPhase('landing');
    setShowOverview(false);
    refreshProgress();
  };

  // 跳转到指定层级
  const goToLevel = (level) => {
    setCurrentLevel(level);
    setLevelPhase('landing');
    refreshProgress();
  };

  // 显示总览页
  if (showOverview) {
    return <OverviewPage onBack={backToHome} />;
  }

  // 如果在某一层内,渲染该层级路由
  if (currentLevel) {
    return (
      <LevelRouter
        level={currentLevel}
        phase={levelPhase}
        setPhase={setLevelPhase}
        onBack={backToHome}
        onComplete={refreshProgress}
        onGoToLevel={goToLevel}
      />
    );
  }

  // 否则显示主着陆页
  return (
    <MainLanding
      progress={progress}
      onEnterLevel={enterLevel}
      onShowOverview={() => setShowOverview(true)}
    />
  );
}