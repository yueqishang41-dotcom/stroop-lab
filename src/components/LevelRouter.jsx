import React from 'react';
import {
  Level1Landing,
  Level1Explain,
  Level1Instruction,
  Level1Experiment,
  Level1Ready,
  Level1Transition,
  Level1Result,
  Level1DeepDive,
  Level1Ending,
  useLevel1Experiment
} from '../levels/Level1Classic';
import {
  Level2Instruction,
  Level2Experiment,
  Level2Result,
  useLevel2Experiment
} from '../levels/Level2Reverse';
import {
  Level3Instruction,
  Level3Experiment,
  Level3Result,
  useLevel3Experiment
} from '../levels/Level3Timed';
import {
  Level4Instruction,
  Level4Experiment,
  Level4Result,
  useLevel4Experiment
} from '../levels/Level4Emotional';
import {
  SwitchingInstructionPage as Level5Instruction,
  SwitchingInstructionPage2,
  SwitchingExperimentPage as Level5Experiment,
  SwitchingResultPage as Level5Result,
  useLevel5Experiment
} from '../levels/Level5Switching';
import { getNextLevelHint } from '../utils/levelConfig';
import { saveLevelResult } from '../utils/storage';

export default function LevelRouter({ level, phase, setPhase, onBack, onComplete, onGoToLevel }) {
  // 根据层级选择容器
  if (level === 1) {
    return (
      <Level1Container
        phase={phase}
        setPhase={setPhase}
        onBack={onBack}
        onComplete={onComplete}
        onGoToLevel={onGoToLevel}
      />
    );
  }

  if (level === 2) {
    return (
      <Level2Container
        phase={phase}
        setPhase={setPhase}
        onBack={onBack}
        onComplete={onComplete}
        onGoToLevel={onGoToLevel}
      />
    );
  }

  if (level === 3) {
    return (
      <Level3Container
        phase={phase}
        setPhase={setPhase}
        onBack={onBack}
        onComplete={onComplete}
        onGoToLevel={onGoToLevel}
      />
    );
  }

  if (level === 4) {
    return (
      <Level4Container
        phase={phase}
        setPhase={setPhase}
        onBack={onBack}
        onComplete={onComplete}
        onGoToLevel={onGoToLevel}
      />
    );
  }

  if (level === 5) {
    return (
      <Level5Container
        phase={phase}
        setPhase={setPhase}
        onBack={onBack}
        onComplete={onComplete}
        onGoToLevel={onGoToLevel}
      />
    );
  }

  // 其他层级占位
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl mb-4">第 {level} 层</h2>
        <p className="text-lab-gray mb-8">即将推出...</p>
        <button
          onClick={onBack}
          className="px-6 py-2 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all"
        >
          返回首页
        </button>
      </div>
    </div>
  );
}

// 第一层容器
function Level1Container({ phase, setPhase, onBack, onComplete, onGoToLevel }) {
  const experiment = useLevel1Experiment();

  const handleComplete = (results) => {
    saveLevelResult(1, results);
    onComplete();
  };

  const nextHint = getNextLevelHint(1);

  // 直接使用实验内部的phase来渲染
  const currentPhase = experiment.phase;

  // 根据实验内部phase渲染组件
  switch (currentPhase) {
    case 'landing':
      return <Level1Landing onStart={() => {
        experiment.goToExplain();
      }} />;

    case 'explain':
      return <Level1Explain onContinue={() => {
        experiment.goToInstruction();
      }} />;

    case 'instruction':
      return <Level1Instruction onStart={() => {
        experiment.startPractice();
      }} />;

    case 'ready':
      return <Level1Ready onStart={() => {
        experiment.startExperiment();
      }} />;

    case 'fixation':
    case 'stimulus':
    case 'feedback':
      return (
        <Level1Experiment
          phase={experiment.phase}
          currentTrial={experiment.currentTrial}
          totalTrials={experiment.totalTrials}
          currentStimulus={experiment.currentStimulus}
          onShowStimulus={experiment.showStimulus}
          onRecordResponse={(color, isPractice) => experiment.recordResponse(color, isPractice)}
          isPractice={experiment.currentTrial < 4}
          lastTrial={experiment.trials[experiment.trials.length - 1]}
        />
      );

    case 'transition':
      return <Level1Transition />;

    case 'result':
      return (
        <Level1Result
          results={experiment.results}
          onContinue={() => experiment.goToDeep()}
          nextHint={nextHint}
          onNextLevel={() => {
            // 跳转到第二层
            if (onGoToLevel) {
              onGoToLevel(2);
            }
          }}
          onComplete={() => handleComplete(experiment.results)}
          onBack={onBack}
        />
      );

    case 'deep':
      return <Level1DeepDive onContinue={() => experiment.goToEnd()} />;

    case 'end':
      return (
        <Level1Ending
          results={experiment.results}
          onRestart={() => experiment.restart()}
          onBack={onBack}
        />
      );

    default:
      return <Level1Landing onStart={() => experiment.goToExplain()} />;
  }
}

