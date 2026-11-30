import React, { useState, useEffect, useRef } from 'react';
import BarChart from '../../components/common/BarChart';
import { getInterpretation } from './interpretation';

/**
 * SwitchingResultPage - 任务切换实验结果页
 * 核心显示: 切换代价 = 切换试次RT - 重复试次RT
 */
export default function SwitchingResultPage({ results, onContinue, nextHint, onNextLevel, onComplete, onBack }) {
  const [displayNumber, setDisplayNumber] = useState(0);
  const numberRef = useRef(null);

  // 数字滚动动画
  useEffect(() => {
    const target = results.switchCost;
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
  }, [results.switchCost]);

  const { switchCostText, detailText, accuracyText, scienceText } = getInterpretation(
    results.switchCost,
    results.accuracy,
    results.meanSwitch,
    results.meanRepeat
  );

  // 保存结果
  const handleSave = () => {
    if (onComplete) {
      onComplete(results);
    }
  };

  return (
    <div className="min-h-screen bg-lab-darker overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-12 page-fade" id="result-container">
        {/* 模块1：核心数字 - 切换代价 */}
        <div className="text-center mb-16">
          <h2 className="text-lg text-lab-gray mb-8">你的任务切换代价</h2>

          <div className="mb-8">
            <span className="text-7xl md:text-8xl font-bold font-display count-up" ref={numberRef}>
              {displayNumber}
            </span>
            <span className="text-2xl text-lab-light ml-2">ms</span>
          </div>

          <p className="text-sm text-lab-light opacity-80">
            你的大脑在切换任务时<br />
            需要额外 {results.switchCost} 毫秒来重新配置
          </p>
        </div>

        {/* 模块2：切换 vs 重复 对比条形图 */}
        <div className="px-4 mb-12">
          <h3 className="text-base text-lab-light mb-6 text-center">反应时对比</h3>

          <div className="space-y-6">
            {/* 重复试次 */}
            <div>
              <div className="flex justify-between text-sm text-lab-light mb-2">
                <span>重复试次</span>
                <span>{results.meanRepeat} ms</span>
              </div>
              <div className="h-8 bg-lab-dark rounded overflow-hidden">
                <div
                  className="h-full bg-lab-blue flex items-center justify-end pr-3"
                  style={{ width: `${(results.meanRepeat / (results.meanSwitch + 200)) * 100}%` }}
                >
                  <span className="text-xs text-white opacity-80">{results.repeatTrialCount}次</span>
                </div>
              </div>
            </div>

            {/* 切换试次 */}
            <div>
              <div className="flex justify-between text-sm text-lab-light mb-2">
                <span>切换试次</span>
                <span>{results.meanSwitch} ms</span>
              </div>
              <div className="h-8 bg-lab-dark rounded overflow-hidden">
                <div
                  className="h-full bg-lab-accent flex items-center justify-end pr-3"
                  style={{ width: `${(results.meanSwitch / (results.meanSwitch + 200)) * 100}%` }}
                >
                  <span className="text-xs text-white opacity-80">{results.switchTrialCount}次</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-lab-gray mt-4 text-center opacity-60">
            切换代价 = 切换试次RT - 重复试次RT
          </p>
        </div>

        {/* 模块3：任务类型分析 */}
        {(results.meanColor > 0 || results.meanWord > 0) && (
          <div className="px-4 mb-12">
            <h3 className="text-base text-lab-light mb-6 text-center">任务类型分析</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-lab-dark p-4 rounded text-center">
                <p className="text-xs text-lab-gray mb-2">说颜色</p>
                <p className="text-2xl font-bold text-lab-light">{results.meanColor} ms</p>
              </div>
              <div className="bg-lab-dark p-4 rounded text-center">
                <p className="text-xs text-lab-gray mb-2">读文字</p>
                <p className="text-2xl font-bold text-lab-light">{results.meanWord} ms</p>
              </div>
            </div>
          </div>
        )}

        {/* 模块4：Stroop效应（额外信息） */}
        {results.stroopEffect > 0 && (
          <div className="px-4 mb-12">
            <h3 className="text-base text-lab-light mb-6 text-center">Stroop 效应</h3>
            <BarChart
              congruent={results.meanCongruent}
              incongruent={results.meanIncongruent}
            />
            <p className="text-xs text-lab-gray mt-4 text-center opacity-60">
              干扰效应: {results.stroopEffect} ms
            </p>
          </div>
        )}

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

          <p className="text-sm text-lab-light opacity-90 leading-loose mb-4">
            {switchCostText}
          </p>

          {detailText && (
            <p className="text-sm text-lab-light opacity-80 leading-loose mb-6">
              {detailText}
            </p>
          )}

          {/* 科学背景 */}
          <div className="bg-lab-dark p-6 rounded mt-6">
            <h4 className="text-sm font-medium text-lab-accent mb-4">认知科学解读</h4>
            <p className="text-xs text-lab-light opacity-80 leading-relaxed whitespace-pre-line">
              {scienceText}
            </p>
          </div>
        </div>

        {/* 重要提醒 */}
        <div className="px-4 mb-12">
          <div className="bg-lab-dark p-6 rounded">
            <h4 className="text-sm font-medium text-lab-accent mb-4">注意</h4>
            <p className="text-xs text-lab-light opacity-80 leading-relaxed">
              这不是一个诊断工具。<br />
              切换代价受很多因素影响：你现在累不累、有没有分心、甚至你的精神状态都会影响结果。<br />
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