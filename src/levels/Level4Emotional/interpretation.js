// 第四层 - 情绪 Stroop 解读文案

// 根据情绪干扰效应大小生成解读文案
export function getInterpretation(emotionalInterference, accuracy) {
  let effectText = '';

  if (emotionalInterference < 20) {
    effectText = `你的情绪干扰效应是 ${emotionalInterference}ms，非常小。这说明你的注意力非常集中，情绪词几乎没有捕获你的注意。你的认知系统很擅长忽略情绪内容的干扰。`;
  } else if (emotionalInterference < 60) {
    effectText = `你的情绪干扰效应是 ${emotionalInterference}ms，处于较小的范围。情绪词对你有一定的干扰，但你的大脑很快就能把注意力拉回到颜色判断上。`;
  } else if (emotionalInterference < 120) {
    effectText = `你的情绪干扰效应是 ${emotionalInterference}ms，处于典型范围。大多数人都会被情绪词"勾住"一下——这是大脑的正常反应。情绪内容天然具有注意力捕获的特性。`;
  } else {
    effectText = `你的情绪干扰效应是 ${emotionalInterference}ms，比较明显。这意味着情绪词对你的注意力有较强的捕获效应。你的大脑在处理情绪内容时，会自动分配更多资源，导致颜色命名变慢。`;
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

// 获取科学解释
export function getScienceExplanation() {
  return {
    title: '为什么情绪词会干扰我们？',
    content: `情绪 Stroop 效应揭示了一个重要现象：情绪内容具有自动捕获注意的能力。

当你的眼睛看到"痛苦"或"绝望"这样的词时，你的大脑会自动分配更多资源去处理它们——即使你的任务是忽略文字内容，只说出颜色。

这种效应与经典 Stroop 效应不同：
- 经典 Stroop：文字意义与颜色产生冲突
- 情绪 Stroop：情绪内容自动捕获注意

研究发现：
- 抑郁症患者对负面情绪词的干扰效应更大
- 焦虑个体对威胁性词语反应更慢
- 情绪词干扰效应可以作为情绪状态的间接指标

这告诉我们：我们的认知系统并不是"冷冰冰"的信息处理器，它会被情绪内容所影响。`
  };
}
