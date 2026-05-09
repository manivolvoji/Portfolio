import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { CursorBorderDirective } from '../directives/cursor-border.directive';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, CursorBorderDirective, TranslatePipe],
  templateUrl: './home-page.component.html'
})
export class HomePageComponent {}
