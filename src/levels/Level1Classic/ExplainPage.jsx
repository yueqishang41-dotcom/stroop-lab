import React, { useState, useEffect } from 'react';

export default function ExplainPage({ onContinue }) {
  const [showFirst, setShowFirst] = useState(false);
  const [showSecond, setShowSecond] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    // 第一个刺激出现
    const timer1 = setTimeout(() => setShowFirst(true), 500);
    // 第一个刺激说明
    const timer2 = setTimeout(() => setShowSecond(true), 2500);
    // 解释文字
    const timer3 = setTimeout(() => setShowExplanation(true), 5500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className="min-h-screen bg-lab-darker flex items-center justify-center px-4">
      <div className="max-w-xl text-center page-fade">
        <h2 className="text-xl md:text-2xl font-light mb-12">先看这个：</h2>

        {/* 第一个刺激 */}
        <div className="mb-12">
          {showFirst && (
            <div className="fade-in">
              <div className="w-64 h-48 border border-lab-gray opacity-20 mx-auto flex items-center justify-center">
                <span className="text-6xl font-bold text-lab-red">红</span>
              </div>
              {showSecond && (
                <p className="text-sm text-lab-light opacity-80 mt-6 fade-in">
                  这个字的颜色是？<br />
                  很好说：红色
                </p>
              )}
            </div>
          )}
        </div>

        {/* 第二个刺激 */}
        {showSecond && (
          <div className="fade-in mb-12">
            <h3 className="text-lg mb-6">再看这个：</h3>
            <div className="w-64 h-48 border border-lab-gray opacity-20 mx-auto flex items-center justify-center">
              <span className="text-6xl font-bold text-lab-blue">红</span>
            </div>
            <p className="text-sm text-lab-light opacity-80 mt-6">
              这个字的颜色是？<br />
              你是不是犹豫了？
            </p>
          </div>
        )}

        {/* 分隔线 */}
        {showExplanation && (
          <>
            <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mb-8 fade-in"></div>

            <div className="text-sm md:text-base text-lab-light opacity-90 leading-loose space-y-6 fade-in">
              <p className="font-light">
                你刚刚经历的，就是 <span className="text-lab-accent">Stroop 效应</span>。
              </p>
              <p>
                你的大脑会自动阅读文字——这个过程你无法阻止。
              </p>
              <p>
                当文字含义和颜色冲突时，
              </p>
              <p>
                你需要额外的认知资源来抑制"读"的冲动，
              </p>
              <p>
                才能正确说出颜色。
              </p>
              <p className="text-lab-accent font-light">
                这个"额外的时间"，就是你的干扰效应。
              </p>
            </div>

            <div className="w-16 h-px bg-lab-gray opacity-30 mx-auto mt-8 mb-8 fade-in"></div>

            <p className="text-sm text-lab-gray mb-12 fade-in">
              接下来，你要做一次正式的实验。<br />
              我会记录你每一次反应的时间和准确率。
            </p>

            <button
              onClick={onContinue}
              className="px-8 py-3 border border-lab-light text-lab-light hover:bg-lab-light hover:text-lab-black transition-all duration-300 text-base tracking-wider fade-in"
            >
              明白了
            </button>
          </>
        )}
      </div>

      <style>{`
        .fade-in {
          animation: fadeIn 600ms ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}