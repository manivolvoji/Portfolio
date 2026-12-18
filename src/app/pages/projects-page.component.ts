import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { ParticleSymbolComponent } from '../components/particle-symbol/particle-symbol.component';
import { SplitTextDirective } from '../directives/split-text.directive';
import { PROJECTS } from '../projects.data';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe, ParticleSymbolComponent, SplitTextDirective],
  templateUrl: './projects-page.component.html'
})
export class ProjectsPageComponent {
  protected readonly projects = PROJECTS;
}
