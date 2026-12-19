import{b as x,c as p,f as d,g as R,h as z,i as O,j as C,k as I,l as F}from"./chunk-PI5KUQCB.js";import{Db as P,Ea as b,Ia as w,S as m,eb as g,fa as f,ia as y,ib as S,ja as M,jb as A}from"./chunk-JSCMBB2V.js";var T=["canvas"],E=class u{constructor(){this.shape=y("ring");this.canvasRef=b.required("canvas");this.host=m(M);this.zone=m(f);this.scene=new I;this.camera=new O(40,1,.1,100);this.raf=0;this.count=0;this.reduce=!1;this.visible=!0;this.intro=0;this.pointer=new p(99,99);this.pointerSmooth=new p(99,99);this.start=performance.now();this.onPointer=e=>{if(e.pointerType==="touch")return;let t=this.host.nativeElement.getBoundingClientRect();if(!t.width)return;let i=2*Math.tan(this.camera.fov*Math.PI/360)*this.camera.position.z,r=i*(t.width/t.height),h=((e.clientX-t.left)/t.width-.5)*r,a=-((e.clientY-t.top)/t.height-.5)*i;this.pointerSmooth.x>50&&this.pointerSmooth.set(h,a),this.pointer.set(h,a)};P(()=>{let e=this.shape();this.points&&e!==this.builtShape&&this.morphTo(e)})}ngAfterViewInit(){this.reduce=document.body.dataset.animations==="off"||window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.zone.runOutsideAngular(()=>this.init())}init(){try{this.renderer=new C({canvas:this.canvasRef().nativeElement,alpha:!0,antialias:!1})}catch{return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.camera.position.set(0,.4,10),this.camera.lookAt(0,0,0),this.count=window.innerWidth<700?5e3:9e3;let e=this.count,t=new Float32Array(e*3),i=new Float32Array(e);for(let n=0;n<e;n++){let c=Math.random()*Math.PI*2,o=Math.acos(2*Math.random()-1),s=6+Math.random()*8;t[n*3]=Math.sin(o)*Math.cos(c)*s,t[n*3+1]=Math.sin(o)*Math.sin(c)*s,t[n*3+2]=Math.cos(o)*s,i[n]=Math.random()}let r=new R;r.setAttribute("position",new d(this.target(this.shape(),e),3)),r.setAttribute("aStart",new d(t,3)),r.setAttribute("aScatter",new d(t.slice(),3)),r.setAttribute("aRand",new d(i,1)),this.builtShape=this.shape();let h=new z({transparent:!0,depthWrite:!1,blending:x,uniforms:{uTime:{value:0},uIntro:{value:0},uOut:{value:0},uPointer:{value:new p(99,99)},uSize:{value:70*this.renderer.getPixelRatio()}},vertexShader:`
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
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = pow(smoothstep(0.5, 0.0, d), 2.0) * vAlpha;
          gl_FragColor = vec4(vColor * a * 1.4, a);
        }
      `});if(this.points=new F(r,h),this.points.rotation.x=.35,this.scene.add(this.points),this.resize(),this.resizeObs=new ResizeObserver(()=>this.resize()),this.resizeObs.observe(this.host.nativeElement),this.visObs=new IntersectionObserver(([n])=>this.visible=n.isIntersecting),this.visObs.observe(this.host.nativeElement),window.addEventListener("pointermove",this.onPointer,{passive:!0}),this.reduce){this.intro=1,this.render(0);return}let a=()=>{this.raf=requestAnimationFrame(a),this.visible&&this.render((performance.now()-this.start)/1e3)};a()}morphTo(e){if(!this.points)return;let t=this.points.geometry,i=t.getAttribute("position").array;t.getAttribute("aStart").copyArray(i).needsUpdate=!0,t.getAttribute("position").copyArray(this.target(e,this.count)).needsUpdate=!0,this.builtShape=e,this.intro=0,this.reduce&&(this.intro=1,this.render(0))}target(e,t){switch(e){case"database":return this.database(t);case"chart":return this.chart(t);case"helix":return this.helix(t);default:return this.ring(t)}}database(e){let t=new Float32Array(e*3),i=2.2;for(let r=0;r<e;r++){let a=(r%3-1)*1.55,n=Math.random()*Math.PI*2,c=Math.random(),o=i,s=a;c<.45?s=a+(Math.random()-.5)*1.1:c<.75?(o=i*Math.sqrt(Math.random()),s=a+.55):s=a+(Math.random()<.5?.55:-.55),t[r*3]=Math.cos(n)*o,t[r*3+1]=s,t[r*3+2]=Math.sin(n)*o}return t}chart(e){let t=new Float32Array(e*3),i=[1.4,2.4,1.9,3.3,4.2];for(let r=0;r<e;r++){if(Math.random()<.15){t[r*3]=(Math.random()-.5)*6.4,t[r*3+1]=-2.2,t[r*3+2]=(Math.random()-.5)*2.4;continue}let h=r%5,a=i[h],n=(h-2)*1.3,c=Math.floor(Math.random()*5),o=(Math.random()-.5)*.8,s=Math.random()*a,l=(Math.random()-.5)*.8;c===0?o=.4:c===1?o=-.4:c===2?l=.4:c===3?l=-.4:s=a,t[r*3]=n+o,t[r*3+1]=s-2.2,t[r*3+2]=l}return t}helix(e){let t=new Float32Array(e*3);for(let i=0;i<e;i++){let r=Math.random(),h=(r-.5)*6,a=r*Math.PI*4,n=Math.random(),c,o;if(n<.8){let s=i%2?Math.PI:0,l=.12;c=Math.cos(a+s)*1.8+(Math.random()-.5)*l,o=Math.sin(a+s)*1.8+(Math.random()-.5)*l}else{let l=Math.round(r*24)/24*Math.PI*4,v=Math.random()*2-1;c=Math.cos(l)*1.8*v,o=Math.sin(l)*1.8*v}t[i*3]=c,t[i*3+1]=h,t[i*3+2]=o}return t}ring(e){let t=new Float32Array(e*3);for(let i=0;i<e;i++){let r=Math.random()*Math.PI*2,h=Math.random()*Math.PI*2,a=Math.random()<.85?.45:.45+Math.random()*.8;t[i*3]=(2.6+Math.cos(h)*a)*Math.cos(r),t[i*3+1]=Math.sin(h)*a,t[i*3+2]=(2.6+Math.cos(h)*a)*Math.sin(r)}return t}render(e){if(!this.renderer||!this.points)return;this.intro=Math.min(1,this.intro+(this.reduce?1:.012));let t=this.points.material.uniforms;t.uTime.value=e,t.uIntro.value=this.intro,t.uOut.value=this.reduce?0:Math.min(1,window.scrollY/(window.innerHeight*.9)),this.pointerSmooth.lerp(this.pointer,.1),t.uPointer.value.copy(this.pointerSmooth),this.points.rotation.y=this.builtShape==="chart"?.55+Math.sin(e*.4)*.45:e*.25,this.renderer.render(this.scene,this.camera)}resize(){if(!this.renderer)return;let e=this.host.nativeElement,t=e.clientWidth,i=e.clientHeight;!t||!i||(this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.reduce&&this.render(0))}ngOnDestroy(){cancelAnimationFrame(this.raf),this.resizeObs?.disconnect(),this.visObs?.disconnect(),window.removeEventListener("pointermove",this.onPointer),this.points?.geometry.dispose(),this.points?.material.dispose(),this.renderer?.dispose()}static{this.\u0275fac=function(t){return new(t||u)}}static{this.\u0275cmp=w({type:u,selectors:[["app-particle-symbol"]],viewQuery:function(t,i){t&1&&S(i.canvasRef,T,5),t&2&&A()},inputs:{shape:[1,"shape"]},decls:2,vars:0,consts:[["canvas",""],["aria-hidden","true"]],template:function(t,i){t&1&&g(0,"canvas",1,0)},styles:["[_nghost-%COMP%]{display:block;pointer-events:none}canvas[_ngcontent-%COMP%]{display:block;width:100%;height:100%}"]})}};export{E as ParticleSymbolComponent};
