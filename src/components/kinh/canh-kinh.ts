/**
 * CẢNH NHÌN QUA KÍNH LÁI BAN ĐÊM, vẽ bằng WebGL.
 *
 * Không dùng ảnh hay video: đường phố, đèn xe, hạt mưa đều được tính trực tiếp trên máy khách.
 * Hai kiểu:
 *   'mua'  hạt mưa phủ dần lên kính, gạt mưa quét qua thì kính trong lại
 *   'dau'  kính bám màng dầu làm đèn loang; khách dùng tay lau tới đâu trong tới đó
 *
 * Máy yếu thì tự giảm độ nét, vẫn chậm thì dừng hẳn và trả về ảnh tĩnh.
 */
export type KieuKinh = 'mua' | 'dau';

const VERTEX = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uT;
uniform float uC;      // giây trong chu kỳ gạt; âm là chưa gạt lần nào
uniform float uDau;    // 1: kiểu màng dầu
uniform sampler2D uLau; // chỗ khách đã lau

float h11(float n){return fract(sin(n*127.13)*43758.5453);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n*17.3+3.1));}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}

const float HZ=.06;   // đường chân trời
const float F=.95;
const float D=1.25;   // thời gian một lượt gạt
const float T=7.5;    // cả chu kỳ

// Một ngọn đèn: nét thì nhỏ và gắt, mờ thì thành đĩa sáng
vec3 den(vec2 p,vec2 c,float r,float b,vec3 col,float loang){
  vec2 q=p-c; float d=length(q); float R=r+b;
  float dia=smoothstep(R,R*.72,d);
  float vanh=smoothstep(R*.55,R*.95,d)*dia*step(.012,b)*.5;
  float k=mix(1.,pow(r/R,1.15)*2.4,step(.004,b));
  vec3 o=col*(dia+vanh)*k*1.5;
  o+=col*exp(-d*d/(r*r*22.+.00004))*.5*(1.-step(.012,b)*.7);
  o+=col*loang*(.0022/(d*d+.0045)+.35*exp(-abs(d-.11)*42.)*vec3(1.,.72,.5));
  return o;
}

