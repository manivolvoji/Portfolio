import { Component } from '@angular/core';
import { CursorBorderDirective } from '../directives/cursor-border.directive';

@Component({
  selector: 'app-skills-page',
  standalone: true,
  imports: [CursorBorderDirective],
  templateUrl: './skills-page.component.html'
})
export class SkillsPageComponent {}
