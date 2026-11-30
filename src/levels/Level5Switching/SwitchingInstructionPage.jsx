import React from 'react';
import CueFrame from './CueFrame';

/**
 * SwitchingInstructionPage - 任务切换指导页
 * 需要两屏: instruction1 和 instruction2
 */

// 第一屏: 介绍两种任务
export function SwitchingInstructionPage1({ onNext }) {
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-2xl text-center page-fade">
        <h2 className="text-lg text-lab-gray mb-8">第五层 · 两件事</h2>

        <div className="text-sm md:text-base text-lab-light opacity-90 leading-loose space-y-6 mb-12">
          <p className="text-lab-accent font-medium text-lg">
            这次有点不一样。
          </p>
          <p>
            你会在两种任务之间切换。
          </p>
        </div>

        {/* 两种任务的对比 */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* 任务A */}
          <div className="bg-lab-dark p-6 rounded">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 border-2 border-dashed border-lab-red rounded-full flex items-center justify-center">
                <span className="text-xs text-lab-red">圆形</span>
              </div>
            </div>
            <h3 className="text-base font-medium text-lab-light mb-3">任务 A</h3>
            <p className="text-sm text-lab-light opacity-80">
              看到 <span className="text-lab-red">圆形虚线边框</span>
            </p>
            <p className="text-sm text-lab-light opacity-80 mt-2">
              → 说出 <span className="text-lab-accent">颜色</span>
            </p>
          </div>

          {/* 任务B */}
          <div className="bg-lab-dark p-6 rounded">
            <div className="flex justify-center mb-4">
              <div className="w-20 h-20 border-2 border-dashed border-lab-blue rounded flex items-center justify-center">
                <span className="text-xs text-lab-blue">方形</span>
              </div>
            </div>
            <h3 className="text-base font-medium text-lab-light mb-3">任务 B</h3>
            <p className="text-sm text-lab-light opacity-80">
              看到 <span className="text-lab-blue">方形虚线边框</span>
            </p>
            <p className="text-sm text-lab-light opacity-80 mt-2">
              → 读出 <span className="text-lab-accent">文字</span>
            </p>
          </div>
        </div>

        <p className="text-sm text-lab-light opacity-80 mb-8">
          边框的形状会告诉你，这次应该"说颜色"还是"读文字"。
        </p>

        <button
          onClick={onNext}
          className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
        >
          继续
        </button>
      </div>
    </div>
  );
}

// 第二屏: 详细说明和示例
export function SwitchingInstructionPage2({ onStart }) {
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-2xl text-center page-fade">
        <h2 className="text-lg text-lab-gray mb-8">记住规则</h2>

        {/* 示例1: 圆形边框 - 说颜色 */}
        <div className="mb-8">
          <div className="flex justify-center mb-4">
            <CueFrame cueType="circle">
              <span className="text-5xl font-bold text-lab-blue">红</span>
            </CueFrame>
          </div>
          <p className="text-sm text-lab-light opacity-80">
            <span className="text-lab-red">圆形边框</span> → 说颜色 → 答案是？
          </p>
          <p className="text-lg text-lab-accent mt-2">
            <span className="text-lab-blue">蓝</span>（墨水的颜色）
          </p>
        </div>

        {/* 示例2: 方形边框 - 读文字 */}
        <div className="mb-12">
          <div className="flex justify-center mb-4">
            <CueFrame cueType="square">
              <span className="text-5xl font-bold text-lab-green">黄</span>
            </CueFrame>
          </div>
          <p className="text-sm text-lab-light opacity-80">
            <span className="text-lab-blue">方形边框</span> → 读文字 → 答案是？
          </p>
          <p className="text-lg text-lab-accent mt-2">
            黄（字本身）
          </p>
        </div>

        <p className="text-sm text-lab-light opacity-80 mb-8">
          先来 6 次练习，让你熟悉规则。<br />
          越快越好，但尽量别按错。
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

// 默认导出第一屏
export default SwitchingInstructionPage1;