vec3 canh(vec2 p,float b,float loang){
  float y=p.y-HZ;
  // trời đêm, ửng sáng phía chân trời
  vec3 col=mix(vec3(.16,.095,.075),vec3(.018,.026,.048),smoothstep(-.02,.42,y));
  float x=abs(p.x)+1e-4;
  float di=uT*3.4;

  // hai dãy nhà với ô cửa sáng
  float zN=8.5*F/x;
  float cao=y*zN/F+1.25;
  float w=zN+di;
  float id=floor(w/9.)+sign(p.x)*57.;
  float mai=7.+h11(id)*13.;
  float nha=smoothstep(.0,.6+b*zN*2.,mai-cao)*step(0.,y+.03)*smoothstep(150.,18.,zN);
  vec3 tuong=mix(vec3(.042,.04,.05),vec3(.085,.062,.055),h11(id+4.));
  vec2 g=vec2(w/2.3,cao/2.7); vec2 gi=floor(g),gf=fract(g);
  float bw=.05+b*zN*.35;
  float o=smoothstep(.16-bw,.16+bw,gf.x)*smoothstep(.84+bw,.84-bw,gf.x)*smoothstep(.2-bw,.2+bw,gf.y)*smoothstep(.82+bw,.82-bw,gf.y);
  float s=step(.6,h21(gi+id));
  vec3 mau=mix(vec3(1.,.66,.3),vec3(.75,.88,1.),step(.78,h21(gi+id+9.)));
  tuong+=mau*mix(o*s,.17,smoothstep(.004,.03,b))*(.2+.5*h21(gi+3.))*step(3.4,cao)*smoothstep(8.5,17.,zN);
  // biển hiệu tầng trệt
  float sw=w/4.7+sign(p.x)*31.; float si=floor(sw),sf=fract(sw); float sh=h11(si+.5);
  float bo=.05+b*zN*.12;
  float bh=smoothstep(.14-bo,.14+bo,sf)*smoothstep(.8+bo,.8-bo,sf)
    *smoothstep(2.5-bo*4.,2.5+bo*4.,cao)*smoothstep(3.05+sh*.5+bo*4.,3.05+sh*.5-bo*4.,cao)*step(.5,sh);
  float sm=h11(si+7.);
  vec3 mb=sm<.36?vec3(1.,.68,.3):sm<.58?vec3(1.,.2,.13):sm<.78?vec3(.3,.78,.86):vec3(.95,.93,.86);
  tuong+=mb*bh*.62;
  // kính cửa hàng hắt sáng xuống vỉa hè
  tuong+=vec3(1.,.72,.42)*.16*step(.45,sh)*smoothstep(2.4,.2,cao)*step(0.,cao);
  col=mix(col,tuong*(.35+.65*smoothstep(95.,10.,zN)),nha);

  // mặt đường ướt
  float zD=1.25*F/max(-y,.0025);
  float duong=smoothstep(.0,-.004-b*.6,y);
  vec2 md=vec2(p.x*zD/F,zD+di*2.2);
  float nham=noise(md*vec2(1.6,.5))*.6+noise(md*vec2(7.,1.8))*.4;
  vec3 nen=mix(vec3(.05,.042,.04),vec3(.016,.018,.023),smoothstep(0.,.35,-y));
  nen*=.75+.5*nham;
  float rong=.09+b*zD*.8;
  float vach=smoothstep(rong+.05,rong*.4,abs(md.x+.1))*step(.45,fract(md.y/9.));
  float le=smoothstep(rong+.05,rong*.4,abs(abs(md.x)-5.2));
  nen+=vec3(.62,.6,.55)*(vach*.55+le*.3)*smoothstep(75.,6.,zD)/(1.+b*50.);
  col=mix(col,nen,duong);

  vec2 pr=vec2(p.x+(nham-.5)*.012*duong,p.y);
  // đèn đường
  for(int i=0;i<7;i++){
    float f=float(i);
    float z=mod(f*17.-di,119.)+4.;
    float m=smoothstep(4.,9.,z)*smoothstep(121.,80.,z);
    for(int k=0;k<2;k++){
      float sx=k==0?-1.:1.;
      vec2 c=vec2(sx*6.6/z,(7.2-1.25)/z)*F+vec2(0.,HZ);
      col+=den(p,c,.13/z+.0012,b,vec3(1.,.6,.24),loang)*m*.9;
      vec2 cr=vec2(sx*6.6/z,(-7.2-1.25)/z)*F+vec2(0.,HZ);
      vec2 q=vec2((pr.x-cr.x),(pr.y-cr.y)*.16);
      col+=vec3(1.,.56,.22)*duong*m*.3*exp(-dot(q,q)/(.0002+.05/(z*z)+b*b*.4))*(.5+nham);
    }
  }
  // xe ngược chiều (trái) đèn trắng, xe cùng chiều (phải) đèn đỏ
  for(int i=0;i<6;i++){
    float f=float(i); bool nguoc=i<3;
    float z=nguoc?mod(f*41.+7.-uT*11.,122.)+4.:(i==3?13.+1.6*sin(uT*.31):i==4?27.+3.*sin(uT*.23+2.):48.+4.*sin(uT*.17));
    float m=nguoc?smoothstep(4.,8.,z)*smoothstep(126.,85.,z):1.;
    float X=nguoc?-2.5-.35*h11(f):(i==4?3.4:1.35+.25*sin(uT*.2+f));
    vec3 c0=nguoc?vec3(1.,.95,.84):vec3(1.,.075,.045);
    float r=nguoc?.15:.085;
    for(int k=0;k<2;k++){
      float sx=k==0?-.68:.68;
      vec2 c=vec2((X+sx)/z,(.72-1.25)/z)*F+vec2(0.,HZ);
      col+=den(p,c,r/z+.001,b,c0,loang*(nguoc?.85:.5))*m*(nguoc?1.35:.72);
      vec2 q=vec2(pr.x-c.x,(pr.y-c.y+1.1/z)*.2);
      col+=c0*duong*m*.42*exp(-dot(q,q)/(.00012+.02/(z*z)+b*b*.3))*(.45+nham);
    }
    if(!nguoc){
      // thân xe phía trước
      vec2 v=vec2((p.x/F*z-X)/.98,((p.y-HZ)/F*z+1.25-.78)/.68);
      float th=smoothstep(1.+b*z*1.4,.93-b*z*.6,max(abs(v.x)+.16*max(v.y,0.),abs(v.y)));
      col=mix(col,vec3(.013,.013,.017)+vec3(.04,.004,.003)*exp(-abs(v.y+.1)*4.),th*.88*(1.-.8*min(1.,loang*2.)));
      for(int k=0;k<2;k++){
        float sx=k==0?-.68:.68; vec2 c=vec2((X+sx)/z,(.72-1.25)/z)*F+vec2(0.,HZ);
        col+=den(p,c,r/z+.001,b,c0,0.)*.9;
      }
    }
  }
  return col;
}

