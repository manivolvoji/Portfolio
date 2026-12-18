import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SplitTextDirective } from '../directives/split-text.directive';

@Component({
  selector: 'app-education-page',
  standalone: true,
  imports: [TranslatePipe, SplitTextDirective],
  templateUrl: './education-page.component.html'
})
export class EducationPageComponent {}
