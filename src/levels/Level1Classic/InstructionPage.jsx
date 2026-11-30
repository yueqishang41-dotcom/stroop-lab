import React from 'react';

export default function InstructionPage({ onStart }) {
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        <h2 className="text-xl md:text-2xl font-light mb-12">你需要做什么：</h2>

        <div className="text-sm md:text-base text-lab-light opacity-90 leading-loose space-y-6 mb-12">
          <p>
            屏幕中央会出现一个汉字。<br />
            <span className="text-lab-accent font-medium">忽略文字的含义。</span><br />
            <span className="text-lab-accent font-medium">只看它的颜色。</span><br />
            然后点击下方对应的颜色按钮。
          </p>
        </div>

        {/* 示例图 */}
        <div className="w-72 h-64 border border-lab-gray opacity-20 mx-auto mb-12 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold text-lab-red mb-8">绿</span>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-lab-red"></div>
            <div className="w-10 h-10 rounded-full bg-lab-blue"></div>
            <div className="w-10 h-10 rounded-full bg-lab-green"></div>
            <div className="w-10 h-10 rounded-full bg-lab-yellow"></div>
          </div>
          <p className="text-xs text-lab-gray mt-4">
            ↑ 点击红色（文字颜色是红色）
          </p>
        </div>

        <p className="text-sm text-lab-light opacity-80 mb-12">
          越快越好，但尽量别按错。<br />
          先来 4 次练习。
        </p>

        <button
          onClick={onStart}
          className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
        >
          开始练习
        </button>
      </div>
    </div>
  );
}