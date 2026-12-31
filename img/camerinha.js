/* Mascote do TanTools Animate: uma câmera antiga, prateada, desenhada quadro a quadro. Camerinha.pinta(ctx, quadro, {x,y}) em uma folha de 1000 x 1000. */
const Camerinha=(()=>{const T='#2b1626',CICLO=72,L=10;
const {sin,cos,PI,max,min,abs}=Math;
function pinta(c,q,olha={x:0,y:0}){const n=((q%CICLO)+CICLO)%CICLO,pose=n>=50,k=pose?(n-50)/22:0;   // corre, pula e tira uma foto
const a=n/8*PI*2,pulo=pose?sin(min(1,k*1.9)*PI)*85*(k<.53?1:0):0,quica=pose?0:abs(sin(a))*26,flash=pose&&n>=56&&n<=59?1-(n-56)/4:0,pisca=pose?n>=55&&n<=63:n%31===12||n%31===13;
const amassa=pose?(n===50||n===62?.07:n===51||n===63?.035:0):(1-abs(sin(a)))*.035,cx=500,cy=505-quica-pulo,gira=pose?-.05*sin(k*PI):.045+sin(a*2)*.018;
const g=(x0,y0,x1,y1,...s)=>{const r=c.createLinearGradient(x0,y0,x1,y1);s.forEach((v,i)=>r.addColorStop(v[0],v[1]));return r},rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)},risca=(w=L)=>{c.lineWidth=w;c.strokeStyle=T;c.stroke()},disco=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7)};
const prata=(y0,y1)=>g(0,y0,0,y1,[0,'#ffffff'],[.3,'#dfe3ea'],[.62,'#a9b0bd'],[.8,'#d3d8e0'],[1,'#8f96a5']);
c.save();c.translate(500,936);c.scale(.94,.94);c.translate(-500,-936);c.lineJoin=c.lineCap='round';
c.fillStyle='#2b162633';c.beginPath();c.ellipse(500,936,210-pulo*.7,20-pulo*.06,0,0,7);c.fill();
const muda=(x,y)=>{const s=sin(gira),o=cos(gira);return[cx+x*o-y*s,cy+x*s+y*o]};
const tubo=(p,m,f,w=30,tinta='#4a2a47')=>{for(const[cor,l]of[[T,w+L*1.6],[tinta,w-4]]){c.beginPath();c.moveTo(...p);c.quadraticCurveTo(...m,...f);c.lineWidth=l;c.strokeStyle=cor;c.stroke()}};
/* passada: o pé pousa na frente, desliza para trás no chão e volta pelo ar, com o joelho para a frente */
const abre=pose?min(1,(n-49)/2,(72-n)/2):0;
const perna=(lado,f)=>{const longe=lado<0&&!pose,p=muda(lado*(26+66*abre),150);let px,py,r,jx,jy;
 if(pose){px=500+lado*(pulo>10?150:112);py=905-pulo*1.05;r=pulo>10?lado*.35:0;jx=(p[0]+px)/2+lado*46;jy=(p[1]+py)/2-10}
 else{const u=((f/PI/2)%1+1)%1,PASSO=150,meio=500+lado*8;
  if(u<.5){const t=u*2;px=meio+PASSO*(1-2*t);py=905;r=t<.13?-.32:t>.72?(t-.72)*1.9:0;if(r>0)py-=r*42;jx=(p[0]+px)/2+20;jy=(p[1]+py)/2}
  else{const t=u*2-1,e=t*t*(3-2*t);px=meio-PASSO+PASSO*2*e;py=905-sin(t*PI)*128-(1-t)*22;r=.85*(1-t)-.38*t;jx=(p[0]+px)/2+34+sin(t*PI)*78;jy=(p[1]+py)/2-sin(t*PI)*26}}
 tubo(p,[jx,jy],[px-4,py-24],30,longe?'#36203a':'#4a2a47');
 c.save();c.translate(px,py);c.rotate(r);c.beginPath();c.moveTo(-40,-34);c.quadraticCurveTo(2,-48,22,-30);c.quadraticCurveTo(78,-26,80,10);c.lineTo(-42,10);c.closePath();c.fillStyle=longe?'#96402f':'#c4533f';c.fill();risca();rr(-48,6,134,20,9);c.fillStyle=longe?'#d9cbb9':'#fff6e6';c.fill();risca(8);c.restore()};
