import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject, output, viewChild } from '@angular/core';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer
} from 'three';

/**
 * Full-screen particle scene for the home hero.
 * Thousands of glowing particles morph through four shapes as the visitor scrolls
 * through the parent <section>: galaxy → name → </> → globe.
 * The pointer pushes particles away and tilts the scene.
 * Emits the current shape index (0–3) so the page can swap its captions.
 */
@Component({
  selector: 'app-particle-hero',
  standalone: true,
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: [
    `
      :host {
        position: absolute;
        inset: 0;
        display: block;
      }
      canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `
  ]
})
export class ParticleHeroComponent implements AfterViewInit, OnDestroy {
  /** shape index the morph is closest to: 0 galaxy, 1 name, 2 code, 3 globe */
  readonly phase = output<number>();

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);

  private renderer?: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(45, 1, 0.1, 100);
  private points?: Points<BufferGeometry, ShaderMaterial>;
  private raf = 0;
  private resizeObs?: ResizeObserver;
  private visObs?: IntersectionObserver;
  private visible = true;
  private reduce = false;
  private count = 0;
  private lastPhase = -1;
  private readonly pointer = new Vector2(9, 9);
  private readonly pointerSmooth = new Vector2(0, 0);
  private morph = 0;
  private morphTarget = 0;
  private readonly start = performance.now();

  ngAfterViewInit(): void {
    this.reduce =
      document.body.dataset['animations'] === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // wait for the display font so the name is sampled in the right typeface
    const fontReady = document.fonts?.load ? document.fonts.load('800 200px Sora') : Promise.resolve();
    fontReady.catch(() => undefined).then(() => this.zone.runOutsideAngular(() => this.init()));
  }

  private init(): void {
    const canvas = this.canvasRef().nativeElement;
    try {
      this.renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return; // no WebGL: the page's dark gradient and captions still show
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.camera.position.set(0, 0, 9);

    const mobile = window.innerWidth < 700;
    this.count = mobile ? 7000 : 16000;
    this.build(mobile);
    this.resize();

    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(this.host.nativeElement);
    this.visObs = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting));
    this.visObs.observe(this.host.nativeElement);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    window.addEventListener('pointerleave', this.onLeave);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
    this.morph = this.morphTarget;

    if (this.reduce) {
      this.morph = this.morphTarget = 1;
      this.render(0);
      this.emitPhase();
      return;
    }
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (this.visible) {
        this.render((performance.now() - this.start) / 1000);
      }
    };
    loop();
  }

  /** builds the four target shapes, each as one position attribute */
  private build(mobile: boolean): void {
    const n = this.count;
    const view = this.viewSize();
    const textWidth = Math.min(view.w * (mobile ? 0.9 : 0.78), 11);

    const galaxy = this.galaxy(n);
    const name = mobile
      ? this.fromText(['MANI', 'KANTA'], n, textWidth * 0.75)
      : this.fromText(['MANIKANTA'], n, textWidth);
    const code = this.fromText(['</>'], n, Math.min(textWidth * 0.55, 6));
    const globeX = mobile ? 0 : view.w * 0.2;
    const globe = this.globe(n, mobile ? 1.9 : 2.5, globeX);

    const rand = new Float32Array(n);
    for (let i = 0; i < n; i++) rand[i] = Math.random();

    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(galaxy, 3));
    geo.setAttribute('aP1', new BufferAttribute(name, 3));
    geo.setAttribute('aP2', new BufferAttribute(code, 3));
    geo.setAttribute('aP3', new BufferAttribute(globe, 3));
    geo.setAttribute('aRand', new BufferAttribute(rand, 1));

    const mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uGlobeX: { value: globeX },
        uPointer: { value: new Vector3(99, 99, 0) },
        uSize: { value: (mobile ? 70 : 85) * this.renderer!.getPixelRatio() },
        uC1: { value: new Color('#3d7bff') },
        uC2: { value: new Color('#9b5cff') },
        uC3: { value: new Color('#ff4fc8') }
      },
      vertexShader: /* glsl */ `
        attribute vec3 aP1;
        attribute vec3 aP2;
        attribute vec3 aP3;
        attribute float aRand;
        uniform float uTime;
        uniform float uMorph;
        uniform float uGlobeX;
        uniform vec3 uPointer;
        uniform float uSize;
        uniform vec3 uC1;
        uniform vec3 uC2;
        uniform vec3 uC3;
        varying vec3 vColor;
        varying float vAlpha;

        vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c*p.x + s*p.z, p.y, -s*p.x + c*p.z); }

        vec3 shape(float i) {
          if (i < 0.5) return rotY(position, uTime * 0.12);
          if (i < 1.5) return aP1;
          if (i < 2.5) return aP2;
          vec3 g = vec3(uGlobeX, 0.0, 0.0);
          return rotY(aP3 - g, uTime * 0.25) + g;
        }

        void main() {
          float seg = clamp(floor(uMorph), 0.0, 2.0);
          float f = clamp(uMorph - seg, 0.0, 1.0);
          // each particle leaves at a slightly different moment, so shapes dissolve rather than snap
          float t = smoothstep(0.0, 1.0, clamp((f - aRand * 0.35) / 0.65, 0.0, 1.0));
          vec3 a = shape(seg);
          vec3 b = shape(seg + 1.0);
          vec3 p = mix(a, b, t);

          // mid-flight particles swirl outwards a little
          float fly = sin(t * 3.14159);
          p += normalize(p + vec3(0.001)) * fly * (0.6 + aRand * 1.2);

          // gentle life
          p += 0.03 * vec3(sin(uTime * 1.3 + aRand * 40.0), cos(uTime * 1.1 + aRand * 30.0), sin(uTime * 0.9 + aRand * 20.0));

          // pointer pushes particles away
          vec2 d = p.xy - uPointer.xy;
          float dist = length(d);
          p.xy += normalize(d + 0.0001) * smoothstep(1.6, 0.0, dist) * 0.9;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          float twinkle = 0.75 + 0.25 * sin(uTime * 2.0 + aRand * 60.0);
          gl_PointSize = uSize * (0.35 + aRand * 0.65) / -mv.z;

          float g = clamp(p.x / 9.0 + 0.5, 0.0, 1.0);
          vec3 col = g < 0.5 ? mix(uC1, uC2, g * 2.0) : mix(uC2, uC3, (g - 0.5) * 2.0);
          col = mix(col, vec3(1.0), step(0.93, aRand) * 0.7);
          vColor = col;
          vAlpha = twinkle;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          a = pow(a, 2.2) * vAlpha;
          gl_FragColor = vec4(vColor * a * 1.5, a);
        }
      `
    });

    this.points = new Points(geo, mat);
    this.scene.add(this.points);
  }

  /** spiral galaxy with three arms */
  private galaxy(n: number): Float32Array {
    const out = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = Math.pow(Math.random(), 0.7) * 5.2;
      const arm = ((i % 3) / 3) * Math.PI * 2;
      const spin = r * 0.9;
      const spread = 0.35 + r * 0.08;
      out[i * 3] = Math.cos(arm + spin) * r + (Math.random() - 0.5) * spread;
      out[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.9;
      out[i * 3 + 2] = Math.sin(arm + spin) * r + (Math.random() - 0.5) * spread;
    }
    // tilt so the spiral reads from the front camera
    for (let i = 0; i < n; i++) {
      const y = out[i * 3 + 1];
      const z = out[i * 3 + 2];
      out[i * 3 + 1] = y * Math.cos(1.1) - z * Math.sin(1.1);
      out[i * 3 + 2] = y * Math.sin(1.1) + z * Math.cos(1.1);
    }
    return out;
  }

  /** points on a sphere shell, with a few looser ones for a halo */
  private globe(n: number, radius: number, offsetX: number): Float32Array {
    const out = new Float32Array(n * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rr = Math.sqrt(1 - y * y);
      const th = golden * i;
      const r = radius * (Math.random() < 0.88 ? 1 : 1 + Math.random() * 0.5);
      out[i * 3] = Math.cos(th) * rr * r + offsetX;
      out[i * 3 + 1] = y * r;
      out[i * 3 + 2] = Math.sin(th) * rr * r;
    }
    return out;
  }

  /** samples filled pixels of text drawn on a 2D canvas */
  private fromText(lines: string[], n: number, width: number): Float32Array {
    const W = 1400;
    const lineH = 300;
    const H = lineH * lines.length + 60;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let size = 280;
    ctx.font = `800 ${size}px Sora, 'Arial Black', sans-serif`;
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    size = Math.min(size, (size * (W - 40)) / widest);
    ctx.font = `800 ${size}px Sora, 'Arial Black', sans-serif`;
    lines.forEach((l, i) => ctx.fillText(l, W / 2, 30 + lineH * (i + 0.5)));

    const data = ctx.getImageData(0, 0, W, H).data;
    const filled: number[] = [];
    let minX = W, maxX = 0;
    for (let y = 0; y < H; y += 3) {
      for (let x = 0; x < W; x += 3) {
        if (data[(y * W + x) * 4 + 3] > 128) {
          filled.push(x, y);
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
        }
      }
    }
    const scale = width / Math.max(1, maxX - minX);
    const cx = (minX + maxX) / 2;
    const out = new Float32Array(n * 3);
    const m = filled.length / 2;
    for (let i = 0; i < n; i++) {
      const k = Math.floor(Math.random() * m) * 2;
      out[i * 3] = (filled[k] - cx + Math.random() * 3) * scale;
      out[i * 3 + 1] = -(filled[k + 1] - H / 2 + Math.random() * 3) * scale;
      out[i * 3 + 2] = (Math.random() - 0.5) * 0.35;
    }
    return out;
  }

  private viewSize(): { w: number; h: number } {
    const el = this.host.nativeElement as HTMLElement;
    const aspect = Math.max(0.3, el.clientWidth / Math.max(1, el.clientHeight));
    const h = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * 9;
    return { w: h * aspect, h };
  }

  private render(time: number): void {
    if (!this.renderer || !this.points) return;
    this.morph += (this.morphTarget - this.morph) * (this.reduce ? 1 : 0.08);
    this.pointerSmooth.lerp(this.pointer, 0.08);
    const u = this.points.material.uniforms;
    u['uTime'].value = time;
    u['uMorph'].value = this.morph;

    // pointer in world space at z = 0
    const v = this.viewSize();
    u['uPointer'].value.set((this.pointerSmooth.x * v.w) / 2, (this.pointerSmooth.y * v.h) / 2, 0);

    const px = Math.abs(this.pointer.x) > 2 ? 0 : this.pointerSmooth.x;
    const py = Math.abs(this.pointer.y) > 2 ? 0 : this.pointerSmooth.y;
    this.points.rotation.y += (px * 0.35 - this.points.rotation.y) * 0.05;
    this.points.rotation.x += (-py * 0.2 - this.points.rotation.x) * 0.05;

    this.renderer.render(this.scene, this.camera);
    this.emitPhase();
  }

  private emitPhase(): void {
    const p = Math.round(this.morph);
    if (p !== this.lastPhase) {
      this.lastPhase = p;
      this.zone.run(() => this.phase.emit(p));
    }
  }

  private readonly onScroll = () => {
    const section = (this.host.nativeElement as HTMLElement).closest('section');
    if (!section) return;
    const travel = section.offsetHeight - window.innerHeight;
    const prog = travel > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel)) : 0;
    // hold on each shape: 4 shapes over the scroll, with flat stretches between morphs
    const x = prog * 3;
    const seg = Math.min(2, Math.floor(x));
    const f = x - seg;
    this.morphTarget = this.reduce ? 1 : seg + this.ease(Math.min(1, Math.max(0, (f - 0.2) / 0.6)));
    if (this.reduce) this.render(0);
  };

  private ease(t: number): number {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  private readonly onPointer = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    this.pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  };

  private readonly onLeave = () => this.pointer.set(9, 9);

  private resize(): void {
    if (!this.renderer) return;
    const el = this.host.nativeElement as HTMLElement;
    const w = el.clientWidth;
    const h = el.clientHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
    if (this.reduce) this.render(0);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.resizeObs?.disconnect();
    this.visObs?.disconnect();
    window.removeEventListener('pointermove', this.onPointer);
    window.removeEventListener('pointerleave', this.onLeave);
    window.removeEventListener('scroll', this.onScroll);
    this.points?.geometry.dispose();
    this.points?.material.dispose();
    this.renderer?.dispose();
  }
}
