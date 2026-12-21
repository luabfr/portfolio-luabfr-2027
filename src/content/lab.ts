import type { TrackItem } from '@/content/work';

// Obras del Laboratorio (extra: maker, IoT y arte interactivo). Datos verificados en los README, demos y repositorios públicos.

export const labItems: TrackItem[] = [
  {
    id: 'pigmento',
    title: { es: 'Pigmento', en: 'Pigmento' },
    kicker: { es: 'Arte interactivo · Web', en: 'Interactive art · Web' },
    summary: { es: 'Pintura de luz con las manos.', en: 'Painting with light, using your hands.' },
    details: {
      es: 'Enjambres de partículas y crayón que se controlan con la mano frente a la cámara (MediaPipe y WebGL2). Es una sola página que funciona sin internet y está pensada para proyectarse. Tiene siete paletas y ajusta su rendimiento al dispositivo.',
      en: 'Particle swarms and crayon strokes controlled by your hand in front of the camera (MediaPipe and WebGL2). It is a single page that works offline and is designed to be projected. It has seven palettes and adapts its performance to the device.',
    },
    tags: ['MediaPipe', 'WebGL2', 'PWA'],
    link: { href: 'https://github.com/luabfr/CopArt', label: { es: 'Código en GitHub', en: 'Code on GitHub' } },
    sketch: true,
  },
  {
    id: 'robot-arm-gestures',
    title: { es: 'Brazo robótico por gestos', en: 'Gesture-controlled robotic arm' },
    kicker: { es: 'Visión + hardware', en: 'Vision + hardware' },
    summary: { es: 'Movés la mano frente a la cámara y el brazo te sigue.', en: 'Move your hand in front of the camera and the arm follows.' },
    details: {
      es: 'Proyecto final del curso de Arduino que dicto. MediaPipe detecta los 21 puntos de la mano en el navegador, MQTT lleva los datos por internet y Web Serial los entrega al Arduino por USB.',
      en: 'Capstone of the Arduino course I teach. MediaPipe detects the 21 hand landmarks in the browser, MQTT carries the data over the internet and Web Serial hands it to the Arduino over USB.',
    },
    tags: ['MediaPipe', 'MQTT', 'Web Serial', 'Arduino'],
    link: { href: 'https://github.com/luabfr/brazo-robot-por-gestos', label: { es: 'Código en GitHub', en: 'Code on GitHub' } },
  },
  {
    id: 'sattvot',
    title: { es: 'Sattvot', en: 'Sattvot' },
    kicker: { es: 'Robótica musical', en: 'Musical robotics' },
    summary: { es: 'Un robot percusivo que compone ritmos de forma generativa.', en: 'A percussion robot that composes rhythms generatively.' },
    details: {
      es: 'Arduino y seis servomotores. Cada servo golpea un tambor Sattva y un algoritmo pseudoaleatorio decide qué brazos tocan en cada ciclo, así los ritmos evolucionan y no se repiten.',
      en: 'Arduino and six servo motors. Each servo strikes a Sattva drum and a pseudo-random algorithm decides which arms play on each cycle, so rhythms evolve and never repeat.',
    },
    tags: ['Arduino', 'C++', 'Servomotores'],
    link: { href: 'https://github.com/luabfr/sattvot', label: { es: 'Código en GitHub', en: 'Code on GitHub' } },
  },
  {
    id: 'midi-ui-trx',
    title: { es: 'MIDI-UI-TRX', en: 'MIDI-UI-TRX' },
    kicker: { es: 'IoT · Móvil', en: 'IoT · Mobile' },
    summary: { es: 'Una app que habla MIDI con un ESP32.', en: 'An app that talks MIDI with an ESP32.' },
    details: {
      es: 'Aplicación móvil para enviar y recibir MIDI a través de un ESP32 con Bluetooth.',
      en: 'Mobile app to send and receive MIDI through an ESP32 with Bluetooth.',
    },
    tags: ['ESP32', 'Bluetooth', 'MIDI'],
    link: { href: 'https://github.com/luabfr/MIDI-UI-TRX', label: { es: 'Código en GitHub', en: 'Code on GitHub' } },
  },
  {
    id: 'vital',
    title: { es: 'Vital', en: 'Vital' },
    kicker: { es: 'Arte generativo', en: 'Generative art' },
    summary: { es: 'Un terrario interactivo de bichos generativos.', en: 'An interactive terrarium of generative bugs.' },
    details: {
      es: 'Proyecto personal desarrollado primero en Processing y luego convertido a JavaScript con p5.js, publicado en fxhash. El usuario puede coleccionar los «bichos» y el «entorno» que se generan.',
      en: 'A personal project first built in Processing and later converted to JavaScript with p5.js, released on fxhash. Users can collect the generated “bugs” and “environment”.',
    },
    tags: ['p5.js', 'Processing', 'JavaScript'],
    link: { href: 'https://www.fxhash.xyz/generative/12718', label: { es: 'Ver en fxhash', en: 'See on fxhash' } },
  },
];
