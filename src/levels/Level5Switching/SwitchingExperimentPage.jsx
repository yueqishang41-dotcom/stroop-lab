import React, { useEffect, useState } from 'react';
import CueFrame from './CueFrame';
import ColorButton from '../../components/common/ColorButton';
import WordButton from '../../components/common/WordButton';

const COLOR_HEX = {
  red: '#E74C3C',
  blue: '#3498DB',
  green: '#2ECC71',
  yellow: '#F1C40F'
};

const WORDS = ['红', '蓝', '绿', '黄'];

/**
 * SwitchingExperimentPage - 任务切换实验页
 * 显示CueFrame提示当前任务类型，用户需要根据边框形状选择颜色或文字按钮
 */
export default function SwitchingExperimentPage({
  phase,
  currentTrial,
  totalTrials,
  currentStimulus,
  cueType,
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
              正确答案是 <span className="font-medium">{lastTrial.correctAnswer}</span>
            </p>
            <p className="text-xs text-lab-gray mt-2">
              {lastTrial.taskType === 'color' ? '(说颜色)' : '(读文字)'}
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

  // Cue显示阶段
  if (phase === 'cue') {
    return (
      <div className="min-h-screen bg-lab-black flex flex-col items-center justify-center">
        <div className="mb-8">
          <CueFrame cueType={cueType}>
            <div className="w-48 h-48"></div>
          </CueFrame>
        </div>
        <p className="text-sm text-lab-light opacity-80">
          {cueType === 'circle' ? '准备说颜色...' : '准备读文字...'}
        </p>
      </div>
    );
  }

  // 刺激呈现
  if (phase === 'stimulus' && currentStimulus) {
    return (
      <div className="min-h-screen bg-lab-black flex flex-col items-center justify-between py-8">
        {/* 上方提示 */}
        <div className="text-center">
          <p className="text-xs text-lab-gray opacity-60">
            {cueType === 'circle' ? '圆形 → 说颜色' : '方形 → 读文字'}
          </p>
        </div>

        {/* 刺激字（带CueFrame边框） */}
        <div className="flex-1 flex items-center justify-center">
          <CueFrame cueType={cueType}>
            <span
              className="text-7xl md:text-8xl font-bold"
              style={{ color: COLOR_HEX[currentStimulus.inkColor] }}
            >
              {currentStimulus.word}
            </span>
          </CueFrame>
        </div>

        {/* 响应按钮 */}
        <div className="flex-1 flex items-center justify-center">
          {currentStimulus.taskType === 'color' ? (
            // 任务A: 说颜色 → 显示颜色按钮
            <div className="flex gap-6 md:gap-8 flex-wrap justify-center color-buttons-grid">
              <ColorButton color="red" onClick={(c) => onRecordResponse(c, isPractice)} />
              <ColorButton color="blue" onClick={(c) => onRecordResponse(c, isPractice)} />
              <ColorButton color="green" onClick={(c) => onRecordResponse(c, isPractice)} />
              <ColorButton color="yellow" onClick={(c) => onRecordResponse(c, isPractice)} />
            </div>
          ) : (
            // 任务B: 读文字 → 显示文字按钮
            <div className="flex gap-4 flex-wrap justify-center">
              {WORDS.map(word => (
                <WordButton
                  key={word}
                  word={word}
                  onClick={(w) => onRecordResponse(w, isPractice)}
                />
              ))}
            </div>
          )}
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