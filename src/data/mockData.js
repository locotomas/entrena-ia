// Datos de demostración realistas y consistentes para ENTRENA-IA
export const CONFIGURACION_INICIAL_MARCA = {
  nombreComercial: "ENTRENA-IA Premium",
  logoUrl: "", // SVG dinámico en la UI
  colorPrincipal: "#C8FF00",
  colorFondo: "#080A08",
  colorSuperficie: "#111510",
  permitirRegistroAbierto: true,
  requiereAprobacionEntrenador: true
};

export const EJERCICIOS_BIBLIOTECA = [
  {
    id: "ex-1",
    nombre: "Sentadilla con Barra",
    categoria: "Fuerza",
    grupoMuscular: "Cuádriceps / Glúteos",
    material: "Barra, Discos, Rack",
    nivel: "Intermedio",
    instrucciones: "Coloca la barra sobre los trapecios. Desciende flexionando caderas y rodillas manteniendo la espalda recta hasta que los muslos pasen el paralelo. Empuja hacia arriba con fuerza desde los talones.",
    erroresFrecuentes: "Guiño lumbar (butt wink), colapso de rodillas hacia adentro (valgo), levantar los talones del suelo.",
    alternativas: ["ex-2", "ex-3"],
    contraindicaciones: "Evitar en caso de hernia discal activa o molestias graves de rodilla sin supervisión."
  },
  {
    id: "ex-2",
    nombre: "Prensa de Piernas (45 grados)",
    categoria: "Fuerza / Hipertrofia",
    grupoMuscular: "Cuádriceps",
    material: "Máquina de Prensa",
    nivel: "Principiante",
    instrucciones: "Siéntate en la máquina apoyando la espalda por completo. Coloca los pies al ancho de los hombros en la plataforma. Libera los seguros y baja controladamente flexionando las rodillas. Empuja sin bloquear las articulaciones al final.",
    erroresFrecuentes: "Despegue de la pelvis del respaldo, bloquear rodillas al final del recorrido.",
    alternativas: ["ex-1", "ex-3"],
    contraindicaciones: "Dolor lumbar agudo si la pelvis se despega del asiento."
  },
  {
    id: "ex-3",
    nombre: "Sentadilla Goblet",
    categoria: "Fuerza / Movilidad",
    grupoMuscular: "Cuádriceps / Core",
    material: "Mancuerna o Kettlebell",
    nivel: "Principiante",
    instrucciones: "Sujeta una mancuerna verticalmente frente al pecho. Mantén el core firme y baja la cadera controlando la técnica. Codos por dentro de las rodillas al bajar.",
    erroresFrecuentes: "Cargar el peso en las puntas de los pies, redondear la espalda alta.",
    alternativas: ["ex-1", "ex-2"],
    contraindicaciones: "Ninguna crítica, excelente opción de regresión."
  },
  {
    id: "ex-4",
    nombre: "Press de Banca con Barra",
    categoria: "Fuerza",
    grupoMuscular: "Pectoral / Tríceps",
    material: "Banca plana, Barra, Rack",
    nivel: "Intermedio",
    instrucciones: "Acuéstate sobre la banca. Retrae las escápulas. Sujeta la barra con agarre ligeramente más ancho que los hombros. Baja la barra de forma controlada hasta tocar el esternón y empuja explosivamente.",
    erroresFrecuentes: "Codos demasiado abiertos (ángulo de 90 grados respecto al torso), perder la retracción escapular, rebotar la barra en el pecho.",
    alternativas: ["ex-5", "ex-6"],
    contraindicaciones: "Molestias severas en el manguito rotador o pinzamiento subacromial."
  },
  {
    id: "ex-5",
    nombre: "Press con Mancuernas en Banco Inclinado",
    categoria: "Hipertrofia",
    grupoMuscular: "Pectoral Superior / Deltoides anterior",
    material: "Banco Inclinado, Mancuernas",
    nivel: "Intermedio",
    instrucciones: "Ajusta el banco a unos 30-45 grados. Sube las mancuernas al pecho y empuja verticalmente de forma convergente sin chocar las mancuernas al final. Controla la bajada excéntrica.",
    erroresFrecuentes: "Excesiva inclinación del banco (más de 45° pasa a ser hombro), rango de movimiento incompleto.",
    alternativas: ["ex-4", "ex-6"],
    contraindicaciones: "Cuidado en la transición inicial de subida de las mancuernas."
  },
  {
    id: "ex-6",
    nombre: "Flexiones de Brazos (Lagartijas)",
    categoria: "Fuerza / Calistenia",
    grupoMuscular: "Pectoral / Tríceps / Core",
    material: "Ninguno (Peso Corporal)",
    nivel: "Principiante",
    instrucciones: "Apóyate en el suelo con manos separadas al ancho de los hombros y pies juntos. Mantén el cuerpo en línea recta (plancha activa). Baja el pecho al suelo y empuja activamente.",
    erroresFrecuentes: "Dejar caer la pelvis (hiperextensión lumbar), codos apuntando hacia afuera.",
    alternativas: ["ex-4", "ex-5"],
    contraindicaciones: "Ninguna. Si es difícil, realizar con apoyo de rodillas o inclinadas sobre un banco."
  },
  {
    id: "ex-7",
    nombre: "Peso Muerto Rumano con Mancuernas",
    categoria: "Fuerza / Hipertrofia",
    grupoMuscular: "Isquiotibiales / Glúteos",
    material: "Mancuernas",
    nivel: "Intermedio",
    instrucciones: "Párate erguido con mancuernas al frente. Empuja la cadera hacia atrás flexionando ligeramente las rodillas. Desciende el torso manteniendo la espalda neutra y las mancuernas pegadas a los muslos hasta sentir tensión. Regresa contrayendo glúteos.",
    erroresFrecuentes: "Redondear la espalda baja, flexionar en exceso las rodillas (convirtiéndolo en sentadilla).",
    alternativas: ["ex-8"],
    contraindicaciones: "Evitar ante lumbalgia aguda no tratada."
  },
  {
    id: "ex-8",
    nombre: "Puente de Glúteos (Unilateral)",
    categoria: "Fuerza / Rehabilitación",
    grupoMuscular: "Glúteos / Core",
    material: "Colchoneta (Peso Corporal)",
    nivel: "Principiante",
    instrucciones: "Túmbate boca arriba con rodillas dobladas y pies planos. Levanta una pierna. Empuja con el talón apoyado para elevar la cadera hasta alinear rodilla, cadera y hombro. Contrae glúteo arriba.",
    erroresFrecuentes: "Arquear la zona lumbar para subir más alto en lugar de usar el glúteo.",
    alternativas: ["ex-7"],
    contraindicaciones: "Ninguna. Excelente ejercicio de activación y estabilidad."
  },
  {
    id: "ex-9",
    nombre: "Dominadas en Barra",
    categoria: "Fuerza / Calistenia",
    grupoMuscular: "Dorsal Ancho / Bíceps",
    material: "Barra de Dominadas",
    nivel: "Avanzado",
    instrucciones: "Cuélgate con agarre prono un poco más ancho que los hombros. Activa escápulas y tira de tu cuerpo hacia arriba llevando el pecho a la barra. Baja de forma controlada hasta estirar brazos casi al completo.",
    erroresFrecuentes: "Balancear el cuerpo (kipping), no pasar la barbilla por encima de la barra, encoger hombros.",
    alternativas: ["ex-10"],
    contraindicaciones: "Molestias severas en tendón del bíceps distal o pinzamiento de hombro."
  },
  {
    id: "ex-10",
    nombre: "Remo con Mancuerna a una Mano",
    categoria: "Fuerza / Hipertrofia",
    grupoMuscular: "Dorsal Ancho / Trapecio",
    material: "Banco plano, Mancuerna",
    nivel: "Principiante",
    instrucciones: "Apoya una rodilla y una mano en el banco plano. Sujeta la mancuerna con la otra mano. Tira del codo hacia la cadera manteniendo la espalda horizontal y paralela al suelo. Extiende completamente abajo.",
    erroresFrecuentes: "Rotar en exceso el torso, tirar con el bíceps en vez de la espalda.",
    alternativas: ["ex-9"],
    contraindicaciones: "Inestabilidad rotacional lumbar grave."
  },
  {
    id: "ex-11",
    nombre: "Plancha Abdominal",
    categoria: "Core / Estabilidad",
    grupoMuscular: "Abdomen / Core",
    material: "Colchoneta",
    nivel: "Principiante",
    instrucciones: "Apoya los antebrazos y las puntas de los pies en el suelo. Mantén una línea recta desde la cabeza hasta los talones. Contrae activamente abdomen y glúteos.",
    erroresFrecuentes: "Caída de la cadera, elevar demasiado la pelvis, aguantar la respiración (apnea).",
    alternativas: ["ex-12"],
    contraindicaciones: "Ninguna. Ajustar duración para mantener técnica limpia."
  },
  {
    id: "ex-12",
    nombre: "Paseo del Granjero",
    categoria: "Fuerza / Acondicionamiento",
    grupoMuscular: "Core / Agarre / Hombros",
    material: "Mancuernas pesadas",
    nivel: "Principiante",
    instrucciones: "Toma dos mancuernas pesadas. Camina erguido a paso firme manteniendo el core activo, hombros atrás y abajo. No dejes que el peso balancee tu cuerpo.",
    erroresFrecuentes: "Encoger hombros (tensión excesiva en trapecio superior), mala postura (cabeza adelantada).",
    alternativas: ["ex-11"],
    contraindicaciones: "Lesiones activas en muñeca o codo (dificultad de agarre)."
  },
  {
    id: "ex-13",
    nombre: "Carrera de Intervalos",
    categoria: "Cardio",
    grupoMuscular: "Cardiovascular / Piernas",
    material: "Cinta de correr o Aire libre",
    nivel: "Intermedio",
    instrucciones: "Realiza intervalos de 1 minuto a alta intensidad (sprint / 80-90% FC) seguidos de 1 minuto de caminata o trote suave para recuperación.",
    erroresFrecuentes: "No calentar previamente, zancada demasiado larga con taloneo fuerte.",
    alternativas: ["ex-14"],
    contraindicaciones: "Problemas articulares severos en rodilla o tobillo."
  },
  {
    id: "ex-14",
    nombre: "Pedaleo en Bicicleta Estática",
    categoria: "Cardio / Recuperación",
    grupoMuscular: "Cardiovascular / Piernas",
    material: "Bicicleta Estática",
    nivel: "Principiante",
    instrucciones: "Ajusta la altura del sillín de modo que al estar abajo del pedal la rodilla quede con una leve flexión (15°). Mantén una cadencia constante de 80-90 RPM.",
    erroresFrecuentes: "Sillín demasiado bajo o alto, rebotar sobre el sillín.",
    alternativas: ["ex-13"],
    contraindicaciones: "Ninguna. Ideal para bajo impacto."
  },
  {
    id: "ex-15",
    nombre: "Movilidad de Cadera 90/90",
    categoria: "Movilidad",
    grupoMuscular: "Cadera / Glúteos",
    material: "Colchoneta",
    nivel: "Principiante",
    instrucciones: "Siéntate con una pierna doblada al frente a 90 grados y la otra pierna doblada hacia el lateral a 90 grados. Rota el torso hacia la pierna frontal manteniendo la espalda recta. Cambia de lado controladamente.",
    erroresFrecuentes: "Arquear la espalda alta, forzar la rodilla en lugar de la cadera.",
    alternativas: [],
    contraindicaciones: "Dolor agudo interno de rodilla (reducir el ángulo de flexión)."
  }
];

