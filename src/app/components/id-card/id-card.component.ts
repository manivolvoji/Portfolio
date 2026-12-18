import { Component } from '@angular/core';
import { ParticlePortraitComponent } from '../particle-portrait/particle-portrait.component';

/** Portrait drawn in particles that assemble as it scrolls into view. */
@Component({
  selector: 'app-id-card',
  standalone: true,
  imports: [ParticlePortraitComponent],
  templateUrl: './id-card.component.html',
  styleUrl: './id-card.component.scss'
})
export class IdCardComponent {}
