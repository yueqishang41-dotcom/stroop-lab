const COLORS = ['red', 'blue', 'green', 'yellow'];
const WORDS = ['红', '蓝', '绿', '黄'];
const COLOR_MAP = { red: '红', blue: '蓝', green: '绿', yellow: '黄' };

// Fisher-Yates 洗牌算法
function shuffle(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 检查序列是否满足约束：同类型不连续超过3次
function isValid(trials, maxConsecutive = 3) {
  let count = 1;
  for (let i = 1; i < trials.length; i++) {
    if (trials[i].condition === trials[i-1].condition) {
      count++;
      if (count > maxConsecutive) return false;
    } else {
      count = 1;
    }
  }
  return true;
}

// 洗牌并检查约束
function shuffleWithConstraints(arr, maxConsecutive = 3) {
  let shuffled;
  let attempts = 0;

  do {
    shuffled = shuffle(arr);
    attempts++;
  } while (!isValid(shuffled, maxConsecutive) && attempts < 100);

  return shuffled;
}

// 生成完整实验序列（反向Stroop）
export function generateReverseTrialSequence() {
  const trials = [];

  // 一致试次：每种颜色3次 = 12
  COLORS.forEach(color => {
    for (let i = 0; i < 3; i++) {
      trials.push({
        word: COLOR_MAP[color],
        inkColor: color,
        condition: 'congruent',
        correctAnswer: color // 反向Stroop：正确答案 = 文字对应的颜色
      });
    }
  });

  // 不一致试次：每种文字配3种不同墨色 = 12
  COLORS.forEach(color => {
    COLORS.filter(c => c !== color).forEach(ink => {
      trials.push({
        word: COLOR_MAP[color],
        inkColor: ink,
        condition: 'incongruent',
        correctAnswer: color // 正确答案 = 文字对应的颜色（不是墨色）
      });
    });
  });

  // 洗牌（带约束）
  return shuffleWithConstraints(trials);
}

// 固定的练习序列
export function generateReversePracticeSequence() {
  return [
    { word: '红', inkColor: 'red', condition: 'congruent', correctAnswer: 'red' },
    { word: '蓝', inkColor: 'green', condition: 'incongruent', correctAnswer: 'blue' },
    { word: '黄', inkColor: 'yellow', condition: 'congruent', correctAnswer: 'yellow' },
    { word: '绿', inkColor: 'blue', condition: 'incongruent', correctAnswer: 'green' }
  ];
}