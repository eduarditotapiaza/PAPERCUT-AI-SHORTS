import { Stage, grain, vignette, wash } from '../../src';

const W = 1080, H = 1920;
const C = {
  ink: '#11121a', night: '#101522', blue: '#1c2940', paper: '#d9c9a7',
  cream: '#f1e4c7', amber: '#d9a45b', red: '#a83e3e', shadow: 'rgba(0,0,0,.55)',
};
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a: number, b: number, t: number) => { const x = clamp((t-a)/(b-a)); return x*x*(3-2*x); };

function polygon(ctx: CanvasRenderingContext2D, pts: [number,number][], color: string, depth = 10) {
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = depth; ctx.shadowOffsetY = depth * .55;
  ctx.fillStyle = color; ctx.beginPath(); pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.closePath(); ctx.fill(); ctx.restore();
}
function rect(ctx: CanvasRenderingContext2D,x:number,y:number,w:number,h:number,color:string,r=0) {
  ctx.save(); ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=14;ctx.shadowOffsetY=8;ctx.fillStyle=color;
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.restore();
}
function text(ctx: CanvasRenderingContext2D,s:string,x:number,y:number,size:number,color:string,align:CanvasTextAlign='center',weight='700') {
  ctx.save();ctx.font=`${weight} ${size}px Georgia, serif`;ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.shadowColor='rgba(0,0,0,.8)';ctx.shadowBlur=10;ctx.fillStyle=color;ctx.fillText(s,x,y);ctx.restore();
}
function glow(ctx:CanvasRenderingContext2D,x:number,y:number,r:number,color:string,alpha=1){
  const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
}
function paperStars(ctx:CanvasRenderingContext2D,t:number){
  for(let i=0;i<55;i++){const x=(i*197+71)%W,y=(i*331+95)%1050;ctx.globalAlpha=.25+.45*((Math.sin(t*1.8+i)*.5)+.5);ctx.fillStyle='#f3dfb7';ctx.fillRect(x,y,3,3);}
  ctx.globalAlpha=1;
}
function phone(ctx:CanvasRenderingContext2D,x:number,y:number,scale:number,message:string,t:number){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  rect(ctx,-112,-218,224,436,'#080b12',30);rect(ctx,-98,-202,196,404,'#d9d6ce',23);
  rect(ctx,-83,-184,166,34,'#202b3b',10);text(ctx,'MENSAJES',0,-166,15,'#f0e4cc');
  rect(ctx,-79,-115,158,124,'#f6f0df',15);text(ctx,'NÚMERO',-62,-89,12,'#777','left','600');
  ctx.save();ctx.font='bold 17px Georgia';ctx.fillStyle='#24242a';ctx.textAlign='left';
  const words=message.split(' ');let line='',yy=-47;for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>132){ctx.fillText(line,-62,yy);line=word;yy+=24;}else line=test;}ctx.fillText(line,-62,yy);ctx.restore();
  text(ctx,'03:00',0,148,20,'#45454b');rect(ctx,-34,-212,68,5,'#34343b',3);
  glow(ctx,0,0,270,'#f7d28a',.16+.08*Math.sin(t*5));ctx.restore();
}
function daniel(ctx:CanvasRenderingContext2D,x:number,y:number,scale:number,t:number,turn=0){
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  const bob=Math.sin(t*2.4)*5;
  // torso and hoodie as layered cut paper
  polygon(ctx,[[-105,0],[-88,-145],[-48,-182],[45,-182],[88,-145],[112,0]],'#293747',18);
  polygon(ctx,[[-48,-180],[0,-140],[48,-180],[30,-72],[0,-40],[-30,-72]],'#3c5063',8);
  // neck, head and hair
  rect(ctx,-26,-222+bob,52,55,'#a97858',10);
  ctx.save();ctx.translate(0,-280+bob);ctx.rotate(turn);
  ctx.beginPath();ctx.ellipse(0,0,61,77,0,0,Math.PI*2);ctx.fillStyle='#b98260';ctx.shadowColor='#000';ctx.shadowBlur=12;ctx.fill();
  polygon(ctx,[[-62,-15],[-57,-72],[-18,-91],[36,-82],[63,-42],[48,-29],[14,-48],[-24,-40]],'#171923',8);
  ctx.fillStyle='#161820';ctx.fillRect(14,-2,8,5);ctx.restore();
  polygon(ctx,[[-95,-10],[-125,120],[-72,120],[-48,12]],'#202b3b',8);
  polygon(ctx,[[95,-10],[125,120],[72,120],[48,12]],'#202b3b',8);
  ctx.restore();
}
function subtitle(ctx:CanvasRenderingContext2D,line:string){
  rect(ctx,65,1590,950,170,'rgba(8,11,18,.88)',18);
  text(ctx,line,W/2,1675,38,'#f5e9d2','center','700');
}
function room(ctx:CanvasRenderingContext2D,t:number,flicker=1){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#111a2a');g.addColorStop(1,'#06080e');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  polygon(ctx,[[0,0],[W,0],[760,650],[320,650]],'#202c40',12);
  polygon(ctx,[[0,0],[320,650],[320,H],[0,H]],'#182235',10);
  polygon(ctx,[[W,0],[760,650],[760,H],[W,H]],'#111a29',10);
  polygon(ctx,[[320,650],[760,650],[W,H],[0,H]],'#252a34',14);
  for(let i=0;i<4;i++){const x=390+i*100;rect(ctx,x,740,45,560,'#101722',4);}
  rect(ctx,390,730,350,25,'#344054',4);rect(ctx,390,1270,350,20,'#344054',4);
  glow(ctx,540,670,520,'#d3a45f',.18*flicker);
  paperStars(ctx,t);
}
export class MensajeScene extends Stage {
  constructor(canvas:HTMLCanvasElement){super(canvas,{duration:35,width:W,height:H,fps:30,preroll:.1});this.paper.light={x:.45,y:.7};}
  protected update(_t:number,_dt:number):void{}
  protected draw(t:number,frame:number):void{
    const {ctx}=this;ctx.fillStyle=C.night;ctx.fillRect(0,0,W,H);
    const flicker=t>21.5?(.25+.75*Math.abs(Math.sin((t-21.5)*13))):1;
    if(t<5.5){
      const k=smooth(0,5.5,t);const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#111b30');sky.addColorStop(1,'#384052');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);paperStars(ctx,t);
      glow(ctx,820,330,240,'#d7c29b',.35);rect(ctx,130,850,820,750,'#3a3440',10);
      polygon(ctx,[[90,900],[540,570],[990,900]],'#272b3b',24);
      polygon(ctx,[[170,900],[540,640],[910,900]],'#49404a',10);
      for(let i=0;i<4;i++){rect(ctx,235+i*175,1040,105,150,'#101a2b',5);rect(ctx,246+i*175,1052,82,126,'#d0a66c',2);glow(ctx,285+i*175,1115,90,'#d7a25c',.15);}
      rect(ctx,0,1580,W,340,'#151923',2);
      text(ctx,'03:00 A. M.',W/2,290,42,'#e9d9bd');daniel(ctx,540,1510,.78,t);
      subtitle(ctx,'A las 3 de la mañana, Daniel recibió un mensaje.');
      if(t>3.5){phone(ctx,800,1260,.62,'No abras la puerta',t);}
      void k;
    } else if(t<11){
      room(ctx,t);glow(ctx,540,1170,460,'#f0bd72',.25);
      daniel(ctx,420,1500,1.1,t,-.1);phone(ctx,690,1150,1.08,'No abras la puerta',t);
      subtitle(ctx,'Solo decía: «No abras la puerta».');
    } else if(t<17.5){
      room(ctx,t);rect(ctx,430,570,250,680,'#070b13',5);rect(ctx,458,600,195,625,'#172235',2);
      polygon(ctx,[[0,0],[300,0],[420,1920],[0,1920]],'#0c1422',10);
      glow(ctx,545,830,400,'#b98a50',.12);
      daniel(ctx,270,1500,1.15,t,.25*smooth(11,16,t));
      subtitle(ctx,'Daniel miró hacia el pasillo. No había nadie.');
    } else if(t<22){
      room(ctx,t);daniel(ctx,310,1500,1.02,t,.12);
      phone(ctx,700,1160,1.05,'Ya estoy dentro',t);
      glow(ctx,700,1160,330,'#f5c66d',.3);
      subtitle(ctx,'Entonces llegó otro mensaje: «Ya estoy dentro».');
    } else if(t<28){
      room(ctx,t,flicker);daniel(ctx,410,1500,1.12,t,.35*Math.sin(t*1.2));
      glow(ctx,540,650,700,'#f1d39b',.24*flicker);
      if(t>24){rect(ctx,0,0,W,H,'rgba(0,0,0,.22)',0);}
      subtitle(ctx,t<25?'La luz comenzó a parpadear.':'Daniel escuchó tres golpes detrás de él.');
      for(let i=0;i<3;i++){const a=t-(25.4+i*.65);if(a>0&&a<.28){ctx.save();ctx.globalAlpha=1-a/.28;ctx.strokeStyle='#d8b47b';ctx.lineWidth=12;ctx.beginPath();ctx.arc(535,950,110+a*190,0,Math.PI*2);ctx.stroke();ctx.restore();}}
    } else {
      room(ctx,t,.35);daniel(ctx,400,1510,1.12,t,.55);
      glow(ctx,540,1170,620,'#e7bd73',.22);
      phone(ctx,540,1120,1.45,'No mires atrás',t);
      rect(ctx,65,1510,950,190,'rgba(8,11,18,.9)',18);
      text(ctx,'NO MIRES ATRÁS',W/2,1600,54,'#f2d7a5');
      text(ctx,'¿Y TÚ… TE DARÍAS LA VUELTA?',W/2,1775,25,'#d6c7aa');
    }
    // A subtle push-in gives every paper layer a cinematic sense of depth.
    ctx.save();ctx.globalAlpha=.06;ctx.fillStyle='#f4e6c9';for(let i=0;i<70;i++){const x=(i*157+frame*3)%W,y=(i*293+frame*2)%H;ctx.fillRect(x,y,2,2);}ctx.restore();
    vignette(ctx,[4,6,12],.42);grain(ctx,frame,.07);
    if(t<.5)wash(ctx,'#000',1-t*2);
  }
}
