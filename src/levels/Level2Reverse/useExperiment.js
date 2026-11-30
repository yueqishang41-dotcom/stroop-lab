import { useState, useCallback, useRef, useEffect } from 'react';
import { generateReverseTrialSequence, generateReversePracticeSequence } from './trialGenerator';
import { processReverseResults } from './dataProcessor';

export function useReverseExperiment() {
  const [phase, setPhase] = useState('landing');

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

  const startPractice = useCallback(() => {
    sequence.current = generateReversePracticeSequence();
    setPhase('fixation');
    setCurrentTrial(0);
    setTrials([]);
  }, []);

  const startExperiment = useCallback(() => {
    sequence.current = generateReverseTrialSequence();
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
      correctAnswer: current.correctAnswer,
      response: selectedColor,
      isCorrect: selectedColor === current.correctAnswer,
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
          const finalResults = processReverseResults(newTrials);
          setResults(finalResults);
          setPhase('result');
        }, 2500);
      } else {
        setCurrentTrial(currentTrial + 1);
        setPhase('fixation');
      }
    }
  }, [currentTrial, trials]);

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
    startPractice,
    startExperiment,
    showStimulus,
    recordResponse,
    restart
  };
}