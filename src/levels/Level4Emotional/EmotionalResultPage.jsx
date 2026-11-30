import React, { useState, useEffect, useRef } from 'react';
import { getInterpretation, getScienceExplanation } from './interpretation';

// 三组条件的横向条形图
function EmotionalBarChart({ neutral, positive, negative }) {
  const maxRT = Math.max(neutral, positive, negative, 800);
  const widthPercent = (rt) => (rt / maxRT) * 100;

  return (
    <div className="w-full mb-12">
      {/* 中性词 */}
      <div className="mb-6">
        <p className="text-xs text-lab-gray mb-2">中性词</p>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-10 bg-lab-dark relative overflow-hidden">
            <div
              className="h-full bg-white bar-grow"
              style={{ width: `${widthPercent(neutral)}%` }}
            />
          </div>
          <span className="text-sm text-lab-light min-w-[60px] text-right">{neutral} ms</span>
        </div>
      </div>

      {/* 正面情绪词 */}
      <div className="mb-6">
        <p className="text-xs text-lab-gray mb-2">正面情绪词</p>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-10 bg-lab-dark relative overflow-hidden">
            <div
              className="h-full bar-grow"
              style={{ width: `${widthPercent(positive)}%`, backgroundColor: '#FFD700' }}
            />
          </div>
          <span className="text-sm text-lab-light min-w-[60px] text-right">{positive} ms</span>
        </div>
      </div>

      {/* 负面情绪词 */}
      <div className="mb-6">
        <p className="text-xs text-lab-gray mb-2">负面情绪词</p>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-10 bg-lab-dark relative overflow-hidden">
            <div
              className="h-full bg-lab-red bar-grow"
              style={{ width: `${widthPercent(negative)}%` }}
            />
          </div>
          <span className="text-sm text-lab-light min-w-[60px] text-right">{negative} ms</span>
        </div>
      </div>
    </div>
  );
}

export default function EmotionalResultPage({ results, onContinue, nextHint, onNextLevel, onComplete, onBack }) {
  const [displayNumber, setDisplayNumber] = useState(0);
  const numberRef = useRef(null);

  // 数字滚动动画
  useEffect(() => {
    const target = Math.abs(results.emotionalInterference);
    const duration = 1200;
    const startTime = performance.now();

    const animate = () => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.floor(progress * target);
      setDisplayNumber(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [results.emotionalInterference]);

  const { effectText, accuracyText } = getInterpretation(results.emotionalInterference, results.accuracy);
  const scienceExplanation = getScienceExplanation();

  // 保存结果
  const handleSave = () => {
    if (onComplete) {
      onComplete(results);
    }
  };

  return (
    <div className="min-h-screen bg-lab-darker overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-12 page-fade" id="result-container">
        {/* 模块1：核心数字 */}
        <div className="text-center mb-16">
          <h2 className="text-lg text-lab-gray mb-8">第四层 · 不只是颜色</h2>

          <div className="mb-8">
            <span className="text-7xl md:text-8xl font-bold font-display count-up" ref={numberRef}>
              {displayNumber}
            </span>
            <span className="text-2xl text-lab-light ml-2">ms</span>
          </div>

          <p className="text-sm text-lab-light opacity-80">
            负面词比中性词让你的反应慢了<br />
            {results.emotionalInterference} 毫秒
          </p>
        </div>

        {/* 模块2：三组条件对比条形图 */}
        <div className="px-4">
          <EmotionalBarChart
            neutral={results.meanNeutral}
            positive={results.meanPositive}
            negative={results.meanNegative}
          />
        </div>

        {/* 差值标注 */}
        <div className="text-center mb-12 px-4">
          <p className="text-lab-accent text-sm mb-2">
            情绪干扰效应：{results.emotionalInterference} ms
          </p>
          <p className="text-xs text-lab-gray">
            (负面词RT - 中性词RT)
          </p>
        </div>

        {/* 准确率 */}
        <div className="text-center mb-12 px-4">
          <p className="text-sm text-lab-light opacity-80">
            你的准确率：{results.accuracy}% ({results.correctTrials}/{results.totalTrials})
          </p>
          <p className="text-xs text-lab-gray mt-2">{accuracyText}</p>
        </div>

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8"></div>

        {/* 科普解读 */}
        <div className="px-4 mb-12">
          <h3 className="text-lg text-lab-light mb-6">这意味着什么？</h3>

          <p className="text-sm text-lab-light opacity-90 leading-loose mb-8">
            {effectText}
          </p>

          {/* 科学解释 */}
          <div className="bg-lab-dark p-6 rounded mb-6">
            <h4 className="text-sm font-medium text-lab-accent mb-4">{scienceExplanation.title}</h4>
            <p className="text-xs text-lab-light opacity-80 leading-relaxed whitespace-pre-line">
              {scienceExplanation.content}
            </p>
          </div>

          {/* 重要提醒 */}
          <div className="bg-lab-dark p-6 rounded">
            <h4 className="text-sm font-medium text-lab-accent mb-4">⚠️ 重要提醒</h4>
            <p className="text-xs text-lab-light opacity-80 leading-relaxed">
              这不是一个诊断工具。<br />
              情绪 Stroop 效应受很多因素影响：你当前的情绪状态、注意力水平、甚至词语的个人相关性都会影响结果。<br />
              它只是让你体验情绪内容如何捕获注意力，不代表你有任何心理问题。
            </p>
          </div>
        </div>

        {/* 按钮组 */}
        <div className="text-center mb-12 space-y-4">
          <button
            onClick={onContinue}
            className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
          >
            了解更多
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 text-sm text-lab-gray hover:text-lab-light transition-colors"
          >
            保存结果
          </button>
          {onNextLevel && (
            <button
              onClick={onNextLevel}
              className="px-6 py-2 text-sm text-lab-accent hover:text-lab-light transition-colors"
            >
              回到首页
            </button>
          )}
        </div>

        {/* 下一层引导 */}
        {nextHint && (
          <div className="px-4 mb-12">
            <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8"></div>
            <div className="bg-lab-dark p-6 rounded">
              <p className="text-sm text-lab-light opacity-90 leading-loose mb-6">
                {nextHint}
              </p>
              <button
                onClick={onNextLevel}
                className="px-6 py-2 border border-lab-accent text-lab-accent hover:bg-lab-accent hover:text-lab-black transition-all duration-300 text-sm tracking-wider"
              >
                试试看 →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
