import{b as H,c as y,d as O,e as g,f as u,g as L,h as W,i as I,j as F,k as B,l as _}from"./chunk-PI5KUQCB.js";import{Ea as T,Ia as S,S as M,eb as z,fa as P,ha as A,ib as R,ja as C,jb as E}from"./chunk-JSCMBB2V.js";var N=["canvas"],k=class b{constructor(){this.phase=A();this.canvasRef=T.required("canvas");this.host=M(C);this.zone=M(P);this.scene=new B;this.camera=new I(45,1,.1,100);this.raf=0;this.visible=!0;this.reduce=!1;this.count=0;this.lastPhase=-1;this.pointer=new y(9,9);this.pointerSmooth=new y(0,0);this.morph=0;this.morphTarget=0;this.start=performance.now();this.onScroll=()=>{let e=this.host.nativeElement.closest("section");if(!e)return;let t=e.offsetHeight-window.innerHeight,n=(t>0?Math.min(1,Math.max(0,-e.getBoundingClientRect().top/t)):0)*3,r=Math.min(2,Math.floor(n)),o=n-r;this.morphTarget=this.reduce?1:r+this.ease(Math.min(1,Math.max(0,(o-.2)/.6))),this.reduce&&this.render(0)};this.onPointer=e=>{e.pointerType!=="touch"&&this.pointer.set(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1)};this.onLeave=()=>this.pointer.set(9,9)}ngAfterViewInit(){this.reduce=document.body.dataset.animations==="off"||window.matchMedia("(prefers-reduced-motion: reduce)").matches,(document.fonts?.load?document.fonts.load("800 200px Sora"):Promise.resolve()).catch(()=>{}).then(()=>this.zone.runOutsideAngular(()=>this.init()))}init(){let e=this.canvasRef().nativeElement;try{this.renderer=new F({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.camera.position.set(0,0,9);let t=window.innerWidth<700;if(this.count=t?7e3:16e3,this.build(t),this.resize(),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(this.host.nativeElement),this.visObs=new IntersectionObserver(([n])=>this.visible=n.isIntersecting),this.visObs.observe(this.host.nativeElement),window.addEventListener("pointermove",this.onPointer,{passive:!0}),window.addEventListener("pointerleave",this.onLeave),window.addEventListener("scroll",this.onScroll,{passive:!0}),this.onScroll(),this.morph=this.morphTarget,this.reduce){this.morph=this.morphTarget=1,this.render(0),this.emitPhase();return}let i=()=>{this.raf=requestAnimationFrame(i),this.visible&&this.render((performance.now()-this.start)/1e3)};i()}build(e){let t=this.count,i=this.viewSize(),n=Math.min(i.w*(e?.9:.78),11),r=this.galaxy(t),o=e?this.fromText(["MANI","KANTA"],t,n*.75):this.fromText(["MANIKANTA"],t,n),h=this.fromText(["</>"],t,Math.min(n*.55,6)),a=e?0:i.w*.2,l=this.globe(t,e?1.9:2.5,a),p=new Float32Array(t);for(let d=0;d<t;d++)p[d]=Math.random();let m=new L;m.setAttribute("position",new u(r,3)),m.setAttribute("aP1",new u(o,3)),m.setAttribute("aP2",new u(h,3)),m.setAttribute("aP3",new u(l,3)),m.setAttribute("aRand",new u(p,1));let v=new W({transparent:!0,depthWrite:!1,blending:H,uniforms:{uTime:{value:0},uMorph:{value:0},uGlobeX:{value:a},uPointer:{value:new O(99,99,0)},uSize:{value:(e?70:85)*this.renderer.getPixelRatio()},uC1:{value:new g("#3d7bff")},uC2:{value:new g("#9b5cff")},uC3:{value:new g("#ff4fc8")}},vertexShader:`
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
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d);
          a = pow(a, 2.2) * vAlpha;
          gl_FragColor = vec4(vColor * a * 1.5, a);
        }
      `});this.points=new _(m,v),this.scene.add(this.points)}galaxy(e){let t=new Float32Array(e*3);for(let i=0;i<e;i++){let n=Math.pow(Math.random(),.7)*5.2,r=i%3/3*Math.PI*2,o=n*.9,h=.35+n*.08;t[i*3]=Math.cos(r+o)*n+(Math.random()-.5)*h,t[i*3+1]=(Math.random()-.5)*h*.9,t[i*3+2]=Math.sin(r+o)*n+(Math.random()-.5)*h}for(let i=0;i<e;i++){let n=t[i*3+1],r=t[i*3+2];t[i*3+1]=n*Math.cos(1.1)-r*Math.sin(1.1),t[i*3+2]=n*Math.sin(1.1)+r*Math.cos(1.1)}return t}globe(e,t,i){let n=new Float32Array(e*3),r=Math.PI*(3-Math.sqrt(5));for(let o=0;o<e;o++){let h=1-o/(e-1)*2,a=Math.sqrt(1-h*h),l=r*o,p=t*(Math.random()<.88?1:1+Math.random()*.5);n[o*3]=Math.cos(l)*a*p+i,n[o*3+1]=h*p,n[o*3+2]=Math.sin(l)*a*p}return n}fromText(e,t,i){let o=300*e.length+60,h=document.createElement("canvas");h.width=1400,h.height=o;let a=h.getContext("2d");a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle";let l=280;a.font=`800 ${l}px Sora, 'Arial Black', sans-serif`;let p=Math.max(...e.map(s=>a.measureText(s).width));l=Math.min(l,l*1360/p),a.font=`800 ${l}px Sora, 'Arial Black', sans-serif`,e.forEach((s,c)=>a.fillText(s,1400/2,30+300*(c+.5)));let m=a.getImageData(0,0,1400,o).data,v=[],d=1400,f=0;for(let s=0;s<o;s+=3)for(let c=0;c<1400;c+=3)m[(s*1400+c)*4+3]>128&&(v.push(c,s),d=Math.min(d,c),f=Math.max(f,c));let x=i/Math.max(1,f-d),D=(d+f)/2,w=new Float32Array(t*3),G=v.length/2;for(let s=0;s<t;s++){let c=Math.floor(Math.random()*G)*2;w[s*3]=(v[c]-D+Math.random()*3)*x,w[s*3+1]=-(v[c+1]-o/2+Math.random()*3)*x,w[s*3+2]=(Math.random()-.5)*.35}return w}viewSize(){let e=this.host.nativeElement,t=Math.max(.3,e.clientWidth/Math.max(1,e.clientHeight)),i=2*Math.tan(this.camera.fov*Math.PI/360)*9;return{w:i*t,h:i}}render(e){if(!this.renderer||!this.points)return;this.morph+=(this.morphTarget-this.morph)*(this.reduce?1:.08),this.pointerSmooth.lerp(this.pointer,.08);let t=this.points.material.uniforms;t.uTime.value=e,t.uMorph.value=this.morph;let i=this.viewSize();t.uPointer.value.set(this.pointerSmooth.x*i.w/2,this.pointerSmooth.y*i.h/2,0);let n=Math.abs(this.pointer.x)>2?0:this.pointerSmooth.x,r=Math.abs(this.pointer.y)>2?0:this.pointerSmooth.y;this.points.rotation.y+=(n*.35-this.points.rotation.y)*.05,this.points.rotation.x+=(-r*.2-this.points.rotation.x)*.05,this.renderer.render(this.scene,this.camera),this.emitPhase()}emitPhase(){let e=Math.round(this.morph);e!==this.lastPhase&&(this.lastPhase=e,this.zone.run(()=>this.phase.emit(e)))}ease(e){return e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2}resize(){if(!this.renderer)return;let e=this.host.nativeElement,t=e.clientWidth,i=e.clientHeight;this.renderer.setSize(t,i,!1),this.camera.aspect=t/Math.max(1,i),this.camera.updateProjectionMatrix(),this.reduce&&this.render(0)}ngOnDestroy(){cancelAnimationFrame(this.raf),this.resizeObs?.disconnect(),this.visObs?.disconnect(),window.removeEventListener("pointermove",this.onPointer),window.removeEventListener("pointerleave",this.onLeave),window.removeEventListener("scroll",this.onScroll),this.points?.geometry.dispose(),this.points?.material.dispose(),this.renderer?.dispose()}static{this.\u0275fac=function(t){return new(t||b)}}static{this.\u0275cmp=S({type:b,selectors:[["app-particle-hero"]],viewQuery:function(t,i){t&1&&R(i.canvasRef,N,5),t&2&&E()},outputs:{phase:"phase"},decls:2,vars:0,consts:[["canvas",""],["aria-hidden","true"]],template:function(t,i){t&1&&z(0,"canvas",1,0)},styles:["[_nghost-%COMP%]{position:absolute;inset:0;display:block}canvas[_ngcontent-%COMP%]{display:block;width:100%;height:100%}"]})}};export{k as ParticleHeroComponent};
