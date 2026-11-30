// 计算均值
function mean(arr) {
  if (arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

/**
 * 处理任务切换实验结果
 * 核心测量: 切换代价 = 切换试次RT - 重复试次RT
 */
export function processResults(trials) {
  // 只分析正确试次
  const correct = trials.filter(t => t.isCorrect);

  // 去极端值（RT < 200ms 或 > 3000ms）
  const valid = correct.filter(t => t.rt >= 200 && t.rt <= 3000);

  // 按switchType分组
  const switchTrials = valid.filter(t => t.switchType === 'switch');
  const repeatTrials = valid.filter(t => t.switchType === 'repeat');

  // 计算平均RT
  const meanSwitch = mean(switchTrials.map(t => t.rt));
  const meanRepeat = mean(repeatTrials.map(t => t.rt));

  // 核心指标: 切换代价
  const switchCost = meanSwitch - meanRepeat;

  // 按任务类型分组分析
  const colorTrials = valid.filter(t => t.taskType === 'color');
  const wordTrials = valid.filter(t => t.taskType === 'word');

  const meanColor = mean(colorTrials.map(t => t.rt));
  const meanWord = mean(wordTrials.map(t => t.rt));

  // 按一致性分组分析
  const congruentTrials = valid.filter(t => t.condition === 'congruent');
  const incongruentTrials = valid.filter(t => t.condition === 'incongruent');

  const meanCongruent = mean(congruentTrials.map(t => t.rt));
  const meanIncongruent = mean(incongruentTrials.map(t => t.rt));
  const stroopEffect = meanIncongruent - meanCongruent;

  // 计算准确率
  const accuracy = (correct.length / trials.length) * 100;

  // 统计切换和重复试次的数量
  const switchCount = trials.filter(t => t.switchType === 'switch').length;
  const repeatCount = trials.filter(t => t.switchType === 'repeat').length;

  // 判断切换代价水平
  let level;
  if (switchCost < 50) level = 'very_small';
  else if (switchCost < 100) level = 'small';
  else if (switchCost < 200) level = 'typical';
  else level = 'large';

  return {
    // 核心指标
    switchCost: Math.round(switchCost),
    meanSwitch: Math.round(meanSwitch),
    meanRepeat: Math.round(meanRepeat),

    // 任务类型分析
    meanColor: Math.round(meanColor),
    meanWord: Math.round(meanWord),

    // Stroop效应
    meanCongruent: Math.round(meanCongruent),
    meanIncongruent: Math.round(meanIncongruent),
    stroopEffect: Math.round(stroopEffect),

    // 整体统计
    accuracy: Math.round(accuracy),
    level,

    // 试次统计
    totalTrials: trials.length,
    correctTrials: correct.length,
    validTrials: valid.length,
    switchCount,
    repeatCount,

    // 详细数据
    switchTrialCount: switchTrials.length,
    repeatTrialCount: repeatTrials.length,
    allTrials: trials
  };
}