import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CursorBorderDirective } from '../directives/cursor-border.directive';

@Component({
  selector: 'app-education-page',
  standalone: true,
  imports: [CursorBorderDirective, TranslatePipe],
  templateUrl: './education-page.component.html'
})
export class EducationPageComponent {}
