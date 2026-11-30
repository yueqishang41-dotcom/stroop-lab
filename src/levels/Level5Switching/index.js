// 第五层 - 任务切换 Stroop
// 用户在两种任务之间交替切换：任务A(说颜色) / 任务B(读文字)
// 核心测量: 切换代价 = 切换试次RT - 重复试次RT

export { default as Level5CueFrame } from './CueFrame';
export { SwitchingInstructionPage1, SwitchingInstructionPage2 } from './SwitchingInstructionPage';
export { default as SwitchingInstructionPage } from './SwitchingInstructionPage';
export { default as SwitchingExperimentPage } from './SwitchingExperimentPage';
export { default as SwitchingResultPage } from './SwitchingResultPage';
export { useExperiment as useLevel5Experiment } from './useExperiment';
export { generateTrialSequence, generatePracticeSequence, COLORS, WORDS, COLOR_MAP, TASK_TYPES } from './trialGenerator';
export { processResults } from './dataProcessor';
export { getInterpretation } from './interpretation';
