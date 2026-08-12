// Paleta de colores oficial AppDevelopmentBeta
// Basada en el logo: azul principal + naranja + azul marino

export const Colors = {
  // Primarios del logo
  primary: '#3D8FC4',       // Azul principal (cuerpo del perrito)
  secondary: '#F7931E',     // Naranja (swoosh y "pet")
  dark: '#1B3A6B',          // Azul marino (texto "waggly")

  // Variantes del primario
  primaryLight: '#EDF4FA',  // Azul muy claro (fondos de inputs)
  primaryMid: '#85B7D9',    // Azul medio

  // Variantes del secundario
  secondaryLight: '#FFF4E8', // Naranja muy claro

  // Neutros
  background: '#FAFCFF',    // Fondo principal de pantallas
  surface: '#FFFFFF',       // Fondo de cards / inputs
  border: '#D0D9E6',        // Bordes de inputs

  // Textos
  textPrimary: '#1B3A6B',   // Títulos (azul marino)
  textSecondary: '#4A5C6B', // Subtítulos
  textMuted: '#7A8FA6',     // Texto de ayuda / placeholders

  // Estados
  error: '#E24B4A',
  errorLight: '#FCEBEB',
  success: '#1D9E75',
  successLight: '#E1F5EE',

  // Blancos y transparencias
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(27, 58, 107, 0.5)',
} as const;

export type ColorKey = keyof typeof Colors;
