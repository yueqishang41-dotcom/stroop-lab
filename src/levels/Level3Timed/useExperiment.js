import { useState, useCallback, useRef, useEffect } from 'react';
import { generateTimedTrialSequence, generateTimedPracticeSequence } from './trialGenerator';
import { processTimedResults } from './dataProcessor';

export function useTimedExperiment() {
  const [phase, setPhase] = useState('landing');

  const [currentTrial, setCurrentTrial] = useState(0);
  const [trials, setTrials] = useState([]);
  const [results, setResults] = useState(null);

  const sequence = useRef([]);
  const stimulusOnset = useRef(0);
  const timerRef = useRef(null);
  const trialKeyRef = useRef(0); // 用于重置计时器

  // 禁止滚动
  useEffect(() => {
    if (phase === 'fixation' || phase === 'stimulus') {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => document.body.classList.remove('no-scroll');
  }, [phase]);

  // 清理计时器
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const startPractice = useCallback(() => {
    sequence.current = generateTimedPracticeSequence();
    setPhase('fixation');
    setCurrentTrial(0);
    setTrials([]);
  }, []);

  const startExperiment = useCallback(() => {
    sequence.current = generateTimedTrialSequence();
    setPhase('fixation');
    setCurrentTrial(0);
    setTrials([]);
  }, []);

  // 显示刺激
  const showStimulus = useCallback(() => {
    setPhase('stimulus');
    stimulusOnset.current = performance.now();
    trialKeyRef.current += 1;

    // 设置超时计时器
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      handleTimeout();
    }, 1500);
  }, []);

  // 超时处理
  const handleTimeout = useCallback(() => {
    recordResponse(null, false); // null表示超时
  }, []);

  // 记录响应
  const recordResponse = useCallback((selectedColor, isPractice = false) => {
    // 清除超时计时器
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    const rt = selectedColor === null ? 1500 : performance.now() - stimulusOnset.current;
    const current = sequence.current[currentTrial];

    const trialData = {
      trialNumber: currentTrial + 1,
      condition: current.condition,
      word: current.word,
      inkColor: current.inkColor,
      correctAnswer: current.correctAnswer,
      response: selectedColor,
      isCorrect: selectedColor === current.correctAnswer,
      rt: selectedColor === null ? 1500 : Math.round(rt),
      timestamp: Date.now(),
      timeout: selectedColor === null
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
      }, trialData.timeout ? 200 : (trialData.isCorrect ? 300 : 800));
    } else {
      // 正式实验
      if (trialData.timeout) {
        // 超时显示短暂提示
        setPhase('feedback');
        setTimeout(() => {
          if (currentTrial + 1 >= sequence.current.length) {
            setPhase('transition');
            setTimeout(() => {
              const finalResults = processTimedResults(newTrials);
              setResults(finalResults);
              setPhase('result');
            }, 2500);
          } else {
            setCurrentTrial(currentTrial + 1);
            setPhase('fixation');
          }
        }, 200);
      } else {
        // 正常响应
        if (currentTrial + 1 >= sequence.current.length) {
          setPhase('transition');
          setTimeout(() => {
            const finalResults = processTimedResults(newTrials);
            setResults(finalResults);
            setPhase('result');
          }, 2500);
        } else {
          setCurrentTrial(currentTrial + 1);
          setPhase('fixation');
        }
      }
    }
  }, [currentTrial, trials]);

  const restart = useCallback(() => {
    setPhase('landing');
    setCurrentTrial(0);
    setTrials([]);
    setResults(null);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }, []);

  return {
    phase,
    currentTrial,
    trials,
    results,
    currentStimulus: sequence.current[currentTrial] || null,
    totalTrials: sequence.current.length || 30,
    trialKey: trialKeyRef.current,
    startPractice,
    startExperiment,
    showStimulus,
    recordResponse,
    restart
  };
}