// 第二层容器
function Level2Container({ phase, setPhase, onBack, onComplete, onGoToLevel }) {
  const experiment = useLevel2Experiment();

  const handleComplete = (results) => {
    saveLevelResult(2, results);
    onComplete();
  };

  const nextHint = getNextLevelHint(2);

  const currentPhase = experiment.phase;

  switch (currentPhase) {
    case 'landing':
      return <Level2Instruction onStart={() => {
        experiment.startPractice();
      }} />;

    case 'fixation':
    case 'stimulus':
    case 'feedback':
      return (
        <Level2Experiment
          phase={experiment.phase}
          currentTrial={experiment.currentTrial}
          totalTrials={experiment.totalTrials}
          currentStimulus={experiment.currentStimulus}
          onShowStimulus={experiment.showStimulus}
          onRecordResponse={(color, isPractice) => experiment.recordResponse(color, isPractice)}
          isPractice={experiment.currentTrial < 4}
          lastTrial={experiment.trials[experiment.trials.length - 1]}
        />
      );

    case 'ready':
      return <Level1Ready onStart={() => {
        experiment.startExperiment();
      }} />;

    case 'transition':
      return <Level1Transition />;

    case 'result':
      return (
        <Level2Result
          results={experiment.results}
          onContinue={() => setPhase('end')}
          nextHint={nextHint}
          onNextLevel={() => {
            if (onGoToLevel) {
              onGoToLevel(3);
            }
          }}
          onComplete={() => handleComplete(experiment.results)}
          onBack={onBack}
        />
      );

    case 'end':
      return (
        <Level1Ending
          results={experiment.results}
          onRestart={() => experiment.restart()}
          onBack={onBack}
        />
      );

    default:
      return <Level2Instruction onStart={() => experiment.startPractice()} />;
  }
}

// 第三层容器
function Level3Container({ phase, setPhase, onBack, onComplete, onGoToLevel }) {
  const experiment = useLevel3Experiment();

  const mapPhase = (p) => {
    if (p === 'landing') return 'landing';
    if (p === 'instruction') return 'instruction';
    if (p === 'fixation' || p === 'stimulus' || p === 'feedback') return 'experiment';
    if (p === 'ready') return 'ready';
    if (p === 'transition') return 'transition';
    if (p === 'result') return 'result';
    if (p === 'end') return 'end';
    return 'landing';
  };

  const handleComplete = (results) => {
    saveLevelResult(3, results);
    onComplete();
  };

  const nextHint = getNextLevelHint(3);

  const currentPhase = experiment.phase;

  switch (currentPhase) {
    case 'landing':
      return <Level3Instruction onStart={() => experiment.startPractice()} />;

    case 'fixation':
    case 'stimulus':
    case 'feedback':
      return (
        <Level3Experiment
          phase={experiment.phase}
          currentTrial={experiment.currentTrial}
          totalTrials={experiment.totalTrials}
          currentStimulus={experiment.currentStimulus}
          trialKey={experiment.trialKey}
          onShowStimulus={experiment.showStimulus}
          onRecordResponse={(color, isPractice) => experiment.recordResponse(color, isPractice)}
          isPractice={experiment.currentTrial < 4}
          lastTrial={experiment.trials[experiment.trials.length - 1]}
        />
      );

    case 'ready':
      return <Level1Ready onStart={() => experiment.startExperiment()} />;

    case 'transition':
      return <Level1Transition />;

    case 'result':
      return (
        <Level3Result
          results={experiment.results}
          onContinue={() => setPhase('end')}
          nextHint={nextHint}
          onNextLevel={() => {
            if (onGoToLevel) {
              onGoToLevel(4);
            }
          }}
          onComplete={() => handleComplete(experiment.results)}
          onBack={onBack}
        />
      );

    case 'end':
      return (
        <Level1Ending
          results={experiment.results}
          onRestart={() => experiment.restart()}
          onBack={onBack}
        />
      );

    default:
      return <Level3Instruction onStart={() => experiment.startPractice()} />;
  }
}