const luva=(x,y,r,aberta)=>{c.save();c.translate(x,y);c.rotate(r);c.fillStyle='#fff';if(aberta)for(const d of[-.75,-.2,.35]){c.save();c.rotate(d);rr(-12,-64,24,52,12);c.fill();risca(8);c.restore()}disco(0,0,33);c.fill();risca();if(!aberta){c.beginPath();c.arc(4,2,15,-.6,2);risca(6)}else{disco(0,2,26);c.fill()}c.restore()};
const braco=(lado,f)=>{const p=muda(lado*272,40);if(pose&&k>.12){if(lado>0){const t=sin(n*1.3)*.16,m=muda(400,-150);tubo(p,muda(400,0),m,26);luva(...m,.3+t,true)}else{const m=muda(-330,-120);tubo(p,muda(-415,30),m,26);luva(...m,.2,false)}return}
 const o=cos(f),m=[p[0]+o*105+lado*24,p[1]+95-abs(o)*46];tubo(p,[p[0]+lado*46-o*36,p[1]+92],m,26);luva(...m,o*.5,false)};
/* alça de couro voando */
const v=sin(a*1.0)*20,A=muda(-262,-84),B=muda(-250,52);for(const[cor,l]of[[T,32],['#b4693f',15]]){c.beginPath();c.moveTo(...A);c.bezierCurveTo(A[0]-150,A[1]-90+v,A[0]-215,B[1]+20-v,B[0],B[1]);c.lineWidth=l;c.strokeStyle=cor;c.stroke()}
braco(-1,a+PI);perna(-1,a);perna(1,a+PI);
c.save();c.translate(cx,cy);c.rotate(gira);c.scale(1+amassa,1-amassa);
/* flash redondo antigo */
c.fillStyle=prata(-250,-160);rr(-206,-232,34,70,6);c.fill();risca();c.save();c.translate(-189,-268);disco(0,0,74);const pr=c.createRadialGradient(-18,-20,6,0,0,76);pr.addColorStop(0,'#fff');pr.addColorStop(.5,'#cfd5de');pr.addColorStop(1,'#8d94a3');c.fillStyle=pr;c.fill();risca();c.lineWidth=4;c.strokeStyle='#6c738466';for(let i=0;i<12;i++){const t=i*PI/6;c.beginPath();c.moveTo(cos(t)*32,sin(t)*32);c.lineTo(cos(t)*62,sin(t)*62);c.stroke()}disco(0,0,24);c.fillStyle=flash?'#fff':'#ffe2a3';c.fill();risca(8);c.restore();
/* botões de cima */
const botao=(x,w,h)=>{rr(x,-166-h,w,h+14,7);c.fillStyle=g(x,0,x+w,0,[0,'#f7f9fb'],[.4,'#c3c9d3'],[1,'#858c9b']);c.fill();risca(8);c.lineWidth=3;c.strokeStyle='#2b162688';for(let i=x+13;i<x+w-6;i+=11){c.beginPath();c.moveTo(i,-160-h);c.lineTo(i,-166);c.stroke()}};
botao(96,58,flash?14:30);botao(176,76,24);
/* visor saltado */
c.beginPath();c.moveTo(-104,-150);c.lineTo(-76,-212);c.quadraticCurveTo(-72,-222,-60,-222);c.lineTo(42,-222);c.quadraticCurveTo(54,-222,58,-212);c.lineTo(84,-150);c.closePath();c.fillStyle=prata(-222,-140);c.fill();risca();rr(-46,-204,74,34,7);c.fillStyle=g(0,-204,0,-170,[0,'#5a7f9b'],[1,'#22324a']);c.fill();risca(7);c.beginPath();c.moveTo(-34,-178);c.lineTo(-18,-197);c.lineWidth=5;c.strokeStyle='#ffffffaa';c.stroke();
/* corpo */
rr(-288,-160,576,330,52);c.fillStyle=prata(-160,170);c.fill();c.save();c.clip();
c.fillStyle='#3c2239';c.fillRect(-300,-78,600,196);c.fillStyle='#ffffff12';for(let y=-70,l=0;y<116;y+=13,l++)for(let x=-290+(l%2)*8;x<290;x+=16){c.beginPath();c.arc(x+sin(x*3+y)*2,y+cos(x+y*2)*2,2.6,0,7);c.fill()}
c.fillStyle='#ffffffb0';c.fillRect(-300,-146,600,9);c.fillStyle=T;c.fillRect(-300,-82,600,8);c.fillRect(-300,114,600,8);c.fillStyle='#2b162622';c.fillRect(-300,142,600,40);c.restore();rr(-288,-160,576,330,52);risca(12);
rr(-246,-130,62,30,7);c.fillStyle='#ffe2a3';c.fill();risca(7);disco(236,-116,12);c.fillStyle=pose&&n<56&&n%2?'#ffd34d':'#e4573f';c.fill();risca(6);for(const x of[-252,252]){disco(x,146,7);c.fillStyle='#747b8a';c.fill()}
/* lente: é o rosto */
const lx=6,ly=22;disco(lx,ly,176);c.fillStyle=g(-120,-150,130,190,[0,'#fff'],[.35,'#c9ced8'],[.6,'#8c93a2'],[.8,'#e6e9ee'],[1,'#7d8493']);c.fill();risca(12);
c.save();c.translate(lx,ly);c.rotate(q*.012);c.lineWidth=5;c.strokeStyle='#2b162699';for(let i=0;i<48;i++){const t=i*PI/24;c.beginPath();c.moveTo(cos(t)*158,sin(t)*158);c.lineTo(cos(t)*169,sin(t)*169);c.stroke()}c.restore();
disco(lx,ly,150);c.fillStyle='#d9dde4';c.fill();risca(6);disco(lx,ly,136);c.fillStyle=T;c.fill();const vd=c.createRadialGradient(lx-30,ly-44,14,lx,ly,128);vd.addColorStop(0,'#8fc3d1');vd.addColorStop(.5,'#47809a');vd.addColorStop(1,'#263f63');disco(lx,ly,124);c.fillStyle=vd;c.fill();
c.save();disco(lx,ly,124);c.clip();c.fillStyle='#ffb48a40';disco(lx+62,ly+88,90);c.fill();
const dx=olha.x*11,dy=olha.y*9;
for(const s of[-1,1]){const ex=lx+s*45+dx*.5,ey=ly-20+dy*.4,fecha=pisca&&(!pose||s>0);if(fecha){c.beginPath();c.arc(ex,ey+12,25,PI*1.12,PI*1.88);c.lineWidth=11;c.strokeStyle='#fff';c.stroke()}else{c.beginPath();c.ellipse(ex,ey,29,38,0,0,7);c.fillStyle='#fff';c.fill();c.beginPath();c.ellipse(ex+dx+(pose?0:4),ey+dy+2,16,22,0,0,7);c.fillStyle=T;c.fill();disco(ex+dx+9,ey+dy-7,6.5);c.fillStyle='#fff';c.fill()}
 c.fillStyle='#ff9d8a88';c.beginPath();c.ellipse(lx+s*85,ly+28,17,11,0,0,7);c.fill()}
