import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject, input, viewChild } from '@angular/core';
import {
  BufferAttribute,
  BufferGeometry,
  NormalBlending,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer
} from 'three';
import { buildPersonMask } from './person-mask';

/**
 * A photo drawn as thousands of coloured particles.
 * As the element scrolls into view the particles fly in from a scattered neon cloud
 * and settle into the picture in its real colours. The pointer pushes them aside like a ripple.
 * Once settled, the real <img> fades in on top so the photo stays sharp; around the cursor
 * a soft hole in its backdrop (never the person, see person-mask.ts) reveals the particle ripple. The <img> also serves screen readers and shows if WebGL is unavailable.
 */
@Component({
  selector: 'app-particle-portrait',
  standalone: true,
  template: `
    <img [src]="src()" [alt]="alt()" class="fallback" [class.hidden]="ready" draggable="false" />
    <canvas #canvas aria-hidden="true"></canvas>
  `,
  styles: [
    `
      :host {
        position: relative;
        display: block;
        width: 100%;
        height: 100%;
      }
      canvas,
      .fallback {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
      }
      .fallback {
        z-index: 1;
        object-fit: cover;
        object-position: 50% 20%;
        pointer-events: none;
        transition: opacity 0.6s;
      }
      .fallback.hidden {
        opacity: 0;
      }
      /* once the particles have settled, the full-resolution photo fades in on top.
         Its mask is the union of two layers: the person cut-out (--person, sized and placed
         like the photo's object-fit) and a soft hole around the cursor. So the particle ripple
         shows through only in the backdrop, behind the body. */
      :host(.sharp) .fallback.hidden {
        opacity: 1;
        -webkit-mask-image: var(--person, linear-gradient(transparent, transparent)),
          radial-gradient(
            circle at var(--mx, 50%) var(--my, 50%),
            transparent calc(var(--mr, 0px) * 0.55),
            #000 var(--mr, 0px)
          );
        mask-image: var(--person, linear-gradient(transparent, transparent)),
          radial-gradient(
            circle at var(--mx, 50%) var(--my, 50%),
            transparent calc(var(--mr, 0px) * 0.55),
            #000 var(--mr, 0px)
          );
        -webkit-mask-size: cover, 100% 100%;
        mask-size: cover, 100% 100%;
        -webkit-mask-position: 50% 20%, 0 0;
        mask-position: 50% 20%, 0 0;
        -webkit-mask-repeat: no-repeat;
        mask-repeat: no-repeat;
        mask-composite: add;
      }
    `
  ]
})
export class ParticlePortraitComponent implements AfterViewInit, OnDestroy {
  readonly src = input('assets/profile.webp');
  readonly alt = input('');

