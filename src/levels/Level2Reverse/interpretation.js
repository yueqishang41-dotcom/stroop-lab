// 根据干扰效应大小生成解读文案
export function getReverseInterpretation(stroopEffect) {
  let effectText = '';

  if (stroopEffect < 30) {
    effectText = `你的反向干扰效应是 ${stroopEffect}ms，非常小。当任务要求你"读字"时，你的大脑几乎不受颜色干扰——这正好印证了阅读的自动化特性。`;
  } else if (stroopEffect < 80) {
    effectText = `你的反向干扰效应是 ${stroopEffect}ms，比较小。当任务和你的自动反应（读字）一致时，颜色干扰很难影响你。`;
  } else {
    effectText = `你的反向干扰效应是 ${stroopEffect}ms。即使是"读字"这个自然任务，颜色信息仍然会产生一定干扰——这说明视觉信息的处理是多通道并行的。`;
  }

  const fullExplanation = `因为阅读是高度自动化的过程。当你被要求"读字"时，你本来就会自动读——颜色的干扰很难阻止这个自动过程。

但反过来，当你被要求"说颜色"时，"读字"这个自动过程会跳出来捣乱。

这就是 Stroop 效应揭示的核心事实：你无法关掉自动阅读。`;

  return { effectText: fullExplanation };
}