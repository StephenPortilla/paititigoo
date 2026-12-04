/**
 * ============================================================================
 * PAITITI GO — CONFIGURACIÓN CENTRALIZADA (EDITABLE EN 5 SEGUNDOS)
 * Desarrollado por Devlogueando Studios (Stephen Martí Portilla Neyra)
 * ============================================================================
 */

// 1. ENLACES PRINCIPALES EDITABLES
export const DOWNLOAD_URL = 'https://drive.google.com/file/d/1fGdzavS17PzdwCZu4rEkBe9CbT6JMNZS/view?usp=sharing';
export const ITCH_URL = DOWNLOAD_URL; // Alias de compatibilidad
export const TRAILER_YOUTUBE_URL = ''; // Ej: 'https://www.youtube.com/watch?v=TU_ID_AQUI' (Si está vacío y no hay /assets/trailer.mp4, activa el Teaser Cinemático Procedural en tiempo real)
export const CONTACT_EMAIL = 'contacto@devlogueando.com';

// 2. METADATOS DEL PROYECTO Y ESTUDIO
export const STUDIO_INFO = {
  gameTitle: 'PAITITI GO',
  subtitle: 'En busca de la Ciudad Perdida del Oro Inca',
  studio: 'Devlogueando Studios',
  author: 'Stephen Martí Portilla Neyra',
  location: 'Trujillo, Perú',
  engine: 'Unreal Engine 5.8',
  architecture: 'Híbrida C++ + Blueprints + WebUI (HTML/CSS/JS)',
  platform: 'PC · Windows 10/11 (64-bit)',
  targetFps: '60+ FPS Estables Optimizado',
  version: 'Build Oficial v1.0 · UE 5.8',
  coordinates: "13°09'24\"S · 71°35'48\"W // VALLE DE PAITITI",
};

// 3. RUTAS DE ASSETS EN /public/assets/ (CON FALLBACK AUTOMÁTICO)
export const ASSET_PATHS = {
  logo: '/assets/logo.jpeg',
  trailerMp4: '/assets/trailer.mp4',
  pressKitZip: '/assets/PaititiGO_PressKit.zip',
  menuCapture: '/assets/menu.png',
  captures: [
    '/assets/menu.png',
    '/assets/cap1.png',
    '/assets/cap2.png',
    '/assets/cap3.png',
    '/assets/cap4.png',
    '/assets/cap5.png',
  ],
};

