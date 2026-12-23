export const AURA_THEMES={nagi:{name:'Nagi',color:'#39c99b'},arcane:{name:'Arcane',color:'#a68aff'},thunder:{name:'Thunder',color:'#58caff'},solar:{name:'Solar',color:'#ffab55'},premium:{name:'Premium',color:'#e5c48b'}};
export const AURA_COMPONENTS=['button','slider','progress','checkbox','toggle','tabs','input','radio','hold','toast','dropzone','copy'];
function createCanvasAura(canvas,options={}){
 const ctx=canvas.getContext('2d'); let frame=0, audio, opts={theme:'nagi',intensity:65,speed:1,particles:48,mode:'cinematic',motion:true,sound:false,...options};
 const stop=()=>{cancelAnimationFrame(frame);frame=0;ctx?.clearRect(0,0,canvas.width,canvas.height);};
 function play(){stop();if(!ctx||!opts.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,r.width*d);canvas.height=Math.max(1,r.height*d);const w=r.width,h=r.height,c=opts.color||AURA_THEMES[opts.theme]?.color||'#39c99b',start=performance.now(),duration=950/Math.max(.25,opts.speed),n=Math.min(opts.mode==='performance'?16:100,opts.particles),power=opts.intensity/100;
 if(opts.sound){try{audio ||= new (window.AudioContext||window.webkitAudioContext)();audio.resume();const o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);o.frequency.setValueAtTime(440,audio.currentTime);o.frequency.exponentialRampToValueAtTime(160,audio.currentTime+.18);g.gain.setValueAtTime(.035,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.2);o.start();o.stop(audio.currentTime+.2);}catch{}}
 function draw(now){const t=Math.min(1,(now-start)/duration),a=(1-t)*power;ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(w/2,h/2);ctx.strokeStyle=c;ctx.fillStyle=c;ctx.globalAlpha=a;ctx.lineWidth=opts.mode==='classic'?1:2;const radius=Math.min(w,h)*(.12+.32*t);
 for(let j=0;j<3;j++){ctx.beginPath();for(let i=0;i<=120;i++){const q=i/120*Math.PI*2,ang=q+j*.7+t*2;let rr=radius*(.65+j*.18);if(opts.theme==='thunder')rr*=1+.13*Math.sin(i*2.7+j);if(opts.theme==='solar')rr*=1+.08*Math.sin(q*18);if(opts.theme==='nagi')rr*=1+.22*Math.sin(q*2+t*5);const x=Math.cos(ang)*rr,y=Math.sin(ang)*rr*(opts.theme==='premium'?.42:.8);i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
 if(opts.mode!=='classic')for(let i=0;i<n;i++){const q=i*2.39996,rr=radius*(.5+(i%11)/10);ctx.globalAlpha=a*(.3+(i%5)/8);ctx.beginPath();ctx.arc(Math.cos(q+t)*rr,Math.sin(q+t)*rr,1+i%3,0,Math.PI*2);ctx.fill();}ctx.restore();if(t<1)frame=requestAnimationFrame(draw);else stop();}frame=requestAnimationFrame(draw);}
 return {play,stop,update(next){opts={...opts,...next};if(!opts.motion)stop();},destroy(){stop();audio?.close();}};
}

// Original H2T procedural GPU effects; no external runtime.
export const AURA_VERTEX = `#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;
export const AURA_FRAGMENT = `#version 300 es
precision highp float;
out vec4 frag;
uniform vec2 resolution, origin;
uniform vec3 tint;
uniform float phase, strength, density, detail, bloom;
uniform int theme, kind;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float line(float d,float w){return exp(-abs(d)/max(w,.001));}
void main(){
 vec2 p=(gl_FragCoord.xy-origin*resolution)/min(resolution.x,resolution.y);float t=phase,r=length(p),a=atan(p.y,p.x),R=.12+.65*t;
 float n=noise(p*12.+t*3.);float e=0.;float core=0.;
 if(theme==0){float spiral=sin(a*2.-r*19.+t*8.);e=line(r-R+.07*spiral,.012)+.65*line(r-R+.09*sin(a*2.-r*19.+t*8.+.6),.006);core=pow(max(0.,cos(a*2.-t*7.)),18.)*line(r-R,.07);}
 else if(theme==1){e=line(r-R,.005)+line(r-R*.78,.004)+line(r-R*1.12,.003)*step(.45,cos(a*24.));e+=line(r-R*(.84+.12*cos(a*6.)),.006);core=step(.94,cos(a*12.))*line(r-R,.045);}
 else if(theme==2){float branch=noise(vec2(a*8.,t*9.));e=line(r-R+(branch-.5)*.19,.006)+.7*line(sin(a*5.+r*8.+n*3.),.055)*line(r-R,.15);core=line(r-R+(branch-.5)*.19,.002);}
 else if(theme==3){float flame=noise(vec2(a*9.,r*15.-t*8.));e=line(r-R+.12*flame,.035)+.5*line(r-R*.75,.012);core=line(r-R+.12*flame,.007);}
 else {vec2 q=vec2(p.x,p.y*2.1);float rr=length(q);e=line(rr-R+.035*sin(a*3.+t*5.),.014)+.5*line(rr-R*.8,.009);core=pow(max(0.,cos(a-t*6.)),12.)*line(rr-R,.035);}
 // Component-specific spatial envelope.
 if(kind==1||kind==2) e*=.35+.65*line(p.y,.13);
 if(kind==5||kind==6||kind==11) e+=line(p.y+.22*p.x-.2*t,.008)*exp(-abs(p.x)*4.);
 if(kind==3||kind==4||kind==7) e+=line(r-R*.55,.009)*step(.4,cos(a*8.));
 if(kind==8) e+=line(r-R*.65,.012)*step(a,6.28*t-3.14);
 if(kind==9||kind==10) e+=line(max(abs(p.x),abs(p.y))-R*.65,.009);
 float sparks=0.;for(int i=0;i<100;i++){if(float(i)>=density*detail)break;float f=float(i);float ang=f*2.399963+t*.4;float rad=R*(.45+hash(vec2(f,4.))*.9);vec2 pos=vec2(cos(ang),sin(ang))*rad;float d=length(p-pos);sparks+=line(d,.0025+hash(vec2(f,2.))*.003);}
 float fade=smoothstep(0.,.08,t)*(1.-smoothstep(.45,1.,t));float halo=line(r-R,.09)*bloom*.32;float energy=(e*.65+core*.6+sparks*.65+halo)*fade*strength;vec3 rgb=mix(tint,vec3(1.),clamp(core*.5+sparks*.2,0.,.85));frag=vec4(rgb,clamp(energy,0.,.95));
}`;
export function createAura(canvas, options={}) {
 let opts={theme:'nagi',kind:'button',intensity:65,speed:1,particles:48,mode:'cinematic',motion:true,sound:false,renderer:'auto',bloom:65,...options};
 // Separate surfaces permit fallback even after a WebGL context has been allocated.
 const gpu=canvas.cloneNode(false);canvas.after(gpu);gpu.hidden=true;let gl,program,vao,uniforms,frame=0,audio,dead=false,lost=false,backend='Canvas 2D';
 const cpu=createCanvasAura(canvas,opts);
 function report(name){backend=name;opts.onRenderer?.(name);}
 function init(){try{gl=gpu.getContext('webgl2',{alpha:true,antialias:false,premultipliedAlpha:false,powerPreference:'low-power'});if(!gl)return false;
 const shaders=[];try{for(const [type,src] of [[gl.VERTEX_SHADER,AURA_VERTEX],[gl.FRAGMENT_SHADER,AURA_FRAGMENT]]){const sh=gl.createShader(type);shaders.push(sh);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));}program=gl.createProgram();shaders.forEach(sh=>gl.attachShader(program,sh));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));}finally{shaders.forEach(sh=>gl.deleteShader(sh));}
 vao=gl.createVertexArray();uniforms=Object.fromEntries(['resolution','origin','tint','phase','strength','density','detail','bloom','theme','kind'].map(k=>[k,gl.getUniformLocation(program,k)]));return true;}catch(e){console.warn('H2T Aura GPU fallback',e);if(program)gl?.deleteProgram(program);program=null;return false;}}
 let ready=opts.renderer!=='canvas'&&init();
 function stop(){cancelAnimationFrame(frame);frame=0;cpu.stop();if(gl&&!lost){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);}}
 function choose(){const use=ready&&!lost&&opts.renderer!=='canvas';gpu.hidden=!use;canvas.hidden=use;report(use?'WebGL2':'Canvas 2D');return use;}
 function onLost(e){e.preventDefault();lost=true;stop();choose();}function onRestore(){lost=false;ready=init();choose();}
 gpu.addEventListener('webglcontextlost',onLost);gpu.addEventListener('webglcontextrestored',onRestore);choose();
 function play(event){stop();if(dead||!opts.motion||matchMedia('(prefers-reduced-motion: reduce)').matches||document.hidden)return;if(!choose()){cpu.play();return;}
 const r=gpu.getBoundingClientRect();if(!r.width||!r.height)return;const d=Math.min(devicePixelRatio||1,opts.mode==='performance'?1:1.5,Math.sqrt(900000/(r.width*r.height)));gpu.width=Math.max(1,Math.round(r.width*d));gpu.height=Math.max(1,Math.round(r.height*d));gl.viewport(0,0,gpu.width,gpu.height);gl.useProgram(program);gl.bindVertexArray(vao);
 const color=/^#[0-9a-f]{6}$/i.test(opts.color||'')?opts.color:AURA_THEMES[opts.theme]?.color||'#39c99b';const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255);const u=uniforms;
 gl.uniform2f(u.resolution,gpu.width,gpu.height);gl.uniform2f(u.origin,event?.clientX!=null?Math.max(0,Math.min(1,(event.clientX-r.left)/r.width)):.5,event?.clientY!=null?Math.max(0,Math.min(1,1-(event.clientY-r.top)/r.height)):.5);gl.uniform3f(u.tint,...rgb);gl.uniform1f(u.strength,Math.max(0,Math.min(1,opts.intensity/100)));gl.uniform1f(u.density,Math.max(0,Math.min(100,opts.particles)));gl.uniform1f(u.detail,opts.mode==='performance'?.16:opts.mode==='classic'?.25:1);gl.uniform1f(u.bloom,opts.mode==='classic'?0:Math.max(0,Math.min(1,opts.bloom/100)));gl.uniform1i(u.theme,Math.max(0,Object.keys(AURA_THEMES).indexOf(opts.theme)));gl.uniform1i(u.kind,Math.max(0,AURA_COMPONENTS.indexOf(opts.kind)));
 if(opts.sound){try{audio ||= new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});const o=audio.createOscillator(),g=audio.createGain();o.connect(g);g.connect(audio.destination);o.frequency.setValueAtTime(440,audio.currentTime);o.frequency.exponentialRampToValueAtTime(160,audio.currentTime+.18);g.gain.setValueAtTime(.035,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.2);o.start();o.stop(audio.currentTime+.2);}catch{}}
 const start=performance.now(),duration=1250/Math.max(.25,Math.min(2,opts.speed));function draw(now){if(dead||lost||document.hidden){stop();return;}const t=Math.min(1,(now-start)/duration);gl.uniform1f(u.phase,t);gl.drawArrays(gl.TRIANGLES,0,3);if(t<1)frame=requestAnimationFrame(draw);else stop();}frame=requestAnimationFrame(draw);}
 const visibility=()=>{if(document.hidden)stop();};const motion=matchMedia('(prefers-reduced-motion: reduce)');const reduced=()=>{if(motion.matches)stop();};document.addEventListener('visibilitychange',visibility);motion.addEventListener?.('change',reduced);
 return {play,stop,get renderer(){return backend;},update(next){stop();opts={...opts,...next};cpu.update(next);if(!ready&&!lost&&opts.renderer!=='canvas')ready=init();choose();},destroy(){dead=true;stop();cpu.destroy();audio?.close();document.removeEventListener('visibilitychange',visibility);motion.removeEventListener?.('change',reduced);gpu.removeEventListener('webglcontextlost',onLost);gpu.removeEventListener('webglcontextrestored',onRestore);if(gl&&!lost){if(vao)gl.deleteVertexArray(vao);if(program)gl.deleteProgram(program);gl.getExtension('WEBGL_lose_context')?.loseContext();}gpu.remove();canvas.hidden=false;}};
}
