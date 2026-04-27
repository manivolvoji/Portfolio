import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursorBorderDirective } from '../directives/cursor-border.directive';
import { PROJECTS } from '../projects.data';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [CommonModule, RouterLink, CursorBorderDirective],
  templateUrl: './projects-page.component.html'
})
export class ProjectsPageComponent {
  protected readonly projects = PROJECTS;
}
