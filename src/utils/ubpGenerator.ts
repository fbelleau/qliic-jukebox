import { PinConfig } from '../data/hardware';
import { CHRISTMAS_MELODIES } from '../data/melodies';

/**
 * Generates an authentic MicroBlocks .ubp project file for QliiC Lab :: Juke-Box de Noël.
 * Uses distinct assignment blocks for every variable, pull-up digital read (digitalReadOp pinBouton true),
 * analog read for potentiometer (0-1023 -> mode 1..3), and RTTTL Ringtone playback on the buzzer pin.
 */
export function generateUbpCode(pins: PinConfig, delayMs: number): string {
  const m1 = CHRISTMAS_MELODIES[0].rtttl;
  const m2 = CHRISTMAS_MELODIES[1].rtttl;
  const m3 = CHRISTMAS_MELODIES[2].rtttl;

  return `module main
author 'QliiC Lab'
version 1 0
description 'QliiC Lab :: Juke-Box de Noel - Selecteur 3 melodies RTTTL par potentiometre et bouton pull-up'
variables pinBouton pinPotentiometre pinBuzzer valeurPot mode delai melodie1 melodie2 melodie3

  spec ' ' 'choisirMode' 'choisir mode pour _' 'num' 0
  spec ' ' 'jouerMelodie' 'jouer melodie _' 'num' 1

to choisirMode v {
  if (v < 341) {
    mode = 1
  } else {
    if (v < 683) {
      mode = 2
    } else {
      mode = 3
    }
  }
}

to jouerMelodie m {
  if (m == 1) {
    'play ringtone' melodie1
  }
  if (m == 2) {
    'play ringtone' melodie2
  }
  if (m == 3) {
    'play ringtone' melodie3
  }
}

script 50 40 {
whenStarted
pinBouton = ${pins.pinBouton}
pinPotentiometre = ${pins.pinPotentiometre}
pinBuzzer = ${pins.pinBuzzer}
mode = 1
delai = ${delayMs}
valeurPot = 0
melodie1 = '${m1}'
melodie2 = '${m2}'
melodie3 = '${m3}'
'attach buzzer to pin' pinBuzzer
forever {
  valeurPot = (analogReadOp pinPotentiometre)
  choisirMode valeurPot
  if (not (digitalReadOp pinBouton true)) {
    jouerMelodie mode
    waitMillis delai
  }
  waitMillis 20
}
}

script 420 40 {
to choisirMode {}
}

script 420 260 {
to jouerMelodie {}
}


module Ringtone Output
author MicroBlocks
version 1 2
depends Tone
description 'Plays melodies in RTTTL (Ring Tone Text Transfer Language) format.'
variables _RTTTL_default_duration _RTTTL_default_octave _RTTTL_bpm _RTTTL_index _RTTTL_song

  spec ' ' 'play ringtone' 'play ringtone _' 'str' 'JingleBells:d=8,o=5,b=160:e,e,4e,e,e,4e,e,g,c.,16d,2e'

to 'play ringtone' song {
  _RTTTL_song = song
  _RTTTL_default_duration = 4
  _RTTTL_default_octave = 6
  _RTTTL_bpm = 120
  _RTTTL_index = 1
  _RTTTL_parseHeader
  repeatUntil (_RTTTL_index > (size _RTTTL_song)) {
    _RTTTL_playNextNote
  }
}

to _RTTTL_parseHeader {
  repeatUntil (or (_RTTTL_index > (size _RTTTL_song)) ((at _RTTTL_index _RTTTL_song) == ':')) {
    _RTTTL_index += 1
  }
  _RTTTL_index += 1
  repeatUntil (or (_RTTTL_index > (size _RTTTL_song)) ((at _RTTTL_index _RTTTL_song) == ':')) {
    local 'ch' (at _RTTTL_index _RTTTL_song)
    _RTTTL_index += 1
    if (ch == 'd') {
      _RTTTL_index += 1
      _RTTTL_default_duration = (_RTTTL_readNumber)
    } (ch == 'o') {
      _RTTTL_index += 1
      _RTTTL_default_octave = (_RTTTL_readNumber)
    } (ch == 'b') {
      _RTTTL_index += 1
      _RTTTL_bpm = (_RTTTL_readNumber)
    }
  }
  _RTTTL_index += 1
}

to _RTTTL_readNumber {
  local 'n' 0
  repeatUntil (or (_RTTTL_index > (size _RTTTL_song)) (or ((unicodeAt _RTTTL_index _RTTTL_song) < 48) ((unicodeAt _RTTTL_index _RTTTL_song) > 57))) {
    n = ((n * 10) + ((unicodeAt _RTTTL_index _RTTTL_song) - 48))
    _RTTTL_index += 1
  }
  return n
}

to _RTTTL_playNextNote {
  local 'dur' (_RTTTL_readNumber)
  if (dur == 0) {
    dur = _RTTTL_default_duration
  }
  local 'noteChar' (at _RTTTL_index _RTTTL_song)
  _RTTTL_index += 1
  local 'sharp' false
  if (and (_RTTTL_index <= (size _RTTTL_song)) ((at _RTTTL_index _RTTTL_song) == '#')) {
    sharp = true
    _RTTTL_index += 1
  }
  local 'dotted' false
  if (and (_RTTTL_index <= (size _RTTTL_song)) ((at _RTTTL_index _RTTTL_song) == '.')) {
    dotted = true
    _RTTTL_index += 1
  }
  local 'oct' (_RTTTL_readNumber)
  if (oct == 0) {
    oct = _RTTTL_default_octave
  }
  if (and (_RTTTL_index <= (size _RTTTL_song)) ((at _RTTTL_index _RTTTL_song) == '.')) {
    dotted = true
    _RTTTL_index += 1
  }
  if (and (_RTTTL_index <= (size _RTTTL_song)) ((at _RTTTL_index _RTTTL_song) == ',')) {
    _RTTTL_index += 1
  }
  local 'ms' ((240000 / _RTTTL_bpm) / dur)
  if dotted {
    ms = ((ms * 3) / 2)
  }
  if (or (noteChar == 'p') (noteChar == 'P')) {
    waitMillis ms
  } else {
    local 'noteName' noteChar
    if sharp {
      noteName = (join noteName '#')
    }
    'play tone' noteName oct ms
  }
}


module Tone Output
author MicroBlocks
version 1 10
description 'Audio tone generation. Make music with MicroBlocks!'
variables _tonePin _toneInitalized _toneLoopOverhead _toneNoteNames _toneArezzoNotes _toneFrequencies

  spec ' ' 'attach buzzer to pin' 'attach buzzer to pin _' 'auto' ''
  spec ' ' 'play tone' 'play note _ octave _ for _ ms' 'str.toneNoteName num num' 'nt;c' 0 500
  spec ' ' 'play frequency' 'play frequency _ for _ ms' 'num num' 261 500

to 'attach buzzer to pin' pinNumber {
  if (pinNumber == '') {
    _tonePin = -1
  } else {
    _tonePin = pinNumber
  }
  _toneInitalized = true
}

to 'play tone' note octave ms {
  local 'freq' ('_baseFreqForNote' note)
  if (freq <= 10000) {
    waitMillis ms
    return 0
  }
  if (octave < 0) {
    repeat (absoluteValue octave) {
      freq = (freq / 2)
    }
  }
  repeat octave {
    freq = (freq * 2)
  }
  'play frequency' (freq / 1000) ms
}

to 'play frequency' freq ms {
  if (not _toneInitalized) {
    'attach buzzer to pin' ''
  }
  '[io:playTone]' _tonePin freq
  waitMillis ms
  '[io:playTone]' _tonePin 0
}

to '_baseFreqForNote' note {
  if (_toneNoteNames == 0) {
    _toneNoteNames = ('[data:makeList]' 'c' 'c#' 'd' 'd#' 'e' 'f' 'f#' 'g' 'g#' 'a' 'a#' 'b')
    _toneFrequencies = ('[data:makeList]' 16352 17324 18354 19445 20602 21827 23125 24500 25957 27500 29135 30868)
  }
  local 'i' ('[data:find]' note _toneNoteNames)
  if (i > 0) {
    return (at i _toneFrequencies)
  }
  return 0
}
`;
}
