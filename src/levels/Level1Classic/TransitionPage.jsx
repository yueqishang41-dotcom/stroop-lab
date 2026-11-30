import React, { useEffect, useState } from 'react';

export default function TransitionPage() {
  const [showText, setShowText] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowText(true), 500);
    setTimeout(() => setShowLoader(true), 1500);
  }, []);

  return (
    <div className="min-h-screen bg-lab-dark flex items-center justify-center px-4 transition-colors duration-1000">
      <div className="text-center">
        {showText && (
          <div className="fade-in">
            <h2 className="text-xl md:text-2xl font-light mb-6">完成了。</h2>
            <p className="text-sm text-lab-light opacity-80 mb-12">
              你一共做了 24 次判断。<br />
              我来看看你的大脑发生了什么。
            </p>
          </div>
        )}

        {showLoader && (
          <div className="fade-in flex flex-col items-center">
            <div className="loader mb-6"></div>
            <p className="text-xs text-lab-gray">数据整理中...</p>
          </div>
        )}
      </div>

      <style>{`
        .fade-in {
          animation: fadeIn 600ms ease-out forwards;
        }
        .loader {
          width: 40px;
          height: 40px;
          border: 3px solid #888;
          border-top: 3px solid #F0F0F0;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}