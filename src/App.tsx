import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { getTranslations, detectLanguage } from './i18n';
import { Lang } from './i18n/types';
import { useQuiz } from './hooks/useQuiz';
import LanguageSwitcher from './components/LanguageSwitcher';
import IntroPage from './pages/IntroPage';
import QuizPage from './pages/QuizPage';
import EmailGatePage from './pages/EmailGatePage';
import ResultsPage from './pages/ResultsPage';

function ScorecardApp() {
  const { lang } = useParams<{ lang: string }>();
  const validLang = (['he', 'en', 'es'].includes(lang || '') ? lang : 'en') as Lang;
  const t = getTranslations(validLang);
  const quiz = useQuiz();

  return (
    <div
      dir={t.dir}
      className={`${t.dir === 'rtl' ? 'font-heebo' : 'font-inter'}`}
    >
      <Routes>
        <Route
          index
          element={
            <>
              <LanguageSwitcher currentLang={validLang} />
              <IntroPage t={t} />
            </>
          }
        />
        <Route
          path="quiz"
          element={
            <>
              <LanguageSwitcher currentLang={validLang} currentPath="/quiz" />
              <QuizPage
                t={t}
                currentQuestion={quiz.state.currentQuestion}
                answers={quiz.state.answers}
                progress={quiz.progress}
                onAnswer={quiz.answer}
                onPrev={quiz.prev}
              />
            </>
          }
        />
        <Route
          path="results-gate"
          element={
            <>
              <LanguageSwitcher currentLang={validLang} currentPath="/results-gate" />
              <EmailGatePage
                t={t}
                totalScore={quiz.totalScore}
                onSubmit={quiz.submitEmail}
              />
            </>
          }
        />
        <Route
          path="results"
          element={
            quiz.state.emailSubmitted ? (
              <>
                <LanguageSwitcher currentLang={validLang} currentPath="/results" />
                <ResultsPage
                  t={t}
                  totalScore={quiz.totalScore}
                  categoryScores={quiz.categoryScores}
                  lowestCategoryIndex={quiz.lowestCategoryIndex}
                  percentile={quiz.percentile}
                  onReset={quiz.reset}
                />
              </>
            ) : (
              <Navigate to={`/${validLang}/results-gate`} replace />
            )
          }
        />
      </Routes>
    </div>
  );
}

export default function App() {
  const defaultLang = detectLanguage();

  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${defaultLang}`} replace />} />
      <Route path="/:lang/*" element={<ScorecardApp />} />
    </Routes>
  );
}
