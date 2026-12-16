import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BOARDS, BoardId, PinConfig } from '../data/hardware';
import { SVG_LABELS } from '../i18n/svgLabels';
import { Lang, TranslationPack } from '../i18n/translations';

interface WiringPageProps {
  lang: Lang;
  t: TranslationPack;
  boardId: BoardId;
  onChangeBoard: (board: BoardId) => void;
  pins: PinConfig;
}

const CHECKLIST_STORAGE_KEY = 'qliic-jukebox-checklist-v1';

export function WiringPage({
  lang,
  t,
  boardId,
  onChangeBoard,
  pins,
}: WiringPageProps) {
  const svgT = SVG_LABELS[lang];
  const [checkedItems, setCheckedItems] = useState<boolean[]>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 6) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return Array(6).fill(false);
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedItems));
    } catch {
      // Ignore
    }
  }, [checkedItems]);

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const resetChecklist = () => {
    setCheckedItems(Array(t.wiring.checklistItems.length).fill(false));
  };

  const completedCount = checkedItems.filter(Boolean).length;
  const allReady = completedCount === t.wiring.checklistItems.length;
  const activeBoard = BOARDS[boardId];

  return (
    <div className="space-y-8">
      {/* Page Title */}
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {t.wiring.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              {t.wiring.subtitle}
            </p>
          </div>
          {/* Board Switcher */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
            {(['esp32', 'pico', 'microbit'] as BoardId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onChangeBoard(id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  boardId === id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {BOARDS[id].shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed ESP32 SVG Schematic with S / V / G 3-pin Dupont Connectors */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {t.wiring.schematicTitle} — {activeBoard.name}
          </h2>
          <span className="text-xs font-mono text-slate-500">
            {svgT.wiringLegendBar}
          </span>
        </div>

        <div className="mt-5 overflow-x-auto">
          <svg
            viewBox="0 0 920 460"
            className="w-full h-auto min-w-[680px]"
            role="img"
            aria-label="Detailed ESP32 wiring schematic with 3-pin Dupont connectors"
          >
            {/* Light technical drafting background */}
            <rect
              x="0"
              y="0"
              width="920"
              height="460"
              rx="14"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="1"
            />

            {/* === CENTER: ESP32 DevKit / Active Microcontroller Board === */}
            <g>
              <rect
                x="355"
                y="45"
                width="210"
                height="370"
                rx="14"
                fill="#1E293B"
                stroke="#0F172A"
                strokeWidth="2"
              />
              {/* Metal RF Shield */}
              <rect
                x="395"
                y="68"
                width="130"
                height="120"
                rx="6"
                fill="#CBD5E1"
                stroke="#94A3B8"
                strokeWidth="1.5"
              />
              <text
                x="460"
                y="124"
                textAnchor="middle"
                className="fill-slate-900 text-[13px] font-mono font-bold"
              >
                {activeBoard.name}
              </text>
              <text
                x="460"
                y="144"
                textAnchor="middle"
                className="fill-slate-600 text-[10px] font-mono"
              >
                {activeBoard.chipLabel} · {activeBoard.voltage}
              </text>

              {/* USB Port */}
              <rect
                x="430"
                y="394"
                width="60"
                height="26"
                rx="4"
                fill="#94A3B8"
                stroke="#64748B"
              />
              <text
                x="460"
                y="411"
                textAnchor="middle"
                className="fill-slate-900 text-[9px] font-mono font-bold"
              >
                USB
              </text>

              {/* Left Pin Header Rail (Potentiometer side) */}
              {/* Signal Pin (GPIO 34 / ADC) */}
              <circle cx="355" cy="145" r="6" fill="#EAB308" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x="370" y="149" className="fill-amber-300 text-[11px] font-mono font-bold">
                {activeBoard.pinPrefix}
                {pins.pinPotentiometre} (ADC)
              </text>

              {/* 3V3 Pin */}
              <circle cx="355" cy="200" r="6" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x="370" y="204" className="fill-rose-400 text-[11px] font-mono font-bold">
                3V3
              </text>

              {/* GND Pin (left) */}
              <circle cx="355" cy="255" r="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x="370" y="259" className="fill-slate-300 text-[11px] font-mono font-bold">
                GND
              </text>

              {/* Right Pin Header Rail (Buzzer + Button side) */}
              {/* Buzzer Signal (GPIO 4) */}
              <circle cx="565" cy="115" r="6" fill="#EAB308" stroke="#FFFFFF" strokeWidth="1.5" />
              <text
                x="550"
                y="119"
                textAnchor="end"
                className="fill-amber-300 text-[11px] font-mono font-bold"
              >
                {activeBoard.pinPrefix}
                {pins.pinBuzzer}
              </text>

              {/* Buzzer GND */}
              <circle cx="565" cy="165" r="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
              <text
                x="550"
                y="169"
                textAnchor="end"
                className="fill-slate-300 text-[11px] font-mono font-bold"
              >
                GND
              </text>

              {/* Button Signal (GPIO 13 Pull-up) */}
              <circle cx="565" cy="285" r="6" fill="#EAB308" stroke="#FFFFFF" strokeWidth="1.5" />
              <text
                x="550"
                y="289"
                textAnchor="end"
                className="fill-amber-300 text-[11px] font-mono font-bold"
              >
                {activeBoard.pinPrefix}
                {pins.pinBouton}
              </text>

              {/* Button GND */}
              <circle cx="565" cy="335" r="6" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.5" />
              <text
                x="550"
                y="339"
                textAnchor="end"
                className="fill-slate-300 text-[11px] font-mono font-bold"
              >
                GND
              </text>
            </g>

            {/* === LEFT MODULE: POTENTIOMETER (3-wire Dupont yellow / green / blue) === */}
            <g>
              {/* Wires */}
              {/* S Yellow Wire -> Yellow pin */}
              <path
                d="M 228 160 C 280 160, 292 145, 349 145"
                fill="none"
                stroke="#854D0E"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 228 160 C 280 160, 292 145, 349 145"
                fill="none"
                stroke="#FACC15"
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              {/* V 3V3 Green Wire -> Red pin */}
              <path
                d="M 228 200 C 280 200, 292 200, 349 200"
                fill="none"
                stroke="#16A34A"
                strokeWidth="4.8"
                strokeLinecap="round"
              />
              {/* G Blue Wire -> Black pin */}
              <path
                d="M 228 240 C 280 240, 292 255, 349 255"
                fill="none"
                stroke="#2563EB"
                strokeWidth="4.8"
                strokeLinecap="round"
              />

              {/* Module Box */}
              <rect
                x="28"
                y="112"
                width="172"
                height="180"
                rx="12"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
              <text
                x="114"
                y="138"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-bold"
              >
                {svgT.potModuleTitle}
              </text>
              <circle cx="96" cy="206" r="34" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="96" cy="206" r="22" fill="#1E293B" />
              <line x1="96" y1="206" x2="110" y2="192" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
              <text x="96" y="264" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                {svgT.potModuleSub}
              </text>

              {/* 3-Pin Dupont Housing on right of Potentiometer */}
              <rect x="196" y="146" width="32" height="108" rx="4" fill="#334155" />
              <circle cx="212" cy="160" r="6" fill="#EAB308" />
              <text x="184" y="164" textAnchor="end" className="fill-amber-700 text-[10px] font-mono font-bold">
                S
              </text>
              <circle cx="212" cy="200" r="6" fill="#DC2626" />
              <text x="184" y="204" textAnchor="end" className="fill-red-600 text-[10px] font-mono font-bold">
                V 3V3
              </text>
              <circle cx="212" cy="240" r="6" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
              <text x="184" y="244" textAnchor="end" className="fill-slate-900 text-[10px] font-mono font-bold">
                G
              </text>
            </g>

            {/* === TOP-RIGHT MODULE: PIEZO BUZZER (2-wire in 3-pin Dupont, V = NC) === */}
            <g>
              {/* S White Wire */}
              <path
                d="M 571 115 C 625 115, 640 106, 692 106"
                fill="none"
                stroke="#475569"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 571 115 C 625 115, 640 106, 692 106"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* G Black Wire */}
              <path
                d="M 571 165 C 625 165, 640 176, 692 176"
                fill="none"
                stroke="#0F172A"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              {/* NC dashed label on center pin */}
              <text x="678" y="145" textAnchor="end" className="fill-red-600 text-[10px] font-mono font-bold">
                V 3V3 (NC)
              </text>

              {/* Module Box */}
              <rect
                x="720"
                y="62"
                width="172"
                height="156"
                rx="12"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
              <text
                x="806"
                y="88"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-bold"
              >
                {svgT.buzzerModuleTitle}
              </text>
              <circle cx="820" cy="142" r="30" fill="#0F172A" stroke="#334155" strokeWidth="2" />
              <circle cx="820" cy="142" r="9" fill="#94A3B8" />
              <text x="806" y="198" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                {svgT.buzzerModuleSub}
              </text>

              {/* 3-Pin Dupont Housing on left of Buzzer */}
              <rect x="692" y="92" width="32" height="98" rx="4" fill="#334155" />
              <circle cx="708" cy="106" r="6" fill="#EAB308" />
              <text x="734" y="110" className="fill-amber-700 text-[10px] font-mono font-bold">
                S
              </text>
              <circle cx="708" cy="141" r="5" fill="#1E293B" stroke="#DC2626" strokeWidth="2" />
              <text x="734" y="145" className="fill-red-600 text-[10px] font-mono font-bold">
                V
              </text>
              <circle cx="708" cy="176" r="6" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
              <text x="734" y="180" className="fill-slate-900 text-[10px] font-mono font-bold">
                G
              </text>
            </g>

            {/* === BOTTOM-RIGHT MODULE: PUSH BUTTON (2-wire in 3-pin Dupont, V = NC) === */}
            <g>
              {/* S White Wire */}
              <path
                d="M 571 285 C 625 285, 640 282, 692 282"
                fill="none"
                stroke="#475569"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <path
                d="M 571 285 C 625 285, 640 282, 692 282"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="4"
                strokeLinecap="round"
              />
              {/* G Black Wire */}
              <path
                d="M 571 335 C 625 335, 640 352, 692 352"
                fill="none"
                stroke="#0F172A"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              {/* NC label */}
              <text x="678" y="321" textAnchor="end" className="fill-red-600 text-[10px] font-mono font-bold">
                V 3V3 (NC)
              </text>

              {/* Module Box */}
              <rect
                x="720"
                y="244"
                width="172"
                height="156"
                rx="12"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1.5"
              />
              <text
                x="806"
                y="270"
                textAnchor="middle"
                className="fill-slate-900 text-[12px] font-bold"
              >
                {svgT.buttonModuleTitle}
              </text>
              <rect x="790" y="288" width="58" height="58" rx="10" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
              <circle cx="819" cy="317" r="19" fill="#BE123C" stroke="#881337" strokeWidth="2" />
              <text x="806" y="376" textAnchor="middle" className="fill-slate-600 text-[10px] font-mono">
                {svgT.buttonModuleSub}
              </text>

              {/* 3-Pin Dupont Housing on left of Button */}
              <rect x="692" y="268" width="32" height="98" rx="4" fill="#334155" />
              <circle cx="708" cy="282" r="6" fill="#EAB308" />
              <text x="734" y="286" className="fill-amber-700 text-[10px] font-mono font-bold">
                S
              </text>
              <circle cx="708" cy="317" r="5" fill="#1E293B" stroke="#DC2626" strokeWidth="2" />
              <text x="734" y="321" className="fill-red-600 text-[10px] font-mono font-bold">
                V
              </text>
              <circle cx="708" cy="352" r="6" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
              <text x="734" y="356" className="fill-slate-900 text-[10px] font-mono font-bold">
                G
              </text>
            </g>
          </svg>
        </div>
      </section>

      {/* Close-Up Zoom on 3-Pin Dupont Connector (S / V / G) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="pb-4 border-b border-slate-100">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {t.wiring.dupontZoomTitle}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {t.wiring.dupontZoomSubtitle}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Zoom 1: 2-wire Dupont in 3-pin housing (Button & Buzzer) */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <svg viewBox="0 0 420 190" className="w-full h-auto" role="img" aria-label={t.wiring.twoWireCaption}>
              {/* 3-Pin Black Plastic Housing */}
              <rect x="40" y="35" width="130" height="120" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
              {/* Pin S (Yellow) */}
              <rect x="56" y="50" width="22" height="22" rx="3" fill="#EAB308" />
              <text x="95" y="66" className="fill-amber-300 text-[13px] font-mono font-bold">{svgT.signalPinLabel}</text>
              {/* White Wire out of S */}
              <path d="M 170 61 L 335 61" stroke="#475569" strokeWidth="12" strokeLinecap="round" />
              <path d="M 170 61 L 335 61" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
              <text x="345" y="65" className="fill-slate-800 text-[11px] font-mono font-semibold">{svgT.whiteWire}</text>

              {/* Pin V 3V3 (Red text, NC - no wire!) */}
              <rect x="56" y="84" width="22" height="22" rx="3" fill="#334155" stroke="#DC2626" strokeWidth="2" />
              <text x="95" y="100" className="fill-red-500 text-[13px] font-mono font-bold">V 3V3</text>
              <line x1="176" y1="95" x2="285" y2="95" stroke="#DC2626" strokeWidth="2" strokeDasharray="5 5" />
              <text x="295" y="99" className="fill-red-600 text-[12px] font-mono font-bold">{svgT.ncNoWire}</text>

              {/* Pin G (Black) */}
              <rect x="56" y="118" width="22" height="22" rx="3" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="95" y="134" className="fill-slate-300 text-[13px] font-mono font-bold">{svgT.gndPinLabel}</text>
              {/* Black Wire out of G */}
              <path d="M 170 129 L 335 129" stroke="#0F172A" strokeWidth="9" strokeLinecap="round" />
              <text x="345" y="133" className="fill-slate-800 text-[11px] font-mono font-semibold">{svgT.blackWire}</text>
            </svg>
            <p className="text-xs font-medium text-slate-700 mt-2">
              {t.wiring.twoWireCaption}
            </p>
          </div>

          {/* Zoom 2: 3-wire Dupont in 3-pin housing (Potentiometer: Yellow / Green / Blue) */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <svg viewBox="0 0 420 190" className="w-full h-auto" role="img" aria-label={t.wiring.threeWireCaption}>
              <rect x="40" y="35" width="130" height="120" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
              {/* Pin S (Yellow pin) -> Yellow wire */}
              <rect x="56" y="50" width="22" height="22" rx="3" fill="#EAB308" />
              <text x="95" y="66" className="fill-amber-300 text-[13px] font-mono font-bold">{svgT.signalPinLabel}</text>
              <path d="M 170 61 L 335 61" stroke="#854D0E" strokeWidth="12" strokeLinecap="round" />
              <path d="M 170 61 L 335 61" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" />
              <text x="345" y="65" className="fill-amber-700 text-[11px] font-mono font-semibold">{svgT.yellowWire}</text>

              {/* Pin V 3V3 (Red pin) -> Green wire */}
              <rect x="56" y="84" width="22" height="22" rx="3" fill="#DC2626" />
              <text x="95" y="100" className="fill-red-400 text-[13px] font-mono font-bold">V 3V3</text>
              <path d="M 170 95 L 335 95" stroke="#16A34A" strokeWidth="9" strokeLinecap="round" />
              <text x="345" y="99" className="fill-green-700 text-[11px] font-mono font-semibold">{svgT.greenWire}</text>

              {/* Pin G (Black pin) -> Blue wire */}
              <rect x="56" y="118" width="22" height="22" rx="3" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
              <text x="95" y="134" className="fill-slate-300 text-[13px] font-mono font-bold">{svgT.gndPinLabel}</text>
              <path d="M 170 129 L 335 129" stroke="#2563EB" strokeWidth="9" strokeLinecap="round" />
              <text x="345" y="133" className="fill-blue-700 text-[11px] font-mono font-semibold">{svgT.blueWire}</text>
            </svg>
            <p className="text-xs font-medium text-slate-700 mt-2">
              {t.wiring.threeWireCaption}
            </p>
          </div>
        </div>

        {/* 3 Color Key Explanations */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
          <div className="flex items-start gap-2.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-yellow-400 border border-yellow-600 mt-0.5 shrink-0" />
            <p>{t.wiring.signalPinDesc}</p>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-red-600 mt-0.5 shrink-0" />
            <p>{t.wiring.vccPinDesc}</p>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="w-3.5 h-3.5 rounded-xs bg-slate-900 mt-0.5 shrink-0" />
            <p>{t.wiring.gndPinDesc}</p>
          </div>
        </div>
      </section>

      {/* Pin Mapping Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 pb-4 border-b border-slate-100">
          {t.wiring.pinTableTitle}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-start border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2.5 pe-4 font-semibold text-start">{t.wiring.columns.component}</th>
                <th className="py-2.5 px-3 font-semibold text-start">{t.wiring.columns.variable}</th>
                <th className="py-2.5 px-3 font-semibold text-start">{t.wiring.columns.esp32}</th>
                <th className="py-2.5 px-3 font-semibold text-start">{t.wiring.columns.pico}</th>
                <th className="py-2.5 px-3 font-semibold text-start">{t.wiring.columns.microbit}</th>
                <th className="py-2.5 px-3 font-semibold text-start">{t.wiring.columns.wires}</th>
                <th className="py-2.5 ps-3 font-semibold text-start">{t.wiring.columns.role}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 pe-4 font-semibold text-slate-900">{t.simulator.buttonLabel.split(' (')[0]}</td>
                <td className="py-3 px-3 font-mono text-orange-700">pinBouton</td>
                <td className="py-3 px-3 font-mono tabular-nums font-semibold">GPIO 13</td>
                <td className="py-3 px-3 font-mono tabular-nums">GP14</td>
                <td className="py-3 px-3 font-mono tabular-nums">P0</td>
                <td className="py-3 px-3 font-mono text-xs">{t.wiring.rows.twoWireColors}</td>
                <td className="py-3 ps-3 text-slate-600">{t.wiring.rows.buttonRole}</td>
              </tr>
              <tr>
                <td className="py-3 pe-4 font-semibold text-slate-900">{t.simulator.potentiometerLabel.split(' (')[0]}</td>
                <td className="py-3 px-3 font-mono text-orange-700">pinPotentiometre</td>
                <td className="py-3 px-3 font-mono tabular-nums font-semibold">GPIO 34</td>
                <td className="py-3 px-3 font-mono tabular-nums">GP26 (ADC0)</td>
                <td className="py-3 px-3 font-mono tabular-nums">P1</td>
                <td className="py-3 px-3 font-mono text-xs">{t.wiring.rows.threeWireColors}</td>
                <td className="py-3 ps-3 text-slate-600">{t.wiring.rows.potRole}</td>
              </tr>
              <tr>
                <td className="py-3 pe-4 font-semibold text-slate-900">{t.simulator.buzzerLabel.split(' (')[0]}</td>
                <td className="py-3 px-3 font-mono text-orange-700">pinBuzzer</td>
                <td className="py-3 px-3 font-mono tabular-nums font-semibold">GPIO 4</td>
                <td className="py-3 px-3 font-mono tabular-nums">GP15</td>
                <td className="py-3 px-3 font-mono tabular-nums">P2</td>
                <td className="py-3 px-3 font-mono text-xs">{t.wiring.rows.twoWireColors}</td>
                <td className="py-3 ps-3 text-slate-600">{t.wiring.rows.buzzerRole}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Board-Specific Tips */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 pb-4 border-b border-slate-100">
          {t.wiring.boardTipsTitle}
        </h2>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6">
          {(['esp32', 'pico', 'microbit'] as BoardId[]).map((id) => {
            const isCurrent = boardId === id;
            return (
              <div
                key={id}
                className={`p-4 rounded-xl border ${
                  isCurrent
                    ? 'bg-teal-50/40 border-teal-200'
                    : 'bg-slate-50 border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    {BOARDS[id].name}
                  </h3>
                  <span className="text-xs font-mono text-slate-500">
                    {BOARDS[id].voltage}
                  </span>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed list-disc ps-4">
                  {t.wiring.boardTips[id].map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Pre-Power Safety Checklist */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {t.wiring.checklistTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {t.wiring.checklistSub}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs font-semibold font-mono tabular-nums text-slate-700">
              {completedCount} / {t.wiring.checklistItems.length}{' '}
              {t.wiring.checklistProgress}
            </span>
            <button
              type="button"
              onClick={resetChecklist}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.actions.resetChecklist}</span>
            </button>
          </div>
        </div>

        <ul className="mt-4 divide-y divide-slate-100">
          {t.wiring.checklistItems.map((item, idx) => {
            const checked = checkedItems[idx] ?? false;
            return (
              <li key={idx} className="py-3">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleItem(idx)}
                    className="mt-0.5 w-4 h-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700 cursor-pointer"
                  />
                  <span
                    className={`text-sm leading-relaxed transition-colors ${
                      checked ? 'text-slate-400 line-through' : 'text-slate-800'
                    }`}
                  >
                    {item}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>

        {allReady && (
          <div className="mt-4 p-4 rounded-xl bg-teal-50 border border-teal-200 flex items-center gap-3 text-sm font-semibold text-teal-900">
            <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
            <span>{t.wiring.checklistReady}</span>
          </div>
        )}
      </section>
    </div>
  );
}