export const RUTINAS_DEMO = [
  {
    id: "rutina-1",
    nombre: "Fuerza Inicial",
    objetivo: "Fuerza",
    nivel: "Principiante",
    duracionEstimada: 45,
    ejerciciosCount: 4,
    materialNecesario: "Barra, Mancuernas, Rack",
    creador: "Carlos Gómez (Coach)",
    descripcion: "Rutina diseñada para construir la base de la fuerza mediante movimientos compuestos multiarticulares.",
    ejercicios: [
      { ejercicioId: "ex-1", series: 3, repeticiones: 5, pesoRecomendado: 40, descanso: 120, rpe: 7, tempo: "3-0-1-0" },
      { ejercicioId: "ex-4", series: 3, repeticiones: 5, pesoRecomendado: 35, descanso: 120, rpe: 7, tempo: "3-0-1-0" },
      { ejercicioId: "ex-10", series: 3, repeticiones: 8, pesoRecomendado: 12, descanso: 90, rpe: 8, tempo: "2-0-1-1" },
      { ejercicioId: "ex-11", series: 3, repeticiones: 30, pesoRecomendado: 0, descanso: 60, rpe: 6, descrip: "Segundos de plancha" }
    ],
    calentamiento: "5 min de movilidad general + 2 series de aproximación en Sentadilla y Press Banca.",
    vueltaALaCalma: "Estiramientos pasivos de cuádriceps, pectoral y respiración profunda."
  },
  {
    id: "rutina-2",
    nombre: "Hipertrofia de Tren Superior",
    objetivo: "Aumentar masa muscular",
    nivel: "Intermedio",
    duracionEstimada: 55,
    ejerciciosCount: 4,
    materialNecesario: "Banco, Barra, Mancuernas, Barra dominadas",
    creador: "Carlos Gómez (Coach)",
    descripcion: "Foco en el desarrollo del torso, optimizando el volumen de empuje y tracción.",
    ejercicios: [
      { ejercicioId: "ex-4", series: 4, repeticiones: 8, pesoRecomendado: 50, descanso: 90, rpe: 8, tempo: "2-0-1-0" },
      { ejercicioId: "ex-9", series: 4, repeticiones: 6, pesoRecomendado: 0, descanso: 120, rpe: 8, descrip: "Dominadas controladas" },
      { ejercicioId: "ex-5", series: 3, repeticiones: 10, pesoRecomendado: 16, descanso: 90, rpe: 8, tempo: "2-0-1-0" },
      { ejercicioId: "ex-10", series: 3, repeticiones: 12, pesoRecomendado: 14, descanso: 75, rpe: 7, tempo: "2-0-1-1" }
    ],
    calentamiento: "Movilidad de hombro con banda, 2 series de flexiones.",
    vueltaALaCalma: "Cuelgue pasivo en barra y estiramiento del pectoral superior."
  },
  {
    id: "rutina-3",
    nombre: "Tren Inferior Enfocado",
    objetivo: "Ganar fuerza / Tonificar",
    nivel: "Intermedio",
    duracionEstimada: 50,
    ejerciciosCount: 4,
    materialNecesario: "Prensa, Mancuernas, Colchoneta",
    creador: "Marta Sánchez (Coach)",
    descripcion: "Potencia tus piernas con una sesión combinada de empujes de rodilla y dominancia de cadera.",
    ejercicios: [
      { ejercicioId: "ex-2", series: 4, repeticiones: 10, pesoRecomendado: 80, descanso: 90, rpe: 8, tempo: "3-0-1-0" },
      { ejercicioId: "ex-7", series: 3, repeticiones: 12, pesoRecomendado: 14, descanso: 75, rpe: 7, tempo: "2-0-2-0" },
      { ejercicioId: "ex-3", series: 3, repeticiones: 12, pesoRecomendado: 16, descanso: 60, rpe: 7, tempo: "2-0-1-0" },
      { ejercicioId: "ex-8", series: 3, repeticiones: 15, pesoRecomendado: 0, descanso: 60, rpe: 8, descrip: "Por cada pierna" }
    ],
    calentamiento: "10 Sentadillas libres, 90/90 de cadera y activación de glúteo.",
    vueltaALaCalma: "Masaje miofascial con rodillo de foam y estiramiento de isquiotibiales."
  },
  {
    id: "rutina-4",
    nombre: "Cuerpo Completo Funcional",
    objetivo: "Salud general",
    nivel: "Principiante",
    duracionEstimada: 45,
    ejerciciosCount: 4,
    materialNecesario: "Mancuernas, Colchoneta",
    creador: "Marta Sánchez (Coach)",
    descripcion: "Entrenamiento integral para acondicionar todo el cuerpo de forma equilibrada.",
    ejercicios: [
      { ejercicioId: "ex-3", series: 3, repeticiones: 12, pesoRecomendado: 12, descanso: 60, rpe: 7 },
      { ejercicioId: "ex-6", series: 3, repeticiones: 10, pesoRecomendado: 0, descanso: 60, rpe: 7 },
      { ejercicioId: "ex-10", series: 3, repeticiones: 12, pesoRecomendado: 12, descanso: 60, rpe: 7 },
      { ejercicioId: "ex-11", series: 3, repeticiones: 40, pesoRecomendado: 0, descanso: 45, rpe: 6, descrip: "Segundos de plancha" }
    ],
    calentamiento: "5 min de trote o cardio ligero + rotaciones articulares.",
    vueltaALaCalma: "Respiración profunda en posición de niño y estiramientos suaves de torso."
  },
  {
    id: "rutina-5",
    nombre: "Quema de Grasa / Acondicionamiento",
    objetivo: "Perder grasa",
    nivel: "Intermedio",
    duracionEstimada: 40,
    ejerciciosCount: 3,
    materialNecesario: "Cinta de correr, Bicicleta estática, Colchoneta",
    creador: "Carlos Gómez (Coach)",
    descripcion: "Sesión metabólica de intervalos orientada a maximizar el gasto calórico diario.",
    ejercicios: [
      { ejercicioId: "ex-13", series: 8, repeticiones: 60, pesoRecomendado: 0, descanso: 60, rpe: 9, descrip: "Intervalos Sprint / Recuperación" },
      { ejercicioId: "ex-11", series: 3, repeticiones: 45, pesoRecomendado: 0, descanso: 45, rpe: 7, descrip: "Segundos de plancha" },
      { ejercicioId: "ex-14", series: 1, repeticiones: 900, pesoRecomendado: 0, descanso: 0, rpe: 6, descrip: "15 min de pedaleo a ritmo estable" }
    ],
    calentamiento: "Caminata rápida de 5 minutos en cinta con inclinación ligera.",
    vueltaALaCalma: "Pedaleo sin resistencia por 5 minutos y estiramientos de pantorrillas."
  },
  {
    id: "rutina-6",
    nombre: "Movilidad y Recuperación Activa",
    objetivo: "Mejorar movilidad",
    nivel: "Principiante",
    duracionEstimada: 30,
    ejerciciosCount: 3,
    materialNecesario: "Colchoneta",
    creador: "Marta Sánchez (Coach)",
    descripcion: "Restaurar rangos de movimiento naturales y promover el flujo de sangre para acelerar la recuperación.",
    ejercicios: [
      { ejercicioId: "ex-15", series: 3, repeticiones: 10, pesoRecomendado: 0, descanso: 30, rpe: 4, descrip: "Por cada lado" },
      { ejercicioId: "ex-8", series: 3, repeticiones: 12, pesoRecomendado: 0, descanso: 30, rpe: 5, descrip: "Puentes bilaterales lentos" },
      { ejercicioId: "ex-11", series: 2, repeticiones: 30, pesoRecomendado: 0, descanso: 45, rpe: 5, descrip: "Plancha enfocada en respiración" }
    ],
    calentamiento: "Rotaciones suaves de tobillos, cuello y columna de gato/camello.",
    vueltaALaCalma: "Cierre con respiración diafragmática tumbado boca arriba por 3 min."
  },
  {
    id: "rutina-7",
    nombre: "Entrenamiento Sin Material (En Casa)",
    objetivo: "Salud general",
    nivel: "Principiante",
    duracionEstimada: 35,
    ejerciciosCount: 3,
    materialNecesario: "Colchoneta (Peso Corporal)",
    creador: "Marta Sánchez (Coach)",
    descripcion: "Mantente en forma desde la comodidad de tu hogar, sin excusas ni herramientas.",
    ejercicios: [
      { ejercicioId: "ex-6", series: 3, repeticiones: 12, pesoRecomendado: 0, descanso: 60, rpe: 7, descrip: "Flexiones controladas" },
      { ejercicioId: "ex-8", series: 3, repeticiones: 15, pesoRecomendado: 0, descanso: 45, rpe: 6, descrip: "Puente de glúteos" },
      { ejercicioId: "ex-11", series: 3, repeticiones: 45, pesoRecomendado: 0, descanso: 45, rpe: 6, descrip: "Plancha" }
    ],
    calentamiento: "Jumping jacks suaves y movilidad articular básica.",
    vueltaALaCalma: "Estiramiento de cobra para el abdomen y estiramiento de pecho en pared."
  },
  {
    id: "rutina-8",
    nombre: "Entrenamiento con Mancuernas",
    objetivo: "Aumentar masa muscular",
    nivel: "Intermedio",
    duracionEstimada: 45,
    ejerciciosCount: 4,
    materialNecesario: "Mancuernas",
    creador: "Carlos Gómez (Coach)",
    descripcion: "Maximiza tus resultados usando solo un par de mancuernas para todo el cuerpo.",
    ejercicios: [
      { ejercicioId: "ex-3", series: 3, repeticiones: 12, pesoRecomendado: 14, descanso: 60, rpe: 7, descrip: "Sentadilla goblet" },
      { ejercicioId: "ex-10", series: 3, repeticiones: 10, pesoRecomendado: 12, descanso: 60, rpe: 7, descrip: "Remo a una mano" },
      { ejercicioId: "ex-7", series: 3, repeticiones: 12, pesoRecomendado: 12, descanso: 60, rpe: 7, descrip: "Peso muerto rumano" },
      { ejercicioId: "ex-12", series: 3, repeticiones: 50, pesoRecomendado: 16, descanso: 75, rpe: 8, descrip: "Metros caminando con mancuernas" }
    ],
    calentamiento: "Círculos con los brazos y sentadillas sin peso.",
    vueltaALaCalma: "Estiramiento del flexor de la cadera y dorsales."
  },
  {
    id: "rutina-9",
    nombre: "Adulto Mayor Saludable",
    objetivo: "Mejorar movilidad",
    nivel: "Principiante",
    duracionEstimada: 30,
    ejerciciosCount: 3,
    materialNecesario: "Colchoneta, Silla o Mancuernas ligeras",
    creador: "Marta Sánchez (Coach)",
    descripcion: "Enfocado en la estabilidad, fuerza funcional, prevención de caídas y movilidad articular.",
    ejercicios: [
      { ejercicioId: "ex-3", series: 3, repeticiones: 10, pesoRecomendado: 6, descanso: 90, rpe: 6, descrip: "Sentadilla goblet con soporte" },
      { ejercicioId: "ex-8", series: 3, repeticiones: 12, pesoRecomendado: 0, descanso: 60, rpe: 5, descrip: "Puente de glúteos suave" },
      { ejercicioId: "ex-15", series: 2, repeticiones: 8, pesoRecomendado: 0, descanso: 45, rpe: 4, descrip: "Movilidad de cadera sentado" }
    ],
    calentamiento: "Círculos de hombros sentados, marchas suaves en el sitio por 3 min.",
    vueltaALaCalma: "Ejercicios de respiración y estiramientos suaves asistidos con silla."
  }
];

