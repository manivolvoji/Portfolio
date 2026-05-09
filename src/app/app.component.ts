import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs/operators';
import { SettingsDrawerComponent } from './components/settings-drawer/settings-drawer.component';
import { CursorBorderDirective } from './directives/cursor-border.directive';
import { PortfolioSettings, THEME_PRESETS } from './services/settings.models';
import { SettingsService } from './services/settings.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    CursorBorderDirective,
    TranslatePipe,
    SettingsDrawerComponent
  ],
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

  protected readonly activeThemeLabel = computed(() => {
    const theme = this.settingsService.activeSettings().theme;
    return THEME_PRESETS.find((item) => item.id === theme)?.label ?? 'Ocean';
  });

  protected openSettings(): void {
    this.settingsService.openDrawer();
  }

  protected closeSettings(): void {
    this.settingsService.closeDrawer();
  }

  protected previewSettings(settings: PortfolioSettings): void {
    this.settingsService.preview(settings);
  }

  protected applySettings(settings: PortfolioSettings): void {
    this.settingsService.apply(settings);
  }

  protected resetSettings(): void {
    this.settingsService.reset();
  }
}
