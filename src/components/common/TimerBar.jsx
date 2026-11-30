import React, { useEffect, useState } from 'react';

export default function TimerBar({ duration = 1500, onTimeout, resetKey }) {
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = React.useRef(null);

  useEffect(() => {
    if (resetKey) {
      // 重置计时器
      setIsRunning(true);
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        onTimeout();
        setIsRunning(false);
      }, duration);
    }
  }, [resetKey, duration, onTimeout]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!isRunning) return null;

  return (
    <div className="w-full max-w-xs mx-auto mb-8">
      <div className="h-1 bg-lab-dark overflow-hidden">
        <div
          className="h-full timer-bar"
          key={resetKey}
        />
      </div>
    </div>
  );
}