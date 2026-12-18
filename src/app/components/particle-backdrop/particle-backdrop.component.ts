import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject, viewChild } from '@angular/core';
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

/**
 * A quiet field of glowing dust fixed behind the whole site.
 * Scrolling flies the camera down through it, the pointer tilts it,
 * and its colours shift blue → violet → pink with depth. Dark mode only.
 */
@Component({
  selector: 'app-particle-backdrop',
  standalone: true,
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: [
    `
      :host {
        position: fixed;
        inset: 0;
        z-index: 0;
        pointer-events: none;
      }
      canvas {
        display: block;
        width: 100%;
        height: 100%;
      }
      :host-context(body.inverted) {
        display: none;
      }
    `
  ]
})
export class ParticleBackdropComponent implements AfterViewInit, OnDestroy {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly zone = inject(NgZone);

  private renderer?: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(60, 1, 0.1, 200);
  private points?: Points<BufferGeometry, ShaderMaterial>;
  private raf = 0;
  private readonly pointer = new Vector2();
  private readonly pointerSmooth = new Vector2();
  private scrollSmooth = 0;
  private readonly start = performance.now();
  private reduce = false;

  /** height of the field in world units; the camera wraps around it */
  private readonly depth = 60;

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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.camera.position.set(0, 0, 14);

    const n = window.innerWidth < 700 ? 1200 : 2600;
    const pos = new Float32Array(n * 3);
    const rand = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * this.depth;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 24;
      rand[i] = Math.random();
    }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(pos, 3));
    geo.setAttribute('aRand', new BufferAttribute(rand, 1));

    const mat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uDepth: { value: this.depth },
        uSize: { value: 40 * this.renderer.getPixelRatio() }
      },
      vertexShader: /* glsl */ `
        attribute float aRand;
        uniform float uTime;
        uniform float uScroll;
        uniform float uDepth;
        uniform float uSize;
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          vec3 p = position;
          // the field scrolls upward (camera flies down); wrap so it never runs out
          p.y = mod(p.y + uScroll * (0.6 + aRand * 0.8) + uDepth * 0.5, uDepth) - uDepth * 0.5;
          p.x += sin(uTime * 0.2 + aRand * 20.0) * 0.6;
          p.z += cos(uTime * 0.15 + aRand * 10.0) * 0.6;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uSize * (0.25 + aRand * 0.75) / -mv.z;
          float g = clamp(p.x / 30.0 + 0.5 + sin(uTime * 0.1) * 0.15, 0.0, 1.0);
          vColor = g < 0.5 ? mix(vec3(0.24, 0.48, 1.0), vec3(0.61, 0.36, 1.0), g * 2.0)
                           : mix(vec3(0.61, 0.36, 1.0), vec3(1.0, 0.31, 0.78), (g - 0.5) * 2.0);
          vAlpha = (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.5 + aRand * 50.0))) * smoothstep(-12.0, 6.0, p.z) * 0.8;
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = pow(smoothstep(0.5, 0.0, d), 2.0) * vAlpha;
          gl_FragColor = vec4(vColor * a, a);
        }
      `
    });
    this.points = new Points(geo, mat);
    this.scene.add(this.points);

    this.resize();
    window.addEventListener('resize', this.resize);
    window.addEventListener('pointermove', this.onPointer, { passive: true });

    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      // skip work while hidden (light mode) or the hero still covers the screen
      if (document.body.classList.contains('inverted') || document.hidden) return;
      this.render((performance.now() - this.start) / 1000);
    };
    if (this.reduce) this.render(0);
    else loop();
  }

  private render(time: number): void {
    if (!this.renderer || !this.points) return;
    const target = window.scrollY * 0.012;
    this.scrollSmooth += (target - this.scrollSmooth) * 0.08;
    this.pointerSmooth.lerp(this.pointer, 0.04);
    const u = this.points.material.uniforms;
    u['uTime'].value = time;
    u['uScroll'].value = this.scrollSmooth;
    this.points.rotation.y = this.pointerSmooth.x * 0.15;
    this.points.rotation.x = -this.pointerSmooth.y * 0.08;
    this.renderer.render(this.scene, this.camera);
  }

  private readonly onPointer = (e: PointerEvent) => {
    this.pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
  };

  private readonly resize = () => {
    if (!this.renderer) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  ngOnDestroy(): void {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('pointermove', this.onPointer);
    this.points?.geometry.dispose();
    this.points?.material.dispose();
    this.renderer?.dispose();
  }
}
