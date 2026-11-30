import React, { useState, useEffect } from 'react';
import { LEVEL_CONFIG } from '../utils/levelConfig';
import { isLevelCompleted, getLevelResult } from '../utils/storage';

export default function MainLanding({ progress, onEnterLevel, onShowOverview }) {
  const [showLevels, setShowLevels] = useState(false);
  const [hasCompletedAny, setHasCompletedAny] = useState(false);

  useEffect(() => {
    // 检查是否至少完成过一层
    const completed = Object.keys(progress).some(key => progress[key].completed);
    setHasCompletedAny(completed);
  }, [progress]);

  const handleStart = () => {
    if (hasCompletedAny) {
      setShowLevels(true);
    } else {
      // 第一次访问,直接进入第一层
      onEnterLevel(1);
    }
  };

  if (showLevels) {
    return (
      <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
        <div className="max-w-xl w-full page-fade">
          {/* 标题 */}
          <h1 className="text-2xl md:text-3xl font-light mb-8 text-center leading-relaxed">
            你的大脑，正在<span className="text-lab-red">对</span><span className="text-lab-blue">抗</span>你自己。
          </h1>

          {/* 层级列表 */}
          <div className="space-y-4 mb-8">
            {[1, 2, 3, 4, 5].map(level => {
              const completed = isLevelCompleted(level);
              const result = getLevelResult(level);
              const config = LEVEL_CONFIG[level];

              return (
                <button
                  key={level}
                  onClick={() => onEnterLevel(level)}
                  className="w-full text-left px-6 py-4 border border-lab-gray border-opacity-30 hover:border-opacity-60 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-sm opacity-50">第{level === 1 ? '一' : level === 2 ? '二' : level === 3 ? '三' : level === 4 ? '四' : '五'}层</span>
                        <span className="text-base text-lab-light">{config.name}</span>
                      </div>
                      <p className="text-xs text-lab-gray mt-1 opacity-70">{config.description}</p>
                    </div>
                    <div className="text-right">
                      {completed && result.stroopEffect !== null && (
                        <div className="flex items-center gap-2">
                          <span className="text-lab-green text-sm">✓</span>
                          <span className="text-lab-gray text-xs">{result.stroopEffect}ms</span>
                        </div>
                      )}
                      {!completed && (
                        <span className="text-lab-gray text-xs opacity-50">未体验</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 提示文字 */}
          <p className="text-xs text-lab-gray text-center opacity-70 mb-6">
            不锁定。你可以跳到任何一层，但建议按顺序体验。
          </p>

          {/* 查看完整档案按钮 */}
          {hasCompletedAny && (
            <button
              onClick={onShowOverview}
              className="px-6 py-2 text-sm text-lab-accent hover:text-lab-light transition-colors"
            >
              查看我的完整档案
            </button>
          )}

          {/* 分隔线 */}
          <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mt-12 mb-8"></div>

          {/* 时长提示 */}
          <p className="text-xs text-lab-gray text-center">
            ⏱ 每层约需 2-3 分钟
          </p>
        </div>
      </div>
    );
  }

  // 第一次访问的着陆页
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        {/* 标题 */}
        <h1 className="text-2xl md:text-3xl font-light mb-8 leading-relaxed">
          你的大脑，正在<span className="text-lab-red">对</span><span className="text-lab-blue">抗</span>你自己。
        </h1>

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8"></div>

        {/* 说明文字 */}
        <div className="text-sm md:text-base text-lab-light opacity-90 leading-loose mb-12 space-y-4">
          <p>这是一个经典的心理学实验。</p>
          <p>它在 1935 年第一次被发表，</p>
          <p>至今仍然是认知心理学最基础的范式之一。</p>
          <div className="h-4"></div>
          <p>你需要做的很简单——</p>
          <p>看一个字，说出它的颜色。</p>
          <div className="h-4"></div>
          <p>但你会发现，</p>
          <p>这件"简单的事"并没有那么简单。</p>
        </div>

        {/* 开始按钮 */}
        <button
          onClick={handleStart}
          className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
        >
          开始体验
        </button>

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mt-12 mb-8"></div>

        {/* 时长提示 */}
        <p className="text-xs text-lab-gray">
          ⏱ 大约需要 3 分钟
        </p>
      </div>
    </div>
  );
}