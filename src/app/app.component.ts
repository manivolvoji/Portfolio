import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, HostListener, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';
import { CursorBorderDirective } from './directives/cursor-border.directive';

type ThemeOption = {
  id: string;
  label: string;
  preview: string;
};

type DesignOption = {
  id: string;
  label: string;
  description: string;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, CursorBorderDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  private readonly storageKeyTheme = 'portfolio-theme';
  private readonly storageKeyDesign = 'portfolio-design';

  protected readonly isThemeMenuOpen = signal(false);
  protected readonly activeTheme = signal(localStorage.getItem(this.storageKeyTheme) ?? 'ocean');
  protected readonly activeDesign = signal(localStorage.getItem(this.storageKeyDesign) ?? 'glass');

  protected readonly themes: ThemeOption[] = [
    { id: 'ocean', label: 'Ocean', preview: 'linear-gradient(135deg, #7cf0d2, #40d9ff)' },
    { id: 'sunset', label: 'Sunset', preview: 'linear-gradient(135deg, #ffb36b, #ff6f91)' },
    { id: 'forest', label: 'Forest', preview: 'linear-gradient(135deg, #9be15d, #00c9a7)' },
    { id: 'royal', label: 'Royal', preview: 'linear-gradient(135deg, #7f7fd5, #86a8e7)' },
    { id: 'ruby', label: 'Ruby', preview: 'linear-gradient(135deg, #ff758c, #ff7eb3)' }
  ];

  protected readonly designs: DesignOption[] = [
    { id: 'glass', label: 'Nebula', description: 'Rounded glass portfolio with soft floating surfaces' },
    { id: 'edge', label: 'Editorial', description: 'Sidebar-driven layout with sharp grid composition' },
    { id: 'spotlight', label: 'Studio', description: 'Large showcase sections with cinematic presentation' }
  ];

  protected readonly currentUrl$ = this.router.events.pipe(
    filter((event): event is NavigationEnd => event instanceof NavigationEnd),
    map((event) => event.urlAfterRedirects),
    startWith(this.router.url)
  );

  constructor() {
    effect(() => {
      const body = this.document.body;
      body.dataset['theme'] = this.activeTheme();
      body.dataset['design'] = this.activeDesign();
      localStorage.setItem(this.storageKeyTheme, this.activeTheme());
      localStorage.setItem(this.storageKeyDesign, this.activeDesign());
    });
  }

  protected toggleThemeMenu(): void {
    this.isThemeMenuOpen.update((value) => !value);
  }

  protected selectTheme(themeId: string): void {
    this.activeTheme.set(themeId);
  }

  protected selectDesign(designId: string): void {
    this.activeDesign.set(designId);
  }

  protected closeThemeMenu(): void {
    this.isThemeMenuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (!target?.closest('.theme-switcher')) {
      this.closeThemeMenu();
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeThemeMenu();
  }
}
