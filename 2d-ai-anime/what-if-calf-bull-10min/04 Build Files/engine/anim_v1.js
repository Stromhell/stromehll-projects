// anim.js: in-house 2.5D still animator. One painting + depth + subject mask + background plate -> moving shot.
// Depth-parallax 3D camera, subject layer (breath, sway, walk bob on twos), blink, wind, rim light, god rays, bloom, flicker.
const ANIM=(()=>{let cv,gl,prog,U={},cache=new Map(),order=[];let META={};
const VS=`attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}`;
const FS=`precision highp float;varying vec2 v;uniform sampler2D uImg,uBg,uAux;uniform vec4 uRect,uSub,uE0,uE1,uFx;uniform vec3 uCam,uLit;uniform vec2 uPiv,uSubT;uniform float uT,uUse,uBlink,uFoc,uWind,uScroll;uniform vec4 uLeg;
float n1(float x){return .5+.5*sin(x)*sin(x*1.7+1.3);}
vec2 blink(vec2 q,vec4 e){vec2 r=(q-e.xy)/(e.zw*1.25);float rr=length(r);if(rr<1.){float k=mix(1./max(1.-uBlink*.93,.07),1.,smoothstep(.55,1.,rr));q.y=e.y+(q.y-e.y)*k;}return q;}
void main(){vec2 p=uRect.xy+v*uRect.zw;vec2 c=uRect.xy+.5*uRect.zw;vec3 col;float m=0.;
 if(uUse>.5){
  float d=texture2D(uAux,p).b;vec2 pb=p-uCam.xy*(d-uFoc)-(p-c)*(d-uFoc)*uCam.z;d=texture2D(uAux,pb).b;pb=p-uCam.xy*(d-uFoc)-(p-c)*(d-uFoc)*uCam.z;pb.x+=uScroll*(1.-.6*d);
  vec3 b0=texture2D(uBg,pb).rgb;float veg=smoothstep(.02,.12,b0.g-max(b0.r*.98,b0.b*1.08));
  pb.x+=uWind*veg*.0016*sin(pb.y*90.+uT*2.6+pb.x*37.)+uWind*veg*.0008*sin(uT*1.3+pb.x*11.);
  vec3 B=texture2D(uBg,pb).rgb;B*=1.+.045*sin(p.x*6.+uT*.35)*sin(p.y*5.-uT*.22);
  vec2 q=p-uSubT;vec2 r=q-uPiv;r.y/=uSub.x;r.x-=uSub.y*r.y*.5625;r.x/=uSub.z;q=uPiv+r;if(q.y>uLeg.x){float f=clamp((q.y-uLeg.x)/(uLeg.y-uLeg.x),0.,1.);q.x-=clamp((q.x-uLeg.z)/.012,-1.,1.)*uLeg.w*f*f;}
  float ds=texture2D(uAux,q).r;vec2 q2=q-uCam.xy*(ds-uFoc)-(q-c)*(ds-uFoc)*uCam.z;
  q2=blink(q2,uE0);q2=blink(q2,uE1);
  m=texture2D(uAux,q2).g;vec3 S=texture2D(uImg,q2).rgb;
  float m2=texture2D(uAux,q2+uLit.xy*vec2(.0055,.0098)).g;float rim=clamp(m-m2,0.,1.)*m;
  S+=vec3(1.,.88,.62)*rim*uLit.z*(.75+.25*sin(uT*1.7));
  col=mix(B,S,m);
 }else{
  float d=texture2D(uAux,p).r;vec2 pb=p-uCam.xy*(d-uFoc)-(p-c)*(d-uFoc)*uCam.z;d=texture2D(uAux,pb).r;pb=p-uCam.xy*(d-uFoc)-(p-c)*(d-uFoc)*uCam.z;
  pb=blink(pb,uE0);pb=blink(pb,uE1);
  vec3 b0=texture2D(uImg,pb).rgb;float veg=smoothstep(.02,.12,b0.g-max(b0.r*.98,b0.b*1.08))*(1.-d);
  pb.x+=uWind*veg*.0016*sin(pb.y*90.+uT*2.6+pb.x*37.);col=texture2D(uImg,pb).rgb;
 }
 // god rays from the light side
 vec2 L0=vec2(uLit.x>0.?1.15:-.15,-.25);vec2 w=(p-L0)*vec2(1.,.5625);float ang=atan(w.y,w.x);
 float ray=pow(n1(ang*23.+uT*.21)*n1(ang*9.-uT*.13+2.),2.)*smoothstep(1.25,.15,length(w));col+=vec3(1.,.9,.66)*ray*uFx.x*(1.-m*.55);
 // bloom from bright areas
 vec3 bl=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.047;vec3 s=texture2D(uImg,p+vec2(cos(a),sin(a)*1.78)*.008).rgb;bl+=max(s-vec3(.78),0.);}col+=bl*uFx.y*.5;
 // fire / lantern flicker and grade
 col*=1.+uFx.z*(n1(uT*13.)*n1(uT*7.3)-.25)*vec3(1.,.8,.5);
 col=mix(col,col*col*(3.-2.*col),.12);
 gl_FragColor=vec4(col,1.);}`;
function init(w,h){if(cv&&cv.width==w&&cv.height==h)return;cv=document.createElement('canvas');cv.width=w;cv.height=h;gl=cv.getContext('webgl',{preserveDrawingBuffer:true,antialias:false});cache.clear();order=[];
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);gl.useProgram(prog);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const n of 'uImg uBg uAux uRect uSub uE0 uE1 uFx uLeg uCam uLit uPiv uSubT uT uUse uBlink uFoc uWind uScroll'.split(' '))U[n]=gl.getUniformLocation(prog,n);gl.viewport(0,0,w,h)}
function tex(im){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
const limg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('img '+src));i.src=src});
function load(name){if(cache.has(name))return cache.get(name);const e={ok:false};cache.set(name,e);
 e.p=Promise.all([limg(`art/${name}.jpg`),limg(`art/${name}_p.jpg`),limg(`art/${name}_x.png`)]).then(a=>{e.t=a.map(tex);e.ok=true;order.push(name);while(order.length>5){const o=order.shift(),c=cache.get(o);if(c&&c.t)c.t.forEach(t=>gl.deleteTexture(t));cache.delete(o)}});return e}
