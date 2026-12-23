// Float texture fluid solver: semi-Lagrangian advection, Jacobi pressure, projection.
export function createGpuDye(canvas,n=256){
 const gl=canvas.getContext('webgl2');if(!gl||!gl.getExtension('EXT_color_buffer_float'))throw Error('GPU float framebuffer unavailable');
 const vs=`#version 300 es
 void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
 const fs=`#version 300 es
 precision highp float;out vec4 o;uniform sampler2D a,b;uniform vec2 size,point,force;uniform vec3 tint;uniform float inject,decay;uniform int mode;
 vec4 s(sampler2D t,vec2 p){return texture(t,clamp(p,vec2(.5)/size,1.-vec2(.5)/size));}
 vec4 linearSample(sampler2D t,vec2 uv){vec2 p=uv*size-.5,f=fract(p),q=(floor(p)+.5)/size,d=1./size;return mix(mix(s(t,q),s(t,q+vec2(d.x,0)),f.x),mix(s(t,q+vec2(0,d.y)),s(t,q+d),f.x),f.y);}
 void main(){vec2 uv=gl_FragCoord.xy/size,d=1./size;vec4 c=s(a,uv);float g=exp(-dot(uv-point,uv-point)*600.)*inject;vec4 l=s(a,uv-vec2(d.x,0)),r=s(a,uv+vec2(d.x,0)),u=s(a,uv+vec2(0,d.y)),v=s(a,uv-vec2(0,d.y));
 if(mode==0){o=linearSample(a,uv-s(b,uv).xy*d)*decay;return;}
 if(mode==1){o=vec4(c.xy+force*g,0,1);return;}
 if(mode==2){o=vec4(.5*(r.x-l.x+u.y-v.y),0,0,1);return;}
 if(mode==3){o=vec4((l.x+r.x+u.x+v.x-s(b,uv).x)*.25,0,0,1);return;}
 if(mode==4){vec2 grad=.5*vec2(r.x-l.x,u.x-v.x);vec2 vel=s(b,uv).xy-grad;if(uv.x<d.x||uv.x>1.-d.x)vel.x=0.;if(uv.y<d.y||uv.y>1.-d.y)vel.y=0.;o=vec4(vel,0,1);return;}
 if(mode==5){o=vec4(clamp(c.rgb+tint*g,0.,1.),1);return;}o=vec4(c.rgb,1);}`;
 function shader(t,s){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));return h;}
 const p=gl.createProgram(),v=shader(gl.VERTEX_SHADER,vs),f=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);gl.deleteShader(v);gl.deleteShader(f);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const vao=gl.createVertexArray();gl.bindVertexArray(vao);const all=[];
 function target(){const t=gl.createTexture(),b=gl.createFramebuffer();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,n,n,0,gl.RGBA,gl.HALF_FLOAT,null);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer incomplete');gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);const x={t,b};all.push(x);return x;}
 const pair=()=>({a:target(),b:target()}),vel=pair(),dye=pair(),pressure=pair(),div=target();let point=[.5,.5],tint=[.1,.8,.5],inject=0,decay=.99,force=[0,0],last=point;const u=k=>gl.getUniformLocation(p,k);
 function pass(out,a,b,mode,w=n,h=n){gl.bindFramebuffer(gl.FRAMEBUFFER,out?.b||null);gl.viewport(0,0,w,h);gl.useProgram(p);gl.bindVertexArray(vao);for(const [i,t] of [a,b].entries()){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t.t);gl.uniform1i(u(i?'b':'a'),i);}gl.uniform2f(u('size'),w,h);gl.uniform2fv(u('point'),point);gl.uniform2fv(u('force'),force);gl.uniform3fv(u('tint'),tint);gl.uniform1f(u('inject'),inject);gl.uniform1f(u('decay'),decay);gl.uniform1i(u('mode'),mode);gl.drawArrays(gl.TRIANGLES,0,3);}
 function swap(q,a,b,mode){pass(q.b,a,b,mode);[q.a,q.b]=[q.b,q.a];}
 return {step(pt=[.5,.5],col=[.1,.8,.5],amount=0,fade=.99){point=pt;tint=col;inject=amount;force=amount?[Math.max(-8,Math.min(8,(pt[0]-last[0])*n)),Math.max(-8,Math.min(8,(pt[1]-last[1])*n))]:[0,0];if(amount)last=pt;decay=.985;swap(vel,vel.a,vel.a,0);if(amount)swap(vel,vel.a,vel.a,1);pass(div,vel.a,vel.a,2);for(let i=0;i<18;i++)swap(pressure,pressure.a,div,3);swap(vel,pressure.a,vel.a,4);decay=fade;swap(dye,dye.a,vel.a,0);if(amount)swap(dye,dye.a,dye.a,5);const w=Math.max(1,Math.min(960,canvas.clientWidth)),h=Math.max(1,Math.min(960,canvas.clientHeight));if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;pass(null,dye.a,dye.a,6,w,h);},destroy(){for(const {t,b} of all){gl.deleteTexture(t);gl.deleteFramebuffer(b);}gl.deleteProgram(p);gl.deleteVertexArray(vao);}};
}