export const USUARIOS = [
  {
    id: "deportista-1",
    nombre: "Alejandro Sanz",
    rol: "deportista",
    email: "deportista@entrena.ia",
    edad: 28,
    altura: 178,
    peso: 76.5,
    objetivoPrincipal: "Ganar fuerza",
    nivelExperiencia: "Intermedio",
    diasDisponibles: 4,
    duracionPreferida: 45,
    lugarEntrenamiento: "Gimnasio",
    materialDisponible: "Todos los materiales",
    limitaciones: "Leve molestia en rodilla derecha al bajar de 90 grados",
    preferencias: "Fuerza con barra",
    evitar: "Saltos de cajón de gran impacto",
    entrenadorAsignado: "Carlos Gómez",
    notificaciones: true,
    privacidadCompartir: true,
    rachaActual: 5,
    completadosSemana: 3,
    nivelEnergia: 8,
    estadoRecuperacion: "Bueno",
    mensajeEntrenador: "Excelente progreso en sentadillas. He programado tu sesión de Fuerza Inicial con un pequeño aumento de carga. Vigila esa molestia de rodilla y avísame si hay dolor.",
    rutinaAsignadaId: "rutina-1"
  },
  {
    id: "deportista-2",
    nombre: "Paula Badosa",
    rol: "deportista",
    email: "paula@entrena.ia",
    edad: 26,
    altura: 180,
    peso: 68.0,
    objetivoPrincipal: "Aumentar masa muscular",
    nivelExperiencia: "Intermedio",
    diasDisponibles: 5,
    duracionPreferida: 60,
    lugarEntrenamiento: "Gimnasio",
    materialDisponible: "Todos los materiales",
    limitaciones: "Ninguna",
    preferencias: "Entrenamiento Tren Superior",
    evitar: "Ninguno",
    entrenadorAsignado: "Carlos Gómez",
    notificaciones: true,
    privacidadCompartir: true,
    rachaActual: 12,
    completadosSemana: 4,
    nivelEnergia: 9,
    estadoRecuperacion: "Excelente",
    mensajeEntrenador: "¡Impresionante ritmo de entreno esta semana! Sigue así con el Tren Superior.",
    rutinaAsignadaId: "rutina-2"
  },
  {
    id: "deportista-3",
    nombre: "Juan Pérez",
    rol: "deportista",
    email: "juan@entrena.ia",
    edad: 42,
    altura: 172,
    peso: 89.2,
    objetivoPrincipal: "Perder grasa",
    nivelExperiencia: "Principiante",
    diasDisponibles: 3,
    duracionPreferida: 30,
    lugarEntrenamiento: "Casa",
    materialDisponible: "Mancuernas y Peso corporal",
    limitaciones: "Molestias frecuentes en hombro izquierdo",
    preferencias: "Entrenamiento metabólico en casa",
    evitar: "Press militar vertical pesado",
    entrenadorAsignado: "Marta Sánchez",
    notificaciones: true,
    privacidadCompartir: false,
    rachaActual: 1,
    completadosSemana: 1,
    nivelEnergia: 5,
    estadoRecuperacion: "Fatigado",
    mensajeEntrenador: "Vamos Juan, planifiquemos un entreno rápido en casa para mantener el hábito. ¡Cada minuto cuenta!",
    rutinaAsignadaId: "rutina-7"
  },
  {
    id: "entrenador-1",
    nombre: "Carlos Gómez",
    rol: "entrenador",
    email: "entrenador@entrena.ia",
    clientesAsignados: ["deportista-1", "deportista-2"]
  },
  {
    id: "entrenador-2",
    nombre: "Marta Sánchez",
    rol: "entrenador",
    email: "marta@entrena.ia",
    clientesAsignados: ["deportista-3"]
  },
  {
    id: "admin-1",
    nombre: "Admin Central",
    rol: "admin",
    email: "admin@entrena.ia"
  }
];

