import { motion } from 'framer-motion';

interface CategoryBarProps {
  name: string;
  icon: string;
  score: number;
  maxScore: number;
  description: string;
  recommendation: string;
  delay?: number;
}

export default function CategoryBar({
  name,
  icon,
  score,
  maxScore,
  description,
  recommendation,
  delay = 0,
}: CategoryBarProps) {
  const ratio = score / maxScore;
  const percentage = ratio * 100;

  const getColor = (): string => {
    if (ratio < 0.4) return '#EF4444';
    if (ratio < 0.7) return '#F59E0B';
    return '#22C55E';
  };

  const getLabel = (): string => {
    if (ratio < 0.4) return 'Needs Work';
    if (ratio < 0.7) return 'Growing';
    return 'Strong';
  };

  const color = getColor();

  return (
    <motion.div
      className="bg-brand-card rounded-xl p-5 border border-white/5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <h3 className="text-white font-semibold text-base">{name}</h3>
            <p className="text-brand-muted text-sm">{description}</p>
          </div>
        </div>
        <div className="text-end">
          <span className="text-xl font-bold" style={{ color }}>
            {score}
          </span>
          <span className="text-brand-muted text-sm">/{maxScore}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full h-3 bg-brand-bg rounded-full overflow-hidden mb-3">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, delay: delay + 0.2, ease: 'easeOut' }}
        />
      </div>

      <div className="flex items-center justify-between">
        <span
          className="text-xs font-medium px-2 py-1 rounded-full"
          style={{ backgroundColor: `${color}20`, color }}
        >
          {getLabel()}
        </span>
        <p className="text-brand-muted text-xs max-w-[70%] text-end">{recommendation}</p>
      </div>
    </motion.div>
  );
}
