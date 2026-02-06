import { useNavigate } from 'react-router-dom';
import { Lang, supportedLangs, langLabels } from '../i18n';

interface LanguageSwitcherProps {
  currentLang: Lang;
  currentPath?: string;
}

const flagEmoji: Record<Lang, string> = {
  he: '\uD83C\uDDEE\uD83C\uDDF1',
  en: '\uD83C\uDDFA\uD83C\uDDF8',
  es: '\uD83C\uDDEA\uD83C\uDDF8',
};

export default function LanguageSwitcher({ currentLang, currentPath = '' }: LanguageSwitcherProps) {
  const navigate = useNavigate();

  const handleSwitch = (lang: Lang) => {
    if (lang !== currentLang) {
      navigate(`/${lang}${currentPath}`);
    }
  };

  return (
    <div className="fixed top-4 left-4 z-50 flex gap-1 bg-brand-card/80 backdrop-blur-sm rounded-full p-1 border border-white/10">
      {supportedLangs.map((lang) => (
        <button
          key={lang}
          onClick={() => handleSwitch(lang)}
          className={`
            flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all
            ${lang === currentLang
              ? 'bg-brand-accent text-white'
              : 'text-brand-muted hover:text-white hover:bg-white/5'
            }
          `}
          title={langLabels[lang]}
        >
          <span className="text-sm">{flagEmoji[lang]}</span>
          <span className="hidden sm:inline">{langLabels[lang]}</span>
        </button>
      ))}
    </div>
  );
}
