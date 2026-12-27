import type { MakerProfile } from '../interfaces/maker.interface'

const REPO = 'https://github.com/hector4like6gorillaz/'

type Localized = Record<'en' | 'es', MakerProfile>

const hector: Localized = {
  en: {
    cardTitle: 'Beyond software: the workshop',
    cardText:
      'A personal curiosity: electronics with ESP32 and Arduino, and my own keyboard PCBs.',
    cardAction: 'Enter the workshop',
    title: 'Electronics, out of curiosity',
    intro:
      'My background is Mechatronics Engineering. My work is web, mobile and AI. Electronics is what I explore on my own time; it is not a service.',
    areasHeading: 'What I tinker with',
    areas: [
      {
        title: 'Electronics & IoT',
        description: 'Microcontrollers that sense, move and connect.',
        skills: [
          'ESP32',
          'Arduino',
          'Stepper motors',
          'PCB design',
          'Firmware',
        ],
      },
      {
        title: 'Design',
        description: 'Designing the board before building it.',
        skills: ['Eagle CAD', 'Schematics'],
      },
    ],
    projectsHeading: 'Built at the workshop',
    projects: [
      {
        title: 'Split keyboard PCB',
        description:
          'Schematics and boards for both halves of a split keyboard, designed in Eagle.',
        techStack: ['Eagle CAD', 'PCB', 'Schematics'],
        repoUrl: `${REPO}crkb-hector`,
      },
      {
        title: 'Wireless split keyboard',
        description:
          'ZMK firmware configuration for a wireless Corne keyboard.',
        techStack: ['ZMK', 'Zephyr', 'Wireless'],
        repoUrl: `${REPO}corne-wireless`,
      },
      {
        title: 'Macropad with analog joystick',
        description:
          'Home-made macropad with an Xbox analog joystick and its own firmware.',
        techStack: ['C', 'QMK', 'Electronics'],
        repoUrl: `${REPO}macro-keypad-joystick-analog`,
      },
    ],
    repoAction: 'View repository',
    nextHeading: 'Where this is going',
    nextText:
      'To keep learning how ESP32 devices can report to a cloud backend.',
    back: 'Back to profile',
  },
  es: {
    cardTitle: 'Más allá del software: el taller',
    cardText:
      'Una curiosidad personal: electrónica con ESP32 y Arduino, y mis propias PCB de teclados.',
    cardAction: 'Entrar al taller',
    title: 'Electrónica, por curiosidad',
    intro:
      'Mi formación es Ingeniería Mecatrónica. Mi trabajo es web, móvil e IA. La electrónica es lo que exploro en mi tiempo libre; no es un servicio.',
    areasHeading: 'Con qué experimento',
    areas: [
      {
        title: 'Electrónica e IoT',
        description: 'Microcontroladores que miden, mueven y se conectan.',
        skills: [
          'ESP32',
          'Arduino',
          'Motores a pasos',
          'Diseño de PCB',
          'Firmware',
        ],
      },
      {
        title: 'Diseño',
        description: 'Diseñar la placa antes de construirla.',
        skills: ['Eagle CAD', 'Esquemáticos'],
      },
    ],
    projectsHeading: 'Hecho en el taller',
    projects: [
      {
        title: 'PCB de teclado dividido',
        description:
          'Esquemáticos y placas de ambas mitades de un teclado dividido, diseñados en Eagle.',
        techStack: ['Eagle CAD', 'PCB', 'Esquemáticos'],
        repoUrl: `${REPO}crkb-hector`,
      },
      {
        title: 'Teclado dividido inalámbrico',
        description:
          'Configuración de firmware ZMK para un teclado Corne inalámbrico.',
        techStack: ['ZMK', 'Zephyr', 'Inalámbrico'],
        repoUrl: `${REPO}corne-wireless`,
      },
      {
        title: 'Macropad con joystick analógico',
        description:
          'Macropad hecho en casa con un joystick analógico de Xbox y su propio firmware.',
        techStack: ['C', 'QMK', 'Electrónica'],
        repoUrl: `${REPO}macro-keypad-joystick-analog`,
      },
    ],
    repoAction: 'Ver repositorio',
    nextHeading: 'Hacia dónde va',
    nextText:
      'Seguir aprendiendo cómo un ESP32 puede reportar a un backend en la nube.',
    back: 'Volver al perfil',
  },
}

const MAKERS: Record<string, Localized> = { 'hector-balan': hector }

export const getMakerProfile = (
  slug: string,
  locale: string,
): MakerProfile | undefined => MAKERS[slug]?.[locale === 'es' ? 'es' : 'en']
