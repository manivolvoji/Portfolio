import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

/**
 * Tilts its host in 3D toward the cursor and moves a glare highlight.
 * Host needs the global `.tilt` class; add a `.glare` child for the shine.
 */
@Directive({
  selector: '[appTilt]',
  standalone: true,
  host: { class: 'tilt' }
})
export class TiltDirective {
  private readonly host = inject(ElementRef<HTMLElement>);

  /** Maximum rotation in degrees. */
  readonly tiltMax = input(10);

  @HostListener('pointermove', ['$event'])
  onMove(event: PointerEvent): void {
    if (event.pointerType === 'touch' || document.body.dataset['animations'] === 'off') {
      return;
    }
    const el = this.host.nativeElement as HTMLElement;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const max = this.tiltMax();
    el.classList.add('tilting');
    el.style.setProperty('--ry', `${(px - 0.5) * max * 2}deg`);
    el.style.setProperty('--rx', `${(0.5 - py) * max * 2}deg`);
    el.style.setProperty('--gx', `${px * 100}%`);
    el.style.setProperty('--gy', `${py * 100}%`);
  }

  @HostListener('pointerleave')
  onLeave(): void {
    const el = this.host.nativeElement as HTMLElement;
    el.classList.remove('tilting');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }
}
