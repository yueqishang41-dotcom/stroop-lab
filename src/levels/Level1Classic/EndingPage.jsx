import React, { useState } from 'react';
import { exportImage } from '../../utils/exportImage';

export default function EndingPage({ results, onRestart, onBack }) {
  const [copied, setCopied] = useState(false);

  const handleExport = () => {
    // 创建一个简化的结果卡片用于导出
    const container = document.createElement('div');
    container.id = 'export-card';
    container.style.cssText = `
      position: fixed;
      left: -9999px;
      top: 0;
      width: 400px;
      padding: 40px;
      background: #0A0A0A;
      font-family: 'Noto Sans SC', sans-serif;
    `;

    container.innerHTML = `
      <div style="text-align: center; color: #F0F0F0;">
        <h2 style="font-size: 18px; margin-bottom: 24px; font-weight: 300;">我的 Stroop 效应</h2>
        <div style="font-size: 64px; font-weight: 700; margin-bottom: 16px; font-family: 'Space Grotesk', sans-serif;">
          ${results.stroopEffect}<span style="font-size: 24px; margin-left: 8px;">ms</span>
        </div>
        <div style="margin: 32px 0;">
          <div style="margin-bottom: 16px;">
            <div style="font-size: 12px; color: #888; margin-bottom: 8px;">一致条件</div>
            <div style="height: 32px; background: #1A1A1A; border-radius: 4px; overflow: hidden;">
              <div style="height: 100%; width: ${(results.meanCongruent / 800) * 100}%; background: #2ECC71;"></div>
            </div>
            <div style="font-size: 12px; color: #F0F0F0; margin-top: 4px;">${results.meanCongruent}ms</div>
          </div>
          <div>
            <div style="font-size: 12px; color: #888; margin-bottom: 8px;">不一致条件</div>
            <div style="height: 32px; background: #1A1A1A; border-radius: 4px; overflow: hidden;">
              <div style="height: 100%; width: ${(results.meanIncongruent / 800) * 100}%; background: #E74C3C;"></div>
            </div>
            <div style="font-size: 12px; color: #F0F0F0; margin-top: 4px;">${results.meanIncongruent}ms</div>
          </div>
        </div>
        <div style="font-size: 14px; color: #F0F0F0; margin-bottom: 32px;">
          准确率：${results.accuracy}%
        </div>
        <div style="border-top: 1px solid #333; padding-top: 16px;">
          <div style="font-size: 12px; color: #888;">Stroop 实验室</div>
          <div style="font-size: 10px; color: #666; margin-top: 4px;">stroop-lab.netlify.app</div>
        </div>
      </div>
    `;

    document.body.appendChild(container);

    setTimeout(() => {
      exportImage('export-card');
      setTimeout(() => {
        document.body.removeChild(container);
      }, 100);
    }, 100);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        {/* 保存结果按钮 */}
        <button
          onClick={handleExport}
          className="w-full px-8 py-4 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider mb-6"
        >
          保存结果为图片 🖼
        </button>

        {/* 再做一次 */}
        <button
          onClick={onRestart}
          className="w-full px-8 py-4 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider mb-4"
        >
          再做一次
        </button>

        {/* 回到首页 */}
        {onBack && (
          <button
            onClick={onBack}
            className="w-full px-8 py-4 border border-lab-gray text-lab-gray hover:border-lab-light hover:text-lab-light transition-all duration-300 text-base tracking-wider mb-12"
          >
            回到首页
          </button>
        )}

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8"></div>

        {/* 分享提示 */}
        <p className="text-sm text-lab-light opacity-80 mb-6">
          如果你觉得这个体验有意思，可以分享给朋友，看看他们的干扰效应和你一不一样。
        </p>

        {/* 复制链接 */}
        <button
          onClick={handleCopy}
          className="px-6 py-2 text-sm text-lab-accent hover:text-lab-light transition-colors"
        >
          {copied ? '已复制 ✓' : '复制链接 🔗'}
        </button>

        {/* 分隔线 */}
        <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mt-12 mb-8"></div>

        {/* 底部标识 */}
        <div className="text-xs text-lab-gray">
          <p className="mb-1">Stroop 实验室</p>
          <p className="opacity-60">stroop-lab.netlify.app</p>
        </div>
      </div>
    </div>
  );
}