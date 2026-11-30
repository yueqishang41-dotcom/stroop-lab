import React, { useEffect, useState } from 'react';

const COLOR_HEX = {
  red: '#E74C3C',
  blue: '#3498DB',
  green: '#2ECC71',
  yellow: '#F1C40F'
};

export default function ScatterPlot({ trials }) {
  const [visibleDots, setVisibleDots] = useState(0);

  useEffect(() => {
    // 散点依次出现动画
    const timer = setInterval(() => {
      setVisibleDots(prev => {
        if (prev >= trials.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 80);

    return () => clearInterval(timer);
  }, [trials.length]);

  const svgWidth = 320;
  const svgHeight = 200;
  const margin = { top: 20, right: 20, bottom: 30, left: 50 };

  const xScale = (trial) => margin.left + (trial / 24) * (svgWidth - margin.left - margin.right);
  const yScale = (rt) => {
    const minRT = 300;
    const maxRT = 1000;
    return svgHeight - margin.bottom - ((rt - minRT) / (maxRT - minRT)) * (svgHeight - margin.top - margin.bottom);
  };

  return (
    <div className="w-full mb-12">
      <h3 className="text-sm text-lab-light mb-4">你的每一次反应</h3>

      <svg width="100%" height="200" viewBox={`0 0 ${svgWidth} ${svgHeight}`}>
        {/* Y轴 */}
        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={svgHeight - margin.bottom} stroke="#888" strokeWidth="1" />

        {/* Y轴标签 */}
        <text x="15" y={margin.top + 10} fill="#888" fontSize="10">1000</text>
        <text x="25" y={svgHeight - margin.bottom} fill="#888" fontSize="10">300</text>

        {/* X轴 */}
        <line x1={margin.left} y1={svgHeight - margin.bottom} x2={svgWidth - margin.right} y2={svgHeight - margin.bottom} stroke="#888" strokeWidth="1" />

        {/* X轴标签 */}
        <text x={xScale(1)} y={svgHeight - 10} fill="#888" fontSize="10">1</text>
        <text x={xScale(12)} y={svgHeight - 10} fill="#888" fontSize="10">12</text>
        <text x={xScale(24)} y={svgHeight - 10} fill="#888" fontSize="10">24</text>

        {/* 数据点 */}
        {trials.slice(0, visibleDots).map((t, i) => {
          const x = xScale(t.trialNumber);
          const y = yScale(Math.min(Math.max(t.rt, 300), 1000));
          const color = t.condition === 'congruent' ? COLOR_HEX.green : COLOR_HEX.red;

          if (t.condition === 'congruent') {
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={4}
                fill={t.isCorrect ? color : '#888'}
                opacity={t.isCorrect ? 1 : 0.4}
                className="dot-appear"
              />
            );
          } else {
            return (
              <text
                key={i}
                x={x}
                y={y}
                fill={t.isCorrect ? color : '#888'}
                fontSize="10"
                textAnchor="middle"
                dominantBaseline="middle"
                opacity={t.isCorrect ? 1 : 0.4}
                className="dot-appear"
              >
                ×
              </text>
            );
          }
        })}
      </svg>

      {/* 图例 */}
      <div className="flex gap-6 justify-center text-xs text-lab-gray mt-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-lab-green"></span>
          <span>一致</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lab-red text-sm">×</span>
          <span>不一致</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border border-lab-gray"></span>
          <span>错误</span>
        </div>
      </div>
    </div>
  );
}