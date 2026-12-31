// O personagem em 2D, desenhado por código com cara de feito à mão.
(function(g){
const PI=Math.PI,{sin,cos,abs,min,max,sqrt,floor}=Math,lim=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const TINTA='#1d1730',C={corpo:'#ff7443',som:'#e2502f',luz:'#ff9a66',azul:'#3646b8',azulS:'#26318a',cab:'#3a2580',boca:'#5a1428',ling:'#ff7f93',boch:'#ffa892'};
const ru=(a,b=0,c=0)=>{const n=sin(a*127.1+b*311.7+c*74.7)*43758.5453;return n-floor(n)};
let sem=0; // semente do tremido da linha
function via(x,ps,fecha=true,trem=1.3,k=1){ // curva lisa pelos pontos, com tremido de traço
  const n=ps.length,q=ps.map((p,i)=>[p[0]+(ru(i,sem,k)-.5)*2*trem,p[1]+(ru(i,sem,k+9)-.5)*2*trem]),at=i=>fecha?q[(i+n)%n]:q[lim(i,0,n-1)];
  x.beginPath();x.moveTo(q[0][0],q[0][1]);for(let i=0;i<(fecha?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2);x.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(fecha)x.closePath()}
const oval=(cx,cy,a,b,r=0,n=12)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,u=cos(t)*a,v=sin(t)*b;return[cx+u*cos(r)-v*sin(r),cy+u*sin(r)+v*cos(r)]});
function corpoPts(sq=1,inc=0){const W=84/sqrt(sq),H=102*sq,p=[];for(let i=0;i<20;i++){const t=i/20*2*PI,s=-cos(t),l=1-.32*(s*.55+.18*s*s);const y=-s*H,xx=sin(t)*W*l;p.push([xx+inc*(s+.9)*26,y])}return p}
let ris=1;
function tinta(x,l,cor=TINTA){if(ris<1)x.setLineDash([ris*900,9999]);else x.setLineDash([]);x.lineWidth=l;x.strokeStyle=cor;x.lineJoin=x.lineCap='round';x.stroke()}
function membro(x,a,b,dob,l,cor,o){const m=[(a[0]+b[0])/2+dob[0],(a[1]+b[1])/2+dob[1]],ps=[a,[mix(mix(a[0],m[0],.5),mix(m[0],b[0],.5),.5),mix(mix(a[1],m[1],.5),mix(m[1],b[1],.5),.5)],b];via(x,ps,false,.7,a[0]);if(o.so)return tinta(x,o.l);tinta(x,l+o.l*2);tinta(x,l,cor)}
/* p: x,y (chão), s, alt (altura do quadril), sq, inc, rot, lado(1/-1), face -1..1, olho [x,y], abre 0..1, sobr, boca 0..1.., tipo da boca, mao [[x,y],[x,y]], pe, cab, oculos, boina, estrela */
function boneco(x,p){
  const s=p.s||1,o={l:p.linha||6,so:p.so},sq=p.sq??1,alt=p.alt??150,inc=p.inc||0,fc=p.face||0;sem=p.sem??0;
  x.save();x.translate(p.x||0,p.y||0);x.scale(s*(p.lado||1),s);
  const cab=(a,b)=>{ // canto do corpo no espaço do boneco
    const r=p.rot||0;return[a*cos(r)-b*sin(r)+(p.tx||0),-alt+a*sin(r)+b*cos(r)]};
  const pe=p.pe||[[-34,0],[34,0]],mao=p.mao||[[-98,-98],[98,-98]],pta=p.ponta||[0,0];
  const perna=i=>{const q=cab(i?30:-30,82*sq),d=pe[i];membro(x,q,[d[0],d[1]-22],[p.joelho?.[i]??10,-4],22,i?C.azul:C.azulS,o);via(x,oval(d[0]+12*cos(pta[i]),d[1]-14+12*sin(pta[i]),32,16,pta[i]),true,.8,i+3);if(!o.so){x.fillStyle=i?C.azul:C.azulS;x.fill()}tinta(x,o.l)};
  const braco=i=>{const lad=lim((fc-.45)/.3),q=cab((i?mix(66,-6,lad):mix(-66,30,lad))/sqrt(sq),mix(8,44,lad)*sq),d=mao[i],sob=d[1]<q[1];membro(x,q,d,p.cotovelo?.[i]||[(i?1:-1)*20,sob?14:18],19,i?C.corpo:C.som,o);via(x,oval(d[0],d[1],19,18),true,.8,i+7);if(!o.so){x.fillStyle=i?C.corpo:C.som;x.fill()}tinta(x,o.l);via(x,[[d[0]-6,d[1]-14],[d[0]-9*(i?1:-1),d[1]-28],[d[0]+4,d[1]-15]],false,.5,i+8);if(!o.so){tinta(x,o.l+9);tinta(x,9,i?C.corpo:C.som)}else tinta(x,o.l)};
  perna(0);perna(1);if(fc>=0)braco(0);
  x.save();x.translate(p.tx||0,-alt);x.rotate(p.rot||0);
  const v=p.cab||0,T=corpoPts(sq,inc),tp=[inc*49,-102*sq];
  for(const[bx,h,d]of[[-14,40,-22],[2,56,2],[17,38,24]]){via(x,[[tp[0]+bx-9,tp[1]+10],[tp[0]+bx+d*.4+v*8-6,tp[1]-h*.55],[tp[0]+bx+d+v*28,tp[1]-h],[tp[0]+bx+d*.45+v*8+7,tp[1]-h*.5],[tp[0]+bx+10,tp[1]+10]],true,.8,bx);if(!o.so){x.fillStyle=C.cab;x.fill()}tinta(x,o.l)}
  via(x,T,true,1.4,1);
  if(!o.so){x.fillStyle=C.corpo;x.fill();x.save();x.clip();x.fillStyle=C.som;x.beginPath();x.ellipse(-26+fc*14,-10,104/sqrt(sq),122*sq,.12,0,7);x.rect(-300,-300,600,600);x.fill('evenodd');x.fillStyle=C.luz;x.globalAlpha=.8;x.beginPath();x.ellipse(30+fc*10+inc*20,-62*sq,13,24,.5,0,7);x.fill();x.restore();via(x,T,true,1.4,1)}
  tinta(x,o.l*1.15);
  // rosto
  const ex=fc*22+inc*14,ey=-33*sq,[ox,oy]=p.olho||[0,0],ab=p.abre??1;
  for(const d of[-1,1]){const cx=ex+d*24.5*(1-abs(fc)*.12)+(d*fc>0?-3:0),a=24*(d*fc>0?.86:1),b=29*(p.arreg||1);
    if(!o.so){via(x,oval(ex+d*(d*fc>0?44:53),ey+36,12,7),true,.5,d);x.fillStyle=C.boch;x.fill()}
    if(p.oculos)continue;if(ab<.12){x.beginPath();const c=p.feliz?-1:1;x.moveTo(cx-19,ey+4);x.quadraticCurveTo(cx,ey+4+c*17,cx+19,ey+4);tinta(x,o.l);continue}
    via(x,oval(cx,ey,a,b),true,.7,d+20);if(!o.so){x.fillStyle='#fff';x.fill()}x.save();x.clip();
    if(!o.so){x.fillStyle=TINTA;x.beginPath();if(p.estrela){for(let i=0;i<10;i++){const r=i%2?8:18,t=i/10*2*PI-PI/2+(p.gira||0);x.lineTo(cx+ox*9+r*cos(t),ey+oy*11+r*sin(t))}x.fillStyle='#ffb52e';x.fill()}else{x.ellipse(cx+ox*10,ey+oy*13,11.5,14,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+ox*10-4,ey+oy*13-6,4.2,0,7);x.fill()}
      const pal=(1-ab)*58;if(pal>1){x.fillStyle=C.corpo;x.fillRect(cx-40,ey-32,80,pal);x.beginPath();x.moveTo(cx-30,ey-32+pal);x.lineTo(cx+30,ey-32+pal);tinta(x,o.l)}}
    else{x.beginPath();x.ellipse(cx+ox*10,ey+oy*13,11.5,14,0,0,7);tinta(x,o.l*.8)}
    x.restore();via(x,oval(cx,ey,a,b),true,.7,d+20);tinta(x,o.l*.85);
    if(p.sobr!=null){const k=p.sobr;x.beginPath();x.moveTo(cx-17,ey-40-(p.alca||0)-k*9*-d);x.quadraticCurveTo(cx,ey-46-(p.alca||0),cx+17,ey-40-(p.alca||0)-k*9*d);tinta(x,o.l*1.1,o.so?TINTA:C.cab)}}
  const bo=p.boca??.6,mx=ex*1.05,my=ey+38;
  if(p.oval){via(x,oval(mx,my+14,8+9*bo,6+15*bo),true,.6,40);if(!o.so){x.fillStyle=C.boca;x.fill()}tinta(x,o.l*.9)}
  else if(p.triste){x.beginPath();x.moveTo(mx-16,my+18);x.quadraticCurveTo(mx,my+2,mx+16,my+18);tinta(x,o.l)}
  else if(bo<.1){x.beginPath();x.moveTo(mx-17,my+2);x.quadraticCurveTo(mx,my+17,mx+17,my+2);tinta(x,o.l)}
  else{const w=17+7*bo,h=7+27*bo,B=()=>{x.beginPath();x.moveTo(mx-w,my);x.quadraticCurveTo(mx,my+5,mx+w,my);x.bezierCurveTo(mx+w,my+h*1.2,mx-w,my+h*1.2,mx-w,my);x.closePath()};B();if(!o.so){x.fillStyle=C.boca;x.fill();x.save();x.clip();x.fillStyle=C.ling;x.beginPath();x.ellipse(mx+2,my+h*.98,w*.62,h*.36,0,0,7);x.fill();x.fillStyle='#fff';x.fillRect(mx-w*.7,my-3,w*1.4,7);x.restore();B()}tinta(x,o.l*.9)}
  if(p.oculos){x.fillStyle='#17122a';for(const d of[-1,1]){const c=ex+d*27;x.beginPath();x.moveTo(c-27,ey-15);x.lineTo(c+27,ey-15);x.quadraticCurveTo(c+25,ey+23,c,ey+23);x.quadraticCurveTo(c-25,ey+23,c-27,ey-15);x.fill();x.save();x.clip();x.fillStyle='#ffffff55';x.beginPath();x.moveTo(c-18,ey-20);x.lineTo(c-4,ey-20);x.lineTo(c-16,ey+26);x.lineTo(c-30,ey+26);x.fill();x.restore()}x.fillRect(ex-10,ey-15,20,7)}
  if(p.boina){x.save();x.translate(tp[0]+4,tp[1]+8);x.rotate(-.13+inc*.4);via(x,[[-64,8],[-70,-16],[-34,-42],[20,-44],[66,-24],[60,6],[0,14]],true,.9,50);x.fillStyle='#c9243f';x.fill();tinta(x,o.l);x.beginPath();x.moveTo(-4,-42);x.lineTo(2,-58);tinta(x,o.l*1.6);x.restore()}
  x.restore();
  if(fc<0)braco(0);braco(1);
  p.depois&&p.depois(x,{mao});
  x.restore()}
// caminhada e corrida: f em voltas do ciclo
function passo(f,corre){const a=f*2*PI,L=corre?72:46,pe=[],pt=[];for(const s of[0,.5]){const u=((f+s)%1+1)%1;if(!corre?u<.5:u<.36){const q=corre?u/.36:u*2;pe.push([mix(L,-L,q)-6,0]);pt.push(q<.2?-.35*(1-q/.2):q>.75?.5*(q-.75)*4:0)}else{const q=corre?(u-.36)/.64:(u-.5)*2,e=q*q*(3-2*q);pe.push([mix(-L,L,e)-6,-sin(PI*q)*(corre?66*(1-.35*q):34)]);pt.push(mix(corre?1.25:.55,-.35,e))}}
  const b=corre?abs(sin(a+.5)):abs(sin(a)),bz=corre?62:40;return{pe,ponta:pt,alt:(corre?146:142)+(corre?20:10)*b,sq:(corre?.94:.96)+(corre?.11:.06)*b,inc:corre?.55:.12,rot:corre?.16:.03,cab:(corre?-1.5:-.45)+.35*cos(2*a+.6),face:.75,olho:[.6,0],mao:corre?[[34+88*cos(a),-112-26*cos(a)],[-2-88*cos(a),-112+26*cos(a)]]:[[24+58*cos(a),-84-10*abs(cos(a))],[-4-58*cos(a),-84-10*abs(cos(a))]],cotovelo:corre?[[-26,24],[-26,24]]:[[-10,10],[-10,10]],joelho:[corre?22:12,corre?22:12]}}
g.Boneco={boneco,passo,via,oval,tinta,ru,lim,mix,C,TINTA,semente:v=>sem=v,risco:v=>ris=v};
})(typeof window!=='undefined'?window:globalThis);
