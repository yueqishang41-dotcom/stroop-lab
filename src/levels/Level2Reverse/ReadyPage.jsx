import React from 'react';

export default function ReadyPage({ onStart }) {
  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        <h2 className="text-xl md:text-2xl font-light mb-12">练习结束。</h2>

        <p className="text-sm md:text-base text-lab-light opacity-90 leading-loose mb-12">
          正式实验一共 24 个试次。<br />
          不会再有对错提示。<br />
          准备好了就开始。
        </p>

        <button
          onClick={onStart}
          className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider"
        >
          正式开始
        </button>
      </div>
    </div>
  );
}