// Lớp hạt mưa: xy là độ lệch khúc xạ, z là độ phủ
vec3 hat(vec2 p,float n,float lau,float hat0){
  vec2 g=p*n; g.x+=h11(floor(g.y)+hat0)*.7; vec2 i=floor(g); vec2 r=h22(i+hat0);
  vec2 f=fract(g)-.5; vec2 c=(r-.5)*.62;
  float doi=fract(r.x*7.3+floor(uT*.12+r.y)*.37);
  float hien=smoothstep(r.y*4.2,r.y*4.2+.7,lau)*step(.32,doi);
  float rr=(.09+.25*r.x*r.x)*hien;
  vec2 q=(f-c)*vec2(1.,.88+.2*r.y); float d=length(q);
  float m=smoothstep(rr,rr*.62,d)*step(.02,rr);
  return vec3(q/max(rr,.02)*m,m);
}
vec3 chay(vec2 p,float lau){
  vec2 g=vec2(p.x*8.5,p.y*1.15); float ix=floor(g.x); float r=h11(ix+3.7);
  float tt=uT*(.1+.16*r)+r*9.; float iy=floor(g.y+tt); float f=fract(g.y+tt);
  float rr=h21(vec2(ix,iy)); if(rr<.42) return vec3(0.);
  float dau=.18+.12*sin(uT*1.4+rr*20.);
  float uon=.22*sin(p.y*13.+rr*30.)*.6+(rr-.7)*.6;
  float dx=fract(g.x)-.5-uon*.5;
  vec2 q=vec2(dx*1.0,(f-dau)*7.2); float d=length(q);
  float hien=smoothstep(1.6,3.2,lau);
  float m=smoothstep(.2,.12,d)*hien;
  float vet=smoothstep(.1,.03,abs(dx))*smoothstep(dau,dau+.05,f)*smoothstep(1.,.35,f)*hien;
  return vec3(q/.2*m+vec2(dx*3.,0.)*vet*.5,max(m,vet*.75));
}

