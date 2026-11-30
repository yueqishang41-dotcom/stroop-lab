// 计算均值
function mean(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

// 处理限时Stroop结果
export function processTimedResults(trials) {
  // 只分析正确试次
  const correct = trials.filter(t => t.isCorrect && t.response !== null);

  // 去极端值（RT < 200ms 或 > 3000ms）
  const valid = correct.filter(t => t.rt >= 200 && t.rt <= 3000);

  const congruent = valid.filter(t => t.condition === 'congruent');
  const incongruent = valid.filter(t => t.condition === 'incongruent');

  const meanCong = mean(congruent.map(t => t.rt));
  const meanIncong = mean(incongruent.map(t => t.rt));
  const effect = meanIncong - meanCong;

  const accuracy = (correct.length / trials.length) * 100;

  // 统计超时次数
  const timeoutCount = trials.filter(t => t.response === null).length;
  const errorCount = trials.filter(t => !t.isCorrect && t.response !== null).length;

  // 判断效应水平
  let level;
  if (effect < 50) level = 'very_small';
  else if (effect < 120) level = 'small';
  else if (effect < 200) level = 'typical';
  else level = 'large';

  return {
    meanCongruent: Math.round(meanCong),
    meanIncongruent: Math.round(meanIncong),
    stroopEffect: Math.round(effect),
    accuracy: Math.round(accuracy),
    level,
    totalTrials: trials.length,
    correctTrials: correct.length,
    validTrials: valid.length,
    timeoutCount,
    errorCount,
    allTrials: trials
  };
}