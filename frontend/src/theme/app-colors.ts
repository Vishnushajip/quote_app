export const AppColors = {
  primary: '#0F766E',
  primaryHover: '#0D5E58',
  primaryActive: '#115E59',
  primarySoft: '#F0FDFA',
  primaryBorder: '#99F6E4',
  primaryForeground: '#FFFFFF',

  secondary: '#0F172A',
  secondaryHover: '#1E293B',
  secondarySoft: '#F1F5F9',
  secondaryForeground: '#FFFFFF',

  background: '#F6F8FA',
  surface: '#FFFFFF',
  surfaceMuted: '#F8FAFC',
  surfaceElevated: '#FFFFFF',

  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',

  border: '#E2E8F0',
  borderStrong: '#CBD5E1',

  success: '#047857',
  successSoft: '#ECFDF5',
  successBorder: '#A7F3D0',

  error: '#B91C1C',
  errorSoft: '#FEF2F2',
  errorBorder: '#FECACA',

  warning: '#B45309',
  warningSoft: '#FFFBEB',
  warningBorder: '#FDE68A',

  hover: '#F1F5F9',
  focus: '#14B8A6',
  disabled: '#E2E8F0',
  disabledText: '#94A3B8',
} as const;

export type AppColorKey = keyof typeof AppColors;
