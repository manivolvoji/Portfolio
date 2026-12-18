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
    { categoryKey: 'skills.categories.backend', label: 'ASP.NET' },
    { categoryKey: 'skills.categories.framework', label: '.NET Core' },
    { categoryKey: 'skills.categories.language', label: 'C#' },
    { categoryKey: 'skills.categories.frontend', label: 'Angular' },
    { categoryKey: 'skills.categories.database', label: 'SQL Server' },
    { categoryKey: 'skills.categories.markup', label: 'HTML' },
    { categoryKey: 'skills.categories.styling', label: 'CSS' },
    { categoryKey: 'skills.categories.scripting', label: 'JavaScript' },
    { categoryKey: 'skills.categories.ui', label: 'Bootstrap' },
    { categoryKey: 'skills.categories.pattern', label: 'MVC' },
    { categoryKey: 'skills.categories.databaseLogic', label: 'Stored Procedures' },
    { categoryKey: 'skills.categories.reports', label: 'EPPlus' }
  ];
}
