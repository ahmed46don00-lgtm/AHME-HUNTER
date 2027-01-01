(() => {
  "use strict";
  const canvas=document.getElementById("game"),ctx=canvas.getContext("2d");
  const $=id=>document.getElementById(id),W=canvas.width,H=canvas.height;
  const keys=new Set(),touch=new Set();
  let player,platforms,coins,enemies,particles,world,last=0,started=false,audioOn=true,audioCtx=null;
  const gravity=.62,levelWidth=2520;
  const rand=(a,b)=>a+Math.random()*(b-a);
  function beep(freq=520,duration=.07,type="sine"){if(!audioOn)return;try{audioCtx??=new(window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.07,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch(e){}}
  function makeLevel(){
    platforms=[{x:0,y:470,w:590,h:70},{x:650,y:470,w:390,h:70},{x:1110,y:470,w:390,h:70},{x:1580,y:470,w:420,h:70},{x:2070,y:470,w:450,h:70},
      {x:210,y:375,w:135,h:18},{x:420,y:300,w:135,h:18},{x:700,y:375,w:130,h:18},{x:900,y:310,w:140,h:18},{x:1190,y:375,w:135,h:18},{x:1390,y:300,w:140,h:18},{x:1650,y:370,w:145,h:18},{x:1880,y:300,w:135,h:18},{x:2180,y:380,w:150,h:18}];
    coins=[[250,340],[460,265],[520,420],[735,340],[940,275],[990,420],[1230,340],[1435,265],[1460,420],[1690,335],[1930,265],[1990,420],[2225,345],[2300,420],[570,420],[1050,420],[1540,420],[2040,420]].map(([x,y])=>({x,y,taken:false,phase:rand(0,6)}));
    enemies=[{x:460,y:270,min:425,max:535,vx:1.4},{x:930,y:280,min:900,max:1000,vx:1.8},{x:1420,y:270,min:1395,max:1490,vx:1.6},{x:1900,y:270,min:1885,max:1970,vx:2}];
  }
  function reset(){
    player={x:55,y:405,w:34,h:48,vx:0,vy:0,ground:false,inv:0,face:1,walk:0};
    makeLevel();particles=[];world={camera:0,score:0,health:3,time:0,won:false,lost:false,level:1};updateHud();started=true;
  }
  function updateHud(){$("score").textContent=world.score+" / "+coins.length;$("health").textContent="❤".repeat(world.health);$("level").textContent=world.level;$("timer").textContent=fmt(world.time)}
  function fmt(t){return String(Math.floor(t/60)).padStart(2,"0")+":"+String(Math.floor(t%60)).padStart(2,"0")}
  function hit(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
  function burst(x,y,color,n=9){for(let i=0;i<n;i++)particles.push({x,y,vx:rand(-3,3),vy:rand(-4,1),life:rand(18,34),color,size:rand(3,6)})}
  function hurt(){if(player.inv>0)return;world.health--;player.inv=100;player.vy=-7;player.vx=-player.face*4;burst(player.x+17,player.y+20,"#ff6b79",12);beep(150,.2,"sawtooth");if(world.health<=0)finish(false);updateHud()}
  function finish(win){world.won=win;world.lost=!win;$("panel-title").textContent=win?"YOU DID IT, HERO!":"TRY AGAIN, HERO!";$("panel-copy").textContent=win?"Every coin collected? You are a legend. Your time: "+fmt(world.time):"The adventure is not over. Give it another try!";$("play").textContent=win?"PLAY AGAIN":"TRY AGAIN";$("overlay").classList.remove("hidden");beep(win?760:120,.3,win?"triangle":"sawtooth")}
  function input(name){return keys.has(name)||touch.has(name)}
  window.addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(["arrowleft","arrowright","arrowup"," ","arrowdown"].includes(k))e.preventDefault();keys.add(k);if(!started&&(k==="enter"||k===" "))begin()});
  window.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
  window.addEventListener("blur",()=>{keys.clear();touch.clear()});
  document.querySelectorAll("[data-key]").forEach(btn=>{const k=btn.dataset.key;const down=e=>{e.preventDefault();touch.add(k)};const up=e=>{e.preventDefault();touch.delete(k)};btn.addEventListener("pointerdown",down);btn.addEventListener("pointerup",up);btn.addEventListener("pointercancel",up);btn.addEventListener("pointerleave",up)});
  function begin(){reset();$("overlay").classList.add("hidden");last=performance.now();beep(600,.08)}
  $("play").addEventListener("click",begin);
  $("sound").addEventListener("click",()=>{audioOn=!audioOn;$("sound").textContent=audioOn?"🔊 SOUND ON":"🔇 SOUND OFF";if(audioOn)beep()});
  function update(dt){
    if(!started||world.won||world.lost)return;
    world.time+=dt/1000;
    const left=input("arrowleft")||input("a")||input("left"),right=input("arrowright")||input("d")||input("right"),jump=input(" ")||input("arrowup")||input("w")||input("jump");
    const dir=(right?1:0)-(left?1:0);player.vx=dir*4.5;if(dir)player.face=dir;player.walk+=Math.abs(player.vx)*.07;
    if(jump&&player.ground){player.vy=-13;player.ground=false;beep(390,.07)}
    player.x+=player.vx;player.vy=Math.min(player.vy+gravity,14);const oldBottom=player.y+player.h;player.y+=player.vy;player.ground=false;
    for(const p of platforms){if(player.x+player.w>p.x&&player.x<p.x+p.w&&oldBottom<=p.y+8&&player.y+player.h>=p.y&&player.vy>=0){player.y=p.y-player.h;player.vy=0;player.ground=true}}
    player.x=Math.max(0,Math.min(levelWidth-player.w,player.x));if(player.inv>0)player.inv--;
    for(const c of coins){c.phase+=.09;if(!c.taken&&hit(player,{x:c.x-12,y:c.y-12,w:24,h:24})){c.taken=true;world.score++;burst(c.x,c.y,"#ffdf59",8);beep(720+world.score*18,.08);updateHud()}}
    for(const en of enemies){if(en.dead)continue;en.x+=en.vx;if(en.x<en.min||en.x>en.max)en.vx*=-1;if(hit(player,en)){if(player.vy>1&&player.y+player.h-en.y<22){en.dead=true;player.vy=-9;world.score+=2;burst(en.x+14,en.y+12,"#ff8b63",14);beep(260,.1,"square");updateHud()}else hurt()}}
    for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.life--}particles=particles.filter(p=>p.life>0);
    if(player.y>H+100)hurt(),player.y=350;
    if(player.x>2390){finish(true)}
    world.camera=Math.max(0,Math.min(levelWidth-W,player.x-W*.38));
    updateHud();
  }
  function rounded(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()}
  function drawCloud(x,y,s=1){ctx.fillStyle="#ffffffb9";ctx.beginPath();ctx.arc(x,y,23*s,0,7);ctx.arc(x+24*s,y-10*s,28*s,0,7);ctx.arc(x+52*s,y,20*s,0,7);ctx.fill()}
  function draw(){
    const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#65c8ff");sky.addColorStop(.7,"#b5edff");sky.addColorStop(1,"#e9fbff");ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    for(let i=0;i<8;i++){const x=((i*260-world.camera*.22)%(W+180)+W+180)%(W+180)-70;drawCloud(x,75+(i%3)*55,.75+(i%2)*.25)}
    ctx.fillStyle="#75c995";for(let i=0;i<9;i++){const x=i*300-world.camera*.42;ctx.beginPath();ctx.moveTo(x,470);ctx.lineTo(x+145,235+(i%3)*35);ctx.lineTo(x+300,470);ctx.fill()}
    ctx.save();ctx.translate(-world.camera,0);
    for(const p of platforms){rounded(p.x,p.y,p.w,p.h,8,"#85502f");rounded(p.x,p.y,p.w,13,6,"#40bd69");ctx.fillStyle="#a76b3e";for(let x=p.x+18;x<p.x+p.w-10;x+=35)ctx.fillRect(x,p.y+24,17,4);for(let x=p.x+10;x<p.x+p.w;x+=45){ctx.fillStyle="#269d56";ctx.fillRect(x,p.y-5,5,9)}}
    for(const c of coins){if(c.taken)continue;const squash=Math.abs(Math.sin(c.phase))*.35;ctx.save();ctx.translate(c.x,c.y);ctx.scale(1-squash,1);ctx.fillStyle="#ffb91f";ctx.beginPath();ctx.arc(0,0,12,0,7);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle="#fff078";ctx.stroke();ctx.fillStyle="#fff4b5";ctx.fillRect(-2,-7,4,14);ctx.restore()}
    for(const en of enemies){if(en.dead)continue;ctx.save();ctx.translate(en.x,en.y);rounded(0,5,31,28,9,"#e94c5c");ctx.fillStyle="#fff";ctx.fillRect(6,12,7,8);ctx.fillRect(19,12,7,8);ctx.fillStyle="#26324d";ctx.fillRect(9,15,3,4);ctx.fillRect(21,15,3,4);ctx.strokeStyle="#8d253e";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(7,31);ctx.lineTo(2,36);ctx.moveTo(24,31);ctx.lineTo(29,36);ctx.stroke();ctx.restore()}
    // finish gate
    rounded(2410,365,13,105,4,"#e9f3ff");ctx.fillStyle="#ffd34e";ctx.beginPath();ctx.moveTo(2423,366);ctx.lineTo(2480,386);ctx.lineTo(2423,408);ctx.fill();
    // hero with a tiny running animation
    ctx.save();if(player.inv>0&&Math.floor(player.inv/6)%2===0)ctx.globalAlpha=.35;ctx.translate(player.x+17,player.y+24);if(player.face<0)ctx.scale(-1,1);const bob=player.ground?Math.sin(player.walk)*2:0;ctx.translate(0,bob);
    rounded(-15,-16,30,35,10,"#3268ee");rounded(-13,-26,26,20,8,"#ffcb9c");rounded(-16,-31,32,10,5,"#243c83");ctx.fillStyle="#fff";ctx.fillRect(-7,-20,5,6);ctx.fillRect(5,-20,5,6);ctx.fillStyle="#1b2a50";ctx.fillRect(-5,-18,2,3);ctx.fillRect(7,-18,2,3);ctx.fillStyle="#e84d61";ctx.fillRect(-11,15,9,7);ctx.fillRect(4,15,9,7);ctx.restore();
    for(const p of particles){ctx.globalAlpha=Math.max(0,p.life/34);ctx.fillStyle=p.color;ctx.fillRect(p.x,p.y,p.size,p.size)}ctx.globalAlpha=1;
    ctx.restore();
    if(!world.won&&!world.lost){ctx.fillStyle="#17365b99";ctx.font="900 12px Nunito";ctx.fillText("KEEP GOING!",18,25)}
  }
  function loop(now){const dt=Math.min(32,now-(last||now));last=now;update(dt);draw();requestAnimationFrame(loop)}
  $("overlay").classList.remove("hidden");requestAnimationFrame(loop);
})();