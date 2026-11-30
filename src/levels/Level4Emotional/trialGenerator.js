// 第四层 - 情绪 Stroop 试次生成器
// 每个词出现一次,随机分配墨色

import { ALL_WORDS, COLORS } from './emotionalWords';

// Fisher-Yates 洗牌算法
function shuffle(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 检查序列是否满足约束：同类词不连续超过2次
function isValidSequence(trials, maxConsecutive = 2) {
  let count = 1;
  for (let i = 1; i < trials.length; i++) {
    if (trials[i].wordCategory === trials[i-1].wordCategory) {
      count++;
      if (count > maxConsecutive) return false;
    } else {
      count = 1;
    }
  }
  return true;
}

// 洗牌并检查约束
function shuffleWithConstraints(arr, maxConsecutive = 2) {
  let shuffled;
  let attempts = 0;

  do {
    shuffled = shuffle(arr);
    attempts++;
  } while (!isValidSequence(shuffled, maxConsecutive) && attempts < 100);

  return shuffled;
}

// 生成完整实验序列
export function generateTrialSequence() {
  const trials = [];

  // 每个词出现一次,随机分配墨色
  ALL_WORDS.forEach(wordData => {
    // 随机选择一个颜色
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];

    trials.push({
      word: wordData.text,
      wordCategory: wordData.category,
      inkColor: randomColor
    });
  });

  // 洗牌（带约束：同类词不连续超过2次）
  return shuffleWithConstraints(trials);
}

// 固定的练习序列
export function generatePracticeSequence() {
  return [
    { word: '杯子', wordCategory: 'neutral', inkColor: 'red' },
    { word: '快乐', wordCategory: 'positive', inkColor: 'blue' },
    { word: '悲伤', wordCategory: 'negative', inkColor: 'green' },
    { word: '书本', wordCategory: 'neutral', inkColor: 'yellow' }
  ];
}
