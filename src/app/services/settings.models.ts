export type ThemeId = 'ocean' | 'dark' | 'light' | 'purple' | 'green';
export type LanguageId = 'en' | 'te' | 'hi';
export type ShapeMode = 'rounded' | 'sharp';
export type SpacingMode = 'compact' | 'spacious';

export interface ThemePreset {
  id: ThemeId;
  label: string;
  description: string;
  preview: string;
  primaryColor: string;
  accentColor: string;
}

export interface PortfolioSettings {
  theme: ThemeId;
  primaryColor: string;
  accentColor: string;
  language: LanguageId;
  shape: ShapeMode;
  spacing: SpacingMode;
  animations: boolean;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'ocean',
    label: 'Ocean',
    description: 'Aqua gradients with a cool glass glow.',
    preview: 'linear-gradient(135deg, #7cf0d2, #40d9ff)',
    primaryColor: '#7cf0d2',
    accentColor: '#40d9ff'
  },
  {
    id: 'dark',
    label: 'Dark',
    description: 'Moody charcoal with electric blue accents.',
    preview: 'linear-gradient(135deg, #6ea8ff, #9f7aea)',
    primaryColor: '#6ea8ff',
    accentColor: '#9f7aea'
  },
  {
    id: 'light',
    label: 'Light',
    description: 'Bright editorial surfaces with coral energy.',
    preview: 'linear-gradient(135deg, #3d6df2, #ff8a65)',
    primaryColor: '#3d6df2',
    accentColor: '#ff8a65'
  },
  {
    id: 'purple',
    label: 'Purple',
    description: 'Neon violet with pink-tinted highlights.',
    preview: 'linear-gradient(135deg, #b388ff, #ff74d4)',
    primaryColor: '#b388ff',
    accentColor: '#ff74d4'
  },
  {
    id: 'green',
    label: 'Green',
    description: 'Fresh emerald tones with lime contrast.',
    preview: 'linear-gradient(135deg, #7ed957, #00b894)',
    primaryColor: '#7ed957',
    accentColor: '#00b894'
  }
];

export const DEFAULT_SETTINGS: PortfolioSettings = {
  theme: 'ocean',
  primaryColor: '#7cf0d2',
  accentColor: '#40d9ff',
  language: 'en',
  shape: 'rounded',
  spacing: 'spacious',
  animations: true
};
