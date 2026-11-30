import React, { useEffect, useState } from 'react';
import ColorButton from '../../components/common/ColorButton';

const COLOR_HEX = {
  red: '#E74C3C',
  blue: '#3498DB',
  green: '#2ECC71',
  yellow: '#F1C40F'
};

export default function EmotionalExperimentPage({
  phase,
  currentTrial,
  totalTrials,
  currentStimulus,
  onShowStimulus,
  onRecordResponse,
  isPractice = false,
  lastTrial
}) {
  const [showFixation, setShowFixation] = useState(true);

  useEffect(() => {
    if (phase === 'fixation') {
      setShowFixation(true);
      // 注视点显示500ms
      const timer = setTimeout(() => {
        setShowFixation(false);
        onShowStimulus();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [phase, onShowStimulus]);

  // 反馈显示
  if (phase === 'feedback' && lastTrial) {
    return (
      <div className="min-h-screen bg-lab-black flex flex-col items-center justify-center">
        {lastTrial.isCorrect ? (
          <span className="text-5xl text-lab-green">✓</span>
        ) : (
          <div className="text-center">
            <span className="text-5xl text-lab-red mb-4">✗</span>
            <p className="text-sm text-lab-light opacity-80">
              正确答案是 <span style={{ color: COLOR_HEX[lastTrial.inkColor] }}>{lastTrial.inkColor === 'red' ? '红' : lastTrial.inkColor === 'blue' ? '蓝' : lastTrial.inkColor === 'green' ? '绿' : '黄'}</span>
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
        {/* 上方空白 */}
        <div className="flex-1"></div>

        {/* 刺激字 */}
        <div className="flex-1 flex items-center justify-center">
          <span
            className="text-7xl md:text-8xl font-bold"
            style={{ color: COLOR_HEX[currentStimulus.inkColor] }}
          >
            {currentStimulus.word}
          </span>
        </div>

        {/* 颜色按钮 */}
        <div className="flex-1 flex items-center justify-center">
          <div className="flex gap-6 md:gap-8 flex-wrap justify-center color-buttons-grid">
            <ColorButton color="red" onClick={(c) => onRecordResponse(c, isPractice)} />
            <ColorButton color="blue" onClick={(c) => onRecordResponse(c, isPractice)} />
            <ColorButton color="green" onClick={(c) => onRecordResponse(c, isPractice)} />
            <ColorButton color="yellow" onClick={(c) => onRecordResponse(c, isPractice)} />
          </div>
        </div>

        {/* 进度（小字，低调） */}
        <div className="text-xs text-lab-gray opacity-30 pb-4">
          {currentTrial + 1} / {totalTrials}
        </div>
      </div>
    );
  }

  return null;
}
