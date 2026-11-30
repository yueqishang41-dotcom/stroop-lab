// 根据干扰效应大小生成解读文案
export function getTimedInterpretation(stroopEffect, timeoutCount) {
  let effectText = '';

  if (stroopEffect < 80) {
    effectText = `你的限时干扰效应是 ${stroopEffect}ms，非常小。即使在时间压力下，你的认知控制仍然非常高效。`;
  } else if (stroopEffect < 150) {
    effectText = `你的限时干扰效应是 ${stroopEffect}ms，处于中等范围。时间压力略微放大了干扰效应，这是正常的。`;
  } else {
    effectText = `你的限时干扰效应是 ${stroopEffect}ms，比较明显。当时间不够用时，抑制过程还没完成，你就必须做出反应——干扰效应因此被放大了。`;
  }

  const explanation = `为什么时间压力会放大干扰？

当你有充足的时间，你的大脑可以慢慢地抑制"读字"的冲动。但当时间不够用，抑制过程还没完成，你就必须做出反应——干扰效应因此被放大了。

这就是为什么人在着急的时候更容易犯错。不是因为你变笨了，是因为认知控制需要时间。`;

  let timeoutText = '';
  if (timeoutCount > 5) {
    timeoutText = `你有 ${timeoutCount} 次超时，这可能影响了整体表现。在时间压力下，速度和准确率之间的权衡是正常的。`;
  } else if (timeoutCount > 0) {
    timeoutText = `你有 ${timeoutCount} 次超时，这是可以接受的范围。`;
  } else {
    timeoutText = `你没有超时，所有试次都在时间限制内完成。`;
  }

  return { effectText: explanation, timeoutText };
}