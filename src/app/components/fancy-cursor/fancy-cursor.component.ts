import { ChangeDetectionStrategy, Component, ViewEncapsulation, ElementRef, NgZone, OnDestroy, afterNextRender, inject, viewChild } from '@angular/core';

/** what the ring says when it hovers a link, by selector (first match wins) */
const LABELS: [string, string][] = [
  ['a.row, .rows a', 'View'],
  ['a[href^="mailto:"]', 'Mail'],
  ['a[href^="tel:"]', 'Call'],
  ['a[target="_blank"]', 'Open']
];
const INTERACTIVE = 'a, button, [role="button"], label, select, summary, .pill, [appTilt]';
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';
const SPARKS = 14;

/**
 * Custom animated cursor for mouse users:
 * - a dot that sits exactly on the pointer,
 * - a ring that follows it with a soft delay and stretches in the direction of travel,
 * - a short violet spark trail,
 * - over links and buttons the ring grows (with a label on some links),
 * - pressing squeezes the ring and releasing sends out a ripple.
 * Touch screens, reduced motion and the "animations off" setting keep the normal cursor.
 */
@Component({
  selector: 'app-fancy-cursor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="fc" #root aria-hidden="true">
      <canvas class="fc-trail" #trail></canvas>
      <div class="fc-ring" #ring><span class="fc-label" #label></span></div>
      <div class="fc-dot" #dot></div>
    </div>
  `,
  styleUrl: './fancy-cursor.component.scss'
})
export class FancyCursorComponent implements OnDestroy {
  private readonly zone = inject(NgZone);
  private readonly rootRef = viewChild.required<ElementRef<HTMLElement>>('root');
  private readonly ringRef = viewChild.required<ElementRef<HTMLElement>>('ring');
  private readonly dotRef = viewChild.required<ElementRef<HTMLElement>>('dot');
  private readonly labelRef = viewChild.required<ElementRef<HTMLElement>>('label');
  private readonly trailRef = viewChild.required<ElementRef<HTMLCanvasElement>>('trail');

  private mouse = { x: -100, y: -100 };
  private ring = { x: -100, y: -100 };
  private sparks: { x: number; y: number; life: number; vx: number; vy: number }[] = [];
  private raf = 0;
  private active = false;
  private hovering = false;
  private dpr = 1;
  private ctx: CanvasRenderingContext2D | null = null;
  private readonly fine = matchMedia('(pointer: fine)');
  private readonly reduced = matchMedia('(prefers-reduced-motion: reduce)');
  private attrObserver?: MutationObserver;

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.init()));
  }

  private get allowed(): boolean {
    return this.fine.matches && !this.reduced.matches && document.body.dataset['animations'] !== 'off';
  }

  private init(): void {
    this.ctx = this.trailRef().nativeElement.getContext('2d');
    this.resize();
    window.addEventListener('resize', this.resize);
    document.addEventListener('pointermove', this.onMove, { passive: true });
    document.addEventListener('pointerdown', this.onDown);
    document.addEventListener('pointerup', this.onUp);
    document.documentElement.addEventListener('pointerleave', this.onLeave);
    document.addEventListener('pointerover', this.onOver);
    this.fine.addEventListener('change', this.sync);
    this.reduced.addEventListener('change', this.sync);
    // the settings drawer can switch animations off at any time
    this.attrObserver = new MutationObserver(this.sync);
    this.attrObserver.observe(document.body, { attributes: true, attributeFilter: ['data-animations'] });
    this.sync();
  }

  /** turns the custom cursor on or off to match the device and settings */
  private readonly sync = () => {
    const on = this.allowed;
    if (on === this.active) return;
    this.active = on;
    document.documentElement.classList.toggle('fancy-cursor', on);
    this.rootRef().nativeElement.classList.toggle('on', on);
    if (on) this.loop();
    else {
      cancelAnimationFrame(this.raf);
      this.sparks = [];
      this.clearTrail();
    }
  };

  private readonly resize = () => {
    const c = this.trailRef().nativeElement;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = innerWidth * this.dpr;
    c.height = innerHeight * this.dpr;
  };

  private readonly onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const first = this.mouse.x < -50;
    const dx = e.clientX - this.mouse.x;
    const dy = e.clientY - this.mouse.y;
    this.mouse = { x: e.clientX, y: e.clientY };
    if (first) this.ring = { ...this.mouse };
    this.rootRef().nativeElement.classList.add('seen');
    // drop sparks along fast movement only, so a resting cursor stays calm
    const speed = Math.hypot(dx, dy);
    if (this.active && !first && speed > 2 && !this.hovering) {
      this.sparks.push({
        x: e.clientX,
        y: e.clientY,
        life: 1,
        vx: (Math.random() - 0.5) * 0.6 - dx * 0.02,
        vy: (Math.random() - 0.5) * 0.6 - dy * 0.02
      });
      if (this.sparks.length > SPARKS) this.sparks.shift();
    }
  };

  private readonly onLeave = () => this.rootRef().nativeElement.classList.remove('seen');

  private readonly onDown = (e: PointerEvent) => {
    const root = this.rootRef().nativeElement;
    if (e.pointerType === 'mouse') {
      if (this.mouse.x < -50) this.ring = { x: e.clientX, y: e.clientY };
      this.mouse = { x: e.clientX, y: e.clientY };
      root.classList.add('seen');
    }
    root.classList.add('down');
  };

  private readonly onUp = (e: PointerEvent) => {
    const root = this.rootRef().nativeElement;
    root.classList.remove('down');
    if (!this.active || e.pointerType !== 'mouse') return;
    const ripple = document.createElement('span');
    ripple.className = 'fc-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    root.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  };

  private readonly onOver = (e: PointerEvent) => {
    const target = e.target as Element | null;
    if (!target?.closest) return;
    const root = this.rootRef().nativeElement;
    const text = !!target.closest(TEXT_FIELD);
    const link = !text && target.closest(INTERACTIVE);
    this.hovering = !!link;
    root.classList.toggle('text', text);
    root.classList.toggle('hover', !!link);
    let label = '';
    if (link) {
      for (const [selector, word] of LABELS) {
        if (link.matches(selector)) {
          label = word;
          break;
        }
      }
    }
    this.labelRef().nativeElement.textContent = label;
    root.classList.toggle('labelled', !!label);
  };

  private loop = () => {
    this.raf = requestAnimationFrame(this.loop);
    const ring = this.ringRef().nativeElement;
    const dot = this.dotRef().nativeElement;

    // ring eases toward the pointer and stretches along its direction of travel
    const dx = this.mouse.x - this.ring.x;
    const dy = this.mouse.y - this.ring.y;
    this.ring.x += dx * 0.18;
    this.ring.y += dy * 0.18;
    // no stretch while over a link, so the label reads cleanly
    const speed = this.hovering ? 0 : Math.min(Math.hypot(dx, dy) / 60, 0.45);
    const angle = Math.atan2(dy, dx);
    ring.style.transform = `translate3d(${this.ring.x}px, ${this.ring.y}px, 0) rotate(${angle}rad) scale(${1 + speed}, ${1 - speed * 0.6})`;
    ring.style.setProperty('--counter', `${-angle}rad`);
    dot.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0)`;

    this.drawTrail();
  };

  private drawTrail(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    this.clearTrail();
    if (!this.sparks.length) return;
    const inverted = document.body.classList.contains('inverted');
    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.globalCompositeOperation = inverted ? 'source-over' : 'lighter';
    for (const s of this.sparks) {
      s.life -= 0.045;
      s.x += s.vx;
      s.y += s.vy;
      if (s.life <= 0) continue;
      const r = 1 + s.life * 3.2;
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 3);
      // violet at the head of the trail, pink as it fades
      const hue = 265 + (1 - s.life) * 50;
      g.addColorStop(0, `hsla(${hue}, 95%, ${inverted ? 55 : 75}%, ${s.life * 0.9})`);
      g.addColorStop(1, `hsla(${hue}, 95%, 60%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(s.x, s.y, r * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    this.sparks = this.sparks.filter((s) => s.life > 0);
  }

  private clearTrail(): void {
    const c = this.trailRef().nativeElement;
    this.ctx?.clearRect(0, 0, c.width, c.height);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.attrObserver?.disconnect();
    window.removeEventListener('resize', this.resize);
    document.removeEventListener('pointermove', this.onMove);
    document.removeEventListener('pointerdown', this.onDown);
    document.removeEventListener('pointerup', this.onUp);
    document.documentElement.removeEventListener('pointerleave', this.onLeave);
    document.removeEventListener('pointerover', this.onOver);
    this.fine.removeEventListener('change', this.sync);
    this.reduced.removeEventListener('change', this.sync);
    document.documentElement.classList.remove('fancy-cursor');
  }
}
