import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  computed,
  inject,
  input,
  signal,
  viewChild,
  viewChildren
} from '@angular/core';

export interface OrbitGroup {
  id: string;
  label: string;
  /** planet and ring colour */
  color: string;
  items: string[];
}

interface Planet {
  key: string;
  label: string;
  group: string;
  color: string;
  ring: number;
  /** starting angle on the ring, radians */
  phase: number;
}

/**
 * The skill stack as a small solar system: a glowing core, one tilted orbit ring per group
 * (first group innermost), and every skill travelling its ring as a planet. Planets on the far
 * side of a ring pass behind the core, smaller and dimmer. On first view the planets spread out
 * from the core. Hovering a planet or a legend entry slows the system to a stop and highlights
 * that group. Reduced motion and the "animations off" setting show the same layout, still.
 */
@Component({
  selector: 'app-skill-orbit',
  standalone: true,
  templateUrl: './skill-orbit.component.html',
  styleUrl: './skill-orbit.component.scss'
})
export class SkillOrbitComponent implements AfterViewInit, OnDestroy {
  readonly groups = input.required<OrbitGroup[]>();

  /** the highlighted group, from hovering a planet or the legend */
  protected readonly active = signal<string | null>(null);

  protected readonly planets = computed<Planet[]>(() =>
    this.groups().flatMap((g, ring) =>
      g.items.map((label, j) => ({
        key: `${g.id}:${label}`,
        label,
        group: g.id,
        color: g.color,
        ring,
        phase: (j / g.items.length) * Math.PI * 2 + ring * 0.9
      }))
    )
  );

  private readonly stageRef = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly ringEls = viewChildren<ElementRef<HTMLElement>>('ring');
  private readonly planetEls = viewChildren<ElementRef<HTMLElement>>('planet');
  private readonly zone = inject(NgZone);

