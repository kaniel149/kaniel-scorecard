import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Target, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { Translations } from '../i18n/types';

interface IntroPageProps {
  t: Translations;
}

export default function IntroPage({ t }: IntroPageProps) {
  const navigate = useNavigate();
  const isRtl = t.dir === 'rtl';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const benefitIcons = [Target, Zap, MapPin];

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      dir={t.dir}
    >
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[120px]" />
      </div>

      <motion.div
        className="max-w-lg w-full text-center relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 rounded-full px-4 py-2 mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Zap size={16} className="text-brand-accent" />
          <span className="text-brand-accent text-sm font-medium">AI Readiness Scorecard</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className={`text-4xl sm:text-5xl font-extrabold text-white mb-4 leading-tight ${isRtl ? 'font-heebo' : 'font-inter'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {t.intro.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg text-brand-muted mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t.intro.subtitle}
        </motion.p>

        {/* Benefits */}
        <motion.div
          className="flex flex-col gap-4 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {t.intro.benefits.map((benefit, i) => {
            const Icon = benefitIcons[i];
            return (
              <motion.div
                key={i}
                className="flex items-center gap-3 bg-brand-secondary/60 rounded-xl px-5 py-4 border border-white/5"
                initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-lg bg-brand-accent/10 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-brand-accent" />
                </div>
                <span className="text-white font-medium">{benefit}</span>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.button
          onClick={() => navigate(`/${t.lang}/quiz`)}
          className="w-full bg-brand-accent hover:bg-blue-600 text-white font-bold text-lg py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-3 group shadow-lg shadow-brand-accent/20"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span>{t.intro.cta}</span>
          <Arrow
            size={20}
            className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          />
        </motion.button>

        {/* Social proof */}
        <motion.p
          className="text-brand-muted text-sm mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0 }}
        >
          {t.intro.socialProof}
        </motion.p>

        {/* Created by */}
        <motion.div
          className="mt-8 flex items-center justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          <div className="w-10 h-10 rounded-full bg-brand-card border border-white/10 flex items-center justify-center text-brand-accent font-bold text-sm">
            KT
          </div>
          <span className="text-brand-muted text-sm">{t.intro.createdBy}</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
