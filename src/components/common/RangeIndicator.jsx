import React from 'react';

export default function RangeIndicator({ value }) {
  const minRange = 50;
  const maxRange = 250;

  // 计算位置百分比
  const position = ((value - minRange) / (maxRange - minRange)) * 100;
  const clampedPosition = Math.max(0, Math.min(100, position));

  return (
    <div className="w-full mb-12">
      <h3 className="text-sm text-lab-light mb-4">大多数人的 Stroop 干扰效应在 80ms - 200ms 之间</h3>

      <div className="relative h-16">
        {/* 标尺背景 */}
        <div className="absolute top-6 left-0 right-0 h-2 bg-gradient-to-r from-lab-green via-lab-yellow to-lab-red rounded"></div>

        {/* 参考点 */}
        <div className="absolute top-12 left-0 text-xs text-lab-gray">80ms</div>
        <div className="absolute top-12 left-1/3 text-xs text-lab-gray">120ms</div>
        <div className="absolute top-12 left-2/3 text-xs text-lab-gray">160ms</div>
        <div className="absolute top-12 right-0 text-xs text-lab-gray">200ms</div>

        {/* 用户位置标记 */}
        <div
          className="absolute top-4 flex flex-col items-center"
          style={{ left: `${clampedPosition}%`, transform: 'translateX(-50%)' }}
        >
          <div className="w-0 h-0 border-l-4 border-r-4 border-t-6 border-l-transparent border-r-transparent border-t-lab-accent"></div>
          <div className="text-xs text-lab-accent mt-1">{value}ms</div>
        </div>

        {/* 标签 */}
        <div className="absolute -top-2 left-0 text-xs text-lab-green">较小</div>
        <div className="absolute -top-2 right-0 text-xs text-lab-red">较大</div>
      </div>
    </div>
  );
}