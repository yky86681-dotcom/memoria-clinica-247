import {
  AcademicCycle,
  CardCategory,
  ClinicalCard,
  SemesterNumber,
  Subject,
} from '../types/curriculum';
import { CARDS_ADVANCED_SEMESTERS } from './cardsAdvancedSemesters';
import { CARDS_EARLY_SEMESTERS } from './cardsEarlySemesters';

export const SEMESTER_LIST: SemesterNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const CARD_CATEGORIES: CardCategory[] = [
  'Fármaco',
  'Escala/Valor',
  'Procedimiento',
  'Concepto Clave',
  'Alerta Clínica',
];

export const ACADEMIC_CYCLES: AcademicCycle[] = [
  {
    id: 'cycle-1-2',
    semesters: [1, 2],
    label: 'Semestres 1 y 2',
    title: 'Bases y Fundamentos',
    description: 'Anatomía, biología, fisiología, lenguaje clínico y cuidados básicos.',
  },
  {
    id: 'cycle-3-4',
    semesters: [3, 4],
    label: 'Semestres 3 y 4',
    title: 'Procesos y Evaluación',
    description: 'Microbiología, valoración física, farmacología base, PAE y patrones.',
  },
  {
    id: 'cycle-5-6',
    semesters: [5, 6],
    label: 'Semestres 5 y 6',
    title: 'Áreas Clínicas Principales',
    description: 'Médico-quirúrgica, adulto, materno-infantil, vacunación y cálculo de dosis.',
  },
  {
    id: 'cycle-7-8',
    semesters: [7, 8],
    label: 'Semestres 7 y 8',
    title: 'Cuidados Especializados y Críticos',
    description: 'Salud mental, geriatría, urgencias, UCI, epidemiología y gestión.',
  },
  {
    id: 'cycle-9-10',
    semesters: [9, 10],
    label: 'Semestres 9 y 10',
    title: 'Prácticas Avanzadas e Internado',
    description: 'Rotaciones, casos clínicos, seguridad del paciente y examen de titulación.',
  },
];

