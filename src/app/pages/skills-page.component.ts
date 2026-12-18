import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../directives/reveal.directive';
import { SplitTextDirective } from '../directives/split-text.directive';

@Component({
  selector: 'app-skills-page',
  standalone: true,
  imports: [RouterLink, RevealDirective, TranslatePipe, SplitTextDirective],
  templateUrl: './skills-page.component.html'
})
export class SkillsPageComponent {
  protected readonly skillCards = [
    { categoryKey: 'skills.categories.language', label: 'C#' },
    { categoryKey: 'skills.categories.framework', label: '.NET Core' },
    { categoryKey: 'skills.categories.backend', label: 'ASP.NET Core' },
    { categoryKey: 'skills.categories.api', label: 'ASP.NET Core Web API' },
    { categoryKey: 'skills.categories.api', label: 'RESTful APIs' },
    { categoryKey: 'skills.categories.queries', label: 'LINQ' },
    { categoryKey: 'skills.categories.frontend', label: 'Angular' },
    { categoryKey: 'skills.categories.database', label: 'SQL Server' },
    { categoryKey: 'skills.categories.database', label: 'PostgreSQL' },
    { categoryKey: 'skills.categories.database', label: 'MySQL' },
    { categoryKey: 'skills.categories.databaseLogic', label: 'Stored Procedures' },
    { categoryKey: 'skills.categories.tools', label: 'Git' }
  ];
}
