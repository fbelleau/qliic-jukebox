import { useEffect, useState } from 'react';
import { GuidePage } from './components/GuidePage';
import { Navbar, PageTab } from './components/Navbar';
import { StudioPage } from './components/StudioPage';
import { WiringPage } from './components/WiringPage';
import { BOARDS, BoardId, PinConfig } from './data/hardware';
import { Lang, LANGUAGES, TRANSLATIONS } from './i18n/translations';

const LANG_STORAGE_KEY = 'qliic-jukebox-lang-v1';

function getInitialLang(): Lang {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang') as Lang | null;
    if (paramLang && LANGUAGES.some((l) => l.code === paramLang)) {
      return paramLang;
    }
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as Lang | null;
      if (saved && LANGUAGES.some((l) => l.code === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
  }
  return 'fr';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('studio');
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [boardId, setBoardId] = useState<BoardId>('esp32');
  const [pins, setPins] = useState<PinConfig>(BOARDS.esp32.defaultPins);
  const [delayMs, setDelayMs] = useState<number>(150);

  const t = TRANSLATIONS[lang];
  const langMeta = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // Sync HTML lang, dir (RTL support for Arabic), and persist choice
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = langMeta.dir;
    document.title = t.brandTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, langMeta.dir, t.brandTitle]);

  const handleChangeBoard = (nextBoard: BoardId) => {
    setBoardId(nextBoard);
    setPins({ ...BOARDS[nextBoard].defaultPins });
  };

  const handleResetPins = () => {
    setPins({ ...BOARDS[boardId].defaultPins });
    setDelayMs(150);
  };

  return (
    <div
      dir={langMeta.dir}
      className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900"
    >
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        lang={lang}
        onChangeLang={setLang}
        t={t}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === 'studio' && (
          <StudioPage
            lang={lang}
            t={t}
            boardId={boardId}
            onChangeBoard={handleChangeBoard}
            pins={pins}
            onChangePins={setPins}
            onResetPins={handleResetPins}
            delayMs={delayMs}
            onChangeDelayMs={setDelayMs}
          />
        )}

        {activeTab === 'wiring' && (
          <WiringPage
            lang={lang}
            t={t}
            boardId={boardId}
            onChangeBoard={handleChangeBoard}
            pins={pins}
          />
        )}

        {activeTab === 'guide' && <GuidePage t={t} />}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>{t.footer.credit}</span>
          <span>{t.footer.note}</span>
        </div>
      </footer>
    </div>
  );
}
