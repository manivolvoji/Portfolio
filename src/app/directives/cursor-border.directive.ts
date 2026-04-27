import { Directive, ElementRef, HostListener, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[appCursorBorder]',
  standalone: true
})
export class CursorBorderDirective {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  constructor() {
    this.renderer.setStyle(this.elementRef.nativeElement, '--cursor-x', '50%');
    this.renderer.setStyle(this.elementRef.nativeElement, '--cursor-y', '50%');
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const element = this.elementRef.nativeElement;
    const rect = element.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    this.renderer.setStyle(element, '--cursor-x', `${x}%`);
    this.renderer.setStyle(element, '--cursor-y', `${y}%`);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    const element = this.elementRef.nativeElement;
    this.renderer.setStyle(element, '--cursor-x', '50%');
    this.renderer.setStyle(element, '--cursor-y', '50%');
  }
}
