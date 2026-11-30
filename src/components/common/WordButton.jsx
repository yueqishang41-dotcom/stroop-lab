import React from 'react';

const WORD_MAP = {
  '红': 'red',
  '蓝': 'blue',
  '绿': 'green',
  '黄': 'yellow'
};

export default function WordButton({ word, onClick }) {
  return (
    <button
      onClick={() => onClick(WORD_MAP[word])}
      className="w-14 h-11 rounded border border-lab-gray border-opacity-50 text-lab-light font-medium hover:border-opacity-80 active:scale-90 transition-all duration-80"
      style={{
        backgroundColor: '#1A1A1A',
        fontSize: '16px'
      }}
      aria-label={`选择 ${word}`}
    >
      {word}
    </button>
  );
}