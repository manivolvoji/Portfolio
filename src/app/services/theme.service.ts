import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { PortfolioSettings } from './settings.models';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  applySettings(settings: PortfolioSettings): void {
    const body = this.document.body;
    const root = this.document.documentElement;

    body.dataset['theme'] = settings.theme;
    body.dataset['shape'] = settings.shape;
    body.dataset['spacing'] = settings.spacing;
    body.dataset['animations'] = settings.animations ? 'on' : 'off';

    root.lang = settings.language;
    root.style.setProperty('--primary', settings.primaryColor);
    root.style.setProperty('--secondary', settings.accentColor);
    root.style.setProperty('--accent', settings.primaryColor);
    root.style.setProperty('--accent-strong', settings.accentColor);
  }
}