  protected ready = false;

  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);

  private renderer?: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(35, 1, 0.1, 100);
  private points?: Points<BufferGeometry, ShaderMaterial>;
  private raf = 0;
  private visible = false;
  private reduce = false;
  private progress = 0;
  private progressTarget = 0;
  private readonly pointer = new Vector2(99, 99);
  private readonly pointerSmooth = new Vector2(99, 99);
  private resizeObs?: ResizeObserver;
  private visObs?: IntersectionObserver;
  private planeW = 4;
  private planeH = 5;
  private readonly start = performance.now();
  /** 0..1 size of the cursor hole in the sharp photo, and its centre in px */
  private hole = 0;
  private holeX = 0;
  private holeY = 0;

  ngAfterViewInit(): void {
    this.reduce =
      document.body.dataset['animations'] === 'off' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = new Image();
    img.onload = () => this.zone.runOutsideAngular(() => this.init(img));
    img.src = this.src();
  }

  private init(img: HTMLImageElement): void {
    const canvas = this.canvasRef().nativeElement;
    try {
      this.renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true });
    } catch {
      return; // keep the plain photo
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.camera.position.set(0, 0, 10);

    this.build(img);
    this.resize();
    // cut the person out of the backdrop so the cursor ripple only appears behind the body;
    // it takes ~100 ms, so run it after the first frames rather than blocking them
    setTimeout(() => {
      try {
        const mask = buildPersonMask(img);
        if (mask) (this.host.nativeElement as HTMLElement).style.setProperty('--person', `url("${mask}")`);
      } catch {
        // no cut-out: the ripple simply shows over the whole photo
      }
    }, 300);
    this.zone.run(() => (this.ready = true));

    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(this.host.nativeElement);
    this.visObs = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), { rootMargin: '100px' });
    this.visObs.observe(this.host.nativeElement);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', this.onLeave);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();

    if (this.reduce) {
      this.progress = this.progressTarget = 1;
      this.render(0);
      return;
    }
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (this.visible) this.render((performance.now() - this.start) / 1000);
    };
    loop();
  }

  private build(img: HTMLImageElement): void {
    const el = this.host.nativeElement as HTMLElement;
    const boxAspect = Math.max(0.3, el.clientWidth / Math.max(1, el.clientHeight)) || 0.8;
    const cols = this.gridCols();
    const rows = Math.round(cols / boxAspect);

    // draw the photo "object-fit: cover" into a cols × rows grid
    const c = document.createElement('canvas');
    c.width = cols;
    c.height = rows;
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    const imgAspect = img.width / img.height;
    let sw = img.width, sh = img.height, sx = 0, sy = 0;
    if (imgAspect > boxAspect) {
      sw = img.height * boxAspect;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxAspect;
      sy = (img.height - sh) * 0.2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    const data = ctx.getImageData(0, 0, cols, rows).data;

    this.planeH = 5;
    this.planeW = this.planeH * boxAspect;
    const n = cols * rows;
    const target = new Float32Array(n * 3);
    const startPos = new Float32Array(n * 3);
    const color = new Float32Array(n * 3);
    const rand = new Float32Array(n);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const k = i * 4;
        target[i * 3] = (x / (cols - 1) - 0.5) * this.planeW;
        target[i * 3 + 1] = -(y / (rows - 1) - 0.5) * this.planeH;
        target[i * 3 + 2] = 0;
        color[i * 3] = data[k] / 255;
        color[i * 3 + 1] = data[k + 1] / 255;
        color[i * 3 + 2] = data[k + 2] / 255;
        // scattered start: a wide swirling cloud in front of and around the frame
        const a = Math.random() * Math.PI * 2;
        const r = 3 + Math.random() * 6;
        startPos[i * 3] = Math.cos(a) * r;
        startPos[i * 3 + 1] = Math.sin(a) * r * 0.8 + (Math.random() - 0.5) * 2;
        startPos[i * 3 + 2] = (Math.random() - 0.3) * 8;
        rand[i] = Math.random();
      }
    }

    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(target, 3));
    geo.setAttribute('aStart', new BufferAttribute(startPos, 3));
    geo.setAttribute('aColor', new BufferAttribute(color, 3));
    geo.setAttribute('aRand', new BufferAttribute(rand, 1));

    const mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: NormalBlending,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uPointer: { value: new Vector2(99, 99) },
        uSize: { value: 1 }
      },
      vertexShader: /* glsl */ `
        attribute vec3 aStart;
        attribute vec3 aColor;
        attribute float aRand;
        uniform float uTime;
        uniform float uProgress;
        uniform vec2 uPointer;
        uniform float uSize;
        varying vec3 vColor;
        varying float vAlpha;
        varying float vSettle;

        void main() {
          // particles arrive one after another, so the face "prints" in
          float t = clamp((uProgress * 1.5 - aRand * 0.5), 0.0, 1.0);
          t = 1.0 - pow(1.0 - t, 3.0);
          vec3 p = mix(aStart, position, t);
          // curved flight path
          float arc = sin(t * 3.14159);
          p.x += arc * sin(aRand * 40.0) * 1.2;
          p.y += arc * cos(aRand * 30.0) * 1.2;

          // breathing wave once settled
          p.z += sin(uTime * 1.6 + position.x * 1.8 + position.y * 1.2) * 0.05 * t;

          // pointer ripple
          vec2 d = p.xy - uPointer;
          float dist = length(d);
          float push = smoothstep(1.1, 0.0, dist);
          p.xy += normalize(d + 0.0001) * push * 0.45;
          p.z += push * 1.2;

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (1.0 + push * 0.6) * (10.0 / -mv.z) * mix(1.6, 1.0, t);

          // neon in flight, real colour when settled
          float g = clamp(p.x / 6.0 + 0.5, 0.0, 1.0);
          vec3 neon = mix(vec3(0.24, 0.48, 1.0), vec3(1.0, 0.31, 0.78), g);
          vColor = mix(neon, aColor * 1.08, t) + push * vec3(0.25, 0.15, 0.4);
          vAlpha = mix(0.55, 1.0, t);
          vSettle = t;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        varying float vSettle;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          // soft round dots in flight, tighter dots once settled
          float edge = 0.5;
          float a = smoothstep(edge, edge - mix(0.12, 0.2, vSettle), d) * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vColor, a);
        }
      `
    });

    this.points = new Points(geo, mat);
    this.scene.add(this.points);
  }

  private render(time: number): void {
    if (!this.renderer || !this.points) return;
    this.progress += (this.progressTarget - this.progress) * (this.reduce ? 1 : 0.06);
    this.pointerSmooth.lerp(this.pointer, 0.12);
    const u = this.points.material.uniforms;
    u['uTime'].value = time;
    u['uProgress'].value = this.progress;
    u['uPointer'].value.copy(this.pointerSmooth);
    this.points.rotation.y = (1 - this.progress) * 0.6 + (this.pointer.x < 50 ? this.pointerSmooth.x * 0.03 : 0);
    this.renderer.render(this.scene, this.camera);
    // show the sharp photo once settled, with a hole around the cursor for the ripple
    const el = this.host.nativeElement as HTMLElement;
    el.classList.toggle('sharp', this.progress > 0.985);
    const hovering = this.pointer.x < 50;
    this.hole += ((hovering ? 1 : 0) - this.hole) * 0.15;
    if (hovering) {
      // follow the ripple centre (pointerSmooth), converted from plane units to pixels
      this.holeX = (this.pointerSmooth.x / this.planeW + 0.5) * el.clientWidth;
      this.holeY = (0.5 - this.pointerSmooth.y / this.planeH) * el.clientHeight;
    }
    // the ripple pushes particles within ~1.1 plane units, about 22% of the frame height
    const radius = this.hole < 0.01 ? 0 : this.hole * el.clientHeight * 0.22;
    el.style.setProperty('--mx', `${this.holeX}px`);
    el.style.setProperty('--my', `${this.holeY}px`);
    el.style.setProperty('--mr', `${radius}px`);
  }

  /** 0 while the frame is below the fold, 1 once its middle reaches 60% of the viewport */
  private readonly onScroll = () => {
    const r = (this.host.nativeElement as HTMLElement).getBoundingClientRect();
    const vh = window.innerHeight;
    const startY = vh; // top of frame at bottom of screen
    const endY = vh * 0.6 - r.height / 2;
    const t = (startY - r.top) / Math.max(1, startY - endY);
    this.progressTarget = this.reduce ? 1 : Math.min(1, Math.max(0, t));
    this.updatePointer();
  };

  private lastClient = { x: -1, y: -1 };

  /** tracked on the window so scrolling the card away from a still cursor also ends the hover */
  private readonly onPointer = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    this.lastClient = { x: e.clientX, y: e.clientY };
    this.updatePointer();
  };

  private updatePointer(): void {
    const { x: cx, y: cy } = this.lastClient;
    const r = (this.host.nativeElement as HTMLElement).getBoundingClientRect();
    if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) {
      this.pointer.set(99, 99);
      return;
    }
    const x = ((cx - r.left) / r.width - 0.5) * this.planeW;
    const y = -((cy - r.top) / r.height - 0.5) * this.planeH;
    if (this.pointerSmooth.x > 50) this.pointerSmooth.set(x, y);
    this.pointer.set(x, y);
  }

  private readonly onLeave = () => {
    this.lastClient = { x: -1, y: -1 };
    this.pointer.set(99, 99);
  };

  private resize(): void {
    if (!this.renderer || !this.points) return;
    const el = this.host.nativeElement as HTMLElement;
    const w = el.clientWidth;
    const h = el.clientHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    // fit the photo plane exactly to the frame height
    this.camera.position.z = this.planeH / 2 / Math.tan((this.camera.fov * Math.PI) / 360);
    this.camera.updateProjectionMatrix();
    // dot size = grid spacing in device pixels, a little larger so neighbours touch
    const cols = this.gridCols();
    const spacing = (w / cols) * this.renderer.getPixelRatio();
    this.points.material.uniforms['uSize'].value = (spacing * 1.75 * this.camera.position.z) / 10;
    if (this.reduce) this.render(0);
  }

  /** particle grid width: denser dots read closer to the photo while it prints in */
  private gridCols(): number {
    return window.innerWidth < 700 ? 100 : 160;
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    this.resizeObs?.disconnect();
    this.visObs?.disconnect();
    window.removeEventListener('pointermove', this.onPointer);
    document.documentElement.removeEventListener('pointerleave', this.onLeave);
    window.removeEventListener('scroll', this.onScroll);
    this.points?.geometry.dispose();
    this.points?.material.dispose();
    this.renderer?.dispose();
  }
}