// o:{rect:[sx,sy,sw,sh] in 1344x756 units, t, lt, dur, v, walk, strain, fx}
function draw(name,w,h,o){init(w,h);const e=load(name);if(!e.ok){window.__animWait=e.p;return null}
 const M=META[name]||{use:0,eyes:[],light:0,bb:[0,0,1,1]},t=o.t,lt=o.lt,ts=Math.floor(lt*12)/12,p=Math.min(1,lt/o.dur);
 e.t.forEach((tx,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tx)});gl.uniform1i(U.uImg,0);gl.uniform1i(U.uBg,1);gl.uniform1i(U.uAux,2);
 const r=o.rect;gl.uniform4f(U.uRect,r[0]/1344,r[1]/756,r[2]/1344,r[3]/756);
 const zoomed=1344/r[2];const amp=1/Math.max(1,zoomed*.8);
 const ph=o.v*1.7;gl.uniform3f(U.uCam,(.02*Math.sin(lt*.7+ph)+.022*(p-.5)*(o.v%2?1:-1))*amp,(.006*Math.cos(lt*.55+ph))*amp,(o.v%4==3?-1:1)*(.12*(p-.5))*amp);
 gl.uniform1f(U.uFoc,o.walk?.55:.5);gl.uniform1f(U.uT,t);gl.uniform1f(U.uUse,M.use);
 let sy=1+.007*Math.sin(ts*2.3+ph),shr=.008*Math.sin(ts*1.15+ph),tx=0,ty=0,sx=1;
 if(o.walk){const k=Math.abs(Math.sin(ts*Math.PI*1.8));ty=-k*.011;shr+=.01*Math.sin(ts*Math.PI*1.8);sy*=1-.006*(1-k)}
 if(o.strain){tx+=.0016*Math.sin(lt*47);sy*=1+.004*Math.sin(lt*31)}
 gl.uniform4f(U.uSub,sy,shr,sx,0);gl.uniform2f(U.uSubT,tx,ty);gl.uniform2f(U.uPiv,(M.bb[0]+M.bb[2])/2,M.bb[3]);
 const hip=M.bb[1]+(M.bb[3]-M.bb[1])*.66;gl.uniform4f(U.uLeg,o.walk&&o.legs?hip:9,M.bb[3],(M.bb[0]+M.bb[2])/2,.0075*Math.sin(ts*Math.PI*1.8));gl.uniform1f(U.uScroll,o.walk?(o.walk*.018*(p-.5)):0);
 const ey=M.eyes||[];const bt=(lt+o.v*.37)%2.9,bk=bt>1.2&&bt<1.38?Math.sin((bt-1.2)/.18*Math.PI):0;
 gl.uniform4f(U.uE0,...(ey[0]||[-9,-9,.01,.01]));gl.uniform4f(U.uE1,...(ey[1]||[-9,-9,.01,.01]));gl.uniform1f(U.uBlink,ey.length?Math.round(bk*3)/3:0);
 gl.uniform1f(U.uWind,o.wind==null?1:o.wind);const L=M.light||(o.v%2?1:-1);gl.uniform3f(U.uLit,L,-.6,o.rim==null?.55:o.rim);
 gl.uniform4f(U.uFx,o.ray==null?.16:o.ray,o.bloom==null?.5:o.bloom,o.flick||0,0);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return cv.toDataURL('image/jpeg',.93)}
return {draw,setMeta:m=>{META=m},has:n=>!!META[n]}})();
