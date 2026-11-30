import React, { useState, useEffect } from 'react';
import { getProgress } from '../utils/storage';
import { LEVEL_CONFIG } from '../utils/levelConfig';
import { exportImage } from '../utils/exportImage';

export default function OverviewPage({ onBack }) {
  const [progress, setProgress] = useState(getProgress());

  const handleExport = async () => {
    const exportArea = document.getElementById('export-area');
    if (!exportArea) return;

    try {
      await exportImage('export-area');
    } catch (error) {
      console.error('导出失败:', error);
    }
  };

  const completedLevels = Object.keys(progress).filter(key => progress[key].completed).length;

  // 找出最大值用于比例计算
  const maxEffect = Math.max(
    ...Object.keys(progress)
      .filter(key => progress[key].completed && progress[key].stroopEffect)
      .map(key => progress[key].stroopEffect)
  );

  return (
    <div className="min-h-screen bg-lab-darker overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-12 page-fade">
        <h2 className="text-2xl font-light mb-12 text-center">你的认知干扰档案</h2>

        {/* 导出区域 */}
        <div id="export-area" className="bg-lab-black p-8 mb-8">
          {completedLevels === 0 ? (
            <p className="text-center text-lab-gray">
              还没有完成任何层
            </p>
          ) : (
            <div className="space-y-6">
              {[1, 2, 3, 4, 5].map(level => {
                const key = `level${level}`;
                const data = progress[key];
                const config = LEVEL_CONFIG[level];

                if (!data.completed) {
                  return (
                    <div key={level} className="flex items-center justify-between opacity-40">
                      <div className="flex-1">
                        <p className="text-sm text-lab-light">第{level === 1 ? '一' : level === 2 ? '二' : level === 3 ? '三' : level === 4 ? '四' : '五'}层 · {config.name}</p>
                      </div>
                      <span className="text-xs text-lab-gray">未体验</span>
                    </div>
                  );
                }

                const effect = data.stroopEffect || data.switchCost || (data.negativeRT && data.neutralRT ? data.negativeRT - data.neutralRT : 0);
                const widthPercent = maxEffect > 0 ? (effect / maxEffect) * 100 : 0;

                return (
                  <div key={level}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm text-lab-light">
                        第{level === 1 ? '一' : level === 2 ? '二' : level === 3 ? '三' : level === 4 ? '四' : '五'}层 · {config.name}
                      </p>
                      <span className="text-sm font-medium">{effect}ms</span>
                    </div>
                    <div className="h-2 bg-lab-dark rounded overflow-hidden">
                      <div
                        className="h-full bg-lab-light"
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {completedLevels > 0 && (
            <div className="mt-8 pt-6 border-t border-lab-gray border-opacity-30">
              <p className="text-xs text-lab-gray text-center">Stroop 实验室</p>
              <p className="text-xs text-lab-gray text-center opacity-60 mt-1">stroop-lab.netlify.app</p>
            </div>
          )}
        </div>

        {completedLevels > 0 && (
          <p className="text-sm text-lab-light opacity-80 text-center mb-12 leading-loose">
            你的大脑在不同类型的认知挑战中展现了不同的干扰模式。<br />
            没有哪一种是"好"或"坏"。它们只是你的认知系统的运作方式。
          </p>
        )}

        <div className="text-center space-y-4">
          <button
            onClick={handleExport}
            className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
          >
            保存完整档案为图片
          </button>
          <button
            onClick={onBack}
            className="px-6 py-2 text-sm text-lab-gray hover:text-lab-light transition-colors block mx-auto"
          >
            回到首页
          </button>
        </div>
      </div>
    </div>
  );
}