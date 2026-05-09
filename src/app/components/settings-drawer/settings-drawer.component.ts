import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { DEFAULT_SETTINGS, PortfolioSettings, THEME_PRESETS, ThemeId } from '../../services/settings.models';

@Component({
  selector: 'app-settings-drawer',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './settings-drawer.component.html',
  styleUrl: './settings-drawer.component.scss'
})
export class SettingsDrawerComponent implements OnChanges {
  @Input({ required: true }) open = false;
  @Input({ required: true }) settings!: PortfolioSettings;

  @Output() readonly previewChange = new EventEmitter<PortfolioSettings>();
  @Output() readonly applySettings = new EventEmitter<PortfolioSettings>();
  @Output() readonly resetSettings = new EventEmitter<void>();
  @Output() readonly closeDrawer = new EventEmitter<void>();

  protected readonly themes = THEME_PRESETS;
  protected draft: PortfolioSettings = { ...DEFAULT_SETTINGS };

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['settings']) {
      this.draft = { ...this.settings };
    }
  }

  protected selectTheme(themeId: ThemeId): void {
    const selectedTheme = this.themes.find((theme) => theme.id === themeId);
    if (!selectedTheme) {
      return;
    }

    this.draft = {
      ...this.draft,
      theme: selectedTheme.id,
      primaryColor: selectedTheme.primaryColor,
      accentColor: selectedTheme.accentColor
    };
    this.emitPreview();
  }

  protected onColorChange(): void {
    this.emitPreview();
  }

  protected onLanguageChange(): void {
    this.emitPreview();
  }

  protected onShapeChange(shape: PortfolioSettings['shape']): void {
    this.draft = { ...this.draft, shape };
    this.emitPreview();
  }

  protected onSpacingChange(spacing: PortfolioSettings['spacing']): void {
    this.draft = { ...this.draft, spacing };
    this.emitPreview();
  }

  protected onAnimationsChange(): void {
    this.emitPreview();
  }

  protected apply(): void {
    this.applySettings.emit({ ...this.draft });
  }

  protected reset(): void {
    this.resetSettings.emit();
  }

  protected close(): void {
    this.closeDrawer.emit();
  }

  private emitPreview(): void {
    this.previewChange.emit({ ...this.draft });
  }
}
