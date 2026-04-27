import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CursorBorderDirective } from '../directives/cursor-border.directive';
import { PROJECTS } from '../projects.data';

@Component({
  selector: 'app-project-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, CursorBorderDirective],
  templateUrl: './project-detail-page.component.html'
})
export class ProjectDetailPageComponent {
  private readonly route = inject(ActivatedRoute);

  protected readonly project = computed(() => {
    const slug = this.route.snapshot.paramMap.get('slug');
    return PROJECTS.find((item) => item.slug === slug) ?? null;
  });
}
