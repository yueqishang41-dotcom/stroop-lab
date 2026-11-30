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

// 任务类型
const TASK_TYPES = {
  COLOR: 'color',  // 任务A: 说颜色
  WORD: 'word'     // 任务B: 读文字
};

/**
 * 生成任务切换序列
 * @returns {Array} 包含32个试次的数组，每个试次包含taskType, word, inkColor, condition, switchType
 */
export function generateTrialSequence() {
  const trials = [];

  // 任务A (说颜色): 16试次 = 8一致 + 8不一致
  const colorTrials = [];

  // 一致试次: 每种颜色2次
  COLORS.forEach(color => {
    for (let i = 0; i < 2; i++) {
      colorTrials.push({
        word: COLOR_MAP[color],
        inkColor: color,
        condition: 'congruent',
        taskType: TASK_TYPES.COLOR
      });
    }
  });

  // 不一致试次: 每种颜色配2种不同墨色
  COLORS.forEach(color => {
    const otherColors = COLORS.filter(c => c !== color);
    // 选择2种不同的墨色
    const selectedInks = shuffle(otherColors).slice(0, 2);
    selectedInks.forEach(ink => {
      colorTrials.push({
        word: COLOR_MAP[color],
        inkColor: ink,
        condition: 'incongruent',
        taskType: TASK_TYPES.COLOR
      });
    });
  });

  // 任务B (读文字): 16试次 = 8一致 + 8不一致
  const wordTrials = [];

  // 一致试次: 每种颜色2次
  COLORS.forEach(color => {
    for (let i = 0; i < 2; i++) {
      wordTrials.push({
        word: COLOR_MAP[color],
        inkColor: color,
        condition: 'congruent',
        taskType: TASK_TYPES.WORD
      });
    }
  });

  // 不一致试次: 每种颜色配2种不同墨色
  COLORS.forEach(color => {
    const otherColors = COLORS.filter(c => c !== color);
    const selectedInks = shuffle(otherColors).slice(0, 2);
    selectedInks.forEach(ink => {
      wordTrials.push({
        word: COLOR_MAP[color],
        inkColor: ink,
        condition: 'incongruent',
        taskType: TASK_TYPES.WORD
      });
    });
  });

  // 洗牌两种任务的试次
  const shuffledColor = shuffle(colorTrials);
  const shuffledWord = shuffle(wordTrials);

  // 生成交替序列，确保约50%切换率
  // 策略: 随机决定起始任务类型，然后交替生成
  const allTrials = [];
  let colorIdx = 0;
  let wordIdx = 0;

  // 随机起始任务类型
  let currentTaskType = Math.random() < 0.5 ? TASK_TYPES.COLOR : TASK_TYPES.WORD;

  // 生成序列，确保约50%切换率
  while (colorIdx < shuffledColor.length || wordIdx < shuffledWord.length) {
    // 随机决定是否切换（约50%概率）
    const shouldSwitch = Math.random() < 0.5;

    if (shouldSwitch) {
      // 切换任务类型
      currentTaskType = currentTaskType === TASK_TYPES.COLOR ? TASK_TYPES.WORD : TASK_TYPES.COLOR;
    }

    // 根据当前任务类型选择试次
    if (currentTaskType === TASK_TYPES.COLOR && colorIdx < shuffledColor.length) {
      allTrials.push(shuffledColor[colorIdx]);
      colorIdx++;
    } else if (currentTaskType === TASK_TYPES.WORD && wordIdx < shuffledWord.length) {
      allTrials.push(shuffledWord[wordIdx]);
      wordIdx++;
    } else {
      // 如果当前任务类型的试次已用完，使用另一种
      if (colorIdx < shuffledColor.length) {
        allTrials.push(shuffledColor[colorIdx]);
        colorIdx++;
      } else if (wordIdx < shuffledWord.length) {
        allTrials.push(shuffledWord[wordIdx]);
        wordIdx++;
      }
    }
  }

  // 为每个试次添加switchType属性
  for (let i = 0; i < allTrials.length; i++) {
    if (i === 0) {
      // 第一个试次标记为repeat（因为没有前一个任务）
      allTrials[i].switchType = 'repeat';
    } else {
      // 比较当前任务类型与前一个任务类型
      allTrials[i].switchType = allTrials[i].taskType === allTrials[i-1].taskType ? 'repeat' : 'switch';
    }
  }

  return allTrials;
}

/**
 * 生成固定的练习序列（6试次）
 * 练习包含任务A和任务B的混合，让用户体验切换
 */
export function generatePracticeSequence() {
  return [
    { word: '红', inkColor: 'red', condition: 'congruent', taskType: TASK_TYPES.COLOR, switchType: 'repeat' },
    { word: '蓝', inkColor: 'green', condition: 'incongruent', taskType: TASK_TYPES.COLOR, switchType: 'repeat' },
    { word: '绿', inkColor: 'green', condition: 'congruent', taskType: TASK_TYPES.WORD, switchType: 'switch' },
    { word: '黄', inkColor: 'blue', condition: 'incongruent', taskType: TASK_TYPES.WORD, switchType: 'repeat' },
    { word: '红', inkColor: 'yellow', condition: 'incongruent', taskType: TASK_TYPES.COLOR, switchType: 'switch' },
    { word: '蓝', inkColor: 'blue', condition: 'congruent', taskType: TASK_TYPES.WORD, switchType: 'switch' }
  ];
}

// 导出常量供其他模块使用
export { COLORS, WORDS, COLOR_MAP, TASK_TYPES };