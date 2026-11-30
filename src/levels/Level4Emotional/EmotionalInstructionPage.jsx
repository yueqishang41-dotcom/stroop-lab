import React from 'react';

export default function EmotionalInstructionPage({ onStart }) {
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        <h2 className="text-lg text-lab-gray mb-8">第四层 · 不只是颜色</h2>

        <div className="text-sm md:text-base text-lab-light opacity-90 leading-loose space-y-6 mb-12">
          <p>
            前面几层，我们关注的是颜色和文字之间的冲突。
          </p>
          <p className="text-lab-accent font-medium">
            这一层，我们来探索另一个层面——
          </p>
          <p>
            有些词语本身就会"抓住"我们的注意力。
          </p>
          <p className="text-lab-light opacity-80">
            你会看到各种词语：有些是日常物品，有些带有情绪色彩。<br />
            你的任务仍然是：忽略文字内容，只说出它的颜色。
          </p>
        </div>

        {/* 示例 */}
        <div className="w-72 h-56 border border-lab-gray opacity-20 mx-auto mb-8 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold text-lab-red mb-6">痛苦</span>
          <p className="text-xs text-lab-light opacity-80">
            这个词是什么颜色？
          </p>
          <p className="text-sm text-lab-accent mt-2">
            答案：红
          </p>
          <p className="text-xs text-lab-gray mt-4">
            （忽略词语的含义，只看颜色）
          </p>
        </div>

        <p className="text-sm text-lab-light opacity-80 mb-12">
          先来 4 次练习。
        </p>

        <button
          onClick={onStart}
          className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
        >
          试试看
        </button>
      </div>
    </div>
  );
}
