// 根据干扰效应大小生成解读文案
export function getInterpretation(stroopEffect, accuracy) {
  let effectText = '';

  if (stroopEffect < 50) {
    effectText = `你的干扰效应是 ${stroopEffect}ms，非常小。你的认知抑制能力很强——你的大脑在"读字"和"看色"的冲突中，几乎没有被拖慢。`;
  } else if (stroopEffect < 120) {
    effectText = `你的干扰效应是 ${stroopEffect}ms，处于较小的范围。你的大脑在处理冲突信息时表现得比较高效。`;
  } else if (stroopEffect < 200) {
    effectText = `你的干扰效应是 ${stroopEffect}ms，处于典型范围。大多数人的干扰效应都在这个区间——这说明你的大脑正常地经历了"读字"和"看色"之间的冲突。`;
  } else {
    effectText = `你的干扰效应是 ${stroopEffect}ms，比较明显。这意味着你的大脑在面对冲突信息时，需要更多时间来抑制自动反应。这不是"好"或"坏"——它只是你的认知系统的一个特征。`;
  }

  let accuracyText = '';
  if (accuracy < 60) {
    accuracyText = `你的准确率是 ${accuracy}%，比较低。可能是操作还不熟悉，建议再试一次。`;
  } else if (accuracy < 80) {
    accuracyText = `你的准确率是 ${accuracy}%，还有提升空间。`;
  } else {
    accuracyText = `你的准确率是 ${accuracy}%，这是正常的。`;
  }

  return { effectText, accuracyText };
}