void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  float a=uRes.x/uRes.y;
  vec3 col;
  if(uDau>.5){
    vec2 uv=gl_FragCoord.xy/uRes;
    float sach=texture2D(uLau,uv).r;
    float ban=1.-smoothstep(.12,.75,sach);
    float soc=noise(vec2(length(p-vec2(.3,-1.1))*46.,atan(p.y+1.1,p.x-.3)*3.))*.6+noise(p*5.)*.4;
    col=canh(p,.0007+ban*(.007+.011*soc),ban*(.5+.5*soc));
    col+=ban*vec3(.026,.027,.031)*(.4+soc);
    col+=ban*.022*(.5+.5*cos(6.283*(soc*1.6+vec3(0.,.33,.67))));
  }else{
    // gạt mưa: trục nằm dưới mép kính
    vec2 truc=vec2(mix(.02,.2,smoothstep(.7,1.6,a))*a*.5,-.76);
    float Rm=min(1.42,.62+a*.62);
    vec2 v=p-truc; float rad=length(v); float goc=atan(v.y,v.x);
    float g0=.2,g1=2.72;
    float s01=clamp((goc-g0)/(g1-g0),0.,1.);
    float u=acos(1.-2.*s01)/3.14159;
    float t1=u*D,t2=D+(1.-u)*D;
    float c=mod(uC,T);
    float lau=c>t2?c-t2:(c>t1?c-t1:(uC<T?9.:c+T-t2));
    if(uC<0.) lau=9.;
    float trong=smoothstep(.3,.33,rad)*smoothstep(Rm+.004,Rm-.004,rad)*step(g0,goc)*step(goc,g1);
    lau=mix(9.,lau,trong);
    float uot=smoothstep(.15,5.,lau);
    vec3 d=hat(p,17.,lau,1.); vec3 d2=hat(p+3.7,33.,lau,5.); vec3 d3=chay(p,lau);
    vec2 n=d.xy+d2.xy*(1.-d.z)+d3.xy; float m=max(max(d.z,d2.z*.9),d3.z);
    float b=mix(.0008,.02+.006*noise(p*3.),uot);
    b=mix(b,.0055,m);
    col=canh(p-n*.3,b,uot*.12*(1.-m));
    col*=1.-m*.22*dot(n,n);
    col+=m*smoothstep(.55,.95,dot(normalize(vec3(n,.7)),normalize(vec3(-.5,.75,.5))))*.13;
    col+=uot*(1.-m)*vec3(.018,.02,.024);

    // thanh gạt
    float k=c<D?.5-.5*cos(3.14159*c/D):(c<2.*D?.5+.5*cos(3.14159*(c-D)/D):0.);
    if(uC<0.) k=0.;
    float gg=mix(g0-.1,g1,k); vec2 h=vec2(cos(gg),sin(gg)); vec2 vg=vec2(-h.y,h.x);
    float doc=dot(v,h),ngang=dot(v,vg);
    float cong=.012*(1.-pow((doc-(.3+Rm)*.5)/((Rm-.3)*.5),2.));
    float luoi=smoothstep(.0115,.0085,abs(ngang-cong+.004))*step(.3,doc)*step(doc,Rm);
    float can=smoothstep(.0085,.0065,abs(ngang+.012))*step(0.,doc)*step(doc,(.3+Rm)*.52);
    float khop=smoothstep(.024,.021,abs(ngang-cong+.002))*smoothstep(.06,.057,abs(doc-(.3+Rm)*.5));
    float th=max(max(luoi,can),khop);
    float sang=smoothstep(.006,.0,abs(ngang-cong-.004))*.12;
    col=mix(col,vec3(.012,.013,.015)+sang*vec3(1.,.9,.8),th);
  }
  col=1.-exp(-col*1.65);
  col=pow(col,vec3(.9));
  col*=1.-.32*dot(p/vec2(a,1.),p/vec2(a,1.))*2.;
  col+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)*.014;
  gl_FragColor=vec4(col,1.);
}`;

export interface CanhKinh {
  chay: () => void;
  dung: () => void;
  gat: () => void;
  /** Lau một vệt từ điểm này tới điểm kia, tọa độ 0..1 tính từ góc trên bên trái */
  lau: (x0: number, y0: number, x1: number, y1: number) => void;
  lauHet: () => void;
  lamLai: () => void;
  phanDaLau: () => number;
  huy: () => void;
}

interface TuyChon {
  kieu: KieuKinh;
  /** Khung hình đầu tiên đã vẽ xong */
  onSanSang: () => void;
  /** Máy không theo kịp: bỏ cảnh động, hiện lại ảnh tĩnh */
  onQuaCham: () => void;
}

const CO_LAU = 256;
/** Lượt gạt đầu tiên bắt đầu sau khoảng này */
const CHO_GAT_DAU = 0.9;

export function taoCanhKinh(canvas: HTMLCanvasElement, tuyChon: TuyChon): CanhKinh | null {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const precision = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
  if (!precision || precision.precision === 0) return null;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const uRes = u('uRes');
  const uT = u('uT');
  const uC = u('uC');
  gl.uniform1f(u('uDau'), tuyChon.kieu === 'dau' ? 1 : 0);
  gl.uniform1i(u('uLau'), 0);

  // Tấm mặt nạ ghi lại chỗ khách đã lau
  const mask = document.createElement('canvas');
  mask.width = CO_LAU;
  mask.height = CO_LAU;
  const ctx = mask.getContext('2d', { willReadFrequently: true })!;
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  let maskMoi = true;
  const xoaMask = (mau: string) => {
    ctx.fillStyle = mau;
    ctx.fillRect(0, 0, CO_LAU, CO_LAU);
    maskMoi = true;
  };
  xoaMask('#000');

  const mayNho = Math.min(window.innerWidth, window.innerHeight) < 700;
  let tiLe = mayNho ? 0.85 : Math.min(window.devicePixelRatio || 1, 1.25) * 0.8;
  const datCo = () => {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(2, Math.round(rect.width * tiLe));
    const h = Math.max(2, Math.round(rect.height * tiLe));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  let raf = 0;
  let dangChay = false;
  let t = 20;
  let c = -CHO_GAT_DAU;
  let truoc = 0;
  let sanSang = false;
  let soKhung = 0;
  let tongMs = 0;

  const ve = (now: number) => {
    if (!dangChay) return;
    raf = requestAnimationFrame(ve);
    const ms = truoc ? now - truoc : 16;
    truoc = now;
    const dt = Math.min(ms, 60) / 1000;
    t += dt;
    c += dt;

    // Đo tốc độ thật trên máy khách: chậm thì hạ độ nét, hạ hết mức vẫn chậm thì thôi
    if (ms < 400) {
      soKhung += 1;
      tongMs += ms;
      if (soKhung === 30) {
        const tb = tongMs / soKhung;
        soKhung = 0;
        tongMs = 0;
        if (tb > 30 && tiLe > 0.42) tiLe *= 0.72;
        else if (tb > 62) {
          dung();
          tuyChon.onQuaCham();
          return;
        }
      }
    }

    datCo();
    if (maskMoi) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
      maskMoi = false;
    }
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uT, t);
    gl.uniform1f(uC, c);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!sanSang) {
      sanSang = true;
      tuyChon.onSanSang();
    }
  };

  function dung() {
    dangChay = false;
    cancelAnimationFrame(raf);
  }

  return {
    chay() {
      if (dangChay) return;
      dangChay = true;
      truoc = 0;
      raf = requestAnimationFrame(ve);
    },
    dung,
    gat() {
      // Đang quét dở thì để quét xong, không giật ngược thanh gạt
      const trongVong = c < 0 ? 99 : c % 7.5;
      if (trongVong > 2.6) c = Math.ceil(Math.max(c, 0.001) / 7.5) * 7.5;
    },
    lau(x0, y0, x1, y1) {
      const rect = canvas.getBoundingClientRect();
      const ngang = CO_LAU / rect.width;
      const doc = CO_LAU / rect.height;
      const buoc = Math.max(1, Math.ceil(Math.hypot((x1 - x0) * rect.width, (y1 - y0) * rect.height) / 8));
      const r = Math.max(34, Math.min(rect.width, rect.height) * 0.13);
      for (let i = 0; i <= buoc; i += 1) {
        const x = (x0 + ((x1 - x0) * i) / buoc) * CO_LAU;
        const y = (y0 + ((y1 - y0) * i) / buoc) * CO_LAU;
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(ngang, doc);
        const g = ctx.createRadialGradient(0, 0, r * 0.35, 0, 0, r);
        g.addColorStop(0, 'rgba(255,255,255,.5)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(-r, -r, r * 2, r * 2);
        ctx.restore();
      }
      maskMoi = true;
    },
    lauHet: () => xoaMask('#fff'),
    lamLai: () => xoaMask('#000'),
    phanDaLau() {
      const d = ctx.getImageData(0, 0, CO_LAU, CO_LAU).data;
      let sach = 0;
      let dem = 0;
      for (let i = 0; i < d.length; i += 4 * 37) {
        dem += 1;
        if (d[i] > 120) sach += 1;
      }
      return sach / dem;
    },
    huy() {
      dung();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
