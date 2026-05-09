import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DEFAULT_SETTINGS, PortfolioSettings, THEME_PRESETS, ThemeId } from './settings.models';
import { ThemeService } from './theme.service';
import { TRANSLATIONS } from './translations';

const STORAGE_KEY = 'portfolio-settings';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  private readonly themeService = inject(ThemeService);
  private readonly translate = inject(TranslateService);

  private readonly persistedSettings = signal<PortfolioSettings>(this.loadSettings());
  private readonly previewSettings = signal<PortfolioSettings | null>(null);

  readonly drawerOpen = signal(false);
  readonly settings = computed(() => this.persistedSettings());
  readonly activeSettings = computed(() => this.previewSettings() ?? this.persistedSettings());

  constructor() {
    this.translate.setTranslation('en', TRANSLATIONS.en, true);
    this.translate.setTranslation('te', TRANSLATIONS.te, true);
    this.translate.setTranslation('hi', TRANSLATIONS.hi, true);
    this.translate.setDefaultLang('en');

    effect(() => {
      const currentSettings = this.activeSettings();
      this.themeService.applySettings(currentSettings);
      void this.translate.use(currentSettings.language);
    });

    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.persistedSettings()));
    });
  }

  openDrawer(): void {
    this.drawerOpen.set(true);
    this.previewSettings.set(null);
  }

  closeDrawer(): void {
    this.previewSettings.set(null);
    this.drawerOpen.set(false);
  }

  preview(settings: PortfolioSettings): void {
    this.previewSettings.set(this.normalizeSettings(settings));
  }

  apply(settings: PortfolioSettings): void {
    this.persistedSettings.set(this.normalizeSettings(settings));
    this.previewSettings.set(null);
    this.drawerOpen.set(false);
  }

  reset(): void {
    this.persistedSettings.set({ ...DEFAULT_SETTINGS });
    this.previewSettings.set(null);
    this.drawerOpen.set(false);
  }

  getThemePreset(themeId: ThemeId) {
    return THEME_PRESETS.find((theme) => theme.id === themeId) ?? THEME_PRESETS[0];
  }

  private loadSettings(): PortfolioSettings {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return { ...DEFAULT_SETTINGS };
    }

    try {
      return this.normalizeSettings(JSON.parse(saved) as Partial<PortfolioSettings>);
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  private normalizeSettings(settings: Partial<PortfolioSettings>): PortfolioSettings {
    const theme = this.isTheme(settings.theme) ? settings.theme : DEFAULT_SETTINGS.theme;
    const themePreset = this.getThemePreset(theme);

    return {
      theme,
      primaryColor: this.normalizeColor(settings.primaryColor, themePreset.primaryColor),
      accentColor: this.normalizeColor(settings.accentColor, themePreset.accentColor),
      language: settings.language === 'te' || settings.language === 'hi' ? settings.language : 'en',
      shape: settings.shape === 'sharp' ? 'sharp' : 'rounded',
      spacing: settings.spacing === 'compact' ? 'compact' : 'spacious',
      animations: settings.animations ?? true
    };
  }

  private normalizeColor(value: string | undefined, fallback: string): string {
    return /^#[0-9a-f]{6}$/i.test(value ?? '') ? value! : fallback;
  }

  private isTheme(value: string | undefined): value is ThemeId {
    return THEME_PRESETS.some((theme) => theme.id === value);
  }
}
