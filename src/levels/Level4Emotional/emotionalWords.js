// 第四层 - 情绪 Stroop 词库
// 各种词语(中性词、正面情绪词、负面情绪词)

// 中性词 - 无情绪色彩的日常物品
export const NEUTRAL_WORDS = [
  { text: '桌子', category: 'neutral' },
  { text: '窗户', category: 'neutral' },
  { text: '铅笔', category: 'neutral' },
  { text: '杯子', category: 'neutral' },
  { text: '椅子', category: 'neutral' },
  { text: '书本', category: 'neutral' },
  { text: '钥匙', category: 'neutral' },
  { text: '雨伞', category: 'neutral' }
];

// 正面情绪词 - 积极情绪相关
export const POSITIVE_WORDS = [
  { text: '快乐', category: 'positive' },
  { text: '幸福', category: 'positive' },
  { text: '温暖', category: 'positive' },
  { text: '美好', category: 'positive' },
  { text: '自由', category: 'positive' },
  { text: '希望', category: 'positive' },
  { text: '拥抱', category: 'positive' },
  { text: '微笑', category: 'positive' }
];

// 负面情绪词 - 消极情绪相关
export const NEGATIVE_WORDS = [
  { text: '痛苦', category: 'negative' },
  { text: '孤独', category: 'negative' },
  { text: '愤怒', category: 'negative' },
  { text: '恐惧', category: 'negative' },
  { text: '失败', category: 'negative' },
  { text: '悲伤', category: 'negative' },
  { text: '绝望', category: 'negative' },
  { text: '伤害', category: 'negative' }
];

// 所有词合并
export const ALL_WORDS = [
  ...NEUTRAL_WORDS,
  ...POSITIVE_WORDS,
  ...NEGATIVE_WORDS
];

// 墨水颜色
export const COLORS = ['red', 'blue', 'green', 'yellow'];

// 颜色显示名称
export const COLOR_NAMES = {
  red: '红',
  blue: '蓝',
  green: '绿',
  yellow: '黄'
};

// 类别显示名称
export const CATEGORY_NAMES = {
  neutral: '中性词',
  positive: '正面情绪词',
  negative: '负面情绪词'
};
