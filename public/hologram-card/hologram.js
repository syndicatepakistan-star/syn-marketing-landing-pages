/* Draws the hologram: a person (video, or a built-in placeholder figure) as glowing dots,
   with projector disc, light beam, dust and voice bars. Canvas is transparent so AR can sit on the camera. */
(() => {
const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

/* ---------- placeholder figure: a small ray-marched person ---------- */
const FIG = `precision highp float;
uniform vec2 uRes; uniform vec3 uEL,uHL,uER,uHR; uniform float uLean,uYaw,uSway,uMouth,uNod;
float cap(vec3 p, vec3 a, vec3 b, float r1, float r2){ vec3 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-mix(r1,r2,h); }
float ell(vec3 p, vec3 r){ float k0=length(p/r), k1=length(p/(r*r)); return k0*(k0-1.)/k1; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float M; vec3 G;
void add(inout float d, float n, float m){ if(n<d){ d=n; M=m; } }
float map(vec3 p){
  float up = smoothstep(.42,.62,p.y);
  p.x -= uSway*smoothstep(.05,.6,p.y);
  p.yz -= vec2(.52,0.); p.yz = rot(-uLean*up)*p.yz; p.yz += vec2(.52,0.); G=p;
  float d=10.; M=0.;
  vec3 q=vec3(abs(p.x),p.yz);
  // legs, shoes
  float leg=smin(cap(q,vec3(.047,.5,0.),vec3(.06,.28,.008),.054,.04),cap(q,vec3(.06,.28,.008),vec3(.066,.065,-.01),.04,.034),.02);
  add(d,leg,1.);
  add(d,max(cap(q,vec3(.068,.022,-.015),vec3(.086,.018,.07),.027,.023),-p.y),2.);
  // jacket
  vec3 t=vec3(q.x,p.y,p.z*1.28);
  float body=smin(cap(t,vec3(0.,.765,0.),vec3(.088,.775,0.),.066,.05),cap(t,vec3(0.,.74,0.),vec3(0.,.58,0.),.092,.083),.07);
  body=smin(body,cap(t,vec3(0.,.5,0.),vec3(.036,.49,0.),.07,.066),.07)*.8;
  float arms=min(smin(cap(p,vec3(-.128,.78,0.),uEL,.042,.036),cap(p,uEL,uHL,.036,.027),.015),
                 smin(cap(p,vec3( .128,.78,0.),uER,.042,.036),cap(p,uER,uHR,.036,.027),.015));
  add(d,smin(body,arms,.018),3.);
  // hands
  vec3 dl=normalize(uHL-uEL), dr=normalize(uHR-uER);
  float hand=min(cap(p,uHL+dl*.018,uHL+dl*.05,.021,.015),cap(p,uHR+dr*.018,uHR+dr*.05,.021,.015));
  add(d,hand,5.);
  // neck, collar, head
  add(d,cap(p,vec3(0.,.8,-.005),vec3(0.,.87,0.),.034,.03),5.);
  add(d,cap(q,vec3(.012,.826,.034),vec3(.036,.846,.004),.012,.012),4.);
  vec3 h=p-vec3(0.,.865,0.); h.xz=rot(uYaw)*h.xz; h.yz=rot(uNod)*h.yz;
  vec3 hq=vec3(abs(h.x),h.yz);
  float head=smin(ell(h-vec3(0.,.072,-.002),vec3(.048,.06,.056)),ell(h-vec3(0.,.034,.012),vec3(.034,.037,.04)),.03);
  head=smin(head,cap(h,vec3(0.,.064,.05),vec3(0.,.048,.06),.006,.009),.012);
  add(d,head,5.);
  add(d,ell(hq-vec3(.05,.06,-.004),vec3(.008,.016,.011)),5.);
  float hair=max(ell(h-vec3(0.,.082,-.007),vec3(.053,.058,.06)),-(h.y-.085+h.z*.55-.012));
  add(d,hair,6.);
  // shades
  add(d,max(ell(hq-vec3(.021,.069,.047),vec3(.02,.0125,.012)),-hq.x+.002),7.);
  add(d,cap(hq,vec3(0.,.073,.055),vec3(.046,.073,.03),.0028,.0028),7.);
  add(d,cap(hq,vec3(.046,.073,.03),vec3(.051,.071,-.006),.0028,.0028),7.);
  // mouth
  add(d,ell(h-vec3(0.,.024-uMouth*.004,.0495),vec3(.0135,.0022+uMouth*.008,.006)),8.);
  return d;
}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes; vec3 ro=vec3((uv.x-.5)*.5625*1.12,uv.y*1.12-.03,.4);
  float t=0.,d; bool hit=false;
  for(int i=0;i<44;i++){ d=map(ro-vec3(0,0,t)); if(d<.0012){hit=true;break;} t+=d*.85; if(t>.75)break; }
  if(!hit){ gl_FragColor=vec4(0.); return; }
  vec3 p=ro-vec3(0,0,t); float m=M; vec3 g3=G; vec2 e=vec2(.0025,0.);
  vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
  float a=.5; p=g3;
  if(m<1.5)a=.13; else if(m<2.5)a=.5; else if(m<3.5){
    a=.2; float x=abs(p.x); float v=(p.y-.6)*.24;
    if(p.z>.02&&p.y>.6&&p.y<.85){ if(x<v){ a=.95; if(x<.009+max(0.,.8-p.y)*.03)a=.3; } else if(x<v+.022)a=.34; }
    if(p.z>.02&&x<.0025&&p.y<.6)a=.05;
  } else if(m<4.5)a=.98; else if(m<5.5)a=.78; else if(m<6.5)a=.16; else if(m<7.5)a=.02; else a=.12;
  float l=max(dot(n,normalize(vec3(-.45,.55,.75))),0.), rim=pow(1.-clamp(n.z,0.,1.),2.5);
  float g=a*(.3+.85*l)+rim*.3*(.4+a)+(m>6.5&&m<7.5?pow(l,18.)*.7:0.);
  gl_FragColor=vec4(vec3(clamp(g,0.,1.)),1.);
}`;

/* ---------- the hologram look ---------- */
const HOLO = `precision highp float;
uniform vec2 uFoot,uFrame; uniform float uH,uTime,uReveal,uGlitch,uSpeak,uMode,uAspect,uDust,uCalm; uniform vec3 uCol,uKey; uniform sampler2D uTex;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec4 person(vec2 q){
  float v=mix(uFrame.y,uFrame.x,q.y), u=.5+q.x*(uFrame.y-uFrame.x)/uAspect;   // uFrame: head, feet from the top
  if(u<.005||u>.995||v<.003||v>.997) return vec4(0.);
  if(uMode<.5) return texture2D(uTex,vec2(u,1.-v));
  if(uMode<1.5){ vec3 c=texture2D(uTex,vec2(u,1.-v)).rgb; vec3 d=c-uKey; float l=dot(d,vec3(.3333)); float ch=length(d-l);
    float k=max(abs(l)*(l<0.?1.:1.6),ch*3.); return vec4(c,smoothstep(.09,.2,k)); }
  return vec4(texture2D(uTex,vec2(u,1.-v*.5)).rgb,smoothstep(.3,.7,texture2D(uTex,vec2(u,.5-v*.5)).r));
}
void main(){
  vec2 p=(gl_FragCoord.xy-uFoot)/uH; vec3 c=vec3(0.); float a=0.;
  float fl=1.-uCalm*(.05*sin(uTime*31.)*sin(uTime*7.3)+.10*step(.985,hash(vec2(floor(uTime*18.),3.))));
  float on=smoothstep(0.,.12,uReveal);
  // projector disc
  float r=length(p/vec2(.40,.088));
  if(r<1.25){
    float inside=1.-smoothstep(.97,1.,r);
    a=inside*.62*on;
    float w=.9*fwidthish(r);
    float ring=1.-smoothstep(.10,.24,abs(fract(r*9.-uTime*.12)-.5));
    c+=uCol*inside*(ring*(.16+.5*exp(-r*2.2))+.9*exp(-r*r*26.)+.10)*on;
    c+=uCol*(1.-smoothstep(0.,.02+w,abs(r-.985)))*.75*on;
    c+=uCol*exp(-max(r-1.,0.)*16.)*.10*step(1.,r)*on;
  }
  // beam
  if(p.y>-.01&&p.y<1.2){
    float hw=mix(.10,.40,p.y/1.1);
    float b=1.-smoothstep(hw-.035,hw+.02,abs(p.x));
    float s=.80+.20*sin(p.x*70./(.3+p.y)+uTime*.4);
    c+=uCol*b*s*(.24*exp(-p.y*1.1))*smoothstep(1.2,.8,p.y)*on*fl;
  }
  // voice bars either side of the head
  if(uSpeak>.01){
    float x=abs(p.x); vec2 g=vec2(x,p.y-.8)/.0135; vec2 id=floor(g); vec2 f=fract(g)-.5;
    float t=(x-.17)/.24;
    if(t>0.&&t<1.){ float amp=uSpeak*sin(t*3.1416)*(.25+.75*abs(sin(id.x*1.7+uTime*7.)*sin(id.x*.61-uTime*4.3)))*.085;
      c+=uCol*.42*step(abs(id.y+.5)*.0135,amp)*(1.-smoothstep(.3,.42,length(f))); }
  }
  // person
  if(abs(p.x)<.46&&p.y>-.05&&p.y<1.1){
    float cs=1./172.; vec2 q=p;
    float band=hash(vec2(floor(p.y*22.),floor(uTime*16.)));
    q.x+=uGlitch*(band-.5)*.16*step(.45,band);
    vec2 id=floor(q/cs), f=fract(q/cs)-.5, m=(id+.5)*cs;
    vec4 s=person(m); float k=s.a;
    float n1=person(m+vec2(cs*1.3,0.)).a,n2=person(m-vec2(cs*1.3,0.)).a,n3=person(m+vec2(0.,cs*1.3)).a,n4=person(m-vec2(0.,cs*1.3)).a;
    float vis=step(m.y,uReveal*1.12-.02);
    float lum=dot(s.rgb,vec3(.3,.59,.11)); lum=smoothstep(.02,.95,lum);
    float dotR=.30+.30*lum; float dt=1.-smoothstep(dotR-.12,dotR+.12,length(f));
    float scan=.84+.16*sin(m.y*uH*.0+m.y*420.-uTime*5.);
    float bar=exp(-pow((fract(m.y*.8-uTime*.13)-.5)*18.,2.))*.22;
    vec3 body=uCol*(.05+1.12*lum)+vec3(1.)*pow(lum,3.)*.42; body*=mix(.38,1.12,dt)*scan*(1.+bar);
    float edge=k*(1.-min(min(n1,n2),min(n3,n4)));
    body+=(uCol*.75+.25)*edge*.95*(.55+.45*dt);
    float fig=k*vis;
    c=mix(c,body*fl,fig); a=mix(a,.84,fig);
    float halo=(person(q+vec2(.016,0.)).a+person(q-vec2(.016,0.)).a+person(q+vec2(0.,.016)).a+person(q-vec2(0.,.016)).a)*.25;
    c+=uCol*halo*(1.-k)*.22*vis*fl;
    float line=uReveal*1.12-.02; c+=(uCol+.3)*exp(-abs(p.y-line)*160.)*step(uReveal,.995)*step(abs(p.x),.24)*on;
  }
  // dust
  if(uDust>0.&&p.y>0.&&p.y<1.15&&abs(p.x)<.42) for(int i=0;i<2;i++){
    float sc=12.+float(i)*9.; vec2 g=p*sc+vec2(float(i)*7.3,-uTime*(.35+.2*float(i))); vec2 id=floor(g);
    vec2 o=.5+.38*vec2(sin(hash(id)*40.+uTime*.8),cos(hash(id+7.)*40.+uTime*.6));
    float d=length(fract(g)-o); c+=uCol*step(.72,hash(id+3.))*(1.-smoothstep(.02,.06,d))*.7*(1.-p.y*.8)*on;
  }
  gl_FragColor=vec4(c,clamp(a,0.,1.));
}`.replace("fwidthish(r)", "(1.6/(uH*.088))");

function program(gl, fs) {
  const p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, fs]]) {
    const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o));
    gl.attachShader(p, o);
  }
  gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p);
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm] = gl.getUniformLocation(p, nm); }
  return { p, u };
}

