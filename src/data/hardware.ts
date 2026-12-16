export type BoardId = 'esp32' | 'pico' | 'microbit';

export interface PinConfig {
  pinBouton: number;
  pinPotentiometre: number;
  pinBuzzer: number;
}

export interface BoardSpec {
  id: BoardId;
  name: string;
  shortName: string;
  voltage: string;
  adcMax: number;
  defaultPins: PinConfig;
  validDigitalPins: number[];
  validAnalogPins: number[];
  validBuzzerPins: number[];
  pinPrefix: string;
  chipLabel: string;
}

export const BOARDS: Record<BoardId, BoardSpec> = {
  esp32: {
    id: 'esp32',
    name: 'ESP32 DevKit',
    shortName: 'ESP32',
    voltage: '3.3 V',
    adcMax: 1023,
    defaultPins: {
      pinBouton: 13,
      pinPotentiometre: 34,
      pinBuzzer: 4,
    },
    validDigitalPins: [2, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33],
    validAnalogPins: [32, 33, 34, 35, 36, 39],
    validBuzzerPins: [2, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33],
    pinPrefix: 'GPIO ',
    chipLabel: 'ESP-WROOM-32',
  },
  pico: {
    id: 'pico',
    name: 'Raspberry Pi Pico',
    shortName: 'Pi Pico',
    voltage: '3.3 V',
    adcMax: 1023,
    defaultPins: {
      pinBouton: 14,
      pinPotentiometre: 26,
      pinBuzzer: 15,
    },
    validDigitalPins: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
    validAnalogPins: [26, 27, 28],
    validBuzzerPins: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
    pinPrefix: 'GP',
    chipLabel: 'RP2040',
  },
  microbit: {
    id: 'microbit',
    name: 'BBC micro:bit',
    shortName: 'micro:bit',
    voltage: '3.3 V',
    adcMax: 1023,
    defaultPins: {
      pinBouton: 0,
      pinPotentiometre: 1,
      pinBuzzer: 2,
    },
    validDigitalPins: [0, 1, 2, 8, 12, 13, 14, 15, 16],
    validAnalogPins: [0, 1, 2],
    validBuzzerPins: [0, 1, 2],
    pinPrefix: 'P',
    chipLabel: 'nRF52833',
  },
};

export const MICROBLOCKS_OPEN_URL =
  'https://microblocks.fun/run/microblocks.html#project=https://fbelleau.github.io/qliic-jukebox/qliic-jukebox.ubp';

export const UBP_FILENAME = 'qliic-jukebox.ubp';

export function potToMode(potValue: number): 1 | 2 | 3 {
  if (potValue < 341) return 1;
  if (potValue < 683) return 2;
  return 3;
}

export function modeToDefaultPot(mode: 1 | 2 | 3): number {
  if (mode === 1) return 170;
  if (mode === 2) return 512;
  return 860;
}
