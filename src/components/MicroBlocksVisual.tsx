import { PinConfig } from '../data/hardware';
import { CHRISTMAS_MELODIES } from '../data/melodies';
import { TranslationPack } from '../i18n/translations';

interface MicroBlocksVisualProps {
  pins: PinConfig;
  delayMs: number;
  activeMode: 1 | 2 | 3;
  isPlaying: boolean;
  isButtonPressed: boolean;
  t: TranslationPack;
}

/* Authentic MicroBlocks Category Palette:
 * Mes blocs (My Blocks): #558BD4 (pale blue)
 * Contrôle (Control):    #D99B16 (gold-yellow)
 * Broches (Pins):        #198A9C (teal-blue)
 * Variables:             #E67A1E (orange)
 * Opérateurs (Operators):#4EA832 (green)
 */
const MB = {
  myBlocks: '#558BD4',
  myBlocksBorder: '#3E6FB5',
  control: '#D99B16',
  controlBorder: '#B47D0B',
  pins: '#198A9C',
  pinsBorder: '#116B7A',
  variables: '#E67A1E',
  variablesBorder: '#BD5D0D',
  operators: '#4EA832',
  operatorsBorder: '#3A8224',
};

function VarReporter({ name }: { name: string }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold text-white font-mono shadow-xs"
      style={{ backgroundColor: MB.variables, border: `1px solid ${MB.variablesBorder}` }}
    >
      {name}
    </span>
  );
}

