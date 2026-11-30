// 第三层 - 限时 Stroop
// 限时1.5秒 + 6种颜色

export { default as Level3Instruction } from './TimedInstructionPage';
export { default as Level3Experiment } from './TimedExperimentPage';
export { default as Level3Result } from './TimedResultPage';
export { useTimedExperiment as useLevel3Experiment } from './useExperiment';
export { generateTimedTrialSequence, generateTimedPracticeSequence } from './trialGenerator';
export { processTimedResults } from './dataProcessor';
export { getTimedInterpretation } from './interpretation';