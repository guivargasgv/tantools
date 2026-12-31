// O personagem em 2D, desenhado por código com cara de feito à mão.
(function(g){
const PI=Math.PI,{sin,cos,abs,min,max,sqrt,floor}=Math,lim=(v,a=0,b=1)=>max(a,min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const TINTA='#17120f',C={perna:'#417d8b',pele:'#4f97a6',bota:'#f0b429',botaS:'#b9821a',corpo:'#5fa9b5',corpoS:'#3f8291',barriga:'#f4e2bd',asa:'#e8641f',asaS:'#b9440f',ponta:'#f7c437',luva:'#fff7e6',boch:'#f28fa8',boca:'#5b1420',ling:'#ef6b7f',boina:'#c62f1f'};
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
// O mascote: um besouro desenhista, de quatro braços. Criado para este projeto. Aceita as mesmas poses do mascote do TanTools.
function boneco(x,p){
  const s=p.s||1,o={l:p.linha||7,so:p.so},sq=p.sq??1,alt=p.alt??150,inc=p.inc||0,fc=p.face||0,so=p.so;sem=p.sem??0;
  const lad=lim((fc-.45)/.3),rot=(p.rot||0),W=80/sqrt(sq),H=98*sq;
  x.save();x.translate(p.x||0,p.y||0);x.scale(s*(p.lado||1),s);
  const cab=(a,b)=>[a*cos(rot)-b*sin(rot)+(p.tx||0),-alt+a*sin(rot)+b*cos(rot)];
  const pinta=(c,l=o.l)=>{if(!so){x.fillStyle=c;x.fill()}tinta(x,l)};
  const pe=p.pe||[[-34,0],[34,0]],pta=p.ponta||[0,0],mao=p.mao||[[-98,-98],[98,-98]];
  const perna=i=>{const q=cab(i?mix(32,10,lad):mix(-32,-10,lad),H-14),d=pe[i],lg=!i&&lad>.5,r=pta[i],G=(a,b)=>[d[0]+4+a*cos(r)-b*sin(r),d[1]-14+a*sin(r)+b*cos(r)];
    membro(x,q,[d[0],d[1]-24],[p.joelho?.[i]??10,-4],11,lg?'#2f5e6b':C.pele,o);
    via(x,[G(-19,10),G(-20,-10),G(-10,-22),G(8,-19),G(22,-11),G(40,-6),G(43,8),G(38,13),G(-14,14)],true,.7,i+3);pinta(lg?C.botaS:C.bota);
    if(!so){x.beginPath();x.moveTo(...G(-20,4));x.lineTo(...G(42,5));tinta(x,o.l*.7)}};
  const mitem=(d,e,ab,r=16)=>{ // luva de desenho antigo
    if(ab){for(const g of[-.7,-.05,.55]){const u=g*e+.1,a=[d[0]+sin(u)*10,d[1]-cos(u)*10],b=[d[0]+sin(u)*r*1.75,d[1]-cos(u)*r*1.75];x.beginPath();x.moveTo(...a);x.lineTo(...b);tinta(x,11+o.l*1.7);if(!so){x.beginPath();x.moveTo(...a);x.lineTo(...b);tinta(x,11,C.luva)}}}
    via(x,oval(d[0],d[1],r,r*.95),true,.7,d[0]);pinta(C.luva);if(!ab){for(const g of[-5,3]){x.beginPath();x.moveTo(d[0]+g,d[1]-r*.65);x.lineTo(d[0]+g+1,d[1]-r*.05);tinta(x,o.l*.5)}}};
  const braco=i=>{const e=i?1:-1,q=cab(mix(e*(W-10),i?-20:40,lad),mix(-2,44,lad)*sq),d=[mao[i][0],mao[i][1]+22*lad],sob=d[1]<q[1];membro(x,q,d,p.cotovelo?.[i]&&!lad?p.cotovelo[i]:[e*mix(16,12,lad),sob&&!lad?14:22],10,C.pele,o);mitem(d,e,sob&&d[1]<q[1]-50)};
  // os bracinhos de baixo seguem os de cima com atraso, ou vão para onde a cena mandar
  const bmao=p.mao2||[0,1].map(i=>{const e=i?1:-1,d=mao[i],q=cab(mix(e*W*.9,i?8:52,lad),mix(34,66,lad)*sq);return[q[0]+e*24*(1-lad)+(d[0]-q[0])*.18,q[1]+16+(d[1]+98)*.12]});
  const bracinho=i=>{const e=i?1:-1,q=cab(mix(e*(W-6),i?8:52,lad),mix(32,64,lad)*sq);membro(x,q,bmao[i],[e*8,12],8,C.pele,o);mitem(bmao[i],e,0,11)};
  if(!p.semBraco){bracinho(0);braco(0)}if(lad>.5||fc>=0){perna(0);perna(1)}else{perna(1);perna(0)}
  x.save();x.translate(p.tx||0,-alt);x.rotate(rot);const mx0=inc*24;
  // antenas: molas que balançam com o corpo
  for(const e of[-1,1]){const v=(p.cab||0)*16,a=[e*22+fc*10+mx0,-H+12],b=[e*46+fc*12+mx0*1.4+v,-H-38],c=[e*78+fc*10+mx0*1.6+v*1.6,-H-52+abs(v)*.3];via(x,[a,b,c],false,.5,e+80);tinta(x,6+o.l*(so?.2:.6));via(x,oval(c[0]+e*6,c[1]+4,12,12,0,8),true,.6,e+84);pinta(p.clarao?'#fff6b0':C.ponta);
    if(p.clarao&&!so){x.globalAlpha=.35*p.clarao;x.fillStyle='#ffe066';x.beginPath();x.arc(c[0]+e*6,c[1]+4,34,0,7);x.fill();x.globalAlpha=1}}
  // asas duras (élitros), atrás do corpo, abrem quando ele voa
  const as=p.asa||0;for(const e of[-1,1]){x.save();x.translate(e*20+mx0*.6-fc*20,-H*.42);x.rotate(e*(-.1-as*1.15));via(x,[[0,-22],[e*46,-14],[e*78,34],[e*72,96],[e*36,128*sq],[e*2,112*sq]],true,1,e+90);pinta(C.asa);
    if(!so){x.save();x.clip();x.fillStyle=C.asaS;x.beginPath();x.ellipse(e*20,110,64,44,0,0,7);x.fill();x.fillStyle=TINTA;for(const[a,b,r]of[[56,18,11],[62,66,13],[34,100,10]]){x.beginPath();x.ellipse(e*a,b,r,r*1.15,0,0,7);x.fill()}x.restore();via(x,[[0,-22],[e*46,-14],[e*78,34],[e*72,96],[e*36,128*sq],[e*2,112*sq]],true,1,e+90);tinta(x,o.l)}x.restore()}
  // corpo
  const pts=[];for(let i=0;i<20;i++){const t=i/20*2*PI,q=-cos(t),l=1-.2*(q*.55+.2*q*q);pts.push([sin(t)*W*l+inc*(q+.9)*26,-q*H])}
  const corpo=()=>via(x,pts,true,1,1);corpo();if(!so){x.fillStyle=C.corpo;x.fill();x.save();x.clip();x.fillStyle=C.corpoS;x.beginPath();x.ellipse(-W*1.05,H*.3,W*.62,H*1.3,.12,0,7);x.fill();
    x.fillStyle=C.barriga;x.beginPath();x.ellipse(fc*12+mx0*.2,H*.72,W*.66,H*.44,0,0,7);x.fill();x.strokeStyle=TINTA;x.lineWidth=o.l*.55;for(const b of[.56,.78]){x.beginPath();x.moveTo(-W*.5+fc*12,H*b);x.quadraticCurveTo(fc*12,H*(b+.09),W*.5+fc*12,H*b);x.stroke()}
    // hachura de pena
    x.lineWidth=o.l*.42;for(let i=0;i<7;i++){const y=-H*.1+i*H*.13;x.beginPath();x.moveTo(-W*1.02,y);x.quadraticCurveTo(-W*.86,y+5,-W*(.66-.03*i),y+1);x.stroke()}x.restore();corpo()}tinta(x,o.l*1.2);
  // rosto
  const ex=fc*24+inc*20,ey=-H*.3,[ox,oy]=p.olho||[0,0],ab=p.abre??1,fl=o.l;
  for(const d of[-1,1]){const cx=ex+d*27*(1-abs(fc)*.14),a=26*(d*fc>0?.86:1),b=32*(p.arreg||1);
    if(!so){via(x,oval(ex+d*50*(d*fc>0?.8:1),ey+38,11,7),true,.5,d);x.fillStyle=C.boch;x.fill()}
    if(ab<.12){x.beginPath();const c=p.feliz?-1:1;x.moveTo(cx-20,ey+4);x.quadraticCurveTo(cx,ey+4+c*18,cx+20,ey+4);tinta(x,fl*1.15);continue}
    via(x,oval(cx,ey,a,b),true,.7,d+20);if(!so){x.fillStyle='#fffaf0';x.fill()}x.save();x.clip();
    if(so){x.beginPath();x.ellipse(cx+ox*9,ey+oy*12,10,14,0,0,7);tinta(x,fl*.7)}
    else{x.fillStyle=TINTA;x.beginPath();if(p.estrela){for(let i=0;i<10;i++){const r=i%2?8:18,t=i/10*2*PI-PI/2+(p.gira||0);x.lineTo(cx+ox*9+r*cos(t),ey+oy*11+r*sin(t))}x.fillStyle='#e8391f';x.fill()}
      else{/* pupila em fatia de torta, dos desenhos antigos */const px=cx+ox*10,py=ey+oy*13;x.moveTo(px,py);x.ellipse(px,py,12.5,18,0,-.15*PI,1.6*PI);x.closePath();x.fill()}
      const pal=(1-ab)*66;if(pal>1){x.fillStyle=C.corpoS;x.fillRect(cx-40,ey-b,80,pal);x.beginPath();x.moveTo(cx-34,ey-b+pal);x.lineTo(cx+34,ey-b+pal);tinta(x,fl)}}
    x.restore();via(x,oval(cx,ey,a,b),true,.7,d+20);tinta(x,fl*.9);
    if(p.sobr!=null){const k=p.sobr,al=min(p.alca||0,10);x.beginPath();x.moveTo(cx-18,ey-41-al-k*9*-d);x.quadraticCurveTo(cx,ey-50-al,cx+18,ey-41-al-k*9*d);tinta(x,fl*1.3)}}
  const bo=p.boca??.6,mx=ex*1.05,my=ey+42;
  if(p.oval){via(x,oval(mx,my+12,8+8*bo,6+13*bo),true,.6,40);pinta(C.boca,fl*.9)}
  else if(p.triste){x.beginPath();x.moveTo(mx-20,my+18);x.quadraticCurveTo(mx,my,mx+20,my+18);tinta(x,fl*1.1)}
  else if(bo<.1){x.beginPath();x.moveTo(mx-24,my);x.quadraticCurveTo(mx,my+20,mx+24,my);tinta(x,fl*1.1)}
  else{const w=22+12*bo,h=8+28*bo,Q=()=>{x.beginPath();x.moveTo(mx-w,my-2);x.quadraticCurveTo(mx,my+6,mx+w,my-2);x.bezierCurveTo(mx+w,my+h*1.25,mx-w,my+h*1.25,mx-w,my-2);x.closePath()};Q();if(!so){x.fillStyle=C.boca;x.fill();x.save();x.clip();x.fillStyle=C.ling;x.beginPath();x.ellipse(mx+3,my+h*1.02,w*.6,h*.4,0,0,7);x.fill();x.fillStyle='#fffaf0';x.fillRect(mx-w*.42,my-4,w*.4,10+5*bo);x.fillRect(mx+w*.04,my-4,w*.4,10+5*bo);x.strokeStyle=TINTA;x.lineWidth=fl*.5;x.strokeRect(mx-w*.42,my-6,w*.4,12+5*bo);x.strokeRect(mx+w*.04,my-6,w*.4,12+5*bo);x.restore();Q()}tinta(x,fl*.9)}
  if(p.boina){x.save();x.translate(4+mx0,-H+4);x.rotate(-.14+inc*.3);via(x,[[-56,12],[-64,-12],[-30,-36],[24,-38],[62,-18],[54,10],[0,16]],true,.9,50);pinta(C.boina);x.beginPath();x.moveTo(0,-37);x.lineTo(6,-52);tinta(x,o.l*1.6);x.restore()}
  x.restore();
  if(!p.semBraco){bracinho(1);braco(1)}p.depois&&p.depois(x,{mao,mao2:bmao});
  x.restore()}
// caminhada e corrida: f em voltas do ciclo
function passo(f,corre){const a=f*2*PI,L=corre?72:46,pe=[],pt=[];for(const s of[0,.5]){const u=((f+s)%1+1)%1;if(!corre?u<.5:u<.36){const q=corre?u/.36:u*2;pe.push([mix(L,-L,q)-6,0]);pt.push(q<.2?-.35*(1-q/.2):q>.75?.5*(q-.75)*4:0)}else{const q=corre?(u-.36)/.64:(u-.5)*2,e=q*q*(3-2*q);pe.push([mix(-L,L,e)-6,-sin(PI*q)*(corre?66*(1-.35*q):34)]);pt.push(mix(corre?1.25:.55,-.35,e))}}
  const b=corre?abs(sin(a+.5)):abs(sin(a)),bz=corre?62:40;return{pe,ponta:pt,alt:(corre?146:142)+(corre?20:10)*b,sq:(corre?.94:.96)+(corre?.11:.06)*b,inc:corre?.55:.12,rot:corre?.16:.03,cab:(corre?-1.5:-.45)+.35*cos(2*a+.6),face:.75,olho:[.6,0],mao:corre?[[34+88*cos(a),-112-26*cos(a)],[-2-88*cos(a),-112+26*cos(a)]]:[[24+58*cos(a),-84-10*abs(cos(a))],[-4-58*cos(a),-84-10*abs(cos(a))]],cotovelo:corre?[[-26,24],[-26,24]]:[[-10,10],[-10,10]],joelho:[corre?22:12,corre?22:12]}}
// letreiro de desenho antigo: letras gordas, tinta grossa, sombra em bloco e balanço
function letreiro(x,txt,cx,cy,tam,o={}){const {cor='#f0b429',cor2='#e8641f',sombra='#17120f',bloco='#2f6d7c',arco=0,larg=0,ap=null,t=0,fonte='"Rockwell"'}=o;x.save();x.font=`700 ${tam}px ${fonte},Georgia,serif`;x.textBaseline='alphabetic';x.textAlign='center';x.lineJoin='round';x.letterSpacing='0px';
  const L=[...txt],w=L.map(c=>x.measureText(c).width+tam*.085),tot=w.reduce((a,b)=>a+b,0),k=larg?Math.min(1,larg/tot):1;x.translate(cx,cy);x.scale(k,k);let a=-tot/2;const P=L.map((c,i)=>{const X=a+w[i]/2;a+=w[i];const u=X/(tot/2||1),e=ap?ap(i,L.length):1;return{c,X,Y:arco*u*u-(1-0)*0+(ru(i,3)-.5)*tam*.06,r:arco*u*2/(tot/2||1)*.9+(ru(i,7)-.5)*.09+sin(t*2+i)*.012,s:(1+(ru(i,11)-.5)*.09)*e}});
  const cada=f=>{for(const q of P){if(q.s<=.01||q.c===' ')continue;x.save();x.translate(q.X,q.Y);x.rotate(q.r);x.scale(q.s,q.s);f(q);x.restore()}};
  const ex=tam*.075,ey=tam*.095;x.strokeStyle=sombra;x.lineWidth=tam*.2;cada(q=>{for(const u of[0,.5,1]){x.strokeText(q.c,ex*u,ey*u)}});x.strokeStyle=x.fillStyle=bloco;x.lineWidth=tam*.075;cada(q=>{for(const u of[1,.75,.5]){x.strokeText(q.c,ex*u,ey*u);x.fillText(q.c,ex*u,ey*u)}});
  x.strokeStyle=sombra;x.lineWidth=tam*.13;cada(q=>x.strokeText(q.c,0,0));const g=x.createLinearGradient(0,-tam*.75,0,tam*.06);g.addColorStop(0,cor);g.addColorStop(.52,cor);g.addColorStop(.53,cor2);g.addColorStop(1,cor2);x.fillStyle=x.strokeStyle=g;x.lineWidth=tam*.03;cada(q=>{x.strokeText(q.c,0,0);x.fillText(q.c,0,0)});x.restore();return tot*k}
// raios de sol e papel envelhecido
function raios(x,cx,cy,R,a,b,n=14,g=0){x.fillStyle=a;x.fillRect(cx-R,cy-R,R*2,R*2);x.fillStyle=b;for(let i=0;i<n;i++){const t=g+i/n*2*PI;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R*1.5,t,t+PI/n);x.fill()}}
g.Boneco={boneco,letreiro,raios,passo,via,oval,tinta,ru,lim,mix,C,TINTA,semente:v=>sem=v,risco:v=>ris=v};
})(typeof window!=='undefined'?window:globalThis);
