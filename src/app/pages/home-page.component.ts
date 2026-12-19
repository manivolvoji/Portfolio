import { AfterViewInit, Component, ElementRef, OnDestroy, signal, viewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ParticleHeroComponent } from '../components/particle-hero/particle-hero.component';
import { IdCardComponent } from '../components/id-card/id-card.component';
import { RevealDirective } from '../directives/reveal.directive';
import { SplitTextDirective } from '../directives/split-text.directive';
import { OrbitGroup, SkillOrbitComponent } from '../components/skill-orbit/skill-orbit.component';
import { ACHIEVEMENTS, CONTACT, EXPERIENCE, FOCUS, STACK, STACK_GROUPS, StackGroup } from '../portfolio.content';
import { PROJECTS } from '../projects.data';

/** orbit colours per stack group, from the site's blue → violet → pink gradient plus a teal */
const ORBIT_COLORS: Record<StackGroup, string> = {
  frontend: '#ff5fcf',
  data: '#a66bff',
  practice: '#3fd3b6',
  backend: '#5b8cff'
};
/** innermost ring first: short labels inside, the longest (backend) on the roomy outer ring */
const ORBIT_ORDER: StackGroup[] = ['frontend', 'data', 'practice', 'backend'];

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    RouterLink,
    TranslatePipe,
    FormsModule,
    RevealDirective,
    SplitTextDirective,
    IdCardComponent,
    ParticleHeroComponent,
    SkillOrbitComponent
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements AfterViewInit, OnDestroy {
  protected readonly contact = CONTACT;
  protected readonly orbitGroups: OrbitGroup[] = ORBIT_ORDER.map((id) => ({
    id,
    label: STACK_GROUPS.find((g) => g.id === id)?.label ?? id,
    color: ORBIT_COLORS[id],
    items: STACK.filter((s) => s.group === id).map((s) => s.label)
  }));
  protected readonly focus = FOCUS;
  protected readonly projects = PROJECTS;
  protected readonly experience = EXPERIENCE;
  protected readonly achievements = ACHIEVEMENTS;

  protected readonly stats = [
    { value: 3.5, decimals: 1, suffix: '', label: 'Years at Revalsys Technologies' },
    { value: PROJECTS.length, decimals: 0, suffix: '', label: 'Featured projects' },
    { value: STACK.length, decimals: 0, suffix: '', label: 'Tools in the daily stack' }
  ];
  protected readonly statValues = signal(this.stats.map(() => '0'));
  protected readonly clock = signal('--:--');
  /** which particle shape the hero shows: 0 galaxy, 1 name, 2 code, 3 globe */
  protected readonly phase = signal(0);

  protected readonly reasons = ['Full-time role', 'Freelance project', 'Just saying hi'];
  protected form = { name: '', email: '', reason: 'Full-time role', message: '', company: '' };
  protected readonly formError = signal('');
  protected readonly formStatus = signal<'idle' | 'sending' | 'sent'>('idle');

  private readonly statsEl = viewChildren<ElementRef<HTMLElement>>('statsRow');
  private clockTimer = 0;
  private statsObserver?: IntersectionObserver;
  constructor() {
    this.tickClock();
    this.clockTimer = window.setInterval(() => this.tickClock(), 15000);
  }

  ngAfterViewInit(): void {
    const row = this.statsEl()[0]?.nativeElement;
    if (!row) {
      return;
    }
    this.statsObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.countUp();
          this.statsObserver?.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    this.statsObserver.observe(row);
  }

  protected pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  protected async send(): Promise<void> {
    if (this.formStatus() === 'sending') return;
    const { name, email, reason, message, company } = this.form;
    if (!name.trim() || !email.trim() || !message.trim()) {
      this.formError.set('Please add your name, email and a short message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      this.formError.set('Please check your email address.');
      return;
    }
    this.formError.set('');
    this.formStatus.set('sending');
    try {
      // Vercel function in /api/contact forwards the message to Telegram
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), reason, message: message.trim(), company })
      });
      if (!res.ok) throw new Error(`Contact API responded ${res.status}`);
      this.formStatus.set('sent');
      this.form = { name: '', email: '', reason: this.reasons[0], message: '', company: '' };
    } catch {
      this.formStatus.set('idle');
      this.formError.set(`Couldn't send right now. Please email me at ${CONTACT.email}.`);
    }
  }

  private tickClock(): void {
    const time = new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata'
    }).format(new Date());
    this.clock.set(time);
  }

  private countUp(): void {
    const reduce = document.body.dataset['animations'] === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const format = (v: number, d: number) => v.toFixed(d);
    if (reduce) {
      this.statValues.set(this.stats.map((s) => format(s.value, s.decimals)));
      return;
    }
    const start = performance.now();
    const duration = 1800;
    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      this.statValues.set(this.stats.map((s) => format(s.value * eased, s.decimals)));
      if (t < 1) {
        requestAnimationFrame(frame);
      }
    };
    requestAnimationFrame(frame);
  }

  ngOnDestroy(): void {
    clearInterval(this.clockTimer);
    this.statsObserver?.disconnect();
  }
}
