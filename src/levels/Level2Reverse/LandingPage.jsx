import React from 'react';

export default function LandingPage({ onStart }) {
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
          onClick={onStart}
          className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
        >
          试一下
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