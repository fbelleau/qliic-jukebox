import { BOARDS, BoardId, PinConfig } from '../data/hardware';
import { ParsedNote } from '../data/melodies';

interface SimulatorBoardSVGProps {
  boardId: BoardId;
  pins: PinConfig;
  potValue: number;
  mode: 1 | 2 | 3;
  isButtonPressed: boolean;
  isPlaying: boolean;
  activeNote: ParsedNote | null;
  onPressButton: () => void;
  onSelectMode: (mode: 1 | 2 | 3) => void;
  labels: {
    potentiometer: string;
    button: string;
    buzzer: string;
    mode: string;
    playBtn: string;
    clickToPlay: string;
  };
}

export function SimulatorBoardSVG({
  boardId,
  pins,
  potValue,
  mode,
  isButtonPressed,
  isPlaying,
  activeNote,
  onPressButton,
  onSelectMode,
  labels,
}: SimulatorBoardSVGProps) {
  const board = BOARDS[boardId];
  // Angle from -135deg (0) to +135deg (1023)
  const potAngle = -135 + (potValue / 1023) * 270;
  const isBuzzing = isPlaying && activeNote && activeNote.frequency > 0;
  const pinLabel = (num: number) => `${board.pinPrefix}${num}`;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 820 410"
        className="w-full h-auto min-w-[540px] select-none"
        role="img"
        aria-label={`${board.name} interactive hardware simulator`}
      >
        <defs>
          <pattern
            id="sim-grid"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="0.6"
            />
          </pattern>
          <filter id="soft-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.09" />
          </filter>
        </defs>

        {/* Clean Lab Workbench Grid */}
        <rect
          x="0"
          y="0"
          width="820"
          height="410"
          rx="14"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="1"
        />
        <rect x="0" y="0" width="820" height="410" rx="14" fill="url(#sim-grid)" opacity="0.65" />

        {/* === WIRING PATHS (drawn behind components) === */}

        {/* Potentiometer -> Board (3-wire: S yellow, V 3V3 green, G blue) */}
        {/* S wire (Yellow with crisp dark-amber casing) */}
        <path
          d="M 176 176 C 230 176, 245 142, 305 142"
          fill="none"
          stroke="#854D0E"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 176 176 C 230 176, 245 142, 305 142"
          fill="none"
          stroke="#FACC15"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        {/* V 3V3 wire (Green) */}
        <path
          d="M 176 196 C 235 196, 248 186, 305 186"
          fill="none"
          stroke="#16A34A"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* G GND wire (Blue) */}
        <path
          d="M 176 216 C 235 216, 248 228, 305 228"
          fill="none"
          stroke="#2563EB"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Board -> Buzzer (2-wire in 3-pin housing: S white, V NC, G black) */}
        {/* S wire (White with outline) */}
        <path
          d="M 515 142 C 570 142, 585 112, 642 112"
          fill="none"
          stroke={isBuzzing ? '#0F766E' : '#475569'}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 515 142 C 570 142, 585 112, 642 112"
          fill="none"
          stroke={isBuzzing ? '#CCFBF1' : '#FFFFFF'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* G wire (Black) */}
        <path
          d="M 515 180 C 575 180, 585 148, 642 148"
          fill="none"
          stroke="#1E293B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Board -> Push Button (2-wire in 3-pin housing: S white, V NC, G black) */}
        {/* S wire (White with outline) */}
        <path
          d="M 515 244 C 572 244, 585 278, 642 278"
          fill="none"
          stroke={isButtonPressed ? '#BE123C' : '#475569'}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 515 244 C 572 244, 585 278, 642 278"
          fill="none"
          stroke={isButtonPressed ? '#FFE4E6' : '#FFFFFF'}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* G wire (Black) */}
        <path
          d="M 515 282 C 572 282, 585 314, 642 314"
          fill="none"
          stroke="#1E293B"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* === LEFT COMPONENT: ROTARY POTENTIOMETER === */}
        <g filter="url(#soft-shadow)">
          <rect
            x="30"
            y="108"
            width="148"
            height="196"
            rx="12"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <text
            x="104"
            y="132"
            textAnchor="middle"
            className="fill-slate-800 text-[11px] font-semibold"
          >
            {labels.potentiometer}
          </text>

          {/* Clickable Mode 1 / 2 / 3 arc buttons around the knob */}
          <g className="cursor-pointer" onClick={() => onSelectMode(1)}>
            <circle
              cx="56"
              cy="198"
              r="11"
              fill={mode === 1 ? '#BE123C' : '#F1F5F9'}
              stroke={mode === 1 ? '#BE123C' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="56"
              y="202"
              textAnchor="middle"
              className={`text-[10px] font-bold ${mode === 1 ? 'fill-white' : 'fill-slate-600'}`}
            >
              1
            </text>
          </g>
          <g className="cursor-pointer" onClick={() => onSelectMode(2)}>
            <circle
              cx="104"
              cy="154"
              r="11"
              fill={mode === 2 ? '#0F766E' : '#F1F5F9'}
              stroke={mode === 2 ? '#0F766E' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="104"
              y="158"
              textAnchor="middle"
              className={`text-[10px] font-bold ${mode === 2 ? 'fill-white' : 'fill-slate-600'}`}
            >
              2
            </text>
          </g>
          <g className="cursor-pointer" onClick={() => onSelectMode(3)}>
            <circle
              cx="152"
              cy="198"
              r="11"
              fill={mode === 3 ? '#1D4ED8' : '#F1F5F9'}
              stroke={mode === 3 ? '#1D4ED8' : '#CBD5E1'}
              strokeWidth="1"
            />
            <text
              x="152"
              y="202"
              textAnchor="middle"
              className={`text-[10px] font-bold ${mode === 3 ? 'fill-white' : 'fill-slate-600'}`}
            >
              3
            </text>
          </g>

          {/* Potentiometer body & rotating dial */}
          <circle cx="104" cy="206" r="32" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="104" cy="206" r="24" fill="#1E293B" />
          <g transform={`rotate(${potAngle} 104 206)`}>
            <line
              x1="104"
              y1="206"
              x2="104"
              y2="186"
              stroke="#38BDF8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="104" cy="206" r="4" fill="#CBD5E1" />
          </g>

          {/* Live Readout */}
          <rect x="48" y="252" width="112" height="22" rx="5" fill="#F1F5F9" />
          <text
            x="104"
            y="267"
            textAnchor="middle"
            className="fill-slate-800 text-[11px] font-mono font-semibold"
          >
            {potValue} → {labels.mode} {mode}
          </text>
          <text
            x="104"
            y="292"
            textAnchor="middle"
            className="fill-slate-500 text-[10px] font-mono"
          >
            S:{pinLabel(pins.pinPotentiometre)} · V:3V3 · G:GND
          </text>

          {/* 3-pin Dupont header on right edge */}
          <circle cx="176" cy="176" r="4" fill="#EAB308" stroke="#854D0E" strokeWidth="1" />
          <circle cx="176" cy="196" r="4" fill="#DC2626" stroke="#991B1B" strokeWidth="1" />
          <circle cx="176" cy="216" r="4" fill="#1E293B" />
        </g>

        {/* === CENTER: MICROCONTROLLER BOARD === */}
        <g filter="url(#soft-shadow)">
          {boardId === 'esp32' && (
            <>
              <rect
                x="305"
                y="62"
                width="210"
                height="286"
                rx="12"
                fill="#1E293B"
                stroke="#0F172A"
                strokeWidth="2"
              />
              {/* ESP-WROOM-32 Metal Shield */}
              <rect
                x="342"
                y="84"
                width="136"
                height="112"
                rx="6"
                fill="#CBD5E1"
                stroke="#94A3B8"
                strokeWidth="1.5"
              />
              <text
                x="410"
                y="132"
                textAnchor="middle"
                className="fill-slate-800 text-[12px] font-mono font-bold"
              >
                ESP-WROOM-32
              </text>
              <text
                x="410"
                y="150"
                textAnchor="middle"
                className="fill-slate-600 text-[10px] font-mono"
              >
                QliiC Lab · 3.3V
              </text>
              {/* USB-C Port at bottom */}
              <rect x="382" y="328" width="56" height="24" rx="4" fill="#94A3B8" stroke="#64748B" />
              <text
                x="410"
                y="344"
                textAnchor="middle"
                className="fill-slate-900 text-[9px] font-mono font-bold"
              >
                USB
              </text>
              {/* Power LED (solid indicator) */}
              <circle cx="352" cy="316" r="4" fill="#EF4444" />
              <text x="362" y="319" className="fill-slate-400 text-[8px] font-mono">
                PWR
              </text>
              {/* Activity LED lit when buzzer is playing */}
              <circle
                cx="468"
                cy="316"
                r="4"
                fill={isBuzzing ? '#38BDF8' : '#334155'}
              />
              <text x="438" y="319" className="fill-slate-400 text-[8px] font-mono">
                PLAY
              </text>
            </>
          )}

          {boardId === 'pico' && (
            <>
              <rect
                x="305"
                y="62"
                width="210"
                height="286"
                rx="12"
                fill="#14532D"
                stroke="#052E16"
                strokeWidth="2"
              />
              <rect x="382" y="54" width="56" height="22" rx="3" fill="#CBD5E1" stroke="#64748B" />
              <text x="410" y="68" textAnchor="middle" className="fill-slate-800 text-[8px] font-mono font-bold">
                USB
              </text>
              <rect
                x="368"
                y="148"
                width="84"
                height="84"
                rx="4"
                fill="#1E293B"
                stroke="#475569"
                strokeWidth="1.5"
              />
              <text
                x="410"
                y="188"
                textAnchor="middle"
                className="fill-emerald-100 text-[11px] font-mono font-bold"
              >
                RP2040
              </text>
              <text
                x="410"
                y="204"
                textAnchor="middle"
                className="fill-emerald-300 text-[9px] font-mono"
              >
                Pi Pico
              </text>
              <circle cx="348" cy="100" r="4.5" fill={isBuzzing ? '#4ADE80' : '#166534'} />
              <text x="358" y="103" className="fill-emerald-200 text-[8px] font-mono">
                GP25 LED
              </text>
            </>
          )}

          {boardId === 'microbit' && (
            <>
              <rect
                x="305"
                y="84"
                width="210"
                height="236"
                rx="14"
                fill="#18181B"
                stroke="#09090B"
                strokeWidth="2"
              />
              {/* 5x5 LED matrix displaying active mode */}
              <g transform="translate(365, 128)">
                {Array.from({ length: 25 }).map((_, idx) => {
                  const row = Math.floor(idx / 5);
                  const col = idx % 5;
                  const lit =
                    (mode === 1 && col === 2) ||
                    (mode === 2 && (row === 0 || row === 2 || row === 4 || (row === 1 && col === 4) || (row === 3 && col === 0))) ||
                    (mode === 3 && (row === 0 || row === 2 || row === 4 || col === 4));
                  return (
                    <rect
                      key={idx}
                      x={col * 18}
                      y={row * 18}
                      width="10"
                      height="10"
                      rx="2"
                      fill={lit ? (isBuzzing ? '#FB7185' : '#EF4444') : '#27272A'}
                    />
                  );
                })}
              </g>
              <text
                x="410"
                y="112"
                textAnchor="middle"
                className="fill-zinc-300 text-[10px] font-mono font-bold"
              >
                BBC micro:bit
              </text>
              {/* Gold Edge Connector Pads */}
              <rect x="322" y="294" width="176" height="22" rx="4" fill="#D97706" />
              <text x="350" y="309" textAnchor="middle" className="fill-zinc-950 text-[9px] font-mono font-bold">
                P0
              </text>
              <text x="388" y="309" textAnchor="middle" className="fill-zinc-950 text-[9px] font-mono font-bold">
                P1
              </text>
              <text x="426" y="309" textAnchor="middle" className="fill-zinc-950 text-[9px] font-mono font-bold">
                P2
              </text>
              <text x="464" y="309" textAnchor="middle" className="fill-zinc-950 text-[9px] font-mono font-bold">
                3V · GND
              </text>
            </>
          )}

          {/* Active Pin Labels on Left & Right Edges of Board */}
          {/* Left Side Pins (Potentiometer) */}
          <g>
            <circle cx="305" cy="142" r="5" fill="#EAB308" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="315" y="132" width="60" height="20" rx="4" fill="#0F172A" opacity="0.88" />
            <text x="345" y="146" textAnchor="middle" className="fill-amber-300 text-[10px] font-mono font-semibold">
              {pinLabel(pins.pinPotentiometre)}
            </text>

            <circle cx="305" cy="186" r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="315" y="176" width="42" height="20" rx="4" fill="#0F172A" opacity="0.88" />
            <text x="336" y="190" textAnchor="middle" className="fill-rose-300 text-[10px] font-mono font-semibold">
              3V3
            </text>

            <circle cx="305" cy="228" r="5" fill="#475569" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="315" y="218" width="42" height="20" rx="4" fill="#0F172A" opacity="0.88" />
            <text x="336" y="232" textAnchor="middle" className="fill-slate-300 text-[10px] font-mono font-semibold">
              GND
            </text>
          </g>

          {/* Right Side Pins (Buzzer + Button) */}
          <g>
            <circle cx="515" cy="142" r="5" fill="#EAB308" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="445" y="132" width="60" height="20" rx="4" fill="#0F172A" opacity="0.88" />
            <text x="475" y="146" textAnchor="middle" className="fill-teal-300 text-[10px] font-mono font-semibold">
              {pinLabel(pins.pinBuzzer)}
            </text>

            <circle cx="515" cy="180" r="5" fill="#475569" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="463" y="170" width="42" height="20" rx="4" fill="#0F172A" opacity="0.88" />
            <text x="484" y="184" textAnchor="middle" className="fill-slate-300 text-[10px] font-mono font-semibold">
              GND
            </text>

            <circle cx="515" cy="244" r="5" fill="#EAB308" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="445" y="234" width="60" height="20" rx="4" fill="#0F172A" opacity="0.88" />
            <text x="475" y="248" textAnchor="middle" className="fill-rose-300 text-[10px] font-mono font-semibold">
              {pinLabel(pins.pinBouton)}
            </text>

            <circle cx="515" cy="282" r="5" fill="#475569" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="463" y="272" width="42" height="20" rx="4" fill="#0F172A" opacity="0.88" />
            <text x="484" y="286" textAnchor="middle" className="fill-slate-300 text-[10px] font-mono font-semibold">
              GND
            </text>
          </g>

          {/* Board title banner under board */}
          <text
            x="410"
            y="376"
            textAnchor="middle"
            className="fill-slate-700 text-[12px] font-semibold"
          >
            {board.name} · {board.voltage}
          </text>
        </g>

        {/* === TOP-RIGHT COMPONENT: PIEZO BUZZER === */}
        <g filter="url(#soft-shadow)">
          <rect
            x="642"
            y="50"
            width="148"
            height="156"
            rx="12"
            fill="#FFFFFF"
            stroke={isBuzzing ? '#0F766E' : '#CBD5E1'}
            strokeWidth={isBuzzing ? '2' : '1.5'}
          />
          <text
            x="716"
            y="72"
            textAnchor="middle"
            className="fill-slate-800 text-[11px] font-semibold"
          >
            {labels.buzzer}
          </text>

          {/* Acoustic waves when playing */}
          {isBuzzing && (
            <g>
              <circle
                cx="716"
                cy="122"
                r="34"
                fill="none"
                stroke="#0F766E"
                strokeWidth="2"
                opacity="0.45"
              >
                <animate
                  attributeName="r"
                  from="26"
                  to="44"
                  dur="0.55s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  from="0.7"
                  to="0"
                  dur="0.55s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle
                cx="716"
                cy="122"
                r="30"
                fill="none"
                stroke="#14B8A6"
                strokeWidth="1.5"
                opacity="0.4"
              >
                <animate
                  attributeName="r"
                  from="22"
                  to="38"
                  dur="0.55s"
                  begin="0.22s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  from="0.65"
                  to="0"
                  dur="0.55s"
                  begin="0.22s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>
          )}

          {/* Piezo cylinder */}
          <circle cx="716" cy="122" r="26" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <circle cx="716" cy="122" r="9" fill={isBuzzing ? '#14B8A6' : '#334155'} />
          <text
            x="716"
            y="168"
            textAnchor="middle"
            className="fill-slate-900 text-[11px] font-mono font-bold"
          >
            {isBuzzing && activeNote
              ? `${activeNote.pitch} · ${Math.round(activeNote.frequency)} Hz`
              : '0 Hz'}
          </text>
          <text
            x="716"
            y="188"
            textAnchor="middle"
            className="fill-slate-500 text-[9.5px] font-mono"
          >
            S:{pinLabel(pins.pinBuzzer)} · V:NC · G:GND
          </text>

          {/* 3-pin header on left edge (V is NC in red) */}
          <circle cx="642" cy="112" r="4" fill="#EAB308" stroke="#854D0E" strokeWidth="1" />
          <circle cx="642" cy="130" r="3.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
          <circle cx="642" cy="148" r="4" fill="#1E293B" />
        </g>

        {/* === BOTTOM-RIGHT COMPONENT: INTERACTIVE PUSH BUTTON === */}
        <g
          filter="url(#soft-shadow)"
          onClick={onPressButton}
          className="cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label={labels.clickToPlay}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onPressButton();
            }
          }}
        >
          <rect
            x="642"
            y="224"
            width="148"
            height="146"
            rx="12"
            fill="#FFFFFF"
            stroke={isButtonPressed ? '#BE123C' : '#CBD5E1'}
            strokeWidth={isButtonPressed ? '2' : '1.5'}
          />
          <text
            x="716"
            y="246"
            textAnchor="middle"
            className="fill-slate-800 text-[11px] font-semibold"
          >
            {labels.button}
          </text>

          {/* Tactile Switch Housing */}
          <rect
            x="686"
            y="260"
            width="60"
            height="56"
            rx="10"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
          <circle
            cx="716"
            cy="288"
            r={isButtonPressed ? '18' : '20'}
            fill={isButtonPressed ? '#9F1239' : '#BE123C'}
            stroke="#881337"
            strokeWidth="2"
          />
          <text
            x="716"
            y="292"
            textAnchor="middle"
            className="fill-white text-[9.5px] font-bold pointer-events-none"
          >
            {labels.playBtn}
          </text>

          <text
            x="716"
            y="335"
            textAnchor="middle"
            className={`text-[10px] font-mono font-semibold ${
              isButtonPressed ? 'fill-rose-700' : 'fill-slate-700'
            }`}
          >
            {isButtonPressed ? 'LOW (0)' : 'HIGH (1)'}
          </text>
          <text
            x="716"
            y="354"
            textAnchor="middle"
            className="fill-slate-500 text-[9.5px] font-mono"
          >
            S:{pinLabel(pins.pinBouton)} · V:NC · G:GND
          </text>

          {/* 3-pin header on left edge (V is NC in red) */}
          <circle cx="642" cy="278" r="4" fill="#EAB308" stroke="#854D0E" strokeWidth="1" />
          <circle cx="642" cy="296" r="3.5" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.5" />
          <circle cx="642" cy="314" r="4" fill="#1E293B" />
        </g>
      </svg>
    </div>
  );
}
