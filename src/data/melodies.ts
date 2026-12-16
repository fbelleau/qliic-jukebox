export interface ParsedNote {
  token: string;
  pitch: string; // e.g. 'E5', 'P' (pause)
  frequency: number; // Hz, 0 for rest
  durationMs: number;
  beats: number;
}

export interface ChristmasMelody {
  mode: 1 | 2 | 3;
  id: string;
  variableName: 'melodie1' | 'melodie2' | 'melodie3';
  rtttl: string;
  defaultBpm: number;
  potRangeLabel: string;
  accentHex: string;
  names: {
    fr: string;
    en: string;
    es: string;
    pt: string;
    de: string;
    ar: string;
  };
  notes: ParsedNote[];
}

const NOTE_SEMITONES: Record<string, number> = {
  c: 0,
  'c#': 1,
  d: 2,
  'd#': 3,
  e: 4,
  f: 5,
  'f#': 6,
  g: 7,
  'g#': 8,
  a: 9,
  'a#': 10,
  b: 11,
};

function noteToFrequency(noteName: string, octave: number): number {
  if (noteName === 'p') return 0;
  const semitone = NOTE_SEMITONES[noteName];
  if (semitone === undefined) return 0;
  // MIDI note number: C4 = 60, A4 = 69 (440 Hz)
  const midi = (octave + 1) * 12 + semitone;
  return Math.round(440 * Math.pow(2, (midi - 69) / 12) * 10) / 10;
}

export function parseRTTTL(rtttl: string): { bpm: number; notes: ParsedNote[] } {
  const parts = rtttl.split(':');
  if (parts.length < 3) {
    return { bpm: 120, notes: [] };
  }

  const defaultsStr = parts[1].toLowerCase();
  let defaultDuration = 4;
  let defaultOctave = 6;
  let bpm = 120;

  for (const item of defaultsStr.split(',')) {
    const [k, v] = item.trim().split('=');
    const num = Number(v);
    if (k === 'd' && !Number.isNaN(num)) defaultDuration = num;
    if (k === 'o' && !Number.isNaN(num)) defaultOctave = num;
    if (k === 'b' && !Number.isNaN(num)) bpm = num;
  }

  const wholeNoteMs = (60000 / bpm) * 4;
  const rawTokens = parts[2]
    .toLowerCase()
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const notes: ParsedNote[] = [];

  for (const token of rawTokens) {
    const match = token.match(/^(\d+)?([a-gp]#?)(\.)?(\d)?(\.)?$/);
    if (!match) continue;
    const durationVal = match[1] ? Number(match[1]) : defaultDuration;
    const pitchChar = match[2];
    const hasDot = Boolean(match[3] || match[5]);
    const octaveVal = match[4] ? Number(match[4]) : defaultOctave;

    let durationMs = wholeNoteMs / durationVal;
    if (hasDot) durationMs *= 1.5;

    const frequency = noteToFrequency(pitchChar, octaveVal);
    const displayPitch =
      pitchChar === 'p' ? '—' : `${pitchChar.toUpperCase()}${octaveVal}`;

    notes.push({
      token,
      pitch: displayPitch,
      frequency,
      durationMs: Math.round(durationMs),
      beats: Math.round((4 / durationVal) * (hasDot ? 1.5 : 1) * 100) / 100,
    });
  }

  return { bpm, notes };
}

const JINGLE_BELLS_RTTTL =
  'JingleBells:d=8,o=5,b=160:e,e,4e,e,e,4e,e,g,c.,16d,2e,f,f,f.,16f,f,e,e,16e,16e,e,d,d,e,4d,4g';

const MERRY_XMAS_RTTTL =
  'MerryXmas:d=4,o=5,b=150:c,f,8f,8g,8f,8e,d,d,d,g,8g,8a,8g,8f,e,c,c,a,8a,8a#,8a,8g,f,d,8c,8c,d,g,e,2f';

const SILENT_NIGHT_RTTTL =
  'SilentNight:d=4,o=5,b=120:g.,8a,g,2e.,g.,8a,g,2e.,2d6,d6,2b.,2c6,c6,2g.,2a,a,c6.,8b,a,g.,8a,g,2e.';

const parsed1 = parseRTTTL(JINGLE_BELLS_RTTTL);
const parsed2 = parseRTTTL(MERRY_XMAS_RTTTL);
const parsed3 = parseRTTTL(SILENT_NIGHT_RTTTL);

export const CHRISTMAS_MELODIES: ChristmasMelody[] = [
  {
    mode: 1,
    id: 'jingle-bells',
    variableName: 'melodie1',
    rtttl: JINGLE_BELLS_RTTTL,
    defaultBpm: parsed1.bpm,
    potRangeLabel: '0 – 340',
    accentHex: '#BE123C',
    names: {
      fr: 'Vive le vent (Jingle Bells)',
      en: 'Jingle Bells',
      es: 'Navidad, Navidad (Jingle Bells)',
      pt: 'Bate o Sino (Jingle Bells)',
      de: 'Jingle Bells',
      ar: 'أجراس العيد (Jingle Bells)',
    },
    notes: parsed1.notes,
  },
  {
    mode: 2,
    id: 'merry-christmas',
    variableName: 'melodie2',
    rtttl: MERRY_XMAS_RTTTL,
    defaultBpm: parsed2.bpm,
    potRangeLabel: '341 – 682',
    accentHex: '#0F766E',
    names: {
      fr: 'We Wish You a Merry Christmas',
      en: 'We Wish You a Merry Christmas',
      es: 'Te deseamos una Feliz Navidad',
      pt: 'Desejamos um Feliz Natal',
      de: 'We Wish You a Merry Christmas',
      ar: 'نتمنى لكم عيداً سعيداً',
    },
    notes: parsed2.notes,
  },
  {
    mode: 3,
    id: 'silent-night',
    variableName: 'melodie3',
    rtttl: SILENT_NIGHT_RTTTL,
    defaultBpm: parsed3.bpm,
    potRangeLabel: '683 – 1023',
    accentHex: '#1D4ED8',
    names: {
      fr: 'Douce Nuit (Silent Night)',
      en: 'Silent Night',
      es: 'Noche de Paz',
      pt: 'Noite Feliz',
      de: 'Stille Nacht',
      ar: 'ليلة هادئة (Silent Night)',
    },
    notes: parsed3.notes,
  },
];

export function getMelodyByMode(mode: 1 | 2 | 3): ChristmasMelody {
  return CHRISTMAS_MELODIES[mode - 1] ?? CHRISTMAS_MELODIES[0];
}
