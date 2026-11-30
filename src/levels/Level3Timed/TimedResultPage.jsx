import React, { useState, useEffect, useRef } from 'react';
import BarChart from '../../components/common/BarChart';
import { getLevelResult } from '../../utils/storage';
import { getTimedInterpretation } from './interpretation';

export default function TimedResultPage({ results, onContinue, nextHint, onNextLevel, onComplete, onBack }) {
  const [displayNumber, setDisplayNumber] = useState(0);
  const [level1Result, setLevel1Result] = useState(null);

  useEffect(() => {
    const l1 = getLevelResult(1);
    if (l1.completed) {
      setLevel1Result(l1);
    }
  }, []);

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

  const { effectText, timeoutText } = getTimedInterpretation(results.stroopEffect, results.timeoutCount);

  const handleSave = () => {
    if (onComplete) {
      onComplete(results);
    }
  };

  return (
    <div className="min-h-screen bg-lab-darker overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-12 page-fade">
        <h2 className="text-lg text-lab-gray mb-8 text-center">第三层 · 快一点</h2>

        <div className="text-center mb-12">
          <h3 className="text-sm text-lab-gray mb-6">限时 Stroop 效应</h3>

          <div className="mb-8">
            <span className="text-7xl md:text-8xl font-bold font-display">
              {displayNumber}
            </span>
            <span className="text-2xl text-lab-light ml-2">ms</span>
          </div>
        </div>

        <div className="px-4 mb-12">
          <BarChart
            congruent={results.meanCongruent}
            incongruent={results.meanIncongruent}
          />
        </div>

        <div className="text-center mb-12 px-4">
          <p className="text-sm text-lab-light opacity-80 mb-2">
            准确率：{results.accuracy}% ({results.correctTrials}/{results.totalTrials})
          </p>
          <p className="text-xs text-lab-gray">
            超时：{results.timeoutCount} 次 | 错误：{results.errorCount} 次
          </p>
        </div>

        {level1Result && (
          <div className="px-4 mb-12">
            <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8"></div>
            <h3 className="text-sm text-lab-light mb-6 text-center">
              和你不限时的版本比较
            </h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-lab-light opacity-80">第一层（不限时，4色）</span>
                <span className="text-sm font-medium">{level1Result.stroopEffect} ms</span>
              </div>
              <div className="h-2 bg-lab-dark rounded overflow-hidden">
                <div className="h-full bg-lab-green" style={{ width: `${(level1Result.stroopEffect / 300) * 100}%` }} />
              </div>

              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-lab-light opacity-80">第三层（限时，6色）</span>
                <span className="text-sm font-medium">{results.stroopEffect} ms</span>
              </div>
              <div className="h-2 bg-lab-dark rounded overflow-hidden">
                <div className="h-full bg-lab-yellow" style={{ width: `${(results.stroopEffect / 300) * 100}%` }} />
              </div>
            </div>
          </div>
        )}

        <div className="px-4 mb-12">
          <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8"></div>
          <p className="text-sm text-lab-light opacity-90 leading-loose mb-6">
            {effectText}
          </p>
          <p className="text-xs text-lab-gray">{timeoutText}</p>
        </div>

        <div className="text-center mb-12 space-y-4">
          <button onClick={onContinue} className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider">
            了解更多
          </button>
          <button onClick={handleSave} className="px-6 py-2 text-sm text-lab-gray hover:text-lab-light transition-colors block mx-auto">
            保存结果
          </button>
          {onBack && (
            <button onClick={onBack} className="px-6 py-2 text-sm text-lab-gray hover:text-lab-light transition-colors block mx-auto">
              回到首页
            </button>
          )}
        </div>

        {nextHint && (
          <div className="px-4 mb-12">
            <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8"></div>
            <div className="bg-lab-dark p-6 rounded">
              <p className="text-sm text-lab-light opacity-90 leading-loose mb-6 whitespace-pre-line">
                {nextHint}
              </p>
              <button onClick={onNextLevel} className="px-6 py-2 border border-lab-accent text-lab-accent hover:bg-lab-accent hover:text-lab-black transition-all duration-300 text-sm tracking-wider">
                继续探索 →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}