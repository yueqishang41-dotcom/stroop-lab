import { useState, useCallback, useRef, useEffect } from 'react';
import { generateTrialSequence, generatePracticeSequence, COLOR_MAP } from './trialGenerator';
import { processResults } from './dataProcessor';

export function useExperiment() {
  const [phase, setPhase] = useState('landing');
  // landing -> explain -> instruction1 -> instruction2 -> practice -> ready -> fixation -> stimulus -> transition -> result -> deep -> end

  const [currentTrial, setCurrentTrial] = useState(0);
  const [trials, setTrials] = useState([]);
  const [results, setResults] = useState(null);
  const [cueType, setCueType] = useState(null); // 'circle' or 'square'

  const sequence = useRef([]);
  const stimulusOnset = useRef(0);

  // 禁止滚动
  useEffect(() => {
    if (phase === 'fixation' || phase === 'stimulus') {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [phase]);

  const goToExplain = useCallback(() => {
    setPhase('explain');
  }, []);

  const goToInstruction1 = useCallback(() => {
    setPhase('instruction1');
  }, []);

  const goToInstruction2 = useCallback(() => {
    setPhase('instruction2');
  }, []);

  const startPractice = useCallback(() => {
    sequence.current = generatePracticeSequence();
    setPhase('fixation');
    setCurrentTrial(0);
    setTrials([]);
  }, []);

  const startExperiment = useCallback(() => {
    sequence.current = generateTrialSequence();
    setPhase('fixation');
    setCurrentTrial(0);
    setTrials([]);
  }, []);

  // 显示刺激（先显示cue，再显示stimulus）
  const showStimulus = useCallback(() => {
    // 先显示cue
    const current = sequence.current[currentTrial];
    setCueType(current.taskType === 'color' ? 'circle' : 'square');

    // Cue显示一段时间后显示stimulus
    setPhase('cue');

    setTimeout(() => {
      setPhase('stimulus');
      stimulusOnset.current = performance.now();
    }, 500); // Cue显示500ms
  }, [currentTrial]);

  // 记录响应
  const recordResponse = useCallback((selectedAnswer, isPractice = false) => {
    const rt = performance.now() - stimulusOnset.current;
    const current = sequence.current[currentTrial];

    console.log('=== 第五层响应记录 ===');
    console.log('taskType:', current.taskType);
    console.log('word:', current.word);
    console.log('inkColor:', current.inkColor);
    console.log('用户回答:', selectedAnswer);

    // 根据任务类型确定正确答案
    let correctAnswer;
    if (current.taskType === 'color') {
      // 任务A: 说颜色
      correctAnswer = current.inkColor;
      console.log('任务类型: 说颜色');
    } else {
      // 任务B: 读文字
      correctAnswer = COLOR_MAP[current.word];
      console.log('任务类型: 读文字');
    }

    console.log('正确答案:', correctAnswer);
    console.log('是否正确:', selectedAnswer === correctAnswer);

    // 处理答案格式
    // selectedAnswer可能是颜色名（red/blue/green/yellow）或汉字（红/蓝/绿/黄）
    let responseForComparison = selectedAnswer;
    if (current.taskType === 'color') {
      // 颜色任务：答案应该是颜色名
      responseForComparison = selectedAnswer;
    } else {
      // 文字任务：答案应该是汉字
      responseForComparison = selectedAnswer;
    }

    const trialData = {
      trialNumber: currentTrial + 1,
      taskType: current.taskType,
      condition: current.condition,
      switchType: current.switchType,
      word: current.word,
      inkColor: current.inkColor,
      response: selectedAnswer,
      correctAnswer: correctAnswer,
      isCorrect: responseForComparison === correctAnswer,
      rt: Math.round(rt),
      timestamp: Date.now()
    };

    const newTrials = [...trials, trialData];
    setTrials(newTrials);

    // 练习阶段显示反馈
    if (isPractice) {
      setPhase('feedback');
      setTimeout(() => {
        if (currentTrial + 1 >= sequence.current.length) {
          setPhase('ready');
        } else {
          setCurrentTrial(currentTrial + 1);
          setPhase('fixation');
        }
      }, trialData.isCorrect ? 300 : 800);
    } else {
      // 正式实验不显示反馈
      if (currentTrial + 1 >= sequence.current.length) {
        setPhase('transition');
        setTimeout(() => {
          const finalResults = processResults(newTrials);
          setResults(finalResults);
          setPhase('result');
        }, 2500);
      } else {
        setCurrentTrial(currentTrial + 1);
        setPhase('fixation');
      }
    }
  }, [currentTrial, trials]);

  const goToDeep = useCallback(() => {
    setPhase('deep');
  }, []);

  const goToEnd = useCallback(() => {
    setPhase('end');
  }, []);

  const restart = useCallback(() => {
    setPhase('landing');
    setCurrentTrial(0);
    setTrials([]);
    setResults(null);
    setCueType(null);
  }, []);

  return {
    phase,
    currentTrial,
    trials,
    results,
    cueType,
    currentStimulus: sequence.current[currentTrial] || null,
    totalTrials: sequence.current.length || 32,
    goToExplain,
    goToInstruction1,
    goToInstruction2,
    startPractice,
    startExperiment,
    showStimulus,
    recordResponse,
    goToDeep,
    goToEnd,
    restart
  };
}