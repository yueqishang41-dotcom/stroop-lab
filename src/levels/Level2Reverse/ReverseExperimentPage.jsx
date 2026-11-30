import React, { useEffect, useState } from 'react';
import WordButton from '../../components/common/WordButton';

const COLOR_HEX = {
  red: '#E74C3C',
  blue: '#3498DB',
  green: '#2ECC71',
  yellow: '#F1C40F'
};

const WORDS = ['红', '蓝', '绿', '黄'];

export default function ReverseExperimentPage({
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
              正确答案是 <span className="font-medium">{lastTrial.word}</span>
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

        {/* 文字按钮（不是颜色按钮） */}
        <div className="flex-1 flex items-center justify-center">
          <div className="flex gap-4 flex-wrap justify-center">
            {WORDS.map(word => (
              <WordButton
                key={word}
                word={word}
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