import { useReducer, useEffect, useCallback } from 'react';

interface QuizState {
  currentQuestion: number;
  answers: Record<number, number>;
  isComplete: boolean;
  emailSubmitted: boolean;
  userName: string;
  userEmail: string;
  userPhone: string;
}

type QuizAction =
  | { type: 'ANSWER'; questionId: number; points: number }
  | { type: 'GO_TO_QUESTION'; index: number }
  | { type: 'PREV' }
  | { type: 'COMPLETE' }
  | { type: 'SUBMIT_EMAIL'; name: string; email: string; phone: string }
  | { type: 'RESET' }
  | { type: 'LOAD_STATE'; state: QuizState };

const STORAGE_KEY = 'ai-scorecard-quiz';

const initialState: QuizState = {
  currentQuestion: 0,
  answers: {},
  isComplete: false,
  emailSubmitted: false,
  userName: '',
  userEmail: '',
  userPhone: '',
};

function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'ANSWER': {
      const newAnswers = { ...state.answers, [action.questionId]: action.points };
      const answeredCount = Object.keys(newAnswers).length;
      const nextQuestion = Math.min(state.currentQuestion + 1, 14);
      const isComplete = answeredCount >= 15;
      return {
        ...state,
        answers: newAnswers,
        currentQuestion: isComplete ? state.currentQuestion : nextQuestion,
        isComplete,
      };
    }
    case 'GO_TO_QUESTION':
      return { ...state, currentQuestion: action.index };
    case 'PREV':
      return { ...state, currentQuestion: Math.max(0, state.currentQuestion - 1) };
    case 'COMPLETE':
      return { ...state, isComplete: true };
    case 'SUBMIT_EMAIL':
      return {
        ...state,
        emailSubmitted: true,
        userName: action.name,
        userEmail: action.email,
        userPhone: action.phone,
      };
    case 'RESET':
      return { ...initialState };
    case 'LOAD_STATE':
      return action.state;
    default:
      return state;
  }
}

export function useQuiz() {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as QuizState;
        dispatch({ type: 'LOAD_STATE', state: parsed });
      }
    } catch {
      // Ignore parse errors
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const answer = useCallback((questionId: number, points: number) => {
    dispatch({ type: 'ANSWER', questionId, points });
  }, []);

  const goToQuestion = useCallback((index: number) => {
    dispatch({ type: 'GO_TO_QUESTION', index });
  }, []);

  const prev = useCallback(() => {
    dispatch({ type: 'PREV' });
  }, []);

  const submitEmail = useCallback((name: string, email: string, phone: string) => {
    dispatch({ type: 'SUBMIT_EMAIL', name, email, phone });
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    dispatch({ type: 'RESET' });
  }, []);

  const totalScore = Object.values(state.answers).reduce((sum, pts) => sum + pts, 0);

  const categoryScores = [0, 1, 2, 3, 4].map((catIndex) => {
    const startQ = catIndex * 3 + 1;
    let score = 0;
    for (let q = startQ; q < startQ + 3; q++) {
      score += state.answers[q] || 0;
    }
    return score;
  });

  const lowestCategoryIndex = categoryScores.indexOf(Math.min(...categoryScores));

  // Estimate percentile based on score
  const getPercentile = (score: number): number => {
    if (score <= 20) return 15;
    if (score <= 25) return 25;
    if (score <= 30) return 35;
    if (score <= 35) return 50;
    if (score <= 40) return 60;
    if (score <= 45) return 72;
    if (score <= 50) return 82;
    if (score <= 55) return 90;
    return 95;
  };

  return {
    state,
    answer,
    goToQuestion,
    prev,
    submitEmail,
    reset,
    totalScore,
    categoryScores,
    lowestCategoryIndex,
    percentile: getPercentile(totalScore),
    progress: (Object.keys(state.answers).length / 15) * 100,
  };
}
