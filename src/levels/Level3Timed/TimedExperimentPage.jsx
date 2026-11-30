import React, { useEffect, useState } from 'react';
import ColorButton from '../../components/common/ColorButton';
import TimerBar from '../../components/common/TimerBar';
import { COLOR_HEX, COLORS } from './trialGenerator';

const COLOR_NAMES = {
  red: '红',
  blue: '蓝',
  green: '绿',
  yellow: '黄',
  purple: '紫',
  orange: '橙'
};

export default function TimedExperimentPage({
  phase,
  currentTrial,
  totalTrials,
  currentStimulus,
  trialKey,
  onShowStimulus,
  onRecordResponse,
  isPractice = false,
  lastTrial
}) {
  const [showFixation, setShowFixation] = useState(true);

  useEffect(() => {
    if (phase === 'fixation') {
      setShowFixation(true);
      const timer = setTimeout(() => {
        setShowFixation(false);
        onShowStimulus();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [phase, onShowStimulus]);

  // 反馈显示
  if (phase === 'feedback' && lastTrial) {
    if (lastTrial.timeout) {
      return (
        <div className="min-h-screen bg-lab-black flex items-center justify-center">
          <span className="text-4xl text-lab-gray">⏱</span>
        </div>
      );
    }
    return (
      <div className="min-h-screen bg-lab-black flex flex-col items-center justify-center">
        {lastTrial.isCorrect ? (
          <span className="text-5xl text-lab-green">✓</span>
        ) : (
          <div className="text-center">
            <span className="text-5xl text-lab-red mb-4">✗</span>
            <p className="text-sm text-lab-light opacity-80">
              正确答案是 <span style={{ color: COLOR_HEX[lastTrial.correctAnswer] }}>{COLOR_NAMES[lastTrial.correctAnswer]}</span>
            </p>
          </div>
        )}
      </div>
    );
  }

  // 注视点
  if (phase === 'fixation' || showFixation) {
    return (
      <div className="min-h-screen bg-lab-black flex items-center justify-center">
        <span className="text-2xl text-lab-light">+</span>
      </div>
    );
  }

  // 刺激呈现
  if (phase === 'stimulus' && currentStimulus) {
    return (
      <div className="min-h-screen bg-lab-black flex flex-col items-center justify-between py-8">
        {/* 计时器 */}
        <div className="w-full mt-4">
          <TimerBar
            duration={1500}
            onTimeout={() => onRecordResponse(null, isPractice)}
            resetKey={trialKey}
          />
        </div>

        {/* 刺激字 */}
        <div className="flex-1 flex items-center justify-center">
          <span
            className="text-7xl md:text-8xl font-bold"
            style={{ color: COLOR_HEX[currentStimulus.inkColor] }}
          >
            {currentStimulus.word}
          </span>
        </div>

        {/* 6个颜色按钮 - 2行3列布局 */}
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="grid grid-cols-3 gap-4">
            {COLORS.slice(0, 3).map(color => (
              <ColorButton
                key={color}
                color={color}
                onClick={(c) => onRecordResponse(c, isPractice)}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4">
            {COLORS.slice(3, 6).map(color => (
              <ColorButton
                key={color}
                color={color}
                onClick={(c) => onRecordResponse(c, isPractice)}
              />
            ))}
          </div>
        </div>

        {/* 进度 */}
        <div className="text-xs text-lab-gray opacity-30 pb-4">
          {currentTrial + 1} / {totalTrials}
        </div>
      </div>
    );
  }

  return null;
}