export const HISTORIAL_ENTRENAMIENTOS = [
  {
    id: "log-1",
    deportistaId: "deportista-1",
    rutinaId: "rutina-1",
    nombreRutina: "Fuerza Inicial",
    fecha: "2026-07-14",
    duracion: 42,
    volumenTotal: 1250,
    rpePromedio: 7,
    estadoFinal: "adecuado",
    dolorReportado: false,
    zonaDolor: "",
    comentario: "Sentadilla algo pesada pero bien controlada. Sin dolor de rodilla.",
    ejerciciosCompletados: [
      { ejercicioId: "ex-1", series: [
        { reps: 5, peso: 40 },
        { reps: 5, peso: 40 },
        { reps: 5, peso: 40 }
      ]},
      { ejercicioId: "ex-4", series: [
        { reps: 5, peso: 35 },
        { reps: 5, peso: 35 },
        { reps: 5, peso: 35 }
      ]}
    ]
  },
  {
    id: "log-2",
    deportistaId: "deportista-1",
    rutinaId: "rutina-1",
    nombreRutina: "Fuerza Inicial",
    fecha: "2026-07-10",
    duracion: 45,
    volumenTotal: 1180,
    rpePromedio: 8,
    estadoFinal: "demasiado intenso",
    dolorReportado: true,
    zonaDolor: "Rodilla derecha",
    comentario: "Sentí un tirón fuerte al bajar del paralelo en la última serie.",
    ejerciciosCompletados: [
      { ejercicioId: "ex-1", series: [
        { reps: 5, peso: 40 },
        { reps: 5, peso: 40 },
        { reps: 4, peso: 40 }
      ]}
    ]
  },
  {
    id: "log-3",
    deportistaId: "deportista-2",
    rutinaId: "rutina-2",
    nombreRutina: "Hipertrofia de Tren Superior",
    fecha: "2026-07-15",
    duracion: 58,
    volumenTotal: 2320,
    rpePromedio: 8,
    estadoFinal: "adecuado",
    dolorReportado: false,
    zonaDolor: "",
    comentario: "Excelente bombeo. Pude subir repeticiones en Press Inclinado.",
    ejerciciosCompletados: [
      { ejercicioId: "ex-4", series: [
        { reps: 8, peso: 50 },
        { reps: 8, peso: 50 },
        { reps: 8, peso: 50 },
        { reps: 8, peso: 50 }
      ]}
    ]
  },
  {
    id: "log-4",
    deportistaId: "deportista-3",
    rutinaId: "rutina-7",
    nombreRutina: "Entrenamiento Sin Material (En Casa)",
    fecha: "2026-07-12",
    duracion: 28,
    volumenTotal: 0,
    rpePromedio: 9,
    estadoFinal: "demasiado intenso",
    dolorReportado: true,
    zonaDolor: "Hombro izquierdo",
    comentario: "Las lagartijas me dolieron mucho en la articulación del hombro izquierdo.",
    ejerciciosCompletados: [
      { ejercicioId: "ex-6", series: [
        { reps: 10, peso: 0 },
        { reps: 8, peso: 0 }
      ]}
    ]
  }
];

