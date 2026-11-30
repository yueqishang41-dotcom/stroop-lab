import React, { useState, useEffect, useRef } from 'react';
import BarChart from '../../components/common/BarChart';
import ScatterPlot from '../../components/common/ScatterPlot';
import RangeIndicator from '../../components/common/RangeIndicator';
import { getInterpretation } from './interpretation';

export default function ResultPage({ results, onContinue, nextHint, onNextLevel, onComplete, onBack }) {
  const [displayNumber, setDisplayNumber] = useState(0);
  const numberRef = useRef(null);

  // 数字滚动动画
  useEffect(() => {
    const target = results.stroopEffect;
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
  }, [results.stroopEffect]);

  const { effectText, accuracyText } = getInterpretation(results.stroopEffect, results.accuracy);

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
          <h2 className="text-lg text-lab-gray mb-8">你的 Stroop 效应</h2>

          <div className="mb-8">
            <span className="text-7xl md:text-8xl font-bold font-display count-up" ref={numberRef}>
              {displayNumber}
            </span>
            <span className="text-2xl text-lab-light ml-2">ms</span>
          </div>

          <p className="text-sm text-lab-light opacity-80">
            你的大脑需要额外 {results.stroopEffect} 毫秒<br />
            来抑制"读字"的冲动
          </p>
        </div>

        {/* 模块2：对比条形图 */}
        <div className="px-4">
          <BarChart
            congruent={results.meanCongruent}
            incongruent={results.meanIncongruent}
          />
        </div>

        {/* 模块3：散点图 */}
        {results.allTrials && results.allTrials.length > 0 && (
          <div className="px-4">
            <ScatterPlot trials={results.allTrials} />
          </div>
        )}

        {/* 模块4：参考范围 */}
        <div className="px-4">
          <RangeIndicator value={results.stroopEffect} />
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

          {/* 重要提醒 */}
          <div className="bg-lab-dark p-6 rounded">
            <h4 className="text-sm font-medium text-lab-accent mb-4">⚠️ 重要提醒</h4>
            <p className="text-xs text-lab-light opacity-80 leading-relaxed">
              这不是一个诊断工具。<br />
              Stroop效应的大小受很多因素影响：你现在累不累、有没有分心、甚至你的手机屏幕亮度都会影响结果。<br />
              它只是让你体验一个经典的认知现象，不代表你的认知能力"好"或"坏"。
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