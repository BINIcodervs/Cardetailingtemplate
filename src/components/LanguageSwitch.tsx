import type { Language } from '@/config/site';

interface LanguageSwitchProps {
  lang: Language;
  onChange: (lang: Language) => void;
  variant?: 'dark' | 'subtle';
}

export function LanguageSwitch({
  lang,
  onChange,
  variant = 'dark',
}: LanguageSwitchProps) {
  const containerClass =
    variant === 'dark'
      ? 'inline-flex items-center gap-1 rounded border border-line bg-bg/80 backdrop-blur-sm p-1'
      : 'inline-flex items-center gap-1 rounded border border-line bg-surface p-1';

  return (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Select language' : 'Zgjidhni gjuhën'}
      className={containerClass}
    >
      <button
        type="button"
        aria-pressed={lang === 'en'}
        onClick={() => onChange('en')}
        className={`h-8 rounded-sm px-2.5 text-micro font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
          lang === 'en' ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'
        }`}
      >
        English
      </button>
      <button
        type="button"
        aria-pressed={lang === 'sq'}
        onClick={() => onChange('sq')}
        className={`h-8 rounded-sm px-2.5 text-micro font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
          lang === 'sq' ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'
        }`}
      >
        Shqip
      </button>
    </div>
  );
}
