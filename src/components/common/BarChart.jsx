import React from 'react';

export default function BarChart({ congruent, incongruent }) {
  const maxRT = Math.max(congruent, incongruent, 800);
  const widthPercent = (rt) => (rt / maxRT) * 100;

  return (
    <div className="w-full mb-12">
      {/* 一致条件 */}
      <div className="mb-6">
        <p className="text-xs text-lab-gray mb-2">一致条件（文字=颜色）</p>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-10 bg-lab-dark relative overflow-hidden">
            <div
              className="h-full bg-lab-green bar-grow"
              style={{ width: `${widthPercent(congruent)}%` }}
            />
          </div>
          <span className="text-sm text-lab-light min-w-[60px] text-right">{congruent} ms</span>
        </div>
      </div>

      {/* 不一致条件 */}
      <div className="mb-6">
        <p className="text-xs text-lab-gray mb-2">不一致条件（文字≠颜色）</p>
        <div className="flex items-center gap-4">
          <div className="flex-1 h-10 bg-lab-dark relative overflow-hidden">
            <div
              className="h-full bg-lab-red bar-grow"
              style={{ width: `${widthPercent(incongruent)}%` }}
            />
          </div>
          <span className="text-sm text-lab-light min-w-[60px] text-right">{incongruent} ms</span>
        </div>
      </div>

      {/* 差值标注 */}
      <div className="text-center">
        <span className="text-lab-accent text-sm">差值 {incongruent - congruent} ms</span>
      </div>
    </div>
  );
}