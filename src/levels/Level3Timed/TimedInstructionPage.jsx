import React from 'react';

export default function TimedInstructionPage({ onStart }) {
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        <h2 className="text-lg text-lab-gray mb-8">第三层 · 快一点</h2>

        <div className="text-sm md:text-base text-lab-light opacity-90 leading-loose space-y-6 mb-12">
          <p>前两层，你可以慢慢想。</p>
          <p className="text-lab-accent font-medium">这一层不行了。</p>
          <p>每个字只给你 1.5 秒。超时算错。</p>
          <p>而且，颜色从 4 种变成了 6 种。</p>
        </div>

        <div className="mb-8">
          <p className="text-xs text-lab-gray mb-4">新增颜色</p>
          <div className="flex justify-center gap-6 mb-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full mx-auto mb-2" style={{ backgroundColor: '#9B59B6' }}></div>
              <span className="text-sm text-lab-light">紫</span>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full mx-auto mb-2" style={{ backgroundColor: '#E67E22' }}></div>
              <span className="text-sm text-lab-light">橙</span>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <p className="text-xs text-lab-gray mb-4">计时器示意</p>
          <div className="w-3/4 mx-auto h-1 bg-lab-dark overflow-hidden">
            <div className="h-full bg-lab-light" style={{ width: '70%' }}></div>
          </div>
          <p className="text-xs text-lab-gray mt-2">时间耗尽时变红</p>
        </div>

        <p className="text-sm text-lab-light opacity-80 mb-12">
          任务还是一样：说出颜色，忽略文字。<br />
          先来 4 次练习（也有时间限制）。
        </p>

        <button
          onClick={onStart}
          className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
        >
          准备好了
        </button>
      </div>
    </div>
  );
}