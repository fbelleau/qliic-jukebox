import { Lang } from './translations';

export interface SvgLocaleLabels {
  potShort: string;
  buttonShort: string;
  buzzerShort: string;
  modeShort: string;
  playBtnShort: string;
  wiringLegendBar: string;
  potModuleTitle: string;
  potModuleSub: string;
  buzzerModuleTitle: string;
  buzzerModuleSub: string;
  buttonModuleTitle: string;
  buttonModuleSub: string;
  signalPinLabel: string;
  gndPinLabel: string;
  whiteWire: string;
  blackWire: string;
  yellowWire: string;
  greenWire: string;
  blueWire: string;
  ncNoWire: string;
  ubpIncludedNote: string;
  modeAbbr: string;
}

export const SVG_LABELS: Record<Lang, SvgLocaleLabels> = {
  fr: {
    potShort: 'Potentiomètre',
    buttonShort: 'Bouton',
    buzzerShort: 'Buzzer',
    modeShort: 'Mode',
    playBtnShort: 'JOUER',
    wiringLegendBar: 'Potentiomètre : Jaune / Vert / Bleu · Bouton & Buzzer : Blanc / NC / Noir',
    potModuleTitle: 'Potentiomètre',
    potModuleSub: '3 fils · Jaune / Vert / Bleu',
    buzzerModuleTitle: 'Buzzer passif',
    buzzerModuleSub: '2 fils / boîtier 3 broches',
    buttonModuleTitle: 'Bouton-poussoir',
    buttonModuleSub: 'Pull-up · 2 fils / 3 broches',
    signalPinLabel: 'S (Signal)',
    gndPinLabel: 'G (GND)',
    whiteWire: 'Blanc',
    blackWire: 'Noir',
    yellowWire: 'Jaune',
    greenWire: 'Vert',
    blueWire: 'Bleu',
    ncNoWire: 'NC (Sans fil)',
    ubpIncludedNote:
      '# + Modules inclus : Ringtone & Tone (bibliothèques MicroBlocks complètes)',
    modeAbbr: 'M',
  },
  en: {
    potShort: 'Potentiometer',
    buttonShort: 'Button',
    buzzerShort: 'Buzzer',
    modeShort: 'Mode',
    playBtnShort: 'PLAY',
    wiringLegendBar: 'Potentiometer: Yellow / Green / Blue · Button & Buzzer: White / NC / Black',
    potModuleTitle: 'Potentiometer',
    potModuleSub: '3 wires · Yellow / Green / Blue',
    buzzerModuleTitle: 'Passive Buzzer',
    buzzerModuleSub: '2 wires / 3-pin housing',
    buttonModuleTitle: 'Push Button',
    buttonModuleSub: 'Pull-up · 2 wires / 3-pin',
    signalPinLabel: 'S (Signal)',
    gndPinLabel: 'G (GND)',
    whiteWire: 'White',
    blackWire: 'Black',
    yellowWire: 'Yellow',
    greenWire: 'Green',
    blueWire: 'Blue',
    ncNoWire: 'NC (No wire)',
    ubpIncludedNote:
      '# + Included libraries: Ringtone & Tone (full MicroBlocks modules)',
    modeAbbr: 'M',
  },
  es: {
    potShort: 'Potenciómetro',
    buttonShort: 'Botón',
    buzzerShort: 'Zumbador',
    modeShort: 'Modo',
    playBtnShort: 'TOCAR',
    wiringLegendBar: 'Potenciómetro: Amarillo / Verde / Azul · Botón y Zumbador: Blanco / NC / Negro',
    potModuleTitle: 'Potenciómetro',
    potModuleSub: '3 hilos · Amarillo / Verde / Azul',
    buzzerModuleTitle: 'Zumbador pasivo',
    buzzerModuleSub: '2 hilos / carcasa 3 pines',
    buttonModuleTitle: 'Botón pulsador',
    buttonModuleSub: 'Pull-up · 2 hilos / 3 pines',
    signalPinLabel: 'S (Señal)',
    gndPinLabel: 'G (GND)',
    whiteWire: 'Blanco',
    blackWire: 'Negro',
    yellowWire: 'Amarillo',
    greenWire: 'Verde',
    blueWire: 'Azul',
    ncNoWire: 'NC (Sin cable)',
    ubpIncludedNote:
      '# + Módulos incluidos: Ringtone y Tone (bibliotecas MicroBlocks completas)',
    modeAbbr: 'M',
  },
  pt: {
    potShort: 'Potenciômetro',
    buttonShort: 'Botão',
    buzzerShort: 'Buzzer',
    modeShort: 'Modo',
    playBtnShort: 'TOCAR',
    wiringLegendBar: 'Potenciômetro: Amarelo / Verde / Azul · Botão e Buzzer: Branco / NC / Preto',
    potModuleTitle: 'Potenciômetro',
    potModuleSub: '3 fios · Amarelo / Verde / Azul',
    buzzerModuleTitle: 'Buzzer passivo',
    buzzerModuleSub: '2 fios / conector 3 pinos',
    buttonModuleTitle: 'Botão de pressão',
    buttonModuleSub: 'Pull-up · 2 fios / 3 pinos',
    signalPinLabel: 'S (Sinal)',
    gndPinLabel: 'G (GND)',
    whiteWire: 'Branco',
    blackWire: 'Preto',
    yellowWire: 'Amarelo',
    greenWire: 'Verde',
    blueWire: 'Azul',
    ncNoWire: 'NC (Sem fio)',
    ubpIncludedNote:
      '# + Módulos incluídos: Ringtone e Tone (bibliotecas MicroBlocks completas)',
    modeAbbr: 'M',
  },
  de: {
    potShort: 'Potentiometer',
    buttonShort: 'Taster',
    buzzerShort: 'Summer',
    modeShort: 'Modus',
    playBtnShort: 'START',
    wiringLegendBar: 'Potentiometer: Gelb / Grün / Blau · Taster & Summer: Weiß / NC / Schwarz',
    potModuleTitle: 'Potentiometer',
    potModuleSub: '3 Adern · Gelb / Grün / Blau',
    buzzerModuleTitle: 'Passiver Summer',
    buzzerModuleSub: '2 Adern / 3-Pin-Gehäuse',
    buttonModuleTitle: 'Taster',
    buttonModuleSub: 'Pull-up · 2 Adern / 3-Pin',
    signalPinLabel: 'S (Signal)',
    gndPinLabel: 'G (GND)',
    whiteWire: 'Weiß',
    blackWire: 'Schwarz',
    yellowWire: 'Gelb',
    greenWire: 'Grün',
    blueWire: 'Blau',
    ncNoWire: 'NC (Unbelegt)',
    ubpIncludedNote:
      '# + Enthaltene Module: Ringtone & Tone (vollständige MicroBlocks-Bibliotheken)',
    modeAbbr: 'M',
  },
  ar: {
    potShort: 'مقاومة متغيرة',
    buttonShort: 'زر ضغط',
    buzzerShort: 'جرس بيزو',
    modeShort: 'الوضع',
    playBtnShort: 'تشغيل',
    wiringLegendBar: 'المقاومة المتغيرة: أصفر / أخضر / أزرق · الزر والجرس: أبيض / NC / أسود',
    potModuleTitle: 'مقاومة متغيرة',
    potModuleSub: '3 أسلاك · أصفر / أخضر / أزرق',
    buzzerModuleTitle: 'جرس سلبي',
    buzzerModuleSub: 'سلكان / غلاف 3 أطراف',
    buttonModuleTitle: 'زر ضغط',
    buttonModuleSub: 'Pull-up · سلكان / 3 أطراف',
    signalPinLabel: 'S (إشارة)',
    gndPinLabel: 'G (أرضي)',
    whiteWire: 'أبيض',
    blackWire: 'أسود',
    yellowWire: 'أصفر',
    greenWire: 'أخضر',
    blueWire: 'أزرق',
    ncNoWire: 'NC (بدون سلك)',
    ubpIncludedNote:
      '# + الوحدات المدمجة: Ringtone و Tone (مكتبات MicroBlocks الكاملة)',
    modeAbbr: 'و',
  },
};