// 4. LAS 3 ZONAS DEL VALLE (SCROLL HORIZONTAL CINEMATOGRÁFICO)
export const VALLEY_ZONES = [
  {
    id: 'zona-01',
    code: 'ZONA 01',
    name: 'Claro Inicial',
    subtitle: 'Reconocimiento · Suministros · Preparación Táctica',
    threatLevel: 'BAJO [NIVEL 01]',
    threatColor: '#22C55E',
    altitude: '1,420 m s.n.m.',
    relicsInZone: 'Reliquias 01 — 02',
    description:
      'Punto de inserción bañado por la niebla esmeralda del amanecer amazónico. Una zona segura diseñada para calibrar el movimiento, recolectar suministros médicos botánicos y preparar el arsenal antes de internarse en la espesura.',
    highlights: [
      'Perímetro despejado sin depredadores letales',
      'Acopio inicial de Pociones de Selva (+35 Vitalidad)',
      'Avistamiento de los primeros monolitos solares del camino inca',
    ],
    fauna: ['Aves Amazónicas', 'Mariposas Bioluminiscentes', 'Rastros Territoriales'],
    accent: '#22C55E',
    sceneVariant: 'clearing',
    captureSrc: '/assets/cap1.png',
  },
  {
    id: 'zona-02',
    code: 'ZONA 02',
    name: 'Selva Densa y Primeras Ruinas',
    subtitle: 'Vegetación Alta · Guardianes Ancestrales · Fauna Hostil',
    threatLevel: 'ALTO [NIVEL 02]',
    threatColor: '#E5B84B',
    altitude: '1,890 m s.n.m.',
    relicsInZone: 'Reliquias 03 — 07',
    description:
      'El dosel arbóreo bloquea el sol y las ruinas ciclópeas emergen entre raíces gigantes. Aquí acecha la fauna salvaje territorial junto a guardianes ancestrales que custodian con ferocidad las primeras Reliquias Doradas.',
    highlights: [
      'Emboscadas dinámicas entre follaje instanciado (HISM)',
      'Guardianes ancestrales patrullando portales trapezoidales',
      'Uso crítico del Machete Selvático y lectura del entorno sonoro',
    ],
    fauna: ['Jaguar Imperial', 'Leopardo de Niebla', 'Ocelote Acechador', 'Guardianes Ancestrales'],
    accent: '#E5B84B',
    sceneVariant: 'jungle',
    captureSrc: '/assets/cap2.png',
  },
  {
    id: 'zona-03',
    code: 'ZONA 03',
    name: 'Ruinas Profundas, Acantilados y Laguna',
    subtitle: 'Clímax del Valle · Pantera Negra · Las 12 Reliquias Doradas',
    threatLevel: 'LETAL [NIVEL MÁXIMO]',
    threatColor: '#A855F7',
    altitude: '2,640 m s.n.m.',
    relicsInZone: 'Reliquias 08 — 12',
    description:
      'El corazón sagrado e inexplorado de Paititi. Acantilados vertiginosos desembocan en una laguna ceremonial espejada bajo el eclipse místico, donde la letal Pantera Negra y la máxima concentración de enemigos resguardan el tesoro final.',
    highlights: [
      'Enfrentamiento cumbre contra la Pantera Negra alfa',
      'Dominio total de la Lanza Inca Dorada y gestión de vitalidad',
      'Santuario de la Laguna: recolección final de las 12 Reliquias Doradas',
    ],
    fauna: ['Pantera Negra Alfa', 'Élite de Guardianes Solares', 'Manada del Acantilado'],
    accent: '#FFE27A',
    sceneVariant: 'sanctuary',
    captureSrc: '/assets/cap4.png',
  },
];

// 5. ARSENAL Y SUPERVIVENCIA (SLOTS 1 - 4)
export const ARSENAL_ITEMS = [
  {
    slot: '1',
    keyLabel: '[1]',
    id: 'fists',
    name: 'Puños de Explorador',
    category: 'Combate Cuerpo a Cuerpo Base',
    tag: ' VELOCIDAD ÁGIL',
    description:
      'Guardia táctica de supervivencia cuerpo a cuerpo. Permite encadenar golpes rápidos sin penalización de peso y reaccionar al instante ante emboscadas repentinas.',
    stats: [
      { label: 'Daño de Impacto', value: 42 },
      { label: 'Velocidad de Ataque', value: 92 },
      { label: 'Alcance Efectivo', value: 35 },
    ],
    accent: '#22C55E',
  },
  {
    slot: '2',
    keyLabel: '[2]',
    id: 'machete',
    name: 'Machete Selvático',
    category: 'Hoja Táctica de Expedición',
    tag: 'CORTE VELOZ',
    description:
      'Acero templado de monte equilibrado para combate cercano en la Selva Densa. Ideal para repeler ataques de Ocelotes y Leopardos con tajos diagonales precisos.',
    stats: [
      { label: 'Daño de Corte', value: 74 },
      { label: 'Velocidad de Ataque', value: 78 },
      { label: 'Alcance Efectivo', value: 58 },
    ],
    accent: '#E5B84B',
  },
  {
    slot: '3',
    keyLabel: '[3]',
    id: 'spear',
    name: 'Lanza Inca Dorada',
    category: 'Reliquia Bélica Imperial',
    tag: 'DAÑO SOLAR CRÍTICO',
    description:
      'Arma ancestral forjada en aleación de oro solar del Tahuantinsuyo. Otorga superioridad de distancia y perforación letal frente a Guardianes Ancestrales y la Pantera Negra.',
    stats: [
      { label: 'Daño Perforante', value: 96 },
      { label: 'Velocidad de Ataque', value: 68 },
      { label: 'Alcance Efectivo', value: 94 },
    ],
    accent: '#FFE27A',
  },
  {
    slot: '4',
    keyLabel: '[4]',
    id: 'potion',
    name: 'Poción de Selva',
    category: 'Alquimia Botánica Amazónica',
    tag: '+35 VITALIDAD',
    description:
      'Extracto concentrado de flora bioluminiscente sagrada del valle. Al consumirse restaura de inmediato +35 puntos de Vitalidad para sobrevivir en los acantilados finales.',
    stats: [
      { label: 'Restauración (+35 HP)', value: 88 },
      { label: 'Velocidad de Uso', value: 95 },
      { label: 'Pureza Bioluminiscente', value: 100 },
    ],
    accent: '#22C55E',
  },
];