export const SUBJECTS: Subject[] = [
  // Semestre 1 (3 materias)
  {
    id: 'anatomia-basica',
    name: 'Anatomía Básica',
    semester: 1,
    cycleId: 'cycle-1-2',
    shortFocus: 'Planos, ejes, cavidades, válvulas y cuadrantes.',
  },
  {
    id: 'bioquimica-terminologia',
    name: 'Bioquímica y Terminología Clínica',
    semester: 1,
    cycleId: 'cycle-1-2',
    shortFocus: 'Prefijos, sufijos médicos, bomba Na⁺/K⁺ y pH.',
  },
  {
    id: 'biologia-histologia',
    name: 'Biología Celular e Histología',
    semester: 1,
    cycleId: 'cycle-1-2',
    shortFocus: 'Tejidos, organelos, tonicidad y cicatrización.',
  },

  // Semestre 2 (3 materias)
  {
    id: 'fisiologia-humana',
    name: 'Fisiología Humana',
    semester: 2,
    cycleId: 'cycle-1-2',
    shortFocus: 'Homeostasis, ácido-base, gasto cardíaco y SRAA.',
  },
  {
    id: 'fundamentos-enfermeria',
    name: 'Fundamentos de Enfermería',
    semester: 2,
    cycleId: 'cycle-1-2',
    shortFocus: 'Signos vitales, lavado de manos, posiciones y correctos.',
  },
  {
    id: 'bioseguridad-registro',
    name: 'Bioseguridad y Registro Clínico',
    semester: 2,
    cycleId: 'cycle-1-2',
    shortFocus: 'Residuos RPBI, precauciones estándar, notas y Spaulding.',
  },

  // Semestre 3 (3 materias)
  {
    id: 'microbiologia-inmunologia',
    name: 'Microbiología e Inmunología',
    semester: 3,
    cycleId: 'cycle-3-4',
    shortFocus: 'Cadena de infección, aislamientos, Gram e inmunidad.',
  },
  {
    id: 'semiologia-valoracion',
    name: 'Semiología y Valoración Física',
    semester: 3,
    cycleId: 'cycle-3-4',
    shortFocus: 'Examen cefalocaudal, abdomen, ruidos y pulsos.',
  },
  {
    id: 'fisiopatologia-general',
    name: 'Fisiopatología General',
    semester: 3,
    cycleId: 'cycle-3-4',
    shortFocus: 'Inflamación, edema con fóvea, fiebre e hipoxia.',
  },

  // Semestre 4 (3 materias)
  {
    id: 'farmacologia-general',
    name: 'Farmacología General',
    semester: 4,
    cycleId: 'cycle-3-4',
    shortFocus: 'LADME, vías de administración, receptores y toxicidad.',
  },
  {
    id: 'pae',
    name: 'Proceso de Atención de Enfermería (PAE)',
    semester: 4,
    cycleId: 'cycle-3-4',
    shortFocus: '5 etapas del PAE, formato PES y NANDA-NOC-NIC.',
  },
  {
    id: 'valoracion-patrones',
    name: 'Valoración por Patrones Funcionales',
    semester: 4,
    cycleId: 'cycle-3-4',
    shortFocus: 'Patrones de Gordon, datos subjetivos/objetivos, IMC y dolor.',
  },

  // Semestre 5 (3 materias)
  {
    id: 'medico-quirurgica',
    name: 'Enfermería Médico-Quirúrgica',
    semester: 5,
    cycleId: 'cycle-5-6',
    shortFocus: 'Pre/postoperatorio, líquidos, drenajes y escala Braden.',
  },
  {
    id: 'salud-adulto',
    name: 'Salud del Adulto',
    semester: 5,
    cycleId: 'cycle-5-6',
    shortFocus: 'Hipertensión, diabetes, CAD, infarto y sepsis qSOFA.',
  },
  {
    id: 'heridas-ostomias',
    name: 'Cuidado de Heridas y Ostomías',
    semester: 5,
    cycleId: 'cycle-5-6',
    shortFocus: 'TIME, curación húmeda, estomas y profilaxis de TVP.',
  },

  // Semestre 6 (3 materias)
  {
    id: 'materno-infantil',
    name: 'Materno-Infantil y Pediatría',
    semester: 6,
    cycleId: 'cycle-5-6',
    shortFocus: 'Control prenatal, Naegele, preeclampsia, Apgar y TEP.',
  },
  {
    id: 'farmacologia-calculo',
    name: 'Farmacología Clínica y Cálculo de Dosis',
    semester: 6,
    cycleId: 'cycle-5-6',
    shortFocus: 'Dosis, goteo, diluciones, insulinas y antídotos.',
  },
  {
    id: 'vacunacion-infantil',
    name: 'Vacunación y Crecimiento Infantil',
    semester: 6,
    cycleId: 'cycle-5-6',
    shortFocus: 'Esquema infantil, cadena de frío, ESAVI y planes A-B-C.',
  },

  // Semestre 7 (3 materias)
  {
    id: 'salud-mental',
    name: 'Salud Mental y Comunitaria',
    semester: 7,
    cycleId: 'cycle-7-8',
    shortFocus: 'Ansiedad, riesgo suicida, SNM y visita domiciliaria.',
  },
  {
    id: 'salud-publica',
    name: 'Salud Pública y Epidemiología',
    semester: 7,
    cycleId: 'cycle-7-8',
    shortFocus: 'Vigilancia, incidencia/prevalencia, pruebas y prevención.',
  },
  {
    id: 'geriatria',
    name: 'Cuidado del Adulto Mayor (Geriatría)',
    semester: 7,
    cycleId: 'cycle-7-8',
    shortFocus: 'Síndromes geriátricos, polifarmacia, delirium y Morse.',
  },

  // Semestre 8 (3 materias)
  {
    id: 'cuidados-intensivos',
    name: 'Cuidados Intensivos y Urgencias',
    semester: 8,
    cycleId: 'cycle-7-8',
    shortFocus: 'Glasgow, triaje Manchester, RCP, ritmos y PAM.',
  },
  {
    id: 'gestion-liderazgo',
    name: 'Gestión y Liderazgo en Salud',
    semester: 8,
    cycleId: 'cycle-7-8',
    shortFocus: 'Indicadores de calidad, eventos adversos y dotación.',
  },
  {
    id: 'monitoreo-ventilatorio',
    name: 'Monitoreo y Soporte Ventilatorio',
    semester: 8,
    cycleId: 'cycle-7-8',
    shortFocus: 'Oximetría, oxigenoterapia, aspiración y paquete NAV.',
  },

  // Semestre 9 (3 materias)
  {
    id: 'rotaciones-integrales',
    name: 'Rotaciones Clínicas Integrales',
    semester: 9,
    cycleId: 'cycle-9-10',
    shortFocus: 'SBAR, gasometría, CVC, transfusión y sonda vesical.',
  },
  {
    id: 'casos-razonamiento',
    name: 'Casos Clínicos y Razonamiento Diagnóstico',
    semester: 9,
    cycleId: 'cycle-9-10',
    shortFocus: 'Dolor torácico, disnea súbita, fiebre y tipos de shock.',
  },
  {
    id: 'urgencias-metabolicas',
    name: 'Urgencias Metabólicas y Electrolíticas',
    semester: 9,
    cycleId: 'cycle-9-10',
    shortFocus: 'Hiperkalemia, hipokalemia, hiponatremia y sensorio.',
  },

  // Semestre 10 (3 materias)
  {
    id: 'seguridad-paciente',
    name: 'Seguridad del Paciente y Calidad',
    semester: 10,
    cycleId: 'cycle-9-10',
    shortFocus: '6 Metas Internacionales, LASA, identificación y Time-Out.',
  },
  {
    id: 'priorizacion-clinica',
    name: 'Priorización Clínica de Pacientes',
    semester: 10,
    cycleId: 'cycle-9-10',
    shortFocus: 'Multisala, triaje START, respuesta rápida y paliativos.',
  },
  {
    id: 'examen-titulacion',
    name: 'Preparación de Examen Final / Titulación',
    semester: 10,
    cycleId: 'cycle-9-10',
    shortFocus: 'Reglas de examen, valores críticos, bioética y juicio.',
  },
];

export const CLINICAL_CARDS: ClinicalCard[] = [
  ...CARDS_EARLY_SEMESTERS,
  ...CARDS_ADVANCED_SEMESTERS,
];
