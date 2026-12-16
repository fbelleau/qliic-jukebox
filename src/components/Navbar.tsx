import { ChevronDown, ExternalLink, Globe } from 'lucide-react';
import { MICROBLOCKS_OPEN_URL } from '../data/hardware';
import { Lang, LANGUAGES, TranslationPack } from '../i18n/translations';

export type PageTab = 'studio' | 'wiring' | 'guide';

interface NavbarProps {
  activeTab: PageTab;
  onSelectTab: (tab: PageTab) => void;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: TranslationPack;
}

export function Navbar({
  activeTab,
  onSelectTab,
  lang,
  onChangeLang,
  t,
}: NavbarProps) {
  const tabs: { id: PageTab; label: string }[] = [
    { id: 'studio', label: t.nav.studio },
    { id: 'wiring', label: t.nav.wiring },
    { id: 'guide', label: t.nav.guide },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onSelectTab('studio')}
          className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-teal-700 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 rounded"
        >
          {t.brandTitle}
        </button>

        {/* Zone 2: Navigation Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 rounded ${
                  isActive
                    ? 'text-teal-800 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-teal-700"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <label className="relative flex items-center">
            <span className="sr-only">Language</span>
            <Globe
              aria-hidden="true"
              className="w-4 h-4 text-slate-500 absolute start-2.5 pointer-events-none"
            />
            <select
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as Lang)}
              aria-label="Language"
              className="appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-semibold rounded-lg ps-8 pe-7 py-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-teal-700"
            >
              {LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.label} · {item.nativeName}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="w-3.5 h-3.5 text-slate-500 absolute end-2 pointer-events-none"
            />
          </label>

          <a
            href={MICROBLOCKS_OPEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <span className="hidden sm:inline">{t.actions.openMicroBlocks}</span>
            <span className="sm:hidden">MicroBlocks</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Mobile Secondary Tab Row (compact to stay within 15% mobile height budget) */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-around border-t border-slate-100 px-2 bg-white"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`py-2 px-2 text-xs font-medium whitespace-nowrap truncate transition-colors border-b-2 ${
                isActive
                  ? 'text-teal-800 border-teal-700 font-semibold'
                  : 'text-slate-600 border-transparent'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
