export interface NavSection {
  id: string
  label: string
}

export const NAV_SECTIONS: NavSection[] = [
  { id: 'biografia', label: 'Biografía' },
  { id: 'habitar-el-borde', label: 'Habitar el Borde' },
  { id: 'entre-ondas', label: 'Entre Ondas' },
  { id: 'casa-tulum', label: 'Casa Tulum' },
  { id: 'el-arroyo-renace', label: 'El Arroyo Renace' },
  { id: 'casa-habitacional', label: 'Casa Habitacional' },
  { id: 'cabana-pino', label: 'Cabaña Pino' },
]

export const CONTACT = {
  name: 'Marysela Garcia Cortés',
  phone: '+52 8114118555',
  email: 'marysela.garciaa@gmail.com',
}

export const BIO = {
  hardSkills: [
    'AutoCAD (Avanzado, 1.5 años)',
    'SketchUp (Avanzado, 1.5 años)',
    'Photoshop (Avanzado, 6 meses)',
    'Premiere Pro (Avanzado, 1 año)',
    'D5 Render (Intermedio, 6 mes)',
    'Photoshop (Intermedio, 1 año)',
    'Revit (Principiante, 1 mes)',
    'QGIS (Intermedio, 1 mes)',
    'Civil 3D (Principiante, 1 mes)',
    'InDesign (Principiante, 1 mes)',
  ],
  softSkills: ['Colaboración', 'Trabajo en equipo', 'Empatía', 'Adaptabilidad', 'Creatividad'],
  intereses: ['Tenis', 'Gimnasio', 'Cocina', 'Dibujar/Pintar', 'Viajar'],
  idiomas: ['Spanish (Nativo)', 'English (B2)', 'French (B1)', 'Czech (B1)'],
}

export const TEXTS = {
  habitarIntro:
    'Habitar el Borde nace de la idea de conectar dos comunidades separadas por un arroyo, usando como punto de partida un muro de 100 metros entre el CBTIS 99 y la colonia Campana Altamira.',
  habitarBocetos:
    'Inicialmente se propuso una serie de quiebres sobre el muro existente, generando así puntos de encuentro a lo largo del borde, enmarcando el paisaje del arroyo y guiando la experiencia del usuario a lo largo del parque.',
  centroCultural:
    'El proyecto interviene ahí mismo, proponiendo un centro cultural ambiental ribereño que combina arte, aprendizaje y naturaleza en un recorrido que baja hacia el Arroyo Vivo.',
  habitandoElBorde:
    'El proyecto permite una continuidad longitudinal a lo largo de su fachada con pórticos de acceso entre los desfases de los servicios. Dejando una planta libre, se promueve un acomódo flexible y abierto fácil de cambiar y adaptarse a las necesidades cambiantes de la comunidad.',
  ondasNecesidades: ['Estudio', 'Descanso', 'Comida', 'Eventos'],
  ondasActualmente: 'Espacios aspirantes a usar, no se le da el aprovechamiento adecuado.',
  ondasCerebrales:
    'El diseño parte de la naturaleza de las ondas cerebrales: dependiendo de qué tan pronunciadas o suaves sean sus curvas, sabemos que estas afectan la psicología y el comportamiento humano.',
  tulumIntro:
    'El proyecto priorizó la ventilación natural, el aprovechamiento de la luz natural y renovable, y un sistema de riego automático, para mantener una casa que se sustenta a sí misma. Es una casa con elementos arquitectónicos que favorecen tanto el diseño como la comodidad de los usuarios.',
  tulumMateriales:
    'Mediante el uso de materiales locales —como madera tropical, tierra apisonada y piedra maya',
  tulumSustentabilidad:
    'Con el propósito de hacer de una casa una experiencia inolvidable y mágica para el usuario.',
  arroyoIntro:
    'Propuesta urbana de regresar la colonia Valle del Mirador al Arroyo Vivo a través de alternativas de activación del espacio público y sanación del arroyo.',
  arroyoAnalisis:
    'Análisis de necesidades y sectores de población del lugar. Falta de espacios para infantes (jugar, tiempo al aire libre).',
  hogar:
    'Esta casa resuelve, a través de sus soluciones arquitectónicas, tanto el diseño como la funcionalidad.',
  pinoIntro:
    'El proyecto parte de la idea de aprovechar el espacio exterior para conectar con la naturaleza y el entorno.',
  quoteBarragan: '"El espacio no es solo lo que se ve, es lo que se siente."',
}