// 6. TRAJES INTERCAMBIABLES (VITRINA HOLOGRÁFICA 3D)
export const CHARACTER_SUITS = [
  {
    id: 'explorador-base',
    name: 'Explorador Base',
    role: 'Atuendo Oficial de Expedición',
    unlockMethod: 'Desbloqueado desde el Inicio',
    priceSim: 'INCLUIDO',
    auraColor: '#22C55E',
    secondaryColor: '#E5B84B',
    glowRgba: 'rgba(34, 197, 94, 0.42)',
    lore: 'Indumentaria transpirable y resistente diseñada para soportar la humedad extrema de la cuenca amazónica sin sacrificar agilidad al escalar ruinas.',
    specs: {
      mobility: 90,
      resilience: 65,
      stealth: 78,
      solarResonance: 55,
    },
  },
  {
    id: 'agente-tactico',
    name: 'Agente Táctico',
    role: 'Operador de Reconocimiento Nocturno',
    unlockMethod: 'Tienda In-Game [T] · Cosmético No Invasivo',
    priceSim: 'S/ 9.90 · Yape / Tarjeta',
    auraColor: '#38BDF8',
    secondaryColor: '#22C55E',
    glowRgba: 'rgba(56, 189, 248, 0.42)',
    lore: 'Tejido balístico ultraligero de polímero oscuro con arnés táctico y visor de telemetría para infiltrarse silenciosamente entre jaguares y guardianes.',
    specs: {
      mobility: 94,
      resilience: 78,
      stealth: 96,
      solarResonance: 68,
    },
  },
  {
    id: 'guardian-paladin',
    name: 'Guardián Paladín',
    role: 'Baluarte Ceremonial de los Andes',
    unlockMethod: 'Tienda In-Game [T] · Cosmético Épico',
    priceSim: 'S/ 14.90 · Yape / Tarjeta',
    auraColor: '#A855F7',
    secondaryColor: '#E5B84B',
    glowRgba: 'rgba(168, 85, 247, 0.46)',
    lore: 'Placas sacro-líticas inspiradas en la guardia del eclipse incaico. Canaliza energía mística violeta mientras resiste las emboscadas de las Ruinas Profundas.',
    specs: {
      mobility: 76,
      resilience: 95,
      stealth: 70,
      solarResonance: 90,
    },
  },
  {
    id: 'guardian-dorado',
    name: 'Guardián Dorado',
    role: 'Avatar Supremo del Sol de Paititi',
    unlockMethod: 'Tienda In-Game [T] · Edición Legendaria',
    priceSim: 'S/ 19.90 · Yape / Tarjeta',
    auraColor: '#FFE27A',
    secondaryColor: '#E5B84B',
    glowRgba: 'rgba(255, 226, 122, 0.55)',
    lore: 'Armadura ceremonial bañada en el oro líquido inmortal de Inti. Irradia un halo solar viviente que ilumina las penumbras de la Laguna Sagrada.',
    specs: {
      mobility: 88,
      resilience: 96,
      stealth: 75,
      solarResonance: 100,
    },
  },
];

