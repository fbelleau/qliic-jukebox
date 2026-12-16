export type Lang = 'fr' | 'en' | 'es' | 'pt' | 'de' | 'ar';

export interface LangMeta {
  code: Lang;
  label: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LangMeta[] = [
  { code: 'fr', label: 'FR', nativeName: 'Français', dir: 'ltr' },
  { code: 'en', label: 'EN', nativeName: 'English', dir: 'ltr' },
  { code: 'es', label: 'ES', nativeName: 'Español', dir: 'ltr' },
  { code: 'pt', label: 'PT', nativeName: 'Português', dir: 'ltr' },
  { code: 'de', label: 'DE', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'ar', label: 'AR', nativeName: 'العربية', dir: 'rtl' },
];

export interface GuideConcept {
  title: string;
  summary: string;
}

export interface GuideChallenge {
  level: string;
  title: string;
  description: string;
}

export interface GuideQuestion {
  question: string;
  hint: string;
}

export interface TranslationPack {
  brandTitle: string;
  nav: {
    studio: string;
    wiring: string;
    guide: string;
  };
  actions: {
    openMicroBlocks: string;
    downloadUbp: string;
    copyCode: string;
    copied: string;
    play: string;
    pause: string;
    step: string;
    reset: string;
    pressButton: string;
    soundOn: string;
    soundOff: string;
    showHint: string;
    hideHint: string;
    resetChecklist: string;
    resetPins: string;
  };
  intro: {
    heading: string;
    metaLine: string;
    parts: {
      projectTitle: string;
      projectBody: string;
      circuitTitle: string;
      circuitBody: string;
      experimentTitle: string;
      experimentBody: string;
      motivationTitle: string;
      motivationBody: string;
    };
  };
  simulator: {
    title: string;
    subtitle: string;
    boardLabel: string;
    potentiometerLabel: string;
    buttonLabel: string;
    buzzerLabel: string;
    modeLabel: string;
    selectedMelody: string;
    speedLabel: string;
    delayLabel: string;
    buttonHint: string;
    pullUpReleased: string;
    pullUpPressed: string;
    playingState: string;
    pausedState: string;
    idleState: string;
    noteLabel: string;
    frequencyLabel: string;
    progressLabel: string;
    rtttlLabel: string;
    hardwareConfigTitle: string;
    hardwareConfigSub: string;
    pinButtonLabel: string;
    pinPotLabel: string;
    pinBuzzerLabel: string;
  };
  blocks: {
    title: string;
    subtitle: string;
    legend: {
      myBlocks: string;
      control: string;
      pins: string;
      variables: string;
      operators: string;
    };
    whenStarted: string;
    setVar: string;
    toVal: string;
    attachBuzzer: string;
    forever: string;
    readAnalogPin: string;
    readPinPullUp: string;
    ifWord: string;
    thenWord: string;
    elseWord: string;
    notWord: string;
    waitMs: string;
    playRingtone: string;
    defineBlock: string;
    chooseModeCall: string;
    playMelodyCall: string;
  };
  ubp: {
    title: string;
    subtitle: string;
    importGuideTitle: string;
    importSteps: [string, string, string];
  };
  wiring: {
    title: string;
    subtitle: string;
    schematicTitle: string;
    dupontZoomTitle: string;
    dupontZoomSubtitle: string;
    twoWireCaption: string;
    threeWireCaption: string;
    signalPinDesc: string;
    vccPinDesc: string;
    gndPinDesc: string;
    pinTableTitle: string;
    columns: {
      component: string;
      variable: string;
      esp32: string;
      pico: string;
      microbit: string;
      wires: string;
      role: string;
    };
    rows: {
      buttonRole: string;
      potRole: string;
      buzzerRole: string;
      twoWireColors: string;
      threeWireColors: string;
    };
    boardTipsTitle: string;
    boardTips: {
      esp32: string[];
      pico: string[];
      microbit: string[];
    };
    checklistTitle: string;
    checklistSub: string;
    checklistProgress: string;
    checklistReady: string;
    checklistItems: string[];
  };
  guide: {
    title: string;
    subtitle: string;
    objectivesTitle: string;
    objectives: string[];
    competenciesTitle: string;
    competencies: string[];
    conceptsTitle: string;
    electronicsHeading: string;
    algorithmsHeading: string;
    electronicsConcepts: GuideConcept[];
    algorithmsConcepts: GuideConcept[];
    challengesTitle: string;
    challenges: GuideChallenge[];
    questionsTitle: string;
    questionsSubtitle: string;
    questions: GuideQuestion[];
  };
  footer: {
    credit: string;
    note: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationPack> = {
  fr: {
    brandTitle: 'QliiC Lab :: Juke-Box de Noël',
    nav: {
      studio: 'Studio & Simulateur',
      wiring: 'Montage & Câblage',
      guide: 'Guide pédagogique',
    },
    actions: {
      openMicroBlocks: 'Ouvrir dans MicroBlocks',
      downloadUbp: 'Télécharger qliic-jukebox.ubp',
      copyCode: 'Copier le code',
      copied: 'Copié',
      play: 'Lecture',
      pause: 'Pause',
      step: 'Pas à pas',
      reset: 'Réinitialiser',
      pressButton: 'Appuyer sur le bouton',
      soundOn: 'Son actif',
      soundOff: 'Muet',
      showHint: 'Voir une piste de réponse',
      hideHint: 'Masquer la piste',
      resetChecklist: 'Tout décocher',
      resetPins: 'Broches par défaut',
    },
    intro: {
      heading: 'Construis et programme ton Juke-Box de Noël',
      metaLine: 'ESP32 DevKit · Raspberry Pi Pico · micro:bit · MicroBlocks RTTTL',
      parts: {
        projectTitle: '1. Le projet',
        projectBody:
          'Avec ce Juke-Box de Noël, tu transformes un petit microcontrôleur en boîte à musique programmable ! Grâce à trois chansons codées au format ringtone (RTTTL), ton buzzer joue Vive le vent, We Wish You a Merry Christmas ou Douce Nuit dès que tu le décides.',
        circuitTitle: '2. Le montage du circuit',
        circuitBody:
          'Le montage ne demande que trois composants reliés à la carte ESP32 : un potentiomètre sur la broche 34 pour choisir la chanson, un bouton-poussoir sur la broche 13 (en mode pull-up) pour lancer la musique, et un buzzer sur la broche 4 pour faire vibrer les notes.',
        experimentTitle: '3. Expérimentation',
        experimentBody:
          'Tourne le bouton rotatif du potentiomètre pour passer du mode 1 au mode 3, clique sur le bouton-poussoir ou avance note par note pour observer la fréquence en Hertz. Tu peux aussi ajuster le délai et changer les broches.',
        motivationTitle: '4. À toi de jouer !',
        motivationBody:
          'Prêt à faire résonner la magie des fêtes grâce au code ? Explore le simulateur ci-dessous, puis transfère ton programme dans MicroBlocks pour entendre ta vraie carte jouer en direct !',
      },
    },
    simulator: {
      title: 'Simulateur interactif en temps réel',
      subtitle: 'Tourne le potentiomètre pour choisir un mode (1 à 3) puis appuie sur le bouton pour jouer la mélodie.',
      boardLabel: 'Carte active',
      potentiometerLabel: 'Potentiomètre (entrée analogique)',
      buttonLabel: 'Bouton-poussoir (pull-up)',
      buzzerLabel: 'Buzzer piézo (Ringtone)',
      modeLabel: 'Mode sélectionné',
      selectedMelody: 'Mélodie prête',
      speedLabel: 'Vitesse de lecture',
      delayLabel: 'Délai anti-rebond (delai)',
      buttonHint: 'Clique sur le bouton sur la platine ou ci-dessous pour déclencher la mélodie',
      pullUpReleased: 'Relâché · Broche = 1 (HIGH)',
      pullUpPressed: 'Appuyé · Broche = 0 (LOW)',
      playingState: 'Lecture en cours',
      pausedState: 'En pause',
      idleState: 'En attente du bouton',
      noteLabel: 'Note active',
      frequencyLabel: 'Fréquence',
      progressLabel: 'Avancement',
      rtttlLabel: 'Chaîne RTTTL',
      hardwareConfigTitle: 'Configuration matérielle',
      hardwareConfigSub: 'Change de microcontrôleur ou adapte les broches : les blocs et le fichier .ubp se mettent à jour instantanément.',
      pinButtonLabel: 'Broche Bouton (pinBouton)',
      pinPotLabel: 'Broche Potentiomètre (pinPotentiometre)',
      pinBuzzerLabel: 'Broche Buzzer (pinBuzzer)',
    },
    blocks: {
      title: 'Blocs visuels MicroBlocks',
      subtitle: 'Chaque variable possède son propre bloc d’assignation et la lecture du bouton utilise le mode pull-up interne.',
      legend: {
        myBlocks: 'Mes blocs',
        control: 'Contrôle',
        pins: 'Broches',
        variables: 'Variables',
        operators: 'Opérateurs',
      },
      whenStarted: 'quand démarré',
      setVar: 'mettre',
      toVal: 'à',
      attachBuzzer: 'attacher le buzzer à la broche',
      forever: 'répéter indéfiniment',
      readAnalogPin: 'lire broche analogique',
      readPinPullUp: 'lire broche',
      ifWord: 'si',
      thenWord: 'alors',
      elseWord: 'sinon',
      notWord: 'non',
      waitMs: 'attendre',
      playRingtone: 'jouer sonnerie',
      defineBlock: 'définir',
      chooseModeCall: 'choisir mode pour',
      playMelodyCall: 'jouer mélodie',
    },
    ubp: {
      title: 'Code MicroBlocks (.ubp)',
      subtitle: 'Synchronisé avec tes numéros de broches actuels et compatible avec les bibliothèques Tone et Ringtone.',
      importGuideTitle: 'Guide d’importation dans MicroBlocks (3 étapes)',
      importSteps: [
        'Télécharge le fichier qliic-jukebox.ubp ou clique directement sur « Ouvrir dans MicroBlocks ».',
        'Branche ta carte ESP32 (ou Pico / micro:bit) en USB et clique sur l’icône de connexion dans MicroBlocks.',
        'Glisse le fichier .ubp dans la fenêtre MicroBlocks (s’il n’est pas déjà ouvert) puis clique sur Démarrer ▶.',
      ],
    },
    wiring: {
      title: 'Montage & Câblage Dupont 3 broches',
      subtitle: 'Schéma complet pour connecter le bouton, le potentiomètre et le buzzer avec le code couleur QliiC Lab (S / V / G).',
      schematicTitle: 'Schéma de câblage sur carte microcontrôleur',
      dupontZoomTitle: 'Zoom sur le connecteur Dupont 3 broches (S / V / G)',
      dupontZoomSubtitle: 'Comprendre la différence entre un câble 2 fils dans un boîtier 3 broches (bouton, buzzer) et un câble 3 fils complet (potentiomètre).',
      twoWireCaption: 'Câble 2 fils dans boîtier 3 broches (Bouton & Buzzer) : V 3V3 non connecté (NC)',
      threeWireCaption: 'Câble 3 fils jaune-vert-bleu (Potentiomètre) : jaune sur S (pin jaune), vert sur V 3V3 (pin rouge), bleu sur G (pin noire)',
      signalPinDesc: 'S (Signal) : broche jaune reliée par un fil blanc (bouton/buzzer) ou par le fil jaune sur le potentiomètre.',
      vccPinDesc: 'V 3V3 (Alimentation) : broche centrale écrite en rouge, laissée sans fil (NC) sur les modules 2 fils, reliée par le fil vert sur le potentiomètre.',
      gndPinDesc: 'G (GND / Masse) : broche noire reliée par un fil noir (bouton/buzzer) ou par le fil bleu sur le potentiomètre.',
      pinTableTitle: 'Tableau de correspondance des broches',
      columns: {
        component: 'Composant',
        variable: 'Variable MicroBlocks',
        esp32: 'ESP32 (défaut)',
        pico: 'Raspberry Pi Pico',
        microbit: 'micro:bit',
        wires: 'Câble Dupont (S / V / G)',
        role: 'Rôle dans le circuit',
      },
      rows: {
        buttonRole: 'Entrée numérique en mode pull-up interne (passe à 0 quand appuyé)',
        potRole: 'Entrée analogique 0–1023 divisée en 3 zones pour choisir la mélodie',
        buzzerRole: 'Sortie audio par modulation de fréquence (notes RTTTL)',
        twoWireColors: 'S: Blanc · V 3V3: NC · G: Noir',
        threeWireColors: 'S: Jaune · V 3V3: Vert · G: Bleu',
      },
      boardTipsTitle: 'Conseils spécifiques par carte',
      boardTips: {
        esp32: [
          'La broche GPIO 34 est une entrée analogique seule (ADC1) : idéale pour le potentiomètre car elle reste stable même si le Wi-Fi est actif.',
          'La broche GPIO 13 possède une résistance pull-up interne fiable : inutile d’ajouter une résistance externe pour le bouton.',
          'Utilise un buzzer passif sur GPIO 4 (un buzzer actif ne produit qu’un seul bip fixe et ne peut pas jouer les notes RTTTL).',
        ],
        pico: [
          'Seules les broches GP26, GP27 et GP28 disposent d’un convertisseur analogique (ADC) sur Raspberry Pi Pico.',
          'Connecte la broche V du potentiomètre sur 3V3(OUT) (broche physique 36) et jamais sur VBUS 5 V.',
          'Les broches GP14 et GP15 sont voisines d’une broche GND, ce qui facilite un câblage propre sur plaque ou shield.',
        ],
        microbit: [
          'Sur micro:bit v2, les grandes broches P0, P1 et P2 acceptent à la fois la lecture analogique et les signaux audio.',
          'Un shield d’extension à connecteurs S/V/G permet de brancher les câbles Dupont sans pinces crocodiles.',
          'Si tu utilises le haut-parleur intégré du micro:bit v2, laisse le paramètre de broche buzzer vide dans MicroBlocks.',
        ],
      },
      checklistTitle: 'Liste de vérification avant mise sous tension',
      checklistSub: 'Coche chaque étape avant de brancher le câble USB à l’ordinateur.',
      checklistProgress: 'vérifications complétées',
      checklistReady: 'Circuit vérifié : tu peux brancher ta carte en USB en toute sécurité.',
      checklistItems: [
        'Le câble USB est encore débranché pendant que j’installe ou déplace les fils Dupont.',
        'Le fil noir (bouton/buzzer) et le fil bleu (potentiomètre) sont bien reliés aux broches noires GND de la carte.',
        'Sur le bouton (broche 13) et le buzzer (broche 4), la broche centrale V 3V3 est bien laissée sans fil (NC).',
        'Sur le potentiomètre (broche 34), le fil jaune est sur la broche jaune S, le fil vert sur la broche rouge 3V3 et le fil bleu sur la broche noire GND.',
        'Aucun fil dénudé ne se touche et la carte est posée sur une surface isolante (bois ou plastique).',
        'Le buzzer installé est bien un buzzer passif capable de jouer différentes fréquences.',
      ],
    },
    guide: {
      title: 'Guide pédagogique — Atelier & Classe',
      subtitle: 'Ressources clés en main pour mener une séance de 60 à 90 minutes autour de l’électronique et de la programmation par blocs.',
      objectivesTitle: 'Objectifs d’apprentissage',
      objectives: [
        'Câbler un capteur analogique (potentiomètre), une entrée numérique (bouton pull-up) et un actionneur sonore (buzzer passif).',
        'Convertir une plage de valeurs continues (0 à 1023) en choix discrets (modes 1, 2 et 3) à l’aide de structures conditionnelles.',
        'Comprendre le lien entre fréquence électrique (en Hertz) et hauteur musicale d’une note.',
        'Structurer un programme clair en utilisant des variables nommées et des blocs personnalisés réutilisables.',
      ],
      competenciesTitle: 'Compétences visées',
      competencies: [
        'Algorithmique & logique : boucle infinie, conditions imbriquées (si ... alors ... sinon), décomposition en sous-programmes.',
        'Électronique physique : lecture de schéma S/V/G, compréhension de la logique inversée en pull-up, sécurité électrique 3,3 V.',
        'Débogage & méthode scientifique : tester une hypothèse dans le simulateur avant de transférer sur matériel réel.',
        'Créativité numérique : composer ou adapter une partition musicale au format texte RTTTL.',
      ],
      conceptsTitle: 'Notions clés du projet',
      electronicsHeading: 'Électronique',
      algorithmsHeading: 'Algorithmique',
      electronicsConcepts: [
        {
          title: 'Résistance Pull-Up interne',
          summary: 'Maintient la broche du bouton à 1 (3,3 V) au repos. Quand on appuie, le bouton relie la broche au GND et la valeur passe à 0.',
        },
        {
          title: 'Potentiomètre & Diviseur de tension',
          summary: 'En tournant le curseur, la tension sur la broche 34 varie entre 0 V et 3,3 V. Le convertisseur analogique (ADC) la transforme en nombre de 0 à 1023.',
        },
        {
          title: 'Buzzer passif & Fréquence (Hz)',
          summary: 'Le microcontrôleur envoie un signal carré rapide qui fait vibrer la membrane : 440 vibrations par seconde produisent le La (A4).',
        },
      ],
      algorithmsConcepts: [
        {
          title: 'Seuils & Découpage de plage',
          summary: 'La plage 0–1023 est découpée en trois tiers : inférieur à 341 → mode 1, inférieur à 683 → mode 2, sinon → mode 3.',
        },
        {
          title: 'Format musical RTTTL',
          summary: 'Notation compacte (durée, octave, tempo BPM, puis liste de notes) permettant de stocker une chanson entière dans une seule variable texte.',
        },
        {
          title: 'Blocs personnalisés (Mes blocs)',
          summary: 'Séparer choisirMode et jouerMelodie rend la boucle principale facile à lire, à expliquer et à faire évoluer.',
        },
      ],
      challengesTitle: 'Défis progressifs pour aller plus loin',
      challenges: [
        {
          level: 'Défi 1 · Découverte',
          title: 'Inverser l’ordre des chansons',
          description: 'Modifie les conditions dans le bloc jouerMelodie pour que Douce Nuit soit en mode 1 et Vive le vent en mode 3.',
        },
        {
          level: 'Défi 2 · Intermédiaire',
          title: 'Accélérer le tempo de Noël',
          description: 'Change la valeur b=160 dans melodie1 par b=220, puis observe l’effet sur la durée de chaque note dans le code RTTTL.',
        },
        {
          level: 'Défi 3 · Avancé',
          title: 'Ajouter une 4e mélodie',
          description: 'Crée une variable melodie4 et recalcule les 4 seuils du potentiomètre entre 0 et 1023 (indices : 256, 512, 768).',
        },
        {
          level: 'Défi 4 · Maker Expert',
          title: 'Synchroniser une DEL festive',
          description: 'Ajoute une DEL sur une broche libre (ex. GPIO 2) qui s’allume pendant la lecture de la chanson et s’éteint à la fin.',
        },
      ],
      questionsTitle: 'Questions d’investigation en classe',
      questionsSubtitle: 'Idéal pour lancer une discussion en groupe ou vérifier la compréhension des élèves.',
      questions: [
        {
          question: 'Pourquoi utilise-t-on le bloc « non (lire broche pinBouton pull-up) » au lieu de tester directement si la broche vaut vrai ?',
          hint: 'En mode pull-up, la broche est tirée vers 3,3 V (vrai / 1) quand le bouton est relâché. Appuyer sur le bouton la relie à la masse GND (faux / 0), d’où la négation « non ».',
        },
        {
          question: 'Pourquoi les seuils choisis dans choisirMode sont-ils 341 et 683 ?',
          hint: 'L’entrée analogique va de 0 à 1023 (soit 1024 valeurs). Diviser 1024 par 3 donne environ 341,3 : les trois intervalles ont donc quasiment la même largeur sur le potentiomètre.',
        },
        {
          question: 'Que se passe-t-il si on branche un buzzer actif à la place d’un buzzer passif sur la broche 4 ?',
          hint: 'Un buzzer actif possède son propre oscillateur interne fixe : il émettra toujours la même note monotone au lieu de jouer les différentes fréquences de la mélodie.',
        },
        {
          question: 'À quoi sert le petit bloc « attendre delai ms » juste après la lecture de la mélodie ?',
          hint: 'Il évite qu’un relâchement lent du bouton ou un léger rebond mécanique ne relance immédiatement la chanson une deuxième fois.',
        },
      ],
    },
    footer: {
      credit: 'QliiC Lab :: Juke-Box de Noël · Projet éducatif ouvert pour MicroBlocks',
      note: 'Conçu pour ESP32 DevKit, Raspberry Pi Pico et BBC micro:bit',
    },
  },

  en: {
    brandTitle: 'QliiC Lab :: Christmas Jukebox',
    nav: {
      studio: 'Studio & Simulator',
      wiring: 'Wiring & Assembly',
      guide: 'Teaching Guide',
    },
    actions: {
      openMicroBlocks: 'Open in MicroBlocks',
      downloadUbp: 'Download qliic-jukebox.ubp',
      copyCode: 'Copy code',
      copied: 'Copied',
      play: 'Play',
      pause: 'Pause',
      step: 'Step',
      reset: 'Reset',
      pressButton: 'Press Button',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      showHint: 'Show discussion hint',
      hideHint: 'Hide hint',
      resetChecklist: 'Uncheck all',
      resetPins: 'Default pins',
    },
    intro: {
      heading: 'Build and Code Your Christmas Jukebox',
      metaLine: 'ESP32 DevKit · Raspberry Pi Pico · micro:bit · MicroBlocks RTTTL',
      parts: {
        projectTitle: '1. About the project',
        projectBody:
          'With this Christmas Jukebox, you turn a tiny microcontroller into a programmable music box! Using three holiday tunes encoded in ringtone (RTTTL) format, your buzzer plays Jingle Bells, We Wish You a Merry Christmas, or Silent Night whenever you choose.',
        circuitTitle: '2. Wiring the circuit',
        circuitBody:
          'The circuit needs only three parts connected to your ESP32 board: a potentiometer on pin 34 to pick the song, a push button on pin 13 (in pull-up mode) to start playback, and a passive buzzer on pin 4 to play each musical note.',
        experimentTitle: '3. Experimentation',
        experimentBody:
          'Turn the potentiometer knob to switch between mode 1 and mode 3, click the push button, or step note by note to watch the frequency in Hertz. You can also adjust the delay and customize pin numbers.',
        motivationTitle: '4. Your turn to explore!',
        motivationBody:
          'Ready to bring holiday music to life with code? Try the live simulator below, then send your project straight to MicroBlocks and hear your real hardware board play!',
      },
    },
    simulator: {
      title: 'Real-Time Interactive Simulator',
      subtitle: 'Turn the potentiometer to select a mode (1 to 3), then press the button to play the ringtone melody.',
      boardLabel: 'Active board',
      potentiometerLabel: 'Potentiometer (analog input)',
      buttonLabel: 'Push Button (pull-up)',
      buzzerLabel: 'Piezo Buzzer (Ringtone)',
      modeLabel: 'Selected mode',
      selectedMelody: 'Ready melody',
      speedLabel: 'Playback speed',
      delayLabel: 'Debounce delay (delai)',
      buttonHint: 'Click the button on the board or below to trigger the selected song',
      pullUpReleased: 'Released · Pin = 1 (HIGH)',
      pullUpPressed: 'Pressed · Pin = 0 (LOW)',
      playingState: 'Playing melody',
      pausedState: 'Paused',
      idleState: 'Waiting for button',
      noteLabel: 'Active note',
      frequencyLabel: 'Frequency',
      progressLabel: 'Progress',
      rtttlLabel: 'RTTTL String',
      hardwareConfigTitle: 'Hardware Configuration',
      hardwareConfigSub: 'Switch microcontrollers or adjust pin numbers: visual blocks and the .ubp code update immediately.',
      pinButtonLabel: 'Button Pin (pinBouton)',
      pinPotLabel: 'Potentiometer Pin (pinPotentiometre)',
      pinBuzzerLabel: 'Buzzer Pin (pinBuzzer)',
    },
    blocks: {
      title: 'Visual MicroBlocks Workspace',
      subtitle: 'Each variable uses its own assignment block, and the button uses internal pull-up reading.',
      legend: {
        myBlocks: 'My Blocks',
        control: 'Control',
        pins: 'Pins',
        variables: 'Variables',
        operators: 'Operators',
      },
      whenStarted: 'when started',
      setVar: 'set',
      toVal: 'to',
      attachBuzzer: 'attach buzzer to pin',
      forever: 'forever',
      readAnalogPin: 'read analog pin',
      readPinPullUp: 'read digital pin',
      ifWord: 'if',
      thenWord: 'then',
      elseWord: 'else',
      notWord: 'not',
      waitMs: 'wait',
      playRingtone: 'play ringtone',
      defineBlock: 'define',
      chooseModeCall: 'choose mode for',
      playMelodyCall: 'play melody',
    },
    ubp: {
      title: 'MicroBlocks Code (.ubp)',
      subtitle: 'Synced with your current pin assignments and bundled with Tone and Ringtone libraries.',
      importGuideTitle: '3-Step MicroBlocks Import Guide',
      importSteps: [
        'Download qliic-jukebox.ubp or click "Open in MicroBlocks" in the top bar.',
        'Connect your ESP32 (or Pico / micro:bit) via USB and click the connect icon in MicroBlocks.',
        'Drag and drop the .ubp file into MicroBlocks (if not auto-loaded) and press Run ▶.',
      ],
    },
    wiring: {
      title: 'Wiring & 3-Pin Dupont Assembly',
      subtitle: 'Detailed schematic showing button, potentiometer, and buzzer connections using QliiC Lab S / V / G color conventions.',
      schematicTitle: 'Microcontroller Wiring Diagram',
      dupontZoomTitle: 'Close-Up: 3-Pin Dupont Connector (S / V / G)',
      dupontZoomSubtitle: 'Compare a 2-wire cable inside a 3-pin housing (button, buzzer) with a full 3-wire cable (potentiometer).',
      twoWireCaption: '2-wire cable in 3-pin housing (Button & Buzzer): center V 3V3 left unwired (NC)',
      threeWireCaption: '3-wire yellow-green-blue cable (Potentiometer): yellow to S (yellow pin), green to V 3V3 (red pin), blue to G (black pin)',
      signalPinDesc: 'S (Signal): yellow pin connected with a white wire (button/buzzer) or the yellow wire on the potentiometer.',
      vccPinDesc: 'V 3V3 (Power): center pin labeled in red, left unwired (NC) on 2-wire cables, connected to the green wire on the potentiometer.',
      gndPinDesc: 'G (GND / Ground): black pin connected with a black wire (button/buzzer) or the blue wire on the potentiometer.',
      pinTableTitle: 'Pin Mapping Reference',
      columns: {
        component: 'Component',
        variable: 'MicroBlocks Variable',
        esp32: 'ESP32 (default)',
        pico: 'Raspberry Pi Pico',
        microbit: 'micro:bit',
        wires: 'Dupont Cable (S / V / G)',
        role: 'Circuit Role',
      },
      rows: {
        buttonRole: 'Digital input with internal pull-up (reads 0 when pressed)',
        potRole: 'Analog input 0–1023 divided into 3 zones to pick the melody',
        buzzerRole: 'Frequency-modulated audio output for RTTTL melodies',
        twoWireColors: 'S: White · V 3V3: NC · G: Black',
        threeWireColors: 'S: Yellow · V 3V3: Green · G: Blue',
      },
      boardTipsTitle: 'Board-Specific Tips',
      boardTips: {
        esp32: [
          'GPIO 34 is an input-only ADC1 pin: ideal for the potentiometer and unaffected by Wi-Fi activity.',
          'GPIO 13 supports an internal pull-up resistor, so no external resistor is needed for the button.',
          'Use a passive buzzer on GPIO 4 (an active buzzer only makes one fixed beep and cannot play melodies).',
        ],
        pico: [
          'Only GP26, GP27, and GP28 support analog-to-digital (ADC) reads on Raspberry Pi Pico.',
          'Connect the potentiometer V pin to 3V3(OUT) (physical pin 36), never to 5V VBUS.',
          'GP14 and GP15 sit right next to a GND pin for clean breadboard routing.',
        ],
        microbit: [
          'Large edge pins P0, P1, and P2 support both analog reading and audio tone output.',
          'A 3-pin S/V/G breakout board lets you plug Dupont cables directly without alligator clips.',
          'On micro:bit v2, leaving the buzzer pin blank routes sound to the built-in speaker.',
        ],
      },
      checklistTitle: 'Pre-Power Safety Checklist',
      checklistSub: 'Check off each item before plugging the USB cable into your computer.',
      checklistProgress: 'checks completed',
      checklistReady: 'Wiring verified: you can safely plug in your microcontroller via USB.',
      checklistItems: [
        'The USB cable is unplugged while I connect or adjust Dupont wires.',
        'The black wire (button/buzzer) and the blue wire (potentiometer) are connected to black GND pins on the board.',
        'On the button (pin 13) and buzzer (pin 4), center pin V 3V3 is left unwired (NC).',
        'On the potentiometer (pin 34), yellow goes to the yellow S pin, green to the red 3V3 pin (never 5V), and blue to the black GND pin.',
        'No bare metal leads are touching and the board rests on a non-conductive surface.',
        'The buzzer is a passive piezo buzzer capable of playing musical frequencies.',
      ],
    },
    guide: {
      title: 'Teaching Guide — Classroom & Maker Lab',
      subtitle: 'Ready-to-use curriculum guide for a 60–90 minute hands-on session on electronics and block coding.',
      objectivesTitle: 'Learning Objectives',
      objectives: [
        'Wire an analog sensor (potentiometer), a digital input (pull-up button), and a sound actuator (passive buzzer).',
        'Map a continuous analog range (0–1023) into discrete states (modes 1, 2, and 3) with conditional logic.',
        'Connect electrical signal frequency (Hertz) to musical pitch.',
        'Organize clean block programs using named variables and reusable custom blocks.',
      ],
      competenciesTitle: 'Target Competencies',
      competencies: [
        'Algorithmic thinking: forever loops, nested if/then/else conditions, modular procedures.',
        'Physical computing: reading S/V/G schematics, inverted pull-up logic, 3.3V circuit safety.',
        'Debugging mindset: testing hypotheses in simulation before flashing physical hardware.',
        'Digital creativity: composing or remixing melodies in compact RTTTL text format.',
      ],
      conceptsTitle: 'Key Concepts',
      electronicsHeading: 'Electronics',
      algorithmsHeading: 'Algorithms',
      electronicsConcepts: [
        {
          title: 'Internal Pull-Up Resistor',
          summary: 'Keeps the button pin at 1 (3.3V) when idle. Pressing connects it to GND, pulling the reading to 0.',
        },
        {
          title: 'Potentiometer & Voltage Divider',
          summary: 'Turning the dial varies voltage on pin 34 from 0V to 3.3V; the ADC converts it to 0–1023.',
        },
        {
          title: 'Passive Buzzer & Frequency (Hz)',
          summary: 'Rapid square-wave pulses vibrate the piezo disc: 440 pulses per second produce concert A4.',
        },
      ],
      algorithmsConcepts: [
        {
          title: 'Thresholds & Range Mapping',
          summary: 'The 0–1023 span splits evenly into thirds: below 341 → mode 1, below 683 → mode 2, else → mode 3.',
        },
        {
          title: 'RTTTL Ringtone Format',
          summary: 'Compact text notation (duration, octave, BPM, note list) storing an entire song in one string variable.',
        },
        {
          title: 'Custom Blocks (My Blocks)',
          summary: 'Separating choisirMode and jouerMelodie keeps the main loop readable and easy to expand.',
        },
      ],
      challengesTitle: 'Progressive Challenges',
      challenges: [
        {
          level: 'Challenge 1 · Beginner',
          title: 'Reorder the playlist',
          description: 'Swap the conditions in jouerMelodie so Silent Night plays in mode 1 and Jingle Bells in mode 3.',
        },
        {
          level: 'Challenge 2 · Intermediate',
          title: 'Turbo holiday tempo',
          description: 'Change b=160 inside melodie1 to b=220 and observe how each note duration updates.',
        },
        {
          level: 'Challenge 3 · Advanced',
          title: 'Add a 4th holiday tune',
          description: 'Create a melodie4 variable and split 0–1023 into four equal zones (thresholds: 256, 512, 768).',
        },
        {
          level: 'Challenge 4 · Maker Pro',
          title: 'Add a festive LED indicator',
          description: 'Wire an LED on a free GPIO pin (e.g. GPIO 2) that turns on while a song plays and turns off afterward.',
        },
      ],
      questionsTitle: 'Classroom Investigation Questions',
      questionsSubtitle: 'Use these prompts to spark group discussion or check conceptual mastery.',
      questions: [
        {
          question: 'Why do we use "not (read pin pinBouton pull-up)" instead of testing if the pin is true?',
          hint: 'With pull-up enabled, the pin stays HIGH (true / 1) when released. Pressing connects it to GND (false / 0), so we invert it with "not".',
        },
        {
          question: 'Why are the threshold numbers in choisirMode set to 341 and 683?',
          hint: 'Analog values span 0 to 1023 (1024 steps). Dividing 1024 by 3 gives ~341.3, creating three equal dial zones.',
        },
        {
          question: 'What happens if you connect an active buzzer instead of a passive buzzer on pin 4?',
          hint: 'An active buzzer has a fixed internal oscillator, so it can only emit one flat beep instead of musical notes.',
        },
        {
          question: 'Why is there a short waitMillis delai block right after playing the melody?',
          hint: 'It acts as a debounce pause so holding the button slightly too long does not immediately retrigger the tune.',
        },
      ],
    },
    footer: {
      credit: 'QliiC Lab :: Christmas Jukebox · Open Educational MicroBlocks Project',
      note: 'Designed for ESP32 DevKit, Raspberry Pi Pico, and BBC micro:bit',
    },
  },

  es: {
    brandTitle: 'QliiC Lab :: Juke-Box de Navidad',
    nav: {
      studio: 'Estudio y Simulador',
      wiring: 'Montaje y Cableado',
      guide: 'Guía Pedagógica',
    },
    actions: {
      openMicroBlocks: 'Abrir en MicroBlocks',
      downloadUbp: 'Descargar qliic-jukebox.ubp',
      copyCode: 'Copiar código',
      copied: 'Copiado',
      play: 'Reproducir',
      pause: 'Pausa',
      step: 'Paso a paso',
      reset: 'Reiniciar',
      pressButton: 'Pulsar botón',
      soundOn: 'Sonido activo',
      soundOff: 'Silencio',
      showHint: 'Ver pista de respuesta',
      hideHint: 'Ocultar pista',
      resetChecklist: 'Desmarcar todo',
      resetPins: 'Pines por defecto',
    },
    intro: {
      heading: 'Construye y programa tu Juke-Box de Navidad',
      metaLine: 'ESP32 DevKit · Raspberry Pi Pico · micro:bit · MicroBlocks RTTTL',
      parts: {
        projectTitle: '1. El proyecto',
        projectBody:
          'Con este Juke-Box de Navidad conviertes un pequeño microcontrolador en una caja de música programable. Con tres villancicos en formato ringtone (RTTTL), el zumbador toca Jingle Bells, Te deseamos una Feliz Navidad o Noche de Paz.',
        circuitTitle: '2. Montaje del circuito',
        circuitBody:
          'Solo necesitas tres componentes en la placa ESP32: un potenciómetro en el pin 34 para elegir la canción, un botón en el pin 13 (en modo pull-up) para iniciar la música y un zumbador en el pin 4 para sonar las notas.',
        experimentTitle: '3. Experimentación',
        experimentBody:
          'Gira el potenciómetro para cambiar del modo 1 al 3, pulsa el botón o avanza nota a nota viendo la frecuencia en Hercios. También puedes ajustar el retardo y cambiar los pines.',
        motivationTitle: '4. ¡Tu turno de crear!',
        motivationBody:
          '¿Listo para llenar el aula de música navideña con código? Prueba el simulador interactivo y luego abre tu proyecto en MicroBlocks para escucharlo en tu placa real.',
      },
    },
    simulator: {
      title: 'Simulador interactivo en tiempo real',
      subtitle: 'Gira el potenciómetro para seleccionar un modo (1 a 3) y pulsa el botón para reproducir la melodía.',
      boardLabel: 'Placa activa',
      potentiometerLabel: 'Potenciómetro (entrada analógica)',
      buttonLabel: 'Botón pulsador (pull-up)',
      buzzerLabel: 'Zumbador piezo (Ringtone)',
      modeLabel: 'Modo seleccionado',
      selectedMelody: 'Melodía lista',
      speedLabel: 'Velocidad de reproducción',
      delayLabel: 'Retardo anti-rebote (delai)',
      buttonHint: 'Haz clic en el botón de la placa o abajo para iniciar la canción',
      pullUpReleased: 'Suelto · Pin = 1 (HIGH)',
      pullUpPressed: 'Pulsado · Pin = 0 (LOW)',
      playingState: 'Reproduciendo',
      pausedState: 'En pausa',
      idleState: 'Esperando botón',
      noteLabel: 'Nota activa',
      frequencyLabel: 'Frecuencia',
      progressLabel: 'Progreso',
      rtttlLabel: 'Cadena RTTTL',
      hardwareConfigTitle: 'Configuración de hardware',
      hardwareConfigSub: 'Cambia la placa o los pines: los bloques visuales y el archivo .ubp se actualizan al instante.',
      pinButtonLabel: 'Pin Botón (pinBouton)',
      pinPotLabel: 'Pin Potenciómetro (pinPotentiometre)',
      pinBuzzerLabel: 'Pin Zumbador (pinBuzzer)',
    },
    blocks: {
      title: 'Bloques visuales MicroBlocks',
      subtitle: 'Cada variable tiene su propio bloque de asignación y el botón usa lectura pull-up interna.',
      legend: {
        myBlocks: 'Mis bloques',
        control: 'Control',
        pins: 'Pines',
        variables: 'Variables',
        operators: 'Operadores',
      },
      whenStarted: 'al iniciar',
      setVar: 'fijar',
      toVal: 'a',
      attachBuzzer: 'conectar zumbador al pin',
      forever: 'por siempre',
      readAnalogPin: 'leer pin analógico',
      readPinPullUp: 'leer pin',
      ifWord: 'si',
      thenWord: 'entonces',
      elseWord: 'si no',
      notWord: 'no',
      waitMs: 'esperar',
      playRingtone: 'tocar melodía',
      defineBlock: 'definir',
      chooseModeCall: 'elegir modo para',
      playMelodyCall: 'tocar canción',
    },
    ubp: {
      title: 'Código MicroBlocks (.ubp)',
      subtitle: 'Sincronizado con tus pines actuales y listo con las librerías Tone y Ringtone.',
      importGuideTitle: 'Guía de importación en 3 pasos',
      importSteps: [
        'Descarga el archivo qliic-jukebox.ubp o pulsa «Abrir en MicroBlocks».',
        'Conecta tu ESP32 (o Pico / micro:bit) por USB y pulsa el icono de conexión en MicroBlocks.',
        'Arrastra el archivo .ubp a la ventana de MicroBlocks y pulsa Iniciar ▶.',
      ],
    },
    wiring: {
      title: 'Montaje y Cableado Dupont 3 pines',
      subtitle: 'Esquema detallado para conectar el botón, potenciómetro y zumbador con el estándar S / V / G.',
      schematicTitle: 'Esquema de conexiones en el microcontrolador',
      dupontZoomTitle: 'Zoom del conector Dupont 3 pines (S / V / G)',
      dupontZoomSubtitle: 'Diferencia entre cable de 2 hilos en carcasa de 3 pines (botón, zumbador) y cable de 3 hilos (potenciómetro).',
      twoWireCaption: 'Cable de 2 hilos en carcasa de 3 pines (Botón y Zumbador): V 3V3 sin cable (NC)',
      threeWireCaption: 'Cable de 3 hilos amarillo-verde-azul (Potenciómetro): amarillo en S (pin amarillo), verde en V 3V3 (pin rojo), azul en G (pin negro)',
      signalPinDesc: 'S (Señal): pin amarillo conectado con cable blanco (botón/zumbador) o cable amarillo en el potenciómetro.',
      vccPinDesc: 'V 3V3 (Alimentación): pin central en rojo, sin cable (NC) en módulos de 2 hilos y cable verde en el potenciómetro.',
      gndPinDesc: 'G (GND / Masa): pin negro conectado con cable negro (botón/zumbador) o cable azul en el potenciómetro.',
      pinTableTitle: 'Tabla de correspondencia de pines',
      columns: {
        component: 'Componente',
        variable: 'Variable MicroBlocks',
        esp32: 'ESP32 (defecto)',
        pico: 'Raspberry Pi Pico',
        microbit: 'micro:bit',
        wires: 'Cable Dupont (S / V / G)',
        role: 'Función en el circuito',
      },
      rows: {
        buttonRole: 'Entrada digital pull-up interno (pasa a 0 al pulsar)',
        potRole: 'Entrada analógica 0–1023 dividida en 3 zonas de melodía',
        buzzerRole: 'Salida de audio por frecuencia (notas RTTTL)',
        twoWireColors: 'S: Blanco · V 3V3: NC · G: Negro',
        threeWireColors: 'S: Amarillo · V 3V3: Verde · G: Azul',
      },
      boardTipsTitle: 'Consejos por placa',
      boardTips: {
        esp32: [
          'GPIO 34 es una entrada analógica ADC1 exclusiva: estable incluso con Wi-Fi activo.',
          'GPIO 13 incluye resistencia pull-up interna: no necesitas resistencia externa.',
          'Usa un zumbador pasivo en GPIO 4 para poder reproducir distintas notas musicales.',
        ],
        pico: [
          'Solo GP26, GP27 y GP28 permiten lectura analógica ADC en Raspberry Pi Pico.',
          'Conecta V del potenciómetro a 3V3(OUT), nunca a 5V VBUS.',
          'GP14 y GP15 están junto a un pin GND para un cableado limpio.',
        ],
        microbit: [
          'Los pines P0, P1 y P2 admiten lectura analógica y salida de tono.',
          'Una placa de expansión S/V/G facilita conectar cables Dupont directamente.',
          'En micro:bit v2, dejar el pin del zumbador vacío usa el altavoz integrado.',
        ],
      },
      checklistTitle: 'Lista de verificación antes de encender',
      checklistSub: 'Marca cada punto antes de conectar el cable USB.',
      checklistProgress: 'verificaciones completadas',
      checklistReady: 'Circuito comprobado: ya puedes conectar la placa por USB.',
      checklistItems: [
        'El cable USB está desconectado mientras conecto los cables Dupont.',
        'El cable negro (botón/zumbador) y el cable azul (potenciómetro) están conectados a pines negros GND.',
        'En el botón (pin 13) y zumbador (pin 4), el pin central V 3V3 está libre (NC).',
        'En el potenciómetro (pin 34), el cable amarillo va al pin amarillo S, el verde al pin rojo 3V3 (nunca 5V) y el azul al pin negro GND.',
        'No hay cables pelados tocándose y la placa descansa sobre superficie aislante.',
        'El zumbador utilizado es pasivo y reproduce múltiples frecuencias.',
      ],
    },
    guide: {
      title: 'Guía pedagógica — Aula y Taller Maker',
      subtitle: 'Material listo para una sesión de 60 a 90 minutos de electrónica y programación por bloques.',
      objectivesTitle: 'Objetivos de aprendizaje',
      objectives: [
        'Conectar un sensor analógico, una entrada digital pull-up y un actuador sonoro.',
        'Convertir una lectura continua (0–1023) en 3 modos discretos mediante condicionales.',
        'Relacionar la frecuencia eléctrica en Hercios con la altura musical de las notas.',
        'Estructurar programas claros con variables y bloques personalizados.',
      ],
      competenciesTitle: 'Competencias clave',
      competencies: [
        'Pensamiento algorítmico: bucle infinito, condicionales anidados y modularidad.',
        'Electrónica física: lectura de esquemas S/V/G, lógica inversa pull-up y seguridad 3.3V.',
        'Depuración científica: probar en simulación antes de cargar en la placa.',
        'Creatividad digital: editar o crear melodías en formato RTTTL.',
      ],
      conceptsTitle: 'Conceptos clave',
      electronicsHeading: 'Electrónica',
      algorithmsHeading: 'Algoritmia',
      electronicsConcepts: [
        {
          title: 'Resistencia Pull-Up interna',
          summary: 'Mantiene el pin en 1 (3.3V) en reposo; al pulsar se conecta a GND y pasa a 0.',
        },
        {
          title: 'Potenciómetro y Divisor de tensión',
          summary: 'Al girar varía el voltaje de 0V a 3.3V y el ADC lo convierte en un número de 0 a 1023.',
        },
        {
          title: 'Zumbador pasivo y Frecuencia (Hz)',
          summary: 'Pulsos rápidos hacen vibrar la membrana: 440 Hz generan la nota La (A4).',
        },
      ],
      algorithmsConcepts: [
        {
          title: 'Umbrales y Mapeo de rango',
          summary: 'El rango 0–1023 se divide en tres tercios: <341 modo 1, <683 modo 2, resto modo 3.',
        },
        {
          title: 'Formato musical RTTTL',
          summary: 'Notación de texto compacta para almacenar una canción completa en una variable.',
        },
        {
          title: 'Bloques personalizados',
          summary: 'Separar choisirMode y jouerMelodie mantiene el bucle principal claro y mantenible.',
        },
      ],
      challengesTitle: 'Retos progresivos',
      challenges: [
        {
          level: 'Reto 1 · Inicial',
          title: 'Cambiar el orden de los villancicos',
          description: 'Intercambia las condiciones en jouerMelodie para poner Noche de Paz en el modo 1.',
        },
        {
          level: 'Reto 2 · Intermedio',
          title: 'Acelerar el tempo',
          description: 'Cambia b=160 en melodie1 por b=220 y escucha la diferencia.',
        },
        {
          level: 'Reto 3 · Avanzado',
          title: 'Añadir una 4ª melodía',
          description: 'Crea melodie4 y divide 0–1023 en 4 zonas (umbrales 256, 512, 768).',
        },
        {
          level: 'Reto 4 · Experto',
          title: 'LED sincronizado con la música',
          description: 'Añade un LED en GPIO 2 que se encienda mientras suena la melodía.',
        },
      ],
      questionsTitle: 'Preguntas de investigación en clase',
      questionsSubtitle: 'Preguntas para debatir en grupo y afianzar la comprensión.',
      questions: [
        {
          question: '¿Por qué usamos «no (leer pin pinBouton pull-up)» para detectar la pulsación?',
          hint: 'En pull-up, el pin vale 1 sin pulsar y baja a 0 al conectar con GND al pulsar.',
        },
        {
          question: '¿Por qué se usan los umbrales 341 y 683 en choisirMode?',
          hint: '1024 valores divididos entre 3 dan 341,3 por zona: así cada canción ocupa un tercio del giro.',
        },
        {
          question: '¿Qué ocurre si usamos un zumbador activo en lugar de uno pasivo?',
          hint: 'Un zumbador activo solo emite un pitido fijo y no puede tocar distintas notas musicales.',
        },
        {
          question: '¿Para qué sirve la pausa «esperar delai ms» después de tocar la melodía?',
          hint: 'Evita que un rebote del botón vuelva a lanzar la canción inmediatamente.',
        },
      ],
    },
    footer: {
      credit: 'QliiC Lab :: Juke-Box de Navidad · Proyecto educativo abierto para MicroBlocks',
      note: 'Diseñado para ESP32 DevKit, Raspberry Pi Pico y BBC micro:bit',
    },
  },

  pt: {
    brandTitle: 'QliiC Lab :: Jukebox de Natal',
    nav: {
      studio: 'Estúdio e Simulador',
      wiring: 'Montagem e Ligações',
      guide: 'Guia Pedagógico',
    },
    actions: {
      openMicroBlocks: 'Abrir no MicroBlocks',
      downloadUbp: 'Baixar qliic-jukebox.ubp',
      copyCode: 'Copiar código',
      copied: 'Copiado',
      play: 'Tocar',
      pause: 'Pausar',
      step: 'Passo a passo',
      reset: 'Reiniciar',
      pressButton: 'Apertar botão',
      soundOn: 'Som ligado',
      soundOff: 'Mudo',
      showHint: 'Ver dica de resposta',
      hideHint: 'Ocultar dica',
      resetChecklist: 'Desmarcar tudo',
      resetPins: 'Pinos padrão',
    },
    intro: {
      heading: 'Construa e programe sua Jukebox de Natal',
      metaLine: 'ESP32 DevKit · Raspberry Pi Pico · micro:bit · MicroBlocks RTTTL',
      parts: {
        projectTitle: '1. O projeto',
        projectBody:
          'Com esta Jukebox de Natal, você transforma um microcontrolador em uma caixinha de música programável! Usando três músicas em formato ringtone (RTTTL), o buzzer toca Bate o Sino, Desejamos um Feliz Natal ou Noite Feliz.',
        circuitTitle: '2. Montagem do circuito',
        circuitBody:
          'O circuito usa apenas três peças ligadas ao ESP32: um potenciômetro no pino 34 para escolher a música, um botão no pino 13 (modo pull-up) para iniciar e um buzzer passivo no pino 4 para tocar as notas.',
        experimentTitle: '3. Experimentação',
        experimentBody:
          'Gire o potenciômetro para alternar do modo 1 ao 3, clique no botão ou avance nota por nota observando a frequência em Hertz. Você também pode ajustar o atraso e os pinos.',
        motivationTitle: '4. Sua vez de explorar!',
        motivationBody:
          'Pronto para espalhar música natalina com código? Teste no simulador abaixo e envie seu programa para o MicroBlocks para ouvir na placa real!',
      },
    },
    simulator: {
      title: 'Simulador interativo em tempo real',
      subtitle: 'Gire o potenciômetro para escolher um modo (1 a 3) e pressione o botão para tocar a melodia.',
      boardLabel: 'Placa ativa',
      potentiometerLabel: 'Potenciômetro (entrada analógica)',
      buttonLabel: 'Botão de pressão (pull-up)',
      buzzerLabel: 'Buzzer piezo (Ringtone)',
      modeLabel: 'Modo selecionado',
      selectedMelody: 'Melodia pronta',
      speedLabel: 'Velocidade',
      delayLabel: 'Atraso anti-repique (delai)',
      buttonHint: 'Clique no botão na placa ou abaixo para iniciar a música',
      pullUpReleased: 'Solto · Pino = 1 (HIGH)',
      pullUpPressed: 'Pressionado · Pino = 0 (LOW)',
      playingState: 'Tocando',
      pausedState: 'Pausado',
      idleState: 'Aguardando botão',
      noteLabel: 'Nota atual',
      frequencyLabel: 'Frequência',
      progressLabel: 'Progresso',
      rtttlLabel: 'Texto RTTTL',
      hardwareConfigTitle: 'Configuração de hardware',
      hardwareConfigSub: 'Troque a placa ou personalize os pinos: os blocos e o arquivo .ubp atualizam automaticamente.',
      pinButtonLabel: 'Pino Botão (pinBouton)',
      pinPotLabel: 'Pino Potenciômetro (pinPotentiometre)',
      pinBuzzerLabel: 'Pino Buzzer (pinBuzzer)',
    },
    blocks: {
      title: 'Blocos visuais MicroBlocks',
      subtitle: 'Cada variável tem seu próprio bloco de atribuição e o botão usa leitura pull-up interna.',
      legend: {
        myBlocks: 'Meus blocos',
        control: 'Controle',
        pins: 'Pinos',
        variables: 'Variáveis',
        operators: 'Operadores',
      },
      whenStarted: 'quando iniciado',
      setVar: 'definir',
      toVal: 'para',
      attachBuzzer: 'conectar buzzer ao pino',
      forever: 'sempre',
      readAnalogPin: 'ler pino analógico',
      readPinPullUp: 'ler pino',
      ifWord: 'se',
      thenWord: 'então',
      elseWord: 'senão',
      notWord: 'não',
      waitMs: 'esperar',
      playRingtone: 'tocar toque',
      defineBlock: 'definir',
      chooseModeCall: 'escolher modo para',
      playMelodyCall: 'tocar melodia',
    },
    ubp: {
      title: 'Código MicroBlocks (.ubp)',
      subtitle: 'Sincronizado com seus pinos atuais e pronto com as bibliotecas Tone e Ringtone.',
      importGuideTitle: 'Guia de importação em 3 passos',
      importSteps: [
        'Baixe o arquivo qliic-jukebox.ubp ou clique em "Abrir no MicroBlocks".',
        'Conecte sua placa ESP32 (ou Pico / micro:bit) via USB e clique no ícone de conexão.',
        'Arraste o arquivo .ubp para o MicroBlocks e clique em Iniciar ▶.',
      ],
    },
    wiring: {
      title: 'Montagem e Ligações Dupont 3 pinos',
      subtitle: 'Esquema detalhado para conectar botão, potenciômetro e buzzer no padrão S / V / G.',
      schematicTitle: 'Esquema de ligação no microcontrolador',
      dupontZoomTitle: 'Zoom no conector Dupont 3 pinos (S / V / G)',
      dupontZoomSubtitle: 'Compare o cabo de 2 fios no conector de 3 pinos (botão e buzzer) com o cabo completo de 3 fios (potenciômetro).',
      twoWireCaption: 'Cabo 2 fios em conector 3 pinos (Botão e Buzzer): pino central V 3V3 sem fio (NC)',
      threeWireCaption: 'Cabo 3 fios amarelo-verde-azul (Potenciômetro): amarelo em S (pino amarelo), verde em V 3V3 (pino vermelho), azul em G (pino preto)',
      signalPinDesc: 'S (Sinal): pino amarelo ligado por fio branco (botão/buzzer) ou fio amarelo no potenciômetro.',
      vccPinDesc: 'V 3V3 (Alimentação): pino central em vermelho, sem fio (NC) nos módulos de 2 fios e fio verde no potenciômetro.',
      gndPinDesc: 'G (GND / Terra): pino preto ligado por fio preto (botão/buzzer) ou fio azul no potenciômetro.',
      pinTableTitle: 'Tabela de pinos',
      columns: {
        component: 'Componente',
        variable: 'Variável MicroBlocks',
        esp32: 'ESP32 (padrão)',
        pico: 'Raspberry Pi Pico',
        microbit: 'micro:bit',
        wires: 'Cabo Dupont (S / V / G)',
        role: 'Função no circuito',
      },
      rows: {
        buttonRole: 'Entrada digital com pull-up interno (lê 0 quando pressionado)',
        potRole: 'Entrada analógica 0–1023 dividida em 3 faixas de música',
        buzzerRole: 'Saída de áudio por frequência (notas RTTTL)',
        twoWireColors: 'S: Branco · V 3V3: NC · G: Preto',
        threeWireColors: 'S: Amarelo · V 3V3: Verde · G: Azul',
      },
      boardTipsTitle: 'Dicas por placa',
      boardTips: {
        esp32: [
          'GPIO 34 é entrada analógica ADC1 exclusiva: ideal para o potenciômetro.',
          'GPIO 13 possui resistor pull-up interno confiável para o botão.',
          'Use buzzer passivo no GPIO 4 para tocar todas as notas musicais.',
        ],
        pico: [
          'Somente GP26, GP27 e GP28 possuem entrada analógica ADC no Pico.',
          'Ligue o pino V do potenciômetro em 3V3(OUT), nunca em 5V VBUS.',
          'GP14 e GP15 ficam próximos a um pino GND para facilitar a montagem.',
        ],
        microbit: [
          'Os pinos P0, P1 e P2 suportam leitura analógica e saída de som.',
          'Uma placa de expansão S/V/G permite encaixar conectores Dupont facilmente.',
          'No micro:bit v2, deixar o pino do buzzer vazio usa o alto-falante interno.',
        ],
      },
      checklistTitle: 'Checklist antes de ligar na USB',
      checklistSub: 'Verifique cada item antes de alimentar a placa.',
      checklistProgress: 'itens verificados',
      checklistReady: 'Circuito conferido: você já pode conectar a placa via USB com segurança.',
      checklistItems: [
        'O cabo USB está desconectado durante a montagem dos fios.',
        'O fio preto (botão/buzzer) e o fio azul (potenciômetro) estão ligados aos pinos pretos GND.',
        'No botão (pino 13) e no buzzer (pino 4), o pino central V 3V3 está sem fio (NC).',
        'No potenciômetro (pino 34), o fio amarelo vai ao pino amarelo S, o verde ao pino vermelho 3V3 (nunca 5V) e o azul ao pino preto GND.',
        'Nenhum fio desencapado está em curto e a placa está sobre superfície isolante.',
        'O buzzer utilizado é passivo e reproduz várias frequências.',
      ],
    },
    guide: {
      title: 'Guia Pedagógico — Sala de Aula e Oficina',
      subtitle: 'Roteiro pronto para uma aula prática de 60 a 90 minutos em eletrônica e lógica.',
      objectivesTitle: 'Objetivos de aprendizagem',
      objectives: [
        'Ligar um sensor analógico, uma entrada digital pull-up e um atuador sonoro.',
        'Transformar valores contínuos (0–1023) em 3 modos discretos usando condicionais.',
        'Relacionar frequência elétrica (Hertz) com a altura das notas musicais.',
        'Organizar o código com variáveis claras e blocos personalizados.',
      ],
      competenciesTitle: 'Competências desenvolvidas',
      competencies: [
        'Lógica algorítmica: laço infinito, condicionais aninhados e modularização.',
        'Eletrônica física: leitura de esquemas S/V/G, lógica pull-up e segurança em 3,3 V.',
        'Depuração: validar o comportamento no simulador antes do hardware.',
        'Criatividade digital: criar novas melodias no padrão RTTTL.',
      ],
      conceptsTitle: 'Conceitos-chave',
      electronicsHeading: 'Eletrônica',
      algorithmsHeading: 'Algoritmos',
      electronicsConcepts: [
        {
          title: 'Resistor Pull-Up interno',
          summary: 'Mantém o pino em 1 (3,3 V) em repouso; ao apertar, liga ao GND e lê 0.',
        },
        {
          title: 'Potenciômetro e Divisor de tensão',
          summary: 'Girar o eixo varia a tensão de 0 V a 3,3 V e o ADC converte em 0–1023.',
        },
        {
          title: 'Buzzer passivo e Frequência (Hz)',
          summary: 'Pulsos quadrados fazem o disco vibrar: 440 Hz produzem a nota Lá (A4).',
        },
      ],
      algorithmsConcepts: [
        {
          title: 'Limiares e Mapeamento',
          summary: 'A faixa 0–1023 é dividida em três partes iguais: <341 modo 1, <683 modo 2, senão modo 3.',
        },
        {
          title: 'Formato RTTTL',
          summary: 'Notação textual compacta que guarda uma melodia inteira em uma única variável.',
        },
        {
          title: 'Blocos personalizados',
          summary: 'Separar choisirMode e jouerMelodie torna o programa mais legível e reutilizável.',
        },
      ],
      challengesTitle: 'Desafios progressivos',
      challenges: [
        {
          level: 'Desafio 1 · Iniciante',
          title: 'Inverter a ordem das músicas',
          description: 'Altere jouerMelodie para tocar Noite Feliz no modo 1 e Bate o Sino no modo 3.',
        },
        {
          level: 'Desafio 2 · Intermediário',
          title: 'Acelerar o ritmo',
          description: 'Mude b=160 em melodie1 para b=220 e observe o efeito no tempo das notas.',
        },
        {
          level: 'Desafio 3 · Avançado',
          title: 'Adicionar uma 4ª música',
          description: 'Crie melodie4 e divida 0–1023 em 4 faixas (256, 512, 768).',
        },
        {
          level: 'Desafio 4 · Maker Expert',
          title: 'LED natalino sincronizado',
          description: 'Ligue um LED no GPIO 2 para acender enquanto a música estiver tocando.',
        },
      ],
      questionsTitle: 'Perguntas de investigação em sala',
      questionsSubtitle: 'Questões para estimular a reflexão e discussão coletiva.',
      questions: [
        {
          question: 'Por que usamos "não (ler pino pinBouton pull-up)" para detectar o clique?',
          hint: 'Com pull-up, o pino fica em 1 solto e cai para 0 quando pressionado.',
        },
        {
          question: 'Por que os limites em choisirMode são 341 e 683?',
          hint: '1024 valores divididos por 3 dão cerca de 341, criando três faixas iguais no potenciômetro.',
        },
        {
          question: 'O que acontece se usarmos um buzzer ativo no pino 4?',
          hint: 'Um buzzer ativo só produz um único apito fixo e não consegue tocar notas variadas.',
        },
        {
          question: 'Qual a função do bloco "esperar delai ms" ao final da música?',
          hint: 'Evita que o botão acione a melodia duas vezes seguidas por repique mecânico.',
        },
      ],
    },
    footer: {
      credit: 'QliiC Lab :: Jukebox de Natal · Projeto educacional aberto para MicroBlocks',
      note: 'Criado para ESP32 DevKit, Raspberry Pi Pico e BBC micro:bit',
    },
  },

  de: {
    brandTitle: 'QliiC Lab :: Weihnachts-Jukebox',
    nav: {
      studio: 'Studio & Simulator',
      wiring: 'Aufbau & Verkabelung',
      guide: 'Lehrleitfaden',
    },
    actions: {
      openMicroBlocks: 'In MicroBlocks öffnen',
      downloadUbp: 'qliic-jukebox.ubp laden',
      copyCode: 'Code kopieren',
      copied: 'Kopiert',
      play: 'Abspielen',
      pause: 'Pause',
      step: 'Einzelschritt',
      reset: 'Zurücksetzen',
      pressButton: 'Taster drücken',
      soundOn: 'Ton an',
      soundOff: 'Stumm',
      showHint: 'Lösungshinweis zeigen',
      hideHint: 'Hinweis verbergen',
      resetChecklist: 'Alle zurücksetzen',
      resetPins: 'Standard-Pins',
    },
    intro: {
      heading: 'Baue und programmiere deine Weihnachts-Jukebox',
      metaLine: 'ESP32 DevKit · Raspberry Pi Pico · micro:bit · MicroBlocks RTTTL',
      parts: {
        projectTitle: '1. Das Projekt',
        projectBody:
          'Mit dieser Weihnachts-Jukebox verwandelst du einen kleinen Mikrocontroller in eine programmierbare Spieluhr! Drei Weihnachtslieder im Ringtone-Format (RTTTL) lassen deinen Summer Jingle Bells, We Wish You a Merry Christmas oder Stille Nacht spielen.',
        circuitTitle: '2. Schaltungsaufbau',
        circuitBody:
          'Du brauchst nur drei Bauteile am ESP32: ein Potentiometer an Pin 34 für die Liedwahl, einen Taster an Pin 13 (im Pull-up-Modus) zum Starten und einen passiven Summer an Pin 4 für die Töne.',
        experimentTitle: '3. Experimentieren',
        experimentBody:
          'Drehe am Potentiometer für Modus 1 bis 3, klicke auf den Taster oder gehe Schritt für Schritt durch jede Note samt Frequenz in Hertz. Du kannst auch Verzögerung und Pins anpassen.',
        motivationTitle: '4. Jetzt bist du dran!',
        motivationBody:
          'Bereit für weihnachtliche Musik aus eigenem Code? Teste alles im Live-Simulator und lade dein Projekt direkt in MicroBlocks auf dein echtes Board!',
      },
    },
    simulator: {
      title: 'Interaktiver Echtzeit-Simulator',
      subtitle: 'Wähle mit dem Potentiometer Modus 1 bis 3 und drücke den Taster, um die Melodie abzuspielen.',
      boardLabel: 'Aktives Board',
      potentiometerLabel: 'Potentiometer (Analogeingang)',
      buttonLabel: 'Taster (Pull-up)',
      buzzerLabel: 'Piezo-Summer (Ringtone)',
      modeLabel: 'Gewählter Modus',
      selectedMelody: 'Bereite Melodie',
      speedLabel: 'Abspielgeschwindigkeit',
      delayLabel: 'Entprell-Pause (delai)',
      buttonHint: 'Klicke auf den Taster auf der Platine oder unten, um das Lied zu starten',
      pullUpReleased: 'Losgelassen · Pin = 1 (HIGH)',
      pullUpPressed: 'Gedrückt · Pin = 0 (LOW)',
      playingState: 'Spielt ab',
      pausedState: 'Pausiert',
      idleState: 'Wartet auf Taster',
      noteLabel: 'Aktive Note',
      frequencyLabel: 'Frequenz',
      progressLabel: 'Fortschritt',
      rtttlLabel: 'RTTTL-Zeichenkette',
      hardwareConfigTitle: 'Hardware-Konfiguration',
      hardwareConfigSub: 'Wechsle das Board oder passe die Pins an: Blöcke und .ubp-Code aktualisieren sich sofort.',
      pinButtonLabel: 'Taster-Pin (pinBouton)',
      pinPotLabel: 'Potentiometer-Pin (pinPotentiometre)',
      pinBuzzerLabel: 'Summer-Pin (pinBuzzer)',
    },
    blocks: {
      title: 'Visuelle MicroBlocks-Blöcke',
      subtitle: 'Jede Variable hat einen eigenen Zuweisungsblock und der Taster liest mit internem Pull-up.',
      legend: {
        myBlocks: 'Meine Blöcke',
        control: 'Steuerung',
        pins: 'Pins',
        variables: 'Variablen',
        operators: 'Operatoren',
      },
      whenStarted: 'wenn gestartet',
      setVar: 'setze',
      toVal: 'auf',
      attachBuzzer: 'Summer an Pin anschließen',
      forever: 'wiederhole fortlaufend',
      readAnalogPin: 'lies Analog-Pin',
      readPinPullUp: 'lies Pin',
      ifWord: 'wenn',
      thenWord: 'dann',
      elseWord: 'sonst',
      notWord: 'nicht',
      waitMs: 'warte',
      playRingtone: 'spiele Klingelton',
      defineBlock: 'definiere',
      chooseModeCall: 'wähle Modus für',
      playMelodyCall: 'spiele Melodie',
    },
    ubp: {
      title: 'MicroBlocks-Code (.ubp)',
      subtitle: 'Synchronisiert mit deinen aktuellen Pins inklusive Tone- und Ringtone-Bibliotheken.',
      importGuideTitle: 'Import in MicroBlocks (3 Schritte)',
      importSteps: [
        'Lade qliic-jukebox.ubp herunter oder klicke oben auf „In MicroBlocks öffnen“.',
        'Verbinde dein ESP32 (oder Pico / micro:bit) per USB und klicke auf das Verbinden-Symbol.',
        'Ziehe die .ubp-Datei in MicroBlocks und klicke auf Start ▶.',
      ],
    },
    wiring: {
      title: 'Aufbau & 3-Pin-Dupont-Verkabelung',
      subtitle: 'Detaillierter Schaltplan nach dem QliiC-Lab-Farbstandard (S / V / G).',
      schematicTitle: 'Verdrahtungsplan am Mikrocontroller',
      dupontZoomTitle: 'Zoom: 3-Pin-Dupont-Stecker (S / V / G)',
      dupontZoomSubtitle: 'Unterschied zwischen 2-adrigem Kabel im 3-Pin-Gehäuse (Taster, Summer) und 3-adrigem Kabel (Potentiometer).',
      twoWireCaption: '2-adrig im 3-Pin-Gehäuse (Taster & Summer): mittlerer Pin V 3V3 unbelegt (NC)',
      threeWireCaption: '3-adriges Kabel Gelb-Grün-Blau (Potentiometer): Gelb an S (gelber Pin), Grün an V 3V3 (roter Pin), Blau an G (schwarzer Pin)',
      signalPinDesc: 'S (Signal): gelber Pin mit weißem Kabel (Taster/Summer) oder gelbem Kabel beim Potentiometer.',
      vccPinDesc: 'V 3V3 (Versorgung): mittlerer Pin rot beschriftet, bei 2-adrigen Kabeln unbelegt (NC), beim Potentiometer mit grünem Kabel verbunden.',
      gndPinDesc: 'G (GND / Masse): schwarzer Pin mit schwarzem Kabel (Taster/Summer) oder blauem Kabel beim Potentiometer.',
      pinTableTitle: 'Pin-Zuordnungstabelle',
      columns: {
        component: 'Bauteil',
        variable: 'MicroBlocks-Variable',
        esp32: 'ESP32 (Standard)',
        pico: 'Raspberry Pi Pico',
        microbit: 'micro:bit',
        wires: 'Dupont-Kabel (S / V / G)',
        role: 'Aufgabe in der Schaltung',
      },
      rows: {
        buttonRole: 'Digitaleingang mit internem Pull-up (wird 0 beim Drücken)',
        potRole: 'Analogeingang 0–1023 in 3 Bereiche für die Liedwahl geteilt',
        buzzerRole: 'Frequenz-Tonausgang für RTTTL-Melodien',
        twoWireColors: 'S: Weiß · V 3V3: NC · G: Schwarz',
        threeWireColors: 'S: Gelb · V 3V3: Grün · G: Blau',
      },
      boardTipsTitle: 'Board-spezifische Tipps',
      boardTips: {
        esp32: [
          'GPIO 34 ist ein reiner ADC1-Eingang – perfekt für das Potentiometer.',
          'GPIO 13 bietet einen stabilen internen Pull-up-Widerstand für den Taster.',
          'Verwende an GPIO 4 unbedingt einen passiven Summer für musikalische Töne.',
        ],
        pico: [
          'Nur GP26, GP27 und GP28 verfügen über ADC-Eingänge am Raspberry Pi Pico.',
          'Schließe V des Potentiometers an 3V3(OUT) an, niemals an 5V VBUS.',
          'GP14 und GP15 liegen direkt neben einem GND-Pin.',
        ],
        microbit: [
          'Die großen Pins P0, P1 und P2 unterstützen Analogeingang und Tonausgabe.',
          'Ein S/V/G-Breakout-Board erlaubt direktes Stecken von Dupont-Kabeln.',
          'Beim micro:bit v2 nutzt ein leerer Summer-Pin den eingebauten Lautsprecher.',
        ],
      },
      checklistTitle: 'Checkliste vor dem Einschalten',
      checklistSub: 'Prüfe jeden Punkt, bevor du das USB-Kabel einsteckst.',
      checklistProgress: 'Prüfpunkte erledigt',
      checklistReady: 'Alles geprüft: Du kannst dein Board sicher per USB verbinden.',
      checklistItems: [
        'Das USB-Kabel ist beim Stecken der Dupont-Kabel noch getrennt.',
        'Das schwarze Kabel (Taster/Summer) und das blaue Kabel (Potentiometer) sind mit schwarzen GND-Pins verbunden.',
        'Bei Taster (Pin 13) und Summer (Pin 4) bleibt der mittlere Pin V 3V3 frei (NC).',
        'Beim Potentiometer (Pin 34) geht Gelb an den gelben Pin S, Grün an den roten Pin 3V3 (nicht 5V) und Blau an den schwarzen Pin GND.',
        'Keine blanken Kontakte berühren sich und das Board liegt isoliert.',
        'Es ist ein passiver Piezo-Summer für variable Frequenzen verbaut.',
      ],
    },
    guide: {
      title: 'Lehrleitfaden — Unterricht & Maker-Workshop',
      subtitle: 'Kompakter Leitfaden für eine 60- bis 90-minütige Einheit zu Elektronik und Blockprogrammierung.',
      objectivesTitle: 'Lernziele',
      objectives: [
        'Einen Analogsensor, einen Pull-up-Taster und einen passiven Summer korrekt verdrahten.',
        'Einen kontinuierlichen Wert (0–1023) per Bedingungen in 3 Modi abbilden.',
        'Den Zusammenhang zwischen Frequenz (Hz) und Tonhöhe verstehen.',
        'Code mit Variablen und eigenen Blöcken übersichtlich strukturieren.',
      ],
      competenciesTitle: 'Geförderte Kompetenzen',
      competencies: [
        'Algorithmik: Endlosschleife, verschachtelte Wenn-dann-sonst-Verzweigungen, eigene Blöcke.',
        'Physikalische Elektronik: S/V/G-Schaltpläne, Pull-up-Logik, 3,3-V-Sicherheit.',
        'Fehlersuche: Verhalten im Simulator testen vor dem Übertragen auf Hardware.',
        'Digitale Kreativität: eigene RTTTL-Melodien komponieren.',
      ],
      conceptsTitle: 'Schlüsselbegriffe',
      electronicsHeading: 'Elektronik',
      algorithmsHeading: 'Algorithmik',
      electronicsConcepts: [
        {
          title: 'Interner Pull-Up-Widerstand',
          summary: 'Hält den Taster-Pin im Ruhezustand auf 1 (3,3 V). Beim Drücken verbindet er mit GND (0).',
        },
        {
          title: 'Potentiometer & Spannungsteiler',
          summary: 'Durch Drehen ändert sich die Spannung von 0 bis 3,3 V; der ADC liefert 0–1023.',
        },
        {
          title: 'Passiver Summer & Frequenz (Hz)',
          summary: 'Schnelle Impulse lassen die Membran schwingen: 440 Hz ergeben den Kammerton A4.',
        },
      ],
      algorithmsConcepts: [
        {
          title: 'Schwellenwerte & Bereichsteilung',
          summary: 'Der Bereich 0–1023 wird gedrittelt: <341 → Modus 1, <683 → Modus 2, sonst → Modus 3.',
        },
        {
          title: 'RTTTL-Klingeltonformat',
          summary: 'Kompakte Textnotation für ganze Melodien innerhalb einer einzelnen Textvariable.',
        },
        {
          title: 'Eigene Blöcke',
          summary: 'choisirMode und jouerMelodie halten die Hauptschleife klar und leicht erweiterbar.',
        },
      ],
      challengesTitle: 'Aufbauende Herausforderungen',
      challenges: [
        {
          level: 'Challenge 1 · Einstieg',
          title: 'Liedreihenfolge tauschen',
          description: 'Ändere jouerMelodie so, dass Stille Nacht in Modus 1 und Jingle Bells in Modus 3 spielt.',
        },
        {
          level: 'Challenge 2 · Mittel',
          title: 'Weihnachts-Tempo erhöhen',
          description: 'Ändere b=160 in melodie1 auf b=220 und beobachte die verkürzte Notendauer.',
        },
        {
          level: 'Challenge 3 · Fortgeschritten',
          title: 'Ein 4. Lied hinzufügen',
          description: 'Lege melodie4 an und teile 0–1023 in 4 Zonen (256, 512, 768).',
        },
        {
          level: 'Challenge 4 · Maker-Profi',
          title: 'LED im Takt steuern',
          description: 'Schließe eine LED an GPIO 2 an, die während des Liedes leuchtet.',
        },
      ],
      questionsTitle: 'Forschungsfragen für die Klasse',
      questionsSubtitle: 'Perfekt für Klassengespräche und Lernzielkontrollen.',
      questions: [
        {
          question: 'Warum prüfen wir „nicht (lies Pin pinBouton pull-up)“ statt direkt auf wahr?',
          hint: 'Mit Pull-up ist der Pin losgelassen 1 und wird beim Drücken auf GND (0) gezogen.',
        },
        {
          question: 'Warum liegen die Schwellen in choisirMode bei 341 und 683?',
          hint: '1024 Werte geteilt durch 3 ergeben rund 341,3 – drei gleich große Drehbereiche.',
        },
        {
          question: 'Was passiert, wenn statt eines passiven ein aktiver Summer an Pin 4 hängt?',
          hint: 'Ein aktiver Summer piept nur mit einer festen Frequenz und kann keine Melodie spielen.',
        },
        {
          question: 'Wozu dient „warte delai ms“ direkt nach dem Lied?',
          hint: 'Es entprellt den Taster und verhindert einen sofortigen Neustart beim Loslassen.',
        },
      ],
    },
    footer: {
      credit: 'QliiC Lab :: Weihnachts-Jukebox · Offenes Bildungsprojekt für MicroBlocks',
      note: 'Entwickelt für ESP32 DevKit, Raspberry Pi Pico und BBC micro:bit',
    },
  },

  ar: {
    brandTitle: 'QliiC Lab :: صندوق موسيقى العيد',
    nav: {
      studio: 'الاستوديو والمحاكي',
      wiring: 'التركيب والتوصيل',
      guide: 'الدليل التربوي',
    },
    actions: {
      openMicroBlocks: 'فتح في MicroBlocks',
      downloadUbp: 'تحميل qliic-jukebox.ubp',
      copyCode: 'نسخ الكود',
      copied: 'تم النسخ',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      step: 'خطوة بخطوة',
      reset: 'إعادة ضبط',
      pressButton: 'اضغط الزر',
      soundOn: 'الصوت مفعل',
      soundOff: 'صامت',
      showHint: 'عرض تلميح الإجابة',
      hideHint: 'إخفاء التلميح',
      resetChecklist: 'إلغاء تحديد الكل',
      resetPins: 'الأطراف الافتراضية',
    },
    intro: {
      heading: 'ابنِ وبرمج صندوق موسيقى العيد الخاص بك',
      metaLine: 'ESP32 DevKit · Raspberry Pi Pico · micro:bit · MicroBlocks RTTTL',
      parts: {
        projectTitle: '1. وصف المشروع',
        projectBody:
          'في هذا المشروع ستحوّل لوحة متحكم دقيقة صغيرة إلى صندوق موسيقى قابل للبرمجة! باستخدام ثلاث مقطوعات بصيغة النغمات (RTTTL)، سيعزف الجرس الإلكتروني ألحان العيد المفضلة لديك بضغطة زر.',
        circuitTitle: '2. تركيب الدائرة',
        circuitBody:
          'تحتاج الدائرة إلى ثلاثة مكونات فقط متصلة بلوحة ESP32: مقاومة متغيرة على الطرف 34 لاختيار اللحن، وزر ضغط على الطرف 13 (بوضع Pull-up) لبدء العزف، وجرس بيزو سلبي على الطرف 4 لإخراج النغمات.',
        experimentTitle: '3. التجربة والاستكشاف',
        experimentBody:
          'أدر قرص المقاومة المتغيرة للتبديل بين الأوضاع من 1 إلى 3، ثم اضغط على الزر أو تقدّم نغمةً تلو الأخرى لمتابعة التردد بالهرتز. يمكنك أيضاً تعديل التأخير وأرقام الأطراف.',
        motivationTitle: '4. حان دورك للإبداع!',
        motivationBody:
          'هل أنت مستعد لصناعة الموسيقى بالبرمجة؟ جرّب المحاكي التفاعلي أدناه ثم افتح مشروعك في MicroBlocks لتسمع لوحتك الحقيقية تعزف مباشرة!',
      },
    },
    simulator: {
      title: 'المحاكي التفاعلي بالزمن الحقيقي',
      subtitle: 'أدر المقاومة المتغيرة لاختيار الوضع (1 إلى 3) ثم اضغط الزر لتشغيل اللحن.',
      boardLabel: 'اللوحة النشطة',
      potentiometerLabel: 'المقاومة المتغيرة (مدخل تماثلي)',
      buttonLabel: 'زر الضغط (Pull-up)',
      buzzerLabel: 'جرس البيزو (Ringtone)',
      modeLabel: 'الوضع المختار',
      selectedMelody: 'اللحن الجاهز',
      speedLabel: 'سرعة التشغيل',
      delayLabel: 'تأخير منع الارتداد (delai)',
      buttonHint: 'انقر على الزر على اللوحة أو بالأسفل لتشغيل اللحن المختار',
      pullUpReleased: 'غير مضغوط · الطرف = 1 (HIGH)',
      pullUpPressed: 'مضغوط · الطرف = 0 (LOW)',
      playingState: 'جارٍ العزف',
      pausedState: 'متوقف مؤقتاً',
      idleState: 'بانتظار ضغط الزر',
      noteLabel: 'النغمة الحالية',
      frequencyLabel: 'التردد',
      progressLabel: 'التقدم',
      rtttlLabel: 'نص RTTTL',
      hardwareConfigTitle: 'إعدادات العتاد والأطراف',
      hardwareConfigSub: 'غيّر اللوحة أو أرقام الأطراف لتتحدث اللبنات وملف .ubp فوراً.',
      pinButtonLabel: 'طرف الزر (pinBouton)',
      pinPotLabel: 'طرف المقاومة المتغيرة (pinPotentiometre)',
      pinBuzzerLabel: 'طرف الجرس (pinBuzzer)',
    },
    blocks: {
      title: 'لبنات MicroBlocks المرئية',
      subtitle: 'لكل متغير لبنة تعيين مستقلة، وقراءة الزر تستخدم مقاومة الرفع الداخلية Pull-up.',
      legend: {
        myBlocks: 'لبناتي',
        control: 'التحكم',
        pins: 'الأطراف',
        variables: 'المتغيرات',
        operators: 'العمليات',
      },
      whenStarted: 'عند البدء',
      setVar: 'اجعل',
      toVal: 'مساوياً',
      attachBuzzer: 'اربط الجرس بالطرف',
      forever: 'كرر باستمرار',
      readAnalogPin: 'اقرأ الطرف التماثلي',
      readPinPullUp: 'اقرأ الطرف',
      ifWord: 'إذا',
      thenWord: 'فإن',
      elseWord: 'وإلا',
      notWord: 'ليس',
      waitMs: 'انتظر',
      playRingtone: 'اعزف النغمة',
      defineBlock: 'عرّف',
      chooseModeCall: 'اختر الوضع للقيمة',
      playMelodyCall: 'اعزف اللحن',
    },
    ubp: {
      title: 'كود MicroBlocks (.ubp)',
      subtitle: 'متزامن مع إعدادات الأطراف الحالية ومزود بمكتبتي Tone و Ringtone.',
      importGuideTitle: 'دليل الاستيراد في 3 خطوات',
      importSteps: [
        'حمّل ملف qliic-jukebox.ubp أو انقر على «فتح في MicroBlocks» في الأعلى.',
        'صل لوحة ESP32 (أو Pico أو micro:bit) عبر USB وانقر على أيقونة الاتصال في MicroBlocks.',
        'اسحب ملف .ubp إلى نافذة MicroBlocks ثم اضغط زر التشغيل ▶.',
      ],
    },
    wiring: {
      title: 'التركيب وتوصيلات Dupont ثلاثية الأطراف',
      subtitle: 'مخطط تفصيلي لتوصيل الزر والمقاومة المتغيرة والجرس وفق ترميز الألوان S / V / G.',
      schematicTitle: 'مخطط التوصيل على المتحكم الدقيق',
      dupontZoomTitle: 'تكبير موصل Dupont ثلاثي الأطراف (S / V / G)',
      dupontZoomSubtitle: 'الفرق بين كابل بسلكين داخل غلاف ثلاثي (الزر والجرس) وكابل بثلاثة أسلاك (المقاومة المتغيرة).',
      twoWireCaption: 'كابل بسلكين في غلاف ثلاثي (الزر والجرس): الطرف الأوسط V 3V3 بدون سلك (NC)',
      threeWireCaption: 'كابل بثلاثة أسلاك أصفر-أخضر-أزرق (المقاومة المتغيرة): الأصفر على S (الطرف الأصفر)، والأخضر على V 3V3 (الطرف الأحمر)، والأزرق على G (الطرف الأسود)',
      signalPinDesc: 'S (الإشارة): طرف أصفر متصل بسلك أبيض (الزر/الجرس) أو بالسلك الأصفر في المقاومة المتغيرة.',
      vccPinDesc: 'V 3V3 (التغذية): طرف أوسط مكتوب بالأحمر، يُترك بدون سلك (NC) في وحدات السلكين ويُوصل بالسلك الأخضر في المقاومة المتغيرة.',
      gndPinDesc: 'G (الأرضي GND): طرف أسود متصل بسلك أسود (الزر/الجرس) أو بالسلك الأزرق في المقاومة المتغيرة.',
      pinTableTitle: 'جدول تطابق الأطراف',
      columns: {
        component: 'المكوّن',
        variable: 'متغير MicroBlocks',
        esp32: 'ESP32 (افتراضي)',
        pico: 'Raspberry Pi Pico',
        microbit: 'micro:bit',
        wires: 'كابل Dupont (S / V / G)',
        role: 'الدور في الدائرة',
      },
      rows: {
        buttonRole: 'مدخل رقمي بوضع Pull-up داخلي (يصبح 0 عند الضغط)',
        potRole: 'مدخل تماثلي 0–1023 مقسّم إلى 3 نطاقات لاختيار اللحن',
        buzzerRole: 'مخرج صوتي بتعديل التردد لعزف نغمات RTTTL',
        twoWireColors: 'S: أبيض · V 3V3: NC · G: أسود',
        threeWireColors: 'S: أصفر · V 3V3: أخضر · G: أزرق',
      },
      boardTipsTitle: 'نصائح خاصة بكل لوحة',
      boardTips: {
        esp32: [
          'الطرف GPIO 34 مخصص للإدخال التماثلي ADC1 فقط، وهو مثالي ومستقر للمقاومة المتغيرة.',
          'الطرف GPIO 13 يضم مقاومة رفع داخلية موثوقة، فلا حاجة لمقاومة خارجية للزر.',
          'استخدم جرساً سلبياً (Passive Buzzer) على GPIO 4 لعزف الترددات الموسيقية.',
        ],
        pico: [
          'فقط الأطراف GP26 و GP27 و GP28 تدعم القراءة التماثلية ADC في Raspberry Pi Pico.',
          'صل طرف V للمقاومة المتغيرة بـ 3V3(OUT) وليس بـ 5V VBUS أبداً.',
          'الأطراف GP14 و GP15 قريبة من طرف GND لتسهيل التوصيل المنظم.',
        ],
        microbit: [
          'الأطراف الكبيرة P0 و P1 و P2 تدعم القراءة التماثلية وإخراج النغمات.',
          'تسهل لوحة التوسعة S/V/G توصيل أسلاك Dupont مباشرة.',
          'في micro:bit v2، ترك طرف الجرس فارغاً يشغّل مكبر الصوت المدمج.',
        ],
      },
      checklistTitle: 'قائمة التحقق قبل التوصيل بالكهرباء',
      checklistSub: 'تحقق من كل بند قبل توصيل كابل USB بالحاسوب.',
      checklistProgress: 'بنود مكتملة',
      checklistReady: 'تم فحص الدائرة بنجاح: يمكنك توصيل اللوحة عبر USB بأمان.',
      checklistItems: [
        'كابل USB مفصول أثناء تركيب أو تعديل أسلاك Dupont.',
        'السلك الأسود (الزر/الجرس) والسلك الأزرق (المقاومة المتغيرة) متصلان بأطراف GND السوداء على اللوحة.',
        'في الزر (طرف 13) والجرس (طرف 4)، الطرف الأوسط V 3V3 متروك بدون سلك (NC).',
        'في المقاومة المتغيرة (طرف 34)، السلك الأصفر على الطرف الأصفر S والأخضر على الطرف الأحمر 3V3 (وليس 5V) والأزرق على الطرف الأسود GND.',
        'لا توجد أسلاك مكشوفة متلامسة واللوحة موضوعة على سطح عازل.',
        'الجرس المستخدم هو جرس بيزو سلبي قادر على عزف ترددات متعددة.',
      ],
    },
    guide: {
      title: 'الدليل التربوي — للصف وورش الصنّاع',
      subtitle: 'موارد جاهزة لحصة عملية مدتها 60 إلى 90 دقيقة في الإلكترونيات والبرمجة باللبنات.',
      objectivesTitle: 'الأهداف التعليمية',
      objectives: [
        'توصيل حساس تماثلي، ومدخل رقمي بوضع Pull-up، ومشغّل صوتي سلبي.',
        'تحويل قراءة مستمرة (0–1023) إلى 3 أوضاع منفصلة باستخدام الجمل الشرطية.',
        'فهم العلاقة بين التردد الكهربائي بالهرتز وطبقة الصوت الموسيقية.',
        'تنظيم البرنامج باستخدام متغيرات واضحة ولبنات مخصصة قابلة لإعادة الاستخدام.',
      ],
      competenciesTitle: 'الكفاءات المستهدفة',
      competencies: [
        'التفكير الخوارزمي: الحلقة اللانهائية، الشروط المتداخلة، وتقسيم البرنامج.',
        'الإلكترونيات العملية: قراءة مخطط S/V/G، منطق Pull-up المعكوس، وأمان 3.3 فولت.',
        'استكشاف الأخطاء: اختبار الفرضيات في المحاكي قبل النقل للعتاد الحقيقي.',
        'الإبداع الرقمي: تأليف أو تعديل ألحان جديدة بصيغة RTTTL.',
      ],
      conceptsTitle: 'المفاهيم الأساسية',
      electronicsHeading: 'الإلكترونيات',
      algorithmsHeading: 'الخوارزميات',
      electronicsConcepts: [
        {
          title: 'مقاومة الرفع الداخلية (Pull-Up)',
          summary: 'تحافظ على الطرف عند القيمة 1 (3.3 فولت) في السكون، وعند الضغط يتصل بالأرضي فتصبح القيمة 0.',
        },
        {
          title: 'المقاومة المتغيرة ومقسّم الجهد',
          summary: 'عند التدوير يتغير الجهد بين 0 و 3.3 فولت ويحوله المحول التماثلي إلى رقم بين 0 و 1023.',
        },
        {
          title: 'الجرس السلبي والتردد (Hz)',
          summary: 'النبضات السريعة تهز الغشاء: 440 نبضة في الثانية تنتج نغمة لا (A4).',
        },
      ],
      algorithmsConcepts: [
        {
          title: 'العتبات وتقسيم النطاق',
          summary: 'يُقسّم النطاق 0–1023 إلى ثلاثة أثلاث: أقل من 341 وضع 1، أقل من 683 وضع 2، وإلا وضع 3.',
        },
        {
          title: 'صيغة RTTTL الموسيقية',
          summary: 'تدوين نصي مضغوط يخزن أغنية كاملة داخل متغير نصي واحد.',
        },
        {
          title: 'اللبنات المخصصة (لبناتي)',
          summary: 'فصل choisirMode و jouerMelodie يجعل الحلقة الرئيسية سهلة القراءة والتطوير.',
        },
      ],
      challengesTitle: 'تحديات متدرجة',
      challenges: [
        {
          level: 'تحدي 1 · مبتدئ',
          title: 'عكس ترتيب الألحان',
          description: 'عدّل الشروط في jouerMelodie بحيث تكون ليلة هادئة في الوضع 1 وأجراس العيد في الوضع 3.',
        },
        {
          level: 'تحدي 2 · متوسط',
          title: 'تسريع إيقاع اللحن',
          description: 'غيّر b=160 في melodie1 إلى b=220 ولاحظ تغيّر سرعة النغمات.',
        },
        {
          level: 'تحدي 3 · متقدم',
          title: 'إضافة لحن رابع',
          description: 'أنشئ متغير melodie4 وأعد حساب العتبات الأربع بين 0 و 1023 (256، 512، 768).',
        },
        {
          level: 'تحدي 4 · خبير',
          title: 'مصباح LED متزامن مع الموسيقى',
          description: 'أضف مصباح LED على طرف حر مثل GPIO 2 ليضيء أثناء العزف وينطفئ عند انتهائه.',
        },
      ],
      questionsTitle: 'أسئلة استقصائية للصف',
      questionsSubtitle: 'مناسبة لفتح النقاش الجماعي والتحقق من فهم المفاهيم.',
      questions: [
        {
          question: 'لماذا نستخدم «ليس (اقرأ الطرف pinBouton pull-up)» بدلاً من فحص القيمة الصحيحة مباشرة؟',
          hint: 'في وضع Pull-up يكون الطرف 1 عند عدم الضغط وينخفض إلى 0 عند الضغط، لذلك نستخدم النفي.',
        },
        {
          question: 'لماذا اختيرت العتبتان 341 و 683 في choisirMode؟',
          hint: 'قسمة 1024 قيمة على 3 تعطي نحو 341.3، مما يجعل كل لحن يشغل ثلث دوران المقاومة المتغيرة.',
        },
        {
          question: 'ماذا يحدث عند توصيل جرس نشط بدلاً من جرس سلبي على الطرف 4؟',
          hint: 'الجرس النشط يصدر صفيراً ثابتاً واحداً فقط ولا يستطيع عزف النغمات المختلفة.',
        },
        {
          question: 'ما فائدة لبنة الانتظار «انتظر delai مللي ثانية» بعد العزف؟',
          hint: 'تمنع إعادة تشغيل اللحن فوراً بسبب ارتداد الزر أو التأخر في رفع الإصبع.',
        },
      ],
    },
    footer: {
      credit: 'QliiC Lab :: صندوق موسيقى العيد · مشروع تعليمي مفتوح لـ MicroBlocks',
      note: 'مصمم لـ ESP32 DevKit و Raspberry Pi Pico و BBC micro:bit',
    },
  },
};
