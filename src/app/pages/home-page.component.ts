import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursorBorderDirective } from '../directives/cursor-border.directive';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, CursorBorderDirective],
  templateUrl: './home-page.component.html'
})
export class HomePageComponent {}
