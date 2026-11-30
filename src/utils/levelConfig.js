export const LEVEL_CONFIG = {
  1: {
    name: '色与词',
    subtitle: '经典 Stroop',
    description: '看到有颜色的汉字，说出它的颜色',
    nextHint: '你刚才体验的是最经典的 Stroop 效应。\n但认知干扰的方式远不止这一种。\n\n如果反过来——让你读文字、忽略颜色呢？\n你猜会更难，还是更容易？'
  },
  2: {
    name: '反过来',
    subtitle: '反向 Stroop',
    description: '读出文字内容，忽略颜色',
    nextHint: '你的大脑有一些过程是自动的，无法被关掉。\n但如果给你的时间不够用呢？\n当压力增大，干扰效应会发生什么？'
  },
  3: {
    name: '快一点',
    subtitle: '限时 Stroop',
    description: '限时1.5秒 + 6种颜色',
    nextHint: '前三层的干扰，都来自颜色和文字的冲突。\n但你的大脑能被干扰的方式远不止这些。\n有些词——即使和颜色毫无关系——也能拖慢你。'
  },
  4: {
    name: '不只是颜色',
    subtitle: '情绪 Stroop',
    description: '中性词 vs 情绪词',
    nextHint: '你的大脑有自动阅读、自动注意威胁的本能。\n但还有一件事你的大脑很不擅长——\n同时记住两套规则，并在它们之间切换。'
  },
  5: {
    name: '两件事',
    subtitle: '任务切换',
    description: '在两种规则间切换',
    nextHint: null // 最后一层,没有下一层引导
  }
};

export function getLevelName(level) {
  return LEVEL_CONFIG[level]?.name || '';
}

export function getLevelSubtitle(level) {
  return LEVEL_CONFIG[level]?.subtitle || '';
}

export function getLevelDescription(level) {
  return LEVEL_CONFIG[level]?.description || '';
}

export function getNextLevelHint(level) {
  return LEVEL_CONFIG[level]?.nextHint || null;
}