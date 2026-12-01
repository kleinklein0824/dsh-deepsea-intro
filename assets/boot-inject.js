(()=>{var Yr=Object.freeze([{id:"nebula",title:"Deep-sea nebula",subtitle:"12,000 GPU particles \xB7 curl noise \xB7 spiral assembly",description:"A classic midnight nebula: curl noise breathes for 0.8s, the school spirals into the whale, then a scan band and a camera fly-through hand the screen over.",duration:3.2,accent:"#4D6BFE",accentSoft:"#38BDF8",tech:"WebGL \xB7 Three.js \xB7 ShaderMaterial",preview:"preview-nebula.gif",still:"still-nebula.png"},{id:"nebula-plus",title:"Abyssal awakening",subtitle:"Signature \xB7 18,000 GPU particles \xB7 luminous camera dive",description:"Two deep-water currents fold through one another. A pulse wakes the whale before the camera crosses its three-dimensional wake.",duration:4.6,signature:!0,accent:"#6979FF",accentSoft:"#69E7FF",tech:"WebGL \xB7 cinematic particle shader",preview:"preview-nebula-plus.gif",still:"still-nebula-plus.png"},{id:"sonar",title:"Whale song",subtitle:"2 sonar fronts \xB7 wave-lit constellation \xB7 bubbles",description:"Dormant points wait in the dark. Two sonar rings sweep outward, lighting the whale only where the wavefront passes, while bubbles and link text establish the dive.",duration:4.4,hold:!0,holdUntil:2.6,accent:"#22D3EE",accentSoft:"#67F5ED",tech:"Canvas2D \xB7 wavefield reveal",preview:"preview-sonar.gif",still:"still-sonar.png"},{id:"sonar-plus",title:"Echo of the deep",subtitle:"Signature \xB7 dual pulse \xB7 elliptical echo field",description:"Two weighted sonar pulses carve the whale out of darkness, answer with a warm-white echo, then fold its signal back into the deep.",duration:4.8,hold:!0,holdUntil:3.5,signature:!0,accent:"#2DD4BF",accentSoft:"#D7FFF3",tech:"Canvas2D \xB7 cinematic wavefield",preview:"preview-sonar-plus.gif",still:"still-sonar-plus.png"},{id:"synapse",title:"Neural tide",subtitle:"3,000 points \xB7 150 core nodes \xB7 proximity plexus",description:"A plexus converges out of scattered signals: nearby points link into a living mesh, 150 core nodes flare along the spine, then the whale dissolves into rising dust.",duration:3.4,accent:"#818CF8",accentSoft:"#38BDF8",tech:"Canvas2D \xB7 SpatialGrid plexus",preview:"preview-synapse.gif",still:"still-synapse.png"},{id:"synapse-plus",title:"Living constellation",subtitle:"Signature \xB7 travelling impulses \xB7 one luminous heartbeat",description:"Electric paths learn the whale. Signals race along its spine, a violet-cyan heartbeat blooms, and the plexus opens into constellations.",duration:4.4,signature:!0,accent:"#A78BFA",accentSoft:"#67E8F9",tech:"Canvas2D \xB7 routed neural impulses",preview:"preview-synapse-plus.gif",still:"still-synapse-plus.png"},{id:"lite",title:"Quiet current",subtitle:"2,500 points \xB7 3 glow sprites \xB7 springs \xB7 no dependencies",description:"The dependency-free cut: three pre-rendered glow sprites, lighter blending and spring physics. Built for low-power machines and the WebGL fallback path.",duration:3,accent:"#38BDF8",accentSoft:"#A5D8FF",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-lite.gif",still:"still-lite.png"},{id:"lite-plus",title:"Moonlit bloom",subtitle:"Signature \xB7 silver currents \xB7 ascending light ribbons",description:"Silver currents and luminous plankton weave a moonlit whale. A soft breath of light sweeps through it before it rises as ribbons.",duration:4.2,signature:!0,accent:"#B5E1DF",accentSoft:"#F4FDFF",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-lite-plus.gif",still:"still-lite-plus.png"},{id:"event-horizon",title:"Singularity",subtitle:"Origin \xB7 15,000 GPU particles \xB7 accretion disk \xB7 redshift exit",description:"A black hole wakes. Orbiting matter ignites into an accretion disk, gravity remembers the whale, and the shape crosses the horizon as its light redshifts away.",duration:4.8,origin:!0,accent:"#B07CFF",accentSoft:"#FF6A3D",tech:"WebGL \xB7 gravitational particle shader",preview:"preview-event-horizon.gif",still:"still-event-horizon.png"},{id:"ink-wash",title:"Ink tide",subtitle:"Origin \xB7 sumi-e bleed \xB7 flying-white edges \xB7 breathing ink",description:"One brush stroke bleeds into wet paper. The ink migrates into a whale with dry-brush edges, the painting breathes once as the paper warms, then it lifts off as mist.",duration:4.4,origin:!0,accent:"#D9CDB8",accentSoft:"#C8401F",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-ink-wash.gif",still:"still-ink-wash.png"},{id:"aurora-loom",title:"Aurora loom",subtitle:"Origin \xB7 warp curtains \xB7 weft shuttles \xB7 solar-wind unravel",description:"The polar sky becomes a loom: aurora warp threads sway, light shuttles cross them, and the knots weave a whale before a solar wind unravels it upward.",duration:4.6,origin:!0,accent:"#34D399",accentSoft:"#8B5CF6",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-aurora-loom.gif",still:"still-aurora-loom.png"},{id:"ember-forge",title:"Ember forge",subtitle:"Origin \xB7 rising sparks \xB7 shockwave forging \xB7 white-hot to ash",description:"Sparks climb from a furnace line. An unseen hammer strike sends a shockwave that forges the whale bottom-up; it cools white-hot to ember, then crumbles to ash.",duration:4.2,origin:!0,accent:"#FF7A1A",accentSoft:"#FFC24D",tech:"Canvas2D \xB7 zero dependencies",preview:"preview-ember-forge.gif",still:"still-ember-forge.png"}]),ia="nebula";function jl(i){return Yr.find(t=>t.id===i)||Yr[0]}function tc(i){let t=Number(i&&i.duration)>0?Number(i.duration):3,e=i&&i.hold&&Number(i.holdUntil)>0?Math.min(Number(i.holdUntil),t*.9):null;return Math.min(t-.15,e===null?t*.65:e)}function ec(i){let t=Number(i&&i.duration)>0?Number(i.duration):3;return i&&i.hold&&Number(i.holdUntil)>0?Math.min(Math.max(.4,Number(i.holdUntil)),t):t}var na=1/60;function nc(i,t){let e=Math.max(na,Number(t)||0);for(let n=na;n<e;n+=na)i.render(n,null);return i.render(e,null),e}var ra=["background","primary","secondary","accent"],ic=[{id:"original"},{id:"ocean",background:"#020617",primary:"#38BDF8",secondary:"#6366F1",accent:"#E0F2FE"},{id:"violet",background:"#0F0720",primary:"#C084FC",secondary:"#7C3AED",accent:"#F5D0FE"},{id:"sunset",background:"#180906",primary:"#FB7185",secondary:"#F59E0B",accent:"#FFEDD5"},{id:"forest",background:"#03130D",primary:"#34D399",secondary:"#14B8A6",accent:"#D1FAE5"},{id:"candy",background:"#16081C",primary:"#F472B6",secondary:"#A78BFA",accent:"#FCE7F3"},{id:"mono",background:"#080A0C",primary:"#F8FAFC",secondary:"#94A3B8",accent:"#FFFFFF"}],rc={nebula:{background:"#020617",primary:"#38BDF8",secondary:"#4D6BFE",accent:"#E0F2FE"},sonar:{background:"#020617",primary:"#38BDF8",secondary:"#818CF8",accent:"#BAE6FD"},synapse:{background:"#020617",primary:"#22D3EE",secondary:"#818CF8",accent:"#F0ABFC"},lite:{background:"#020617",primary:"#60A5FA",secondary:"#38BDF8",accent:"#DBEAFE"},"nebula-plus":{background:"#030712",primary:"#38BDF8",secondary:"#8B5CF6",accent:"#F0ABFC"},"sonar-plus":{background:"#020617",primary:"#2DD4BF",secondary:"#818CF8",accent:"#CFFAFE"},"synapse-plus":{background:"#020617",primary:"#22D3EE",secondary:"#A78BFA",accent:"#F5D0FE"},"lite-plus":{background:"#050816",primary:"#93C5FD",secondary:"#C4B5FD",accent:"#E0E7FF"},"event-horizon":{background:"#000000",primary:"#D94D29",secondary:"#4C1F9E",accent:"#FFF7EB"},"ink-wash":{background:"#F5F0E8",primary:"#1A1A1A",secondary:"#6B7280",accent:"#C8432B"},"aurora-loom":{background:"#020608",primary:"#34D399",secondary:"#2DD4BF",accent:"#8B5CF6"},"ember-forge":{background:"#070403",primary:"#F59E0B",secondary:"#EF4444",accent:"#FDE68A"}},Gu=/^#[0-9a-f]{6}$/i,Wu=/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i;function sa(i,t="#000000"){if(typeof i!="string")return t;let e=i.trim().match(Wu);if(e)return`#${e.slice(1).map(r=>r+r).join("")}`.toUpperCase();let n=i.trim().toUpperCase();return Gu.test(n)?n:t}function Xu(i){return{preset:"original",...rc[i]||rc.nebula}}function oa(i,t){let e=Xu(i);if(!t||typeof t!="object"||Array.isArray(t))return e;let n=ic.some(r=>r.id===t.preset)?t.preset:"custom";if(n!=="custom"){let r=n==="original"?e:ic.find(s=>s.id===n);return{preset:n,...Object.fromEntries(ra.map(s=>[s,sa(t[s],r[s])]))}}return{preset:n,...Object.fromEntries(ra.map(r=>[r,sa(t[r],e[r])]))}}function Dn(i){let t=sa(i).slice(1);return[0,2,4].map(e=>Number.parseInt(t.slice(e,e+2),16)/255)}function mt(i,t=1){let[e,n,r]=Dn(i).map(s=>Math.round(s*255));return`rgba(${e}, ${n}, ${r}, ${Math.max(0,Math.min(1,Number(t)||0))})`}function zt(i,t,e=.5){let n=Math.max(0,Math.min(1,Number(e)||0)),r=Dn(i),s=Dn(t);return`#${r.map((o,a)=>Math.round((o+(s[a]-o)*n)*255).toString(16).padStart(2,"0")).join("")}`.toUpperCase()}function he(i,t){let e=oa(i,t);return{...e,rgb:Object.fromEntries(ra.map(n=>[n,Dn(e[n])])),backgroundDeep:zt(e.background,"#000000",.55),highlight:zt(e.accent,"#FFFFFF",.45),primarySoft:zt(e.primary,e.accent,.45),secondarySoft:zt(e.secondary,e.accent,.45)}}var qu="dsh-deepsea-intro:settings:v1";var Yu=Object.freeze({mode:ia,showOnColdStart:!0,reducedMotion:"auto",particleScale:1,palettes:{}});function Zu(i){try{let t=typeof window<"u"?window[i]:void 0;if(!t)return null;let e="__dsh_deepsea_probe__";return t.setItem(e,"1"),t.removeItem(e),t}catch{return null}}function sc(){let i={...Yu},t=Zu("localStorage");if(!t)return i;try{let e=t.getItem(qu);if(!e)return i;let n=JSON.parse(e);return!n||typeof n!="object"?i:$u(n)}catch{return i}}function $u(i={}){let t=i&&typeof i=="object"&&!Array.isArray(i)?i:{},e=new Set(Yr.map(a=>a.id)),n=e.has(t.mode)?t.mode:ia,r=Number(t.particleScale),s={},o=t.palettes;if(o&&typeof o=="object"&&!Array.isArray(o))for(let a of e){if(!Object.prototype.hasOwnProperty.call(o,a))continue;let l=o[a];!l||typeof l!="object"||Array.isArray(l)||(s[a]=oa(a,l))}return{mode:n,showOnColdStart:t.showOnColdStart!==!1,reducedMotion:t.reducedMotion===!0||t.reducedMotion===!1?t.reducedMotion:"auto",particleScale:Number.isFinite(r)?Math.min(2,Math.max(.4,r)):1,palettes:s}}function oc(i){return i===!0}function be(i=1){let t=Number(i)>>>0||1;return function(){t+=1831565813;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function at(i,t,e){return Math.max(t,Math.min(e,i))}function Et(i,t,e){if(i===t)return e<i?0:1;let n=at((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Kt(i){let t=at(i,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function xe(i){return 1-Math.pow(1-at(i,0,1),3)}function De(i,t,e=100,n=10){let r=at(Number.isFinite(t)?t:0,0,.05);return i.vx+=((i.tx-i.x)*e-i.vx*n)*r,i.vy+=((i.ty-i.y)*e-i.vy*n)*r,i.x+=i.vx*r,i.y+=i.vy*r,i}var aa=.55,Ju=.6,Ku=.9,Qu=12;function ac(i={}){let{canvas:t,meta:e}=i,n=i.renderer,r=!!i.reducedMotion,s=typeof i.onEnd=="function"?i.onEnd:()=>{},o=typeof i.onPhase=="function"?i.onPhase:()=>{},a=!!i.gate,l=Number(e&&e.duration)>0?Number(e.duration):3,c=at(Number(e&&e.holdUntil)>0?Number(e.holdUntil):l*.8,.2,l),u=!!(e&&e.hold),p=a?at(Number(i.holdAt)>0?Number(i.holdAt):Math.max(c,l*.7),.2,l):c,h=Number(i.minVisible)>0?Number(i.minVisible):Ku,f=Number(i.maxWait)>0?Number(i.maxWait):Qu,g=a?at(Number(i.timeOffset)||0,0,p-.2):0,x=0,m=!1,d=!1,M=null,A=0,E=0,R=0,U=!1,N=!1,X=null,_=0,y=0,D=0,H=null,F=!1,I="",w=null,L=[],q={x:0,y:0,active:!1},O=()=>typeof performance<"u"&&typeof performance.now=="function"?performance.now():Date.now();function C(){let nt=t.parentElement||t,ht=Math.max(1,Math.round(nt.clientWidth||t.clientWidth||640)),ut=Math.max(1,Math.round(nt.clientHeight||t.clientHeight||360)),Rt=at(typeof window<"u"&&window.devicePixelRatio||1,1,2.5);return{cssWidth:ht,cssHeight:ut,dpr:Rt}}function V(){try{let{cssWidth:nt,cssHeight:ht,dpr:ut}=C();n.resize(nt,ht,ut)}catch(nt){typeof console<"u"&&console.error("[deepsea-intro] resize failed",nt)}}function k(nt){if(!(!nt||nt===I)){I=nt;try{o(I)}catch(ht){}}}function W(nt,ht=!1){if(!(X!=null||N)){if(X=R,_=y,ht){D=0,ct();return}try{D=Number(n.finish(nt))||aa}catch(ut){D=aa,typeof console<"u"&&console.error("[deepsea-intro] finish failed",ut)}D>.05||(D=aa)}}function et(){return!u||H==null?l:at(Math.max(c,Math.min(H,l)),c,l+Ju)}function ct(){if(!F){F=!0,U=!1,x&&cancelAnimationFrame(x),x=0;try{s()}catch(nt){typeof console<"u"&&console.error("[deepsea-intro] onEnd failed",nt)}}}function T(nt){if(N)return;let ht=Math.max(0,(nt-A)/1e3);if(y=ht,a?R=X==null?Math.min(g+ht,p):X+Math.max(0,ht-_):R=ht,E=R,X==null)if(a){let ut=M!=null,Rt=ht>=p;(ht>=f||ut&&Rt&&ht>=h)&&W(null)}else R>=et()&&W(null);try{n.render(R,q),k(n.getPhase(R))}catch(ut){typeof console<"u"&&console.error("[deepsea-intro] render failed",ut),ct();return}if(X!=null&&R>=X+D){ct();return}x=requestAnimationFrame(T)}function B(nt){if(N||!nt)return;let ht=t.getBoundingClientRect?t.getBoundingClientRect():null;ht&&(q={x:nt.clientX-ht.left,y:nt.clientY-ht.top,active:!0})}function z(){q={x:q.x,y:q.y,active:!1}}function rt(nt){N||!nt||(nt.key==="Escape"||nt.key==="Esc")&&(nt.preventDefault(),S())}function $(){typeof window>"u"||(window.addEventListener("pointermove",B,{passive:!0}),window.addEventListener("pointerdown",B,{passive:!0}),window.addEventListener("blur",z),window.addEventListener("keydown",rt),window.addEventListener("resize",V),typeof ResizeObserver=="function"&&t.parentElement&&(w=new ResizeObserver(V),w.observe(t.parentElement)))}function G(){if(!(typeof window>"u")&&(window.removeEventListener("pointermove",B),window.removeEventListener("pointerdown",B),window.removeEventListener("blur",z),window.removeEventListener("keydown",rt),window.removeEventListener("resize",V),w)){try{w.disconnect()}catch(nt){}w=null}}function j(){if(!(U||N)){if(U=!0,m=!0,A=O(),E=0,d&&(M=0),r){let nt=tc(e);try{V(),nc(n,nt),k(n.getPhase(nt))}catch(ht){typeof console<"u"&&console.error("[deepsea-intro] static render failed",ht)}if(a){d?ct():L.push(setTimeout(()=>{N||ct()},f*1e3));return}L.push(setTimeout(()=>{N||ct()},900));return}$(),V(),x=requestAnimationFrame(T)}}function ft(){if(H==null&&(H=Math.max(R,0)),!!a){if(!m){d=!0;return}if(r){ct();return}M==null&&(M=Math.max(0,(O()-A)/1e3))}}function S(){if(!(N||F)){if(r){ct();return}W(null,!0)}}function tt(){if(!N){N=!0,U=!1,x&&cancelAnimationFrame(x),x=0;for(let nt of L)clearTimeout(nt);L=[],G();try{n&&typeof n.dispose=="function"&&n.dispose()}catch(nt){}}}return{start:j,skip:S,finishLoading:ft,destroy:tt,getSeconds:()=>E,getPointer:()=>q,isRunning:()=>U,swapRenderer(nt){if(!(N||!nt)){try{n.destroy?.()}catch{}n=nt,V()}}}}var vi={width:24,height:18},rr="M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746V14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z";function ju(){return`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="18" viewBox="0 0 24 18" fill="none"><path d="${rr}" fill="#FFFFFF"/></svg>`}function td(){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(ju())}`}function sr(i=1200,t=7){let e=t>>>0||1,n=()=>(e=e*1664525+1013904223>>>0,e/4294967296),r=[];for(;r.length<i;)if(r.length%5!==0){let o=n()*Math.PI*2,a=Math.sqrt(n()),l=9.9+Math.cos(o)*7.4*a,c=9.4-Math.sin(o)*4.3*a;if(l<1.1||l>19.4||c<3.6||c>15.4)continue;r.push({x:l,y:c,edge:a>.92?1:0})}else{let o=n(),a=15.6+o*7.1,l=5.2-o*4.3+(n()-.5)*1.4;if(a>23.2||l<.5)continue;r.push({x:a,y:l,edge:1})}return r}function ed(i,t,e,n=12e3,r=7){let s=i&&i.data;if(!s||!t||!e)return sr(n,r);let o=t*e,a=new Float64Array(o),l=(f,g)=>{let x=f<0?0:f>=t?t-1:f,m=g<0?0:g>=e?e-1:g;return s[(m*t+x)*4+3]},c=0;for(let f=0;f<e;f+=1)for(let g=0;g<t;g+=1){let x=l(g,f);if(x>6){let m=(Math.abs(x-l(g+1,f))+Math.abs(x-l(g-1,f))+Math.abs(x-l(g,f+1))+Math.abs(x-l(g,f-1)))/255;c+=x/255*(1+Math.min(m,1)*.45)}a[f*t+g]=c}if(c<=0)return sr(n,r);let u=r>>>0||1,p=()=>(u=u*1664525+1013904223>>>0,u/4294967296),h=new Array(n);for(let f=0;f<n;f+=1){let g=p()*c,x=0,m=o-1;for(;x<m;){let R=x+m>>1;a[R]<g?x=R+1:m=R}let d=x%t,M=x/t|0,A=l(d,M),E=Math.abs(A-l(d+1,M))+Math.abs(A-l(d,M+1))>40?1:0;h[f]={x:(d+.5+(p()-.5))/t*vi.width,y:(M+.5+(p()-.5))/e*vi.height,edge:E}}return h}var Zr=null,lc="";async function cc(i={}){let t=i.count??12e3,e=i.seed??7,n=`${t}:${e}`;if(Zr&&lc===n)return Zr;let r=()=>({...vi,path:rr,source:"fallback",points:sr(t,e)});if(typeof document>"u"||typeof Image>"u")return r();try{let a=new Image;a.decoding="async";let l=new Promise((f,g)=>{a.onload=()=>f(),a.onerror=()=>g(new Error("whale svg failed to load"))});a.src=td(),await l;let c=document.createElement("canvas");c.width=480,c.height=360;let u=c.getContext("2d",{willReadFrequently:!0});if(!u)return r();u.clearRect(0,0,480,360),u.drawImage(a,0,0,480,360);let p=u.getImageData(0,0,480,360),h=ed(p,480,360,t,e);return Zr={...vi,path:rr,source:"svg",points:h},lc=n,Zr}catch{return r()}}function ie(i,t=64){if(typeof document>"u")return{width:t,height:t,color:i,isGlowSprite:!0};let e=document.createElement("canvas");e.width=t,e.height=t;let n=e.getContext("2d");if(!n)return{width:t,height:t,color:i,isGlowSprite:!0};let r=t/2,s=n.createRadialGradient(r,r,0,r,r,r);return s.addColorStop(0,i),s.addColorStop(.18,i),s.addColorStop(.42,la(i,.55)),s.addColorStop(.72,la(i,.12)),s.addColorStop(1,la(i,0)),n.fillStyle=s,n.fillRect(0,0,t,t),e}function la(i,t){let e=String(i||"").replace("#",""),n=e.length===3?e.replace(/(.)/g,"$1$1"):e,r=parseInt(n.slice(0,2),16)||0,s=parseInt(n.slice(2,4),16)||0,o=parseInt(n.slice(4,6),16)||0;return`rgba(${r}, ${s}, ${o}, ${t})`}var ca={"zh-CN":{"panel.title":"\u6DF1\u6D77\u5F00\u573A","panel.subtitle":"\u66FF\u6362 DSH \u542F\u52A8\u52A0\u8F7D\u9762\u677F\uFF1B\u5373\u4F7F\u5DE5\u4F5C\u533A\u5DF2\u5C31\u7EEA\uFF0C\u4E5F\u4F1A\u5B8C\u6574\u64AD\u653E\u52A8\u753B\u3002","panel.live":"\u5B9E\u65F6\u9884\u89C8","panel.still":"\u9759\u5E27","panel.liveHint":"\u79FB\u52A8\u6307\u9488\u53EF\u6270\u52A8\u7C92\u5B50\uFF1B\u8FD9\u91CC\u662F\u771F\u5B9E\u6E32\u67D3\u5668\uFF0C\u4E0D\u662F\u5F55\u50CF\u3002","panel.gallery":"\u6A21\u5F0F\u56FE\u5E93","panel.galleryHint":"4 \u4E2A\u539F\u7248\u30014 \u4E2A Signature \u91CD\u6784\u7248\u4E0E 4 \u4E2A Origin \u5168\u65B0\u521B\u4F5C\uFF1B\u52A8\u56FE\u5747\u6765\u81EA\u771F\u5B9E\u6E32\u67D3\u7684\u9010\u5E27\u5F55\u5236\u3002","panel.play":"\u64AD\u653E","panel.setDefault":"\u8BBE\u4E3A\u9ED8\u8BA4","panel.active":"\u9ED8\u8BA4\u6A21\u5F0F","panel.coldStart":"\u5F00\u673A\u52A8\u753B","panel.bootNote":"\u5F00\u673A\u52A8\u753B\u59CB\u7EC8\u5B8C\u6574\u64AD\u653E\u540E\u624D\u8FDB\u5165\u5DE5\u4F5C\u533A\uFF1B\u4EC5\u201C\u59CB\u7EC8\u5F00\u542F\u201D\u51CF\u5C11\u52A8\u6001\u6548\u679C\u65F6\u663E\u793A\u9759\u5E27\u3002","panel.reducedMotion":"\u51CF\u5C11\u52A8\u6001\u6548\u679C","panel.reducedAuto":"\u8DDF\u968F\u7CFB\u7EDF","panel.reducedOn":"\u59CB\u7EC8\u5F00\u542F","panel.reducedOff":"\u59CB\u7EC8\u5173\u95ED","panel.density":"\u7C92\u5B50\u5BC6\u5EA6","panel.skipHint":"\u52A0\u8F7D\u4E2D\u6309 Esc \u6216\u70B9\u51FB\u4EFB\u610F\u4F4D\u7F6E\u53EF\u8DF3\u8FC7\uFF1B\u8DF3\u8FC7\u540E\u76F4\u63A5\u8FDB\u5165\u5DE5\u4F5C\u533A\u3002","panel.previewUnavailable":"\u52A8\u56FE\u5C1A\u672A\u751F\u6210","panel.previewUnavailableHint":"\u8FD0\u884C pnpm preview:capture \u751F\u6210\u771F\u5B9E\u5F55\u5236\u3002","panel.mode":"\u6A21\u5F0F","palette.title":"\u52A8\u753B\u8C03\u8272\u76D8","palette.hint":"\u4E3A\u5F53\u524D\u52A8\u753B\u9009\u62E9\u9884\u8BBE\uFF0C\u6216\u81EA\u5B9A\u4E49\u56DB\u4E2A\u8272\u53F7\uFF1B\u9884\u89C8\u3001\u542F\u52A8\u4E0E\u624B\u52A8\u64AD\u653E\u5171\u7528\u3002","palette.presets":"\u8C03\u8272\u76D8\u9884\u8BBE","palette.custom":"\u81EA\u5B9A\u4E49","palette.customColors":"\u81EA\u5B9A\u4E49\u8272\u53F7","palette.colorPicker":"\u989C\u8272\u9009\u62E9\u5668","palette.hexHint":"\u8F93\u5165 #RGB \u6216 #RRGGBB\uFF0C\u6309 Enter \u6216\u5931\u7126\u63D0\u4EA4\uFF1B\u975E\u6CD5\u503C\u4F1A\u81EA\u52A8\u6062\u590D\u3002","palette.reset":"\u91CD\u7F6E\u5F53\u524D\u52A8\u753B\u539F\u8272","palette.preset.original":"\u539F\u8272","palette.preset.ocean":"\u6D77\u6D0B","palette.preset.violet":"\u7D2B\u7F57\u5170","palette.preset.sunset":"\u843D\u65E5","palette.preset.forest":"\u68EE\u6797","palette.preset.candy":"\u7CD6\u679C","palette.preset.mono":"\u5355\u8272","palette.slot.background":"\u80CC\u666F","palette.slot.primary":"\u4E3B\u8272","palette.slot.secondary":"\u8F85\u8272","palette.slot.accent":"\u5F3A\u8C03\u8272","overlay.skip":"\u8DF3\u8FC7 \xB7 Esc","overlay.loading":"\u6B63\u5728\u4E0B\u6F5C\u2026","boot.phase":"\u6B63\u5728\u5524\u9192\u5DE5\u4F5C\u533A","boot.waking":"\u5DE5\u4F5C\u533A\u5373\u5C06\u5C31\u7EEA\u2026","overlay.hint":"\u6309 Esc \u6216\u70B9\u51FB\u8DF3\u8FC7","overlay.phase":"\u9636\u6BB5"},en:{"panel.title":"Deep-sea intro","panel.subtitle":"Replaces the DSH boot panel and plays the full opening, even after the workspace is ready.","panel.live":"Live preview","panel.still":"Still frame","panel.liveHint":"Move the pointer to disturb the particles; this is the real renderer, not a recording.","panel.gallery":"Demo recordings","panel.galleryHint":"Four classics, four Signature reimaginings and four original Origin creations, captured frame by frame from the real renderers.","panel.play":"Play","panel.setDefault":"Set default","panel.active":"Default","panel.coldStart":"Launch animation","panel.bootNote":"The launch opening always plays in full before revealing the workspace. A static poster is used only when reduced motion is explicitly always on.","panel.reducedMotion":"Reduced motion","panel.reducedAuto":"Follow system","panel.reducedOn":"Always on","panel.reducedOff":"Always off","panel.density":"Particle density","panel.skipHint":"During launch, Esc or click skips straight into the workspace.","panel.previewUnavailable":"Recording not captured yet","panel.previewUnavailableHint":"Run pnpm preview:capture to record the real render.","panel.mode":"Mode","palette.title":"Animation palette","palette.hint":"Choose a preset or four custom colours for this animation, shared by preview, launch and manual playback.","palette.presets":"Palette presets","palette.custom":"Custom","palette.customColors":"Custom colours","palette.colorPicker":"colour picker","palette.hexHint":"Enter #RGB or #RRGGBB, then press Enter or leave the field. Invalid values are restored.","palette.reset":"Reset this animation to its original colours","palette.preset.original":"Original","palette.preset.ocean":"Ocean","palette.preset.violet":"Violet","palette.preset.sunset":"Sunset","palette.preset.forest":"Forest","palette.preset.candy":"Candy","palette.preset.mono":"Mono","palette.slot.background":"Background","palette.slot.primary":"Primary","palette.slot.secondary":"Secondary","palette.slot.accent":"Accent","overlay.skip":"Skip \xB7 Esc","overlay.loading":"Descending\u2026","boot.phase":"Waking the workspace","boot.waking":"Workspace almost ready\u2026","overlay.hint":"Esc or click to skip","overlay.phase":"Phase"}};function hc(){try{let i=typeof document<"u"&&document.documentElement.lang||"";return i?i.toLowerCase().startsWith("zh")?"zh-CN":"en":(typeof navigator<"u"&&navigator.language||"").toLowerCase().startsWith("zh")?"zh-CN":"en"}catch{return"zh-CN"}}function nd(i,t=hc()){return(ca[t]||ca["zh-CN"])[i]??ca.en[i]??i}function uc(i){let t=i||hc();return e=>nd(e,t)}var Pc=0,ka=1,Dc=2;var Ha=1,Lc=2,hn=3,Sn=0,Le=1,Oe=2,An=0,ri=1,Ye=2,Va=3,Ga=4,Uc=5,Hn=100,Nc=101,Fc=102,Oc=103,Bc=104,zc=200,kc=201,Hc=202,Vc=203,gs=204,xs=205,Gc=206,Wc=207,Xc=208,qc=209,Yc=210,Zc=211,$c=212,Jc=213,Kc=214,ks=0,Hs=1,Vs=2,si=3,Gs=4,Ws=5,Xs=6,qs=7,Wa=0,Qc=1,jc=2,Cn=0,th=1,eh=2,nh=3,ih=4,rh=5,sh=6,oh=7;var Xa=300,ci=301,hi=302,Ys=303,Zs=304,Ar=306,_s=1e3,kn=1001,ys=1002,Ke=1003,ah=1004;var Cr=1005;var rn=1006,$s=1007;var qn=1008;var un=1009,qa=1010,Ya=1011,ki=1012,Js=1013,Yn=1014,dn=1015,Hi=1016,Ks=1017,Qs=1018,Vi=1020,Za=35902,$a=35899,Ja=1021,Ka=1022,Qe=1023,Ui=1026,Gi=1027,Qa=1028,js=1029,ja=1030,to=1031;var eo=1033,Rr=33776,Ir=33777,Pr=33778,Dr=33779,no=35840,io=35841,ro=35842,so=35843,oo=36196,ao=37492,lo=37496,co=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,xo=37815,_o=37816,yo=37817,vo=37818,Mo=37819,So=37820,bo=37821,Eo=36492,wo=36494,To=36495,Ao=36283,Co=36284,Ro=36285,Io=36286;var ur=2300,vs=2301,ms=2302,La=2400,Ua=2401,Na=2402;var lh=3200,ch=3201;var hh=0,uh=1,Rn="",Ve="srgb",oi="srgb-linear",dr="linear",oe="srgb";var ni=7680;var Fa=519,dh=512,fh=513,ph=514,tl=515,mh=516,gh=517,xh=518,_h=519,Oa=35044;var el="300 es",nn=2e3,fr=2001;var bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ha=Math.PI/180,Ms=180/Math.PI;function Lr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function id(i,t){return(i%t+t)%t}function ua(i,t,e){return(1-e)*i+e*t}function or(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],p=n[r+3],h=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(p!==x||l!==h||c!==f||u!==g){let m=1-a,d=l*h+c*f+u*g+p*x,M=d>=0?1:-1,A=1-d*d;if(A>Number.EPSILON){let R=Math.sqrt(A),U=Math.atan2(R,d*M);m=Math.sin(m*U)/R,a=Math.sin(a*U)/R}let E=a*M;if(l=l*m+h*E,c=c*m+f*E,u=u*m+g*E,p=p*m+x*E,m===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=R,c*=R,u*=R,p*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],p=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*p+l*f-c*h,t[e+1]=l*g+u*h+c*p-a*f,t[e+2]=c*g+u*f+a*h-l*p,t[e+3]=u*g-a*p-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),p=a(s/2),h=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"YXZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"ZXY":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"ZYX":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"YZX":this._x=h*u*p+c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p-h*f*g;break;case"XZY":this._x=h*u*p-c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],p=e[10],h=n+a+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*r+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),p=Math.sin((1-e)*u)/c,h=Math.sin(e*u)/c;return this._w=o*p+this._w*h,this._x=n*p+this._x*h,this._y=r*p+this._y*h,this._z=s*p+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),p=2*(s*n-o*e);return this.x=e+l*c+o*p-a*u,this.y=n+l*u+a*c-s*p,this.z=r+l*p+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return da.copy(this).projectOnVector(t),this.sub(da)}reflect(t){return this.sub(da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new Q,dc=new En,qt=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],f=n[5],g=n[8],x=r[0],m=r[3],d=r[6],M=r[1],A=r[4],E=r[7],R=r[2],U=r[5],N=r[8];return s[0]=o*x+a*M+l*R,s[3]=o*m+a*A+l*U,s[6]=o*d+a*E+l*N,s[1]=c*x+u*M+p*R,s[4]=c*m+u*A+p*U,s[7]=c*d+u*E+p*N,s[2]=h*x+f*M+g*R,s[5]=h*m+f*A+g*U,s[8]=h*d+f*E+g*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=u*o-a*c,h=a*l-u*s,f=c*s-o*l,g=e*p+n*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=p*x,t[1]=(r*c-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=h*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new qt;function nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){let i=pr("canvas");return i.style.display="block",i}var fc={};function Ni(i){i in fc||(fc[i]=!0,console.warn(i))}function vh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var pc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){let i={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oe&&(r.r=Mn(r.r),r.g=Mn(r.g),r.b=Mn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rn?dr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ni("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ni("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[oi]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var te=rd();function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Li(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,Ss=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=pr("canvas")),Mi.width=t.width,Mi.height=t.height;let r=Mi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mn(e[n]/255)*255):e[n]=Mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sd=0,Fi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pa(r[o].image)):s.push(pa(r[o]))}else s=pa(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ss.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var od=0,ma=new Q,We=class i extends bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,r=kn,s=rn,o=qn,a=Qe,l=un,c=i.DEFAULT_ANISOTROPY,u=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Lr(),this.name="",this.source=new Fi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case ys:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case ys:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Xa;We.DEFAULT_ANISOTROPY=1;var ge=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],p=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,E=(f+1)/2,R=(d+1)/2,U=(u+h)/4,N=(p+x)/4,X=(g+m)/4;return A>E&&A>R?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=U/n,s=N/n):E>R?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=U/r,s=X/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=N/s,r=X/s),this.set(n,r,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(p-x)*(p-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(p-x)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bs=class extends bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new We(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Fi(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends bs{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},mr=class extends We{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Es=class extends We{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,je):je.fromBufferAttribute(s,o),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),Jr.subVectors(this.max,ar),Si.subVectors(t.a,ar),bi.subVectors(t.b,ar),Ei.subVectors(t.c,ar),Ln.subVectors(bi,Si),Un.subVectors(Ei,bi),Qn.subVectors(Si,Ei);let e=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-Qn.z,Qn.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,Qn.z,0,-Qn.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-Qn.y,Qn.x,0];return!ga(e,Si,bi,Ei,Jr)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,Si,bi,Ei,Jr))?!1:(Kr.crossVectors(Ln,Un),e=[Kr.x,Kr.y,Kr.z],ga(e,Si,bi,Ei,Jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gn=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],je=new Q,$r=new Vn,Si=new Q,bi=new Q,Ei=new Q,Ln=new Q,Un=new Q,Qn=new Q,ar=new Q,Jr=new Q,Kr=new Q,jn=new Q;function ga(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){jn.fromArray(i,s);let a=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),l=t.dot(jn),c=e.dot(jn),u=n.dot(jn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ad=new Vn,lr=new Q,xa=new Q,Fe=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ad.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(lr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(xa)),this.expandByPoint(lr.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xn=new Q,_a=new Q,Qr=new Q,Nn=new Q,ya=new Q,jr=new Q,va=new Q,gr=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){_a.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(_a);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Qr),a=Nn.dot(this.direction),l=-Nn.dot(Qr),c=Nn.lengthSq(),u=Math.abs(1-o*o),p,h,f,g;if(u>0)if(p=o*l-a,h=o*a-l,g=s*u,p>=0)if(h>=-g)if(h<=g){let x=1/u;p*=x,h*=x,f=p*(p+o*h+2*a)+h*(o*p+h+2*l)+c}else h=s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*l)+c;else h=-s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*l)+c;else h<=-g?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-l),s),f=-p*p+h*(h+2*l)+c):h<=g?(p=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-l),s),f=-p*p+h*(h+2*l)+c);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(_a).addScaledVector(Qr,h),f}intersectSphere(t,e){xn.subVectors(t.center,this.origin);let n=xn.dot(this.direction),r=xn.dot(xn)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,r=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,r=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(a=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,r,s){ya.subVectors(e,t),jr.subVectors(n,t),va.crossVectors(ya,jr);let o=this.direction.dot(va),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,t);let l=a*this.direction.dot(jr.crossVectors(Nn,jr));if(l<0)return null;let c=a*this.direction.dot(ya.cross(Nn));if(c<0||l+c>o)return null;let u=-a*Nn.dot(va);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,r,s,o,a,l,c,u,p,h,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,p,h,f,g,x,m)}set(t,e,n,r,s,o,a,l,c,u,p,h,f,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/wi.setFromMatrixColumn(t,0).length(),s=1/wi.setFromMatrixColumn(t,1).length(),o=1/wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){let h=o*u,f=o*p,g=a*u,x=a*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=f+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*p,g=c*u,x=c*p;e[0]=h+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*p,g=c*u,x=c*p;e[0]=h-x*a,e[4]=-o*p,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*p,g=a*u,x=a*p;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+x,e[1]=l*p,e[5]=x*c+h,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-h*p,e[8]=g*p+f,e[1]=p,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*p+g,e[10]=h-x*p}else if(t.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=h*p+x,e[5]=o*u,e[9]=f*p-g,e[2]=g*p-f,e[6]=a*u,e[10]=x*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,cd)}lookAt(t,e,n){let r=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Fn.crossVectors(n,ke),Fn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Fn.crossVectors(n,ke)),Fn.normalize(),ts.crossVectors(ke,Fn),r[0]=Fn.x,r[4]=ts.x,r[8]=ke.x,r[1]=Fn.y,r[5]=ts.y,r[9]=ke.y,r[2]=Fn.z,r[6]=ts.z,r[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],M=n[3],A=n[7],E=n[11],R=n[15],U=r[0],N=r[4],X=r[8],_=r[12],y=r[1],D=r[5],H=r[9],F=r[13],I=r[2],w=r[6],L=r[10],q=r[14],O=r[3],C=r[7],V=r[11],k=r[15];return s[0]=o*U+a*y+l*I+c*O,s[4]=o*N+a*D+l*w+c*C,s[8]=o*X+a*H+l*L+c*V,s[12]=o*_+a*F+l*q+c*k,s[1]=u*U+p*y+h*I+f*O,s[5]=u*N+p*D+h*w+f*C,s[9]=u*X+p*H+h*L+f*V,s[13]=u*_+p*F+h*q+f*k,s[2]=g*U+x*y+m*I+d*O,s[6]=g*N+x*D+m*w+d*C,s[10]=g*X+x*H+m*L+d*V,s[14]=g*_+x*F+m*q+d*k,s[3]=M*U+A*y+E*I+R*O,s[7]=M*N+A*D+E*w+R*C,s[11]=M*X+A*H+E*L+R*V,s[15]=M*_+A*F+E*q+R*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],p=t[6],h=t[10],f=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+s*l*p-r*c*p-s*a*h+n*c*h+r*a*f-n*l*f)+x*(+e*l*f-e*c*h+s*o*h-r*o*f+r*c*u-s*l*u)+m*(+e*c*p-e*a*f-s*o*p+n*o*f+s*a*u-n*c*u)+d*(-r*a*u-e*l*p+e*a*h+r*o*p-n*o*h+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],p=t[9],h=t[10],f=t[11],g=t[12],x=t[13],m=t[14],d=t[15],M=p*m*c-x*h*c+x*l*f-a*m*f-p*l*d+a*h*d,A=g*h*c-u*m*c-g*l*f+o*m*f+u*l*d-o*h*d,E=u*x*c-g*p*c+g*a*f-o*x*f-u*a*d+o*p*d,R=g*p*l-u*x*l-g*a*h+o*x*h+u*a*m-o*p*m,U=e*M+n*A+r*E+s*R;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/U;return t[0]=M*N,t[1]=(x*h*s-p*m*s-x*r*f+n*m*f+p*r*d-n*h*d)*N,t[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*d+n*l*d)*N,t[3]=(p*l*s-a*h*s-p*r*c+n*h*c+a*r*f-n*l*f)*N,t[4]=A*N,t[5]=(u*m*s-g*h*s+g*r*f-e*m*f-u*r*d+e*h*d)*N,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*d-e*l*d)*N,t[7]=(o*h*s-u*l*s+u*r*c-e*h*c-o*r*f+e*l*f)*N,t[8]=E*N,t[9]=(g*p*s-u*x*s-g*n*f+e*x*f+u*n*d-e*p*d)*N,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*d+e*a*d)*N,t[11]=(u*a*s-o*p*s-u*n*c+e*p*c+o*n*f-e*a*f)*N,t[12]=R*N,t[13]=(u*x*r-g*p*r+g*n*h-e*x*h-u*n*m+e*p*m)*N,t[14]=(g*a*r-o*x*r-g*n*l+e*x*l+o*n*m-e*a*m)*N,t[15]=(o*p*r-u*a*r+u*n*l-e*p*l-o*n*h+e*a*h)*N,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,p=a+a,h=s*c,f=s*u,g=s*p,x=o*u,m=o*p,d=a*p,M=l*c,A=l*u,E=l*p,R=n.x,U=n.y,N=n.z;return r[0]=(1-(x+d))*R,r[1]=(f+E)*R,r[2]=(g-A)*R,r[3]=0,r[4]=(f-E)*U,r[5]=(1-(h+d))*U,r[6]=(m+M)*U,r[7]=0,r[8]=(g+A)*N,r[9]=(m-M)*N,r[10]=(1-(h+x))*N,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=wi.set(r[0],r[1],r[2]).length(),o=wi.set(r[4],r[5],r[6]).length(),a=wi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],tn.copy(this);let c=1/s,u=1/o,p=1/a;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=u,tn.elements[5]*=u,tn.elements[6]*=u,tn.elements[8]*=p,tn.elements[9]*=p,tn.elements[10]*=p,e.setFromRotationMatrix(tn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=nn,l=!1){let c=this.elements,u=2*s/(e-t),p=2*s/(n-r),h=(e+t)/(e-t),f=(n+r)/(n-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===nn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===fr)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=nn,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-r),h=-(e+t)/(e-t),f=-(n+r)/(n-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===nn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===fr)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wi=new Q,tn=new ve,ld=new Q(0,0,0),cd=new Q(1,1,1),Fn=new Q,ts=new Q,ke=new Q,gc=new ve,xc=new En,cn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],p=r[2],h=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hd=0,_c=new Q,Ti=new En,_n=new ve,es=new Q,cr=new Q,ud=new Q,dd=new En,yc=new Q(1,0,0),vc=new Q(0,1,0),Mc=new Q(0,0,1),Sc={type:"added"},fd={type:"removed"},Ai={type:"childadded",child:null},Ma={type:"childremoved",child:null},Xe=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new cn,n=new En,r=new Q(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ve},normalMatrix:{value:new qt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.multiply(Ti),this}rotateOnWorldAxis(t,e){return Ti.setFromAxisAngle(t,e),this.quaternion.premultiply(Ti),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(Mc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(Mc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?es.copy(t):es.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(cr,es,this.up):_n.lookAt(es,cr,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),Ti.setFromRotationMatrix(_n),this.quaternion.premultiply(Ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),p=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Xe.DEFAULT_UP=new Q(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var en=new Q,yn=new Q,Sa=new Q,vn=new Q,Ci=new Q,Ri=new Q,bc=new Q,ba=new Q,Ea=new Q,wa=new Q,Ta=new ge,Aa=new ge,Ca=new ge,zn=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),en.subVectors(t,e),r.cross(en);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){en.subVectors(r,e),yn.subVectors(n,e),Sa.subVectors(t,e);let o=en.dot(en),a=en.dot(yn),l=en.dot(Sa),c=yn.dot(yn),u=yn.dot(Sa),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;let h=1/p,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vn.x),l.addScaledVector(o,vn.y),l.addScaledVector(a,vn.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ta.setScalar(0),Aa.setScalar(0),Ca.setScalar(0),Ta.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ta,s.x),o.addScaledVector(Aa,s.y),o.addScaledVector(Ca,s.z),o}static isFrontFacing(t,e,n,r){return en.subVectors(n,e),yn.subVectors(t,e),en.cross(yn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),en.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Ci.subVectors(r,n),Ri.subVectors(s,n),ba.subVectors(t,n);let l=Ci.dot(ba),c=Ri.dot(ba);if(l<=0&&c<=0)return e.copy(n);Ea.subVectors(t,r);let u=Ci.dot(Ea),p=Ri.dot(Ea);if(u>=0&&p<=u)return e.copy(r);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Ci,o);wa.subVectors(t,s);let f=Ci.dot(wa),g=Ri.dot(wa);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ri,a);let m=u*g-f*p;if(m<=0&&p-u>=0&&f-g>=0)return bc.subVectors(s,r),a=(p-u)/(p-u+(f-g)),e.copy(r).addScaledVector(bc,a);let d=1/(m+x+h);return o=x*d,a=h*d,e.copy(n).addScaledVector(Ci,o).addScaledVector(Ri,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=te.workingColorSpace){if(t=id(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ra(o,s,t+1/3),this.g=Ra(o,s,t),this.b=Ra(o,s,t-1/3)}return te.colorSpaceToWorking(this,r),this}setStyle(t,e=Ve){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return te.workingToColorSpace(Ce.copy(this),t),Math.round(Qt(Ce.r*255,0,255))*65536+Math.round(Qt(Ce.g*255,0,255))*256+Math.round(Qt(Ce.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ce.copy(this),e);let n=Ce.r,r=Ce.g,s=Ce.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=u<=.5?p/(o+a):p/(2-o-a),o){case n:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-n)/p+2;break;case s:l=(n-r)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ve){te.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,r=Ce.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(ns);let n=ua(On.h,ns.h,e),r=ua(On.s,ns.s,e),s=ua(On.l,ns.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Wt;Wt.NAMES=Mh;var pd=0,Gn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Lr(),this.name="",this.type="Material",this.blending=ri,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gs,this.blendDst=xs,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ri&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gs&&(n.blendSrc=this.blendSrc),this.blendDst!==xs&&(n.blendDst=this.blendDst),this.blendEquation!==Hn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wn=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new Q,is=new Jt,md=0,ne=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:md++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oa,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)is.fromBufferAttribute(this,e),is.applyMatrix3(t),this.setXY(e,is.x,is.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=or(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=or(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=or(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=or(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=or(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),r=Ne(r,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oa&&(t.usage=this.usage),t}};var _r=class extends ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var yr=class extends ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},gd=0,Je=new ve,Ia=new Xe,Ii=new Q,He=new Vn,hr=new Vn,Ee=new Q,we=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nl(t)?yr:_r)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];He.setFromBufferAttribute(s),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(He.min,hr.min),He.expandByPoint(Ee),Ee.addVectors(He.max,hr.max),He.expandByPoint(Ee)):(He.expandByPoint(hr.min),He.expandByPoint(hr.max))}He.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ee.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ee));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ee.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(t,c),Ee.add(Ii)),r=Math.max(r,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ne(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let X=0;X<n.count;X++)a[X]=new Q,l[X]=new Q;let c=new Q,u=new Q,p=new Q,h=new Jt,f=new Jt,g=new Jt,x=new Q,m=new Q;function d(X,_,y){c.fromBufferAttribute(n,X),u.fromBufferAttribute(n,_),p.fromBufferAttribute(n,y),h.fromBufferAttribute(s,X),f.fromBufferAttribute(s,_),g.fromBufferAttribute(s,y),u.sub(c),p.sub(c),f.sub(h),g.sub(h);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(p,-f.y).multiplyScalar(D),m.copy(p).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),a[X].add(x),a[_].add(x),a[y].add(x),l[X].add(m),l[_].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let X=0,_=M.length;X<_;++X){let y=M[X],D=y.start,H=y.count;for(let F=D,I=D+H;F<I;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let A=new Q,E=new Q,R=new Q,U=new Q;function N(X){R.fromBufferAttribute(r,X),U.copy(R);let _=a[X];A.copy(_),A.sub(R.multiplyScalar(R.dot(_))).normalize(),E.crossVectors(U,_);let D=E.dot(l[X])<0?-1:1;o.setXYZW(X,A.x,A.y,A.z,D)}for(let X=0,_=M.length;X<_;++X){let y=M[X],D=y.start,H=y.count;for(let F=D,I=D+H;F<I;F+=3)N(t.getX(F+0)),N(t.getX(F+1)),N(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new Q,s=new Q,o=new Q,a=new Q,l=new Q,c=new Q,u=new Q,p=new Q;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)r.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,p=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let d=0;d<u;d++)h[g++]=c[f++]}return new ne(h,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,p=c.length;u<p;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let f=c[p];u.push(f.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],p=s[c];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ec=new ve,ti=new gr,rs=new Fe,wc=new Q,ss=new Q,os=new Q,as=new Q,Pa=new Q,ls=new Q,Tc=new Q,cs=new Q,Re=class extends Xe{constructor(t=new we,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ls.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],p=s[l];u!==0&&(Pa.fromBufferAttribute(p,t),o?ls.addScaledVector(Pa,u):ls.addScaledVector(Pa.sub(e),u))}e.add(ls)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(s),ti.copy(t.ray).recast(t.near),!(rs.containsPoint(ti.origin)===!1&&(ti.intersectSphere(rs,wc)===null||ti.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(Ec.copy(s).invert(),ti.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,R=A;E<R;E+=3){let U=a.getX(E),N=a.getX(E+1),X=a.getX(E+2);r=hs(this,d,t,n,c,u,p,U,N,X),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let M=a.getX(m),A=a.getX(m+1),E=a.getX(m+2);r=hs(this,o,t,n,c,u,p,M,A,E),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],M=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,R=A;E<R;E+=3){let U=E,N=E+1,X=E+2;r=hs(this,d,t,n,c,u,p,U,N,X),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let M=m,A=m+1,E=m+2;r=hs(this,o,t,n,c,u,p,M,A,E),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function xd(i,t,e,n,r,s,o,a){let l;if(t.side===Le?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===Sn,a),l===null)return null;cs.copy(a),cs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cs);return c<e.near||c>e.far?null:{distance:c,point:cs.clone(),object:i}}function hs(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,ss),i.getVertexPosition(l,os),i.getVertexPosition(c,as);let u=xd(i,t,e,n,ss,os,as,Tc);if(u){let p=new Q;zn.getBarycoord(Tc,ss,os,as,p),r&&(u.uv=zn.getInterpolatedAttribute(r,a,l,c,p,new Jt)),s&&(u.uv1=zn.getInterpolatedAttribute(s,a,l,c,p,new Jt)),o&&(u.normal=zn.getInterpolatedAttribute(o,a,l,c,p,new Q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new Q,materialIndex:0};zn.getNormal(ss,os,as,h.normal),u.face=h,u.barycoord=p}return u}var Oi=class i extends we{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],p=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(p,2));function g(x,m,d,M,A,E,R,U,N,X,_){let y=E/N,D=R/X,H=E/2,F=R/2,I=U/2,w=N+1,L=X+1,q=0,O=0,C=new Q;for(let V=0;V<L;V++){let k=V*D-F;for(let W=0;W<w;W++){let et=W*y-H;C[x]=et*M,C[m]=k*A,C[d]=I,c.push(C.x,C.y,C.z),C[x]=0,C[m]=0,C[d]=U>0?1:-1,u.push(C.x,C.y,C.z),p.push(W/N),p.push(1-V/X),q+=1}}for(let V=0;V<X;V++)for(let k=0;k<N;k++){let W=h+k+w*V,et=h+k+w*(V+1),ct=h+(k+1)+w*(V+1),T=h+(k+1)+w*V;l.push(W,et,T),l.push(et,ct,T),O+=6}a.addGroup(f,O,_),f+=O,h+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=ui(i[e]);for(let r in n)t[r]=n[r]}return t}function _d(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function il(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Sh={clone:ui,merge:Ie},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ui(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bn=new Q,Ac=new Jt,Cc=new Jt,ye=class extends vr{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Cc),e.subVectors(Cc,Ac)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ha*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pi=-90,Di=1,ws=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ye(Pi,Di,t,e);r.layers=this.layers,this.add(r);let s=new ye(Pi,Di,t,e);s.layers=this.layers,this.add(s);let o=new ye(Pi,Di,t,e);o.layers=this.layers,this.add(o);let a=new ye(Pi,Di,t,e);a.layers=this.layers,this.add(a);let l=new ye(Pi,Di,t,e);l.layers=this.layers,this.add(l);let c=new ye(Pi,Di,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(p,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Mr=class extends We{constructor(t=[],e=ci,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ts=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Mr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Oi(5,5,5),s=new Te({name:"CubemapFromEquirect",uniforms:ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:An});s.uniforms.tEquirect.value=e;let o=new Re(r,s),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=rn),new ws(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},ii=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Md={type:"move"},Bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Tn=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Da=new Q,Sd=new Q,bd=new qt,an=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Da.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Da),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bd.getNormalMatrix(t),r=this.coplanarPoint(Da).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ei=new Fe,Ed=new Jt(.5,.5),us=new Q,Sr=class{constructor(t=new an,e=new an,n=new an,r=new an,s=new an,o=new an){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],p=s[5],h=s[6],f=s[7],g=s[8],x=s[9],m=s[10],d=s[11],M=s[12],A=s[13],E=s[14],R=s[15];if(r[0].setComponents(c-o,f-u,d-g,R-M).normalize(),r[1].setComponents(c+o,f+u,d+g,R+M).normalize(),r[2].setComponents(c+a,f+p,d+x,R+A).normalize(),r[3].setComponents(c-a,f-p,d-x,R-A).normalize(),n)r[4].setComponents(l,h,m,E).normalize(),r[5].setComponents(c-l,f-h,d-m,R-E).normalize();else if(r[4].setComponents(c-l,f-h,d-m,R-E).normalize(),e===nn)r[5].setComponents(c+l,f+h,d+m,R+E).normalize();else if(e===fr)r[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){ei.center.set(0,0,0);let e=Ed.distanceTo(t.center);return ei.radius=.7071067811865476+e,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(us.x=r.normal.x>0?t.max.x:t.min.x,us.y=r.normal.y>0?t.max.y:t.min.y,us.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(us)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zi=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rc=new ve,Ba=new gr,ds=new Fe,fs=new Q,sn=class extends Xe{constructor(t=new we,e=new zi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(r),ds.radius+=s,t.ray.intersectsSphere(ds)===!1)return;Rc.copy(r).invert(),Ba.copy(t.ray).applyMatrix4(Rc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);fs.fromBufferAttribute(p,m),Ic(fs,m,l,r,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let g=h,x=f;g<x;g++)fs.fromBufferAttribute(p,g),Ic(fs,g,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ic(i,t,e,n,r,s,o){let a=Ba.distanceSqToPoint(i);if(a<e){let l=new Q;Ba.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var br=class extends We{constructor(t,e,n=Yn,r,s,o,a=Ke,l=Ke,c,u=Ui,p=1){if(u!==Ui&&u!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Er=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wr=class i extends we{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,p=t/a,h=e/l,f=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let M=d*h-o;for(let A=0;A<c;A++){let E=A*p-s;g.push(E,-M,0),x.push(0,0,1),m.push(A/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){let A=M+c*d,E=M+c*(d+1),R=M+1+c*(d+1),U=M+1+c*d;f.push(A,E,U),f.push(E,R,U)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ai=class i extends we{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],p=t,h=(e-t)/r,f=new Q,g=new Jt;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let d=s+m/n*o;f.x=p*Math.cos(d),f.y=p*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}p+=h}for(let x=0;x<r;x++){let m=x*(n+1);for(let d=0;d<n;d++){let M=d+m,A=M,E=M+n+1,R=M+n+2,U=M+1;a.push(A,E,U),a.push(E,R,U)}}this.setIndex(a),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var As=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cs=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var li=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rs=class extends li{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:La,endingEnd:La}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ua:s=t,a=2*e-n;break;case Na:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ua:o=t,l=2*n-e;break;case Na:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(r-e),x=g*g,m=x*g,d=-h*m+2*h*x-h*g,M=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,A=(-1-f)*m+(1.5+f)*x+.5*g,E=f*m-f*x;for(let R=0;R!==a;++R)s[R]=d*o[u+R]+M*o[c+R]+A*o[l+R]+E*o[p+R];return s}},Is=class extends li{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(r-e),p=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*p+o[l+h]*u;return s}},Ps=class extends li{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},qe=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ps(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Is(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rs(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case vs:e=this.InterpolantFactoryMethodLinear;break;case ms:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return ms}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&wd(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ms,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let p=a*n,h=p-n,f=p+n;for(let g=0;g!==n;++g){let x=e[p+g];if(x!==e[h+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[p+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};qe.prototype.ValueTypeName="";qe.prototype.TimeBufferType=Float32Array;qe.prototype.ValueBufferType=Float32Array;qe.prototype.DefaultInterpolation=vs;var Wn=class extends qe{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=ur;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends qe{constructor(t,e,n,r){super(t,e,n,r)}};Ds.prototype.ValueTypeName="color";var Ls=class extends qe{constructor(t,e,n,r){super(t,e,n,r)}};Ls.prototype.ValueTypeName="number";var Us=class extends li{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)En.slerpFlat(s,0,o,c-a,o,c,l);return s}},Tr=class extends qe{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Us(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends qe{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=ur;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends qe{constructor(t,e,n,r){super(t,e,n,r)}};Ns.prototype.ValueTypeName="vector";var Fs=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bh=new Fs,Os=class{constructor(t){this.manager=t!==void 0?t:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends vr{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zs=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var rl="\\[\\]\\.:\\/",Td=new RegExp("["+rl+"]","g"),sl="[^"+rl+"]",Ad="[^"+rl.replace("\\.","")+"]",Cd=/((?:WC+[\/:])*)/.source.replace("WC",sl),Rd=/(WCOD+)?/.source.replace("WCOD",Ad),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),Dd=new RegExp("^"+Cd+Rd+Id+Pd+"$"),Ld=["material","materials","bones","map"],za=class{constructor(t,e,n){let r=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(t){let e=Dd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ld.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=za;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);function ol(i,t,e,n){let r=Ud(n);switch(e){case Ja:return i*t;case Qa:return i*t/r.components*r.byteLength;case js:return i*t/r.components*r.byteLength;case ja:return i*t*2/r.components*r.byteLength;case to:return i*t*2/r.components*r.byteLength;case Ka:return i*t*3/r.components*r.byteLength;case Qe:return i*t*4/r.components*r.byteLength;case eo:return i*t*4/r.components*r.byteLength;case Rr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:case so:return Math.max(i,16)*Math.max(t,8)/4;case no:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Eo:case wo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ao:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ud(i){switch(i){case un:case qa:return{byteLength:1,components:1};case ki:case Ya:case Hi:return{byteLength:2,components:1};case Ks:case Qs:return{byteLength:2,components:4};case Yn:case Js:case dn:return{byteLength:4,components:1};case Za:case $a:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Yh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Fd(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,u);else{p.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<p.length;f++){let g=p[h],x=p[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,p[h]=x)}p.length=h+1;for(let f=0,g=p.length;f<g;f++){let x=p[f];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,af=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,lf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",mf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_f=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,If=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Df=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ff=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Of=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ep=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,nm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,im=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,om=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,lm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,um=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,gm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:Od,alphahash_pars_fragment:Bd,alphamap_fragment:zd,alphamap_pars_fragment:kd,alphatest_fragment:Hd,alphatest_pars_fragment:Vd,aomap_fragment:Gd,aomap_pars_fragment:Wd,batching_pars_vertex:Xd,batching_vertex:qd,begin_vertex:Yd,beginnormal_vertex:Zd,bsdfs:$d,iridescence_fragment:Jd,bumpmap_pars_fragment:Kd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:tf,clipping_planes_vertex:ef,color_fragment:nf,color_pars_fragment:rf,color_pars_vertex:sf,color_vertex:of,common:af,cube_uv_reflection_fragment:lf,defaultnormal_vertex:cf,displacementmap_pars_vertex:hf,displacementmap_vertex:uf,emissivemap_fragment:df,emissivemap_pars_fragment:ff,colorspace_fragment:pf,colorspace_pars_fragment:mf,envmap_fragment:gf,envmap_common_pars_fragment:xf,envmap_pars_fragment:_f,envmap_pars_vertex:yf,envmap_physical_pars_fragment:If,envmap_vertex:vf,fog_vertex:Mf,fog_pars_vertex:Sf,fog_fragment:bf,fog_pars_fragment:Ef,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Tf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Cf,lights_pars_begin:Rf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Df,lights_phong_fragment:Lf,lights_phong_pars_fragment:Uf,lights_physical_fragment:Nf,lights_physical_pars_fragment:Ff,lights_fragment_begin:Of,lights_fragment_maps:Bf,lights_fragment_end:zf,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Gf,map_fragment:Wf,map_pars_fragment:Xf,map_particle_fragment:qf,map_particle_pars_fragment:Yf,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:$f,morphinstance_vertex:Jf,morphcolor_vertex:Kf,morphnormal_vertex:Qf,morphtarget_pars_vertex:jf,morphtarget_vertex:tp,normal_fragment_begin:ep,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:rp,normal_vertex:sp,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:up,packing:dp,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:vp,shadowmap_vertex:Mp,shadowmask_pars_fragment:Sp,skinbase_vertex:bp,skinning_pars_vertex:Ep,skinning_vertex:wp,skinnormal_vertex:Tp,specularmap_fragment:Ap,specularmap_pars_fragment:Cp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Ip,transmission_fragment:Pp,transmission_pars_fragment:Dp,uv_pars_fragment:Lp,uv_pars_vertex:Up,uv_vertex:Np,worldpos_vertex:Fp,background_vert:Op,background_frag:Bp,backgroundCube_vert:zp,backgroundCube_frag:kp,cube_vert:Hp,cube_frag:Vp,depth_vert:Gp,depth_frag:Wp,distanceRGBA_vert:Xp,distanceRGBA_frag:qp,equirect_vert:Yp,equirect_frag:Zp,linedashed_vert:$p,linedashed_frag:Jp,meshbasic_vert:Kp,meshbasic_frag:Qp,meshlambert_vert:jp,meshlambert_frag:tm,meshmatcap_vert:em,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:rm,meshphong_vert:sm,meshphong_frag:om,meshphysical_vert:am,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:hm,points_vert:um,points_frag:dm,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},bt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},fn={basic:{uniforms:Ie([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ie([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ie([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ie([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ie([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ie([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ie([bt.points,bt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ie([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ie([bt.common,bt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ie([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ie([bt.sprite,bt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ie([bt.common,bt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ie([bt.lights,bt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};fn.physical={uniforms:Ie([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Po={r:0,b:0,g:0},di=new cn,xm=new ve;function _m(i,t,e,n,r,s,o){let a=new Wt(0),l=s===!0?0:1,c,u,p=null,h=0,f=null;function g(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?e:t).get(E)),E}function x(A){let E=!1,R=g(A);R===null?d(a,l):R&&R.isColor&&(d(R,1),E=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(A,E){let R=g(E);R&&(R.isCubeTexture||R.mapping===Ar)?(u===void 0&&(u=new Re(new Oi(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:ui(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,N,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),di.copy(E.backgroundRotation),di.x*=-1,di.y*=-1,di.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(di)),u.material.toneMapped=te.getTransfer(R.colorSpace)!==oe,(p!==R||h!==R.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=R,h=R.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Re(new wr(2,2),new Te({name:"BackgroundMaterial",uniforms:ui(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=te.getTransfer(R.colorSpace)!==oe,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||h!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=R,h=R.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function d(A,E){A.getRGB(Po,il(i)),n.buffers.color.setClear(Po.r,Po.g,Po.b,E,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),l=E,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,d(a,l)},render:x,addToRenderList:m,dispose:M}}function ym(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(y,D,H,F,I){let w=!1,L=p(F,H,D);s!==L&&(s=L,c(s.object)),w=f(y,F,H,I),w&&g(y,F,H,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(w||o)&&(o=!1,E(y,D,H,F),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function p(y,D,H){let F=H.wireframe===!0,I=n[y.id];I===void 0&&(I={},n[y.id]=I);let w=I[D.id];w===void 0&&(w={},I[D.id]=w);let L=w[F];return L===void 0&&(L=h(l()),w[F]=L),L}function h(y){let D=[],H=[],F=[];for(let I=0;I<e;I++)D[I]=0,H[I]=0,F[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,D,H,F){let I=s.attributes,w=D.attributes,L=0,q=H.getAttributes();for(let O in q)if(q[O].location>=0){let V=I[O],k=w[O];if(k===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),V===void 0||V.attribute!==k||k&&V.data!==k.data)return!0;L++}return s.attributesNum!==L||s.index!==F}function g(y,D,H,F){let I={},w=D.attributes,L=0,q=H.getAttributes();for(let O in q)if(q[O].location>=0){let V=w[O];V===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));let k={};k.attribute=V,V&&V.data&&(k.data=V.data),I[O]=k,L++}s.attributes=I,s.attributesNum=L,s.index=F}function x(){let y=s.newAttributes;for(let D=0,H=y.length;D<H;D++)y[D]=0}function m(y){d(y,0)}function d(y,D){let H=s.newAttributes,F=s.enabledAttributes,I=s.attributeDivisors;H[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),I[y]!==D&&(i.vertexAttribDivisor(y,D),I[y]=D)}function M(){let y=s.newAttributes,D=s.enabledAttributes;for(let H=0,F=D.length;H<F;H++)D[H]!==y[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function A(y,D,H,F,I,w,L){L===!0?i.vertexAttribIPointer(y,D,H,I,w):i.vertexAttribPointer(y,D,H,F,I,w)}function E(y,D,H,F){x();let I=F.attributes,w=H.getAttributes(),L=D.defaultAttributeValues;for(let q in w){let O=w[q];if(O.location>=0){let C=I[q];if(C===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(C=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(C=y.instanceColor)),C!==void 0){let V=C.normalized,k=C.itemSize,W=t.get(C);if(W===void 0)continue;let et=W.buffer,ct=W.type,T=W.bytesPerElement,B=ct===i.INT||ct===i.UNSIGNED_INT||C.gpuType===Js;if(C.isInterleavedBufferAttribute){let z=C.data,rt=z.stride,$=C.offset;if(z.isInstancedInterleavedBuffer){for(let G=0;G<O.locationSize;G++)d(O.location+G,z.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let G=0;G<O.locationSize;G++)m(O.location+G);i.bindBuffer(i.ARRAY_BUFFER,et);for(let G=0;G<O.locationSize;G++)A(O.location+G,k/O.locationSize,ct,V,rt*T,($+k/O.locationSize*G)*T,B)}else{if(C.isInstancedBufferAttribute){for(let z=0;z<O.locationSize;z++)d(O.location+z,C.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let z=0;z<O.locationSize;z++)m(O.location+z);i.bindBuffer(i.ARRAY_BUFFER,et);for(let z=0;z<O.locationSize;z++)A(O.location+z,k/O.locationSize,ct,V,k*T,k/O.locationSize*z*T,B)}}else if(L!==void 0){let V=L[q];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}M()}function R(){X();for(let y in n){let D=n[y];for(let H in D){let F=D[H];for(let I in F)u(F[I].object),delete F[I];delete D[H]}delete n[y]}}function U(y){if(n[y.id]===void 0)return;let D=n[y.id];for(let H in D){let F=D[H];for(let I in F)u(F[I].object),delete F[I];delete D[H]}delete n[y.id]}function N(y){for(let D in n){let H=n[D];if(H[y.id]===void 0)continue;let F=H[y.id];for(let I in F)u(F[I].object),delete F[I];delete H[y.id]}}function X(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:X,resetDefaultState:_,dispose:R,releaseStatesOfGeometry:U,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function vm(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,p){p!==0&&(i.drawArraysInstanced(n,c,u,p),e.update(u,n,p))}function a(c,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,p);let f=0;for(let g=0;g<p;g++)f+=u[g];e.update(f,n,1)}function l(c,u,p,h){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,p);let g=0;for(let x=0;x<p;x++)g+=u[x]*h[x];e.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mm(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(N){return!(N!==Qe&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let X=N===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==un&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==dn&&!X)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,U=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:R,maxSamples:U}}function Sm(i){let t=this,e=null,n=0,r=!1,s=!1,o=new an,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||n!==0||r;return r=h,n=p.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,f){let g=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,d=i.get(p);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let M=s?0:n,A=M*4,E=d.clippingState||null;l.value=E,E=u(g,h,A,f);for(let R=0;R!==A;++R)E[R]=e[R];d.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,f,g){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=f+x*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let A=0,E=f;A!==x;++A,E+=4)o.copy(p[A]).applyMatrix4(M,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function bm(i){let t=new WeakMap;function e(o,a){return a===Ys?o.mapping=ci:a===Zs&&(o.mapping=hi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ys||a===Zs)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ts(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Xi=4,Eh=[.125,.215,.35,.446,.526,.582],mi=20,al=new Bs,wh=new Wt,ll=null,cl=0,hl=0,ul=!1,pi=(1+Math.sqrt(5))/2,Wi=1/pi,Th=[new Q(-pi,Wi,0),new Q(pi,Wi,0),new Q(-Wi,0,pi),new Q(Wi,0,pi),new Q(0,pi,-Wi),new Q(0,pi,Wi),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Em=new Q,Uo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=Em}=s;ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=ul,t.scissorTest=!1,Do(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ci||t.mapping===hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Hi,format:Qe,colorSpace:oi,depthBuffer:!1},r=Ah(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(s)),this._blurMaterial=Tm(s,t,e)}return r}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,al)}_sceneToCubeUV(t,e,n,r,s){let l=new ye(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,f=p.toneMapping;p.getClearColor(wh),p.toneMapping=Cn,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(r),p.clearDepth(),p.setRenderTarget(null));let x=new wn({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1}),m=new Re(new Oi,x),d=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,d=!0):(x.color.copy(wh),d=!0);for(let A=0;A<6;A++){let E=A%3;E===0?(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[A],s.y,s.z)):E===1?(l.up.set(0,0,c[A]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[A],s.z)):(l.up.set(0,c[A],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[A]));let R=this._cubeSize;Do(r,E*R,A>2?R:0,R,R),p.setRenderTarget(r),d&&p.render(m,l),p.render(t,l)}m.geometry.dispose(),m.material.dispose(),p.toneMapping=f,p.autoClear=h,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===ci||t.mapping===hi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Re(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Do(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,al)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Th[(r-s-1)%Th.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Re(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*mi-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):mi;m>mi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mi}`);let d=[],M=0;for(let N=0;N<mi;++N){let X=N/x,_=Math.exp(-X*X/2);d.push(_),N===0?M+=_:N<m&&(M+=2*_)}for(let N=0;N<d.length;N++)d[N]=d[N]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:A}=this;h.dTheta.value=g,h.mipInt.value=A-n;let E=this._sizeLods[r],R=3*E*(r>A-Xi?r-A+Xi:0),U=4*(this._cubeSize-E);Do(e,R,U,3*E,2*E),l.setRenderTarget(e),l.render(p,al)}};function wm(i){let t=[],e=[],n=[],r=i,s=i-Xi+1+Eh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-Xi?l=Eh[o-i+Xi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,p=1+c,h=[u,u,p,u,p,p,u,u,p,p,u,p],f=6,g=6,x=3,m=2,d=1,M=new Float32Array(x*g*f),A=new Float32Array(m*g*f),E=new Float32Array(d*g*f);for(let U=0;U<f;U++){let N=U%3*2/3-1,X=U>2?0:-1,_=[N,X,0,N+2/3,X,0,N+2/3,X+1,0,N,X,0,N+2/3,X+1,0,N,X+1,0];M.set(_,x*g*U),A.set(h,m*g*U);let y=[U,U,U,U,U,U];E.set(y,d*g*U)}let R=new we;R.setAttribute("position",new ne(M,x)),R.setAttribute("uv",new ne(A,m)),R.setAttribute("faceIndex",new ne(E,d)),t.push(R),r>Xi&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ah(i,t,e){let n=new ln(i,t,e);return n.texture.mapping=Ar,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Do(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Tm(i,t,e){let n=new Float32Array(mi),r=new Q(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ch(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Rh(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Am(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ys||l===Zs,u=l===ci||l===hi;if(c||u){let p=t.get(a),h=p!==void 0?p.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Uo(i)),p=c?e.fromEquirectangular(a,p):e.fromCubemap(a,p),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),p.texture;if(p!==void 0)return p.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&r(f)?(e===null&&(e=new Uo(i)),p=c?e.fromEquirectangular(a):e.fromCubemap(a),p.texture.pmremVersion=a.pmremVersion,t.set(a,p),a.addEventListener("dispose",s),p.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Ni("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Rm(i,t,e,n){let r={},s=new WeakMap;function o(p){let h=p.target;h.index!==null&&t.remove(h.index);for(let g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let f=s.get(h);f&&(t.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(p,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,e.memory.geometries++),h}function l(p){let h=p.attributes;for(let f in h)t.update(h[f],i.ARRAY_BUFFER)}function c(p){let h=[],f=p.index,g=p.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let A=0,E=M.length;A<E;A+=3){let R=M[A+0],U=M[A+1],N=M[A+2];h.push(R,U,U,N,N,R)}}else if(g!==void 0){let M=g.array;x=g.version;for(let A=0,E=M.length/3-1;A<E;A+=3){let R=A+0,U=A+1,N=A+2;h.push(R,U,U,N,N,R)}}else return;let m=new(nl(h)?yr:_r)(h,1);m.version=x;let d=s.get(p);d&&t.remove(d),s.set(p,m)}function u(p){let h=s.get(p);if(h){let f=p.index;f!==null&&h.version<f.version&&c(p)}else c(p);return s.get(p)}return{get:a,update:l,getWireframeAttribute:u}}function Im(i,t,e){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*o),e.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,h*o,g),e.update(f,n,g))}function u(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function p(h,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/o,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,x,0,g);let d=0;for(let M=0;M<g;M++)d+=f[M]*x[M];e.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function Pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Dm(i,t,e){let n=new WeakMap,r=new ge;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==p){let _=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),x===!0&&(A=3);let E=a.attributes.position.count*A,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let U=new Float32Array(E*R*4*p),N=new mr(U,E,R,p);N.type=dn,N.needsUpdate=!0;let X=A*4;for(let y=0;y<p;y++){let D=m[y],H=d[y],F=M[y],I=E*R*4*y;for(let w=0;w<D.count;w++){let L=w*X;f===!0&&(r.fromBufferAttribute(D,w),U[I+L+0]=r.x,U[I+L+1]=r.y,U[I+L+2]=r.z,U[I+L+3]=0),g===!0&&(r.fromBufferAttribute(H,w),U[I+L+4]=r.x,U[I+L+5]=r.y,U[I+L+6]=r.z,U[I+L+7]=0),x===!0&&(r.fromBufferAttribute(F,w),U[I+L+8]=r.x,U[I+L+9]=r.y,U[I+L+10]=r.z,U[I+L+11]=F.itemSize===4?r.w:1)}}h={count:p,texture:N,size:new Jt(E,R)},n.set(a,h),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Lm(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,p=t.get(l,u);if(r.get(p)!==c&&(t.update(p),r.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return p}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Zh=new We,Ih=new br(1,1),$h=new mr,Jh=new Es,Kh=new Mr,Ph=[],Dh=[],Lh=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);function Yi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Ph[r];if(s===void 0&&(s=new Float32Array(r),Ph[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),Se(e,n)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Se(e,n)}}function km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Se(e,n)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function $m(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ih.compareFunction=tl,s=Ih):s=Zh,e.setTexture2D(t||s,r)}function Jm(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Jh,r)}function Km(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Kh,r)}function Qm(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||$h,r)}function jm(i){switch(i){case 5126:return Um;case 35664:return Nm;case 35665:return Fm;case 35666:return Om;case 35674:return Bm;case 35675:return zm;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Qm}}function t0(i,t){i.uniform1fv(this.addr,t)}function e0(i,t){let e=Yi(t,this.size,2);i.uniform2fv(this.addr,e)}function n0(i,t){let e=Yi(t,this.size,3);i.uniform3fv(this.addr,e)}function i0(i,t){let e=Yi(t,this.size,4);i.uniform4fv(this.addr,e)}function r0(i,t){let e=Yi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s0(i,t){let e=Yi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function o0(i,t){let e=Yi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a0(i,t){i.uniform1iv(this.addr,t)}function l0(i,t){i.uniform2iv(this.addr,t)}function c0(i,t){i.uniform3iv(this.addr,t)}function h0(i,t){i.uniform4iv(this.addr,t)}function u0(i,t){i.uniform1uiv(this.addr,t)}function d0(i,t){i.uniform2uiv(this.addr,t)}function f0(i,t){i.uniform3uiv(this.addr,t)}function p0(i,t){i.uniform4uiv(this.addr,t)}function m0(i,t,e){let n=this.cache,r=t.length,s=No(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Zh,s[o])}function g0(i,t,e){let n=this.cache,r=t.length,s=No(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Jh,s[o])}function x0(i,t,e){let n=this.cache,r=t.length,s=No(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Kh,s[o])}function _0(i,t,e){let n=this.cache,r=t.length,s=No(e,r);Me(n,s)||(i.uniform1iv(this.addr,s),Se(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||$h,s[o])}function y0(i){switch(i){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return r0;case 35675:return s0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return _0}}var fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y0(e.type)}},ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},dl=/(\w+)(\])?(\[|\.)?/g;function Fh(i,t){i.seq.push(t),i.map[t.id]=t}function v0(i,t,e){let n=i.name,r=n.length;for(dl.lastIndex=0;;){let s=dl.exec(n),o=dl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Fh(e,c===void 0?new fl(a,i,t):new pl(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new ml(a),Fh(e,p)),e=p}}}var qi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);v0(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Oh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var M0=37297,S0=0;function b0(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bh=new qt;function E0(i){te._getMatrix(Bh,te.workingColorSpace,i);let t=`mat3( ${Bh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case dr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+b0(i.getShaderSource(t),a)}else return s}function w0(i,t){let e=E0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function T0(i,t){let e;switch(t){case th:e="Linear";break;case eh:e="Reinhard";break;case nh:e="Cineon";break;case ih:e="ACESFilmic";break;case sh:e="AgX";break;case oh:e="Neutral";break;case rh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lo=new Q;function A0(){te.getLuminanceCoefficients(Lo);let i=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function R0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function I0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ur(i){return i!==""}function kh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(i){return i.replace(P0,L0)}var D0=new Map;function L0(i,t){let e=Zt[t];if(e===void 0){let n=D0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(U0,N0)}function N0(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ha?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hn&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ci:case hi:t="ENVMAP_TYPE_CUBE";break;case Ar:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hi:t="ENVMAP_MODE_REFRACTION";break}return t}function z0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case Qc:t="ENVMAP_BLENDING_MIX";break;case jc:t="ENVMAP_BLENDING_ADD";break}return t}function k0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function H0(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=F0(e),c=O0(e),u=B0(e),p=z0(e),h=k0(e),f=C0(e),g=R0(s),x=r.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ur).join(`
`),d.length>0&&(d+=`
`)):(m=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),d=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Cn?T0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,w0("linearToOutputTexel",e.outputColorSpace),A0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=gl(o),o=kh(o,e),o=Hh(o,e),a=gl(a),a=kh(a,e),a=Hh(a,e),o=Vh(o),a=Vh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let A=M+m+o,E=M+d+a,R=Oh(r,r.VERTEX_SHADER,A),U=Oh(r,r.FRAGMENT_SHADER,E);r.attachShader(x,R),r.attachShader(x,U),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function N(D){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(x)||"",F=r.getShaderInfoLog(R)||"",I=r.getShaderInfoLog(U)||"",w=H.trim(),L=F.trim(),q=I.trim(),O=!0,C=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,R,U);else{let V=zh(r,R,"vertex"),k=zh(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+w+`
`+V+`
`+k)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(L===""||q==="")&&(C=!1);C&&(D.diagnostics={runnable:O,programLog:w,vertexShader:{log:L,prefix:m},fragmentShader:{log:q,prefix:d}})}r.deleteShader(R),r.deleteShader(U),X=new qi(r,x),_=I0(r,x)}let X;this.getUniforms=function(){return X===void 0&&N(this),X};let _;this.getAttributes=function(){return _===void 0&&N(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,M0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=U,this}var V0=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _l(t),e.set(t,n)),n}},_l=class{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}};function G0(i,t,e,n,r,s,o){let a=new xr,l=new xl,c=new Set,u=[],p=r.logarithmicDepthBuffer,h=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,D,H,F){let I=H.fog,w=F.geometry,L=_.isMeshStandardMaterial?H.environment:null,q=(_.isMeshStandardMaterial?e:t).get(_.envMap||L),O=q&&q.mapping===Ar?q.image.height:null,C=g[_.type];_.precision!==null&&(f=r.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let V=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,k=V!==void 0?V.length:0,W=0;w.morphAttributes.position!==void 0&&(W=1),w.morphAttributes.normal!==void 0&&(W=2),w.morphAttributes.color!==void 0&&(W=3);let et,ct,T,B;if(C){let re=fn[C];et=re.vertexShader,ct=re.fragmentShader}else et=_.vertexShader,ct=_.fragmentShader,l.update(_),T=l.getVertexShaderID(_),B=l.getFragmentShaderID(_);let z=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),$=F.isInstancedMesh===!0,G=F.isBatchedMesh===!0,j=!!_.map,ft=!!_.matcap,S=!!q,tt=!!_.aoMap,nt=!!_.lightMap,ht=!!_.bumpMap,ut=!!_.normalMap,Rt=!!_.displacementMap,Mt=!!_.emissiveMap,Ot=!!_.metalnessMap,se=!!_.roughnessMap,jt=_.anisotropy>0,P=_.clearcoat>0,v=_.dispersion>0,K=_.iridescence>0,lt=_.sheen>0,pt=_.transmission>0,ot=jt&&!!_.anisotropyMap,Pt=P&&!!_.clearcoatMap,vt=P&&!!_.clearcoatNormalMap,Dt=P&&!!_.clearcoatRoughnessMap,Nt=K&&!!_.iridescenceMap,_t=K&&!!_.iridescenceThicknessMap,At=lt&&!!_.sheenColorMap,Vt=lt&&!!_.sheenRoughnessMap,Ft=!!_.specularMap,wt=!!_.specularColorMap,Yt=!!_.specularIntensityMap,Y=pt&&!!_.transmissionMap,yt=pt&&!!_.thicknessMap,St=!!_.gradientMap,It=!!_.alphaMap,gt=_.alphaTest>0,dt=!!_.alphaHash,Ut=!!_.extensions,Xt=Cn;_.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let ce={shaderID:C,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:ct,defines:_.defines,customVertexShaderID:T,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:G,batchingColor:G&&F._colorsTexture!==null,instancing:$,instancingColor:$&&F.instanceColor!==null,instancingMorph:$&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:oi,alphaToCoverage:!!_.alphaToCoverage,map:j,matcap:ft,envMap:S,envMapMode:S&&q.mapping,envMapCubeUVHeight:O,aoMap:tt,lightMap:nt,bumpMap:ht,normalMap:ut,displacementMap:h&&Rt,emissiveMap:Mt,normalMapObjectSpace:ut&&_.normalMapType===uh,normalMapTangentSpace:ut&&_.normalMapType===hh,metalnessMap:Ot,roughnessMap:se,anisotropy:jt,anisotropyMap:ot,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Dt,dispersion:v,iridescence:K,iridescenceMap:Nt,iridescenceThicknessMap:_t,sheen:lt,sheenColorMap:At,sheenRoughnessMap:Vt,specularMap:Ft,specularColorMap:wt,specularIntensityMap:Yt,transmission:pt,transmissionMap:Y,thicknessMap:yt,gradientMap:St,opaque:_.transparent===!1&&_.blending===ri&&_.alphaToCoverage===!1,alphaMap:It,alphaTest:gt,alphaHash:dt,combine:_.combine,mapUv:j&&x(_.map.channel),aoMapUv:tt&&x(_.aoMap.channel),lightMapUv:nt&&x(_.lightMap.channel),bumpMapUv:ht&&x(_.bumpMap.channel),normalMapUv:ut&&x(_.normalMap.channel),displacementMapUv:Rt&&x(_.displacementMap.channel),emissiveMapUv:Mt&&x(_.emissiveMap.channel),metalnessMapUv:Ot&&x(_.metalnessMap.channel),roughnessMapUv:se&&x(_.roughnessMap.channel),anisotropyMapUv:ot&&x(_.anisotropyMap.channel),clearcoatMapUv:Pt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(_.sheenRoughnessMap.channel),specularMapUv:Ft&&x(_.specularMap.channel),specularColorMapUv:wt&&x(_.specularColorMap.channel),specularIntensityMapUv:Yt&&x(_.specularIntensityMap.channel),transmissionMapUv:Y&&x(_.transmissionMap.channel),thicknessMapUv:yt&&x(_.thicknessMap.channel),alphaMapUv:It&&x(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(ut||jt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!w.attributes.uv&&(j||It),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:F.isSkinnedMesh===!0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:j&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Oe,flipSided:_.side===Le,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ut&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&_.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function d(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)y.push(D),y.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(M(y,_),A(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function A(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function E(_){let y=g[_.type],D;if(y){let H=fn[y];D=Sh.clone(H.uniforms)}else D=_.uniforms;return D}function R(_,y){let D;for(let H=0,F=u.length;H<F;H++){let I=u[H];if(I.cacheKey===y){D=I,++D.usedTimes;break}}return D===void 0&&(D=new H0(i,y,_,s),u.push(D)),D}function U(_){if(--_.usedTimes===0){let y=u.indexOf(_);u[y]=u[u.length-1],u.pop(),_.destroy()}}function N(_){l.remove(_)}function X(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:E,acquireProgram:R,releaseProgram:U,releaseShaderCache:N,programs:u,dispose:X}}function W0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function X0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xh(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p,h,f,g,x,m){let d=i[t];return d===void 0?(d={id:p.id,object:p,geometry:h,material:f,groupOrder:g,renderOrder:p.renderOrder,z:x,group:m},i[t]=d):(d.id=p.id,d.object=p,d.geometry=h,d.material=f,d.groupOrder=g,d.renderOrder=p.renderOrder,d.z=x,d.group=m),t++,d}function a(p,h,f,g,x,m){let d=o(p,h,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?r.push(d):e.push(d)}function l(p,h,f,g,x,m){let d=o(p,h,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?r.unshift(d):e.unshift(d)}function c(p,h){e.length>1&&e.sort(p||X0),n.length>1&&n.sort(h||Wh),r.length>1&&r.sort(h||Wh)}function u(){for(let p=t,h=i.length;p<h;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function q0(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Xh,i.set(n,[o])):r>=s.length?(o=new Xh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Q,color:new Wt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function Z0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $0=0;function J0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K0(i){let t=new Y0,e=Z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let r=new Q,s=new ve,o=new ve;function a(c){let u=0,p=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,M=0,A=0,E=0,R=0,U=0,N=0;c.sort(J0);for(let _=0,y=c.length;_<y;_++){let D=c[_],H=D.color,F=D.intensity,I=D.distance,w=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=H.r*F,p+=H.g*F,h+=H.b*F;else if(D.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(D.sh.coefficients[L],F);N++}else if(D.isDirectionalLight){let L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,O=e.get(D);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=w,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=L,f++}else if(D.isSpotLight){let L=t.get(D);L.position.setFromMatrixPosition(D.matrixWorld),L.color.copy(H).multiplyScalar(F),L.distance=I,L.coneCos=Math.cos(D.angle),L.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),L.decay=D.decay,n.spot[x]=L;let q=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,q.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[x]=q.matrix,D.castShadow){let O=e.get(D);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=w,E++}x++}else if(D.isRectAreaLight){let L=t.get(D);L.color.copy(H).multiplyScalar(F),L.halfWidth.set(D.width*.5,0,0),L.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=L,m++}else if(D.isPointLight){let L=t.get(D);if(L.color.copy(D.color).multiplyScalar(D.intensity),L.distance=D.distance,L.decay=D.decay,D.castShadow){let q=D.shadow,O=e.get(D);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,O.shadowCameraNear=q.camera.near,O.shadowCameraFar=q.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=w,n.pointShadowMatrix[g]=D.shadow.matrix,A++}n.point[g]=L,g++}else if(D.isHemisphereLight){let L=t.get(D);L.skyColor.copy(D.color).multiplyScalar(F),L.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[d]=L,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let X=n.hash;(X.directionalLength!==f||X.pointLength!==g||X.spotLength!==x||X.rectAreaLength!==m||X.hemiLength!==d||X.numDirectionalShadows!==M||X.numPointShadows!==A||X.numSpotShadows!==E||X.numSpotMaps!==R||X.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+R-U,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=N,X.directionalLength=f,X.pointLength=g,X.spotLength=x,X.rectAreaLength=m,X.hemiLength=d,X.numDirectionalShadows=M,X.numPointShadows=A,X.numSpotShadows=E,X.numSpotMaps=R,X.numLightProbes=N,n.version=$0++)}function l(c,u){let p=0,h=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let A=c[d];if(A.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),p++}else if(A.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),f++}else if(A.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),o.identity(),s.copy(A.matrixWorld),s.premultiply(m),o.extractRotation(s),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(m),h++}else if(A.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function qh(i){let t=new K0(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Q0(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new qh(i),t.set(r,[a])):s>=o.length?(a=new qh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function eg(i,t,e){let n=new Sr,r=new Jt,s=new Jt,o=new ge,a=new As({depthPacking:ch}),l=new Cs,c={},u=e.maxTextureSize,p={[Sn]:Le,[Le]:Sn,[Oe]:Oe},h=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:j0,fragmentShader:tg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ha;let d=this.type;this.render=function(U,N,X){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;let _=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(An),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=d!==hn&&this.type===hn,I=d===hn&&this.type!==hn;for(let w=0,L=U.length;w<L;w++){let q=U[w],O=q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let C=O.getFrameExtents();if(r.multiply(C),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/C.x),r.x=s.x*C.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/C.y),r.y=s.y*C.y,O.mapSize.y=s.y)),O.map===null||F===!0||I===!0){let k=this.type!==hn?{minFilter:Ke,magFilter:Ke}:{};O.map!==null&&O.map.dispose(),O.map=new ln(r.x,r.y,k),O.map.texture.name=q.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let V=O.getViewportCount();for(let k=0;k<V;k++){let W=O.getViewport(k);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),H.viewport(o),O.updateMatrices(q,k),n=O.getFrustum(),E(N,X,O.camera,q,this.type)}O.isPointLightShadow!==!0&&this.type===hn&&M(O,X),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(_,y,D)};function M(U,N){let X=t.update(x);h.defines.VSM_SAMPLES!==U.blurSamples&&(h.defines.VSM_SAMPLES=U.blurSamples,f.defines.VSM_SAMPLES=U.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new ln(r.x,r.y)),h.uniforms.shadow_pass.value=U.map.texture,h.uniforms.resolution.value=U.mapSize,h.uniforms.radius.value=U.radius,i.setRenderTarget(U.mapPass),i.clear(),i.renderBufferDirect(N,null,X,h,x,null),f.uniforms.shadow_pass.value=U.mapPass.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,i.setRenderTarget(U.map),i.clear(),i.renderBufferDirect(N,null,X,f,x,null)}function A(U,N,X,_){let y=null,D=X.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(D!==void 0)y=D;else if(y=X.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let H=y.uuid,F=N.uuid,I=c[H];I===void 0&&(I={},c[H]=I);let w=I[F];w===void 0&&(w=y.clone(),I[F]=w,N.addEventListener("dispose",R)),y=w}if(y.visible=N.visible,y.wireframe=N.wireframe,_===hn?y.side=N.shadowSide!==null?N.shadowSide:N.side:y.side=N.shadowSide!==null?N.shadowSide:p[N.side],y.alphaMap=N.alphaMap,y.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,y.map=N.map,y.clipShadows=N.clipShadows,y.clippingPlanes=N.clippingPlanes,y.clipIntersection=N.clipIntersection,y.displacementMap=N.displacementMap,y.displacementScale=N.displacementScale,y.displacementBias=N.displacementBias,y.wireframeLinewidth=N.wireframeLinewidth,y.linewidth=N.linewidth,X.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=i.properties.get(y);H.light=X}return y}function E(U,N,X,_,y){if(U.visible===!1)return;if(U.layers.test(N.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&y===hn)&&(!U.frustumCulled||n.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,U.matrixWorld);let F=t.update(U),I=U.material;if(Array.isArray(I)){let w=F.groups;for(let L=0,q=w.length;L<q;L++){let O=w[L],C=I[O.materialIndex];if(C&&C.visible){let V=A(U,C,_,y);U.onBeforeShadow(i,U,N,X,F,V,O),i.renderBufferDirect(X,null,F,V,U,O),U.onAfterShadow(i,U,N,X,F,V,O)}}}else if(I.visible){let w=A(U,I,_,y);U.onBeforeShadow(i,U,N,X,F,w,null),i.renderBufferDirect(X,null,F,w,U,null),U.onAfterShadow(i,U,N,X,F,w,null)}}let H=U.children;for(let F=0,I=H.length;F<I;F++)E(H[F],N,X,_,y)}function R(U){U.target.removeEventListener("dispose",R);for(let X in c){let _=c[X],y=U.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var ng={[ks]:Hs,[Vs]:Xs,[Gs]:qs,[si]:Ws,[Hs]:ks,[Xs]:Vs,[qs]:Gs,[Ws]:si};function ig(i,t){function e(){let Y=!1,yt=new ge,St=null,It=new ge(0,0,0,0);return{setMask:function(gt){St!==gt&&!Y&&(i.colorMask(gt,gt,gt,gt),St=gt)},setLocked:function(gt){Y=gt},setClear:function(gt,dt,Ut,Xt,ce){ce===!0&&(gt*=Xt,dt*=Xt,Ut*=Xt),yt.set(gt,dt,Ut,Xt),It.equals(yt)===!1&&(i.clearColor(gt,dt,Ut,Xt),It.copy(yt))},reset:function(){Y=!1,St=null,It.set(-1,0,0,0)}}}function n(){let Y=!1,yt=!1,St=null,It=null,gt=null;return{setReversed:function(dt){if(yt!==dt){let Ut=t.get("EXT_clip_control");dt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),yt=dt;let Xt=gt;gt=null,this.setClear(Xt)}},getReversed:function(){return yt},setTest:function(dt){dt?z(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(dt){St!==dt&&!Y&&(i.depthMask(dt),St=dt)},setFunc:function(dt){if(yt&&(dt=ng[dt]),It!==dt){switch(dt){case ks:i.depthFunc(i.NEVER);break;case Hs:i.depthFunc(i.ALWAYS);break;case Vs:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case Gs:i.depthFunc(i.EQUAL);break;case Ws:i.depthFunc(i.GEQUAL);break;case Xs:i.depthFunc(i.GREATER);break;case qs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=dt}},setLocked:function(dt){Y=dt},setClear:function(dt){gt!==dt&&(yt&&(dt=1-dt),i.clearDepth(dt),gt=dt)},reset:function(){Y=!1,St=null,It=null,gt=null,yt=!1}}}function r(){let Y=!1,yt=null,St=null,It=null,gt=null,dt=null,Ut=null,Xt=null,ce=null;return{setTest:function(re){Y||(re?z(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(re){yt!==re&&!Y&&(i.stencilMask(re),yt=re)},setFunc:function(re,mn,on){(St!==re||It!==mn||gt!==on)&&(i.stencilFunc(re,mn,on),St=re,It=mn,gt=on)},setOp:function(re,mn,on){(dt!==re||Ut!==mn||Xt!==on)&&(i.stencilOp(re,mn,on),dt=re,Ut=mn,Xt=on)},setLocked:function(re){Y=re},setClear:function(re){ce!==re&&(i.clearStencil(re),ce=re)},reset:function(){Y=!1,yt=null,St=null,It=null,gt=null,dt=null,Ut=null,Xt=null,ce=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},p={},h=new WeakMap,f=[],g=null,x=!1,m=null,d=null,M=null,A=null,E=null,R=null,U=null,N=new Wt(0,0,0),X=0,_=!1,y=null,D=null,H=null,F=null,I=null,w=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(O)[1]),L=q>=1):O.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),L=q>=2);let C=null,V={},k=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),et=new ge().fromArray(k),ct=new ge().fromArray(W);function T(Y,yt,St,It){let gt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(Y,dt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<St;Ut++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(yt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return dt}let B={};B[i.TEXTURE_2D]=T(i.TEXTURE_2D,i.TEXTURE_2D,1),B[i.TEXTURE_CUBE_MAP]=T(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[i.TEXTURE_2D_ARRAY]=T(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),B[i.TEXTURE_3D]=T(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(si),ht(!1),ut(ka),z(i.CULL_FACE),tt(An);function z(Y){u[Y]!==!0&&(i.enable(Y),u[Y]=!0)}function rt(Y){u[Y]!==!1&&(i.disable(Y),u[Y]=!1)}function $(Y,yt){return p[Y]!==yt?(i.bindFramebuffer(Y,yt),p[Y]=yt,Y===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=yt),Y===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function G(Y,yt){let St=f,It=!1;if(Y){St=h.get(yt),St===void 0&&(St=[],h.set(yt,St));let gt=Y.textures;if(St.length!==gt.length||St[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Ut=gt.length;dt<Ut;dt++)St[dt]=i.COLOR_ATTACHMENT0+dt;St.length=gt.length,It=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,It=!0);It&&i.drawBuffers(St)}function j(Y){return g!==Y?(i.useProgram(Y),g=Y,!0):!1}let ft={[Hn]:i.FUNC_ADD,[Nc]:i.FUNC_SUBTRACT,[Fc]:i.FUNC_REVERSE_SUBTRACT};ft[Oc]=i.MIN,ft[Bc]=i.MAX;let S={[zc]:i.ZERO,[kc]:i.ONE,[Hc]:i.SRC_COLOR,[gs]:i.SRC_ALPHA,[Yc]:i.SRC_ALPHA_SATURATE,[Xc]:i.DST_COLOR,[Gc]:i.DST_ALPHA,[Vc]:i.ONE_MINUS_SRC_COLOR,[xs]:i.ONE_MINUS_SRC_ALPHA,[qc]:i.ONE_MINUS_DST_COLOR,[Wc]:i.ONE_MINUS_DST_ALPHA,[Zc]:i.CONSTANT_COLOR,[$c]:i.ONE_MINUS_CONSTANT_COLOR,[Jc]:i.CONSTANT_ALPHA,[Kc]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(Y,yt,St,It,gt,dt,Ut,Xt,ce,re){if(Y===An){x===!0&&(rt(i.BLEND),x=!1);return}if(x===!1&&(z(i.BLEND),x=!0),Y!==Uc){if(Y!==m||re!==_){if((d!==Hn||E!==Hn)&&(i.blendEquation(i.FUNC_ADD),d=Hn,E=Hn),re)switch(Y){case ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFunc(i.ONE,i.ONE);break;case Va:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ga:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ye:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Va:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ga:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}M=null,A=null,R=null,U=null,N.set(0,0,0),X=0,m=Y,_=re}return}gt=gt||yt,dt=dt||St,Ut=Ut||It,(yt!==d||gt!==E)&&(i.blendEquationSeparate(ft[yt],ft[gt]),d=yt,E=gt),(St!==M||It!==A||dt!==R||Ut!==U)&&(i.blendFuncSeparate(S[St],S[It],S[dt],S[Ut]),M=St,A=It,R=dt,U=Ut),(Xt.equals(N)===!1||ce!==X)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ce),N.copy(Xt),X=ce),m=Y,_=!1}function nt(Y,yt){Y.side===Oe?rt(i.CULL_FACE):z(i.CULL_FACE);let St=Y.side===Le;yt&&(St=!St),ht(St),Y.blending===ri&&Y.transparent===!1?tt(An):tt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let It=Y.stencilWrite;a.setTest(It),It&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Mt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(Y){y!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),y=Y)}function ut(Y){Y!==Pc?(z(i.CULL_FACE),Y!==D&&(Y===ka?i.cullFace(i.BACK):Y===Dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),D=Y}function Rt(Y){Y!==H&&(L&&i.lineWidth(Y),H=Y)}function Mt(Y,yt,St){Y?(z(i.POLYGON_OFFSET_FILL),(F!==yt||I!==St)&&(i.polygonOffset(yt,St),F=yt,I=St)):rt(i.POLYGON_OFFSET_FILL)}function Ot(Y){Y?z(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function se(Y){Y===void 0&&(Y=i.TEXTURE0+w-1),C!==Y&&(i.activeTexture(Y),C=Y)}function jt(Y,yt,St){St===void 0&&(C===null?St=i.TEXTURE0+w-1:St=C);let It=V[St];It===void 0&&(It={type:void 0,texture:void 0},V[St]=It),(It.type!==Y||It.texture!==yt)&&(C!==St&&(i.activeTexture(St),C=St),i.bindTexture(Y,yt||B[Y]),It.type=Y,It.texture=yt)}function P(){let Y=V[C];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function vt(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Nt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(Y){et.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),et.copy(Y))}function Vt(Y){ct.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ct.copy(Y))}function Ft(Y,yt){let St=c.get(yt);St===void 0&&(St=new WeakMap,c.set(yt,St));let It=St.get(Y);It===void 0&&(It=i.getUniformBlockIndex(yt,Y.name),St.set(Y,It))}function wt(Y,yt){let It=c.get(yt).get(Y);l.get(yt)!==It&&(i.uniformBlockBinding(yt,It,Y.__bindingPointIndex),l.set(yt,It))}function Yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},C=null,V={},p={},h=new WeakMap,f=[],g=null,x=!1,m=null,d=null,M=null,A=null,E=null,R=null,U=null,N=new Wt(0,0,0),X=0,_=!1,y=null,D=null,H=null,F=null,I=null,et.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:z,disable:rt,bindFramebuffer:$,drawBuffers:G,useProgram:j,setBlending:tt,setMaterial:nt,setFlipSided:ht,setCullFace:ut,setLineWidth:Rt,setPolygonOffset:Mt,setScissorTest:Ot,activeTexture:se,bindTexture:jt,unbindTexture:P,compressedTexImage2D:v,compressedTexImage3D:K,texImage2D:Nt,texImage3D:_t,updateUBOMapping:Ft,uniformBlockBinding:wt,texStorage2D:vt,texStorage3D:Dt,texSubImage2D:lt,texSubImage3D:pt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Pt,scissor:At,viewport:Vt,reset:Yt}}function rg(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,u=new WeakMap,p,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,v){return f?new OffscreenCanvas(P,v):pr("canvas")}function x(P,v,K){let lt=1,pt=jt(P);if((pt.width>K||pt.height>K)&&(lt=K/Math.max(pt.width,pt.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ot=Math.floor(lt*pt.width),Pt=Math.floor(lt*pt.height);p===void 0&&(p=g(ot,Pt));let vt=v?g(ot,Pt):p;return vt.width=ot,vt.height=Pt,vt.getContext("2d").drawImage(P,0,0,ot,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ot+"x"+Pt+")."),vt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,v,K,lt,pt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ot=v;if(v===i.RED&&(K===i.FLOAT&&(ot=i.R32F),K===i.HALF_FLOAT&&(ot=i.R16F),K===i.UNSIGNED_BYTE&&(ot=i.R8)),v===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.R8UI),K===i.UNSIGNED_SHORT&&(ot=i.R16UI),K===i.UNSIGNED_INT&&(ot=i.R32UI),K===i.BYTE&&(ot=i.R8I),K===i.SHORT&&(ot=i.R16I),K===i.INT&&(ot=i.R32I)),v===i.RG&&(K===i.FLOAT&&(ot=i.RG32F),K===i.HALF_FLOAT&&(ot=i.RG16F),K===i.UNSIGNED_BYTE&&(ot=i.RG8)),v===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RG8UI),K===i.UNSIGNED_SHORT&&(ot=i.RG16UI),K===i.UNSIGNED_INT&&(ot=i.RG32UI),K===i.BYTE&&(ot=i.RG8I),K===i.SHORT&&(ot=i.RG16I),K===i.INT&&(ot=i.RG32I)),v===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),K===i.UNSIGNED_INT&&(ot=i.RGB32UI),K===i.BYTE&&(ot=i.RGB8I),K===i.SHORT&&(ot=i.RGB16I),K===i.INT&&(ot=i.RGB32I)),v===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),K===i.UNSIGNED_INT&&(ot=i.RGBA32UI),K===i.BYTE&&(ot=i.RGBA8I),K===i.SHORT&&(ot=i.RGBA16I),K===i.INT&&(ot=i.RGBA32I)),v===i.RGB&&(K===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),v===i.RGBA){let Pt=pt?dr:te.getTransfer(lt);K===i.FLOAT&&(ot=i.RGBA32F),K===i.HALF_FLOAT&&(ot=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ot=Pt===oe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function E(P,v){let K;return P?v===null||v===Yn||v===Vi?K=i.DEPTH24_STENCIL8:v===dn?K=i.DEPTH32F_STENCIL8:v===ki&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Yn||v===Vi?K=i.DEPTH_COMPONENT24:v===dn?K=i.DEPTH_COMPONENT32F:v===ki&&(K=i.DEPTH_COMPONENT16),K}function R(P,v){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ke&&P.minFilter!==rn?Math.log2(Math.max(v.width,v.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?v.mipmaps.length:1}function U(P){let v=P.target;v.removeEventListener("dispose",U),X(v),v.isVideoTexture&&u.delete(v)}function N(P){let v=P.target;v.removeEventListener("dispose",N),y(v)}function X(P){let v=n.get(P);if(v.__webglInit===void 0)return;let K=P.source,lt=h.get(K);if(lt){let pt=lt[v.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&_(P),Object.keys(lt).length===0&&h.delete(K)}n.remove(P)}function _(P){let v=n.get(P);i.deleteTexture(v.__webglTexture);let K=P.source,lt=h.get(K);delete lt[v.__cacheKey],o.memory.textures--}function y(P){let v=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(v.__webglFramebuffer[lt]))for(let pt=0;pt<v.__webglFramebuffer[lt].length;pt++)i.deleteFramebuffer(v.__webglFramebuffer[lt][pt]);else i.deleteFramebuffer(v.__webglFramebuffer[lt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[lt])}else{if(Array.isArray(v.__webglFramebuffer))for(let lt=0;lt<v.__webglFramebuffer.length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[lt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let lt=0;lt<v.__webglColorRenderbuffer.length;lt++)v.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[lt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let K=P.textures;for(let lt=0,pt=K.length;lt<pt;lt++){let ot=n.get(K[lt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(K[lt])}n.remove(P)}let D=0;function H(){D=0}function F(){let P=D;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),D+=1,P}function I(P){let v=[];return v.push(P.wrapS),v.push(P.wrapT),v.push(P.wrapR||0),v.push(P.magFilter),v.push(P.minFilter),v.push(P.anisotropy),v.push(P.internalFormat),v.push(P.format),v.push(P.type),v.push(P.generateMipmaps),v.push(P.premultiplyAlpha),v.push(P.flipY),v.push(P.unpackAlignment),v.push(P.colorSpace),v.join()}function w(P,v){let K=n.get(P);if(P.isVideoTexture&&Ot(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let lt=P.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(K,P,v);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+v)}function L(P,v){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){B(K,P,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+v)}function q(P,v){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){B(K,P,v);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+v)}function O(P,v){let K=n.get(P);if(P.version>0&&K.__version!==P.version){z(K,P,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+v)}let C={[_s]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[ys]:i.MIRRORED_REPEAT},V={[Ke]:i.NEAREST,[ah]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[$s]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},k={[dh]:i.NEVER,[_h]:i.ALWAYS,[fh]:i.LESS,[tl]:i.LEQUAL,[ph]:i.EQUAL,[xh]:i.GEQUAL,[mh]:i.GREATER,[gh]:i.NOTEQUAL};function W(P,v){if(v.type===dn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===rn||v.magFilter===$s||v.magFilter===Cr||v.magFilter===qn||v.minFilter===rn||v.minFilter===$s||v.minFilter===Cr||v.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,C[v.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,C[v.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,C[v.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,V[v.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,V[v.minFilter]),v.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,k[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ke||v.minFilter!==Cr&&v.minFilter!==qn||v.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function et(P,v){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,v.addEventListener("dispose",U));let lt=v.source,pt=h.get(lt);pt===void 0&&(pt={},h.set(lt,pt));let ot=I(v);if(ot!==P.__cacheKey){pt[ot]===void 0&&(pt[ot]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pt[ot].usedTimes++;let Pt=pt[P.__cacheKey];Pt!==void 0&&(pt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&_(v)),P.__cacheKey=ot,P.__webglTexture=pt[ot].texture}return K}function ct(P,v,K){return Math.floor(Math.floor(P/K)/v)}function T(P,v,K,lt){let ot=P.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,K,lt,v.data);else{ot.sort((_t,At)=>_t.start-At.start);let Pt=0;for(let _t=1;_t<ot.length;_t++){let At=ot[Pt],Vt=ot[_t],Ft=At.start+At.count,wt=ct(Vt.start,v.width,4),Yt=ct(At.start,v.width,4);Vt.start<=Ft+1&&wt===Yt&&ct(Vt.start+Vt.count-1,v.width,4)===wt?At.count=Math.max(At.count,Vt.start+Vt.count-At.start):(++Pt,ot[Pt]=Vt)}ot.length=Pt+1;let vt=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),Nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let _t=0,At=ot.length;_t<At;_t++){let Vt=ot[_t],Ft=Math.floor(Vt.start/4),wt=Math.ceil(Vt.count/4),Yt=Ft%v.width,Y=Math.floor(Ft/v.width),yt=wt,St=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(i.TEXTURE_2D,0,Yt,Y,yt,St,K,lt,v.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function B(P,v,K){let lt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(lt=i.TEXTURE_3D);let pt=et(P,v),ot=v.source;e.bindTexture(lt,P.__webglTexture,i.TEXTURE0+K);let Pt=n.get(ot);if(ot.version!==Pt.__version||pt===!0){e.activeTexture(i.TEXTURE0+K);let vt=te.getPrimaries(te.workingColorSpace),Dt=v.colorSpace===Rn?null:te.getPrimaries(v.colorSpace),Nt=v.colorSpace===Rn||vt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let _t=x(v.image,!1,r.maxTextureSize);_t=se(v,_t);let At=s.convert(v.format,v.colorSpace),Vt=s.convert(v.type),Ft=A(v.internalFormat,At,Vt,v.colorSpace,v.isVideoTexture);W(lt,v);let wt,Yt=v.mipmaps,Y=v.isVideoTexture!==!0,yt=Pt.__version===void 0||pt===!0,St=ot.dataReady,It=R(v,_t);if(v.isDepthTexture)Ft=E(v.format===Gi,v.type),yt&&(Y?e.texStorage2D(i.TEXTURE_2D,1,Ft,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Ft,_t.width,_t.height,0,At,Vt,null));else if(v.isDataTexture)if(Yt.length>0){Y&&yt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,Yt[0].width,Yt[0].height);for(let gt=0,dt=Yt.length;gt<dt;gt++)wt=Yt[gt],Y?St&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,wt.width,wt.height,At,Vt,wt.data):e.texImage2D(i.TEXTURE_2D,gt,Ft,wt.width,wt.height,0,At,Vt,wt.data);v.generateMipmaps=!1}else Y?(yt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,_t.width,_t.height),St&&T(v,_t,At,Vt)):e.texImage2D(i.TEXTURE_2D,0,Ft,_t.width,_t.height,0,At,Vt,_t.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Y&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,Yt[0].width,Yt[0].height,_t.depth);for(let gt=0,dt=Yt.length;gt<dt;gt++)if(wt=Yt[gt],v.format!==Qe)if(At!==null)if(Y){if(St)if(v.layerUpdates.size>0){let Ut=ol(wt.width,wt.height,v.format,v.type);for(let Xt of v.layerUpdates){let ce=wt.data.subarray(Xt*Ut/wt.data.BYTES_PER_ELEMENT,(Xt+1)*Ut/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Xt,wt.width,wt.height,1,At,ce)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,wt.width,wt.height,_t.depth,At,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Ft,wt.width,wt.height,_t.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,wt.width,wt.height,_t.depth,At,Vt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Ft,wt.width,wt.height,_t.depth,0,At,Vt,wt.data)}else{Y&&yt&&e.texStorage2D(i.TEXTURE_2D,It,Ft,Yt[0].width,Yt[0].height);for(let gt=0,dt=Yt.length;gt<dt;gt++)wt=Yt[gt],v.format!==Qe?At!==null?Y?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,wt.width,wt.height,At,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Ft,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?St&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,wt.width,wt.height,At,Vt,wt.data):e.texImage2D(i.TEXTURE_2D,gt,Ft,wt.width,wt.height,0,At,Vt,wt.data)}else if(v.isDataArrayTexture)if(Y){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ft,_t.width,_t.height,_t.depth),St)if(v.layerUpdates.size>0){let gt=ol(_t.width,_t.height,v.format,v.type);for(let dt of v.layerUpdates){let Ut=_t.data.subarray(dt*gt/_t.data.BYTES_PER_ELEMENT,(dt+1)*gt/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,_t.width,_t.height,1,At,Vt,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,At,Vt,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,_t.width,_t.height,_t.depth,0,At,Vt,_t.data);else if(v.isData3DTexture)Y?(yt&&e.texStorage3D(i.TEXTURE_3D,It,Ft,_t.width,_t.height,_t.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,At,Vt,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,_t.width,_t.height,_t.depth,0,At,Vt,_t.data);else if(v.isFramebufferTexture){if(yt)if(Y)e.texStorage2D(i.TEXTURE_2D,It,Ft,_t.width,_t.height);else{let gt=_t.width,dt=_t.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Ft,gt,dt,0,At,Vt,null),gt>>=1,dt>>=1}}else if(Yt.length>0){if(Y&&yt){let gt=jt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,It,Ft,gt.width,gt.height)}for(let gt=0,dt=Yt.length;gt<dt;gt++)wt=Yt[gt],Y?St&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,At,Vt,wt):e.texImage2D(i.TEXTURE_2D,gt,Ft,At,Vt,wt);v.generateMipmaps=!1}else if(Y){if(yt){let gt=jt(_t);e.texStorage2D(i.TEXTURE_2D,It,Ft,gt.width,gt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Vt,_t)}else e.texImage2D(i.TEXTURE_2D,0,Ft,At,Vt,_t);m(v)&&d(lt),Pt.__version=ot.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function z(P,v,K){if(v.image.length!==6)return;let lt=et(P,v),pt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let ot=n.get(pt);if(pt.version!==ot.__version||lt===!0){e.activeTexture(i.TEXTURE0+K);let Pt=te.getPrimaries(te.workingColorSpace),vt=v.colorSpace===Rn?null:te.getPrimaries(v.colorSpace),Dt=v.colorSpace===Rn||Pt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Nt=v.isCompressedTexture||v.image[0].isCompressedTexture,_t=v.image[0]&&v.image[0].isDataTexture,At=[];for(let dt=0;dt<6;dt++)!Nt&&!_t?At[dt]=x(v.image[dt],!0,r.maxCubemapSize):At[dt]=_t?v.image[dt].image:v.image[dt],At[dt]=se(v,At[dt]);let Vt=At[0],Ft=s.convert(v.format,v.colorSpace),wt=s.convert(v.type),Yt=A(v.internalFormat,Ft,wt,v.colorSpace),Y=v.isVideoTexture!==!0,yt=ot.__version===void 0||lt===!0,St=pt.dataReady,It=R(v,Vt);W(i.TEXTURE_CUBE_MAP,v);let gt;if(Nt){Y&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Yt,Vt.width,Vt.height);for(let dt=0;dt<6;dt++){gt=At[dt].mipmaps;for(let Ut=0;Ut<gt.length;Ut++){let Xt=gt[Ut];v.format!==Qe?Ft!==null?Y?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,0,0,Xt.width,Xt.height,Ft,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,Yt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,0,0,Xt.width,Xt.height,Ft,wt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,Yt,Xt.width,Xt.height,0,Ft,wt,Xt.data)}}}else{if(gt=v.mipmaps,Y&&yt){gt.length>0&&It++;let dt=jt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Yt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(_t){Y?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,At[dt].width,At[dt].height,Ft,wt,At[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Yt,At[dt].width,At[dt].height,0,Ft,wt,At[dt].data);for(let Ut=0;Ut<gt.length;Ut++){let ce=gt[Ut].image[dt].image;Y?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,0,0,ce.width,ce.height,Ft,wt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,Yt,ce.width,ce.height,0,Ft,wt,ce.data)}}else{Y?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ft,wt,At[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Yt,Ft,wt,At[dt]);for(let Ut=0;Ut<gt.length;Ut++){let Xt=gt[Ut];Y?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,0,0,Ft,wt,Xt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,Yt,Ft,wt,Xt.image[dt])}}}m(v)&&d(i.TEXTURE_CUBE_MAP),ot.__version=pt.version,v.onUpdate&&v.onUpdate(v)}P.__version=v.version}function rt(P,v,K,lt,pt,ot){let Pt=s.convert(K.format,K.colorSpace),vt=s.convert(K.type),Dt=A(K.internalFormat,Pt,vt,K.colorSpace),Nt=n.get(v),_t=n.get(K);if(_t.__renderTarget=v,!Nt.__hasExternalTextures){let At=Math.max(1,v.width>>ot),Vt=Math.max(1,v.height>>ot);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ot,Dt,At,Vt,v.depth,0,Pt,vt,null):e.texImage2D(pt,ot,Dt,At,Vt,0,Pt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,pt,_t.__webglTexture,0,Rt(v)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,pt,_t.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(P,v,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),v.depthBuffer){let lt=v.depthTexture,pt=lt&&lt.isDepthTexture?lt.type:null,ot=E(v.stencilBuffer,pt),Pt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Rt(v);Mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,ot,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{let lt=v.textures;for(let pt=0;pt<lt.length;pt++){let ot=lt[pt],Pt=s.convert(ot.format,ot.colorSpace),vt=s.convert(ot.type),Dt=A(ot.internalFormat,Pt,vt,ot.colorSpace),Nt=Rt(v);K&&Mt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Dt,v.width,v.height):Mt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Dt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function G(P,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=n.get(v.depthTexture);lt.__renderTarget=v,(!lt.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),w(v.depthTexture,0);let pt=lt.__webglTexture,ot=Rt(v);if(v.depthTexture.format===Ui)Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(v.depthTexture.format===Gi)Mt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function j(P){let v=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),lt){let pt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,lt.removeEventListener("dispose",pt)};lt.addEventListener("dispose",pt),v.__depthDisposeCallback=pt}v.__boundDepthTexture=lt}if(P.depthTexture&&!v.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");let lt=P.texture.mipmaps;lt&&lt.length>0?G(v.__webglFramebuffer[0],P):G(v.__webglFramebuffer,P)}else if(K){v.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[lt]),v.__webglDepthbuffer[lt]===void 0)v.__webglDepthbuffer[lt]=i.createRenderbuffer(),$(v.__webglDepthbuffer[lt],P,!1);else{let pt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ot)}}else{let lt=P.texture.mipmaps;if(lt&&lt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),$(v.__webglDepthbuffer,P,!1);else{let pt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ot)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(P,v,K){let lt=n.get(P);v!==void 0&&rt(lt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&j(P)}function S(P){let v=P.texture,K=n.get(P),lt=n.get(v);P.addEventListener("dispose",N);let pt=P.textures,ot=P.isWebGLCubeRenderTarget===!0,Pt=pt.length>1;if(Pt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=v.version,o.memory.textures++),ot){K.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer[vt]=[];for(let Dt=0;Dt<v.mipmaps.length;Dt++)K.__webglFramebuffer[vt][Dt]=i.createFramebuffer()}else K.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer=[];for(let vt=0;vt<v.mipmaps.length;vt++)K.__webglFramebuffer[vt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let vt=0,Dt=pt.length;vt<Dt;vt++){let Nt=n.get(pt[vt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Mt(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let vt=0;vt<pt.length;vt++){let Dt=pt[vt];K.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[vt]);let Nt=s.convert(Dt.format,Dt.colorSpace),_t=s.convert(Dt.type),At=A(Dt.internalFormat,Nt,_t,Dt.colorSpace,P.isXRRenderTarget===!0),Vt=Rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,At,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,K.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),$(K.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),W(i.TEXTURE_CUBE_MAP,v);for(let vt=0;vt<6;vt++)if(v.mipmaps&&v.mipmaps.length>0)for(let Dt=0;Dt<v.mipmaps.length;Dt++)rt(K.__webglFramebuffer[vt][Dt],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt);else rt(K.__webglFramebuffer[vt],P,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(v)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let vt=0,Dt=pt.length;vt<Dt;vt++){let Nt=pt[vt],_t=n.get(Nt),At=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(At=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,_t.__webglTexture),W(At,Nt),rt(K.__webglFramebuffer,P,Nt,i.COLOR_ATTACHMENT0+vt,At,0),m(Nt)&&d(At)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(vt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,lt.__webglTexture),W(vt,v),v.mipmaps&&v.mipmaps.length>0)for(let Dt=0;Dt<v.mipmaps.length;Dt++)rt(K.__webglFramebuffer[Dt],P,v,i.COLOR_ATTACHMENT0,vt,Dt);else rt(K.__webglFramebuffer,P,v,i.COLOR_ATTACHMENT0,vt,0);m(v)&&d(vt),e.unbindTexture()}P.depthBuffer&&j(P)}function tt(P){let v=P.textures;for(let K=0,lt=v.length;K<lt;K++){let pt=v[K];if(m(pt)){let ot=M(P),Pt=n.get(pt).__webglTexture;e.bindTexture(ot,Pt),d(ot),e.unbindTexture()}}}let nt=[],ht=[];function ut(P){if(P.samples>0){if(Mt(P)===!1){let v=P.textures,K=P.width,lt=P.height,pt=i.COLOR_BUFFER_BIT,ot=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),vt=v.length>1;if(vt)for(let Nt=0;Nt<v.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Dt=P.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Nt=0;Nt<v.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Nt]);let _t=n.get(v[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,K,lt,0,0,K,lt,pt,i.NEAREST),l===!0&&(nt.length=0,ht.length=0,nt.push(i.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(nt.push(ot),ht.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Nt=0;Nt<v.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Nt]);let _t=n.get(v[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,_t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let v=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Rt(P){return Math.min(r.maxSamples,P.samples)}function Mt(P){let v=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ot(P){let v=o.render.frame;u.get(P)!==v&&(u.set(P,v),P.update())}function se(P,v){let K=P.colorSpace,lt=P.format,pt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==oi&&K!==Rn&&(te.getTransfer(K)===oe?(lt!==Qe||pt!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),v}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=H,this.setTexture2D=w,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=O,this.rebindTextures=ft,this.setupRenderTarget=S,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Mt}function sg(i,t){function e(n,r=Rn){let s,o=te.getTransfer(r);if(n===un)return i.UNSIGNED_BYTE;if(n===Ks)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qs)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Za)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$a)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qa)return i.BYTE;if(n===Ya)return i.SHORT;if(n===ki)return i.UNSIGNED_SHORT;if(n===Js)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Ja)return i.ALPHA;if(n===Ka)return i.RGB;if(n===Qe)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===js)return i.RED_INTEGER;if(n===ja)return i.RG;if(n===to)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===Rr||n===Ir||n===Pr||n===Dr)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ir)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===ro||n===so)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===no)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===ao||n===lo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===oo||n===ao)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===lo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===So||n===bo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===co)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===po)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===go)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_o)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===So)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Eo||n===wo||n===To)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Eo)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ao||n===Co||n===Ro||n===Io)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ao)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:og,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new wr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends bn{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,p=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new yl,d={},M=e.getContextAttributes(),A=null,E=null,R=[],U=[],N=new Jt,X=null,_=new ye;_.viewport=new ge;let y=new ye;y.viewport=new ge;let D=[_,y],H=new zs,F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let z=R[B];return z===void 0&&(z=new Bi,R[B]=z),z.getTargetRaySpace()},this.getControllerGrip=function(B){let z=R[B];return z===void 0&&(z=new Bi,R[B]=z),z.getGripSpace()},this.getHand=function(B){let z=R[B];return z===void 0&&(z=new Bi,R[B]=z),z.getHandSpace()};function w(B){let z=U.indexOf(B.inputSource);if(z===-1)return;let rt=R[z];rt!==void 0&&(rt.update(B.inputSource,B.frame,c||o),rt.dispatchEvent({type:B.type,data:B.inputSource}))}function L(){r.removeEventListener("select",w),r.removeEventListener("selectstart",w),r.removeEventListener("selectend",w),r.removeEventListener("squeeze",w),r.removeEventListener("squeezestart",w),r.removeEventListener("squeezeend",w),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",q);for(let B=0;B<R.length;B++){let z=U[B];z!==null&&(U[B]=null,R[B].disconnect(z))}F=null,I=null,m.reset();for(let B in d)delete d[B];t.setRenderTarget(A),f=null,h=null,p=null,r=null,E=null,T.stop(),n.isPresenting=!1,t.setPixelRatio(X),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(r,e)),p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(A=t.getRenderTarget(),r.addEventListener("select",w),r.addEventListener("selectstart",w),r.addEventListener("selectend",w),r.addEventListener("squeeze",w),r.addEventListener("squeezestart",w),r.addEventListener("squeezeend",w),r.addEventListener("end",L),r.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await e.makeXRCompatible(),X=t.getPixelRatio(),t.getSize(N),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,$=null,G=null;M.depth&&(G=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=M.stencil?Gi:Ui,$=M.stencil?Vi:Yn);let j={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(j),r.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new ln(h.textureWidth,h.textureHeight,{format:Qe,type:un,depthTexture:new br(h.textureWidth,h.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,rt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new ln(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:un,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),T.setContext(r),T.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(B){for(let z=0;z<B.removed.length;z++){let rt=B.removed[z],$=U.indexOf(rt);$>=0&&(U[$]=null,R[$].disconnect(rt))}for(let z=0;z<B.added.length;z++){let rt=B.added[z],$=U.indexOf(rt);if($===-1){for(let j=0;j<R.length;j++)if(j>=U.length){U.push(rt),$=j;break}else if(U[j]===null){U[j]=rt,$=j;break}if($===-1)break}let G=R[$];G&&G.connect(rt)}}let O=new Q,C=new Q;function V(B,z,rt){O.setFromMatrixPosition(z.matrixWorld),C.setFromMatrixPosition(rt.matrixWorld);let $=O.distanceTo(C),G=z.projectionMatrix.elements,j=rt.projectionMatrix.elements,ft=G[14]/(G[10]-1),S=G[14]/(G[10]+1),tt=(G[9]+1)/G[5],nt=(G[9]-1)/G[5],ht=(G[8]-1)/G[0],ut=(j[8]+1)/j[0],Rt=ft*ht,Mt=ft*ut,Ot=$/(-ht+ut),se=Ot*-ht;if(z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(se),B.translateZ(Ot),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),G[10]===-1)B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let jt=ft+Ot,P=S+Ot,v=Rt-se,K=Mt+($-se),lt=tt*S/P*jt,pt=nt*S/P*jt;B.projectionMatrix.makePerspective(v,K,lt,pt,jt,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function k(B,z){z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let z=B.near,rt=B.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),H.near=y.near=_.near=z,H.far=y.far=_.far=rt,(F!==H.near||I!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),F=H.near,I=H.far),H.layers.mask=B.layers.mask|6,_.layers.mask=H.layers.mask&3,y.layers.mask=H.layers.mask&5;let $=B.parent,G=H.cameras;k(H,$);for(let j=0;j<G.length;j++)k(G[j],$);G.length===2?V(H,_,y):H.projectionMatrix.copy(_.projectionMatrix),W(B,H,$)};function W(B,z,rt){rt===null?B.matrix.copy(z.matrixWorld):(B.matrix.copy(rt.matrixWorld),B.matrix.invert(),B.matrix.multiply(z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Ms*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(B){l=B,h!==null&&(h.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(B){return d[B]};let et=null;function ct(B,z){if(u=z.getViewerPose(c||o),g=z,u!==null){let rt=u.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let $=!1;rt.length!==H.cameras.length&&(H.cameras.length=0,$=!0);for(let S=0;S<rt.length;S++){let tt=rt[S],nt=null;if(f!==null)nt=f.getViewport(tt);else{let ut=p.getViewSubImage(h,tt);nt=ut.viewport,S===0&&(t.setRenderTargetTextures(E,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(E))}let ht=D[S];ht===void 0&&(ht=new ye,ht.layers.enable(S),ht.viewport=new ge,D[S]=ht),ht.matrix.fromArray(tt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(tt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(nt.x,nt.y,nt.width,nt.height),S===0&&(H.matrix.copy(ht.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),$===!0&&H.cameras.push(ht)}let G=r.enabledFeatures;if(G&&G.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let S=p.getDepthInformation(rt[0]);S&&S.isValid&&S.texture&&m.init(S,r.renderState)}if(G&&G.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let S=0;S<rt.length;S++){let tt=rt[S].camera;if(tt){let nt=d[tt];nt||(nt=new Er,d[tt]=nt);let ht=p.getCameraImage(tt);nt.sourceTexture=ht}}}}for(let rt=0;rt<R.length;rt++){let $=U[rt],G=R[rt];$!==null&&G!==void 0&&G.update($,z,c||o)}et&&et(B,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),g=null}let T=new Yh;T.setAnimationLoop(ct),this.setAnimationLoop=function(B){et=B},this.dispose=function(){}}},fi=new cn,lg=new ve;function cg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,il(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,M,A,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),p(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&f(m,d,E)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,M,A):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Le&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Le&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),A=M.envMap,E=M.envMapRotation;A&&(m.envMap.value=A,fi.copy(E),fi.x*=-1,fi.y*=-1,fi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fi.y*=-1,fi.z*=-1),m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(fi)),m.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,A){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=A*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function p(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Le&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function hg(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){let E=A.program;n.uniformBlockBinding(M,E)}function c(M,A){let E=r[M.id];E===void 0&&(g(M),E=u(M),r[M.id]=E,M.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(M,R);let U=t.render.frame;s[M.id]!==U&&(h(M),s[M.id]=U)}function u(M){let A=p();M.__bindingPointIndex=A;let E=i.createBuffer(),R=M.__size,U=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,R,U),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function p(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let A=r[M.id],E=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let U=0,N=E.length;U<N;U++){let X=Array.isArray(E[U])?E[U]:[E[U]];for(let _=0,y=X.length;_<y;_++){let D=X[_];if(f(D,U,_,R)===!0){let H=D.__offset,F=Array.isArray(D.value)?D.value:[D.value],I=0;for(let w=0;w<F.length;w++){let L=F[w],q=x(L);typeof L=="number"||typeof L=="boolean"?(D.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,H+I,D.__data)):L.isMatrix3?(D.__data[0]=L.elements[0],D.__data[1]=L.elements[1],D.__data[2]=L.elements[2],D.__data[3]=0,D.__data[4]=L.elements[3],D.__data[5]=L.elements[4],D.__data[6]=L.elements[5],D.__data[7]=0,D.__data[8]=L.elements[6],D.__data[9]=L.elements[7],D.__data[10]=L.elements[8],D.__data[11]=0):(L.toArray(D.__data,I),I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,A,E,R){let U=M.value,N=A+"_"+E;if(R[N]===void 0)return typeof U=="number"||typeof U=="boolean"?R[N]=U:R[N]=U.clone(),!0;{let X=R[N];if(typeof U=="number"||typeof U=="boolean"){if(X!==U)return R[N]=U,!0}else if(X.equals(U)===!1)return X.copy(U),!0}return!1}function g(M){let A=M.uniforms,E=0,R=16;for(let N=0,X=A.length;N<X;N++){let _=Array.isArray(A[N])?A[N]:[A[N]];for(let y=0,D=_.length;y<D;y++){let H=_[y],F=Array.isArray(H.value)?H.value:[H.value];for(let I=0,w=F.length;I<w;I++){let L=F[I],q=x(L),O=E%R,C=O%q.boundary,V=O+C;E+=C,V!==0&&R-V<q.storage&&(E+=R-V),H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=E,E+=q.storage}}}let U=E%R;return U>0&&(E+=R-U),M.__size=E,M.__cache={},this}function x(M){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),A}function m(M){let A=M.target;A.removeEventListener("dispose",m);let E=o.indexOf(A.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function d(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Zn=class{constructor(t={}){let{canvas:e=yh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,M=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1;this._outputColorSpace=Ve;let U=0,N=0,X=null,_=-1,y=null,D=new ge,H=new ge,F=null,I=new Wt(0),w=0,L=e.width,q=e.height,O=1,C=null,V=null,k=new ge(0,0,L,q),W=new ge(0,0,L,q),et=!1,ct=new Sr,T=!1,B=!1,z=new ve,rt=new Q,$=new ge,G={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ft(){return X===null?O:1}let S=n;function tt(b,Z){return e.getContext(b,Z)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",gt,!1),S===null){let Z="webgl2";if(S=tt(Z,b),S===null)throw tt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let nt,ht,ut,Rt,Mt,Ot,se,jt,P,v,K,lt,pt,ot,Pt,vt,Dt,Nt,_t,At,Vt,Ft,wt,Yt;function Y(){nt=new Cm(S),nt.init(),Ft=new sg(S,nt),ht=new Mm(S,nt,t,Ft),ut=new ig(S,nt),ht.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),Rt=new Pm(S),Mt=new W0,Ot=new rg(S,nt,ut,Mt,ht,Ft,Rt),se=new bm(E),jt=new Am(E),P=new Fd(S),wt=new ym(S,P),v=new Rm(S,P,Rt,wt),K=new Lm(S,v,P,Rt),_t=new Dm(S,ht,Ot),vt=new Sm(Mt),lt=new G0(E,se,jt,nt,ht,wt,vt),pt=new cg(E,Mt),ot=new q0,Pt=new Q0(nt),Nt=new _m(E,se,jt,ut,K,f,l),Dt=new eg(E,K,ht),Yt=new hg(S,Rt,ht,ut),At=new vm(S,nt,Rt),Vt=new Im(S,nt,Rt),Rt.programs=lt.programs,E.capabilities=ht,E.extensions=nt,E.properties=Mt,E.renderLists=ot,E.shadowMap=Dt,E.state=ut,E.info=Rt}Y();let yt=new vl(E,S);this.xr=yt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let b=nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(b){b!==void 0&&(O=b,this.setSize(L,q,!1))},this.getSize=function(b){return b.set(L,q)},this.setSize=function(b,Z,it=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=b,q=Z,e.width=Math.floor(b*O),e.height=Math.floor(Z*O),it===!0&&(e.style.width=b+"px",e.style.height=Z+"px"),this.setViewport(0,0,b,Z)},this.getDrawingBufferSize=function(b){return b.set(L*O,q*O).floor()},this.setDrawingBufferSize=function(b,Z,it){L=b,q=Z,O=it,e.width=Math.floor(b*it),e.height=Math.floor(Z*it),this.setViewport(0,0,b,Z)},this.getCurrentViewport=function(b){return b.copy(D)},this.getViewport=function(b){return b.copy(k)},this.setViewport=function(b,Z,it,st){b.isVector4?k.set(b.x,b.y,b.z,b.w):k.set(b,Z,it,st),ut.viewport(D.copy(k).multiplyScalar(O).round())},this.getScissor=function(b){return b.copy(W)},this.setScissor=function(b,Z,it,st){b.isVector4?W.set(b.x,b.y,b.z,b.w):W.set(b,Z,it,st),ut.scissor(H.copy(W).multiplyScalar(O).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(b){ut.setScissorTest(et=b)},this.setOpaqueSort=function(b){C=b},this.setTransparentSort=function(b){V=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(b=!0,Z=!0,it=!0){let st=0;if(b){let J=!1;if(X!==null){let xt=X.texture.format;J=xt===eo||xt===to||xt===js}if(J){let xt=X.texture.type,Tt=xt===un||xt===Yn||xt===ki||xt===Vi||xt===Ks||xt===Qs,Lt=Nt.getClearColor(),Ct=Nt.getClearAlpha(),Ht=Lt.r,Gt=Lt.g,Bt=Lt.b;Tt?(g[0]=Ht,g[1]=Gt,g[2]=Bt,g[3]=Ct,S.clearBufferuiv(S.COLOR,0,g)):(x[0]=Ht,x[1]=Gt,x[2]=Bt,x[3]=Ct,S.clearBufferiv(S.COLOR,0,x))}else st|=S.COLOR_BUFFER_BIT}Z&&(st|=S.DEPTH_BUFFER_BIT),it&&(st|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Nt.dispose(),ot.dispose(),Pt.dispose(),Mt.dispose(),se.dispose(),jt.dispose(),K.dispose(),wt.dispose(),Yt.dispose(),lt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",on),yt.removeEventListener("sessionend",Yl),Jn.stop()};function St(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let b=Rt.autoReset,Z=Dt.enabled,it=Dt.autoUpdate,st=Dt.needsUpdate,J=Dt.type;Y(),Rt.autoReset=b,Dt.enabled=Z,Dt.autoUpdate=it,Dt.needsUpdate=st,Dt.type=J}function gt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function dt(b){let Z=b.target;Z.removeEventListener("dispose",dt),Ut(Z)}function Ut(b){Xt(b),Mt.remove(b)}function Xt(b){let Z=Mt.get(b).programs;Z!==void 0&&(Z.forEach(function(it){lt.releaseProgram(it)}),b.isShaderMaterial&&lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,Z,it,st,J,xt){Z===null&&(Z=G);let Tt=J.isMesh&&J.matrixWorld.determinant()<0,Lt=Ou(b,Z,it,st,J);ut.setMaterial(st,Tt);let Ct=it.index,Ht=1;if(st.wireframe===!0){if(Ct=v.getWireframeAttribute(it),Ct===void 0)return;Ht=2}let Gt=it.drawRange,Bt=it.attributes.position,$t=Gt.start*Ht,ae=(Gt.start+Gt.count)*Ht;xt!==null&&($t=Math.max($t,xt.start*Ht),ae=Math.min(ae,(xt.start+xt.count)*Ht)),Ct!==null?($t=Math.max($t,0),ae=Math.min(ae,Ct.count)):Bt!=null&&($t=Math.max($t,0),ae=Math.min(ae,Bt.count));let me=ae-$t;if(me<0||me===1/0)return;wt.setup(J,st,Lt,it,Ct);let ue,le=At;if(Ct!==null&&(ue=P.get(Ct),le=Vt,le.setIndex(ue)),J.isMesh)st.wireframe===!0?(ut.setLineWidth(st.wireframeLinewidth*ft()),le.setMode(S.LINES)):le.setMode(S.TRIANGLES);else if(J.isLine){let kt=st.linewidth;kt===void 0&&(kt=1),ut.setLineWidth(kt*ft()),J.isLineSegments?le.setMode(S.LINES):J.isLineLoop?le.setMode(S.LINE_LOOP):le.setMode(S.LINE_STRIP)}else J.isPoints?le.setMode(S.POINTS):J.isSprite&&le.setMode(S.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ni("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),le.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))le.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let kt=J._multiDrawStarts,fe=J._multiDrawCounts,ee=J._multiDrawCount,Be=Ct?P.get(Ct).bytesPerElement:1,yi=Mt.get(st).currentProgram.getUniforms();for(let ze=0;ze<ee;ze++)yi.setValue(S,"_gl_DrawID",ze),le.render(kt[ze]/Be,fe[ze])}else if(J.isInstancedMesh)le.renderInstances($t,me,J.count);else if(it.isInstancedBufferGeometry){let kt=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,fe=Math.min(it.instanceCount,kt);le.renderInstances($t,me,fe)}else le.render($t,me)};function ce(b,Z,it){b.transparent===!0&&b.side===Oe&&b.forceSinglePass===!1?(b.side=Le,b.needsUpdate=!0,qr(b,Z,it),b.side=Sn,b.needsUpdate=!0,qr(b,Z,it),b.side=Oe):qr(b,Z,it)}this.compile=function(b,Z,it=null){it===null&&(it=b),d=Pt.get(it),d.init(Z),A.push(d),it.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),b!==it&&b.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(d.pushLight(J),J.castShadow&&d.pushShadow(J))}),d.setupLights();let st=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xt=J.material;if(xt)if(Array.isArray(xt))for(let Tt=0;Tt<xt.length;Tt++){let Lt=xt[Tt];ce(Lt,it,J),st.add(Lt)}else ce(xt,it,J),st.add(xt)}),d=A.pop(),st},this.compileAsync=function(b,Z,it=null){let st=this.compile(b,Z,it);return new Promise(J=>{function xt(){if(st.forEach(function(Tt){Mt.get(Tt).currentProgram.isReady()&&st.delete(Tt)}),st.size===0){J(b);return}setTimeout(xt,10)}nt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let re=null;function mn(b){re&&re(b)}function on(){Jn.stop()}function Yl(){Jn.start()}let Jn=new Yh;Jn.setAnimationLoop(mn),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(b){re=b,yt.setAnimationLoop(b),b===null?Jn.stop():Jn.start()},yt.addEventListener("sessionstart",on),yt.addEventListener("sessionend",Yl),this.render=function(b,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Z),Z=yt.getCamera()),b.isScene===!0&&b.onBeforeRender(E,b,Z,X),d=Pt.get(b,A.length),d.init(Z),A.push(d),z.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ct.setFromProjectionMatrix(z,nn,Z.reversedDepth),B=this.localClippingEnabled,T=vt.init(this.clippingPlanes,B),m=ot.get(b,M.length),m.init(),M.push(m),yt.enabled===!0&&yt.isPresenting===!0){let xt=E.xr.getDepthSensingMesh();xt!==null&&ta(xt,Z,-1/0,E.sortObjects)}ta(b,Z,0,E.sortObjects),m.finish(),E.sortObjects===!0&&m.sort(C,V),j=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,j&&Nt.addToRenderList(m,b),this.info.render.frame++,T===!0&&vt.beginShadows();let it=d.state.shadowsArray;Dt.render(it,b,Z),T===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let st=m.opaque,J=m.transmissive;if(d.setupLights(),Z.isArrayCamera){let xt=Z.cameras;if(J.length>0)for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++){let Ct=xt[Tt];$l(st,J,b,Ct)}j&&Nt.render(b);for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++){let Ct=xt[Tt];Zl(m,b,Ct,Ct.viewport)}}else J.length>0&&$l(st,J,b,Z),j&&Nt.render(b),Zl(m,b,Z);X!==null&&N===0&&(Ot.updateMultisampleRenderTarget(X),Ot.updateRenderTargetMipmap(X)),b.isScene===!0&&b.onAfterRender(E,b,Z),wt.resetDefaultState(),_=-1,y=null,A.pop(),A.length>0?(d=A[A.length-1],T===!0&&vt.setGlobalState(E.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ta(b,Z,it,st){if(b.visible===!1)return;if(b.layers.test(Z.layers)){if(b.isGroup)it=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Z);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ct.intersectsSprite(b)){st&&$.setFromMatrixPosition(b.matrixWorld).applyMatrix4(z);let Tt=K.update(b),Lt=b.material;Lt.visible&&m.push(b,Tt,Lt,it,$.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ct.intersectsObject(b))){let Tt=K.update(b),Lt=b.material;if(st&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$.copy(b.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),$.copy(Tt.boundingSphere.center)),$.applyMatrix4(b.matrixWorld).applyMatrix4(z)),Array.isArray(Lt)){let Ct=Tt.groups;for(let Ht=0,Gt=Ct.length;Ht<Gt;Ht++){let Bt=Ct[Ht],$t=Lt[Bt.materialIndex];$t&&$t.visible&&m.push(b,Tt,$t,it,$.z,Bt)}}else Lt.visible&&m.push(b,Tt,Lt,it,$.z,null)}}let xt=b.children;for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++)ta(xt[Tt],Z,it,st)}function Zl(b,Z,it,st){let J=b.opaque,xt=b.transmissive,Tt=b.transparent;d.setupLightsView(it),T===!0&&vt.setGlobalState(E.clippingPlanes,it),st&&ut.viewport(D.copy(st)),J.length>0&&Xr(J,Z,it),xt.length>0&&Xr(xt,Z,it),Tt.length>0&&Xr(Tt,Z,it),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function $l(b,Z,it,st){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[st.id]===void 0&&(d.state.transmissionRenderTarget[st.id]=new ln(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Hi:un,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let xt=d.state.transmissionRenderTarget[st.id],Tt=st.viewport||D;xt.setSize(Tt.z*E.transmissionResolutionScale,Tt.w*E.transmissionResolutionScale);let Lt=E.getRenderTarget(),Ct=E.getActiveCubeFace(),Ht=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(I),w=E.getClearAlpha(),w<1&&E.setClearColor(16777215,.5),E.clear(),j&&Nt.render(it);let Gt=E.toneMapping;E.toneMapping=Cn;let Bt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),d.setupLightsView(st),T===!0&&vt.setGlobalState(E.clippingPlanes,st),Xr(b,it,st),Ot.updateMultisampleRenderTarget(xt),Ot.updateRenderTargetMipmap(xt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ae=0,me=Z.length;ae<me;ae++){let ue=Z[ae],le=ue.object,kt=ue.geometry,fe=ue.material,ee=ue.group;if(fe.side===Oe&&le.layers.test(st.layers)){let Be=fe.side;fe.side=Le,fe.needsUpdate=!0,Jl(le,it,st,kt,fe,ee),fe.side=Be,fe.needsUpdate=!0,$t=!0}}$t===!0&&(Ot.updateMultisampleRenderTarget(xt),Ot.updateRenderTargetMipmap(xt))}E.setRenderTarget(Lt,Ct,Ht),E.setClearColor(I,w),Bt!==void 0&&(st.viewport=Bt),E.toneMapping=Gt}function Xr(b,Z,it){let st=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,xt=b.length;J<xt;J++){let Tt=b[J],Lt=Tt.object,Ct=Tt.geometry,Ht=Tt.group,Gt=Tt.material;Gt.allowOverride===!0&&st!==null&&(Gt=st),Lt.layers.test(it.layers)&&Jl(Lt,Z,it,Ct,Gt,Ht)}}function Jl(b,Z,it,st,J,xt){b.onBeforeRender(E,Z,it,st,J,xt),b.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(E,Z,it,st,b,xt),J.transparent===!0&&J.side===Oe&&J.forceSinglePass===!1?(J.side=Le,J.needsUpdate=!0,E.renderBufferDirect(it,Z,st,J,b,xt),J.side=Sn,J.needsUpdate=!0,E.renderBufferDirect(it,Z,st,J,b,xt),J.side=Oe):E.renderBufferDirect(it,Z,st,J,b,xt),b.onAfterRender(E,Z,it,st,J,xt)}function qr(b,Z,it){Z.isScene!==!0&&(Z=G);let st=Mt.get(b),J=d.state.lights,xt=d.state.shadowsArray,Tt=J.state.version,Lt=lt.getParameters(b,J.state,xt,Z,it),Ct=lt.getProgramCacheKey(Lt),Ht=st.programs;st.environment=b.isMeshStandardMaterial?Z.environment:null,st.fog=Z.fog,st.envMap=(b.isMeshStandardMaterial?jt:se).get(b.envMap||st.environment),st.envMapRotation=st.environment!==null&&b.envMap===null?Z.environmentRotation:b.envMapRotation,Ht===void 0&&(b.addEventListener("dispose",dt),Ht=new Map,st.programs=Ht);let Gt=Ht.get(Ct);if(Gt!==void 0){if(st.currentProgram===Gt&&st.lightsStateVersion===Tt)return Ql(b,Lt),Gt}else Lt.uniforms=lt.getUniforms(b),b.onBeforeCompile(Lt,E),Gt=lt.acquireProgram(Lt,Ct),Ht.set(Ct,Gt),st.uniforms=Lt.uniforms;let Bt=st.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Bt.clippingPlanes=vt.uniform),Ql(b,Lt),st.needsLights=zu(b),st.lightsStateVersion=Tt,st.needsLights&&(Bt.ambientLightColor.value=J.state.ambient,Bt.lightProbe.value=J.state.probe,Bt.directionalLights.value=J.state.directional,Bt.directionalLightShadows.value=J.state.directionalShadow,Bt.spotLights.value=J.state.spot,Bt.spotLightShadows.value=J.state.spotShadow,Bt.rectAreaLights.value=J.state.rectArea,Bt.ltc_1.value=J.state.rectAreaLTC1,Bt.ltc_2.value=J.state.rectAreaLTC2,Bt.pointLights.value=J.state.point,Bt.pointLightShadows.value=J.state.pointShadow,Bt.hemisphereLights.value=J.state.hemi,Bt.directionalShadowMap.value=J.state.directionalShadowMap,Bt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Bt.spotShadowMap.value=J.state.spotShadowMap,Bt.spotLightMatrix.value=J.state.spotLightMatrix,Bt.spotLightMap.value=J.state.spotLightMap,Bt.pointShadowMap.value=J.state.pointShadowMap,Bt.pointShadowMatrix.value=J.state.pointShadowMatrix),st.currentProgram=Gt,st.uniformsList=null,Gt}function Kl(b){if(b.uniformsList===null){let Z=b.currentProgram.getUniforms();b.uniformsList=qi.seqWithValue(Z.seq,b.uniforms)}return b.uniformsList}function Ql(b,Z){let it=Mt.get(b);it.outputColorSpace=Z.outputColorSpace,it.batching=Z.batching,it.batchingColor=Z.batchingColor,it.instancing=Z.instancing,it.instancingColor=Z.instancingColor,it.instancingMorph=Z.instancingMorph,it.skinning=Z.skinning,it.morphTargets=Z.morphTargets,it.morphNormals=Z.morphNormals,it.morphColors=Z.morphColors,it.morphTargetsCount=Z.morphTargetsCount,it.numClippingPlanes=Z.numClippingPlanes,it.numIntersection=Z.numClipIntersection,it.vertexAlphas=Z.vertexAlphas,it.vertexTangents=Z.vertexTangents,it.toneMapping=Z.toneMapping}function Ou(b,Z,it,st,J){Z.isScene!==!0&&(Z=G),Ot.resetTextureUnits();let xt=Z.fog,Tt=st.isMeshStandardMaterial?Z.environment:null,Lt=X===null?E.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:oi,Ct=(st.isMeshStandardMaterial?jt:se).get(st.envMap||Tt),Ht=st.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,Gt=!!it.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Bt=!!it.morphAttributes.position,$t=!!it.morphAttributes.normal,ae=!!it.morphAttributes.color,me=Cn;st.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(me=E.toneMapping);let ue=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,le=ue!==void 0?ue.length:0,kt=Mt.get(st),fe=d.state.lights;if(T===!0&&(B===!0||b!==y)){let Pe=b===y&&st.id===_;vt.setState(st,b,Pe)}let ee=!1;st.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==fe.state.version||kt.outputColorSpace!==Lt||J.isBatchedMesh&&kt.batching===!1||!J.isBatchedMesh&&kt.batching===!0||J.isBatchedMesh&&kt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&kt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&kt.instancing===!1||!J.isInstancedMesh&&kt.instancing===!0||J.isSkinnedMesh&&kt.skinning===!1||!J.isSkinnedMesh&&kt.skinning===!0||J.isInstancedMesh&&kt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&kt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&kt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&kt.instancingMorph===!1&&J.morphTexture!==null||kt.envMap!==Ct||st.fog===!0&&kt.fog!==xt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==vt.numPlanes||kt.numIntersection!==vt.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Gt||kt.morphTargets!==Bt||kt.morphNormals!==$t||kt.morphColors!==ae||kt.toneMapping!==me||kt.morphTargetsCount!==le)&&(ee=!0):(ee=!0,kt.__version=st.version);let Be=kt.currentProgram;ee===!0&&(Be=qr(st,Z,J));let yi=!1,ze=!1,ir=!1,pe=Be.getUniforms(),Ze=kt.uniforms;if(ut.useProgram(Be.program)&&(yi=!0,ze=!0,ir=!0),st.id!==_&&(_=st.id,ze=!0),yi||y!==b){ut.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(S,"projectionMatrix",b.projectionMatrix),pe.setValue(S,"viewMatrix",b.matrixWorldInverse);let Ue=pe.map.cameraPosition;Ue!==void 0&&Ue.setValue(S,rt.setFromMatrixPosition(b.matrixWorld)),ht.logarithmicDepthBuffer&&pe.setValue(S,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&pe.setValue(S,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,ze=!0,ir=!0)}if(J.isSkinnedMesh){pe.setOptional(S,J,"bindMatrix"),pe.setOptional(S,J,"bindMatrixInverse");let Pe=J.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),pe.setValue(S,"boneTexture",Pe.boneTexture,Ot))}J.isBatchedMesh&&(pe.setOptional(S,J,"batchingTexture"),pe.setValue(S,"batchingTexture",J._matricesTexture,Ot),pe.setOptional(S,J,"batchingIdTexture"),pe.setValue(S,"batchingIdTexture",J._indirectTexture,Ot),pe.setOptional(S,J,"batchingColorTexture"),J._colorsTexture!==null&&pe.setValue(S,"batchingColorTexture",J._colorsTexture,Ot));let $e=it.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&_t.update(J,it,Be),(ze||kt.receiveShadow!==J.receiveShadow)&&(kt.receiveShadow=J.receiveShadow,pe.setValue(S,"receiveShadow",J.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Ze.envMap.value=Ct,Ze.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Z.environment!==null&&(Ze.envMapIntensity.value=Z.environmentIntensity),ze&&(pe.setValue(S,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&Bu(Ze,ir),xt&&st.fog===!0&&pt.refreshFogUniforms(Ze,xt),pt.refreshMaterialUniforms(Ze,st,O,q,d.state.transmissionRenderTarget[b.id]),qi.upload(S,Kl(kt),Ze,Ot)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(qi.upload(S,Kl(kt),Ze,Ot),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&pe.setValue(S,"center",J.center),pe.setValue(S,"modelViewMatrix",J.modelViewMatrix),pe.setValue(S,"normalMatrix",J.normalMatrix),pe.setValue(S,"modelMatrix",J.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){let Pe=st.uniformsGroups;for(let Ue=0,ea=Pe.length;Ue<ea;Ue++){let Kn=Pe[Ue];Yt.update(Kn,Be),Yt.bind(Kn,Be)}}return Be}function Bu(b,Z){b.ambientLightColor.needsUpdate=Z,b.lightProbe.needsUpdate=Z,b.directionalLights.needsUpdate=Z,b.directionalLightShadows.needsUpdate=Z,b.pointLights.needsUpdate=Z,b.pointLightShadows.needsUpdate=Z,b.spotLights.needsUpdate=Z,b.spotLightShadows.needsUpdate=Z,b.rectAreaLights.needsUpdate=Z,b.hemisphereLights.needsUpdate=Z}function zu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,Z,it){let st=Mt.get(b);st.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Mt.get(b.texture).__webglTexture=Z,Mt.get(b.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:it,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,Z){let it=Mt.get(b);it.__webglFramebuffer=Z,it.__useDefaultFramebuffer=Z===void 0};let ku=S.createFramebuffer();this.setRenderTarget=function(b,Z=0,it=0){X=b,U=Z,N=it;let st=!0,J=null,xt=!1,Tt=!1;if(b){let Ct=Mt.get(b);if(Ct.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(S.FRAMEBUFFER,null),st=!1;else if(Ct.__webglFramebuffer===void 0)Ot.setupRenderTarget(b);else if(Ct.__hasExternalTextures)Ot.rebindTextures(b,Mt.get(b.texture).__webglTexture,Mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Bt=b.depthTexture;if(Ct.__boundDepthTexture!==Bt){if(Bt!==null&&Mt.has(Bt)&&(b.width!==Bt.image.width||b.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(b)}}let Ht=b.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Tt=!0);let Gt=Mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Gt[Z])?J=Gt[Z][it]:J=Gt[Z],xt=!0):b.samples>0&&Ot.useMultisampledRTT(b)===!1?J=Mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Gt)?J=Gt[it]:J=Gt,D.copy(b.viewport),H.copy(b.scissor),F=b.scissorTest}else D.copy(k).multiplyScalar(O).floor(),H.copy(W).multiplyScalar(O).floor(),F=et;if(it!==0&&(J=ku),ut.bindFramebuffer(S.FRAMEBUFFER,J)&&st&&ut.drawBuffers(b,J),ut.viewport(D),ut.scissor(H),ut.setScissorTest(F),xt){let Ct=Mt.get(b.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ct.__webglTexture,it)}else if(Tt){let Ct=Z;for(let Ht=0;Ht<b.textures.length;Ht++){let Gt=Mt.get(b.textures[Ht]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Ht,Gt.__webglTexture,it,Ct)}}else if(b!==null&&it!==0){let Ct=Mt.get(b.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Ct.__webglTexture,it)}_=-1},this.readRenderTargetPixels=function(b,Z,it,st,J,xt,Tt,Lt=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct){ut.bindFramebuffer(S.FRAMEBUFFER,Ct);try{let Ht=b.textures[Lt],Gt=Ht.format,Bt=Ht.type;if(!ht.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=b.width-st&&it>=0&&it<=b.height-J&&(b.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Lt),S.readPixels(Z,it,st,J,Ft.convert(Gt),Ft.convert(Bt),xt))}finally{let Ht=X!==null?Mt.get(X).__webglFramebuffer:null;ut.bindFramebuffer(S.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(b,Z,it,st,J,xt,Tt,Lt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Tt!==void 0&&(Ct=Ct[Tt]),Ct)if(Z>=0&&Z<=b.width-st&&it>=0&&it<=b.height-J){ut.bindFramebuffer(S.FRAMEBUFFER,Ct);let Ht=b.textures[Lt],Gt=Ht.format,Bt=Ht.type;if(!ht.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,$t),S.bufferData(S.PIXEL_PACK_BUFFER,xt.byteLength,S.STREAM_READ),b.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Lt),S.readPixels(Z,it,st,J,Ft.convert(Gt),Ft.convert(Bt),0);let ae=X!==null?Mt.get(X).__webglFramebuffer:null;ut.bindFramebuffer(S.FRAMEBUFFER,ae);let me=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await vh(S,me,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,$t),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,xt),S.deleteBuffer($t),S.deleteSync(me),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,Z=null,it=0){let st=Math.pow(2,-it),J=Math.floor(b.image.width*st),xt=Math.floor(b.image.height*st),Tt=Z!==null?Z.x:0,Lt=Z!==null?Z.y:0;Ot.setTexture2D(b,0),S.copyTexSubImage2D(S.TEXTURE_2D,it,0,0,Tt,Lt,J,xt),ut.unbindTexture()};let Hu=S.createFramebuffer(),Vu=S.createFramebuffer();this.copyTextureToTexture=function(b,Z,it=null,st=null,J=0,xt=null){xt===null&&(J!==0?(Ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=J,J=0):xt=0);let Tt,Lt,Ct,Ht,Gt,Bt,$t,ae,me,ue=b.isCompressedTexture?b.mipmaps[xt]:b.image;if(it!==null)Tt=it.max.x-it.min.x,Lt=it.max.y-it.min.y,Ct=it.isBox3?it.max.z-it.min.z:1,Ht=it.min.x,Gt=it.min.y,Bt=it.isBox3?it.min.z:0;else{let $e=Math.pow(2,-J);Tt=Math.floor(ue.width*$e),Lt=Math.floor(ue.height*$e),b.isDataArrayTexture?Ct=ue.depth:b.isData3DTexture?Ct=Math.floor(ue.depth*$e):Ct=1,Ht=0,Gt=0,Bt=0}st!==null?($t=st.x,ae=st.y,me=st.z):($t=0,ae=0,me=0);let le=Ft.convert(Z.format),kt=Ft.convert(Z.type),fe;Z.isData3DTexture?(Ot.setTexture3D(Z,0),fe=S.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ot.setTexture2DArray(Z,0),fe=S.TEXTURE_2D_ARRAY):(Ot.setTexture2D(Z,0),fe=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,Z.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,Z.unpackAlignment);let ee=S.getParameter(S.UNPACK_ROW_LENGTH),Be=S.getParameter(S.UNPACK_IMAGE_HEIGHT),yi=S.getParameter(S.UNPACK_SKIP_PIXELS),ze=S.getParameter(S.UNPACK_SKIP_ROWS),ir=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ue.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ue.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Ht),S.pixelStorei(S.UNPACK_SKIP_ROWS,Gt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Bt);let pe=b.isDataArrayTexture||b.isData3DTexture,Ze=Z.isDataArrayTexture||Z.isData3DTexture;if(b.isDepthTexture){let $e=Mt.get(b),Pe=Mt.get(Z),Ue=Mt.get($e.__renderTarget),ea=Mt.get(Pe.__renderTarget);ut.bindFramebuffer(S.READ_FRAMEBUFFER,Ue.__webglFramebuffer),ut.bindFramebuffer(S.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let Kn=0;Kn<Ct;Kn++)pe&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Mt.get(b).__webglTexture,J,Bt+Kn),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Mt.get(Z).__webglTexture,xt,me+Kn)),S.blitFramebuffer(Ht,Gt,Tt,Lt,$t,ae,Tt,Lt,S.DEPTH_BUFFER_BIT,S.NEAREST);ut.bindFramebuffer(S.READ_FRAMEBUFFER,null),ut.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||Mt.has(b)){let $e=Mt.get(b),Pe=Mt.get(Z);ut.bindFramebuffer(S.READ_FRAMEBUFFER,Hu),ut.bindFramebuffer(S.DRAW_FRAMEBUFFER,Vu);for(let Ue=0;Ue<Ct;Ue++)pe?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,$e.__webglTexture,J,Bt+Ue):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,$e.__webglTexture,J),Ze?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Pe.__webglTexture,xt,me+Ue):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Pe.__webglTexture,xt),J!==0?S.blitFramebuffer(Ht,Gt,Tt,Lt,$t,ae,Tt,Lt,S.COLOR_BUFFER_BIT,S.NEAREST):Ze?S.copyTexSubImage3D(fe,xt,$t,ae,me+Ue,Ht,Gt,Tt,Lt):S.copyTexSubImage2D(fe,xt,$t,ae,Ht,Gt,Tt,Lt);ut.bindFramebuffer(S.READ_FRAMEBUFFER,null),ut.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Ze?b.isDataTexture||b.isData3DTexture?S.texSubImage3D(fe,xt,$t,ae,me,Tt,Lt,Ct,le,kt,ue.data):Z.isCompressedArrayTexture?S.compressedTexSubImage3D(fe,xt,$t,ae,me,Tt,Lt,Ct,le,ue.data):S.texSubImage3D(fe,xt,$t,ae,me,Tt,Lt,Ct,le,kt,ue):b.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,xt,$t,ae,Tt,Lt,le,kt,ue.data):b.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,xt,$t,ae,ue.width,ue.height,le,ue.data):S.texSubImage2D(S.TEXTURE_2D,xt,$t,ae,Tt,Lt,le,kt,ue);S.pixelStorei(S.UNPACK_ROW_LENGTH,ee),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Be),S.pixelStorei(S.UNPACK_SKIP_PIXELS,yi),S.pixelStorei(S.UNPACK_SKIP_ROWS,ze),S.pixelStorei(S.UNPACK_SKIP_IMAGES,ir),xt===0&&Z.generateMipmaps&&S.generateMipmap(fe),ut.unbindTexture()},this.initRenderTarget=function(b){Mt.get(b).__webglFramebuffer===void 0&&Ot.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ot.setTextureCube(b,0):b.isData3DTexture?Ot.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ot.setTexture2DArray(b,0):Ot.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){U=0,N=0,X=null,ut.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ug={id:"nebula",title:"Deep-sea nebula",description:"Curl-noise school spirals into the whale, then the camera dives through.",duration:3.2,hold:!1,holdUntil:3.2,interactive:!0},gi=12e3,bl=.8,Qh=2,Fo=2,El=2.6,jh=2.6,dg=3.2,tu=.55,fg=`
  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec4 aRandom;

  uniform float uTime;
  uniform float uAssembly;
  uniform float uBreath;
  uniform float uScan;
  uniform float uScanY;
  uniform float uPass;
  uniform float uExit;
  uniform float uDpr;
  uniform float uSize;
  uniform float uLogoScale;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vHue;
  varying float vBright;

  const float TAU = 6.28318530718;

  // Analytic curl of a sine potential: divergence-free, no texture, ~0 cost.
  vec3 curlNoise(vec3 p, float t) {
    const float k = 1.15;
    return vec3(
      -cos(p.z * k + t * 0.9) - 0.4 * cos(p.z * 2.3 * k - t * 1.3),
      -cos(p.x * k + t * 1.1) - 0.4 * cos(p.x * 2.1 * k + t * 1.7),
      -cos(p.y * k + t * 1.0) - 0.4 * cos(p.y * 2.4 * k - t * 1.1)
    );
  }

  void main() {
    float assemble = smoothstep(0.0, 1.0, uAssembly);

    // Spiral: each particle carries its own phase so the school turns as a
    // school, not as a rigid turntable. The per-particle phase must fade with
    // assembly too \u2014 otherwise a fully assembled whale is re-scattered by one
    // random Y-rotation per particle and reads as a torus, not a silhouette.
    float angle = (1.0 - assemble) * (1.15 + aRandom.w * 0.85 + aRandom.z * TAU);
    float cs = cos(angle);
    float sn = sin(angle);
    vec3 target = vec3(
      (aTarget.x * cs - aTarget.z * sn) * uLogoScale,
      aTarget.y * uLogoScale,
      (aTarget.x * sn + aTarget.z * cs) * uLogoScale
    );

    // Breathing is a scale about the whale's centre, weighted by assembly so
    // the scattered phase is untouched.
    float breathe = 1.0 + sin(uTime * 2.05 + aRandom.y * TAU) * 0.014 * uBreath * assemble;
    target *= breathe;

    vec3 pos = mix(aScatter, target, assemble);

    // Curl lives entirely in the preamble: it fades as the whale forms and
    // returns as a slow ambient current afterwards.
    float drift = mix(1.0, 0.055, assemble);
    pos += curlNoise(aScatter * 0.32 + aRandom.z * 3.0, uTime) * 0.9 * drift;

    // Scan band.
    float band = exp(-pow((pos.y - uScanY) / 0.20, 2.0)) * uScan;
    float bright = 0.42 + 0.58 * assemble + band * 1.35;
    bright *= mix(1.0, 0.0, uExit);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    // Pointer repulsion in screen space, so it feels identical at any zoom.
    if (uPointerActive > 0.5 && clip.w > 0.0001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float dist = length(delta);
      float push = (1.0 - smoothstep(0.0, 0.26, dist)) * 0.12 * uPointerActive * (1.0 - uExit);
      clip.xy += normalize(delta + vec2(1e-5)) * push * clip.w;
    }

    gl_Position = clip;
    gl_PointSize = uSize * (0.62 + aRandom.y * 0.9) * uDpr * (7.0 / max(0.2, -mv.z))
      * (1.0 + uPass * 1.35);

    vHue = aRandom.x;
    vBright = clamp(bright, 0.0, 1.6);
  }
`,pg=`
  precision mediump float;

  varying float vHue;
  varying float vBright;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uHighlight;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.0, d);
    float glow = pow(core, 2.6);
    vec3 col = mix(uColorA, uColorB, vHue);
    col += uHighlight * 0.32 * pow(core, 9.0) * vBright;
    gl_FragColor = vec4(col, clamp(glow * vBright, 0.0, 1.0));
  }
`;function mg(i){let t=new we,e=new Float32Array(gi*3),n=new Float32Array(gi*3),r=new Float32Array(gi*4),s=i&&Array.isArray(i.points)&&i.points.length?i.points:null,o=s&&Number(i.width)||24,a=s&&Number(i.height)||18,l=2654435769,c=()=>(l=l*1664525+1013904223>>>0,l/4294967296);for(let u=0;u<gi;u+=1){let p=s?s[u%s.length]:{x:12+Math.cos(u/gi*Math.PI*2)*9,y:9+Math.sin(u/gi*Math.PI*2)*5,edge:0},h=s?.05:.35,f=p.x/o,g=p.y/a;e[u*3]=(f-.5)*24+(c()-.5)*h,e[u*3+1]=-(g-.5)*18+(c()-.5)*h,e[u*3+2]=(c()-.5)*1.6;let x=c()*Math.PI*2,m=c()*2-1,d=Math.sqrt(1-m*m),M=4.4+c()*6.2;n[u*3]=Math.cos(x)*d*M*1.35,n[u*3+1]=m*M*.72,n[u*3+2]=Math.sin(x)*d*M,r[u*4]=c(),r[u*4+1]=c(),r[u*4+2]=c(),r[u*4+3]=c()}return t.setAttribute("position",new ne(e.slice(),3)),t.setAttribute("aTarget",new ne(e,3)),t.setAttribute("aScatter",new ne(n,3)),t.setAttribute("aRandom",new ne(r,4)),t.boundingSphere=new Fe(new Q,14),t}function eu(i,t={}){let e=he(ug.id,t.palette),n=i.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"})||i.getContext("webgl",{alpha:!0,antialias:!1});if(!n)throw new Error("WebGL is not available");let r=new Zn({canvas:i,context:n,alpha:!0,antialias:!1,powerPreference:"high-performance"});r.setClearAlpha(0),i.style&&(i.style.background=`radial-gradient(circle at 50% 42%, ${zt(e.background,e.primary,.1)} 0%, ${e.backgroundDeep} 46%, ${e.background} 100%)`,i.style.display="block",i.style.width="100%",i.style.height="100%");let s=new Tn,o=new ye(50,1,.1,80);o.position.set(0,0,6.4);let a=mg(t.logo),l={uColorA:{value:new Wt().fromArray(e.rgb.primary)},uColorB:{value:new Wt().fromArray(e.rgb.secondary)},uHighlight:{value:new Wt().fromArray(e.rgb.accent)},uTime:{value:0},uAssembly:{value:0},uBreath:{value:0},uScan:{value:0},uScanY:{value:-3.6},uPass:{value:0},uExit:{value:0},uDpr:{value:1.5},uLogoScale:{value:.2},uSize:{value:2.35},uPointer:{value:new Jt(0,0)},uPointerActive:{value:0}},c=new Te({uniforms:l,vertexShader:fg,fragmentShader:pg,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ye}),u=new sn(a,c);s.add(u);let p=at(Number(t.particleScale)||1,.4,2);a.setDrawRange(0,Math.round(gi*Math.min(1,p)));let h=1,f=1,g=1,x=0,m=null,d=!1;function M(N,X,_=g){h=Math.max(1,N||1),f=Math.max(1,X||1),g=at(_||1,1,2.5),r.setPixelRatio(g),r.setSize(h,f,!1),o.aspect=h/f,o.updateProjectionMatrix(),l.uDpr.value=g;let y=2*Math.tan(o.fov*Math.PI/360)*6.4,D=y*o.aspect,H=Math.min(y*.62,D*.78*.75);l.uLogoScale.value=H/18}function A(N=0,X=null){if(d)return;x=N;let _=Math.max(0,N),y=at((_-bl)/(Qh-bl),0,1);l.uAssembly.value=Kt(y),l.uTime.value=_;let D=at((_-Fo)/(El-Fo),0,1);l.uBreath.value=Math.sin(D*Math.PI)*1;let H=at((_-Fo)/(El-Fo),0,1);l.uScan.value=Math.sin(H*Math.PI);let F=l.uLogoScale.value*18;l.uScanY.value=(H-.5)*F*1.5;let I=at((_-jh)/(dg-jh),0,1),w=Kt(I);if(l.uPass.value=w,o.position.z=6.4-w*5.9,o.fov=50+w*24,o.updateProjectionMatrix(),X&&X.active&&h>0&&f>0?(l.uPointer.value.set(X.x/h*2-1,-(X.y/f*2-1)),l.uPointerActive.value=1):l.uPointerActive.value=0,m!=null){let L=at((_-m)/tu,0,1);l.uExit.value=Kt(L),o.position.z-=L*.9}r.render(s,o)}function E(){return m==null&&(m=x),tu}function R(N){return m!=null?"Surfacing":N<bl?"Stirring the current":N<Qh?"Schooling into the whale":N<El?"Breathing light":"Diving through"}function U(){if(!d){d=!0;try{s.remove(u),a.dispose(),c.dispose(),r.dispose(),r.forceContextLoss?.()}catch(N){}}}return M(t.width||i.clientWidth||640,t.height||i.clientHeight||360,t.dpr||1),{resize:M,render:A,finish:E,getPhase:R,dispose:U}}var nu={id:"sonar",title:"Whale song",description:"Two sonar waves wake a constellation hidden in the deep.",duration:4.4,hold:!0,holdUntil:2.6,interactive:!0},Zi=Math.PI*2,wl=[.42,1.38],iu=1.34,gg=.78,xg=[["INITIALIZING DEEP-SEA LINK",.12,.78],["LISTENING FOR A WHALE SONG",.84,1.52],["SIGNAL FOUND  \xB7  NORTH PACIFIC",1.72,2.62]];function _g(i,t,e,n=!1){let r=Math.max(0,i-t),s=at(r/iu,0,1);if(n)return e*xe(s);let o=xe(at(r/(iu*.78),0,1)),a=Math.exp(-3.7*r)*Math.sin(8.4*r)*.085;return Math.max(0,e*(o+a*Et(0,.16,r)))}function yg(i,t,e=54){let n=0,r=0;for(let s of t){if(!Number.isFinite(s)||s<i)continue;n=Math.max(n,.52);let o=s-i,a=Math.exp(-(o*o)/(2*e*e));r=Math.max(r,a*(1-at(o/(e*5),0,.72)))}return at(n+r,0,1)}function vg(i,t){let e=Math.min(i*.54/24,t*.56/18);return{scale:e,x:i*.5-12*e,y:t*.48-9*e}}function Mg(i,t){let e=i?.points;if(!e?.length){let n=t/96*Zi;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return e[t%e.length]}function ru(i,t={}){let e=he(nu.id,t.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Sonar requires a Canvas2D context");let r=be(t.seed??6202634),s=!!t.reducedMotion,o=at(t.particleScale??1,.2,2),a=Math.round(980*o),l=Math.max(1,t.width||i.clientWidth||1),c=Math.max(1,t.height||i.clientHeight||1),u=Math.max(1,t.dpr||1),p=0,h=null,f=!1,g=[],x=[],m,d=wl.map((I,w)=>({start:I,x:0,y:0,tx:0,ty:0,vx:0,vy:0,index:w}));function M(){let I=vg(l,c);g=Array.from({length:a},(w,L)=>{let q=Mg(t.logo,L),O=I.x+q.x*I.scale+(r()-.5)*1.15,C=I.y+q.y*I.scale+(r()-.5)*1.15;return{x:O,y:C,tx:O,ty:C,vx:0,vy:0,size:(q.edge?1.25:.72)+r()*.72,phase:r()*Zi,cyan:r()>.22,distance:Math.hypot(O-l/2,C-c/2)}})}function A(){let I=Math.round(42*Math.min(o,1.25));x=Array.from({length:I},()=>({u:r(),v:r(),radius:.65+r()*2.15,speed:.018+r()*.032,drift:r()*Zi,alpha:.12+r()*.3}))}function E(I,w,L=u){l=Math.max(1,I||1),c=Math.max(1,w||1),u=Math.max(1,L||1),i.width=Math.round(l*u),i.height=Math.round(c*u),i.style&&(i.style.width=`${l}px`,i.style.height=`${c}px`),n.setTransform(u,0,0,u,0,0),M(),A()}function R(I){let w=n.createLinearGradient(0,0,0,c);w.addColorStop(0,zt(e.background,e.primary,.08)),w.addColorStop(.5,zt(e.background,e.secondary,.04)),w.addColorStop(1,e.backgroundDeep),n.fillStyle=w,n.fillRect(0,0,l,c),n.save(),n.globalCompositeOperation="screen";for(let L=0;L<3;L+=1){let q=c*(.1+L*.105),O=s?0:Math.sin(I*.18+L)*l*.035,C=n.createLinearGradient(0,q-70,0,q+150);C.addColorStop(0,mt(e.primary,0)),C.addColorStop(.48,mt(L===1?e.secondary:e.primary,L===1?.045:.055)),C.addColorStop(1,mt(e.secondary,0)),n.fillStyle=C,n.beginPath(),n.moveTo(-40,q+90),n.bezierCurveTo(l*.25+O,q-70,l*.65-O,q+40,l+40,q-35),n.lineTo(l+40,q+150),n.bezierCurveTo(l*.65,q+120,l*.25,q+160,-40,q+190),n.closePath(),n.fill()}n.restore()}function U(I){n.save(),n.strokeStyle=e.primarySoft,n.lineWidth=.65;for(let w of x){let L=s?0:I*w.speed,q=c*(1.08-(w.v+L)%1.18),O=w.u*l+(s?0:Math.sin(I*.55+w.drift)*8);n.globalAlpha=w.alpha*Et(.15,.8,I),n.beginPath(),n.arc(O,q,w.radius,0,Zi),n.stroke(),n.globalAlpha*=.5,n.beginPath(),n.arc(O-w.radius*.25,q-w.radius*.25,w.radius*.2,Math.PI,Math.PI*1.65),n.stroke()}n.restore()}function N(I,w){let L=l/2,q=c/2;n.save(),n.globalCompositeOperation="lighter";for(let O of d){let C=_g(I,O.start,w,s);if(O.x=C,I<O.start||C<=0)continue;let V=1-Et(w*.7,w*1.08,C),W=Et(O.start,O.start+.14,I)*(.25+V*.55)*(h?1-h.progress:1),et=n.createRadialGradient(L,q,Math.max(0,C-18),L,q,C+20);et.addColorStop(0,mt(e.primary,0)),et.addColorStop(.5,mt(e.primarySoft,W*.22)),et.addColorStop(.56,mt(e.primary,W)),et.addColorStop(.64,mt(e.secondary,W*.18)),et.addColorStop(1,mt(e.secondary,0)),n.strokeStyle=et,n.lineWidth=36,n.beginPath(),n.arc(L,q,C,0,Zi),n.stroke(),n.strokeStyle=mt(e.highlight,W*.48),n.lineWidth=.8,n.beginPath(),n.arc(L,q,C,0,Zi),n.stroke()}n.restore()}function X(I,w,L){let q=d.map(k=>k.x),O=h?Kt(h.progress):0,C=h?.x??l/2,V=h?.y??c/2;n.save(),n.globalCompositeOperation="lighter";for(let k of g){let W=yg(k.distance,q,Math.max(34,l*.035)),et=.03+W*(.52+.3*Math.sin(I*1.4+k.phase)**2);if(h&&(et*=1-h.progress*.45),!s&&w?.active&&!h){let T=k.x-w.x,B=k.y-w.y,z=Math.hypot(T,B)||1;if(z<110){let rt=(1-z/110)*.42;k.x+=T/z*rt,k.y+=B/z*rt}}h&&(k.tx=C+(k.tx-l/2)*(1-O)*.06,k.ty=V+(k.ty-c/2)*(1-O)*.06),s||h?(k.x+=(k.tx-k.x)*(h?.12+O*.25:1),k.y+=(k.ty-k.y)*(h?.12+O*.25:1)):De(k,L,42,10),n.globalAlpha=at(et,0,1),n.fillStyle=k.cyan?e.primarySoft:e.secondarySoft;let ct=k.size*(.75+W*.65);if(n.fillRect(k.x-ct/2,k.y-ct/2,ct,ct),W>.5){n.globalAlpha=et*(k.size>1.15?.3:.16);let T=k.size>1.15?16:11;n.drawImage(m.cyan,k.x-T/2,k.y-T/2,T,T)}}n.restore()}function _(I){n.save(),n.textAlign="center",n.textBaseline="middle",n.font="500 10px ui-monospace, SFMono-Regular, Consolas, monospace";for(let[w,L,q]of xg){let O=Et(L,L+.18,I)*(1-Et(q-.18,q,I));O<=0||(n.globalAlpha=O*.72*(h?1-h.progress:1),n.fillStyle=e.secondarySoft,n.fillText(w,l/2,c*.82))}n.restore()}function y(I,w=null){if(f)return;let L=at(I-p||1/60,1/240,1/20);p=I,h&&(h.progress=at((I-h.startedAt)/h.duration,0,1)),R(I),U(I);let q=Math.hypot(l,c)*.57;N(I,q),X(I,w,L),w?.active&&nu.interactive&&!h&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.18,n.drawImage(m.cyan,w.x-36,w.y-36,72,72),n.restore()),_(I)}function D(I){return h||(h={startedAt:p,duration:s?.28:gg,progress:0,x:I?.x??l/2,y:I?.y??c/2}),h.duration}function H(I){return h?"Returning to the deep":I<wl[0]?"Listening in darkness":I<wl[1]?"First sonar return":I<2.6?"Resolving whale song":"Holding the signal"}function F(){f=!0,g=[],x=[],m=null,h=null}return m={cyan:ie(e.primarySoft,32)},E(l,c,u),{resize:E,render:y,finish:D,getPhase:H,dispose:F}}var $i=class{constructor(t){if(!Number.isFinite(t)||t<=0)throw new RangeError("cellSize must be a positive finite number");this.cellSize=t,this.cells=new Map}clear(){this.cells.clear()}insert(t,e,n){let r=Math.floor(e/this.cellSize),s=Math.floor(n/this.cellSize),o=`${r},${s}`,a=this.cells.get(o);a||(a=[],this.cells.set(o,a)),a.push(t)}nearby(t,e,n){let r=Math.max(0,Number.isFinite(n)?n:0),s=Math.floor((t-r)/this.cellSize),o=Math.floor((t+r)/this.cellSize),a=Math.floor((e-r)/this.cellSize),l=Math.floor((e+r)/this.cellSize),c=[],u=r*r;for(let p=a;p<=l;p+=1)for(let h=s;h<=o;h+=1){let f=this.cells.get(`${h},${p}`);if(f)for(let g of f)if(g&&Number.isFinite(g.x)&&Number.isFinite(g.y)){let x=g.x-t,m=g.y-e;x*x+m*m<=u&&c.push(g)}else c.push(g)}return c}};var Sg={id:"synapse",title:"Neural tide",description:"A plexus converges, flares along the spine, then rises as dust.",duration:3.4,hold:!1,holdUntil:3.4,interactive:!0},Nr=Math.PI*2,bg=.9,Eg=2,su=2,wg=2.6,ou=2.6,Tg=.6,au=420,Ag=150;function Cg(i,t){let e=Math.min(i*.56/24,t*.58/18);return{scale:e,x:i*.5-12*e,y:t*.5-9*e}}function Rg(i,t){let e=i&&i.points;if(!e||!e.length){let n=t/64*Nr;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return e[t%e.length]}function lu(i,t={}){let e=he(Sg.id,t.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Neural tide requires a Canvas2D context");let r=be(t.seed??5350629),s=!!t.reducedMotion,o=at(t.particleScale??1,.3,2),a=Math.round(3e3*o),l=Math.min(Ag,Math.floor(a*.12)),c=Math.max(1,t.width||i.clientWidth||1),u=Math.max(1,t.height||i.clientHeight||1),p=at(t.dpr||1,1,2.5),h=0,f=null,g=!1,x=[],m=[],d=[],M=new $i(44),A={cyan:ie(e.primary,32),blue:ie(e.secondary,32),flare:ie(e.highlight,64)};function E(){let I=Cg(c,u);x=Array.from({length:a},(w,L)=>{let q=Rg(t.logo,L),O=I.x+q.x*I.scale+(r()-.5)*1.4,C=I.y+q.y*I.scale+(r()-.5)*1.4,V=r()*Nr,k=Math.max(c,u)*(.35+r()*.55);return{x:c/2+Math.cos(V)*k,y:u/2+Math.sin(V)*k,tx:O,ty:C,vx:0,vy:0,size:.55+r()*.95+(q.edge?.3:0),phase:r()*Nr,hue:r(),core:L<l,dust:.85+r()*.3,sway:r()*Nr}}),m=x.slice(0,l),d=Array.from({length:Math.round(70*Math.min(o,1.4))},()=>({u:r(),v:r(),size:1+r()*2.4,speed:.04+r()*.09,alpha:.08+r()*.2,sway:r()*Nr}))}function R(I,w,L=p){c=Math.max(1,I||1),u=Math.max(1,w||1),p=at(L||1,1,2.5),i.width=Math.round(c*p),i.height=Math.round(u*p),i.style&&(i.style.width=`${c}px`,i.style.height=`${u}px`),n.setTransform(p,0,0,p,0,0),E()}function U(I){let w=n.createLinearGradient(0,0,0,u);w.addColorStop(0,zt(e.background,e.secondary,.06)),w.addColorStop(.55,zt(e.background,e.primary,.035)),w.addColorStop(1,e.backgroundDeep),n.fillStyle=w,n.fillRect(0,0,c,u);let L=n.createRadialGradient(c/2,u*.5,0,c/2,u*.5,Math.max(c,u)*.55),q=.05+.03*Math.sin(I*.7);L.addColorStop(0,mt(e.secondary,q)),L.addColorStop(.55,mt(e.secondary,.02)),L.addColorStop(1,mt(e.backgroundDeep,0)),n.fillStyle=L,n.fillRect(0,0,c,u)}function N(I){if(!s){n.save(),n.globalCompositeOperation="lighter";for(let w of d){let L=(w.v+I*w.speed)%1.15,q=u*(1.05-L),O=w.u*c+Math.sin(I*.6+w.sway)*10;n.globalAlpha=w.alpha*Et(.2,1,I),n.drawImage(A.blue,O-w.size,q-w.size,w.size*2,w.size*2)}n.restore()}}function X(I,w,L){let q=at((L-ou)/.8,0,1),O=k=>({x:k.x+Math.sin(L*1.1+k.sway)*q*6,y:k.y-q*26*k.dust});M.clear();for(let k of x){let W=O(k);M.insert(k,W.x,W.y)}n.save(),n.globalCompositeOperation="lighter",n.lineWidth=.55;let C=0,V=Math.max(1,Math.floor(x.length/900));for(let k=0;k<x.length&&C<au;k+=V){let W=x[k],et=O(W),ct=M.nearby(et.x,et.y,42);for(let T of ct){if(T===W)continue;let B=O(T),z=B.x-et.x,rt=B.y-et.y;if(B.x<et.x||B.x===et.x&&B.y<et.y)continue;let $=Math.hypot(z,rt);if($>42)continue;let G=(1-$/42)*.2*I*w;if(!(G<.012)&&(n.globalAlpha=G,n.strokeStyle=W.core||T.core?mt(e.primarySoft,.9):mt(e.secondary,.8),n.beginPath(),n.moveTo(et.x,et.y),n.lineTo(B.x,B.y),n.stroke(),C+=1,C>=au))break}}n.restore()}function _(I,w,L,q,O){let C=at((I-su)/(wg-su),0,1),V=Math.sin(C*Math.PI),k=at((I-ou)/.8,0,1);n.save(),n.globalCompositeOperation="lighter";for(let W of x){if(w&&w.active&&!s&&!f){let G=W.x-w.x,j=W.y-w.y,ft=Math.hypot(G,j)||1;if(ft<100){let S=(1-ft/100)*.6;W.x+=G/ft*S,W.y+=j/ft*S}}if(f){let G=Kt(f.progress);W.tx=f.x+(W.tx-f.x)*(1-G*.94),W.ty=f.y+(W.ty-f.y)*(1-G*.94),W.x+=(W.tx-W.x)*.16,W.y+=(W.ty-W.y)*.16}else s?(W.x+=(W.tx-W.x)*.18,W.y+=(W.ty-W.y)*.18):De(W,L,58,11);let et=k*26*W.dust,ct=Math.sin(I*1.1+W.sway)*k*6,T=W.x+ct,B=W.y-et,z=.66+.34*Math.sin(I*1.9+W.phase),rt=(.24+q*.55)*z*O;if(W.core&&(rt*=1+V*.7),W.core){let G=2.6+V*5+W.size*1.2;n.globalAlpha=at(rt*.3,0,1),n.drawImage(A.cyan,T-G,B-G,G*2,G*2)}n.globalAlpha=at(rt,0,1),n.fillStyle=W.hue>.55?e.secondarySoft:e.primarySoft;let $=W.size*(.9+q*.5);n.fillRect(T-$/2,B-$/2,$,$)}if(V>.001&&!f){let W=Math.max(c,u)*(.1+V*.36);n.globalAlpha=V*.5,n.drawImage(A.flare,c/2-W,u*.48-W,W*2,W*2)}return n.restore(),xe(q)}function y(I,w=null){if(g)return;let L=at(I-h||1/60,1/240,1/20);h=I,f&&(f.progress=at((I-f.startedAt)/f.duration,0,1));let q=at((I-0)/Eg,0,1),O=Kt(at((I-.25)/(bg+.9),0,1)),C=f?1-f.progress*.7:1;U(I),N(I),X(O,C,I),_(I,w,L,O,C),w&&w.active&&!f&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.12,n.drawImage(A.cyan,w.x-30,w.y-30,60,60),n.restore())}function D(I){return f||(f={startedAt:h,duration:s?.28:Tg,progress:0,x:I&&Number.isFinite(I.x)?I.x:c/2,y:I&&Number.isFinite(I.y)?I.y:u/2}),f.duration}function H(I){return f?"Releasing the mesh":I<.9?"Converging signals":I<2?"Linking the plexus":I<2.6?"Core flare":"Rising dust"}function F(){g=!0,x=[],m=[],d=[],f=null}return R(c,u,p),{resize:R,render:y,finish:D,getPhase:H,dispose:F}}var cu={id:"lite",title:"Quiet current",description:"Dependency-free Canvas2D fallback: three glow sprites, springs, pointer repulsion.",duration:3,hold:!1,holdUntil:3,interactive:!0},Cl=Math.PI*2,Ig=.5,Tl=.7,hu=1.9,Al=2.4;function Pg(i,t){let e=Math.min(i*.56/24,t*.58/18);return{scale:e,x:i*.5-12*e,y:t*.5-9*e}}function Dg(i,t){let e=i&&i.points;if(!e||!e.length){let n=t/48*Cl;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return e[t%e.length]}function Rl(i,t={}){let e=he(cu.id,t.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Quiet current requires a Canvas2D context");let r=be(t.seed??1048289),s=!!t.reducedMotion,o=at(t.particleScale??1,.25,2),a=Math.round(2500*o),l=Math.max(1,t.width||i.clientWidth||1),c=Math.max(1,t.height||i.clientHeight||1),u=at(t.dpr||1,1,2.5),p=0,h=null,f=!1,g=[],x=[],m={cyan:ie(e.primary,48),blue:ie(e.secondary,48),ice:ie(e.accent,48)};function d(){let _=Pg(l,c);g=Array.from({length:a},(y,D)=>{let H=Dg(t.logo,D),F=_.x+H.x*_.scale+(r()-.5)*1.3,I=_.y+H.y*_.scale+(r()-.5)*1.3;return{x:r()*l,y:c*(.25+r()*.85),tx:F,ty:I,vx:0,vy:0,phase:r()*Cl,edge:H.edge?1:0,size:(H.edge?.85:.55)+r()*(H.edge?1.05:.7),sprite:r()>.72?m.ice:r()>.4?m.blue:m.cyan,lift:.9+r()*.2}}),x=Array.from({length:Math.round(36*Math.min(o,1.3))},()=>({u:r(),v:r(),size:.6+r()*1.8,speed:.02+r()*.05,alpha:.1+r()*.26,drift:r()*Cl}))}function M(_,y,D=u){l=Math.max(1,_||1),c=Math.max(1,y||1),u=at(D||1,1,2.5),i.width=Math.round(l*u),i.height=Math.round(c*u),i.style&&(i.style.width=`${l}px`,i.style.height=`${c}px`),n.setTransform(u,0,0,u,0,0),d()}function A(_){let y=n.createRadialGradient(l*.5,c*.46,0,l*.5,c*.46,Math.max(l,c)*.72);y.addColorStop(0,zt(e.background,e.primary,.09)),y.addColorStop(.52,zt(e.background,e.secondary,.05)),y.addColorStop(1,e.backgroundDeep),n.fillStyle=y,n.fillRect(0,0,l,c),n.save(),n.globalCompositeOperation="lighter";for(let D=0;D<3;D+=1){let H=c*(.28+D*.17),F=.03+.012*Math.sin(_*.6+D),I=n.createLinearGradient(0,H-60,0,H+140);I.addColorStop(0,mt(e.primary,0)),I.addColorStop(.5,mt(e.secondary,F)),I.addColorStop(1,mt(e.primary,0)),n.fillStyle=I,n.fillRect(0,H-60,l,200)}n.restore()}function E(_){if(!s){n.save(),n.globalCompositeOperation="lighter";for(let y of x){let D=(y.v+_*y.speed)%1.2,H=c*(1.1-D),F=y.u*l+Math.sin(_*.5+y.drift)*12;n.globalAlpha=y.alpha*Et(.1,.9,_),n.drawImage(y.size>1.6?m.ice:m.cyan,F-y.size*3,H-y.size*3,y.size*6,y.size*6)}n.restore()}}function R(_,y=null){if(f)return;let D=at(_-p||1/60,1/240,1/20);p=_,h&&(h.progress=at((_-h.startedAt)/h.duration,0,1));let H=Kt(at((_-Tl)/(hu-Tl),0,1)),F=at((_-Al)/Math.max(.2,cu.duration-Al),0,1),I=h?Math.max(0,1-h.progress*1.35):1;A(_),E(_),n.save(),n.globalCompositeOperation="lighter";for(let w of g){if(y&&y.active&&!s&&!h){let ct=w.x-y.x,T=w.y-y.y,B=Math.hypot(ct,T)||1;if(B<100){let z=(1-B/100)*.55;w.x+=ct/B*z,w.y+=T/B*z}}if(h){let ct=Kt(h.progress);w.tx=h.x+(w.tx-h.x)*(1+ct*.3),w.ty=h.y+(w.ty-h.y)*(1+ct*.3),w.x+=(w.tx-w.x)*.14,w.y+=(w.ty-w.y)*.14}else s?(w.x+=(w.tx-w.x)*.2,w.y+=(w.ty-w.y)*.2):De(w,D,46+H*36,10);let L=s?0:F*34*w.lift,q=s?0:Math.sin(_*1.25+w.phase)*(1.4+F*7),O=w.x+q,C=w.y-L,V=.55+.45*Math.sin(_*1.6+w.phase),k=(.1+H*.6)*V*I*(w.edge?1.25:.78),W=(1.8+w.size*(1.05+H*.75))*(w.edge?1.15:.88);n.globalAlpha=at(k*.55,0,1),n.drawImage(w.sprite,O-W,C-W,W*2,W*2),n.globalAlpha=at(k,0,1),n.fillStyle=w.edge?e.accent:e.primarySoft;let et=w.size*(w.edge?.7:.45);n.fillRect(O-et/2,C-et/2,et,et)}n.restore(),y&&y.active&&!h&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=.14,n.drawImage(m.ice,y.x-26,y.y-26,52,52),n.restore())}function U(_){return h||(h={startedAt:p,duration:s?.24:Ig,progress:0,x:_&&Number.isFinite(_.x)?_.x:l/2,y:_&&Number.isFinite(_.y)?_.y:c/2}),h.duration}function N(_){return h?"Fading out":_<Tl?"Drifting":_<hu?"Gathering":_<Al?"Holding the whale":"Lifting away"}function X(){f=!0,g=[],x=[],h=null}return M(l,c,u),{resize:M,render:R,finish:U,getPhase:N,dispose:X}}var Lg={id:"nebula-plus",title:"Abyssal awakening",description:"Twin currents collide, a luminous pulse wakes the whale, and the camera crosses its wake.",duration:4.6,hold:!1,holdUntil:4.6,interactive:!0},Fr=18e3,uu=.68,Ug=`
  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec4 aRandom;
  uniform float uTime;
  uniform float uAssembly;
  uniform float uPulse;
  uniform float uRush;
  uniform float uExit;
  uniform float uScale;
  uniform float uDpr;
  uniform float uSize;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  varying float vColor;
  varying float vLight;
  varying float vCore;
  const float TAU = 6.28318530718;

  mat2 rotate(float angle) {
    float c = cos(angle), s = sin(angle);
    return mat2(c, -s, s, c);
  }

  void main() {
    float local = smoothstep(aRandom.w * 0.24, 1.0, uAssembly);
    float turn = (1.0 - local) * (2.0 + aRandom.z * 4.0);
    vec3 target = aTarget * uScale;
    target.xz = rotate(turn) * target.xz;
    target.xy = rotate((1.0 - local) * (aRandom.x - 0.5) * 0.65) * target.xy;
    target.z += sin(uTime * 1.25 + aRandom.y * TAU) * 0.075 * local;
    target *= 1.0 + sin(uTime * 1.7) * 0.009 * local;

    vec3 scatter = aScatter;
    scatter.xy = rotate(uTime * (0.09 + aRandom.z * 0.07)) * scatter.xy;
    scatter.y += sin(uTime * 0.72 + aRandom.x * TAU) * 0.36;
    vec3 pos = mix(scatter, target, local);

    float pulseY = mix(-5.5, 5.5, uPulse);
    float pulse = exp(-pow((target.y - pulseY) / 0.32, 2.0)) * sin(uPulse * 3.14159265);
    float front = smoothstep(0.0, 0.12, uRush);
    pos.z += front * (2.0 + aRandom.z * 8.0) * uRush;
    pos.x += front * sin(aRandom.y * TAU + uRush * 4.0) * uRush * 1.2;
    pos.y += front * cos(aRandom.x * TAU + uRush * 3.0) * uRush * 0.65;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;
    if (uPointerActive > 0.5 && clip.w > 0.001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float force = (1.0 - smoothstep(0.0, 0.3, length(delta))) * 0.1 * (1.0 - uRush);
      clip.xy += normalize(delta + vec2(0.00001)) * force * clip.w;
    }
    gl_Position = clip;
    gl_PointSize = uSize * uDpr * (0.5 + aRandom.y * 1.25) * (7.5 / max(0.18, -mv.z));
    gl_PointSize *= 1.0 + pulse * 1.4 + uRush * 0.6;
    vColor = aRandom.x;
    vCore = aRandom.y;
    vLight = (0.3 + local * 0.64 + pulse * 1.35) * (1.0 - uExit * 0.85);
    vLight *= 1.0 - smoothstep(0.8, 1.0, uRush) * 0.55;
  }
`,Ng=`
  precision mediump float;
  varying float vColor;
  varying float vLight;
  varying float vCore;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uHighlight;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.2);
    float core = pow(max(0.0, 1.0 - d), 12.0);
    vec3 color = mix(uColorA, uColorB, smoothstep(0.58, 1.0, vColor));
    color = mix(color, uHighlight, core * (0.4 + vCore * 0.6));
    gl_FragColor = vec4(color, clamp((glow * 0.74 + core * 0.55) * vLight, 0.0, 1.0));
  }
`;function Fg(i){let t=new Float32Array(Fr*3),e=new Float32Array(Fr*3),n=new Float32Array(Fr*4),r=i?.points?.length?i.points:null,s=11017045,o=()=>(s=s*1664525+1013904223>>>0,s/4294967296);for(let l=0;l<Fr;l+=1){let c=r?.[l%r.length]||{x:12+Math.cos(l)*9,y:9+Math.sin(l)*5};t[l*3]=(c.x/24-.5)*24+(o()-.5)*.055,t[l*3+1]=-(c.y/18-.5)*18+(o()-.5)*.055,t[l*3+2]=(o()-.5)*(c.edge?.65:1.8);let u=l%2?1:-1,p=o()*Math.PI*2,h=5+o()*10;e[l*3]=Math.cos(p)*h+u*5.5,e[l*3+1]=Math.sin(p)*h*.55+u*2,e[l*3+2]=(o()-.5)*13;for(let f=0;f<4;f+=1)n[l*4+f]=o()}let a=new we;return a.setAttribute("position",new ne(t.slice(),3)),a.setAttribute("aTarget",new ne(t,3)),a.setAttribute("aScatter",new ne(e,3)),a.setAttribute("aRandom",new ne(n,4)),a.boundingSphere=new Fe(new Q,40),a}function Og(i){let t=new Float32Array(2700),e=77,n=()=>(e=e*16807%2147483647,e/2147483647);for(let o=0;o<900;o+=1)t[o*3]=(n()-.5)*48,t[o*3+1]=(n()-.5)*30,t[o*3+2]=-4-n()*20;let r=new we;r.setAttribute("position",new ne(t,3));let s=new zi({color:i.primarySoft,size:.032,transparent:!0,opacity:.42,depthWrite:!1,blending:Ye});return{points:new sn(r,s),geometry:r,material:s}}function du(i,t={}){let e=he(Lg.id,t.palette),n=i.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"})||i.getContext("webgl",{alpha:!0,antialias:!1});if(!n)throw new Error("WebGL is not available");let r=new Zn({canvas:i,context:n,alpha:!0,antialias:!1});r.setClearAlpha(0),i.style&&(i.style.display="block",i.style.width="100%",i.style.height="100%",i.style.background=[`radial-gradient(ellipse at 50% 48%, ${mt(zt(e.background,e.primary,.28),.46)} 0%, ${mt(e.backgroundDeep,.2)} 45%, transparent 70%)`,`linear-gradient(112deg, transparent 12%, ${mt(e.primary,.035)} 25%, transparent 38%, ${mt(e.secondary,.035)} 61%, transparent 73%)`,`linear-gradient(180deg, ${zt(e.background,e.primary,.04)} 0%, ${e.backgroundDeep} 52%, ${e.background} 100%)`].join(","));let s=new Tn,o=new ye(48,1,.08,100);o.position.set(0,0,7.2);let a=Fg(t.logo),l={uColorA:{value:new Wt().fromArray(e.rgb.primary)},uColorB:{value:new Wt().fromArray(e.rgb.secondary)},uHighlight:{value:new Wt().fromArray(e.rgb.accent)},uTime:{value:0},uAssembly:{value:0},uPulse:{value:0},uRush:{value:0},uExit:{value:0},uScale:{value:.2},uDpr:{value:1},uSize:{value:2.15},uPointer:{value:new Jt},uPointerActive:{value:0}},c=new Te({uniforms:l,vertexShader:Ug,fragmentShader:Ng,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ye}),u=new sn(a,c);s.add(u);let p=Og(e);s.add(p.points);let h=[0,1].map(_=>{let y=new ai(.985,1,128),D=new wn({color:_?e.secondary:e.primary,transparent:!0,opacity:0,side:Oe,depthWrite:!1,blending:Ye}),H=new Re(y,D);return H.position.z=-.5-_*.25,s.add(H),{mesh:H,geometry:y,material:D}}),f=1,g=1,x=1,m=0,d=null,M=!1,A=at(Number(t.particleScale)||1,.4,2);a.setDrawRange(0,Math.round(Fr*Math.min(1,A)));function E(_,y,D=x){f=Math.max(1,_||1),g=Math.max(1,y||1),x=at(D||1,1,2.5),r.setPixelRatio(x),r.setSize(f,g,!1),o.aspect=f/g,o.updateProjectionMatrix(),l.uDpr.value=x;let H=2*Math.tan(o.fov*Math.PI/360)*7.2,F=H*o.aspect;l.uScale.value=Math.min(H*.68,F*.82*.75)/18}function R(_=0,y=null){if(M)return;m=Math.max(0,_);let D=Kt(at((m-.55)/1.85,0,1)),H=at((m-2.35)/.95,0,1),F=Kt(at((m-3.35)/1.25,0,1));l.uTime.value=m,l.uAssembly.value=D,l.uPulse.value=H,l.uRush.value=F,l.uExit.value=d==null?0:Kt(at((m-d)/uu,0,1)),o.position.z=7.2-F*6.75,o.position.x=Math.sin(m*.36)*.11*(1-F),o.position.y=Math.sin(m*.28)*.08*(1-F),o.fov=48+F*18,o.updateProjectionMatrix(),p.points.rotation.z=m*.004,p.material.opacity=.18+D*.25,h.forEach((I,w)=>{let L=at((m-2.25-w*.18)/1.05,0,1),q=.2+xe(L)*(5.2+w*1.2);I.mesh.scale.setScalar(q),I.material.opacity=Math.sin(L*Math.PI)*(w?.2:.38)*(1-F)}),y?.active?(l.uPointer.value.set(y.x/f*2-1,-(y.y/g*2-1)),l.uPointerActive.value=1):l.uPointerActive.value=0,r.render(s,o)}function U(){return d==null&&(d=m),uu}function N(_){return d!=null?"Beyond the surface":_<.55?"Two currents in the dark":_<2.35?"Folding into life":_<3.35?"A pulse through the deep":"Crossing the luminous wake"}function X(){if(!M){M=!0,a.dispose(),c.dispose(),p.geometry.dispose(),p.material.dispose();for(let _ of h)_.geometry.dispose(),_.material.dispose();r.dispose(),r.forceContextLoss?.()}}return E(t.width||i.clientWidth||640,t.height||i.clientHeight||360,t.dpr||1),{resize:E,render:R,finish:U,getPhase:N,dispose:X}}var Il={id:"sonar-plus",title:"Echo of the deep",description:"Two deep-water pulses reveal a whale, then fold its echo back into darkness.",duration:4.8,hold:!0,holdUntil:3.5,interactive:!0},Ji=Math.PI*2,In=[{start:.34,travel:1.42,strength:.88},{start:1.24,travel:1.28,strength:1}],Pl=2.48,Bg=.94;function zg(i,t){let e=i?.points;if(e?.length)return e[t%e.length];let n=t/1200*Ji;return t%5!==0?{x:10+Math.cos(n)*7.3,y:9.4+Math.sin(n)*4.2,edge:0}:{x:16+t%37*.18,y:5-t%37*.11,edge:1}}function fu(i,t={}){let e=he(Il.id,t.palette),n=i.getContext("2d",{alpha:!1});if(!n)throw new Error("Sonar Plus requires a Canvas2D context");let r=be(t.seed??969732),s=!!t.reducedMotion,o=at(t.particleScale??1,.2,2),a=Math.round(1200*o),l=Math.max(1,t.width||i.clientWidth||1),c=Math.max(1,t.height||i.clientHeight||1),u=Math.max(1,t.dpr||1),p=[],h=[],f=[],g=null,x={x:0,y:0},m=1,d=0,M=null,A=!1,E=[0,0];function R(C,V){let k=C-x.x,W=V-x.y,et=-.17,ct=Math.cos(et),T=Math.sin(et);return{x:(k*ct-W*T)/1.12,y:(k*T+W*ct)/.76}}function U(){x={x:l*.14,y:c*.72};let C=Math.min(l*.59/24,c*.6/18),V=l*.59,k=c*.45,W=-.105,et=Math.cos(W),ct=Math.sin(W);p=Array.from({length:a},(T,B)=>{let z=zg(t.logo,B),rt=(z.x-12)*C,$=(z.y-9)*C,G=V+rt*et-$*ct+(r()-.5)*1.05,j=k+rt*ct+$*et+(r()-.5)*1.05,ft=R(G,j);return{tx:G,ty:j,distance:Math.hypot(ft.x,ft.y),size:(z.edge?1.12:.62)+r()*.68,phase:r()*Ji,depth:r(),warm:r()>.968}}),m=1;for(let T of[0,l])for(let B of[0,c]){let z=R(T,B);m=Math.max(m,Math.hypot(z.x,z.y))}h=Array.from({length:7},(T,B)=>{let z=[];for(let rt=0;rt<=36;rt+=1){let $=rt/36*l,j=c*(.18+B*.105)+Math.sin(rt*.29+B*1.31)*c*.028+Math.sin(rt*.105-B*.72)*c*.045;z.push({x:$,y:j})}return z}),f=Array.from({length:34},()=>({x:r()*l,y:r()*c,phase:r()*Ji,size:.35+r()*.85}))}function N(C,V,k=u){l=Math.max(1,C||1),c=Math.max(1,V||1),u=Math.max(1,k||1),i.width=Math.round(l*u),i.height=Math.round(c*u),i.style&&(i.style.width=l+"px",i.style.height=c+"px"),n.setTransform(u,0,0,u,0,0),U()}function X(C,V){let k=Math.max(0,V-C.start),W=at(k/C.travel,0,1);if(s)return m*xe(W);let et=1-Math.pow(1-W,2.35),ct=Math.sin(W*Math.PI)*(1-W)*.035;return m*Math.max(0,et-ct)}function _(C,V){let k=0,W=0;for(let et=0;et<In.length;et+=1){if(V<In[et].start)continue;let ct=E[et]-C;if(ct<0)continue;k=Math.max(k,.32+et*.12);let T=m*(et===0?.025:.021),B=Math.exp(-(ct*ct)/(2*T*T));W=Math.max(W,B*In[et].strength)}return{lit:k,crest:W}}function y(C){let V=n.createLinearGradient(0,0,l*.25,c);V.addColorStop(0,zt(e.background,e.primary,.1)),V.addColorStop(.48,zt(e.background,e.secondary,.05)),V.addColorStop(1,e.backgroundDeep),n.fillStyle=V,n.fillRect(0,0,l,c);let k=n.createRadialGradient(l*.61,c*.43,0,l*.61,c*.43,Math.max(l,c)*.64);k.addColorStop(0,mt(e.primary,.13)),k.addColorStop(.56,mt(e.secondary,.035)),k.addColorStop(1,mt(e.backgroundDeep,.42)),n.fillStyle=k,n.fillRect(0,0,l,c),n.save(),n.strokeStyle=e.primarySoft,n.lineWidth=.65;for(let W=0;W<h.length;W+=1){let et=h[W];n.globalAlpha=.026+W*.003,n.beginPath(),n.moveTo(et[0].x,et[0].y);for(let ct=1;ct<et.length-1;ct+=1){let T=(et[ct].x+et[ct+1].x)/2,B=(et[ct].y+et[ct+1].y)/2;n.quadraticCurveTo(et[ct].x,et[ct].y,T,B)}n.stroke()}n.globalAlpha=.075,n.strokeStyle=e.primarySoft;for(let W=0;W<3;W+=1)n.beginPath(),n.ellipse(x.x,x.y,l*(.2+W*.16),c*(.15+W*.13),.17,Math.PI*1.05,Math.PI*1.77),n.stroke();n.globalAlpha=.12;for(let W=0;W<9;W+=1){let et=-1.1+W*.11,ct=Math.min(l,c)*.1,T=ct+(W%3===0?8:4);n.beginPath(),n.moveTo(x.x+Math.cos(et)*ct,x.y+Math.sin(et)*ct),n.lineTo(x.x+Math.cos(et)*T,x.y+Math.sin(et)*T),n.stroke()}n.restore(),n.save(),n.fillStyle=e.primarySoft;for(let W of f){let et=s?0:Math.sin(C*.19+W.phase)*5;n.globalAlpha=.045+.035*Math.sin(W.phase)**2,n.fillRect(W.x+et,W.y,W.size,W.size)}n.restore()}function D(C){n.beginPath(),n.ellipse(0,0,C*1.12,C*.76,.17,0,Ji)}function H(C){n.save(),n.translate(x.x,x.y),n.globalCompositeOperation="lighter";for(let k=0;k<In.length;k+=1){let W=In[k];if(C<W.start)continue;let et=E[k],ct=1-Et(m*.66,m*1.04,et),B=Et(W.start,W.start+.12,C)*ct*W.strength*(M?1-M.progress:1);if(B<=0)continue;n.strokeStyle=mt(e.primary,B*.055),n.lineWidth=Math.max(18,m*.055),D(et),n.stroke(),n.strokeStyle=mt(e.primarySoft,B*.23),n.lineWidth=Math.max(6,m*.014),D(et),n.stroke(),n.strokeStyle=mt(e.highlight,B*.72),n.lineWidth=.9,D(et),n.stroke();let z=Math.max(0,et-m*.038);n.strokeStyle=mt(e.secondary,B*.16),n.lineWidth=1,D(z),n.stroke()}let V=s?.5:.5+Math.sin(C*2.1)*.5;n.globalAlpha=.22+V*.1,n.drawImage(g.cyan,-22,-22,44,44),n.fillStyle=e.highlight,n.globalAlpha=.8,n.beginPath(),n.arc(0,0,1.4,0,Ji),n.fill(),n.restore()}function F(C,V){let k=C-Pl;if(k<0||k>1.25)return;let W=Et(0,.13,k),et=1-Et(.2,1.25,k),ct=W*et*(M?1-M.progress:1),T=m*(.14+xe(k/1.25)*.78),B=V?.active&&!s?V.x:l*.6,z=V?.active&&!s?V.y:c*.43;n.save(),n.globalCompositeOperation="lighter";let rt=Math.min(l,c)*(.54+ct*.12);n.globalAlpha=ct*.095,n.drawImage(g.cyan,l*.59-rt/2,c*.45-rt/2,rt,rt),n.strokeStyle=mt(e.accent,ct*.34),n.lineWidth=1.1,n.beginPath(),n.ellipse(B,z,T*.72,T*.24,-.12,Math.PI*1.06,Math.PI*1.93),n.stroke(),n.strokeStyle=mt(e.primary,ct*.2),n.beginPath(),n.ellipse(B,z,T*.56,T*.18,-.12,Math.PI*.08,Math.PI*.88),n.stroke(),n.restore()}function I(C,V){let k=C-Pl,W=Et(0,.12,k)*(1-Et(.28,1.08,k)),et=M?Kt(M.progress):0,ct=M?.x??x.x,T=M?.y??x.y,B=Math.min(l,c)*.18;n.save(),n.globalCompositeOperation="lighter";for(let z of p){let{lit:rt,crest:$}=_(z.distance,C),G=z.tx,j=z.ty;!s&&!M&&(G+=Math.sin(C*.62+z.phase)*.52,j+=Math.sin(C*.48+z.phase*1.7)*.72);let ft=0;if(V?.active&&Il.interactive&&!M){let ht=G-V.x,ut=j-V.y,Rt=Math.hypot(ht,ut)||1;if(Rt<B&&(ft=(1-Rt/B)**2,!s)){let Mt=ft*9;G+=ht/Rt*Mt,j+=ut/Rt*Mt}}if(M){let ht=s?0:Math.sin(z.ty*.042+et*9+z.phase*.18),ut=et*et;G+=(ct-G)*ut*.82+ht*et*(1-et)*56,j+=(T-j)*ut*.76-et*(1-et)*(30+z.depth*90)}let S=s?.7:.64+Math.sin(C*1.2+z.phase)*.12,tt=.012+rt*S+$*.62+W*(.35+z.depth*.35)+ft*.32;M&&(tt*=1-Et(.12,1,M.progress)),n.globalAlpha=at(tt,0,1),n.fillStyle=z.warm&&(W>.08||$>.35)?e.accent:e.primarySoft;let nt=z.size*(.72+$*.75+W*.38);if(n.fillRect(G-nt/2,j-nt/2,nt,nt),$>.18||W>.25||ft>.25){let ht=7+nt*4+W*5;n.globalAlpha=at(tt*(z.warm?.32:.17),0,.65),n.drawImage(z.warm?g.warm:g.cyan,G-ht/2,j-ht/2,ht,ht)}}n.restore(),V?.active&&Il.interactive&&!M&&(n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=s?.08:.12,n.drawImage(g.cyan,V.x-34,V.y-34,68,68),n.strokeStyle=mt(e.primarySoft,.18),n.lineWidth=.7,n.beginPath(),n.arc(V.x,V.y,s?14:13+Math.sin(C*2)*2,0,Ji),n.stroke(),n.restore())}function w(C,V=null){if(!A){d=Number.isFinite(C)?Math.max(0,C):d,M&&(M.progress=at((d-M.startedAt)/M.duration,0,1));for(let k=0;k<In.length;k+=1)E[k]=X(In[k],d);y(d),H(d),F(d,V),I(d,V)}}function L(C){return M||(M={startedAt:d,duration:s?.26:Bg,progress:0,x:C?.x??x.x,y:C?.y??x.y}),M.duration}function q(C){return M?"Folding the echo":C<In[0].start?"Descending into silence":C<In[1].start?"Sending the first pulse":C<Pl?"A shape returns":C<3.3?"Echo of the deep":"Listening beyond the light"}function O(){A=!0,p=[],h=[],f=[],g=null,M=null}return g={cyan:ie(e.primary,48),warm:ie(e.accent,32)},N(l,c,u),{resize:N,render:w,finish:L,getPhase:q,dispose:O}}var kg={id:"synapse-plus",title:"Living constellation",description:"Electric paths gather into a whale, carry a heartbeat, then unfold as constellations.",duration:4.4,hold:!1,holdUntil:4.4,interactive:!0},Ki=Math.PI*2,Hg=2200,pu=500,Vg=42,mu=18,Oo=36,Gg=.48,Wg=1.9,Bo=2.16,Dl=2.94,Ll=3.28,Ul=4.08;function Xg(i,t){let e=Math.min(i*.58/24,t*.6/18);return{scale:e,x:i*.5-12*e,y:t*.5-9*e}}function Nl(i,t){let e=i&&i.points;if(!e||!e.length){let n=t/64*Ki;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:1}}return e[t%e.length]}function $n(i,t,e,n){let r=1-n;return r*r*i+2*r*n*t+n*n*e}function gu(i,t={}){let e=i.getContext("2d",{alpha:!1});if(!e)throw new Error("Living constellation requires a Canvas2D context");let n=he(kg.id,t.palette),r=be(t.seed??1818850917),s=!!t.reducedMotion,o=at(t.particleScale??1,.3,2),a=Math.round(Hg*o),l=Math.max(12,Math.round(Vg*Math.min(o,1))),c=Math.max(1,t.width||i.clientWidth||1),u=Math.max(1,t.height||i.clientHeight||1),p=at(t.dpr||1,1,2.5),h=0,f=[],g=[],x=[],m=[],d=[],M=null,A=!1,E=0,R=0,U=0,N=new $i(Oo),X={cyan:ie(n.primary,32),violet:ie(n.secondary,32),heart:ie(n.secondarySoft,64)};function _(){let T=Xg(c,u),B=c*.5,z=u*.5,rt=Math.max(c,u);g=Array.from({length:l},(G,j)=>{let ft=Nl(t.logo,Math.floor(j/l*997));return{x:T.x+ft.x*T.scale,y:T.y+ft.y*T.scale}}).map((G,j)=>{let ft=j/l*Ki+(r()-.5)*.24,S=rt*(.43+r()*.17),tt=B+Math.cos(ft)*S,nt=z+Math.sin(ft)*S*.65,ht=(j%2?1:-1)*rt*(.055+r()*.08);return{sx:tt,sy:nt,cx:(tt+G.x)*.5-Math.sin(ft)*ht,cy:(nt+G.y)*.5+Math.cos(ft)*ht,tx:G.x,ty:G.y,phase:r()}}),f=Array.from({length:a},(G,j)=>{let ft=Nl(t.logo,j*7+Math.floor(r()*17)),S=T.x+ft.x*T.scale+(r()-.5)*1.1,tt=T.y+ft.y*T.scale+(r()-.5)*1.1,nt=0,ht=1/0;for(let jt=0;jt<g.length;jt+=1){let P=g[jt].tx-S,v=g[jt].ty-tt,K=P*P+v*v;K<ht&&(ht=K,nt=jt)}let ut=j%3,Mt=-2.72+at((ft.x-1)/22,0,1)*2.5+ut*.07,Ot=B+Math.cos(Mt)*c*(.39+ut*.035),se=u*.72+Math.sin(Mt)*u*(.43+ut*.04);return{tx:S,ty:tt,path:nt,offset:r()*.18,size:.55+r()*.85+(ft.edge?.25:0),alpha:.36+r()*.54,violet:r()>.72,phase:r()*Ki,lane:ut,arcX:Ot,arcY:se,x:g[nt].sx,y:g[nt].sy}}),x=Array.from({length:mu},(G,j)=>({path:g[Math.floor(j/mu*g.length)],phase:r()*Ki,size:1.6+r()*1.3})),m=Array.from({length:72},(G,j)=>{let ft=j/71;return{x:T.x+(3.4+ft*15.7)*T.scale,y:T.y+(8.3+Math.sin(ft*Math.PI)*.5)*T.scale}}),d=Array.from({length:120},(G,j)=>{let ft=Nl(t.logo,Math.floor(j/120*1200));return{x:T.x+ft.x*T.scale,y:T.y+ft.y*T.scale}}).sort((G,j)=>Math.atan2(G.y-z,G.x-B)-Math.atan2(j.y-z,j.x-B))}function y(T,B,z=p){c=Math.max(1,T||1),u=Math.max(1,B||1),p=at(z||1,1,2.5),i.width=Math.round(c*p),i.height=Math.round(u*p),i.style&&(i.style.width=c+"px",i.style.height=u+"px"),e.setTransform(p,0,0,p,0,0),_()}function D(T,B){let z=e.createLinearGradient(0,0,0,u);z.addColorStop(0,zt(n.background,n.primary,.025)),z.addColorStop(.58,zt(n.background,n.secondary,.04)),z.addColorStop(1,n.backgroundDeep),e.fillStyle=z,e.fillRect(0,0,c,u);let rt=s?0:Math.sin(T*.7)*.012,$=e.createRadialGradient(c*.47,u*.49,0,c*.47,u*.49,Math.max(c,u)*.58);$.addColorStop(0,mt(n.secondary,(.055+rt)*B)),$.addColorStop(.52,mt(n.primary,.026*B)),$.addColorStop(1,mt(n.backgroundDeep,0)),e.fillStyle=$,e.fillRect(0,0,c,u)}function H(T,B){let z=Et(.06,.62,T),rt=1-Et(1.38,2.05,T)*.68,$=z*rt*B;if(!($<=.001)){e.save(),e.globalCompositeOperation="lighter",e.lineWidth=.65,e.strokeStyle=mt(n.primary,.34),e.globalAlpha=$*.48,e.beginPath();for(let G of g){let j=s?1:Et(G.phase*.22,.72+G.phase*.22,T),ft=$n(G.sx,G.cx,G.tx,j),S=$n(G.sy,G.cy,G.ty,j);e.moveTo(G.sx,G.sy),e.quadraticCurveTo(G.cx,G.cy,ft,S)}if(e.stroke(),!s&&T<1.65)for(let G of g){let j=(T*.47+G.phase)%1,ft=$n(G.sx,G.cx,G.tx,j),S=$n(G.sy,G.cy,G.ty,j);e.globalAlpha=$*(.34+.4*Math.sin(j*Math.PI)),e.drawImage(X.cyan,ft-4,S-4,8,8)}e.restore()}}function F(T,B){let z=Et(.25,1.8,T),rt=Et(Ll,Ul,T);e.save(),e.globalCompositeOperation="lighter";for(let $ of x){let G=$.path,j=s?z:Kt(z),ft=$n(G.sx,G.cx,G.tx,j),S=$n(G.sy,G.cy,G.ty,j),tt=ft+(c*.5-ft)*rt*.36,nt=S+(u*.32-S)*rt,ht=s?.8:.72+Math.sin(T*2.4+$.phase)*.28;e.globalAlpha=Et(.02,.2+$.phase*.04,T)*B*ht;let ut=$.size*(2.6+z*.6);e.drawImage(X.cyan,tt-ut,nt-ut,ut*2,ut*2),e.fillStyle=n.highlight,e.fillRect(tt-.75,nt-.75,1.5,1.5)}e.restore()}function I(T,B,z){let rt=Kt(Et(Ll,Ul,T)),$=s?Et(.12,1.1,T):Et(Gg,Wg,T),G=B&&B.active&&!M?1:0;U+=(G-U)*.12,B&&B.active&&(E+=(B.x-E)*.2,R+=(B.y-R)*.2);let j=Et(.42,1.48,T)*z,ft=Et(1.4,1.95,T)*(1-rt*.5);for(let S of f){let tt=g[S.path],nt=at(($-S.offset)/(1-S.offset),0,1),ht=Kt(nt),ut=$n(tt.sx,tt.cx,S.tx,ht),Rt=$n(tt.sy,tt.cy,S.ty,ht);if(!s&&ft>0&&(ut+=Math.sin(T*1.15+S.phase)*.65*ft,Rt+=Math.cos(T*.93+S.phase)*.55*ft),ut+=(S.arcX-ut)*rt,Rt+=(S.arcY-Rt)*rt,U>.01&&!s){let Mt=ut-E,Ot=Rt-R,se=Math.hypot(Mt,Ot)||1;if(se<92){let jt=(1-se/92)*8*U;ut+=Mt/se*jt,Rt+=Ot/se*jt}}if(M){let Mt=Kt(M.progress);ut+=(M.x-ut)*Mt,Rt+=(M.y-Rt)*Mt}S.x=ut,S.y=Rt,S.drawAlpha=S.alpha*j*Et(.4+S.offset,1.15+S.offset,T)}}function w(T,B){let z=Et(.75,1.8,T)*(1-Et(4,4.4,T))*B;if(z<.005)return;N.clear();for(let G of f)G.drawAlpha>.08&&N.insert(G,G.x,G.y);e.save(),e.globalCompositeOperation="lighter",e.lineWidth=.55;let rt=0,$=Math.max(1,Math.floor(f.length/760));for(let G=0;G<f.length&&rt<pu;G+=$){let j=f[G];if(j.drawAlpha<.08)continue;let ft=N.nearby(j.x,j.y,Oo);for(let S of ft){if(S===j||S.drawAlpha<.08||S.x<j.x||S.x===j.x&&S.y<j.y)continue;let tt=S.x-j.x,nt=S.y-j.y,ht=Math.hypot(tt,nt);if(ht>Oo||ht<2)continue;let ut=(1-ht/Oo)*z*Math.min(j.drawAlpha,S.drawAlpha);if(e.globalAlpha=ut*.19,e.strokeStyle=j.violet||S.violet?n.secondary:n.primary,e.beginPath(),e.moveTo(j.x,j.y),e.lineTo(S.x,S.y),e.stroke(),rt+=1,rt>=pu)break}}e.restore()}function L(T,B){e.save(),e.globalCompositeOperation="lighter";for(let z of f){let rt=z.drawAlpha*(1-Et(3.98+z.lane*.055,4.4,T));if(rt<.008)continue;let $=z.size*(.75+Et(.65,1.8,T)*.45);e.globalAlpha=rt,e.fillStyle=z.violet?zt(n.secondary,n.highlight,.4):zt(n.primary,n.highlight,.3),e.fillRect(z.x-$*.5,z.y-$*.5,$,$),$>1.35&&z.violet&&(e.globalAlpha=rt*.1,e.drawImage(X.violet,z.x-3,z.y-3,6,6))}e.restore()}function q(T,B,z){if(T.length<2)return;e.beginPath();let rt=T.length-1,$=at(B,0,1)*rt,G=Math.max(0,$-12),j=Math.floor(G),ft=Math.min(rt,Math.ceil($));for(let S=j;S<=ft;S+=1){let tt=z?rt-S:S,nt=T[tt];S===j?e.moveTo(nt.x,nt.y):e.lineTo(nt.x,nt.y)}e.stroke()}function O(T,B){if(s||T<1.72||T>3.42)return;let z=Et(1.72,1.95,T)*(1-Et(3.14,3.42,T))*B;e.save(),e.globalCompositeOperation="lighter",e.lineCap="round",e.lineJoin="round";for(let rt=0;rt<3;rt+=1){let $=(T-1.72)*.92-rt*.32;$<0||$>1.15||(e.globalAlpha=z*.72,e.strokeStyle=rt===1?n.secondarySoft:n.primarySoft,e.lineWidth=1.25,q(m,$,!1),q(d,$-.12,rt%2===0))}e.restore()}function C(T,B){if(T<Bo||T>Dl)return;let z=at((T-Bo)/(Dl-Bo),0,1),rt=s?.42:xe(z),$=Math.sin(z*Math.PI)*B,G=c*.425,j=u*.535,ft=8+rt*Math.min(c,u)*.48;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=$*.3,e.drawImage(X.heart,G-26,j-26,52,52);let S=e.createRadialGradient(G,j,Math.max(0,ft-9),G,j,ft+5);S.addColorStop(0,mt(n.primary,0)),S.addColorStop(.62,mt(n.primary,.12)),S.addColorStop(.84,mt(n.secondary,.42)),S.addColorStop(1,mt(n.secondary,0)),e.globalAlpha=$,e.fillStyle=S,e.beginPath(),e.arc(G,j,ft+5,0,Ki),e.fill(),e.restore()}function V(T){U<.015||s||M||(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=U*.13*T,e.drawImage(X.cyan,E-32,R-32,64,64),e.globalAlpha=U*.24*T,e.strokeStyle=n.primarySoft,e.lineWidth=.6,e.beginPath(),e.arc(E,R,22+U*5,0,Ki),e.stroke(),e.restore())}function k(T,B=null){if(A)return;h=T,M&&(M.progress=at((T-M.startedAt)/M.duration,0,1));let z=M?1-M.progress:1;D(T,z),H(T,z),F(T,z),I(T,B,z),w(T,z),L(T,z),O(T,z),C(T,z),V(z)}function W(T){return M||(M={startedAt:h,duration:s?.24:.52,progress:0,x:T&&Number.isFinite(T.x)?T.x:c/2,y:T&&Number.isFinite(T.y)?T.y:u/2}),M.duration}function et(T){return M?"Returning to silence":T<.48?"Awakening neural pathways":T<1.9?"Gathering the living signal":T<Bo?"A whale in the plexus":T<Dl?"One luminous heartbeat":T<Ll?"Signals along the spine":T<Ul?"Opening the constellation":"The last stars fade"}function ct(){A=!0,f=[],g=[],x=[],m=[],d=[],M=null,N.clear()}return y(c,u,p),{resize:y,render:k,finish:W,getPhase:et,dispose:ct}}var xu={id:"lite-plus",title:"Moonlit bloom",description:"Silver currents and luminous plankton gather into a moonlit whale, then rise as ribbons.",duration:4.2,hold:!1,holdUntil:4.2,interactive:!0},Br=Math.PI*2,Or=.45,zo=1.85,Fl=3.05,qg=.72,xi=(i,t,e)=>Math.max(t,Math.min(e,i)),Qi=(i,t,e)=>i+(t-i)*e,ko=i=>{let t=xi(i,0,1);return t*t*(3-2*t)},_u=i=>{let t=xi(i,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};function Yg(i){let t=i>>>0;return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function yu(i,t,e){let n=i.ownerDocument||(typeof document<"u"?document:null),r=n&&n.createElement?n.createElement("canvas"):null;if(!r)throw new Error("Moonlit bloom requires an OffscreenCanvas-capable document");return r.width=t,r.height=e,r}function Ho(i,t,e,n=48){let r=yu(i,n,n),s=r.getContext("2d"),o=n/2,a=s.createRadialGradient(o,o,0,o,o,o);return a.addColorStop(0,t),a.addColorStop(.16,t),a.addColorStop(.45,e),a.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=a,s.fillRect(0,0,n,n),r}function Zg(i,t){let e=i/t*Br,n=12+9.4*Math.cos(e),r=9.4+4.35*Math.sin(e)*(.72+.28*Math.cos(e));return i%11===0?{x:20.1+i%3*.75,y:4.2+i%5*.7,edge:1}:i%17===0?{x:10.6,y:12.7+i%4*.7,edge:1}:{x:n,y:r,edge:1}}function vu(i,t={}){let e=i.getContext("2d",{alpha:!1});if(!e)throw new Error("Moonlit bloom requires a Canvas2D context");let n=he(xu.id,t.palette),r=!!t.reducedMotion,s=xi(t.particleScale??1,.25,2),o=Math.round(1800*s),a=Yg(t.seed??1297043278),l=Math.max(1,t.width||i.clientWidth||1),c=Math.max(1,t.height||i.clientHeight||1),u=xi(t.dpr||1,1,2.5),p=[],h=[],f=null,g=0,x=null,m=!1,d={silver:Ho(i,mt(n.highlight,.95),mt(n.primarySoft,.16)),cyan:Ho(i,mt(n.primary,.9),mt(n.secondary,.13)),gold:Ho(i,mt(n.accent,.95),mt(n.accent,.1)),moon:Ho(i,mt(n.highlight,.72),mt(n.secondary,.055),128)};function M(){let F=Math.min(l*.64/24,c*.48/18);return{scale:F,ox:l*.5-12*F,oy:c*.51-9*F}}function A(F){let I=t.logo&&t.logo.points,w=I&&I.length?I[F%I.length]:Zg(F,o),L=M();return{x:L.ox+w.x*L.scale,y:L.oy+w.y*L.scale,edge:w.edge?1:0}}function E(){f=yu(i,Math.max(1,Math.round(l)),Math.max(1,Math.round(c)));let F=f.getContext("2d"),I=F.createLinearGradient(0,0,0,c);I.addColorStop(0,zt(n.background,n.primary,.06)),I.addColorStop(.48,zt(n.background,n.secondary,.12)),I.addColorStop(1,n.backgroundDeep),F.fillStyle=I,F.fillRect(0,0,l,c);let w=l*.76,L=c*.18,q=Math.min(l,c)*.37;F.globalCompositeOperation="lighter",F.globalAlpha=.68,F.drawImage(d.moon,w-q,L-q,q*2,q*2),F.globalCompositeOperation="source-over",F.globalAlpha=.86,F.fillStyle=n.highlight,F.beginPath(),F.arc(w,L,Math.min(l,c)*.027,0,Br),F.fill(),F.globalAlpha=.12,F.fillStyle=n.primarySoft;for(let O=0;O<22;O+=1){let C=c*(.69+a()*.25),V=l*(.015+a()*.12);F.fillRect(a()*(l-V),C,V,.5)}}function R(){p=Array.from({length:o},(F,I)=>{let w=A(I),L=I%2===0,q=a(),O=(w.edge?.75:.48)+a()*(w.edge?.8:.55),C=a();return{tx:w.x,ty:w.y,edge:w.edge,upper:L,lane:q,phase:a()*Br,delay:a()*.34,size:O,ribbon:(a()-.5)*Math.min(54,l*.055),lift:.72+a()*.55,sprite:C>.975?d.gold:C>.55?d.silver:d.cyan,core:C>.975?n.accent:w.edge?n.highlight:n.primary,x:0,y:0}}),h=Array.from({length:Math.round(72*Math.min(1.4,s))},()=>({x:a(),y:a(),phase:a()*Br,speed:.018+a()*.035,size:1.2+a()*3.4,alpha:.12+a()*.34,sprite:a()>.96?d.gold:d.cyan})),E()}function U(F,I,w=u){l=Math.max(1,F||1),c=Math.max(1,I||1),u=xi(w||1,1,2.5),i.width=Math.round(l*u),i.height=Math.round(c*u),i.style&&(i.style.width=String(l)+"px",i.style.height=String(c)+"px"),e.setTransform(u,0,0,u,0,0),R()}function N(F,I,w){if(!r){e.save(),e.globalCompositeOperation="lighter",e.lineWidth=.65;for(let L=0;L<2;L+=1)for(let q=0;q<5;q+=1){let O=L===0?1:-1,C=L===0?-20:c+20,V=c*.51+(q-2)*6,k=(1-I*.72)*(1-w)*(.045+q*.008);e.strokeStyle=mt(n.primarySoft,k),e.beginPath(),e.moveTo(l*(.08+q*.027),C),e.bezierCurveTo(l*(.15+q*.035),Qi(C,V,.35),l*(.54+Math.sin(F*.35+q)*.025),Qi(C,V,.7),l*.5+O*q*2,V),e.stroke()}e.restore()}}function X(F,I,w){if(r||I<.85||w>0)return;let L=(F-zo)%1.35/1.35,q=M(),O=q.ox+Qi(1,23,ko(L))*q.scale,C=Math.sin(L*Math.PI)*.105*I;e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=C;let V=q.scale*5.8;e.drawImage(d.silver,O-V,q.oy+8*q.scale-V,V*2,V*2),e.globalAlpha=C*.45,e.strokeStyle=n.highlight,e.lineWidth=1,e.beginPath(),e.ellipse(l*.5,c*.51,q.scale*(10.5+L),q.scale*(5.2+L*.4),0,0,Br),e.stroke(),e.restore()}function _(F,I=null){if(m)return;g=Number.isFinite(F)?Math.max(0,F):g,x&&(x.progress=xi((g-x.startedAt)/x.duration,0,1));let w=_u((g-Or)/(zo-Or)),L=ko((g-Fl)/(xu.duration-Fl)),q=x?ko(x.progress):0,O=Math.max(L,q);e.globalCompositeOperation="source-over",e.globalAlpha=1,e.drawImage(f,0,0,l,c),N(g,w,O),e.save(),e.globalCompositeOperation="lighter";for(let C of h){let V=r?0:g*C.speed,k=C.x*l+Math.sin(C.phase+g*.35)*(r?0:8),W=(C.y-V-O*.12+2)%1*c,et=r?.7:.55+.45*Math.sin(C.phase+g*1.1);e.globalAlpha=C.alpha*et*(1-O*.4),e.drawImage(C.sprite,k-C.size*2,W-C.size*2,C.size*4,C.size*4)}e.restore(),e.save(),e.globalCompositeOperation="lighter";for(let C=0;C<p.length;C+=1){let V=p[C],k=_u((g-Or-V.delay)/(zo-Or-V.delay)),W=l*(.08+V.lane*.32)+Math.sin(V.phase)*l*.035,et=V.upper?-25-V.lane*c*.12:c+25+V.lane*c*.12,ct=r?0:Math.sin(g*1.1+V.phase)*(1-k)*17,T=Qi(W,V.tx,k)+ct,B=Qi(et,V.ty,k)+(r?0:Math.cos(V.phase+g*.75)*(1-k)*10);if(I&&I.active&&!r&&!x&&O<.1){let tt=T-I.x,nt=B-I.y,ht=Math.hypot(tt,nt)||1;if(ht<92){let ut=(1-ht/92)*12;T+=tt/ht*ut,B+=nt/ht*ut}}let z=r?0:Math.sin(V.phase+g*1.8)*7*O,rt=l*.5+V.ribbon+z;T=Qi(T,rt,O),B-=O*(c*.78+160)*V.lift;let $=xi(k*1.8,0,1)*(1-ko((O-.78)/.22)),G=r?.82:.72+.28*Math.sin(g*1.55+V.phase),j=$*G*(V.edge?.82:.55),ft=V.size*(2.8+k*1.3+O*.7);e.globalAlpha=j*.72,e.drawImage(V.sprite,T-ft,B-ft,ft*2,ft*2),e.globalAlpha=j,e.fillStyle=V.core;let S=V.size*(V.edge?.62:.42);e.fillRect(T-S/2,B-S/2,S,S)}e.restore(),X(g,w,O),I&&I.active&&!r&&!x&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.1,e.drawImage(d.silver,I.x-24,I.y-24,48,48),e.restore())}function y(F){return x||(x={startedAt:g,duration:r?.2:qg,progress:0,x:F&&Number.isFinite(F.x)?F.x:l/2,y:F&&Number.isFinite(F.y)?F.y:c*.5}),x.duration}function D(F){return x?"Becoming moonlight":F<Or?"Two currents awaken":F<zo?"Weaving the whale":F<Fl?"A breath of moonlight":"Ascending in ribbons"}function H(){m=!0,p=[],h=[],f=null,x=null}return U(l,c,u),{resize:U,render:_,finish:y,getPhase:D,dispose:H}}var Ol={id:"event-horizon",title:"Singularity",description:"A black hole wakes: an accretion disk of GPU particles settles into the whale, then redshifts across the event horizon.",duration:4.8,hold:!1,holdUntil:4.8,interactive:!0},ji=15e3,Vo=1100,Mu=.35,Su=1.3,Bl=.9,bu=2.6,zr=3.4,Eu=.7,wu=.26,zl=7.2,$g=48,Jg=.42,Kg=`
  attribute vec3 aTarget;
  attribute vec4 aOrbit;   // radius, angle0, angular speed, thickness seed
  attribute vec4 aRandom;
  attribute float aEdge;

  uniform float uTime;
  uniform float uAssembly;
  uniform float uIgnite;
  uniform float uCross;
  uniform float uExit;
  uniform float uScale;
  uniform float uDpr;
  uniform float uSize;
  uniform float uSpin;
  uniform float uBreath;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vHeat;
  varying float vLight;
  varying float vCore;
  varying float vStretch;
  varying float vAngle;

  const float TAU = 6.28318530718;
  const float TILT = ${Jg.toFixed(4)};

  void main() {
    // Staggered assembly: inner (hot) matter answers gravity first.
    float radial = clamp((aOrbit.x - 1.15) / 5.6, 0.0, 1.0);
    float local = smoothstep(radial * 0.3, 0.72 + radial * 0.28, uAssembly);

    // Keplerian-ish orbit: inner rings turn faster. uSpin freezes for reduced motion.
    float angle = aOrbit.y + uTime * aOrbit.z * uSpin;
    float radius = aOrbit.x * (1.0 - 0.16 * uCross);
    vec3 orbit = vec3(
      cos(angle) * radius,
      sin(angle) * radius * cos(TILT) + (aOrbit.w - 0.5) * 0.55 * (0.35 + radial),
      sin(angle) * radius * sin(TILT)
    );

    vec3 target = aTarget * uScale;
    target *= 1.0 + sin(uTime * 1.55 + aRandom.y * TAU) * 0.012 * uBreath * local;
    target.z += sin(uTime * 1.1 + aRandom.x * TAU) * 0.05 * local * uBreath;

    vec3 pos = mix(orbit, target, local);

    // Crossing the horizon: everything contracts toward the singularity.
    pos *= 1.0 - 0.5 * easeCross(uCross);

    // Redshift exit: surviving photons stretch radially outward as they die \u2014
    // anamorphic streaks away from the hole, never an implosion to a bar.
    float stretch = uExit * uExit;
    vec2 dir = pos.xy;
    float len = max(length(dir), 0.0001);
    pos.xy += (dir / len) * stretch * (0.55 + aRandom.z * 1.5);
    pos.z += stretch * (aRandom.w - 0.5) * 0.8;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    vec4 clip = projectionMatrix * mv;

    // Pointer bends nearby orbits in screen space (subtle lensing by touch).
    if (uPointerActive > 0.5 && clip.w > 0.001) {
      vec2 ndc = clip.xy / clip.w;
      vec2 delta = ndc - uPointer;
      float force = (1.0 - smoothstep(0.0, 0.3, length(delta))) * 0.085 * (1.0 - uExit);
      clip.xy += normalize(delta + vec2(0.00001)) * force * clip.w;
    }
    gl_Position = clip;

    float heat = 1.0 - radial;
    float ignition = 0.22 + 0.78 * uIgnite;
    float bright = (0.3 + heat * 0.85 + local * 0.3 + aEdge * 0.35) * ignition;
    bright *= 1.0 - 0.45 * uCross;
    bright *= 1.0 - smoothstep(0.55, 1.0, uExit);

    gl_PointSize = uSize * uDpr * (0.55 + aRandom.y * 1.1 + heat * 0.5 + aEdge * 0.35)
      * (7.2 / max(0.2, -mv.z));
    gl_PointSize *= 1.0 + stretch * 1.6;
    gl_PointSize = min(gl_PointSize, 48.0 * uDpr);

    vHeat = heat;
    vLight = clamp(bright, 0.0, 1.8);
    vCore = aRandom.y;
    vStretch = stretch;
    vAngle = atan(dir.y, dir.x);
  }
`,Qg=`
  uniform float uExit;
  uniform vec3 uViolet;
  uniform vec3 uEmber;
  uniform vec3 uAmber;
  uniform vec3 uWhite;
  uniform vec3 uRedshift;
  varying float vHeat;
  varying float vLight;
  varying float vCore;
  varying float vStretch;
  varying float vAngle;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    // Rotate the sprite so the stretch axis points away from the hole.
    float c = cos(vAngle), s = sin(vAngle);
    p = mat2(c, -s, s, c) * p;
    p.x /= 1.0 + vStretch * 2.6;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.1);
    float core = pow(max(0.0, 1.0 - d), 11.0);

    // Temperature ramp: deep violet rim -> ember -> amber -> white-hot inner edge.
    vec3 color = mix(uViolet, uEmber, smoothstep(0.15, 0.55, vHeat));
    color = mix(color, uAmber, smoothstep(0.55, 0.82, vHeat));
    color = mix(color, uWhite, smoothstep(0.82, 1.0, vHeat) * (0.55 + vCore * 0.45));
    color += uWhite * core * 0.35 * vHeat;

    // Gravitational redshift: colors slide to deep red, then to black.
    color = mix(color, uRedshift, smoothstep(0.0, 0.62, uExit));
    color *= 1.0 - smoothstep(0.62, 1.0, uExit);

    float alpha = clamp((glow * 0.7 + core * 0.55) * vLight, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`,jg=`
  attribute vec4 aRandom;
  uniform float uTime;
  uniform float uLens;
  uniform float uDpr;
  uniform float uExit;
  varying float vTwinkle;
  varying float vFade;

  void main() {
    vec3 pos = position;
    // Gravitational lensing: stars near the hole are pushed radially outward
    // (Einstein-ring style) with a faint tangential shimmer. Far stars untouched.
    vec2 rel = pos.xy;
    float r = max(length(rel), 0.0001);
    float bend = uLens * 1.35 / (r * r + 0.85);
    vec2 dir = rel / r;
    pos.xy += dir * bend;
    pos.xy += vec2(-dir.y, dir.x) * bend * 0.22 * sin(uTime * 0.8 + aRandom.x * 6.2831853);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.9 + aRandom.y * 1.7) * uDpr * (9.0 / max(0.5, -mv.z));
    vTwinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aRandom.z * 1.4) + aRandom.w * 6.2831853);
    vFade = (0.35 + aRandom.y * 0.4) * (1.0 - uExit * 0.9);
  }