const bx=lx+dx*.5,by=ly+37+dy*.3,ab=pose?30:22+abs(sin(a))*8;const boca=()=>{c.beginPath();c.moveTo(bx-36,by);c.quadraticCurveTo(bx,by+10,bx+36,by);c.quadraticCurveTo(bx+30,by+ab*1.6,bx,by+ab*1.6);c.quadraticCurveTo(bx-30,by+ab*1.6,bx-36,by);c.closePath()};boca();c.fillStyle='#571f35';c.fill();c.save();c.clip();c.fillStyle='#ff8a78';disco(bx+3,by+ab*1.6+4,20);c.fill();c.restore();boca();risca(6);
c.restore();
/* brilho do vidro */
c.lineWidth=12;c.strokeStyle='#ffffffc4';c.beginPath();c.arc(lx,ly,106,PI*1.13,PI*1.36);c.stroke();c.beginPath();c.arc(lx,ly,106,PI*1.42,PI*1.45);c.stroke();
if(flash){c.save();c.translate(-189,-268);c.globalAlpha=min(1,flash+.2);c.fillStyle='#fffbe0';c.beginPath();for(let i=0;i<24;i++){const t=i*PI/12+n,r=i%2?88:(140+(i%3)*20)*(.7+flash*.35);c.lineTo(cos(t)*r,sin(t)*r)}c.closePath();c.fill();c.restore()}
c.restore();
braco(1,a);c.restore()}
return{pinta,CICLO}})();