export const MENSAJES = [
  {
    id: "msg-1",
    remitenteId: "entrenador-1",
    destinatarioId: "deportista-1",
    texto: "Hola Alejandro, ¿cómo va tu rodilla hoy?",
    fecha: "2026-07-15T10:30:00Z"
  },
  {
    id: "msg-2",
    remitenteId: "deportista-1",
    destinatarioId: "entrenador-1",
    texto: "Hola Carlos. Mucho mejor, estuve haciendo movilidad y hoy no me ha molestado nada.",
    fecha: "2026-07-15T11:15:00Z"
  },
  {
    id: "msg-3",
    remitenteId: "entrenador-1",
    destinatarioId: "deportista-1",
    texto: "Perfecto. Te he dejado activa la rutina de Fuerza Inicial para hoy, pero si notas molestia, baja la profundidad un poco o avísame.",
    fecha: "2026-07-15T11:22:00Z"
  },
  {
    id: "msg-4",
    remitenteId: "entrenador-2",
    destinatarioId: "deportista-3",
    texto: "Juan, veo que solo has entrenado una vez esta semana y reportaste dolor en hombro. Vamos a cambiar ese ejercicio por una variante sin molestia.",
    fecha: "2026-07-14T09:00:00Z"
  }
];

export const PLANIFICACION_SEMANAL = [
  { deportistaId: "deportista-1", dia: "Lunes", rutinaId: "rutina-1", estado: "completada" },
  { deportistaId: "deportista-1", dia: "Miércoles", rutinaId: "rutina-1", estado: "completada" },
  { deportistaId: "deportista-1", dia: "Viernes", rutinaId: "rutina-1", estado: "pendiente" },
  { deportistaId: "deportista-1", dia: "Domingo", rutinaId: "rutina-6", estado: "pendiente" },
  
  { deportistaId: "deportista-2", dia: "Lunes", rutinaId: "rutina-2", estado: "completada" },
  { deportistaId: "deportista-2", dia: "Martes", rutinaId: "rutina-3", estado: "completada" },
  { deportistaId: "deportista-2", dia: "Jueves", rutinaId: "rutina-2", estado: "completada" },
  { deportistaId: "deportista-2", dia: "Viernes", rutinaId: "rutina-3", estado: "pendiente" },
  { deportistaId: "deportista-2", dia: "Sábado", rutinaId: "rutina-6", estado: "pendiente" },

  { deportistaId: "deportista-3", dia: "Lunes", rutinaId: "rutina-7", estado: "omitida" },
  { deportistaId: "deportista-3", dia: "Miércoles", rutinaId: "rutina-7", estado: "completada" },
  { deportistaId: "deportista-3", dia: "Sábado", rutinaId: "rutina-7", estado: "pendiente" }
];

