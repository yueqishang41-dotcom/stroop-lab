import { useState, useCallback, useRef, useEffect } from 'react';
import { generateTrialSequence, generatePracticeSequence } from './trialGenerator';
import { processResults } from './dataProcessor';

export function useExperiment() {
  const [phase, setPhase] = useState('landing');
  // landing -> explain -> instruction -> practice -> ready -> fixation -> stimulus -> transition -> result -> deep -> end

  const [currentTrial, setCurrentTrial] = useState(0);
  const [trials, setTrials] = useState([]);
  const [results, setResults] = useState(null);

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

  const goToInstruction = useCallback(() => {
    setPhase('instruction');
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

  // 显示刺激
  const showStimulus = useCallback(() => {
    setPhase('stimulus');
    stimulusOnset.current = performance.now();
  }, []);

  // 记录响应
  const recordResponse = useCallback((selectedColor, isPractice = false) => {
    const rt = performance.now() - stimulusOnset.current;
    const current = sequence.current[currentTrial];

    const trialData = {
      trialNumber: currentTrial + 1,
      condition: current.condition,
      word: current.word,
      inkColor: current.inkColor,
      response: selectedColor,
      isCorrect: selectedColor === current.inkColor,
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
  }, []);

  return {
    phase,
    currentTrial,
    trials,
    results,
    currentStimulus: sequence.current[currentTrial] || null,
    totalTrials: sequence.current.length || 24,
    goToExplain,
    goToInstruction,
    startPractice,
    startExperiment,
    showStimulus,
    recordResponse,
    goToDeep,
    goToEnd,
    restart
  };
}