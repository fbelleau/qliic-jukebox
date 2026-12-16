import {
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BOARDS,
  BoardId,
  modeToDefaultPot,
  PinConfig,
  potToMode,
} from '../data/hardware';
import { CHRISTMAS_MELODIES, getMelodyByMode } from '../data/melodies';
import { SVG_LABELS } from '../i18n/svgLabels';
import { Lang, TranslationPack } from '../i18n/translations';
import { buzzerAudio } from '../utils/buzzerAudio';
import { generateUbpCode } from '../utils/ubpGenerator';
import { MicroBlocksVisual } from './MicroBlocksVisual';
import { SimulatorBoardSVG } from './SimulatorBoardSVG';
import { UbpCodePanel } from './UbpCodePanel';

interface StudioPageProps {
  lang: Lang;
  t: TranslationPack;
  boardId: BoardId;
  onChangeBoard: (board: BoardId) => void;
  pins: PinConfig;
  onChangePins: (pins: PinConfig) => void;
  onResetPins: () => void;
  delayMs: number;
  onChangeDelayMs: (ms: number) => void;
}

export function StudioPage({
  lang,
  t,
  boardId,
  onChangeBoard,
  pins,
  onChangePins,
  onResetPins,
  delayMs,
  onChangeDelayMs,
}: StudioPageProps) {
  const [potValue, setPotValue] = useState<number>(170);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [noteIndex, setNoteIndex] = useState<number>(-1);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [isButtonPressed, setIsButtonPressed] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);

  const timerRef = useRef<number | null>(null);
  const buttonResetRef = useRef<number | null>(null);

  const activeMode = potToMode(potValue);
  const currentMelody = getMelodyByMode(activeMode);
  const activeNote =
    noteIndex >= 0 && noteIndex < currentMelody.notes.length
      ? currentMelody.notes[noteIndex]
      : null;

  const ubpCode = useMemo(
    () => generateUbpCode(pins, delayMs),
    [pins, delayMs]
  );

  // Clean up audio & timers on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (buttonResetRef.current) window.clearTimeout(buttonResetRef.current);
      buzzerAudio.stop();
    };
  }, []);

  // Playback engine: steps through RTTTL notes in real time
  useEffect(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!isPlaying || isPaused) {
      buzzerAudio.stop();
      return;
    }

    const melody = getMelodyByMode(activeMode);
    if (noteIndex < 0 || noteIndex >= melody.notes.length) {
      setIsPlaying(false);
      setNoteIndex(-1);
      buzzerAudio.stop();
      return;
    }

    const note = melody.notes[noteIndex];
    const scaledDuration = Math.max(
      55,
      Math.round(note.durationMs / speedMultiplier)
    );

    if (note.frequency > 0) {
      buzzerAudio.playTone(note.frequency, scaledDuration * 0.9);
    } else {
      buzzerAudio.stop();
    }

    timerRef.current = window.setTimeout(() => {
      if (noteIndex + 1 < melody.notes.length) {
        setNoteIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
        setIsPaused(false);
        setNoteIndex(-1);
        buzzerAudio.stop();
      }
    }, scaledDuration);

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [isPlaying, isPaused, noteIndex, activeMode, speedMultiplier]);

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    buzzerAudio.setMuted(next);
  };

  const handleTriggerButton = () => {
    buzzerAudio.playClickSound();
    setIsButtonPressed(true);
    if (buttonResetRef.current) window.clearTimeout(buttonResetRef.current);
    buttonResetRef.current = window.setTimeout(() => {
      setIsButtonPressed(false);
    }, Math.max(180, Math.min(450, delayMs)));

    // Start playing selected mode's ringtone from note 0
    setIsPaused(false);
    setNoteIndex(0);
    setIsPlaying(true);
  };

  const handlePlayOrResume = () => {
    if (isPlaying && !isPaused) return;
    if (isPaused && noteIndex >= 0) {
      setIsPaused(false);
      setIsPlaying(true);
    } else {
      setNoteIndex(0);
      setIsPaused(false);
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (isPlaying && !isPaused) {
      setIsPaused(true);
      buzzerAudio.stop();
    }
  };

  const handleStep = () => {
    const melody = getMelodyByMode(activeMode);
    const nextIdx = noteIndex + 1 < melody.notes.length ? noteIndex + 1 : 0;
    setIsPlaying(true);
    setIsPaused(true);
    setNoteIndex(nextIdx);
    const note = melody.notes[nextIdx];
    if (note && note.frequency > 0) {
      buzzerAudio.playTone(note.frequency, Math.min(320, note.durationMs));
    }
  };

  const handleResetSim = () => {
    setIsPlaying(false);
    setIsPaused(false);
    setNoteIndex(-1);
    setIsButtonPressed(false);
    buzzerAudio.stop();
  };

  const handleSelectMode = (targetMode: 1 | 2 | 3) => {
    setPotValue(modeToDefaultPot(targetMode));
    if (isPlaying) {
      setNoteIndex(0);
    }
  };

  const handlePotSliderChange = (nextVal: number) => {
    const prevMode = potToMode(potValue);
    const nextMode = potToMode(nextVal);
    setPotValue(nextVal);
    if (prevMode !== nextMode && isPlaying) {
      setNoteIndex(0);
    }
  };

  const board = BOARDS[boardId];
  const progressPercent =
    noteIndex >= 0 && currentMelody.notes.length > 0
      ? Math.round(((noteIndex + 1) / currentMelody.notes.length) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* 1. Pedagogical Header (~200 words, 4 structured parts for a 12-year-old) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-teal-800">
            {t.intro.metaLine}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5 tracking-tight">
            {t.intro.heading}
          </h1>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 pt-5 border-t border-slate-100">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {t.intro.parts.projectTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-1">
              {t.intro.parts.projectBody}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {t.intro.parts.circuitTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-1">
              {t.intro.parts.circuitBody}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              {t.intro.parts.experimentTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed mt-1">
              {t.intro.parts.experimentBody}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold text-teal-800">
              {t.intro.parts.motivationTitle}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mt-1 font-medium">
              {t.intro.parts.motivationBody}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Two-Zone Interactive Real-Time Simulator */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              {t.simulator.title}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {t.simulator.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleMute}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer ${
              muted
                ? 'bg-slate-100 text-slate-600 border-slate-200'
                : 'bg-teal-50 text-teal-800 border-teal-200 hover:bg-teal-100'
            }`}
          >
            {muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{muted ? t.actions.soundOff : t.actions.soundOn}</span>
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Zone (Interactive SVG Stage — ~65% width) */}
          <div className="lg:col-span-8 space-y-4">
            <SimulatorBoardSVG
              boardId={boardId}
              pins={pins}
              potValue={potValue}
              mode={activeMode}
              isButtonPressed={isButtonPressed}
              isPlaying={isPlaying && !isPaused}
              activeNote={activeNote}
              onPressButton={handleTriggerButton}
              onSelectMode={handleSelectMode}
              labels={{
                potentiometer: SVG_LABELS[lang].potShort,
                button: SVG_LABELS[lang].buttonShort,
                buzzer: SVG_LABELS[lang].buzzerShort,
                mode: SVG_LABELS[lang].modeShort,
                playBtn: SVG_LABELS[lang].playBtnShort,
                clickToPlay: t.actions.pressButton,
              }}
            />

            {/* Live Musical Readout Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500">
                  {t.simulator.modeLabel}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                  {activeMode} / 3
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500">
                  {t.simulator.noteLabel}
                </div>
                <div className="text-sm font-bold font-mono text-teal-800 mt-0.5 tabular-nums">
                  {isPlaying && activeNote ? activeNote.pitch : '—'}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500">
                  {t.simulator.frequencyLabel}
                </div>
                <div className="text-sm font-bold font-mono text-slate-900 mt-0.5 tabular-nums">
                  {isPlaying && activeNote && activeNote.frequency > 0
                    ? `${Math.round(activeNote.frequency)} Hz`
                    : '0 Hz'}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
                <div className="text-xs text-slate-500">
                  {t.simulator.progressLabel}
                </div>
                <div className="text-sm font-bold font-mono text-slate-900 mt-0.5 tabular-nums">
                  {noteIndex >= 0
                    ? `${noteIndex + 1} / ${currentMelody.notes.length}`
                    : `0 / ${currentMelody.notes.length}`}
                </div>
              </div>
            </div>

            {/* Linear Progress Strip */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span className="font-medium truncate">
                  {currentMelody.names[lang]}
                </span>
                <span className="font-mono tabular-nums text-slate-500 shrink-0 ms-2">
                  {isPlaying && !isPaused
                    ? t.simulator.playingState
                    : isPaused
                    ? t.simulator.pausedState
                    : t.simulator.idleState}{' '}
                  · {progressPercent}%
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-700 transition-all duration-150"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Zone (Control Deck — ~35% width) */}
          <div className="lg:col-span-4 space-y-5 bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5">
            {/* Primary Physical Trigger: Clickable Push Button */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 mb-2">
                <span>{t.simulator.buttonLabel}</span>
                <span className="font-mono tabular-nums text-slate-700">
                  {isButtonPressed
                    ? t.simulator.pullUpPressed
                    : t.simulator.pullUpReleased}
                </span>
              </div>
              <button
                type="button"
                onClick={handleTriggerButton}
                className={`w-full py-3 px-4 rounded-lg text-sm font-bold text-white transition-transform active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
                  isButtonPressed
                    ? 'bg-rose-800'
                    : 'bg-rose-700 hover:bg-rose-800'
                }`}
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{t.actions.pressButton}</span>
              </button>
              <p className="text-xs text-slate-500 mt-1.5">
                {t.simulator.buttonHint}
              </p>
            </div>

            {/* Playback Transport Controls */}
            <div className="grid grid-cols-4 gap-1.5 pt-3 border-t border-slate-200/80">
              <button
                type="button"
                onClick={handlePlayOrResume}
                className={`flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  isPlaying && !isPaused
                    ? 'bg-teal-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="truncate">{t.actions.play}</span>
              </button>
              <button
                type="button"
                onClick={handlePause}
                disabled={!isPlaying || isPaused}
                className="flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-lg text-[11px] font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="truncate">{t.actions.pause}</span>
              </button>
              <button
                type="button"
                onClick={handleStep}
                className="flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-lg text-[11px] font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="truncate">{t.actions.step}</span>
              </button>
              <button
                type="button"
                onClick={handleResetSim}
                className="flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-lg text-[11px] font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="truncate">{t.actions.reset}</span>
              </button>
            </div>

            {/* Potentiometer Slider (0 - 1023) */}
            <div className="pt-3 border-t border-slate-200/80">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-2">
                <label htmlFor="pot-slider">{t.simulator.potentiometerLabel}</label>
                <span className="font-mono font-semibold text-teal-800 tabular-nums">
                  {potValue} / 1023
                </span>
              </div>
              <input
                id="pot-slider"
                type="range"
                min={0}
                max={1023}
                step={1}
                value={potValue}
                onChange={(e) => handlePotSliderChange(Number(e.target.value))}
                className="w-full lab-slider"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1 tabular-nums">
                <span>0 ({SVG_LABELS[lang].modeAbbr}1)</span>
                <span>341 ({SVG_LABELS[lang].modeAbbr}2)</span>
                <span>683 ({SVG_LABELS[lang].modeAbbr}3)</span>
                <span>1023</span>
              </div>
            </div>

            {/* Mode Selector (3 Christmas Ringtone Melodies) */}
            <div className="pt-3 border-t border-slate-200/80 space-y-2">
              <div className="text-xs font-medium text-slate-700">
                {t.simulator.selectedMelody}
              </div>
              <div className="space-y-1.5">
                {CHRISTMAS_MELODIES.map((melody) => {
                  const selected = activeMode === melody.mode;
                  return (
                    <button
                      key={melody.id}
                      type="button"
                      onClick={() => handleSelectMode(melody.mode)}
                      className={`w-full text-start px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        selected
                          ? 'bg-white border-teal-700 text-slate-900 font-semibold shadow-xs'
                          : 'bg-white/60 border-slate-200 text-slate-600 hover:bg-white'
                      }`}
                    >
                      <span className="truncate">
                        {melody.mode}. {melody.names[lang]}
                      </span>
                      <span className="font-mono text-[10px] text-slate-500 shrink-0 tabular-nums">
                        {melody.potRangeLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Speed & Delay Sliders */}
            <div className="pt-3 border-t border-slate-200/80 space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="speed-slider">{t.simulator.speedLabel}</label>
                  <span className="font-mono tabular-nums text-slate-900">
                    {speedMultiplier.toFixed(2)}×
                  </span>
                </div>
                <input
                  id="speed-slider"
                  type="range"
                  min={0.5}
                  max={2}
                  step={0.25}
                  value={speedMultiplier}
                  onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                  <label htmlFor="delay-slider">{t.simulator.delayLabel}</label>
                  <span className="font-mono tabular-nums text-slate-900">
                    {delayMs} ms
                  </span>
                </div>
                <input
                  id="delay-slider"
                  type="range"
                  min={50}
                  max={500}
                  step={25}
                  value={delayMs}
                  onChange={(e) => onChangeDelayMs(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hardware Configuration (Board Selector + Custom Pin Numbers) */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {t.simulator.hardwareConfigTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              {t.simulator.hardwareConfigSub}
            </p>
          </div>
          <button
            type="button"
            onClick={onResetPins}
            className="text-xs font-semibold text-teal-800 hover:text-teal-900 underline underline-offset-4 cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            {t.actions.resetPins}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
          {/* Board Segmented Selector */}
          <div className="lg:col-span-5">
            <div className="text-xs font-semibold text-slate-700 mb-2">
              {t.simulator.boardLabel}
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
              {(['esp32', 'pico', 'microbit'] as BoardId[]).map((id) => {
                const active = boardId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeBoard(id)}
                    className={`py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {BOARDS[id].shortName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3 Pin Selectors */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block">
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.simulator.pinButtonLabel}
              </span>
              <select
                value={pins.pinBouton}
                onChange={(e) =>
                  onChangePins({ ...pins, pinBouton: Number(e.target.value) })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-mono text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-700"
              >
                {board.validDigitalPins.map((p) => (
                  <option key={p} value={p}>
                    {board.pinPrefix}
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.simulator.pinPotLabel}
              </span>
              <select
                value={pins.pinPotentiometre}
                onChange={(e) =>
                  onChangePins({
                    ...pins,
                    pinPotentiometre: Number(e.target.value),
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-mono text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-700"
              >
                {board.validAnalogPins.map((p) => (
                  <option key={p} value={p}>
                    {board.pinPrefix}
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.simulator.pinBuzzerLabel}
              </span>
              <select
                value={pins.pinBuzzer}
                onChange={(e) =>
                  onChangePins({ ...pins, pinBuzzer: Number(e.target.value) })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-mono text-slate-900 focus-visible:outline-2 focus-visible:outline-teal-700"
              >
                {board.validBuzzerPins.map((p) => (
                  <option key={p} value={p}>
                    {board.pinPrefix}
                    {p}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* 4 & 5. Side-by-side: Visual MicroBlocks (left) + .ubp Code Panel (right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 flex flex-col">
          <MicroBlocksVisual
            pins={pins}
            delayMs={delayMs}
            activeMode={activeMode}
            isPlaying={isPlaying && !isPaused}
            isButtonPressed={isButtonPressed}
            t={t}
          />
        </div>
        <div className="lg:col-span-6 flex flex-col">
          <UbpCodePanel ubpCode={ubpCode} lang={lang} t={t} />
        </div>
      </div>
    </div>
  );
}