export const SOLICITUDES_CAMBIO = [
  {
    id: "sol-1",
    deportistaId: "deportista-1",
    motivo: "Deseo entrenar tren inferior enfocado este viernes en lugar de la rutina de fuerza habitual.",
    fecha: "2026-07-16T15:20:00Z",
    estado: "pendiente"
  }
];

export const PROPUESTAS_IA = [
  {
    id: "prop-1",
    deportistaId: "deportista-3",
    entrenadorId: "entrenador-2",
    motivo: "Molestias en Hombro Izquierdo (RPE 9 en Flexiones)",
    descripcion: "Sustituir Flexiones de Brazos (ex-6) por Puente de Glúteos unilateral (ex-8) en la rutina actual de Juan Pérez para evitar la sobrecarga del hombro.",
    rutinaId: "rutina-7",
    cambioDetallado: {
      tipo: "sustitucion",
      ejercicioOriginalId: "ex-6",
      ejercicioNuevoId: "ex-8",
      series: 3,
      reps: 15,
      peso: 0
    },
    estado: "pendiente",
    explicacionIA: "Se detectó dolor reportado (zona: hombro izquierdo) y un esfuerzo RPE muy alto de 9. Las flexiones cargan directamente la articulación glenohumeral, por lo que es prudente eliminarlas provisionalmente y sustituirlas por un ejercicio de tren inferior y core sin apoyo en brazos hasta que sea revisado."
  },
  {
    id: "prop-2",
    deportistaId: "deportista-1",
    entrenadorId: "entrenador-1",
    motivo: "Progresión natural de carga",
    descripcion: "Incrementar un 10% el peso sugerido en Sentadilla con Barra de Alejandro Sanz, pasando de 40 kg a 44 kg para la próxima sesión.",
    rutinaId: "rutina-1",
    cambioDetallado: {
      tipo: "modificacion_carga",
      ejercicioOriginalId: "ex-1",
      nuevoPeso: 44
    },
    estado: "pendiente",
    explicacionIA: "El usuario ha completado todas las repeticiones planificadas con facilidad (RPE 7 promedio) en las últimas dos sesiones, con buen nivel de energía constante. La sobrecarga progresiva es idónea para su objetivo de ganar fuerza."
  }
];

export const AUDITORIA_LOGS = [
  { fecha: "2026-07-16T10:15:22Z", rol: "admin", accion: "Alta de nuevo socio: Paula Badosa" },
  { fecha: "2026-07-16T12:30:10Z", rol: "entrenador", accion: "Asignación de rutina 'Hipertrofia de Tren Superior' a Paula Badosa por Carlos Gómez" },
  { fecha: "2026-07-16T14:45:00Z", rol: "deportista", accion: "Inicio de cuestionario de Onboarding por Alejandro Sanz" },
  { fecha: "2026-07-16T19:22:45Z", rol: "deportista", accion: "Cuestionario de Onboarding completado y guardado en perfil" }
];
