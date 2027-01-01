(() => {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const statusEl = document.getElementById("status");
  const keys = new Set();
  const world = { gravity: 0.62, ground: 438, camera: 0, won: false, lost: false, score: 0 };
  const platforms = [
    {x:0,y:438,w:900,h:62}, {x:180,y:350,w:130,h:18},
    {x:390,y:285,w:130,h:18}, {x:610,y:350,w:130,h:18},
    {x:820,y:290,w:140,h:18}, {x:1050,y:365,w:170,h:18},
    {x:1300,y:300,w:150,h:18}, {x:1540,y:438,w:500,h:62}
  ];
  let player, coins, enemies;
  function reset() {
    player = {x:55,y:360,w:30,h:42,vx:0,vy:0,onGround:false};
    coins = [ [225,315],[435,250],[655,315],[870,255],[1110,330],[1360,265],[1600,395],[1710,395] ].map(([x,y])=>({x,y,taken:false}));
    enemies = [{x:480,y:252,w:28,h:30,min:400,max:500,vx:1.4},{x:1110,y:332,w:28,h:30,min:1060,max:1190,vx:1.7},{x:1640,y:405,w:28,h:30,min:1580,max:1770,vx:1.8}];
    world.camera=0; world.won=false; world.lost=false; world.score=0; updateHud();
  }
  function updateHud(){ scoreEl.textContent = "Coins: " + world.score + " / " + coins.length; }
  function overlap(a,b){ return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y; }
  window.addEventListener("keydown", e => { if(["ArrowLeft","ArrowRight","ArrowUp"," ","ArrowDown"].includes(e.key)) e.preventDefault(); keys.add(e.key.toLowerCase()); });
  window.addEventListener("keyup", e => keys.delete(e.key.toLowerCase()));
  document.getElementById("restart").addEventListener("click", reset);
  function update(){
    if(world.won || world.lost) return;
    const left=keys.has("arrowleft")||keys.has("a"), right=keys.has("arrowright")||keys.has("d");
    player.vx = (right?4.3:0) - (left?4.3:0);
    if((keys.has(" ")||keys.has("arrowup")||keys.has("w")) && player.onGround){ player.vy=-12.5; player.onGround=false; }
    player.x += player.vx;
    player.vy += world.gravity; player.y += player.vy; player.onGround=false;
    for(const p of platforms){
      if(player.x < p.x+p.w && player.x+player.w > p.x && player.y+player.h >= p.y && player.y+player.h-player.vy <= p.y+8 && player.vy>=0){
        player.y=p.y-player.h; player.vy=0; player.onGround=true;
      }
    }
    player.x=Math.max(0,Math.min(1990,player.x));
    for(const c of coins){ if(!c.taken && overlap(player,{x:c.x-11,y:c.y-11,w:22,h:22})){c.taken=true;world.score++;updateHud();} }
    for(const en of enemies){
      en.x+=en.vx; if(en.x<en.min||en.x>en.max) en.vx*=-1;
      if(overlap(player,en)){world.lost=true;statusEl.textContent="Game over! Press Restart."; }
    }
    if(player.y>560){world.lost=true;statusEl.textContent="You fell! Press Restart."; }
    if(player.x>1900){world.won=true;statusEl.textContent="You win! Great adventure!"; }
    world.camera=Math.max(0,Math.min(1100,player.x-260));
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const sky=ctx.createLinearGradient(0,0,0,500);sky.addColorStop(0,"#79d5ff");sky.addColorStop(1,"#e0f8ff");ctx.fillStyle=sky;ctx.fillRect(0,0,900,500);
    ctx.save();ctx.translate(-world.camera,0);
    for(let i=0;i<12;i++){const x=i*190;ctx.fillStyle="#fff";ctx.beginPath();ctx.ellipse(x+35,90,32,15,0,0,Math.PI*2);ctx.ellipse(x+62,84,25,18,0,0,Math.PI*2);ctx.fill();}
    for(const p of platforms){ctx.fillStyle="#7a4b2a";ctx.fillRect(p.x,p.y,p.w,p.h);ctx.fillStyle="#35b95a";ctx.fillRect(p.x,p.y,p.w,8);}
    for(const c of coins){if(c.taken)continue;ctx.fillStyle="#ffca28";ctx.beginPath();ctx.arc(c.x,c.y,11,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#d88b00";ctx.lineWidth=3;ctx.stroke();ctx.fillStyle="#fff3a0";ctx.fillRect(c.x-2,c.y-7,4,14);}
    for(const en of enemies){ctx.fillStyle="#e84343";ctx.fillRect(en.x,en.y,en.w,en.h);ctx.fillStyle="#fff";ctx.fillRect(en.x+5,en.y+7,6,6);ctx.fillRect(en.x+17,en.y+7,6,6);}
    ctx.fillStyle="#2456db";ctx.fillRect(player.x,player.y,player.w,player.h);ctx.fillStyle="#fff";ctx.fillRect(player.x+6,player.y+9,6,7);ctx.fillRect(player.x+19,player.y+9,6,7);ctx.fillStyle="#17213a";ctx.fillRect(player.x+7,player.y+27,17,4);
    ctx.fillStyle="#20a45a";ctx.fillRect(1930,370,8,68);ctx.fillStyle="#20a45a";ctx.beginPath();ctx.moveTo(1938,370);ctx.lineTo(1980,384);ctx.lineTo(1938,398);ctx.fill();
    ctx.restore();
    if(world.lost||world.won){ctx.fillStyle="rgba(10,20,40,.55)";ctx.fillRect(0,0,900,500);ctx.fillStyle="#fff";ctx.font="bold 38px system-ui";ctx.textAlign="center";ctx.fillText(world.won?"YOU WIN!":"GAME OVER",450,245);ctx.font="20px system-ui";ctx.fillText("Press Restart Game to play again",450,282);}
  }
  function loop(){update();draw();requestAnimationFrame(loop);}
  reset();statusEl.textContent="Reach the green flag!";loop();
})();