// 第四层容器
function Level4Container({ phase, setPhase, onBack, onComplete, onGoToLevel }) {
  const experiment = useLevel4Experiment();

  const handleComplete = (results) => {
    saveLevelResult(4, results);
    onComplete();
  };

  const nextHint = getNextLevelHint(4);
  const currentPhase = experiment.phase;

  switch (currentPhase) {
    case 'landing':
      return <Level4Instruction onStart={() => experiment.startPractice()} />;

    case 'fixation':
    case 'stimulus':
    case 'feedback':
      return (
        <Level4Experiment
          phase={experiment.phase}
          currentTrial={experiment.currentTrial}
          totalTrials={experiment.totalTrials}
          currentStimulus={experiment.currentStimulus}
          onShowStimulus={experiment.showStimulus}
          onRecordResponse={(color, isPractice) => experiment.recordResponse(color, isPractice)}
          isPractice={experiment.currentTrial < 4}
          lastTrial={experiment.trials[experiment.trials.length - 1]}
        />
      );

    case 'ready':
      return <Level1Ready onStart={() => experiment.startExperiment()} />;

    case 'transition':
      return <Level1Transition />;

    case 'result':
      return (
        <Level4Result
          results={experiment.results}
          onContinue={() => setPhase('end')}
          nextHint={nextHint}
          onNextLevel={() => {
            if (onGoToLevel) {
              onGoToLevel(5);
            }
          }}
          onComplete={() => handleComplete(experiment.results)}
          onBack={onBack}
        />
      );

    case 'end':
      return (
        <Level1Ending
          results={experiment.results}
          onRestart={() => experiment.restart()}
          onBack={onBack}
        />
      );

    default:
      return <Level4Instruction onStart={() => experiment.startPractice()} />;
  }
}

// 第五层容器
function Level5Container({ phase, setPhase, onBack, onComplete, onGoToLevel }) {
  const experiment = useLevel5Experiment();

  const handleComplete = (results) => {
    saveLevelResult(5, results);
    onComplete();
  };

  const currentPhase = experiment.phase;

  switch (currentPhase) {
    case 'landing':
      return <Level5Instruction onNext={() => experiment.goToInstruction2()} />;

    case 'instruction1':
      return <Level5Instruction onNext={() => experiment.goToInstruction2()} />;

    case 'instruction2':
      return (
        <SwitchingInstructionPage2 onStart={() => experiment.startPractice()} />
      );

    case 'fixation':
    case 'cue':
    case 'stimulus':
    case 'feedback':
      return (
        <Level5Experiment
          phase={experiment.phase}
          currentTrial={experiment.currentTrial}
          totalTrials={experiment.totalTrials}
          currentStimulus={experiment.currentStimulus}
          cueType={experiment.cueType}
          onShowStimulus={experiment.showStimulus}
          onRecordResponse={(color, isPractice) => experiment.recordResponse(color, isPractice)}
          isPractice={experiment.currentTrial < 6}
          lastTrial={experiment.trials[experiment.trials.length - 1]}
        />
      );

    case 'ready':
      return <Level1Ready onStart={() => experiment.startExperiment()} />;

    case 'transition':
      return <Level1Transition />;

    case 'result':
      return (
        <Level5Result
          results={experiment.results}
          onContinue={() => setPhase('end')}
          onNextLevel={() => onBack()} // 第五层结束后返回首页
          onComplete={() => handleComplete(experiment.results)}
          onBack={onBack}
        />
      );

    case 'end':
      return (
        <Level1Ending
          results={experiment.results}
          onRestart={() => experiment.restart()}
          onBack={onBack}
        />
      );

    default:
      return <Level5Instruction onStart={() => experiment.startPractice()} />;
  }
}