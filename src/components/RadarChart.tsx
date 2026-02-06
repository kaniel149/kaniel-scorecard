import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface RadarChartProps {
  scores: number[];
  maxScore: number;
  labels: string[];
  size?: number;
  isRtl?: boolean;
}

export default function RadarChart({ scores, maxScore, labels, size = 300, isRtl = false }: RadarChartProps) {
  const [animatedScores, setAnimatedScores] = useState(scores.map(() => 0));
  const center = size / 2;
  const radius = size * 0.38;
  const numAxes = scores.length;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScores(scores);
    }, 300);
    return () => clearTimeout(timer);
  }, [scores]);

  const getPoint = (index: number, value: number): { x: number; y: number } => {
    const angle = (Math.PI * 2 * index) / numAxes - Math.PI / 2;
    const r = (value / maxScore) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const getLabelPoint = (index: number): { x: number; y: number } => {
    const angle = (Math.PI * 2 * index) / numAxes - Math.PI / 2;
    const r = radius + 32;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  // Grid rings
  const rings = [0.25, 0.5, 0.75, 1.0];

  const getPolygonPoints = (ringValue: number): string => {
    return Array.from({ length: numAxes }, (_, i) => {
      const p = getPoint(i, maxScore * ringValue);
      return `${p.x},${p.y}`;
    }).join(' ');
  };

  const dataPoints = animatedScores.map((score, i) => getPoint(i, score));
  const dataPolygon = dataPoints.map((p) => `${p.x},${p.y}`).join(' ');

  const getScoreColor = (score: number): string => {
    const ratio = score / maxScore;
    if (ratio < 0.4) return '#EF4444';
    if (ratio < 0.7) return '#F59E0B';
    return '#22C55E';
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex justify-center"
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Grid rings */}
        {rings.map((ring, i) => (
          <polygon
            key={`ring-${i}`}
            points={getPolygonPoints(ring)}
            fill="none"
            stroke="#333"
            strokeWidth={ring === 1 ? 1.5 : 0.5}
            opacity={0.5}
          />
        ))}

        {/* Axis lines */}
        {Array.from({ length: numAxes }, (_, i) => {
          const p = getPoint(i, maxScore);
          return (
            <line
              key={`axis-${i}`}
              x1={center}
              y1={center}
              x2={p.x}
              y2={p.y}
              stroke="#333"
              strokeWidth={0.5}
              opacity={0.5}
            />
          );
        })}

        {/* Data fill */}
        <motion.polygon
          points={dataPolygon}
          fill="rgba(0, 102, 255, 0.15)"
          stroke="#0066FF"
          strokeWidth={2}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        />

        {/* Data points */}
        {dataPoints.map((p, i) => (
          <motion.circle
            key={`point-${i}`}
            cx={p.x}
            cy={p.y}
            r={5}
            fill={getScoreColor(animatedScores[i])}
            stroke="#0A0A0A"
            strokeWidth={2}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.1 }}
          />
        ))}

        {/* Labels */}
        {labels.map((label, i) => {
          const lp = getLabelPoint(i);
          const angle = (Math.PI * 2 * i) / numAxes - Math.PI / 2;
          const isLeft = Math.cos(angle) < -0.1;
          const isRight = Math.cos(angle) > 0.1;

          let anchor: 'start' | 'middle' | 'end' = 'middle';
          if (isRtl) {
            anchor = isLeft ? 'start' : isRight ? 'end' : 'middle';
          } else {
            anchor = isLeft ? 'end' : isRight ? 'start' : 'middle';
          }

          return (
            <text
              key={`label-${i}`}
              x={lp.x}
              y={lp.y}
              textAnchor={anchor}
              dominantBaseline="middle"
              fill="#A0A0A0"
              fontSize={12}
              fontFamily="'Heebo', 'Inter', sans-serif"
            >
              {label}
            </text>
          );
        })}

        {/* Score values on points */}
        {dataPoints.map((p, i) => (
          <motion.text
            key={`score-${i}`}
            x={p.x}
            y={p.y - 14}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#FFFFFF"
            fontSize={11}
            fontWeight={600}
            fontFamily="'Inter', sans-serif"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.7 + i * 0.1 }}
          >
            {animatedScores[i]}/{maxScore}
          </motion.text>
        ))}
      </svg>
    </motion.div>
  );
}