function ValueSlot({ value, mono = true }: { value: string | number; mono?: boolean }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full bg-white text-slate-900 text-[11px] font-semibold border border-black/15 max-w-[180px] truncate ${
        mono ? 'font-mono' : ''
      }`}
    >
      {value}
    </span>
  );
}

function SetVariableBlock({
  setLabel,
  toLabel,
  varName,
  value,
  reporter,
}: {
  setLabel: string;
  toLabel: string;
  varName: string;
  value?: string | number;
  reporter?: React.ReactNode;
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white shadow-xs"
      style={{ backgroundColor: MB.variables, border: `1px solid ${MB.variablesBorder}` }}
    >
      <span>{setLabel}</span>
      <span className="px-2 py-0.5 rounded bg-black/15 font-mono text-[11px]">{varName}</span>
      <span>{toLabel}</span>
      {reporter ?? <ValueSlot value={value ?? ''} />}
    </div>
  );
}

export function MicroBlocksVisual({
  pins,
  delayMs,
  activeMode,
  isPlaying,
  isButtonPressed,
  t,
}: MicroBlocksVisualProps) {
  const b = t.blocks;

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">{b.title}</h2>
          <p className="text-sm text-slate-600 mt-1">{b.subtitle}</p>
        </div>

        {/* Authentic MicroBlocks Palette Legend (unboxed inline dots + labels) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-700">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: MB.myBlocks }} />
            {b.legend.myBlocks}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: MB.control }} />
            {b.legend.control}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: MB.pins }} />
            {b.legend.pins}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: MB.variables }} />
            {b.legend.variables}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: MB.operators }} />
            {b.legend.operators}
          </span>
        </div>
      </div>

      {/* MicroBlocks Workspace Canvas (LTR for authentic code-block reading clarity) */}
      <div
        dir="ltr"
        className="mt-5 grid grid-cols-1 xl:grid-cols-12 gap-6 bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 overflow-x-auto"
      >
        {/* Column 1: Main Script (whenStarted + distinct variable assignments + forever loop) */}
        <div className="xl:col-span-7 flex flex-col gap-0.5 min-w-[300px]">
          {/* Hat Block: when started */}
          <div
            className="inline-flex self-start items-center gap-2 px-4 py-2 rounded-t-2xl rounded-br-lg text-xs font-bold text-white shadow-xs"
            style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
          >
            <span>▶</span>
            <span>{b.whenStarted}</span>
          </div>

          {/* Distinct assignment block for EACH variable */}
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="pinBouton"
            value={pins.pinBouton}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="pinPotentiometre"
            value={pins.pinPotentiometre}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="pinBuzzer"
            value={pins.pinBuzzer}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="mode"
            value={1}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="delai"
            value={delayMs}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="valeurPot"
            value={0}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="melodie1"
            value={CHRISTMAS_MELODIES[0].rtttl}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="melodie2"
            value={CHRISTMAS_MELODIES[1].rtttl}
          />
          <SetVariableBlock
            setLabel={b.setVar}
            toLabel={b.toVal}
            varName="melodie3"
            value={CHRISTMAS_MELODIES[2].rtttl}
          />

          {/* Attach Buzzer Block (My Blocks / Library blue #558BD4) */}
          <div
            className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white shadow-xs"
            style={{ backgroundColor: MB.myBlocks, border: `1px solid ${MB.myBlocksBorder}` }}
          >
            <span>{b.attachBuzzer}</span>
            <VarReporter name="pinBuzzer" />
          </div>

          {/* Forever C-Block (Control gold-yellow) */}
          <div
            className="rounded-md overflow-hidden shadow-xs"
            style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
          >
            <div className="px-3 py-1.5 text-xs font-bold text-white">{b.forever}</div>
            <div className="ms-4 me-1.5 mb-1.5 p-2 bg-slate-50/95 rounded-md flex flex-col gap-1">
              {/* Read analog potentiometer */}
              <SetVariableBlock
                setLabel={b.setVar}
                toLabel={b.toVal}
                varName="valeurPot"
                reporter={
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                    style={{ backgroundColor: MB.pins, border: `1px solid ${MB.pinsBorder}` }}
                  >
                    <span>{b.readAnalogPin}</span>
                    <VarReporter name="pinPotentiometre" />
                  </span>
                }
              />

              {/* Call custom block choisirMode */}
              <div
                className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white"
                style={{ backgroundColor: MB.myBlocks, border: `1px solid ${MB.myBlocksBorder}` }}
              >
                <span>{b.chooseModeCall}</span>
                <VarReporter name="valeurPot" />
              </div>

              {/* Conditional Block: if not (read pin [pinBouton] pull-up) then */}
              <div
                className={`rounded-md overflow-hidden transition-shadow ${
                  isButtonPressed || isPlaying ? 'ring-2 ring-teal-600 ring-offset-1' : ''
                }`}
                style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
              >
                <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white">
                  <span>{b.ifWord}</span>
                  {/* Operator: not (...) */}
                  <span
                    className="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                    style={{
                      backgroundColor: MB.operators,
                      border: `1px solid ${MB.operatorsBorder}`,
                    }}
                  >
                    <span>{b.notWord}</span>
                    {/* Pins block: digitalReadOp pinBouton true */}
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold text-white"
                      style={{ backgroundColor: MB.pins, border: `1px solid ${MB.pinsBorder}` }}
                    >
                      <span>{b.readPinPullUp}</span>
                      <VarReporter name="pinBouton" />
                      <span className="px-1.5 py-0.2 rounded bg-black/20 font-mono text-[10px]">
                        pull-up
                      </span>
                    </span>
                  </span>
                  <span>{b.thenWord}</span>
                </div>

                <div className="ms-4 me-1.5 mb-1.5 p-2 bg-slate-50/95 rounded-md flex flex-col gap-1">
                  {/* Call custom block jouerMelodie */}
                  <div
                    className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white"
                    style={{ backgroundColor: MB.myBlocks, border: `1px solid ${MB.myBlocksBorder}` }}
                  >
                    <span>{b.playMelodyCall}</span>
                    <VarReporter name="mode" />
                  </div>
                  {/* Wait delai ms */}
                  <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white"
                    style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
                  >
                    <span>{b.waitMs}</span>
                    <VarReporter name="delai" />
                    <span>ms</span>
                  </div>
                </div>
              </div>

              {/* Small loop wait 20 ms */}
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white"
                style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
              >
                <span>{b.waitMs}</span>
                <ValueSlot value={20} />
                <span>ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Custom Blocks (Mes blocs in #558BD4) */}
        <div className="xl:col-span-5 flex flex-col gap-5 min-w-[280px]">
          {/* Custom Block 1: definir choisirMode v */}
          <div className="flex flex-col gap-0.5">
            <div
              className="inline-flex self-start items-center gap-2 px-4 py-2 rounded-t-2xl rounded-br-lg text-xs font-bold text-white shadow-xs"
              style={{ backgroundColor: MB.myBlocks, border: `1px solid ${MB.myBlocksBorder}` }}
            >
              <span>{b.defineBlock}</span>
              <span>{b.chooseModeCall}</span>
              <span className="px-2 py-0.5 rounded-full bg-white/25 font-mono text-[11px]">v</span>
            </div>

            {/* If v < 341 then mode = 1 else if v < 683 then mode = 2 else mode = 3 */}
            <div
              className="rounded-md overflow-hidden shadow-xs"
              style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
            >
              <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white">
                <span>{b.ifWord}</span>
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                  style={{ backgroundColor: MB.operators, border: `1px solid ${MB.operatorsBorder}` }}
                >
                  <VarReporter name="v" />
                  <span>&lt;</span>
                  <ValueSlot value={341} />
                </span>
                <span>{b.thenWord}</span>
              </div>
              <div className="ms-4 me-1.5 p-1.5 bg-slate-50/95 rounded-md">
                <div className={activeMode === 1 ? 'ring-2 ring-rose-600 rounded-md' : ''}>
                  <SetVariableBlock setLabel={b.setVar} toLabel={b.toVal} varName="mode" value={1} />
                </div>
              </div>
              <div className="px-3 py-1 text-xs font-bold text-white">{b.elseWord}</div>
              <div className="ms-4 me-1.5 mb-1.5 p-1.5 bg-slate-50/95 rounded-md">
                <div
                  className="rounded-md overflow-hidden"
                  style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
                >
                  <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white">
                    <span>{b.ifWord}</span>
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                      style={{
                        backgroundColor: MB.operators,
                        border: `1px solid ${MB.operatorsBorder}`,
                      }}
                    >
                      <VarReporter name="v" />
                      <span>&lt;</span>
                      <ValueSlot value={683} />
                    </span>
                    <span>{b.thenWord}</span>
                  </div>
                  <div className="ms-4 me-1.5 p-1.5 bg-slate-50/95 rounded-md">
                    <div className={activeMode === 2 ? 'ring-2 ring-teal-700 rounded-md' : ''}>
                      <SetVariableBlock
                        setLabel={b.setVar}
                        toLabel={b.toVal}
                        varName="mode"
                        value={2}
                      />
                    </div>
                  </div>
                  <div className="px-3 py-1 text-xs font-bold text-white">{b.elseWord}</div>
                  <div className="ms-4 me-1.5 mb-1.5 p-1.5 bg-slate-50/95 rounded-md">
                    <div className={activeMode === 3 ? 'ring-2 ring-blue-700 rounded-md' : ''}>
                      <SetVariableBlock
                        setLabel={b.setVar}
                        toLabel={b.toVal}
                        varName="mode"
                        value={3}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Custom Block 2: definir jouerMelodie m */}
          <div className="flex flex-col gap-0.5">
            <div
              className="inline-flex self-start items-center gap-2 px-4 py-2 rounded-t-2xl rounded-br-lg text-xs font-bold text-white shadow-xs"
              style={{ backgroundColor: MB.myBlocks, border: `1px solid ${MB.myBlocksBorder}` }}
            >
              <span>{b.defineBlock}</span>
              <span>{b.playMelodyCall}</span>
              <span className="px-2 py-0.5 rounded-full bg-white/25 font-mono text-[11px]">m</span>
            </div>

            {([1, 2, 3] as const).map((mNum) => {
              const isSelectedAndPlaying = isPlaying && activeMode === mNum;
              return (
                <div
                  key={mNum}
                  className={`rounded-md overflow-hidden shadow-xs transition-shadow ${
                    isSelectedAndPlaying ? 'ring-2 ring-teal-700 ring-offset-1' : ''
                  }`}
                  style={{ backgroundColor: MB.control, border: `1px solid ${MB.controlBorder}` }}
                >
                  <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white">
                    <span>{b.ifWord}</span>
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white"
                      style={{
                        backgroundColor: MB.operators,
                        border: `1px solid ${MB.operatorsBorder}`,
                      }}
                    >
                      <VarReporter name="m" />
                      <span>=</span>
                      <ValueSlot value={mNum} />
                    </span>
                    <span>{b.thenWord}</span>
                  </div>
                  <div className="ms-4 me-1.5 mb-1.5 p-1.5 bg-slate-50/95 rounded-md">
                    <div
                      className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-white"
                      style={{
                        backgroundColor: MB.myBlocks,
                        border: `1px solid ${MB.myBlocksBorder}`,
                      }}
                    >
                      <span>{b.playRingtone}</span>
                      <VarReporter name={`melodie${mNum}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
