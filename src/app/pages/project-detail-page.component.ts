import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs/operators';
import { ParticleSymbolComponent } from '../components/particle-symbol/particle-symbol.component';
import type { SymbolShape } from '../components/particle-symbol/particle-symbol.component';
import { RevealDirective } from '../directives/reveal.directive';
import { SplitTextDirective } from '../directives/split-text.directive';
import { PROJECTS } from '../projects.data';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, TranslatePipe, ParticleSymbolComponent, SplitTextDirective],
  templateUrl: './project-detail-page.component.html'
})
export class ProjectDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug'))), {
    initialValue: this.route.snapshot.paramMap.get('slug')
  });

  protected readonly index = computed(() => PROJECTS.findIndex((item) => item.slug === this.slug()));
  protected readonly project = computed(() => PROJECTS[this.index()] ?? null);
  protected readonly next = computed(() => PROJECTS[(this.index() + 1) % PROJECTS.length]);
  protected readonly total = PROJECTS.length;
  /** particle symbol for the header, picked from the project category */
  protected readonly shape = computed<SymbolShape>(() => {
    const key = this.project()?.categoryKey ?? '';
    if (key.endsWith('dataEngineering')) return 'database';
    if (key.endsWith('reporting')) return 'chart';
    if (key.endsWith('operations')) return 'helix';
    return 'ring';
  });
}
