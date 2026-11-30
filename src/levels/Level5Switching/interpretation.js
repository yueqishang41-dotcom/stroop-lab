/**
 * 根据切换代价和准确率生成解读文案
 */
export function getInterpretation(switchCost, accuracy, meanSwitch, meanRepeat) {
  let switchCostText = '';

  if (switchCost < 50) {
    switchCostText = `你的切换代价是 ${switchCost}ms，非常小。这说明你的认知灵活性很强——你的大脑在任务切换时几乎没有被拖慢，能够快速在不同任务间转换。`;
  } else if (switchCost < 100) {
    switchCostText = `你的切换代价是 ${switchCost}ms，处于较小的范围。你的大脑在任务切换时表现得比较高效。`;
  } else if (switchCost < 200) {
    switchCostText = `你的切换代价是 ${switchCost}ms，处于典型范围。大多数人的切换代价都在这个区间——这说明你的大脑正常地经历了任务切换的认知成本。`;
  } else {
    switchCostText = `你的切换代价是 ${switchCost}ms，比较明显。这意味着你的大脑在切换任务时需要更多时间来重新配置认知资源。`;
  }

  let detailText = '';
  if (meanSwitch && meanRepeat) {
    detailText = `具体来说，你在重复试次（相同任务连续进行）的平均反应时是 ${meanRepeat}ms，而在切换试次（任务类型改变）的平均反应时是 ${meanSwitch}ms。`;
  }

  let accuracyText = '';
  if (accuracy < 60) {
    accuracyText = `你的准确率是 ${accuracy}%，比较低。可能是操作还不熟悉，建议再试一次。`;
  } else if (accuracy < 80) {
    accuracyText = `你的准确率是 ${accuracy}%，还有提升空间。`;
  } else {
    accuracyText = `你的准确率是 ${accuracy}%，这是正常的。`;
  }

  // 认知科学解读
  const scienceText = `任务切换是认知灵活性的核心指标。当我们从一种任务切换到另一种任务时，大脑需要：
1. 抑制之前的任务规则
2. 激活新的任务规则
3. 重新配置认知资源

这个过程需要时间，这就是"切换代价"的来源。切换代价越大，说明任务切换的认知成本越高。`;

  return { switchCostText, detailText, accuracyText, scienceText };
}
