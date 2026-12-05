export type ThemeId =
  | 'obsidian-tech'
  | 'dune-cinema'
  | 'editorial-light'
  | 'emerald-terminal';

export interface StudioTheme {
  id: ThemeId;
  name: string;
  bg: string;
  bgSecondary: string;
  surface: string;
  surfaceBorder: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentSecondary: string;
  success: string;
  danger: string;
  isLight?: boolean;
}

export const STUDIO_THEMES: Record<ThemeId, StudioTheme> = {
  'obsidian-tech': {
    id: 'obsidian-tech',
    name: '极客深邃',
    bg: '#060A14',
    bgSecondary: '#0F172A',
    surface: 'rgba(15, 23, 42, 0.78)',
    surfaceBorder: 'rgba(148, 163, 184, 0.24)',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    accent: '#38BDF8',
    accentSecondary: '#F59E0B',
    success: '#34D399',
    danger: '#FB7185',
  },
  'dune-cinema': {
    id: 'dune-cinema',
    name: '沙丘电影金',
    bg: '#0D0A07',
    bgSecondary: '#1C150E',
    surface: 'rgba(28, 21, 14, 0.80)',
    surfaceBorder: 'rgba(217, 164, 91, 0.30)',
    textPrimary: '#FAF3E8',
    textSecondary: '#C4B199',
    accent: '#EAB354',
    accentSecondary: '#E07A5F',
    success: '#81B29A',
    danger: '#D9534F',
  },
  'editorial-light': {
    id: 'editorial-light',
    name: '高级杂志暖白',
    bg: '#F7F4EE',
    bgSecondary: '#ECE6DB',
    surface: 'rgba(255, 255, 255, 0.88)',
    surfaceBorder: 'rgba(30, 41, 59, 0.14)',
    textPrimary: '#111827',
    textSecondary: '#4B5563',
    accent: '#D9480F',
    accentSecondary: '#1D4ED8',
    success: '#059669',
    danger: '#DC2626',
    isLight: true,
  },
  'emerald-terminal': {
    id: 'emerald-terminal',
    name: '终端翠绿',
    bg: '#040D0A',
    bgSecondary: '#0A1F18',
    surface: 'rgba(10, 31, 24, 0.82)',
    surfaceBorder: 'rgba(52, 211, 153, 0.28)',
    textPrimary: '#ECFDF5',
    textSecondary: '#6EE7B7',
    accent: '#10B981',
    accentSecondary: '#FBBF24',
    success: '#34D399',
    danger: '#F87171',
  },
};

export function getTheme(id: ThemeId = 'obsidian-tech'): StudioTheme {
  return STUDIO_THEMES[id] ?? STUDIO_THEMES['obsidian-tech'];
}
