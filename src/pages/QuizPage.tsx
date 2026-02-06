import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Translations } from '../i18n/types';
import ProgressBar from '../components/ProgressBar';

interface QuizPageProps {
  t: Translations;
  currentQuestion: number;
  answers: Record<number, number>;
  progress: number;
  onAnswer: (questionId: number, points: number) => void;
  onPrev: () => void;
}

export default function QuizPage({
  t,
  currentQuestion,
  answers,
  progress,
  onAnswer,
  onPrev,
}: QuizPageProps) {
  const navigate = useNavigate();
  const isRtl = t.dir === 'rtl';
  const question = t.questions[currentQuestion];
  const totalQuestions = t.questions.length;
  const answeredCount = Object.keys(answers).length;

  // If all answered, navigate to results gate
  useEffect(() => {
    if (answeredCount >= totalQuestions) {
      const timer = setTimeout(() => {
        navigate(`/${t.lang}/results-gate`);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [answeredCount, totalQuestions, navigate, t.lang]);

  if (!question) return null;

  const selectedPoints = answers[question.id];
  const categoryIndex = Math.floor(currentQuestion / 3);

  // Slide direction based on RTL
  const slideDirection = isRtl ? -1 : 1;

  return (
    <div className="min-h-screen flex flex-col px-4 py-6" dir={t.dir}>
      {/* Top bar */}
      <div className="max-w-xl mx-auto w-full mb-8">
        {/* Progress */}
        <div className="mb-4">
          <ProgressBar progress={progress} />
        </div>

        {/* Question counter + category */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-brand-muted">
            <span className="text-white font-bold">{currentQuestion + 1}</span>{' '}
            {t.quiz.questionOf} {totalQuestions}
          </span>
          <span className="flex items-center gap-2 text-brand-muted">
            <span>{question.categoryIcon}</span>
            <span>{t.quiz.category}: {question.category}</span>
          </span>
        </div>

        {/* Category dots */}
        <div className="flex justify-center gap-2 mt-4">
          {[0, 1, 2, 3, 4].map((cat) => (
            <div
              key={cat}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                cat === categoryIndex
                  ? 'w-8 bg-brand-accent'
                  : cat < categoryIndex
                  ? 'w-4 bg-brand-accent/40'
                  : 'w-4 bg-brand-card'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question area */}
      <div className="flex-1 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            className="max-w-xl w-full"
            initial={{ opacity: 0, x: 50 * slideDirection }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 * slideDirection }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {/* Question text */}
            <h2 className={`text-2xl sm:text-3xl font-bold text-white mb-8 leading-snug ${isRtl ? 'font-heebo' : 'font-inter'}`}>
              {question.question}
            </h2>

            {/* Answer options */}
            <div className="flex flex-col gap-3">
              {question.options.map((option, i) => {
                const isSelected = selectedPoints === option.points;
                return (
                  <motion.button
                    key={i}
                    onClick={() => onAnswer(question.id, option.points)}
                    className={`
                      w-full text-start p-5 rounded-xl border-2 transition-all
                      ${isSelected
                        ? 'border-brand-accent bg-brand-accent/10 text-white'
                        : 'border-white/10 bg-brand-secondary/60 text-brand-muted hover:border-white/20 hover:text-white hover:bg-brand-card'
                      }
                    `}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`
                          w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 text-sm font-bold transition-all
                          ${isSelected
                            ? 'border-brand-accent bg-brand-accent text-white'
                            : 'border-white/20 text-brand-muted'
                          }
                        `}
                      >
                        {isSelected ? (
                          <motion.svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500 }}
                          >
                            <path
                              d="M2 7L5.5 10.5L12 3.5"
                              stroke="white"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              fill="none"
                            />
                          </motion.svg>
                        ) : (
                          String.fromCharCode(65 + i)
                        )}
                      </div>
                      <span className="font-medium text-base">{option.text}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom nav */}
      <div className="max-w-xl mx-auto w-full mt-8 flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={currentQuestion === 0}
          className={`
            flex items-center gap-2 text-brand-muted hover:text-white transition-colors text-sm
            ${currentQuestion === 0 ? 'opacity-30 cursor-not-allowed' : ''}
          `}
        >
          {isRtl ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {t.quiz.back}
        </button>

        <div className="text-brand-muted text-sm">
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
}
