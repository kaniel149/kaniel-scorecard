import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, Gift, ArrowRight, ArrowLeft } from 'lucide-react';
import { Translations } from '../i18n/types';

interface EmailGatePageProps {
  t: Translations;
  totalScore: number;
  onSubmit: (name: string, email: string, phone: string) => void;
}

export default function EmailGatePage({ t, totalScore, onSubmit }: EmailGatePageProps) {
  const navigate = useNavigate();
  const isRtl = t.dir === 'rtl';
  const Arrow = isRtl ? ArrowLeft : ArrowRight;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get score color
  const getScoreColor = (): string => {
    if (totalScore <= 25) return '#EF4444';
    if (totalScore <= 40) return '#F59E0B';
    if (totalScore <= 50) return '#22C55E';
    return '#F59E0B';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setIsSubmitting(true);
    // Simulate brief delay
    setTimeout(() => {
      onSubmit(name.trim(), email.trim(), phone.trim());
      navigate(`/${t.lang}/results`);
    }, 400);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12" dir={t.dir}>
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        className="max-w-md w-full relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Score teaser - blurred */}
        <motion.div
          className="bg-brand-card rounded-2xl p-6 mb-6 border border-white/5 relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          {/* Blur overlay */}
          <div className="absolute inset-0 backdrop-blur-md bg-brand-bg/40 z-10 flex items-center justify-center">
            <Lock size={32} className="text-brand-muted" />
          </div>

          {/* Score content (blurred) */}
          <div className="text-center">
            <p className="text-brand-muted text-sm mb-2">Score</p>
            <p className="text-6xl font-extrabold" style={{ color: getScoreColor() }}>
              {totalScore}
            </p>
            <p className="text-brand-muted text-sm mt-1">/60</p>
          </div>

          {/* Fake radar chart preview (blurred) */}
          <div className="mt-4 flex justify-center">
            <svg width="120" height="120" viewBox="0 0 120 120" className="opacity-30">
              <polygon
                points="60,15 100,45 90,90 30,90 20,45"
                fill="rgba(0,102,255,0.2)"
                stroke="#0066FF"
                strokeWidth="1"
              />
            </svg>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          className={`text-3xl font-extrabold text-white text-center mb-2 ${isRtl ? 'font-heebo' : 'font-inter'}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {t.gate.title}
        </motion.h1>

        <motion.p
          className="text-brand-muted text-center mb-8 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t.gate.subtitle}
        </motion.p>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div>
            <label className="text-sm text-brand-muted mb-1 block">{t.gate.formName}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-brand-secondary border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-brand-muted/50 focus:border-brand-accent transition-colors"
              placeholder={t.gate.formName}
              required
            />
          </div>

          <div>
            <label className="text-sm text-brand-muted mb-1 block">{t.gate.formEmail}</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full bg-brand-secondary border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-brand-muted/50 focus:border-brand-accent transition-colors ${isRtl ? 'pr-11' : 'pl-11'}`}
                placeholder={t.gate.formEmail}
                required
                dir="ltr"
              />
              <Mail
                size={18}
                className={`absolute top-1/2 -translate-y-1/2 text-brand-muted ${isRtl ? 'right-4' : 'left-4'}`}
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-brand-muted mb-1 block">
              {t.gate.formPhone} <span className="text-brand-muted/50">{t.gate.formPhoneOptional}</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-brand-secondary border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-brand-muted/50 focus:border-brand-accent transition-colors"
              placeholder={t.gate.formPhone}
              dir="ltr"
            />
          </div>

          {/* Bonus */}
          <div className="flex items-center gap-3 bg-brand-accent/5 border border-brand-accent/10 rounded-xl px-4 py-3">
            <Gift size={20} className="text-brand-accent shrink-0" />
            <span className="text-sm text-brand-muted">{t.gate.bonus}</span>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || !name.trim() || !email.trim()}
            className="w-full bg-brand-accent hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-lg py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-brand-accent/20"
          >
            {isSubmitting ? (
              <motion.div
                className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
            ) : (
              <>
                <span>{t.gate.cta}</span>
                <Arrow size={20} />
              </>
            )}
          </button>

          {/* Privacy */}
          <p className="text-brand-muted/60 text-xs text-center">
            <Lock size={12} className="inline-block mb-0.5 mx-1" />
            {t.gate.privacy}
          </p>
        </motion.form>
      </motion.div>
    </div>
  );
}
