import React from 'react';

export default function ReverseInstructionPage({ onStart }) {
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        <h2 className="text-lg text-lab-gray mb-8">第二层 · 反过来</h2>

        <div className="text-sm md:text-base text-lab-light opacity-90 leading-loose space-y-6 mb-12">
          <p>
            上一层，你要看颜色、忽略文字。
          </p>
          <p className="text-lab-accent font-medium">
            这一层，反过来——
          </p>
          <p>
            请读出文字的内容，忽略它的颜色。
          </p>
          <p className="text-lab-light opacity-80">
            你觉得这会更难，还是更容易？
          </p>
        </div>

        {/* 示例图 */}
        <div className="w-72 h-56 border border-lab-gray opacity-20 mx-auto mb-8 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold text-lab-blue mb-6">红</span>
          <p className="text-xs text-lab-light opacity-80">
            这个字写的是？
          </p>
          <p className="text-sm text-lab-accent mt-2">
            答案：红
          </p>
          <p className="text-xs text-lab-gray mt-4">
            （不看颜色，只读文字）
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