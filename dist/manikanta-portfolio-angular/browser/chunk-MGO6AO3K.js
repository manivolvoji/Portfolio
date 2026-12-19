import{b as f,c as o,f as a,g as w,h as y,i as g,j as P,k as S,l as C}from"./chunk-PI5KUQCB.js";import{Ea as c,Ia as h,S as l,eb as m,fa as p,ib as v,jb as u}from"./chunk-JSCMBB2V.js";var x=["canvas"],b=class s{constructor(){this.canvasRef=c.required("canvas");this.zone=l(p);this.scene=new S;this.camera=new g(60,1,.1,200);this.raf=0;this.pointer=new o;this.pointerSmooth=new o;this.scrollSmooth=0;this.start=performance.now();this.reduce=!1;this.depth=60;this.onPointer=t=>{this.pointer.set(t.clientX/window.innerWidth*2-1,-(t.clientY/window.innerHeight)*2+1)};this.resize=()=>{if(!this.renderer)return;let t=window.innerWidth,e=window.innerHeight;this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}}ngAfterViewInit(){this.reduce=document.body.dataset.animations==="off"||window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.zone.runOutsideAngular(()=>this.init())}init(){try{this.renderer=new P({canvas:this.canvasRef().nativeElement,alpha:!0,antialias:!1})}catch{return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.camera.position.set(0,0,14);let t=window.innerWidth<700?1200:2600,e=new Float32Array(t*3),i=new Float32Array(t);for(let n=0;n<t;n++)e[n*3]=(Math.random()-.5)*40,e[n*3+1]=(Math.random()-.5)*this.depth,e[n*3+2]=(Math.random()-.5)*24,i[n]=Math.random();let r=new w;r.setAttribute("position",new a(e,3)),r.setAttribute("aRand",new a(i,1));let M=new y({transparent:!0,depthWrite:!1,blending:f,uniforms:{uTime:{value:0},uScroll:{value:0},uDepth:{value:this.depth},uSize:{value:40*this.renderer.getPixelRatio()}},vertexShader:`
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
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = pow(smoothstep(0.5, 0.0, d), 2.0) * vAlpha;
          gl_FragColor = vec4(vColor * a, a);
        }
      `});this.points=new C(r,M),this.scene.add(this.points),this.resize(),window.addEventListener("resize",this.resize),window.addEventListener("pointermove",this.onPointer,{passive:!0});let d=()=>{this.raf=requestAnimationFrame(d),!(document.body.classList.contains("inverted")||document.hidden)&&this.render((performance.now()-this.start)/1e3)};this.reduce?this.render(0):d()}render(t){if(!this.renderer||!this.points)return;let e=window.scrollY*.012;this.scrollSmooth+=(e-this.scrollSmooth)*.08,this.pointerSmooth.lerp(this.pointer,.04);let i=this.points.material.uniforms;i.uTime.value=t,i.uScroll.value=this.scrollSmooth,this.points.rotation.y=this.pointerSmooth.x*.15,this.points.rotation.x=-this.pointerSmooth.y*.08,this.renderer.render(this.scene,this.camera)}ngOnDestroy(){cancelAnimationFrame(this.raf),window.removeEventListener("resize",this.resize),window.removeEventListener("pointermove",this.onPointer),this.points?.geometry.dispose(),this.points?.material.dispose(),this.renderer?.dispose()}static{this.\u0275fac=function(e){return new(e||s)}}static{this.\u0275cmp=h({type:s,selectors:[["app-particle-backdrop"]],viewQuery:function(e,i){e&1&&v(i.canvasRef,x,5),e&2&&u()},decls:2,vars:0,consts:[["canvas",""],["aria-hidden","true"]],template:function(e,i){e&1&&m(0,"canvas",1,0)},styles:["[_nghost-%COMP%]{position:fixed;inset:0;z-index:0;pointer-events:none}canvas[_ngcontent-%COMP%]{display:block;width:100%;height:100%}body.inverted[_nghost-%COMP%], body.inverted   [_nghost-%COMP%]{display:none}"]})}};export{b as ParticleBackdropComponent};
