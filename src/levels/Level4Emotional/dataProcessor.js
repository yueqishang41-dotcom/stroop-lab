// 第四层 - 情绪 Stroop 数据处理
// 按wordCategory分组计算均值

// 计算均值
function mean(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

// 处理实验结果
export function processResults(trials) {
  // 只分析正确试次
  const correct = trials.filter(t => t.isCorrect);

  // 去极端值（RT < 200ms 或 > 3000ms）
  const valid = correct.filter(t => t.rt >= 200 && t.rt <= 3000);

  // 按情绪类别分组
  const neutral = valid.filter(t => t.wordCategory === 'neutral');
  const positive = valid.filter(t => t.wordCategory === 'positive');
  const negative = valid.filter(t => t.wordCategory === 'negative');

  // 计算各组均值
  const meanNeutral = mean(neutral.map(t => t.rt));
  const meanPositive = mean(positive.map(t => t.rt));
  const meanNegative = mean(negative.map(t => t.rt));

  // 核心效应：负面词比中性词慢了多少
  const emotionalInterference = meanNegative - meanNeutral;

  // 计算准确率
  const accuracy = (correct.length / trials.length) * 100;

  // 判断情绪干扰效应水平
  let level;
  if (emotionalInterference < 20) level = 'very_small';
  else if (emotionalInterference < 60) level = 'small';
  else if (emotionalInterference < 120) level = 'typical';
  else level = 'large';

  return {
    meanNeutral: Math.round(meanNeutral),
    meanPositive: Math.round(meanPositive),
    meanNegative: Math.round(meanNegative),
    emotionalInterference: Math.round(emotionalInterference),
    accuracy: Math.round(accuracy),
    level,
    totalTrials: trials.length,
    correctTrials: correct.length,
    validTrials: valid.length,
    neutralCount: neutral.length,
    positiveCount: positive.length,
    negativeCount: negative.length,
    allTrials: trials
  };
}
