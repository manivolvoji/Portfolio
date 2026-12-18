import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, effect, inject, input, viewChild } from '@angular/core';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer
} from 'three';

export type SymbolShape = 'database' | 'chart' | 'helix' | 'ring';

/**
 * A glowing 3D symbol made of particles, for page headers.
 * On load the particles fly in from a scattered cloud and form the shape;
 * changing `shape` morphs straight into the new one; scrolling down dissolves it;
 * the pointer pushes particles away.
 */
@Component({
  selector: 'app-particle-symbol',
  standalone: true,
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: [
    `
      :host {
        display: block;
        pointer-events: none;
      }
      canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
    `
  ]
})
export class ParticleSymbolComponent implements AfterViewInit, OnDestroy {
  readonly shape = input<SymbolShape>('ring');

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);

  private renderer?: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(40, 1, 0.1, 100);
  private points?: Points<BufferGeometry, ShaderMaterial>;
  private raf = 0;
  private count = 0;
  private reduce = false;
  private visible = true;
  private visObs?: IntersectionObserver;
  private resizeObs?: ResizeObserver;
  private intro = 0;
  private builtShape?: SymbolShape;
  private readonly pointer = new Vector2(99, 99);
  private readonly pointerSmooth = new Vector2(99, 99);
  private readonly start = performance.now();

  constructor() {
    // a new project (same page, new route param) morphs into its own shape
    effect(() => {
      const s = this.shape();
      if (this.points && s !== this.builtShape) this.morphTo(s);
    });
  }

  ngAfterViewInit(): void {
    this.reduce =
      document.body.dataset['animations'] === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.zone.runOutsideAngular(() => this.init());
  }

  private init(): void {
    try {
      this.renderer = new WebGLRenderer({ canvas: this.canvasRef().nativeElement, alpha: true, antialias: false });
    } catch {
      return;
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.camera.position.set(0, 0.4, 10);
    this.camera.lookAt(0, 0, 0);
    this.count = window.innerWidth < 700 ? 5000 : 9000;

    const n = this.count;
    const scatter = new Float32Array(n * 3);
    const rand = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = Math.acos(2 * Math.random() - 1);
      const r = 6 + Math.random() * 8;
      scatter[i * 3] = Math.sin(b) * Math.cos(a) * r;
      scatter[i * 3 + 1] = Math.sin(b) * Math.sin(a) * r;
      scatter[i * 3 + 2] = Math.cos(b) * r;
      rand[i] = Math.random();
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(this.target(this.shape(), n), 3));
    geo.setAttribute('aStart', new BufferAttribute(scatter, 3));
    geo.setAttribute('aScatter', new BufferAttribute(scatter.slice(), 3));
    geo.setAttribute('aRand', new BufferAttribute(rand, 1));
    this.builtShape = this.shape();

    const mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uIntro: { value: 0 },
        uOut: { value: 0 },
        uPointer: { value: new Vector2(99, 99) },
        uSize: { value: 70 * this.renderer.getPixelRatio() }
      },
      vertexShader: /* glsl */ `
        attribute vec3 aStart;
        attribute vec3 aScatter;
        attribute float aRand;
        uniform float uTime;
        uniform float uIntro;
        uniform float uOut;
        uniform vec2 uPointer;
        uniform float uSize;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float t = clamp((uIntro * 1.4 - aRand * 0.4), 0.0, 1.0);
          t = 1.0 - pow(1.0 - t, 3.0);
          vec3 p = mix(aStart, position, t);
          p += normalize(p + 0.001) * sin(t * 3.14159) * (0.5 + aRand);
          // scrolling away dissolves the symbol back into the cloud
          float o = smoothstep(0.0, 1.0, clamp(uOut * 1.3 - aRand * 0.3, 0.0, 1.0));
          p = mix(p, aScatter, o);
          p += 0.025 * vec3(sin(uTime * 1.2 + aRand * 30.0), cos(uTime + aRand * 20.0), 0.0);

          vec4 world = modelMatrix * vec4(p, 1.0);
          vec2 d = world.xy - uPointer;
          float push = smoothstep(1.4, 0.0, length(d));
          world.xy += normalize(d + 0.0001) * push * 0.8;

          vec4 mv = viewMatrix * world;
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (0.3 + aRand * 0.7) / -mv.z;
          float g = clamp(world.y / 6.0 + 0.5, 0.0, 1.0);
          vColor = g < 0.5 ? mix(vec3(1.0, 0.31, 0.78), vec3(0.61, 0.36, 1.0), g * 2.0)
                           : mix(vec3(0.61, 0.36, 1.0), vec3(0.24, 0.55, 1.0), (g - 0.5) * 2.0);
          vColor = mix(vColor, vec3(1.0), step(0.94, aRand) * 0.6 + push * 0.3);
          vAlpha = (0.7 + 0.3 * sin(uTime * 2.0 + aRand * 50.0)) * (1.0 - o * 0.7);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = pow(smoothstep(0.5, 0.0, d), 2.0) * vAlpha;
          gl_FragColor = vec4(vColor * a * 1.4, a);
        }
      `
    });
    this.points = new Points(geo, mat);
    this.points.rotation.x = 0.35;
    this.scene.add(this.points);

    this.resize();
    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(this.host.nativeElement);
    this.visObs = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting));
    this.visObs.observe(this.host.nativeElement);
    window.addEventListener('pointermove', this.onPointer, { passive: true });

    if (this.reduce) {
      this.intro = 1;
      this.render(0);
      return;
    }
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (this.visible) this.render((performance.now() - this.start) / 1000);
    };
    loop();
  }

  /** current shape becomes the start, new shape the target, then fly again */
  private morphTo(shape: SymbolShape): void {
    if (!this.points) return;
    const geo = this.points.geometry;
    const current = (geo.getAttribute('position') as BufferAttribute).array as Float32Array;
    (geo.getAttribute('aStart') as BufferAttribute).copyArray(current).needsUpdate = true;
    (geo.getAttribute('position') as BufferAttribute).copyArray(this.target(shape, this.count)).needsUpdate = true;
    this.builtShape = shape;
    this.intro = 0;
    if (this.reduce) {
      this.intro = 1;
      this.render(0);
    }
  }

  private target(shape: SymbolShape, n: number): Float32Array {
    switch (shape) {
      case 'database':
        return this.database(n);
      case 'chart':
        return this.chart(n);
      case 'helix':
        return this.helix(n);
      default:
        return this.ring(n);
    }
  }

  /** three stacked disks with rims, like a database icon */
  private database(n: number): Float32Array {
    const out = new Float32Array(n * 3);
    const R = 2.2;
    for (let i = 0; i < n; i++) {
      const level = i % 3;
      const yc = (level - 1) * 1.55;
      const a = Math.random() * Math.PI * 2;
      const kind = Math.random();
      let r = R, y = yc;
      if (kind < 0.45) {
        y = yc + (Math.random() - 0.5) * 1.1; // side wall
      } else if (kind < 0.75) {
        r = R * Math.sqrt(Math.random()); // top face
        y = yc + 0.55;
      } else {
        y = yc + (Math.random() < 0.5 ? 0.55 : -0.55); // rims
      }
      out[i * 3] = Math.cos(a) * r;
      out[i * 3 + 1] = y;
      out[i * 3 + 2] = Math.sin(a) * r;
    }
    return out;
  }

  /** a 3D bar chart: five rising columns on a base grid */
  private chart(n: number): Float32Array {
    const out = new Float32Array(n * 3);
    const heights = [1.4, 2.4, 1.9, 3.3, 4.2];
    for (let i = 0; i < n; i++) {
      if (Math.random() < 0.15) {
        out[i * 3] = (Math.random() - 0.5) * 6.4;
        out[i * 3 + 1] = -2.2;
        out[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
        continue;
      }
      const b = i % 5;
      const h = heights[b];
      const x0 = (b - 2) * 1.3;
      // points on the surface of each column (box 0.8 × h × 0.8)
      const face = Math.floor(Math.random() * 5);
      let x = (Math.random() - 0.5) * 0.8, y = Math.random() * h, z = (Math.random() - 0.5) * 0.8;
      if (face === 0) x = 0.4;
      else if (face === 1) x = -0.4;
      else if (face === 2) z = 0.4;
      else if (face === 3) z = -0.4;
      else y = h;
      out[i * 3] = x0 + x;
      out[i * 3 + 1] = y - 2.2;
      out[i * 3 + 2] = z;
    }
    return out;
  }

  /** a double helix with rungs: growth, living systems */
  private helix(n: number): Float32Array {
    const out = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const t = Math.random();
      const y = (t - 0.5) * 6;
      const a = t * Math.PI * 4;
      const k = Math.random();
      let x, z;
      if (k < 0.8) {
        const strand = i % 2 ? Math.PI : 0;
        const j = 0.12;
        x = Math.cos(a + strand) * 1.8 + (Math.random() - 0.5) * j;
        z = Math.sin(a + strand) * 1.8 + (Math.random() - 0.5) * j;
      } else {
        const rung = Math.round(t * 24) / 24;
        const ra = rung * Math.PI * 4;
        const s = Math.random() * 2 - 1;
        x = Math.cos(ra) * 1.8 * s;
        z = Math.sin(ra) * 1.8 * s;
      }
      out[i * 3] = x;
      out[i * 3 + 1] = y;
      out[i * 3 + 2] = z;
    }
    return out;
  }

  /** a thick glowing ring with a loose halo */
  private ring(n: number): Float32Array {
    const out = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const b = Math.random() * Math.PI * 2;
      const tube = Math.random() < 0.85 ? 0.45 : 0.45 + Math.random() * 0.8;
      out[i * 3] = (2.6 + Math.cos(b) * tube) * Math.cos(a);
      out[i * 3 + 1] = Math.sin(b) * tube;
      out[i * 3 + 2] = (2.6 + Math.cos(b) * tube) * Math.sin(a);
    }
    return out;
  }

  private render(time: number): void {
    if (!this.renderer || !this.points) return;
    this.intro = Math.min(1, this.intro + (this.reduce ? 1 : 0.012));
    const u = this.points.material.uniforms;
    u['uTime'].value = time;
    u['uIntro'].value = this.intro;
    u['uOut'].value = this.reduce ? 0 : Math.min(1, window.scrollY / (window.innerHeight * 0.9));
    this.pointerSmooth.lerp(this.pointer, 0.1);
    u['uPointer'].value.copy(this.pointerSmooth);
    // the chart sways so its bars never line up edge-on; round shapes spin freely
    this.points.rotation.y = this.builtShape === 'chart' ? 0.55 + Math.sin(time * 0.4) * 0.45 : time * 0.25;
    this.renderer.render(this.scene, this.camera);
  }

  private readonly onPointer = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const r = (this.host.nativeElement as HTMLElement).getBoundingClientRect();
    if (!r.width) return;
    // pointer in world units on the z = 0 plane
    const h = 2 * Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z;
    const w = h * (r.width / r.height);
    const x = ((e.clientX - r.left) / r.width - 0.5) * w;
    const y = -((e.clientY - r.top) / r.height - 0.5) * h;
    if (this.pointerSmooth.x > 50) this.pointerSmooth.set(x, y);
    this.pointer.set(x, y);
  };

  private resize(): void {
    if (!this.renderer) return;
    const el = this.host.nativeElement as HTMLElement;
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.reduce) this.render(0);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.resizeObs?.disconnect();
    this.visObs?.disconnect();
    window.removeEventListener('pointermove', this.onPointer);
    this.points?.geometry.dispose();
    this.points?.material.dispose();
    this.renderer?.dispose();
  }
}
