import { Directive, ElementRef, NgZone, OnDestroy, effect, inject, input } from '@angular/core';

/**
 * Renders `appSplitText` into its host one letter (or word) per span, so CSS can
 * animate them in one after another (see `.split` in styles.scss).
 * Letters lift toward the pointer like a wave when hovered.
 * The full text stays available to screen readers through aria-label.
 * When the text changes (new route, new language) the animation plays again.
 */
@Directive({
  selector: '[appSplitText]',
  standalone: true,
  host: { class: 'split' }
})
export class SplitTextDirective implements OnDestroy {
  readonly appSplitText = input<string | null | undefined>('');
  /** 'char' animates each letter, 'word' each word (better for longer lines) */
  readonly splitBy = input<'char' | 'word'>('char');
  /** delay before the first piece starts, in ms */
  readonly splitDelay = input(120);
  /** wait until the host scrolls into view before playing (for titles below the fold) */
  readonly splitOnView = input(false, { transform: (v: boolean | string) => v !== false && v !== 'false' });

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private pieces: HTMLElement[] = [];
  private frame = 0;
  private seen = false;
  private observer?: IntersectionObserver;

  constructor() {
    effect(() => this.render(this.appSplitText() ?? '', this.splitBy(), this.splitDelay()));
    const el = this.host.nativeElement as HTMLElement;
    this.zone.runOutsideAngular(() => {
      el.addEventListener('pointermove', this.onMove);
      el.addEventListener('pointerleave', this.onLeave);
    });
  }

  private render(text: string, by: 'char' | 'word', delay: number): void {
    const el = this.host.nativeElement as HTMLElement;
    el.setAttribute('aria-label', text);
    el.style.setProperty('--split-delay', `${delay}ms`);
    el.textContent = '';
    this.pieces = [];
    let i = 0;
    const words = text.split(/\s+/).filter(Boolean);
    words.forEach((word, w) => {
      const wordEl = document.createElement('span');
      wordEl.className = 'w';
      wordEl.setAttribute('aria-hidden', 'true');
      const parts = by === 'char' ? Array.from(word) : [word];
      for (const part of parts) {
        const c = document.createElement('span');
        c.className = 'c';
        c.textContent = part;
        c.style.setProperty('--i', String(i++));
        wordEl.appendChild(c);
        this.pieces.push(c);
      }
      el.appendChild(wordEl);
      if (w < words.length - 1) el.appendChild(document.createTextNode(' '));
    });
    el.style.setProperty('--n', String(i));
    // restart the entrance when the text changes on a page that stays mounted
    el.classList.remove('play');
    void el.offsetWidth;
    if (this.splitOnView() && !this.seen && typeof IntersectionObserver !== 'undefined') {
      el.classList.add('wait');
      this.watch(el);
    } else {
      el.classList.add('play');
    }
  }

  /** plays the entrance the first time the host is on screen */
  private watch(el: HTMLElement): void {
    if (this.observer) return;
    this.observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        this.seen = true;
        this.observer?.disconnect();
        el.classList.remove('wait');
        el.classList.add('play');
      },
      { threshold: 0.4, rootMargin: '0px 0px -40px 0px' }
    );
    this.observer.observe(el);
  }

  /** letters near the pointer rise and glow, falling off with distance */
  private readonly onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch' || this.splitBy() !== 'char') return;
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => {
      for (const c of this.pieces) {
        const r = c.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const near = Math.max(0, 1 - Math.hypot(dx, dy * 1.6) / 140);
        c.style.setProperty('--lift', near.toFixed(3));
      }
    });
  };

  private readonly onLeave = () => {
    cancelAnimationFrame(this.frame);
    for (const c of this.pieces) c.style.setProperty('--lift', '0');
  };

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    this.observer?.disconnect();
    const el = this.host.nativeElement as HTMLElement;
    el.removeEventListener('pointermove', this.onMove);
    el.removeEventListener('pointerleave', this.onLeave);
  }
}
