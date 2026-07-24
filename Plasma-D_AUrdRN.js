import{n as e}from"./rolldown-runtime-Bh1tDfsg.js";import{N as t}from"./vendor-icons-Dx-oL5f6.js";import{t as n}from"./vendor-react-BhHFo-6h.js";import{i as r,n as i,r as a,t as o}from"./vendor-webgl-DhN_NCV1.js";var s=e(t(),1),c=n(),l=e=>{let t=/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);return t?[parseInt(t[1],16)/255,parseInt(t[2],16)/255,parseInt(t[3],16)/255]:[1,.5,.2]},u=`#version 300 es
precision highp float;
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,d=60,f=e=>`#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform vec3 uCustomColor;
uniform float uUseCustomColor;
uniform float uSpeed;
uniform float uDirection;
uniform float uScale;   
uniform float uOpacity;
uniform vec2 uMouse;
uniform float uMouseInteractive;
uniform float uQuality;
uniform float uStepScale;
out vec4 fragColor;

void mainImage(out vec4 o, vec2 C) {
  vec2 center = iResolution.xy * 0.5;
  C = (C - center) / uScale + center;
  
  vec2 mouseOffset = (uMouse - center) * 0.0002;
  C += mouseOffset * length(C - center) * step(0.5, uMouseInteractive);
  
  float i, d, z, T = iTime * uSpeed * uDirection;
  vec3 O, p, S;

  for (vec2 r = iResolution.xy, Q; ++i < 60.0; O += o.w/d*o.xyz) {
    p = z*normalize(vec3(C-.5*r,r.y)); 
    p.z -= 4.; 
    S = p;
    d = p.y-T;
    
    p.x += .4*(1.+p.y)*sin(d + p.x*0.1)*cos(.34*d + p.x*0.05); 
    Q = p.xz *= mat2(cos(p.y+vec4(0,11,33,0)-T)); 
    z += d = (abs(sqrt(length(Q*Q)) - .25*(5.+S.y))/3.+8e-4) * uStepScale;
    o = 1.+sin(S.y+p.z*.5+S.z-length(S-p)+vec4(2,1,0,8));
    if (i >= uQuality) break;
  }
  
  o.xyz = tanh(O/1e4);
}

bool finite1(float x){ return !(isnan(x) || isinf(x)); }
vec3 sanitize(vec3 c){
  return vec3(
    finite1(c.r) ? c.r : 0.0,
    finite1(c.g) ? c.g : 0.0,
    finite1(c.b) ? c.b : 0.0
  );
}

void main() {
  vec4 o = vec4(0.0);
  mainImage(o, gl_FragCoord.xy);
  vec3 rgb = sanitize(o.rgb);
  
  float intensity = (rgb.r + rgb.g + rgb.b) / 3.0;
  vec3 customColor = intensity * uCustomColor;
  vec3 finalColor = mix(rgb, customColor, step(0.5, uUseCustomColor));
  
  float alpha = length(rgb) * uOpacity;
  fragColor = vec4(finalColor, alpha);
}`,p=({color:e=`#ffffff`,speed:t=1,direction:n=`forward`,scale:p=1,opacity:m=1,mouseInteractive:h=!0,renderScale:g=.35,maxDpr:_=1,targetFps:v=30,iterations:y=35})=>{let b=(0,s.useRef)(null),x=(0,s.useRef)({x:0,y:0}),S=(0,s.useRef)(null);return(0,s.useEffect)(()=>{if(!b.current)return;let s=b.current,c=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,C=+!!e,w=e?l(e):[1,1,1],T=n===`reverse`?-1:1,E;try{E=new a({webgl:2,alpha:!0,antialias:!1,dpr:Math.min(window.devicePixelRatio||1,_)})}catch{return}let D=E.gl;if(!D)return;let O=D.canvas;O.style.display=`block`,O.style.width=`100%`,O.style.height=`100%`,s.appendChild(O);let k=new o(D),A=new r(D,{vertex:u,fragment:f(y),uniforms:{iTime:{value:0},iResolution:{value:new Float32Array([1,1])},uCustomColor:{value:new Float32Array(w)},uUseCustomColor:{value:C},uSpeed:{value:t*.4},uDirection:{value:T},uScale:{value:p},uOpacity:{value:m},uMouse:{value:new Float32Array([0,0])},uMouseInteractive:{value:+!!h},uQuality:{value:y},uStepScale:{value:d/y}}}),j=new i(D,{geometry:k,program:A}),M=e=>{if(!h)return;let t=s.getBoundingClientRect();S.current={x:e.clientX-t.left,y:e.clientY-t.top}};h&&s.addEventListener(`mousemove`,M,{passive:!0});let N=!1,P=()=>{let e=s.getBoundingClientRect(),t=Math.max(1,Math.floor(e.width*g)),n=Math.max(1,Math.floor(e.height*g));E.setSize(t,n),O.style.width=`100%`,O.style.height=`100%`;let r=A.uniforms.iResolution.value;r[0]=D.drawingBufferWidth,r[1]=D.drawingBufferHeight},F=new ResizeObserver(()=>{N||(N=!0,requestAnimationFrame(()=>{N=!1,P()}))});F.observe(s),P();let I=0,L=!1,R=!0,z=document.visibilityState!==`hidden`,B=performance.now(),V=1e3/v,H=0,U=()=>{A.uniforms.iTime.value=0,E.render({scene:j})},W=e=>{if(L||!R||!z)return;if(e-H<V){I=requestAnimationFrame(W);return}if(H=e,S.current){x.current=S.current,S.current=null;let e=A.uniforms.uMouse.value;e[0]=x.current.x,e[1]=x.current.y}let t=(e-B)*.001;if(n===`pingpong`){let e=t%10,n=Math.floor(t/10)%2==0,r=e/10,i=r*r*(3-2*r),a=n?i*10:(1-i)*10;A.uniforms.uDirection.value=1,A.uniforms.iTime.value=a}else A.uniforms.iTime.value=t;E.render({scene:j}),I=requestAnimationFrame(W)},G=e=>{e.preventDefault(),L=!0,cancelAnimationFrame(I)},K=()=>{L=!1,R&&z&&!c&&(cancelAnimationFrame(I),I=requestAnimationFrame(W))};O.addEventListener(`webglcontextlost`,G),O.addEventListener(`webglcontextrestored`,K);let q=new IntersectionObserver(([e])=>{let t=R;R=e.isIntersecting,R&&!t&&!L&&z&&!c&&(cancelAnimationFrame(I),I=requestAnimationFrame(W))},{threshold:0});q.observe(s);let J=()=>{z=document.visibilityState!==`hidden`,z&&R&&!L&&!c?(cancelAnimationFrame(I),H=0,I=requestAnimationFrame(W)):cancelAnimationFrame(I)};return document.addEventListener(`visibilitychange`,J),c?U():I=requestAnimationFrame(W),()=>{cancelAnimationFrame(I),F.disconnect(),q.disconnect(),document.removeEventListener(`visibilitychange`,J),O.removeEventListener(`webglcontextlost`,G),O.removeEventListener(`webglcontextrestored`,K),h&&s&&s.removeEventListener(`mousemove`,M);try{s?.removeChild(O)}catch{}}},[e,t,n,p,m,h,g,_,v,y]),(0,c.jsx)(`div`,{ref:b,className:`plasma-container`})};export{p as Plasma,p as default};