// 7. GALERÍA OFICIAL (MENÚ WEBUI + CAP1 - CAP5 REALES EN UNREAL ENGINE 5.8)
export const GALLERY_CAPTURES = [
  {
    id: 'menu',
    src: '/assets/menu.png',
    code: 'WEBUI // HUD_01',
    title: 'Menú Interactivo & Guardián Paladín 3D',
    zone: 'Interfaz WebUI · Vista 3D en Vivo',
    caption: 'Interfaz HTML/CSS/JS integrada sobre el Valle Sagrado con acceso a Inventario, Tienda Paititi y rotación 3D del traje activo.',
    variant: 3,
    aspect: 'tall',
  },
  {
    id: 'cap1',
    src: '/assets/cap1.png',
    code: 'ARCHIVO // CAP_01',
    title: 'Dosel Amazónico y Cordillera del Valle',
    zone: 'Zona 01 · Claro e Inserción',
    caption: 'Vegetación amazónica optimizada mediante instanciación HISM rodeada por montañas, río turquesa y templos lejanos.',
    variant: 1,
    aspect: 'wide',
  },
  {
    id: 'cap2',
    src: '/assets/cap2.png',
    code: 'ARCHIVO // CAP_02',
    title: 'Recinto de las Columnas Monolíticas',
    zone: 'Zona 02 · Primeras Ruinas',
    caption: 'Interior ceremonial tallado en roca ancestral con antorchas ardientes y salida directa hacia la ribera sagrada.',
    variant: 2,
    aspect: 'tall',
  },
  {
    id: 'cap3',
    src: '/assets/cap3.png',
    code: 'ARCHIVO // CAP_03',
    title: 'Ribera Turquesa y Pórtico Lítico',
    zone: 'Zona 02–03 · Transición Acuática',
    caption: 'Aguas cristalinas del valle custodiadas por portales trapezoidales incas bajo palmeras tropicales.',
    variant: 4,
    aspect: 'standard',
  },
  {
    id: 'cap4',
    src: '/assets/cap4.png',
    code: 'ARCHIVO // CAP_04',
    title: 'Cascada Sagrada y Puente de Pilares',
    zone: 'Zona 03 · Ruta al Santuario',
    caption: 'Puente monumental elevado sobre la laguna junto a la caída de agua que marca el ingreso a los dominios finales.',
    variant: 5,
    aspect: 'wide',
  },
  {
    id: 'cap5',
    src: '/assets/cap5.png',
    code: 'ARCHIVO // CAP_05',
    title: 'Cartografía Aérea de la Península de Paititi',
    zone: 'Clímax · Las 12 Reliquias Doradas',
    caption: 'Panorámica completa del nivel en Unreal Engine 5.8: peñascos gemelos, plataformas lacustres y el Gran Templo Dorado.',
    variant: 5,
    aspect: 'standard',
  },
];