/* Poses for the placeholder: left elbow, left hand, right elbow, right hand, lean */
const POSE = {
  stand: [-.165,.635,-.012, -.158,.485,.02,  .165,.635,-.012, .158,.485,.02,  0],
  cross: [-.165,.655,.03,  .055,.705,.105,  .165,.655,.03, -.06,.675,.125,  0],
  wave:  [-.165,.635,-.012, -.158,.485,.02,  .215,.725,.03, .245,.885,.05,  0],
  talk:  [-.17,.65,-.005, -.12,.62,.13,  .17,.65,-.005, .125,.63,.13,  .03],
  point: [-.17,.645,-.01, -.135,.52,.05,  .15,.62,.07, .075,.485,.17,  .24]
};

class Hologram {
  constructor(canvas, opts) {
    const gl = this.gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) throw new Error("no webgl");
    this.cv = canvas; this.o = opts;
    this.fig = program(gl, FIG); this.holo = program(gl, HOLO);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.fw = 162; this.fh = 288;
    this.figTex = this.tex(); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.fw, this.fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    this.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.figTex, 0);
    this.vidTex = this.tex(); this.key = null; this.keyFor = null;
    this.pose = POSE.stand.slice(); this.poseName = null; this.pointing = false;
    this.speak = 0; this.speaking = false; this.glitch = 0; this.reveal = 0; this.t = 0; this.idleT = 0;
    this.foot = [0, 0]; this.H = 400; this.video = null; this.last = -1;
    this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1;
    if (!this.calm) this.reveal = 1;
  }
  tex() {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  }
  /* video element to show, or null for the placeholder. Switching is hidden by a short glitch. */
  source(v) { if (v !== this.video) { this.video = v; this.glitch = this.calm; } }
  size(w, h, dpr) { this.dpr = dpr; this.cv.width = Math.round(w * dpr); this.cv.height = Math.round(h * dpr); this.hcss = h; }
  sampleKey(v) { // average the two top corners: that is the backdrop colour
    try {
      const c = document.createElement("canvas"); c.width = 32; c.height = 32; const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(v, 0, 0, 32, 32); const s = [0, 0, 0]; let n = 0;
      for (const cx of [1, 27]) { const d = x.getImageData(cx, 1, 4, 5).data; for (let i = 0; i < d.length; i += 4) { s[0] += d[i]; s[1] += d[i+1]; s[2] += d[i+2]; n++; } }
      return s.map(q => q / n / 255);
    } catch { return [.83, .83, .83]; }
  }
  figure(t, dt) {
    const gl = this.gl, u = this.fig.u; this.idleT += dt;
    const k = this.idleT % 14;
    const want = this.pointing ? "point" : this.speaking ? "talk" : k > 3.2 && k < 5.6 ? "wave" : k > 8 && k < 11.6 ? "cross" : "stand";
    const P = POSE[want], e = 1 - Math.exp(-dt * 6);
    for (let i = 0; i < 13; i++) this.pose[i] += (P[i] - this.pose[i]) * e;
    const q = this.pose.slice();
    if (want === "wave") { q[9] += Math.sin(t * 9) * .03; }
    if (want === "talk") { q[4] += Math.sin(t * 3.1) * .025; q[10] += Math.sin(t * 2.6 + 1) * .03; q[9] += Math.sin(t * 1.9) * .02; }
    q[1] += Math.sin(t * 1.5) * .003; q[7] += Math.sin(t * 1.5) * .003;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb); gl.viewport(0, 0, this.fw, this.fh); gl.useProgram(this.fig.p);
    gl.uniform2f(u.uRes, this.fw, this.fh);
    gl.uniform3f(u.uEL, q[0], q[1], q[2]); gl.uniform3f(u.uHL, q[3], q[4], q[5]);
    gl.uniform3f(u.uER, q[6], q[7], q[8]); gl.uniform3f(u.uHR, q[9], q[10], q[11]);
    gl.uniform1f(u.uLean, q[12]);
    gl.uniform1f(u.uYaw, Math.sin(t * .55) * .28 * (this.speaking ? .4 : 1)); gl.uniform1f(u.uNod, Math.sin(t * .8) * .03 + (this.speaking ? Math.sin(t * 4) * .03 : 0));
    gl.uniform1f(u.uSway, Math.sin(t * .7) * .006);
    gl.uniform1f(u.uMouth, this.speaking ? Math.max(0, Math.sin(t * 17) * .5 + Math.sin(t * 11.3) * .5 + .25) : 0);
    gl.disable(gl.BLEND); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  draw(ms) {
    const gl = this.gl, now = ms / 1000, dt = this.last < 0 ? .016 : Math.min(.1, now - this.last); this.last = now; this.t += dt; const t = this.t;
    this.reveal = Math.min(1, this.reveal + dt / 1.7); this.glitch = Math.max(0, this.glitch - dt * 2.6);
    if (this.calm && Math.random() < dt * .09) this.glitch = .35;
    this.speak += ((this.speaking ? 1 : 0) - this.speak) * (1 - Math.exp(-dt * 7));
    let mode = 0, aspect = .5625, frame = [1 - 1.03 / 1.12, 1 - .03 / 1.12], v = this.video;
    if (v && v.readyState >= 2 && v.videoWidth) {
      const m = this.o.video; mode = m.matte === "stacked" ? 2 : 1;
      aspect = v.videoWidth / (v.videoHeight / (mode === 2 ? 2 : 1)); frame = [m.head, m.feet];
      if (mode === 1 && this.keyFor !== v) { this.key = this.sampleKey(v); this.keyFor = v; }
      gl.bindTexture(gl.TEXTURE_2D, this.vidTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v);
    } else if (this.o.demo) this.figure(t, dt);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.cv.width, this.cv.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (!mode && !this.o.demo) return;            // real video still loading
    const u = this.holo.u, k = this.key || [.83, .83, .83], c = this.o.color; gl.useProgram(this.holo.p);
    gl.bindTexture(gl.TEXTURE_2D, mode ? this.vidTex : this.figTex);
    gl.uniform2f(u.uFoot, this.foot[0] * this.dpr, (this.hcss - this.foot[1]) * this.dpr);
    gl.uniform1f(u.uH, this.H * this.dpr); gl.uniform1f(u.uTime, t); gl.uniform1f(u.uReveal, this.reveal);
    gl.uniform1f(u.uGlitch, this.glitch); gl.uniform1f(u.uSpeak, this.speak); gl.uniform1f(u.uMode, mode); gl.uniform1f(u.uAspect, aspect);
    gl.uniform1f(u.uDust, this.calm); gl.uniform1f(u.uCalm, this.calm);
    gl.uniform2f(u.uFrame, frame[0], frame[1]); gl.uniform3f(u.uKey, k[0], k[1], k[2]);
    gl.uniform3f(u.uCol, ...[1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
window.Hologram = Hologram;
})();
