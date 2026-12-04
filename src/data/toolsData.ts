import { CycleId, PaeTemplate, QuizQuestion } from '../types/curriculum';

export interface VitalAgeProfile {
  id: string;
  label: string;
  pas: [number, number];
  pad: [number, number];
  fc: [number, number];
  fr: [number, number];
  temp: [number, number];
  spo2: [number, number];
  defaults: {
    pas: string;
    pad: string;
    fc: string;
    fr: string;
    temp: string;
    spo2: string;
  };
}

export const VITAL_AGE_PROFILES: VitalAgeProfile[] = [
  {
    id: 'adulto',
    label: 'Adulto',
    pas: [90, 129],
    pad: [60, 84],
    fc: [60, 100],
    fr: [12, 20],
    temp: [36.5, 37.5],
    spo2: [95, 100],
    defaults: { pas: '115', pad: '75', fc: '78', fr: '16', temp: '36.8', spo2: '98' },
  },
  {
    id: 'escolar',
    label: 'Escolar (6–12 años)',
    pas: [95, 118],
    pad: [58, 76],
    fc: [70, 110],
    fr: [18, 25],
    temp: [36.5, 37.5],
    spo2: [95, 100],
    defaults: { pas: '105', pad: '68', fc: '88', fr: '20', temp: '36.7', spo2: '98' },
  },
  {
    id: 'preescolar',
    label: 'Preescolar (3–5 años)',
    pas: [90, 112],
    pad: [52, 72],
    fc: [80, 120],
    fr: [20, 28],
    temp: [36.5, 37.5],
    spo2: [95, 100],
    defaults: { pas: '98', pad: '62', fc: '96', fr: '24', temp: '36.9', spo2: '98' },
  },
  {
    id: 'lactante',
    label: 'Lactante (1–12 meses)',
    pas: [72, 104],
    pad: [40, 65],
    fc: [100, 160],
    fr: [30, 50],
    temp: [36.5, 37.6],
    spo2: [95, 100],
    defaults: { pas: '86', pad: '52', fc: '128', fr: '38', temp: '37.0', spo2: '98' },
  },
  {
    id: 'recien-nacido',
    label: 'Recién nacido',
    pas: [60, 85],
    pad: [35, 55],
    fc: [110, 160],
    fr: [30, 60],
    temp: [36.5, 37.5],
    spo2: [95, 100],
    defaults: { pas: '70', pad: '44', fc: '136', fr: '44', temp: '36.8', spo2: '97' },
  },
];

export const GLASGOW_OPTIONS = {
  ocular: [
    { score: 4, label: 'Espontánea' },
    { score: 3, label: 'A la orden verbal' },
    { score: 2, label: 'Al estímulo doloroso' },
    { score: 1, label: 'Ninguna apertura' },
  ],
  verbal: [
    { score: 5, label: 'Orientada y coherente' },
    { score: 4, label: 'Desorientada / confusa' },
    { score: 3, label: 'Palabras inapropiadas' },
    { score: 2, label: 'Sonidos incomprensibles' },
    { score: 1, label: 'Ninguna respuesta' },
  ],
  motora: [
    { score: 6, label: 'Obedece órdenes' },
    { score: 5, label: 'Localiza el dolor' },
    { score: 4, label: 'Retira al dolor' },
    { score: 3, label: 'Flexión anormal (decorticación)' },
    { score: 2, label: 'Extensión anormal (descerebración)' },
    { score: 1, label: 'Ninguna respuesta' },
  ],
};

export const APGAR_CRITERIA = [
  {
    key: 'appearance' as const,
    label: 'Apariencia (Color)',
    options: [
      { score: 0, label: 'Cianosis / palidez total' },
      { score: 1, label: 'Acrocianosis (cuerpo rosado, extremidades azules)' },
      { score: 2, label: 'Completamente rosado' },
    ],
  },
  {
    key: 'pulse' as const,
    label: 'Pulso (FC)',
    options: [
      { score: 0, label: 'Ausente' },
      { score: 1, label: 'Menor a 100 lpm' },
      { score: 2, label: '100 lpm o más' },
    ],
  },
  {
    key: 'grimace' as const,
    label: 'Gesticulación (Reflejos)',
    options: [
      { score: 0, label: 'Sin respuesta' },
      { score: 1, label: 'Muecas leves' },
      { score: 2, label: 'Llanto vigoroso / tos / estornudo' },
    ],
  },
  {
    key: 'activity' as const,
    label: 'Actividad (Tono muscular)',
    options: [
      { score: 0, label: 'Flácido' },
      { score: 1, label: 'Flexión leve de extremidades' },
      { score: 2, label: 'Movimientos activos' },
    ],
  },
  {
    key: 'respiration' as const,
    label: 'Respiración',
    options: [
      { score: 0, label: 'Ausente' },
      { score: 1, label: 'Lenta / llanto débil' },
      { score: 2, label: 'Buena / llanto fuerte' },
    ],
  },
];