// 8. CONTROLES OFICIALES INTERACTIVOS
export const GAME_CONTROLS = [
  {
    key: 'W',
    code: 'KeyW',
    group: 'Movimiento',
    action: 'Avanzar hacia el objetivo',
    detail: 'Desplazamiento táctico frontal con transición fluida de animación en terreno irregular.',
  },
  {
    key: 'A',
    code: 'KeyA',
    group: 'Movimiento',
    action: 'Flanquear a la Izquierda',
    detail: 'Evasión lateral izquierda para esquivar embestidas de jaguares y proyectiles.',
  },
  {
    key: 'S',
    code: 'KeyS',
    group: 'Movimiento',
    action: 'Retroceder / Mantener Distancia',
    detail: 'Repliegue controlado manteniendo la línea visual sobre amenazas cercanas.',
  },
  {
    key: 'D',
    code: 'KeyD',
    group: 'Movimiento',
    action: 'Flanquear a la Derecha',
    detail: 'Posicionamiento lateral derecho para rodear escudos de Guardianes Ancestrales.',
  },
  {
    key: 'ESPACIO',
    code: 'Space',
    wide: 'space',
    group: 'Acrobacia',
    action: 'Salto Táctico de Plataformas',
    detail: 'Salto calibrado en C++ para sortear cornisas rotas, raíces y acantilados en la Zona 03.',
  },
  {
    key: 'CLIC IZQ',
    code: 'MouseLeft',
    wide: 'mouse',
    group: 'Combate',
    action: 'Ejecutar Ataque / Usar Ítem Activo',
    detail: 'Desencadena combos cuerpo a cuerpo (Puños, Machete, Lanza) o bebe la Poción equipada.',
  },
  {
    key: '1',
    code: 'Digit1',
    group: 'Arsenal',
    action: 'Equipar Puños de Explorador',
    detail: 'Cambio instantáneo a combate ligero sin armas para movilidad inmediata.',
  },
  {
    key: '2',
    code: 'Digit2',
    group: 'Arsenal',
    action: 'Desenvainar Machete Selvático',
    detail: 'Equipa la hoja de monte de corte rápido para duelos a corta distancia.',
  },
  {
    key: '3',
    code: 'Digit3',
    group: 'Arsenal',
    action: 'Empuñar Lanza Inca Dorada',
    detail: 'Activa el arma ceremonial de máximo daño y alcance contra jefes del valle.',
  },
  {
    key: '4',
    code: 'Digit4',
    group: 'Supervivencia',
    action: 'Poción de Selva (+35 Vitalidad)',
    detail: 'Consume brebaje botánico para recuperar +35 HP en situaciones críticas.',
  },
  {
    key: 'T',
    code: 'KeyT',
    accent: 'gold',
    group: 'WebUI Store',
    action: 'Abrir Tienda In-Game (WebUI)',
    detail: 'Despliega interfaz HTML/JS embebida con simulación de pago vía Yape y Tarjeta.',
  },
  {
    key: 'F1',
    code: 'F1',
    group: 'Telemetría UE5',
    action: 'Diagnóstico FPS / Frame Time',
    detail: 'Muestra u oculta en vivo el monitor de rendimiento (FPS y milisegundos por cuadro).',
  },
  {
    key: 'F2',
    code: 'F2',
    group: 'Telemetría UE5',
    action: 'Modo Vista / Escalado Gráfico',
    detail: 'Ajuste rápido de perfiles de renderizado y distancias de culling en tiempo real.',
  },
  {
    key: 'F3',
    code: 'F3',
    group: 'Telemetría UE5',
    action: 'Estadísticas de Instanciación HISM',
    detail: 'Auditoría técnica de llamadas de dibujado, memoria y mallas jerárquicas.',
  },
];

// 9. LAS 12 RELIQUIAS DORADAS (MINI-JUEGO EN EL HUD DE LA WEB)
export const TWELVE_RELICS = [
  { id: 1, name: 'Disco Solar de Inti', hint: 'Se despierta al cruzar el Portal del Eclipse hacia el Hero', type: 'scroll' },
  { id: 2, name: 'Tumi Ceremonial de Oro', hint: 'Oculta flotando entre la bruma del Hero Monumental', type: 'click' },
  { id: 3, name: 'Chakana del Claro Inicial', hint: 'Se descubre al adentrarse en El Viaje del Valle', type: 'scroll' },
  { id: 4, name: 'Ídolo del Jaguar Guardián', hint: 'Escondida en los senderos del Viaje del Valle', type: 'click' },
  { id: 5, name: 'Quipu de Hilos Áureos', hint: 'Custodiada junto a la Laguna de la Zona 03 en el Valle', type: 'click' },
  { id: 6, name: 'Pectoral del Inca', hint: 'Se ilumina al inspeccionar la Vitrina del Arsenal', type: 'scroll' },
  { id: 7, name: 'Máscara Funeraria Solar', hint: 'Escondida en el pedestal holográfico de Trajes', type: 'click' },
  { id: 8, name: 'Vaso Kero Sagrado', hint: 'Se revela al explorar la Galería Surrealista', type: 'scroll' },
  { id: 9, name: 'Estrella del Alba Amazónica', hint: 'Brilla discretamente entre los marcos de la Galería', type: 'click' },
  { id: 10, name: 'Códice Lítico UE 5.8', hint: 'Se sincroniza al abrir el Panel HUD de Ingeniería', type: 'scroll' },
  { id: 11, name: 'Sello Imperial del Cóndor', hint: 'Incrustada en la consola técnica de Ingeniería', type: 'click' },
  { id: 12, name: 'Corazón Dorado de Paititi', hint: 'Aguardando en el Anillo Solar del Portal Final de Descarga', type: 'click' },
];