  private width = 0;
  private height = 0;
  private radii: { rx: number; ry: number }[] = [];
  /** ring tilt, radians */
  private readonly tilt = (-9 * Math.PI) / 180;
  private still = false;
  private visible = false;
  private introStart = -1;
  private simTime = 0;
  private speed = 1;
  private last = 0;
  private raf = 0;
  private resizeObs?: ResizeObserver;
  private visObs?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.still =
      document.body.dataset['animations'] === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stage = this.stageRef().nativeElement;
    this.zone.runOutsideAngular(() => {
      this.resizeObs = new ResizeObserver(() => {
        this.measure();
        this.render(performance.now());
      });
      this.resizeObs.observe(stage);
      this.visObs = new IntersectionObserver(
        ([e]) => {
          this.visible = e.isIntersecting;
          if (this.visible && this.introStart < 0) this.introStart = performance.now();
          if (this.still) this.render(performance.now());
        },
        { threshold: 0.15 }
      );
      this.visObs.observe(stage);
      this.measure();
      this.render(performance.now());
      if (!this.still) {
        this.last = performance.now();
        const loop = (now: number) => {
          this.raf = requestAnimationFrame(loop);
          const dt = Math.min(0.05, (now - this.last) / 1000);
          this.last = now;
          if (!this.visible) return;
          // ease toward a stop while something is highlighted, and back up afterwards
          this.speed += ((this.active() ? 0 : 1) - this.speed) * Math.min(1, dt * 4);
          this.simTime += dt * this.speed;
          this.render(now);
        };
        this.raf = requestAnimationFrame(loop);
      }
    });
  }

  protected highlight(group: string | null): void {
    this.active.set(group);
    if (this.still) this.render(performance.now());
  }

  /** mouse hover highlights; touch has no "leave", so taps go through toggle() instead */
  protected hover(e: PointerEvent, group: string | null): void {
    if (e.pointerType === 'mouse') this.highlight(group);
  }

  /**
   * A touch or pen tap highlights a group and stops the system; tapping it again lets it move
   * on. Mouse clicks are ignored, since hovering already highlights.
   */
  protected tap(e: MouseEvent, group: string): void {
    const type = (e as PointerEvent).pointerType;
    if (type !== 'touch' && type !== 'pen') return;
    this.highlight(this.active() === group ? null : group);
  }

  /** ring sizes from the stage size; the outer ring nearly fills it, inner rings step in evenly */
  private measure(): void {
    const stage = this.stageRef().nativeElement;
    this.width = stage.clientWidth;
    this.height = stage.clientHeight;
    const n = Math.max(1, this.groups().length);
    const narrow = this.width < 640;
    const coreRadius = (stage.querySelector<HTMLElement>('.core')?.offsetWidth ?? 110) / 2;
    let minRx: number, maxRx: number, minRy: number, maxRy: number;
    if (narrow) {
      // phones: tall orbits filling the tall stage, kept narrow enough that the longest
      // label on the outer ring still fits on screen
      maxRx = this.width * 0.34;
      minRx = Math.min(maxRx * 0.6, coreRadius + 30);
      maxRy = this.height * 0.44;
      minRy = Math.min(maxRy * 0.5, coreRadius + 46);
    } else {
      // wide screens: flat, wide orbits; the innermost clears the core with room for a label
      const flatten = 0.58;
      maxRx = Math.min(this.width * 0.45, (this.height * 0.43) / flatten);
      minRx = Math.min(maxRx * 0.6, coreRadius + 64);
      maxRy = maxRx * flatten;
      minRy = minRx * flatten;
    }
    const step = (lo: number, hi: number, i: number) => (n === 1 ? hi : lo + ((hi - lo) * i) / (n - 1));
    this.radii = Array.from({ length: n }, (_, i) => ({ rx: step(minRx, maxRx, i), ry: step(minRy, maxRy, i) }));
    const deg = (this.tilt * 180) / Math.PI;
    this.ringEls().forEach((ref, i) => {
      const r = this.radii[i];
      if (!r) return;
      const el = ref.nativeElement;
      el.style.width = `${r.rx * 2}px`;
      el.style.height = `${r.ry * 2}px`;
      el.style.transform = `translate(-50%, -50%) rotate(${deg}deg)`;
    });
  }

  private render(now: number): void {
    if (!this.radii.length) return;
    const planets = this.planets();
    const els = this.planetEls();
    const cos = Math.cos(this.tilt);
    const sin = Math.sin(this.tilt);
    const introAge = this.introStart < 0 ? 0 : (now - this.introStart) / 1000;
    for (let i = 0; i < planets.length; i++) {
      const p = planets[i];
      const el = els[i]?.nativeElement;
      const r = this.radii[p.ring];
      if (!el || !r) continue;
      // inner rings travel faster, like real orbits; one lap takes 46 s on the innermost ring
      const period = 46 * Math.pow(r.rx / this.radii[0].rx, 1.2);
      const angle = p.phase + (this.simTime / period) * Math.PI * 2;
      // spread out from the core on first view, inner rings first
      const spread = this.still ? 1 : easeOut(clamp01((introAge - p.ring * 0.15) / 1.3));
      const ex = Math.cos(angle) * r.rx * spread;
      const ey = Math.sin(angle) * r.ry * spread;
      const x = ex * cos - ey * sin;
      const y = ex * sin + ey * cos;
      // sin(angle) > 0 is the near half of the ring (below the core): larger, brighter, in front
      const depth = Math.sin(angle);
      const scale = (0.78 + 0.22 * (depth + 1) * 0.5) * (0.4 + 0.6 * spread);
      el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      el.style.zIndex = depth > 0 ? '30' : '10';
      el.style.setProperty('--depth', (0.6 + 0.4 * (depth + 1) * 0.5).toFixed(3));
      el.style.setProperty('--spread', spread.toFixed(3));
    }
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.resizeObs?.disconnect();
    this.visObs?.disconnect();
  }
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function easeOut(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
