import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Share2, Download, RotateCcw, ExternalLink } from 'lucide-react';
import { Translations } from '../i18n/types';
import RadarChart from '../components/RadarChart';
import ScoreCounter from '../components/ScoreCounter';
import CategoryBar from '../components/CategoryBar';

interface ResultsPageProps {
  t: Translations;
  totalScore: number;
  categoryScores: number[];
  lowestCategoryIndex: number;
  percentile: number;
  onReset: () => void;
}

export default function ResultsPage({
  t,
  totalScore,
  categoryScores,
  lowestCategoryIndex,
  percentile,
  onReset,
}: ResultsPageProps) {
  const navigate = useNavigate();
  const isRtl = t.dir === 'rtl';

  // Find score range
  const scoreRange = t.scoreRanges.find(
    (r) => totalScore >= r.min && totalScore <= r.max
  ) || t.scoreRanges[0];

  const getScoreColor = (): string => {
    if (totalScore <= 25) return '#EF4444';
    if (totalScore <= 40) return '#F59E0B';
    if (totalScore <= 50) return '#22C55E';
    return '#F59E0B';
  };

  const color = getScoreColor();

  const handleShare = () => {
    const text = t.results.shareText.replace('SCORE', String(totalScore));
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: t.meta.title, text, url }).catch(() => {
        // Fallback
      });
    } else {
      navigator.clipboard.writeText(`${text}\n${url}`).catch(() => {
        // Fallback
      });
    }
  };

  const handleRetake = () => {
    onReset();
    navigate(`/${t.lang}`);
  };

  const categoryLabels = t.categories.map((c) => c.name);
  const lowestCategory = t.categories[lowestCategoryIndex];
  const comparisonText = t.results.comparison.replace('PERCENT', String(percentile));

  // Specific recommendations based on lowest category
  const recommendationSets: string[][] = [
    // Operations
    [
      isRtl ? 'התחל לתעד 3 תהליכים חוזרים בשבוע הקרוב' : t.lang === 'es' ? 'Documenta 3 procesos repetitivos esta semana' : 'Document 3 repetitive processes this week',
      isRtl ? 'נסה כלי אוטומציה כמו Zapier או Make' : t.lang === 'es' ? 'Prueba herramientas como Zapier o Make' : 'Try automation tools like Zapier or Make',
      isRtl ? 'בנה עוזר AI שמבצע משימה אחת חוזרת' : t.lang === 'es' ? 'Construye un asistente de IA para una tarea repetitiva' : 'Build an AI assistant for one repetitive task',
    ],
    // Marketing
    [
      isRtl ? 'צור תוכנית תוכן שבועית עם AI' : t.lang === 'es' ? 'Crea un plan de contenido semanal con IA' : 'Create a weekly content plan with AI',
      isRtl ? 'השתמש ב-Claude או ChatGPT ליצירת תוכן יומית' : t.lang === 'es' ? 'Usa Claude o ChatGPT para contenido diario' : 'Use Claude or ChatGPT for daily content creation',
      isRtl ? 'תזמן פוסטים מראש עם כלי תזמון' : t.lang === 'es' ? 'Programa publicaciones con herramientas de scheduling' : 'Schedule posts ahead with scheduling tools',
    ],
    // Customer Service
    [
      isRtl ? 'הגדר תגובות אוטומטיות ל-3 השאלות הנפוצות' : t.lang === 'es' ? 'Configura respuestas automaticas para las 3 preguntas mas comunes' : 'Set up auto-replies for top 3 FAQ questions',
      isRtl ? 'בנה תהליך onboarding ב-3 שלבים' : t.lang === 'es' ? 'Construye un proceso de onboarding en 3 pasos' : 'Build a 3-step onboarding process',
      isRtl ? 'נסה צ\'אטבוט AI באתר שלך' : t.lang === 'es' ? 'Prueba un chatbot de IA en tu sitio web' : 'Try an AI chatbot on your website',
    ],
    // Finance
    [
      isRtl ? 'חבר את כל חשבונות הבנק למערכת אחת' : t.lang === 'es' ? 'Conecta todas tus cuentas bancarias a un sistema' : 'Connect all bank accounts to one system',
      isRtl ? 'הפוך חשבוניות לאוטומטיות' : t.lang === 'es' ? 'Automatiza tus facturas' : 'Automate your invoicing',
      isRtl ? 'בנה דשבורד פיננסי עם AI' : t.lang === 'es' ? 'Construye un dashboard financiero con IA' : 'Build a financial dashboard with AI',
    ],
    // Strategy
    [
      isRtl ? 'חסום שעתיים בשבוע לחשיבה אסטרטגית' : t.lang === 'es' ? 'Bloquea 2 horas semanales para pensar estrategicamente' : 'Block 2 hours weekly for strategic thinking',
      isRtl ? 'מפה את כל המשימות שלך - מה לאוטומט ומה להאציל' : t.lang === 'es' ? 'Mapea todas tus tareas - que automatizar y que delegar' : 'Map all your tasks - what to automate, what to delegate',
      isRtl ? 'נסה כלי AI אחד חדש כל שבוע' : t.lang === 'es' ? 'Prueba una nueva herramienta de IA cada semana' : 'Try one new AI tool each week',
    ],
  ];

  const recommendations = recommendationSets[lowestCategoryIndex];

  return (
    <div className="min-h-screen px-4 py-8 pb-20" dir={t.dir}>
      <div className="max-w-2xl mx-auto">
        {/* Title */}
        <motion.h1
          className={`text-3xl font-extrabold text-white text-center mb-8 ${isRtl ? 'font-heebo' : 'font-inter'}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t.results.title}
        </motion.h1>

        {/* Overall Score Card */}
        <motion.div
          className="bg-brand-card rounded-2xl p-8 border border-white/5 text-center mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <p className="text-brand-muted text-sm mb-3">{t.results.overallScore}</p>
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-7xl font-extrabold font-inter">
              <ScoreCounter target={totalScore} color={color} />
            </span>
            <span className="text-2xl text-brand-muted font-medium">{t.results.outOf}</span>
          </div>

          {/* Score badge */}
          <motion.div
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full text-sm font-bold"
            style={{ backgroundColor: `${color}20`, color }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span>{scoreRange.emoji}</span>
            <span>{scoreRange.label}</span>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-brand-muted mt-4 text-sm leading-relaxed max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {scoreRange.description}
          </motion.p>

          {/* Comparison */}
          <motion.p
            className="text-brand-accent text-sm font-medium mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {comparisonText}
          </motion.p>
        </motion.div>

        {/* Radar Chart */}
        <motion.div
          className="bg-brand-card rounded-2xl p-6 border border-white/5 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <RadarChart
            scores={categoryScores}
            maxScore={12}
            labels={categoryLabels}
            size={320}
            isRtl={isRtl}
          />
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className={`text-xl font-bold text-white mb-4 ${isRtl ? 'font-heebo' : 'font-inter'}`}>
            {t.results.categoryBreakdown}
          </h2>
          <div className="flex flex-col gap-3">
            {t.categories.map((cat, i) => (
              <CategoryBar
                key={i}
                name={cat.name}
                icon={cat.icon}
                score={categoryScores[i]}
                maxScore={12}
                description={cat.description}
                recommendation={cat.recommendation}
                delay={0.6 + i * 0.1}
              />
            ))}
          </div>
        </motion.div>

        {/* Biggest Opportunity */}
        <motion.div
          className="bg-brand-accent/10 border border-brand-accent/20 rounded-2xl p-6 mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          <h2 className={`text-xl font-bold text-white mb-3 ${isRtl ? 'font-heebo' : 'font-inter'}`}>
            {t.results.biggestOpportunity}
          </h2>
          <p className="text-brand-muted text-sm mb-4">
            {t.results.opportunityText}{' '}
            <span className="text-brand-accent font-bold">
              {lowestCategory.icon} {lowestCategory.name}
            </span>
          </p>

          <h3 className={`text-sm font-bold text-white mb-3 ${isRtl ? 'font-heebo' : 'font-inter'}`}>
            {t.results.recommendations}:
          </h3>
          <ul className="flex flex-col gap-2">
            {recommendations.map((rec, i) => (
              <motion.li
                key={i}
                className="flex items-start gap-3 text-sm text-brand-muted"
                initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 + i * 0.1 }}
              >
                <span className="w-6 h-6 rounded-full bg-brand-accent/20 text-brand-accent flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                <span>{rec}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* CTA */}
        <motion.p
          className="text-sm text-brand-muted text-center mt-6 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          {scoreRange.cta}
        </motion.p>

        <motion.div
          className="flex flex-col gap-3 mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          {/* Primary CTA */}
          <a
            href="#"
            className="w-full bg-brand-accent hover:bg-blue-600 text-white font-bold text-lg py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-accent/20"
          >
            <span>{t.results.startCourse}</span>
            <ExternalLink size={18} />
          </a>

          {/* Secondary CTAs */}
          <div className="flex gap-3">
            <button
              className="flex-1 bg-brand-card hover:bg-brand-secondary text-white font-medium py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 border border-white/5 text-sm"
            >
              <Download size={16} />
              {t.results.downloadReport}
            </button>
            <button
              onClick={handleShare}
              className="flex-1 bg-brand-card hover:bg-brand-secondary text-white font-medium py-3 px-4 rounded-xl transition-all flex items-center justify-center gap-2 border border-white/5 text-sm"
            >
              <Share2 size={16} />
              {t.results.shareScore}
            </button>
          </div>

          {/* Retake */}
          <button
            onClick={handleRetake}
            className="text-brand-muted hover:text-white text-sm flex items-center justify-center gap-2 mt-2 transition-colors"
          >
            <RotateCcw size={14} />
            {t.results.retake}
          </button>
        </motion.div>

        {/* Footer */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-brand-card border border-white/10 flex items-center justify-center text-brand-accent font-bold text-xs">
              KT
            </div>
            <span className="text-brand-muted text-sm">{t.intro.createdBy}</span>
          </div>
          <p className="text-brand-muted/40 text-xs">
            {isRtl ? 'הסוכנים מוכנים. אתה מוכן?' : t.lang === 'es' ? 'Los agentes estan listos. Y tu?' : 'The agents are ready. Are you?'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
