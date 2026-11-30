import React from 'react';

/**
 * CueFrame - 视觉提示框组件
 * 用于指示当前任务类型
 * - 圆形虚线边框 → 任务A(说颜色)
 * - 方形虚线边框 → 任务B(读文字)
 */
export default function CueFrame({ cueType, children }) {
  // 根据cueType决定边框样式
  const frameStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '280px',
    height: '280px',
    position: 'relative'
  };

  // SVG边框样式
  const borderStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none'
  };

  // 虚线样式参数
  const dashArray = '12 8';
  const strokeColor = cueType === 'circle' ? '#E74C3C' : '#3498DB'; // 圆形红色，方形蓝色
  const strokeWidth = 3;

  return (
    <div style={frameStyle}>
      {/* SVG边框 */}
      <svg style={borderStyle} viewBox="0 0 280 280">
        {cueType === 'circle' ? (
          // 圆形虚线边框 - 任务A(说颜色)
          <circle
            cx="140"
            cy="140"
            r="130"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={dashArray}
            opacity="0.8"
          />
        ) : (
          // 方形虚线边框 - 任务B(读文字)
          <rect
            x="15"
            y="15"
            width="250"
            height="250"
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={dashArray}
            opacity="0.8"
            rx="8"
          />
        )}
      </svg>
      {/* 内容 */}
      {children}
    </div>
  );
}