`,tx=`
  varying float vTwinkle;
  varying float vFade;
  uniform vec3 uStarColor;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p) * 2.0;
    if (d > 1.0) discard;
    float glow = pow(max(0.0, 1.0 - d), 2.4);
    gl_FragColor = vec4(uStarColor, glow * vTwinkle * vFade);
  }
`,ex=`
  float easeCross(float t) {
    t = clamp(t, 0.0, 1.0);
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }
`;function nx(i,t){let e=new Float32Array(ji*3),n=new Float32Array(ji*4),r=new Float32Array(ji*4),s=new Float32Array(ji),o=i&&Array.isArray(i.points)&&i.points.length?i.points:null,a=o&&Number(i.width)||24,l=o&&Number(i.height)||18;for(let u=0;u<ji;u+=1){let p=o?o[u%o.length]:{x:12+Math.cos(u/48*Math.PI*2)*9,y:9+Math.sin(u/48*Math.PI*2)*5,edge:0},h=o?.05:.3;e[u*3]=(p.x/a-.5)*24+(t()-.5)*h,e[u*3+1]=-(p.y/l-.5)*18+(t()-.5)*h,e[u*3+2]=(t()-.5)*(p.edge?.5:1.4),s[u]=p.edge?1:0;let f=1.15+Math.pow(t(),1.55)*5.6;n[u*4]=f,n[u*4+1]=t()*Math.PI*2,n[u*4+2]=(.55+t()*.35)*Math.pow(2.2/f,1.5)*1.35,n[u*4+3]=t();for(let g=0;g<4;g+=1)r[u*4+g]=t()}let c=new we;return c.setAttribute("position",new ne(e.slice(),3)),c.setAttribute("aTarget",new ne(e,3)),c.setAttribute("aOrbit",new ne(n,4)),c.setAttribute("aRandom",new ne(r,4)),c.setAttribute("aEdge",new ne(s,1)),c.boundingSphere=new Fe(new Q,40),c}function ix(i){let t=new Float32Array(Vo*3),e=new Float32Array(Vo*4);for(let r=0;r<Vo;r+=1){t[r*3]=(i()-.5)*46,t[r*3+1]=(i()-.5)*28,t[r*3+2]=-5-i()*16;for(let s=0;s<4;s+=1)e[r*4+s]=i()}let n=new we;return n.setAttribute("position",new ne(t,3)),n.setAttribute("aRandom",new ne(e,4)),n.boundingSphere=new Fe(new Q,60),n}function Tu(i,t={}){let e=he(Ol.id,t.palette),n=i.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance"})||i.getContext("webgl",{alpha:!0,antialias:!1});if(!n)throw new Error("WebGL is not available");let r=new Zn({canvas:i,context:n,alpha:!0,antialias:!1});r.setClearAlpha(0),i.style&&(i.style.display="block",i.style.width="100%",i.style.height="100%",i.style.background=`radial-gradient(ellipse at 50% 46%, ${zt(e.background,e.secondary,.035)} 0%, ${e.backgroundDeep} 52%, ${e.background} 100%)`);let s=!!t.reducedMotion,o=be(t.seed??5368231),a=new Tn,l=new ye($g,1,.08,120);l.position.set(0,0,zl);let c=nx(t.logo,o),u={uViolet:{value:new Wt().fromArray(e.rgb.secondary)},uEmber:{value:new Wt().fromArray(e.rgb.primary)},uAmber:{value:new Wt().fromArray(Dn(e.primarySoft))},uWhite:{value:new Wt().fromArray(Dn(e.highlight))},uRedshift:{value:new Wt().fromArray(Dn(zt(e.secondary,e.backgroundDeep,.78)))},uTime:{value:0},uAssembly:{value:0},uIgnite:{value:0},uCross:{value:0},uExit:{value:0},uScale:{value:.2},uDpr:{value:1},uSize:{value:2.05},uSpin:{value:s?0:1},uBreath:{value:s?0:1},uPointer:{value:new Jt},uPointerActive:{value:0}},p=new Te({uniforms:u,vertexShader:ex+Kg,fragmentShader:Qg,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ye}),h=new sn(c,p);a.add(h);let f={uStarColor:{value:new Wt().fromArray(e.rgb.accent)},uTime:{value:0},uLens:{value:0},uDpr:{value:1},uExit:{value:0}},g=ix(o),x=new Te({uniforms:f,vertexShader:jg,fragmentShader:tx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Ye}),m=new sn(g,x);a.add(m);let d=new ai(.982,1,128),M=new wn({color:e.primarySoft,transparent:!0,opacity:0,side:Oe,depthWrite:!1,blending:Ye}),A=new Re(d,M);A.position.z=-.35,a.add(A);let E=1,R=1,U=1,N=0,X=null,_=!1,y=at(Number(t.particleScale)||1,.4,2);c.setDrawRange(0,Math.round(ji*Math.min(1,y))),g.setDrawRange(0,Math.round(Vo*Math.min(1,y)));function D(L,q,O=U){E=Math.max(1,L||1),R=Math.max(1,q||1),U=at(O||1,1,2.5),r.setPixelRatio(U),r.setSize(E,R,!1),l.aspect=E/R,l.updateProjectionMatrix(),u.uDpr.value=U,f.uDpr.value=U;let C=2*Math.tan(l.fov*Math.PI/360)*zl,V=C*l.aspect;u.uScale.value=Math.min(V*.56/24,C*.58/18)}function H(L=0,q=null){if(_)return;N=Math.max(0,L);let O=N,C=s?1:xe(at((O-Mu)/(Su-Mu),0,1)),V=s?Et(0,.3,O):Kt(at((O-Bl)/(bu-Bl),0,1)),k=s?0:Kt(at((O-zr)/(Ol.duration-zr),0,1)),W=X==null?0:at((O-X)/(s?wu:Eu),0,1),et=Kt(W);u.uTime.value=O,u.uIgnite.value=C,u.uAssembly.value=V,u.uCross.value=k,u.uExit.value=et,f.uTime.value=s?0:O,f.uLens.value=(.35+C*.65)*(1-et*.8),f.uExit.value=et;let ct=u.uScale.value*18*.34,T=Math.sin(at((O-zr)/(Ol.duration-zr),0,1)*Math.PI);A.scale.setScalar(Math.max(.001,ct*(1-k*.55)*(1-et))),A.material.opacity=s?.12*(1-et):at(C*.1+T*.34,0,.5)*(1-et),s||(l.position.x=Math.sin(O*.3)*.07*(1-k),l.position.y=Math.sin(O*.23)*.05*(1-k),l.position.z=zl-k*.5-et*.35,l.updateProjectionMatrix(),m.rotation.z=O*.0035),q&&q.active&&!s&&X==null&&E>0&&R>0?(u.uPointer.value.set(q.x/E*2-1,-(q.y/R*2-1)),u.uPointerActive.value=1):u.uPointerActive.value=0,r.render(a,l)}function F(){return X==null&&(X=N),s?wu:Eu}function I(L){return X!=null?"Last light":L<Su?"A darkness gathers":L<Bl+.35?"The disk ignites":L<bu?"Matter remembers a shape":L<zr?"The whale holds its orbit":"Crossing the horizon"}function w(){if(!_){_=!0;try{a.remove(h),a.remove(m),a.remove(A),c.dispose(),p.dispose(),g.dispose(),x.dispose(),d.dispose(),M.dispose(),r.dispose(),r.forceContextLoss?.()}catch(L){}}}return D(t.width||i.clientWidth||640,t.height||i.clientHeight||360,t.dpr||1),{resize:D,render:H,finish:F,getPhase:I,dispose:w}}var Au={id:"ink-wash",title:"Ink tide",description:"Sumi-e opening: one brush stroke bleeds into a particle whale, breathes on warm paper, then lifts away as smoke.",duration:4.4,hold:!1,holdUntil:4.4,interactive:!0},Hr=Math.PI*2,kr=.9,kl=.9,rx=2.2,Go=2.6,Wo=3.4,sx=.6,ox=.26,Cu=90;function ax(i,t){let e=Math.min(i*.56/24,t*.58/18);return{scale:e,x:i*.5-12*e,y:t*.5-9*e}}function lx(i,t){let e=i&&i.points;if(!e||!e.length){let n=t/48*Hr;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return e[t%e.length]}function Hl(i,t,e){let n=Math.sin(i*Math.PI)*e*.07;return{x:t*(.12+i*.76),y:e*(.74-i*.46)-n}}function cx(i,t){let e=i.ownerDocument||(typeof document<"u"?document:null),n=e&&e.createElement?e.createElement("canvas"):null;return n?(n.width=t,n.height=t,n):{width:t,height:t,isSpriteStandIn:!0}}function Vl(i,t,e,n){let r=cx(i,n),s=r.getContext?r.getContext("2d"):null;if(!s)return r;let o=n/2,a=(c,u,p,h,f)=>{let g=s.createRadialGradient(c,u,0,c,u,p);g.addColorStop(0,h),g.addColorStop(.45,f),g.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=g,s.fillRect(c-p,u-p,p*2,p*2)};a(o,o,o*.62,mt(e,.9),mt(e,.35));let l=5+Math.floor(t()*3);for(let c=0;c<l;c+=1){let u=t()*Hr,p=o*(.3+t()*.42),h=o+Math.cos(u)*p,f=o+Math.sin(u)*p,g=o*(.16+t()*.22);a(h,f,g,mt(e,.8),mt(e,.28));let x=u+(t()-.5)*1.6,m=g*(.8+t()*.9);a(h+Math.cos(x)*m,f+Math.sin(x)*m,g*.55,mt(e,.6),mt(e,.2))}return r}function Ru(i,t={}){let e=i.getContext("2d",{alpha:!1});if(!e)throw new Error("Ink tide requires a Canvas2D context");let n=he(Au.id,t.palette),r=be(t.seed??1788935),s=!!t.reducedMotion,o=at(t.particleScale??1,.25,2),a=Math.min(3500,Math.round(2600*o)),l=Math.max(1,t.width||i.clientWidth||1),c=Math.max(1,t.height||i.clientHeight||1),u=at(t.dpr||1,1,2.5),p=0,h=null,f=!1,g=[],x={warm:ie(zt(n.secondary,n.background,.4),48),pale:ie(zt(n.secondary,n.background,.22),48),blotA:Vl(i,r,n.primary,64),blotB:Vl(i,r,zt(n.primary,n.secondary,.2),48),blotC:Vl(i,r,zt(n.primary,n.background,.06),80)},m=[x.blotA,x.blotB,x.blotC];function d(){let _=ax(l,c);g=Array.from({length:a},(y,D)=>{let H=lx(t.logo,D),F=_.x+H.x*_.scale+(r()-.5)*1.2,I=_.y+H.y*_.scale+(r()-.5)*1.2,w=r(),L=Hl(w,l,c),q=6+r()*14,O=r()*Hr,C=L.x+Math.cos(O)*q*.4,V=L.y+Math.sin(O)*q*.4,k=H.edge?1:0;return{x:C,y:V,tx:F,ty:I,vx:Math.cos(O)*(8+r()*22),vy:Math.sin(O)*(8+r()*22),spawnAt:s?0:w*kr,phase:r()*Hr,edge:k,size:(k?.9:.6)+r()*(k?.9:.8),glow:r()>.6?x.pale:x.warm,dashAngle:Math.atan2(I-_.y-9*_.scale,F-_.x-12*_.scale)+(r()-.5)*.9,dashLen:2.2+r()*3.4,blots:Array.from({length:2+(r()>.5?1:0)},()=>({sprite:m[Math.floor(r()*m.length)],ox:(r()-.5)*18,oy:(r()-.5)*18,base:7+r()*15,delay:r()*.35,life:.7+r()*.8})),lift:.8+r()*.5,swaySeed:r()*Hr}})}function M(_,y,D=u){l=Math.max(1,_||1),c=Math.max(1,y||1),u=at(D||1,1,2.5),i.width=Math.round(l*u),i.height=Math.round(c*u),i.style&&(i.style.width=`${l}px`,i.style.height=`${c}px`),e.setTransform(u,0,0,u,0,0),d()}function A(_){let y=s?0:Et(Go,3,_)*(1-Et(Wo,4.1,_)),D=e.createRadialGradient(l*.5,c*.44,0,l*.5,c*.44,Math.max(l,c)*.74),H=zt(n.background,"#000000",.92);D.addColorStop(0,zt(H,n.secondary,y*.055)),D.addColorStop(.55,zt(H,n.primary,.25)),D.addColorStop(1,zt(H,n.primary,.5)),e.fillStyle=D,e.fillRect(0,0,l,c)}function E(_){if(s||_>kr+.25)return;let y=Kt(at(_/kr,0,1)),D=Hl(y,l,c),H=1-Et(kr,kr+.25,_);e.save(),e.globalCompositeOperation="lighter";for(let F=0;F<7;F+=1){let I=Hl(Math.max(0,y-F*.035),l,c),w=(26-F*2.6)*(.7+.3*H);e.globalAlpha=(.16-F*.018)*H,e.drawImage(x.warm,I.x-w,I.y-w,w*2,w*2)}e.globalAlpha=.5*H,e.drawImage(x.pale,D.x-10,D.y-10,20,20),e.restore()}function R(_,y=null){if(f)return;let D=at(_-p||1/60,1/240,1/20);p=_,h&&(h.progress=at((_-h.startedAt)/h.duration,0,1));let H=Kt(at((_-kl)/(rx-kl),0,1)),F=s?0:Et(Wo,Au.duration,_),I=s?1:1+.08*Math.sin((_-Go)*3.4)*Et(Go,2.9,_)*(1-Et(Wo,3.9,_)),w=h?1-Kt(h.progress):1;A(_),E(_),e.save();for(let L of g){let q=_-L.spawnAt;if(!(q<0))for(let O of L.blots){let C=q-O.delay;if(C<0||C>O.life)continue;let V=xe(C/O.life),k=(1-V)*.5*(1-H*.85)*w;if(k<=.01)continue;let W=O.base*(.35+V*1.5);e.globalAlpha=at(k,0,1),e.drawImage(O.sprite,L.x+O.ox-W,L.y+O.oy-W,W*2,W*2)}}e.restore(),e.save();for(let L of g){let q=_-L.spawnAt;if(q<0)continue;if(y&&y.active&&!s&&!h){let T=L.x-y.x,B=L.y-y.y,z=Math.hypot(T,B)||1;if(z<Cu){let rt=(1-z/Cu)*.5;L.x+=T/z*rt,L.y+=B/z*rt}}if(h){let T=h.progress;L.x+=Math.sin(_*2.1+L.swaySeed)*22*D*(.4+T),L.y-=(34+L.lift*60)*D*(.5+T)}else s?(L.x+=(L.tx-L.x)*.3,L.y+=(L.ty-L.y)*.3):De(L,D,40+H*46,10.5);let O=s||h?0:Math.sin(_*1.1+L.phase)*(1.1+F*5),C=s||h?0:F*10*L.lift,V=L.x+O,k=L.y-C,W=Et(0,.35,q),et=(.16+H*.62)*W*I*w;if(et<=.008)continue;if(L.edge&&H>.35){e.save(),e.translate(V,k),e.rotate(L.dashAngle),e.globalAlpha=at(et*.85,0,1),e.fillStyle=zt(n.background,n.secondary,.18);let T=L.dashLen*(.7+H*.5);e.fillRect(-T/2,-.55,T*.55,1.1),e.fillRect(T*.18,-.45,T*.3,.9),e.restore()}else{e.globalCompositeOperation="lighter";let T=(1.6+L.size*(.9+H*.7))*(L.edge?1.1:.9);e.globalAlpha=at(et*.4,0,1),e.drawImage(L.glow,V-T,k-T,T*2,T*2),e.globalCompositeOperation="source-over"}e.globalAlpha=at(et*(L.edge?.7:.95),0,1),e.fillStyle=L.edge?zt(n.primary,n.secondary,.12):n.primary;let ct=L.size*(L.edge?.8:1.05)*(.6+H*.5);e.fillRect(V-ct/2,k-ct/2,ct,ct)}e.restore()}function U(_){return h||(h={startedAt:p,duration:s?ox:sx,progress:0,x:_&&Number.isFinite(_.x)?_.x:l/2,y:_&&Number.isFinite(_.y)?_.y:c/2}),h.duration}function N(_){return h?"Ink returns to mist":_<kl?"The brush touches water":_<Go?"Ink finds its body":_<Wo?"The painting breathes":"Ink returns to mist"}function X(){f=!0,g=[],h=null}return M(l,c,u),{resize:M,render:R,finish:U,getPhase:N,dispose:X}}var Xo={id:"aurora-loom",title:"Aurora loom",description:"Aurora warp curtains sway while weft shuttles weave knots of light into a whale; a solar gust flares the weave and unravels it into the sky.",duration:4.6,hold:!1,holdUntil:4.6,interactive:!0},Gr=Math.PI*2,pn=.6,Pn=1.5,qo=2.4,Vr=3,Gl=.7,Yo=3.7,hx=.6,ux=.26,Iu=80,Pu=600,Zo=6;function Du(i,t){let e=Math.min(i*.56/24,t*.58/18);return{scale:e,x:i*.5-12*e,y:t*.5-9*e}}function dx(i,t){let e=i&&i.points;if(!e||!e.length){let n=t/48*Gr;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return e[t%e.length]}function Wl(i,t,e){let n=i.ownerDocument||(typeof document<"u"?document:null),r=n&&n.createElement?n.createElement("canvas"):null;return!r||!r.getContext?null:(r.width=Math.max(1,Math.round(t)),r.height=Math.max(1,Math.round(e)),r)}function fx(i,t,e,n,r){let s=Wl(i,t,e);if(!s)return null;let o=s.getContext("2d");if(!o)return null;let a=o.createLinearGradient(0,0,0,e);n===0?(a.addColorStop(0,mt(r.primary,0)),a.addColorStop(.22,mt(r.primary,.55)),a.addColorStop(.55,mt(r.secondary,.34)),a.addColorStop(.82,mt(r.accent,.2)),a.addColorStop(1,mt(r.accent,0))):n===1?(a.addColorStop(0,mt(r.secondary,0)),a.addColorStop(.26,mt(r.secondary,.5)),a.addColorStop(.6,mt(r.primary,.3)),a.addColorStop(.86,mt(r.accent,.22)),a.addColorStop(1,mt(r.accent,0))):(a.addColorStop(0,mt(r.accent,0)),a.addColorStop(.3,mt(r.accent,.42)),a.addColorStop(.62,mt(r.secondary,.3)),a.addColorStop(.88,mt(r.primary,.18)),a.addColorStop(1,mt(r.primary,0))),o.fillStyle=a,o.fillRect(0,0,t,e),o.globalCompositeOperation="destination-out";let l=o.createLinearGradient(0,0,t,0);return l.addColorStop(0,"rgba(0,0,0,1)"),l.addColorStop(.28,"rgba(0,0,0,0)"),l.addColorStop(.72,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,1)"),o.fillStyle=l,o.fillRect(0,0,t,e),s}function px(i,t,e,n){let r=Wl(i,t,e);if(!r)return null;let s=r.getContext("2d");if(!s)return null;let o=s.createLinearGradient(0,0,t,0);o.addColorStop(0,mt(n.secondary,0)),o.addColorStop(.55,mt(n.secondary,.28)),o.addColorStop(.9,mt(n.highlight,.75)),o.addColorStop(1,mt(n.highlight,0)),s.fillStyle=o;let a=e/2;return s.fillRect(0,a-e*.16,t,e*.32),r}function Lu(i,t={}){let e=i.getContext("2d",{alpha:!1});if(!e)throw new Error("Aurora loom requires a Canvas2D context");let n=he(Xo.id,t.palette),r=be(t.seed??41082),s=!!t.reducedMotion,o=at(t.particleScale??1,.4,2),a=Math.min(3500,Math.round(2400*o)),l=Math.max(1,t.width||i.clientWidth||1),c=Math.max(1,t.height||i.clientHeight||1),u=at(t.dpr||1,1,2.5),p=0,h=null,f=!1,g=[],x=[],m=[],d=[],M=null,A=null,E=null,R={green:ie(n.primary,48),teal:ie(n.secondary,48),violet:ie(n.accent,48),ice:ie(n.highlight,48)};function U(){if(A=null,M=Wl(i,l,c),M){let k=M.getContext("2d");if(k){let W=k.createLinearGradient(0,0,0,c);W.addColorStop(0,n.background),W.addColorStop(.6,zt(n.background,"#000000",.2)),W.addColorStop(1,n.backgroundDeep),k.fillStyle=W,k.fillRect(0,0,l,c)}else M=null}M||(A=e.createLinearGradient(0,0,0,c),A.addColorStop(0,n.background),A.addColorStop(.6,zt(n.background,"#000000",.2)),A.addColorStop(1,n.backgroundDeep));let C=Math.max(40,Math.round(l*.16)),V=Math.max(64,Math.round(c*1.06));m=Array.from({length:Zo},(k,W)=>({sprite:fx(i,C,V,W%3,n),u:.08+W/(Zo-1)*.84+(r()-.5)*.04,w:C*(.75+r()*.6),phase:r()*Gr,rate:.35+r()*.3,amp:.012+r()*.014,alpha:.16+r()*.1})),E=px(i,Math.max(60,Math.round(l*.2)),10,n)}function N(){let C=Du(l,c),V=6,k=ct=>C.y+(ct+.5)/V*18*C.scale;g=Array.from({length:a},(ct,T)=>{let B=dx(t.logo,T),z=C.x+B.x*C.scale+(r()-.5)*1.2,rt=C.y+B.y*C.scale+(r()-.5)*1.2,$=.08+Math.floor(r()*Zo)/(Zo-1)*.84,G=l*$+(r()-.5)*l*.05,j=c*(.08+r()*.84),ft=Math.floor(r()*V),S=ft%2===0?1:-1,tt=B.edge?1:0,nt=r();return{x:s?z:G,y:s?rt:j,tx:z,ty:rt,wx:z,wy:rt,vx:0,vy:0,warpX:G,warpY:j,lane:ft,laneY:k(ft)+(r()-.5)*C.scale*1.4,dir:S,shuttleDelay:r()*.45,lockDelay:r()*.35,phase:r()*Gr,edge:tt,size:(tt?.85:.55)+r()*(tt?1:.7),sprite:nt>.78?R.violet:nt>.42?R.teal:R.green,core:tt?n.highlight:nt>.78?zt(n.accent,n.highlight,.35):nt>.42?zt(n.secondary,n.highlight,.45):zt(n.primary,n.highlight,.45),lift:.75+r()*.6,unravelDelay:r()*.4,driftSeed:r()*Gr}});let W=g.slice().sort((ct,T)=>ct.lane-T.lane||ct.tx-T.tx);d=[];let et=Math.max(1,Math.floor(W.length/Pu));for(let ct=0;ct+1<W.length&&d.length<Pu;ct+=et){let T=W[ct],B=W[ct+1];T.lane===B.lane&&d.push([T,B])}x=Array.from({length:Math.round(90*Math.min(o,1.4))},()=>({u:r(),v:r()*.9,size:.4+r()*1.1,phase:r()*Gr,rate:.6+r()*1.6,alpha:.12+r()*.3})),U()}function X(C,V,k=u){l=Math.max(1,C||1),c=Math.max(1,V||1),u=at(k||1,1,2.5),i.width=Math.round(l*u),i.height=Math.round(c*u),i.style&&(i.style.width=`${l}px`,i.style.height=`${c}px`),e.setTransform(u,0,0,u,0,0),N()}function _(C,V){if(s||C<Vr)return 0;let k=(C-Vr)/Gl*(l*1.2)-l*.1,W=Et(k-l*.18,k,V),et=1-Et(Vr+Gl,Vr+Gl+.5,C);return W*(.35+.65*et)}function y(C){M?e.drawImage(M,0,0,l,c):(e.fillStyle=A||n.backgroundDeep,e.fillRect(0,0,l,c));let V=h?Math.max(0,1-h.progress*1.1):1;e.save(),e.fillStyle=n.highlight;for(let k of x){let W=s?.8:.55+.45*Math.sin(C*k.rate+k.phase);e.globalAlpha=at(k.alpha*W*V,0,1),e.fillRect(k.u*l,k.v*c,k.size,k.size)}e.restore()}function D(C){let V=s?1:Et(0,.6,C),k=1-Et(Pn,qo,C)*.55,W=s?1:1-Et(Yo,Xo.duration,C)*.5,et=h?Math.max(0,1-h.progress*1.35):1,ct=V*k*W*et;if(!(ct<=.01)){e.save(),e.globalCompositeOperation="lighter";for(let T of m){if(!T.sprite)continue;let B=s?0:Math.sin(C*T.rate+T.phase)*l*T.amp,z=s?1:1+.08*Math.sin(C*.5+T.phase*2),rt=_(C,T.u*l),$=T.w*z,G=c*1.06;e.globalAlpha=at(T.alpha*ct*(1+rt*.8),0,1),e.save(),e.translate(T.u*l+B,-c*.03),e.scale($/T.sprite.width,G/T.sprite.height),e.drawImage(T.sprite,-T.sprite.width/2,0),e.restore()}e.restore()}}function H(C){if(s||!E)return;let V=Et(pn,pn+.2,C)*(1-Et(Pn+.2,qo,C));if(V<=.01)return;let k=Du(l,c);e.save(),e.globalCompositeOperation="lighter";for(let W=0;W<3;W+=1){let et=((C-pn)*(.55+W*.17)+W*.37)%1,ct=W%2===0?1:-1,T=ct===1?et*l*1.2-l*.1:l*1.1-et*l*1.2,B=k.y+(W*2+1)/6*18*k.scale,z=E.width;e.globalAlpha=at(V*.5,0,1),e.save(),e.translate(T,B),e.scale(ct,1),e.drawImage(E,-z,-5,z,10),e.restore(),e.globalAlpha=at(V*.4,0,1),e.drawImage(R.ice,T-9,B-9,18,18)}e.restore()}function F(C,V){let k=at((V-pn-C.shuttleDelay)/(Pn-pn),0,1),W=Kt(k),et=C.dir===1?-l*.06:l*1.06,ct=C.dir===1?l*1.06:-l*.06;return et+(ct-et)*W}function I(C,V){if(!d.length)return;let k=Et(pn+.15,Pn,C),W=h?1-Et(0,.5,h.progress):1-Et(Yo,Xo.duration,C)*.8,et=k*W;if(!(et<=.015)){e.save(),e.globalCompositeOperation="lighter",e.lineWidth=.55,e.strokeStyle=mt(n.primarySoft,.85),e.globalAlpha=at(et*(.05+V*.11),0,1),e.beginPath();for(let[ct,T]of d){let B=T.x-ct.x,z=T.y-ct.y;B*B+z*z>3600||(e.moveTo(ct.x,ct.y),e.lineTo(T.x,T.y))}e.stroke(),e.restore()}}function w(C,V=null){if(f)return;let k=at(C-p||1/60,1/240,1/20);p=C,h&&(h.progress=at((C-h.startedAt)/h.duration,0,1));let W=Kt(at((C-Pn)/(qo-Pn),0,1)),et=s?0:Et(Yo,Xo.duration,C),ct=h?Math.max(0,1-h.progress*1.3):1;y(C),D(C),H(C),I(C,W),e.save(),e.globalCompositeOperation="lighter";for(let T of g){let B=s?1:Kt(at((C-Pn-T.lockDelay)/(qo-Pn),0,1));if(V&&V.active&&!s&&!h){let ut=T.x-V.x,Rt=T.y-V.y,Mt=Math.hypot(ut,Rt)||1;if(Mt<Iu){let Ot=(1-Mt/Iu)*.55;T.x+=ut/Mt*Ot,T.y+=Rt/Mt*Ot}}if(h||et>0){let ut=h?xe(h.progress):et,Rt=Et(T.unravelDelay,T.unravelDelay+.55,h?h.progress:et),Mt=(60+T.lift*150)*(.35+ut);T.vy+=(-Mt-T.vy)*at(k*3.2,0,1),T.vx+=(Math.sin(C*2.2+T.driftSeed)*26-T.vx)*at(k*2.4,0,1),T.x+=T.vx*k*(.4+Rt),T.y+=T.vy*k*(.4+Rt)}else if(s)T.x+=(T.tx-T.x)*.3,T.y+=(T.ty-T.y)*.3;else if(C<pn)T.tx=T.warpX+Math.sin(C*.7+T.phase)*6,T.ty=T.warpY+Math.cos(C*.5+T.phase)*4,De(T,k,26,8);else if(B<=0)T.tx=F(T,C),T.ty=T.laneY+Math.sin(C*2.4+T.phase)*3,De(T,k,60,12);else{let ut=F(T,C);T.tx=ut+(T.wx-ut)*B,T.ty=T.laneY+(T.wy-T.laneY)*B,De(T,k,46+B*40,10.5)}let z=_(C,T.x),rt=s||h?0:Math.sin(C*1.15+T.phase)*(1.2+et*6),$=T.x+rt,G=T.y,j=s?1:Et(.05,.5,C),ft=s?.85:.62+.38*Math.sin(C*1.7+T.phase),S=s?0:(1-B)*Et(pn,pn+.3,C)*.35,tt=(.14+W*.58+S)*j*ft*ct*(1+z*1.1)*(T.edge?1.25:.8);if(tt<=.006)continue;let nt=(1.7+T.size*(1+W*.7))*(T.edge?1.15:.88)*(1+z*.35);e.globalAlpha=at(tt*.5,0,1),e.drawImage(T.sprite,$-nt,G-nt,nt*2,nt*2),e.globalAlpha=at(tt,0,1),e.fillStyle=T.core;let ht=T.size*(T.edge?.7:.45);e.fillRect($-ht/2,G-ht/2,ht,ht)}e.restore(),V&&V.active&&!h&&!s&&(e.save(),e.globalCompositeOperation="lighter",e.globalAlpha=.12,e.drawImage(R.teal,V.x-26,V.y-26,52,52),e.restore())}function L(C){return h||(h={startedAt:p,duration:s?ux:hx,progress:0,x:C&&Number.isFinite(C.x)?C.x:l/2,y:C&&Number.isFinite(C.y)?C.y:c/2}),h.duration}function q(C){return h||C>=Yo?"Threads return to sky":C<pn?"Warp threads rise":C<Pn?"The shuttle crosses":C<Vr?"Knots become a whale":"Solar wind arrives"}function O(){f=!0,g=[],x=[],m=[],d=[],M=null,A=null,E=null,h=null}return X(l,c,u),{resize:X,render:w,finish:L,getPhase:q,dispose:O}}var $o={id:"ember-forge",title:"Ember forge",description:"Sparks rise from a furnace line; an unseen hammer strike forges them bottom-up into a white-hot whale that cools to ember and returns as ash.",duration:4.2,hold:!1,holdUntil:4.2,interactive:!0},tr=Math.PI*2,er=1.1,Qo=.62,Jo=er+Qo,Xl=1.6,Ko=2.8,_i=3.4,mx=.6,Wr={whiteHot:"#FFF7E6",gold:"#FFC24D",orange:"#FF7A1A",ember:"#C22E0A",ash:"#6B5F55"};function gx(i,t){let e=Math.min(i*.56/24,t*.58/18);return{scale:e,x:i*.5-12*e,y:t*.5-9*e}}function xx(i,t){let e=i&&i.points;if(!e||!e.length){let n=t/48*tr;return{x:12+Math.cos(n)*9,y:9+Math.sin(n)*5,edge:0}}return e[t%e.length]}function ql(i,t,e,n){let r=i.ownerDocument||(typeof document<"u"?document:null),s=r&&r.createElement?r.createElement("canvas"):null;if(!s||!s.getContext)return null;s.width=Math.max(1,Math.round(t)),s.height=Math.max(1,Math.round(e));let o=s.getContext("2d");return o?(n(o,s.width,s.height),s):null}function Uu(i,t={}){let e=he($o.id,t.palette),n=t.palette!=null,r=n?e.accent:Wr.whiteHot,s=n?e.primary:Wr.gold,o=n?e.secondary:Wr.orange,a=n?zt(e.secondary,e.backgroundDeep,.25):Wr.ember,l=n?zt(e.secondary,e.background,.78):Wr.ash,c=n?e.backgroundDeep:"#040201",u=n?e.background:"#070302",p=n?zt(e.background,e.secondary,.035):"#0A0503",h=i.getContext("2d",{alpha:!1});if(!h)throw new Error("Ember forge requires a Canvas2D context");let f=be(t.seed??932839),g=!!t.reducedMotion,x=at(t.particleScale??1,.4,2),m=Math.min(3500,Math.round(2800*x)),d=Math.max(1,t.width||i.clientWidth||1),M=Math.max(1,t.height||i.clientHeight||1),A=at(t.dpr||1,1,2.5),E=0,R=null,U=!1,N=[],X=[],_=null,y=null,D=null,H=null,F=null,I=0,w={white:ie(r,48),gold:ie(s,48),orange:ie(o,48),ember:ie(a,48),ash:ie(l,48)},L=[r,s,o,a,l];function q(){H=null,_=ql(i,d,M,(G,j,ft)=>{let S=G.createLinearGradient(0,0,0,ft);S.addColorStop(0,c),S.addColorStop(.62,u),S.addColorStop(1,p),G.fillStyle=S,G.fillRect(0,0,j,ft)}),_||(H=h.createLinearGradient(0,0,0,M),H.addColorStop(0,c),H.addColorStop(.62,u),H.addColorStop(1,p));let $=Math.max(24,Math.round(M*.16));F=null,y=ql(i,d,$,(G,j,ft)=>{G.globalCompositeOperation="lighter";let S=G.createLinearGradient(0,0,0,ft);S.addColorStop(0,mt(a,0)),S.addColorStop(.72,mt(a,.34)),S.addColorStop(.94,mt(o,.72)),S.addColorStop(1,mt(s,.9)),G.fillStyle=S,G.fillRect(0,0,j,ft);let tt=G.createLinearGradient(0,0,j,0);tt.addColorStop(0,mt(o,0)),tt.addColorStop(.28,mt(s,.5)),tt.addColorStop(.5,mt(r,.85)),tt.addColorStop(.72,mt(s,.5)),tt.addColorStop(1,mt(o,0)),G.fillStyle=tt;let nt=Math.max(2,ft*.06);G.fillRect(0,ft-nt,j,nt)}),y||(F=h.createLinearGradient(0,M-$,0,M),F.addColorStop(0,mt(a,0)),F.addColorStop(.72,mt(a,.34)),F.addColorStop(.94,mt(o,.72)),F.addColorStop(1,mt(s,.9))),D=ql(i,26,160,(G,j,ft)=>{G.globalCompositeOperation="lighter";let S=G.createLinearGradient(0,0,0,ft);S.addColorStop(0,mt(s,0)),S.addColorStop(.45,mt(s,.5)),S.addColorStop(.8,mt(o,.28)),S.addColorStop(1,mt(o,0)),G.strokeStyle=S,G.lineWidth=2.2,G.beginPath();for(let tt=0;tt<=ft;tt+=4){let nt=j*.5+Math.sin(tt*.11)*j*.24;tt===0?G.moveTo(nt,tt):G.lineTo(nt,tt)}G.stroke()})}function O(){let $=gx(d,M);I=$.y;let G=M*.985,j=M*1.12/Qo;N=Array.from({length:m},(ft,S)=>{let tt=xx(t.logo,S),nt=$.x+tt.x*$.scale+(f()-.5)*1.3,ht=$.y+tt.y*$.scale+(f()-.5)*1.3,ut=d*(.06+f()*.88),Rt=M*(.16+f()*.3),Mt=f()*.85,Ot=G+f()*M*.02,se=Ot-Rt*Math.max(0,er-Mt),jt=er+at((M-se)/j,0,Qo);return{x:g?nt:ut,y:g?ht:Ot,tx:nt,ty:ht,wx:nt,wy:ht,vx:0,vy:0,spawnX:ut,startY:Ot,bornAt:Mt,riseSpeed:Rt,triggerAt:jt,phase:f()*tr,flickerRate:5+f()*7,swayRate:.8+f()*1.6,edge:tt.edge?1:0,size:(tt.edge?.85:.55)+f()*(tt.edge?1.05:.7),heatBias:(f()-.5)*.22,ashDriftX:14+f()*30,ashDriftY:26+f()*46,crumbleDelay:f()*.34}}),X=Array.from({length:Math.round(30*Math.min(x,1.3))},()=>({u:f(),v:f(),size:.5+f()*1.4,speed:.015+f()*.04,alpha:.06+f()*.16,drift:f()*tr})),q()}function C($,G,j=A){d=Math.max(1,$||1),M=Math.max(1,G||1),A=at(j||1,1,2.5),i.width=Math.round(d*A),i.height=Math.round(M*A),i.style&&(i.style.width=`${d}px`,i.style.height=`${M}px`),h.setTransform(A,0,0,A,0,0),O()}function V($,G){return $<Xl?G>.08?1:0:$<Ko?($-Xl)/(Ko-Xl)+G<.45?1:2:at(($-Ko)/.6+G,0,1)<.4?2:3}function k($){_?h.drawImage(_,0,0,d,M):(h.fillStyle=H||u,h.fillRect(0,0,d,M));let G=1-Et(_i,$o.duration,$)*.45,j=R?Math.max(0,1-R.progress*1.2):1,ft=g?.8:.72+.16*Math.sin($*3.1)+.08*Math.sin($*7.7+1.3),S=Math.max(24,Math.round(M*.16));h.save(),h.globalCompositeOperation="lighter",h.globalAlpha=at(ft*G*j,0,1),y?h.drawImage(y,0,M-S,d,S):F&&(h.fillStyle=F,h.fillRect(0,M-S,d,S)),h.restore()}function W($){if(g)return;let G=R?Math.max(0,1-R.progress*1.4):1;h.save(),h.globalCompositeOperation="lighter";for(let j of X){let ft=(j.v+$*j.speed)%1.15,S=M*(1.05-ft),tt=j.u*d+Math.sin($*.6+j.drift)*10;h.globalAlpha=j.alpha*Et(.05,.7,$)*G;let nt=j.size*3;h.drawImage(j.size>1.2?w.gold:w.ember,tt-nt,S-nt,nt*2,nt*2)}h.restore()}function et($){if(g)return;let G=($-er)/Qo;if(G<=0||G>=1.35)return;let j=xe(at(G,0,1)),ft=M-j*M*1.12,S=1-Et(.55,1.3,G),tt=d*.5,nt=d*(.34+j*.5),ht=Math.max(8,M*.05*(1-j*.5));h.save(),h.globalCompositeOperation="lighter",h.lineWidth=2.4,h.strokeStyle=s,h.globalAlpha=.5*S,h.beginPath(),h.ellipse(tt,ft,nt,ht,0,0,tr),h.stroke(),h.lineWidth=1.1,h.strokeStyle=r,h.globalAlpha=.34*S,h.beginPath(),h.ellipse(tt,ft+ht*.7,nt*.82,ht*.8,0,0,tr),h.stroke(),h.restore()}function ct($){if(g||!D)return;let G=Et(Jo-.25,Jo+.2,$),j=1-Et(_i-.1,_i+.3,$),ft=G*j*(R?Math.max(0,1-R.progress*1.6):1);if(ft<=.01)return;let S=Math.max(40,(M-I)*.5);h.save(),h.globalCompositeOperation="lighter";for(let tt=0;tt<3;tt+=1){let nt=d*(.38+tt*.12),ht=Math.sin($*(2.2+tt*.7)+tt*2.1)*7;h.globalAlpha=.05*ft,h.drawImage(D,nt+ht-13,I-S,26,S)}h.restore()}function T($,G=null){if(U)return;let j=at($-E||1/60,1/240,1/20);E=$,R&&(R.progress=at(($-R.startedAt)/R.duration,0,1));let ft=R?Math.max(0,1-R.progress*1.25):1,S=Et(er,Jo,$);k($),W($),et($),h.save(),h.globalCompositeOperation="lighter";for(let tt of N){let nt=g||$>=tt.triggerAt,ht=g?1:Et(tt.triggerAt,tt.triggerAt+.42,$),ut=!g&&$>_i+tt.crumbleDelay;if(nt)tt.tx=tt.wx,tt.ty=tt.wy;else{let pt=Math.max(0,$-tt.bornAt);tt.tx=tt.spawnX+Math.sin($*tt.swayRate+tt.phase)*9,tt.ty=tt.startY-tt.riseSpeed*pt}if(G&&G.active&&!g&&!R){let pt=tt.x-G.x,ot=tt.y-G.y,Pt=Math.hypot(pt,ot)||1,vt=90;if(Pt<vt){let Dt=(1-Pt/vt)*(nt?.22:.85);tt.x+=pt/Pt*Dt,tt.y+=ot/Pt*Dt}}if(R||ut){let pt=R?xe(R.progress):Et(_i+tt.crumbleDelay,$o.duration,$);tt.vx+=(tt.ashDriftX*.4-tt.vx*2.2)*j,tt.vy+=(tt.ashDriftY*(.6+pt)-tt.vy*1.6)*j,tt.x+=tt.vx*j+tt.ashDriftX*pt*j*2,tt.y+=tt.vy*j}else g?(tt.x+=(tt.tx-tt.x)*.35,tt.y+=(tt.ty-tt.y)*.35):nt?De(tt,j,60+ht*60,12):De(tt,j,26,7);let Rt;R||ut?Rt=4:nt?Rt=V($,tt.heatBias):Rt=tt.phase>tr*.6?1:2;let Mt=Rt===0?w.white:Rt===1?w.gold:Rt===2?w.orange:Rt===3?w.ember:w.ash,Ot=g?1:.72+.28*Math.sin($*tt.flickerRate+tt.phase),se=g?1:Et(tt.bornAt,tt.bornAt+.18,$),jt=Rt===0?1.3:Rt===1?1.12:1,P=ut&&!R?1-Et(_i+tt.crumbleDelay,$o.duration+.1,$)*.7:1,v=(.16+ht*.55+(nt?0:.18))*Ot*se*ft*P*jt*(tt.edge?1.2:.75);if(v<=.004)continue;let K=(1.7+tt.size*(1+ht*.7))*(tt.edge?1.15:.88)*(Rt===0?1.25:1);h.globalAlpha=at(v*.55,0,1),h.drawImage(Mt,tt.x-K,tt.y-K,K*2,K*2),h.globalAlpha=at(v,0,1),h.fillStyle=L[Rt];let lt=tt.size*(tt.edge?.7:.45);h.fillRect(tt.x-lt/2,tt.y-lt/2,lt,lt)}h.restore(),ct($),G&&G.active&&!R&&!g&&(h.save(),h.globalCompositeOperation="lighter",h.globalAlpha=.12*(1-S*.4),h.drawImage(w.gold,G.x-24,G.y-24,48,48),h.restore())}function B($){return R||(R={startedAt:E,duration:g?.26:mx,progress:0,x:$&&Number.isFinite($.x)?$.x:d/2,y:$&&Number.isFinite($.y)?$.y:M/2}),R.duration}function z($){return R||$>=_i?"Ash returns to the fire":$<er?"Sparks climb the dark":$<Jo?"The strike lands":$<Ko?"A whale is forged":"Cooling to ember"}function rt(){U=!0,N=[],X=[],_=null,y=null,D=null,H=null,F=null,R=null}return C(d,M,A),{resize:C,render:T,finish:B,getPhase:z,dispose:rt}}var Nu={nebula:eu,sonar:ru,synapse:lu,lite:Rl,"nebula-plus":du,"sonar-plus":fu,"synapse-plus":gu,"lite-plus":vu,"event-horizon":Tu,"ink-wash":Ru,"aurora-loom":Lu,"ember-forge":Uu},jo="__DSI_EARLY__",Fu=12e3,_x=320,yx=`
.dsi-early{position:fixed;inset:0;z-index:2147483000;background:#02040A;pointer-events:auto;isolation:isolate}
.dsi-early-stage{position:absolute;inset:0;overflow:hidden}
.dsi-early-stage canvas{display:block;width:100%;height:100%}
.dsi-early-copy{position:absolute;left:22px;bottom:24px;display:flex;flex-direction:column;gap:3px;pointer-events:none}
.dsi-early-phase{color:#E6F4FF;font:600 11.5px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.08em;text-transform:uppercase}
.dsi-early-title{color:rgba(158,201,232,.62);font:10px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.04em}
.dsi-early-skip{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);border:1px solid rgba(125,211,252,.26);border-radius:999px;padding:6px 12px;color:rgba(196,230,255,.78);background:rgba(6,14,28,.55);backdrop-filter:blur(8px);font:11px/1.2 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer}
.dsi-early-skip:hover{color:#fff;border-color:rgba(125,211,252,.6)}
.dsi-early[data-leaving="true"]{opacity:0;transition:opacity .32s ease;pointer-events:none}
`;function nr(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!=null&&(n.textContent=e),n}function vx(){let i=document.getElementById("root");if(!i||!i.firstElementChild)return!1;try{if(window.__DSI_HIDE_BOOT__){for(let t of i.children)if(!t.hasAttribute("data-dsh-boot"))return!0;return!1}return!document.querySelector('#root [class*="_boot_"]')}catch{return!0}}function Mx(){if(typeof document>"u"||!document.body||!document.head||window[jo]||document.querySelector(".dsi-early"))return;let i=null;try{i=sc()}catch{i=null}if(i&&i.showOnColdStart===!1)return;let t=jl(i&&i.mode),e=oc(i&&i.reducedMotion),n=uc(),r=document.createElement("style");r.setAttribute("data-dsh-deepsea-intro","early"),r.textContent=yx,document.head.appendChild(r);let s=document.createElement("style");s.setAttribute("data-dsh-deepsea-intro","hide-boot"),s.textContent="#root [data-dsh-boot]{visibility:hidden!important}",document.head.appendChild(s),window.__DSI_HIDE_BOOT__=!0;let o=nr("div","dsi-early");o.setAttribute("data-dsh-deepsea-intro","early"),o.setAttribute("role","presentation"),o.setAttribute("aria-label",t.title);let a=nr("div","dsi-early-stage"),l=document.createElement("canvas");l.setAttribute("aria-hidden","true"),a.appendChild(l);let c=nr("div","dsi-early-copy"),u=nr("span","dsi-early-phase",n("boot.phase")),p=nr("span","dsi-early-title",t.title);c.append(u,p);let h=nr("button","dsi-early-skip",n("overlay.skip"));h.type="button",o.append(a,c,h);let f=null,g=null,x=0,m=!1,d=!1,M=0,A=()=>{if(g){try{g.disconnect()}catch{}g=null}if(x&&window.clearInterval(x),x=0,M&&window.clearTimeout(M),M=0,f){try{f.destroy()}catch{}f=null}o.remove(),r.remove(),s&&s.remove(),delete window.__DSI_HIDE_BOOT__,window[jo]===X&&delete window[jo]},E=w=>{m||(m=!0,w?(o.setAttribute("data-leaving","true"),M=window.setTimeout(A,_x)):A())},R=()=>{m||(f?f.skip():E(!1))},U=w=>{w.preventDefault(),R()},N=w=>{(w.key==="Escape"||w.key==="Esc")&&(w.preventDefault(),R())};o.addEventListener("click",U),window.addEventListener("keydown",N,!0);let X={stop(){o.removeEventListener("click",U),window.removeEventListener("keydown",N,!0),E(!1)}};window[jo]=X;let _=()=>{m||d||(d=!0,f&&f.finishLoading())},y=()=>{vx()&&_()};try{g=new MutationObserver(y),g.observe(document.documentElement,{childList:!0,subtree:!0})}catch{g=null}x=window.setInterval(y,120);let D=0;y();let H={...vi,path:rr,source:"fallback",points:sr(12e3,7)},F={reducedMotion:e,particleScale:i?i.particleScale:1,width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio||1,palette:he(t.id,i&&i.palettes&&i.palettes[t.id])},I;try{I=Nu[t.id](l,{...F,logo:H})}catch(w){typeof console<"u"&&console.warn("[deepsea-intro] early renderer fallback",w),I=Rl(l,{...F,logo:H})}e||I.render(0,null),document.body.appendChild(o),f=ac({canvas:l,renderer:I,meta:t,reducedMotion:e,gate:!0,holdAt:ec(t),minVisible:.9,maxWait:Fu/1e3,onPhase:w=>{w&&!m&&(u.textContent=w)},onEnd:()=>{window.clearTimeout(D),E(!0)}}),f.start(),D=window.setTimeout(()=>E(!0),Fu+1200),d&&f.finishLoading(),cc({count:12e3,seed:7}).then(w=>{if(!(m||!f))try{let L=Nu[t.id](l,{...F,logo:w});f.swapRenderer(L)}catch{}}).catch(()=>{})}try{Mx()}catch(i){typeof console<"u"&&console.warn("[deepsea-intro] early boot failed safely",i)}})();