export const PAE_TEMPLATES: PaeTemplate[] = [
  {
    id: 'dolor-agudo',
    problemTitle: 'Dolor agudo',
    domain: 'Confort físico',
    nandaDiagnosis:
      'Dolor agudo r/c agente lesivo físico (herida quirúrgica o trauma) m/p expresión verbal de dolor (EVA ≥ 5/10), fascies álgica y taquicardia.',
    nocGoal:
      'El paciente reducirá la intensidad del dolor a EVA ≤ 3/10 dentro de los 45 minutos posteriores a la intervención analgésica y no farmacológica.',
    nicInterventions: [
      'Valorar dolor con escala EVA y nemotecnia ALICIA antes y 30 min después de analgesia.',
      'Administrar analgésicos prescritos verificando los correctos y vigilar efectos adversos.',
      'Aplicar medidas de confort (posición antiálgica, reposo, ambiente tranquilo o frío/calor según indicación).',
    ],
  },
  {
    id: 'riesgo-infeccion',
    problemTitle: 'Riesgo de infección',
    domain: 'Seguridad / Protección',
    isRiskDiagnosis: true,
    nandaDiagnosis:
      'Riesgo de infección r/c procedimientos invasivos (catéter venoso, sonda vesical o herida quirúrgica) y alteración de las defensas primarias.',
    nocGoal:
      'El paciente permanecerá libre de signos de infección local o sistémica (temperatura ≤ 37.5 °C, sitios de inserción limpios sin eritema ni exudado) durante su estancia.',
    nicInterventions: [
      'Aplicar higiene de manos en los 5 momentos OMS y técnica aséptica estricta en todo procedimiento.',
      'Inspeccionar diariamente sitios de punción y herida buscando rubor, calor, edema o secreción purulenta.',
      'Mantener circuitos cerrados estériles y gestionar el retiro temprano de dispositivos invasivos innecesarios.',
    ],
  },
  {
    id: 'patron-respiratorio',
    problemTitle: 'Patrón respiratorio ineficaz',
    domain: 'Actividad / Reposo',
    nandaDiagnosis:
      'Patrón respiratorio ineficaz r/c fatiga de músculos respiratorios o dolor torácico m/p taquipnea (> 22 rpm), uso de musculatura accesoria y disnea.',
    nocGoal:
      'El paciente mantendrá frecuencia respiratoria entre 12–20 rpm y saturación SpO₂ ≥ 94% en las próximas 2 horas.',
    nicInterventions: [
      'Colocar en posición Fowler o Semi-Fowler (45–60°) para optimizar la expansión pulmonar.',
      'Monitorizar frecuencia respiratoria, mecánica ventilatoria, ruidos pulmonares y oximetría continua.',
      'Administrar oxigenoterapia y broncodilatadores según prescripción y reevaluar respuesta clínica.',
    ],
  },
  {
    id: 'integridad-cutanea',
    problemTitle: 'Deterioro de la integridad cutánea',
    domain: 'Seguridad / Protección',
    nandaDiagnosis:
      'Deterioro de la integridad cutánea r/c presión prolongada sobre prominencias óseas y humedad m/p lesión superficial o eritema no blanqueable en zona sacra.',
    nocGoal:
      'El paciente evidenciará detención de la progresión lesional e inicio de tejido de granulación limpio en los próximos 7 días.',
    nicInterventions: [
      'Ejecutar cambios posturales programados cada 2 horas utilizando superficies de alivio de presión.',
      'Realizar curación en ambiente húmedo con solución salina 0.9% protegiendo bordes de la piel.',
      'Vigilar escala de Braden, mantener piel limpia/seca y coordinar aporte proteico-hídrico adecuado.',
    ],
  },
  {
    id: 'deficit-volumen',
    problemTitle: 'Déficit de volumen de líquidos',
    domain: 'Nutrición / Hidratación',
    nandaDiagnosis:
      'Déficit de volumen de líquidos r/c pérdidas activas (vómitos, diarrea o sangrado) m/p mucosas secas, taquicardia, hipotensión y diuresis < 0.5 mL/kg/h.',
    nocGoal:
      'El paciente recuperará estabilidad hemodinámica (PA normal para edad, mucosas húmedas y diuresis ≥ 0.5 mL/kg/h) en las próximas 4 a 6 horas.',
    nicInterventions: [
      'Llevar balance hídrico estricto contabilizando ingresos totales, diuresis horaria y pérdidas.',
      'Canalizar acceso venoso permeable y administrar cristaloides isotónicos según prescripción médica.',
      'Controlar signos vitales frecuentes (PA, FC, llenado capilar) y detectar signos de sobrecarga hídrica.',
    ],
  },
  {
    id: 'hipertermia',
    problemTitle: 'Hipertermia',
    domain: 'Termorregulación',
    nandaDiagnosis:
      'Hipertermia r/c proceso infeccioso o deshidratación m/p temperatura corporal ≥ 38.3 °C, piel caliente al tacto y taquicardia.',
    nocGoal:
      'El paciente alcanzará temperatura corporal entre 36.5 °C y 37.4 °C dentro de las primeras 2 horas de manejo.',
    nicInterventions: [
      'Controlar temperatura corporal y signos vitales cada 30–60 minutos hasta lograr estabilización.',
      'Aplicar medios físicos seguros (aligerar ropa, compresas tibias en pliegues, evitar enfriamiento brusco).',
      'Administrar antipiréticos indicados, fomentar hidratación si está permitida y tomar cultivos si hay indicación.',
    ],
  },
  {
    id: 'riesgo-caidas',
    problemTitle: 'Riesgo de caídas en el adulto',
    domain: 'Seguridad / Protección',
    isRiskDiagnosis: true,
    nandaDiagnosis:
      'Riesgo de caídas en el adulto r/c alteración de la movilidad, efectos de fármacos sedantes/hipotensores y entorno hospitalario desconocido.',
    nocGoal:
      'El paciente no presentará episodios de caídas ni lesiones asociadas durante todo el período de hospitalización.',
    nicInterventions: [
      'Evaluar riesgo al ingreso y por turno mediante escala de Morse e identificar visualmente el riesgo.',
      'Mantener cama en posición más baja con frenos activados, timbre al alcance e iluminación nocturna.',
      'Acompañar en deambulación y uso de baño, verificando calzado antideslizante e hipotensión ortostática.',
    ],
  },
];

