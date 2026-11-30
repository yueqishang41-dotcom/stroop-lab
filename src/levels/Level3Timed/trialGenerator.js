const COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];
const WORDS = ['红', '蓝', '绿', '黄', '紫', '橙'];
const COLOR_MAP = {
  red: '红',
  blue: '蓝',
  green: '绿',
  yellow: '黄',
  purple: '紫',
  orange: '橙'
};

const COLOR_HEX = {
  red: '#E74C3C',
  blue: '#3498DB',
  green: '#2ECC71',
  yellow: '#F1C40F',
  purple: '#9B59B6',
  orange: '#E67E22'
};

// Fisher-Yates 洗牌算法
function shuffle(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 检查序列是否满足约束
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

// 生成完整实验序列（6色限时Stroop）
export function generateTimedTrialSequence() {
  const trials = [];

  // 一致试次：15次（每种颜色2-3次，总计15）
  const congruentCounts = [3, 3, 3, 2, 2, 2]; // 6种颜色，3种各3次，3种各2次
  COLORS.forEach((color, index) => {
    const count = congruentCounts[index];
    for (let i = 0; i < count; i++) {
      trials.push({
        word: COLOR_MAP[color],
        inkColor: color,
        condition: 'congruent',
        correctAnswer: color
      });
    }
  });

  // 不一致试次：15次（从6×5=30种不一致组合中随机选15种）
  const incongruentCombinations = [];
  COLORS.forEach(wordColor => {
    COLORS.filter(inkColor => inkColor !== wordColor).forEach(inkColor => {
      incongruentCombinations.push({
        word: COLOR_MAP[wordColor],
        inkColor: inkColor,
        condition: 'incongruent',
        correctAnswer: inkColor
      });
    });
  });

  const selectedIncongruent = shuffle(incongruentCombinations).slice(0, 15);
  trials.push(...selectedIncongruent);

  // 洗牌（带约束）
  return shuffleWithConstraints(trials);
}

// 固定的练习序列（4次）
export function generateTimedPracticeSequence() {
  return [
    { word: '红', inkColor: 'red', condition: 'congruent', correctAnswer: 'red' },
    { word: '蓝', inkColor: 'green', condition: 'incongruent', correctAnswer: 'green' },
    { word: '紫', inkColor: 'purple', condition: 'congruent', correctAnswer: 'purple' },
    { word: '橙', inkColor: 'blue', condition: 'incongruent', correctAnswer: 'blue' }
  ];
}

export { COLORS, WORDS, COLOR_MAP, COLOR_HEX };