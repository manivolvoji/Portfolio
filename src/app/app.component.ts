import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet, Scroll } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';
import { FancyCursorComponent } from './components/fancy-cursor/fancy-cursor.component';
import { ParticleBackdropComponent } from './components/particle-backdrop/particle-backdrop.component';
import { LanguageId } from './services/settings.models';
import { SettingsService } from './services/settings.service';

const INVERT_KEY = 'portfolio-inverted';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, TranslatePipe, ParticleBackdropComponent, FancyCursorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly router = inject(Router);
  protected readonly settingsService = inject(SettingsService);

  protected readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  protected readonly languages: { id: LanguageId; label: string }[] = [
    { id: 'en', label: 'EN' },
    { id: 'te', label: 'తె' },
    { id: 'hi', label: 'हि' }
  ];

  protected readonly inverted = signal(localStorage.getItem(INVERT_KEY) === '1');
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly progress = signal(0);
  protected readonly year = new Date().getFullYear();

  constructor() {
    document.body.classList.toggle('inverted', this.inverted());
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.menuOpen.set(false));
    // new page: jump to the top; back/forward: return to where you were. Anchors (#work) are left to the router.
    this.router.events.pipe(filter((e): e is Scroll => e instanceof Scroll)).subscribe((e) => {
      if (e.anchor) return;
      const [left, top] = e.position ?? [0, 0];
      window.scrollTo({ left, top, behavior: 'instant' });
    });
  }

  protected isLogin(url: string): boolean {
    return url === '/login' || url.startsWith('/login?');
  }

  protected toggleInvert(): void {
    const next = !this.inverted();
    this.inverted.set(next);
    document.body.classList.toggle('inverted', next);
    localStorage.setItem(INVERT_KEY, next ? '1' : '0');
  }

  protected setLanguage(language: LanguageId): void {
    this.settingsService.apply({ ...this.settingsService.settings(), language });
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected backToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.scrolled.set(window.scrollY > 24);
    this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
  }
}
