import { AfterViewInit, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

/**
 * Adds the `in` class to its host the first time it scrolls into view.
 * Pair it with the global `.reveal` / `.mask` classes for entrance motion.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  /** Fraction of the element that must be visible before it reveals. */
  readonly revealThreshold = input(0.15);

  ngAfterViewInit(): void {
    const element = this.host.nativeElement as HTMLElement;

    if (typeof IntersectionObserver === 'undefined') {
      element.classList.add('in');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.classList.add('in');
            this.observer?.disconnect();
          }
        }
      },
      { threshold: this.revealThreshold(), rootMargin: '0px 0px -40px 0px' }
    );
    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
