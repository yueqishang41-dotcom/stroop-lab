import React from 'react';

export default function DeepDivePage({ onContinue }) {
  return (
    <div className="min-h-screen bg-lab-darker overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-12 page-fade">
        <h2 className="text-xl md:text-2xl font-light mb-12 text-center">关于这个实验</h2>

        {/* 1935年 */}
        <div className="mb-12">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-2xl">📅</span>
            <h3 className="text-lg text-lab-light">1935 年</h3>
          </div>

          <p className="text-sm text-lab-light opacity-90 leading-loose mb-4">
            美国心理学家 John Ridley Stroop 在他的博士论文中首次发表了这个实验。
          </p>

          <p className="text-sm text-lab-light opacity-80 leading-relaxed mb-4">
            论文标题是：<br />
            <span className="font-serif italic">"Studies of Interference in Serial Verbal Reactions"</span>
          </p>

          <p className="text-sm text-lab-light opacity-80 leading-relaxed">
            这篇论文至今被引用超过 20000 次，是认知心理学史上被引用最多的论文之一。
          </p>
        </div>

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-12"></div>

        {/* 为什么重要 */}
        <div className="mb-12">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-2xl">🧠</span>
            <h3 className="text-lg text-lab-light">它为什么重要？</h3>
          </div>

          <p className="text-sm text-lab-light opacity-90 leading-loose mb-4">
            Stroop 效应揭示了一个关于人类认知的基本事实：
          </p>

          <p className="text-sm text-lab-accent font-light mb-4">
            我们对文字的阅读是自动化的（automatic），几乎无法被主动抑制。
          </p>

          <p className="text-sm text-lab-light opacity-80 leading-relaxed">
            这个发现后来催生了大量关于注意力、认知控制、执行功能的研究，也被广泛应用于临床神经心理学评估。
          </p>
        </div>

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-12"></div>

        {/* 想了解更多 */}
        <div className="mb-12">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-2xl">📖</span>
            <h3 className="text-lg text-lab-light">想了解更多？</h3>
          </div>

          <ul className="text-sm text-lab-light opacity-80 space-y-2">
            <li>• Stroop, J.R. (1935) 原始论文</li>
            <li>• MacLeod, C.M. (1991) 经典综述</li>
            <li>• 认知心理学教材中的 Stroop 章节</li>
          </ul>
        </div>

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-12"></div>

        {/* 你刚才做的版本 */}
        <div className="mb-12">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-2xl">🔬</span>
            <h3 className="text-lg text-lab-light">你刚才做的版本</h3>
          </div>

          <p className="text-sm text-lab-light opacity-80 leading-relaxed mb-4">
            本实验采用中文单字Stroop范式，使用4种颜色（红蓝绿黄），共24个试次（12一致+12不一致），顺序伪随机呈现。
          </p>

          <p className="text-xs text-lab-gray">
            本实验仅供科普和自我探索，不可作为任何诊断依据。
          </p>
        </div>

        {/* 继续按钮 */}
        <div className="text-center">
          <button
            onClick={onContinue}
            className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
          >
            继续
          </button>
        </div>
      </div>
    </div>
  );
}