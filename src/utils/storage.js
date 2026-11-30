const STORAGE_KEY = 'stroop_progress';

// 初始化进度数据
const defaultProgress = {
  level1: { completed: false },
  level2: { completed: false },
  level3: { completed: false },
  level4: { completed: false },
  level5: { completed: false }
};

// 读取进度
export function getProgress() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return defaultProgress;
    return JSON.parse(data);
  } catch (error) {
    console.error('读取进度失败:', error);
    return defaultProgress;
  }
}

// 保存层级结果
export function saveLevelResult(levelNumber, results) {
  const progress = getProgress();
  const key = `level${levelNumber}`;

  progress[key] = {
    completed: true,
    date: new Date().toISOString().split('T')[0],
    stroopEffect: results.stroopEffect || (results.neutralRT && results.negativeRT ? results.negativeRT - results.neutralRT : null),
    meanCongruent: results.meanCongruent || null,
    meanIncongruent: results.meanIncongruent || null,
    accuracy: results.accuracy,
    // 额外数据
    timeoutCount: results.timeoutCount || null,
    neutralRT: results.neutralRT || null,
    positiveRT: results.positiveRT || null,
    negativeRT: results.negativeRT || null,
    switchCost: results.switchCost || null,
    repeatRT: results.repeatRT || null,
    switchRT: results.switchRT || null
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch (error) {
    console.error('保存进度失败:', error);
    return false;
  }
}

// 检查层级是否已完成
export function isLevelCompleted(levelNumber) {
  const progress = getProgress();
  return progress[`level${levelNumber}`]?.completed || false;
}

// 获取层级结果
export function getLevelResult(levelNumber) {
  const progress = getProgress();
  return progress[`level${levelNumber}`] || { completed: false };
}

// 清除所有进度
export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('清除进度失败:', error);
    return false;
  }
}