export const QUIZ_BLOCK_LABELS: Record<CycleId, string> = {
  'cycle-1-2': 'Semestres 1–2',
  'cycle-3-4': 'Semestres 3–4',
  'cycle-5-6': 'Semestres 5–6',
  'cycle-7-8': 'Semestres 7–8',
  'cycle-9-10': 'Semestres 9–10',
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // =====================================
  // BLOQUE 1-2: Bases y Fundamentos
  // =====================================
  {
    id: 'q-12-1',
    cycleId: 'cycle-1-2',
    question: '¿Qué plano anatómico divide al cuerpo humano en mitad izquierda y mitad derecha?',
    options: ['Plano coronal', 'Plano transversal', 'Plano sagital', 'Plano oblicuo'],
    correctIndex: 2,
    feedback: 'El plano sagital divide el cuerpo en lado izquierdo y derecho (como una flecha frontal).',
  },
  {
    id: 'q-12-2',
    cycleId: 'cycle-1-2',
    question: 'Un paciente con diarrea por Clostridioides difficile requiere higiene de manos. ¿Qué método debes usar?',
    options: [
      'Solo alcohol gel durante 15 segundos',
      'Agua y jabón clínico durante 40–60 segundos',
      'Alcohol gel doble dosis',
      'Solo cambio de guantes sin lavado',
    ],
    correctIndex: 1,
    feedback: 'El alcohol gel no destruye esporas de C. difficile; se exige lavado con agua y jabón.',
  },
  {
    id: 'q-12-3',
    cycleId: 'cycle-1-2',
    question: '¿En qué posición debes evitar colocar a un paciente con sospecha de hipertensión intracraneal?',
    options: ['Semi-Fowler 30°', 'Decúbito supino neutro', 'Trendelenburg (cabeza abajo)', 'Fowler 45°'],
    correctIndex: 2,
    feedback: 'Trendelenburg aumenta el retorno venoso hacia el cráneo y eleva peligrosamente la presión intracraneal.',
  },
  {
    id: 'q-12-4',
    cycleId: 'cycle-1-2',
    question: '¿Cuál es el rango normal de pH arterial en un adulto sano?',
    options: ['7.15 – 7.25', '7.25 – 7.35', '7.35 – 7.45', '7.45 – 7.55'],
    correctIndex: 2,
    feedback: 'El pH arterial fisiológico se mantiene en el estrecho margen de 7.35 a 7.45.',
  },
  {
    id: 'q-12-5',
    cycleId: 'cycle-1-2',
    question: '¿Cuál de estas válvulas cardíacas separa la aurícula derecha del ventrículo derecho?',
    options: ['Válvula mitral', 'Válvula tricúspide', 'Válvula aórtica', 'Válvula pulmonar'],
    correctIndex: 1,
    feedback: 'La válvula tricúspide está en el lado derecho (AV); la mitral/bicúspide está en el izquierdo.',
  },

  // =====================================
  // BLOQUE 3-4: Procesos y Evaluación
  // =====================================
  {
    id: 'q-34-1',
    cycleId: 'cycle-3-4',
    question: 'Durante la exploración física del abdomen, ¿cuál es el orden correcto de las técnicas?',
    options: [
      'Inspección → Palpación → Percusión → Auscultación',
      'Inspección → Auscultación → Percusión → Palpación',
      'Palpación → Inspección → Auscultación → Percusión',
      'Auscultación → Palpación → Inspección → Percusión',
    ],
    correctIndex: 1,
    feedback: 'En abdomen se ausculta antes de percutir y palpar para no alterar ni silenciar los ruidos intestinales.',
  },
  {
    id: 'q-34-2',
    cycleId: 'cycle-3-4',
    question: 'Un paciente con tuberculosis pulmonar activa ingresa a sala. ¿Qué mascarilla exige el aislamiento aéreo?',
    options: [
      'Mascarilla quirúrgica simple',
      'Respirador N95 o superior bien ajustado',
      'Solo pantalla facial sin mascarilla',
      'No requiere mascarilla a más de 1 metro',
    ],
    correctIndex: 1,
    feedback: 'La tuberculosis se transmite por aerosoles (<5 µm) y requiere respirador N95 y habitación cerrada.',
  },
  {
    id: 'q-34-3',
    cycleId: 'cycle-3-4',
    question: '¿Por qué la nitroglicerina de rescate en angina se administra por vía sublingual y no tragada?',
    options: [
      'Porque daña el esmalte dental si se traga',
      'Para evitar el efecto de primer paso hepático que la inactiva',
      'Porque se absorbe solo en el colon',
      'Para prolongar su inicio a 60 minutos',
    ],
    correctIndex: 1,
    feedback: 'La vía sublingual pasa directo a la circulación sistémica evitando el metabolismo hepático inicial.',
  },
  {
    id: 'q-34-4',
    cycleId: 'cycle-3-4',
    question: 'En un diagnóstico enfermero NANDA de RIESGO, ¿qué elemento del formato PES NO se incluye?',
    options: [
      'La etiqueta diagnóstica (P)',
      'Los factores de riesgo / etiología (E)',
      'Las manifestaciones clínicas o signos actuales (S)',
      'El conector "relacionado con"',
    ],
    correctIndex: 2,
    feedback: 'Los diagnósticos de riesgo aún no ocurren, por lo que no tienen signos/síntomas (S).',
  },
  {
    id: 'q-34-5',
    cycleId: 'cycle-3-4',
    question: '¿Qué ruido respiratorio es una urgencia obstructiva de la vía aérea superior (laringe/tráquea)?',
    options: ['Estridor inspiratorio', 'Murmullo vesicular normal', 'Estertores basales leves', 'Roce pericárdico'],
    correctIndex: 0,
    feedback: 'El estridor traduce obstrucción alta de la vía aérea y obliga a evaluación inmediata.',
  },

  // =====================================
  // BLOQUE 5-6: Áreas Clínicas Principales
  // =====================================
  {
    id: 'q-56-1',
    cycleId: 'cycle-5-6',
    question: 'Debes pasar 1000 mL de solución salina en 8 horas con normogotero (20 gts/mL). ¿A cuántas gotas/min va?',
    options: ['21 gotas/min', '42 gotas/min', '60 gotas/min', '125 gotas/min'],
    correctIndex: 1,
    feedback: 'Fórmula: 1000 ÷ (8 × 3) = 1000 ÷ 24 ≈ 41.6 → 42 gotas por minuto.',
  },
  {
    id: 'q-56-2',
    cycleId: 'cycle-5-6',
    question: 'En un paciente con cetoacidosis diabética (CAD) y potasio sérico de 2.9 mEq/L, ¿qué haces ANTES de iniciar insulina IV?',
    options: [
      'Pasar insulina en bolo doble',
      'Reponer potasio primero para evitar arritmia mortal',
      'Administrar bicarbonato de inmediato',
      'Restringir todo líquido IV',
    ],
    correctIndex: 1,
    feedback: 'La insulina mete potasio a la célula; si K⁺ < 3.3 mEq/L, se repone potasio antes de iniciar insulina.',
  },
  {
    id: 'q-56-3',
    cycleId: 'cycle-5-6',
    question: 'Gestante con preeclampsia severa recibiendo sulfato de magnesio IV presenta FR de 10 rpm y abolición de reflejo patelar. ¿Cuál es el antídoto?',
    options: ['Naloxona', 'Vitamina K', 'Gluconato de calcio', 'Flumazenil'],
    correctIndex: 2,
    feedback: 'Es intoxicación por magnesio; se suspende la infusión y se administra gluconato de calcio IV.',
  },
  {
    id: 'q-56-4',
    cycleId: 'cycle-5-6',
    question: 'Al mezclar insulina Cristalina (rápida) y NPH en la misma jeringa, ¿cuál se carga primero?',
    options: [
      'La NPH (turbia) primero',
      'La Cristalina (clara) primero',
      'El orden no importa',
      'Nunca pueden ir en la misma jeringa ni mezclarse',
    ],
    correctIndex: 1,
    feedback: 'Regla "Clara antes que turbia": cargar primero la insulina rápida para no contaminar su frasco con NPH.',
  },
  {
    id: 'q-56-5',
    cycleId: 'cycle-5-6',
    question: '¿Para qué sirve el puntaje de Apgar en el recién nacido?',
    options: [
      'Para decidir si iniciar reanimación al segundo cero',
      'Para evaluar la adaptación vital al minuto 1 y minuto 5',
      'Para calcular la edad gestacional exacta',
      'Para medir ictericia neonatal',
    ],
    correctIndex: 1,
    feedback: 'El Apgar evalúa vitalidad al 1 y 5 min, pero nunca retrasa el inicio de la reanimación si el RN está en apnea.',
  },

  // =====================================
  // BLOQUE 7-8: Especializados y Críticos
  // =====================================
  {
    id: 'q-78-1',
    cycleId: 'cycle-7-8',
    question: 'Un paciente traumatizado abre los ojos al dolor (2), emite palabras inapropiadas (3) y localiza el dolor (5). ¿Cuál es su Glasgow?',
    options: ['8 puntos', '10 puntos', '12 puntos', '9 puntos'],
    correctIndex: 1,
    feedback: 'Ocular (2) + Verbal (3) + Motora (5) = 10 puntos (compromiso moderado).',
  },
  {
    id: 'q-78-2',
    cycleId: 'cycle-7-8',
    question: 'En el monitor de paro cardiorrespiratorio observas Fibrilación Ventricular sin pulso. ¿Cuál es la acción prioritaria?',
    options: [
      'Administrar amiodarona sin RCP',
      'Desfibrilar de inmediato y continuar RCP de alta calidad',
      'Solo dar 2 ventilaciones y esperar 5 minutos',
      'Declarar asistolia en 2 derivaciones',
    ],
    correctIndex: 1,
    feedback: 'La FV y la TV sin pulso son ritmos desfibrilables que requieren descarga eléctrica inmediata.',
  },
  {
    id: 'q-78-3',
    cycleId: 'cycle-7-8',
    question: 'Calcula la PAM de un paciente en shock con presión arterial de 90/60 mmHg.',
    options: ['75 mmHg', '70 mmHg', '65 mmHg', '80 mmHg'],
    correctIndex: 1,
    feedback: 'PAM = (90 + 2×60) ÷ 3 = 210 ÷ 3 = 70 mmHg (cumple meta ≥ 65 mmHg).',
  },
  {
    id: 'q-78-4',
    cycleId: 'cycle-7-8',
    question: 'Un paciente con depresión mayor que llevaba días angustiado aparece repentinamente muy tranquilo y regalando sus cosas. ¿Qué debes hacer?',
    options: [
      'Suspender vigilancia porque ya mejoró',
      'Mantener vigilancia estrecha por alto riesgo suicida inminente',
      'Darle el alta sin seguimiento',
      'Evitar hablarle del tema para no incomodarlo',
    ],
    correctIndex: 1,
    feedback: 'Una calma súbita inexplicable puede indicar que ya decidió su plan suicida; exige protección continua.',
  },
  {
    id: 'q-78-5',
    cycleId: 'cycle-7-8',
    question: 'Un incidente clínico fue detectado por enfermería ANTES de administrar un fármaco erróneo al paciente. ¿Cómo se clasifica?',
    options: ['Evento centinela', 'Evento adverso grave', 'Cuasifalla', 'Iatrogenia irreversible'],
    correctIndex: 2,
    feedback: 'Una cuasifalla es un error interceptado a tiempo antes de que alcance o dañe al paciente.',
  },

  // =====================================
  // BLOQUE 9-10: Prácticas Avanzadas y Titulación
  // =====================================
  {
    id: 'q-910-1',
    cycleId: 'cycle-9-10',
    question: 'Durante una transfusión de glóbulos rojos el paciente presenta fiebre, escalofríos y dolor lumbar a los 10 minutos. ¿Qué haces PRIMERO?',
    options: [
      'Bajar el goteo a la mitad y continuar',
      'Detener la transfusión de inmediato y mantener vía con SF 0.9% nueva',
      'Dar paracetamol y terminar la bolsa',
      'Retirar el acceso venoso sin tomar signos vitales',
    ],
    correctIndex: 1,
    feedback: 'Ante sospecha de reacción transfusional siempre se detiene la infusión al instante y se avisa al equipo.',
  },
  {
    id: 'q-910-2',
    cycleId: 'cycle-9-10',
    question: 'Gasometría arterial: pH 7.26, PaCO₂ 56 mmHg, HCO₃⁻ 24 mEq/L. ¿Cuál es la interpretación correcta?',
    options: [
      'Acidosis metabólica',
      'Alcalosis respiratoria',
      'Acidosis respiratoria',
      'Alcalosis metabólica',
    ],
    correctIndex: 2,
    feedback: 'pH bajo (<7.35) con PaCO₂ elevada (>45) en dirección opuesta (regla ROME) = Acidosis respiratoria.',
  },
  {
    id: 'q-910-3',
    cycleId: 'cycle-9-10',
    question: 'Tienes 4 pacientes asignados al inicio del turno. ¿A cuál valoras PRIMERO?',
    options: [
      'Paciente estable que solicita su receta de alta',
      'Postoperado de 2 h con SpO₂ bajando de 95% a 87% y agitación',
      'Paciente diabético con glucemia de 118 mg/dL esperando desayuno',
      'Paciente con curación programada para las 11:00 h',
    ],
    correctIndex: 1,
    feedback: 'Prioridad ABC: la caída aguda de SpO₂ con agitación traduce hipoxia inminente.',
  },
  {
    id: 'q-910-4',
    cycleId: 'cycle-9-10',
    question: 'Paciente renal con potasio de 6.8 mEq/L y ondas T picudas en el ECG. ¿Qué medicamento protege primero el corazón?',
    options: [
      'Furosemida oral',
      'Gluconato de calcio al 10% IV lento',
      'Cloruro de potasio diluido',
      'Suero glucosado solo',
    ],
    correctIndex: 1,
    feedback: 'El gluconato de calcio estabiliza de inmediato la membrana miocárdica mientras se redistribuye el K⁺.',
  },
  {
    id: 'q-910-5',
    cycleId: 'cycle-9-10',
    question: 'Según las Metas Internacionales de Seguridad del Paciente, ¿qué datos son válidos para identificar al paciente?',
    options: [
      'Número de cama y diagnóstico médico',
      'Dos identificadores (nombre completo y fecha de nacimiento/ID) en brazalete',
      'Solo el primer apellido y edad aproximada',
      'Color de la bata y número de habitación',
    ],
    correctIndex: 1,
    feedback: 'Nunca se usa el número de cama; siempre se confirman dos identificadores únicos del paciente.',
  },
];
