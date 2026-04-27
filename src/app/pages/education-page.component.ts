import { Component } from '@angular/core';
import { CursorBorderDirective } from '../directives/cursor-border.directive';

@Component({
  selector: 'app-education-page',
  standalone: true,
  imports: [CursorBorderDirective],
  templateUrl: './education-page.component.html'
})
export class EducationPageComponent {}
