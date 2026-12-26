(() => {
const canvas=document.getElementById('game'),ctx=canvas.getContext('2d');
const $=id=>document.getElementById(id);
const TILE=32, COLS=21, ROWS=13;
const maps=[
["#####################","#P....#.......#.....#","#.##..#.#####.#.###.#","#....##.....#.#...#.#","###.....###.#.###.#.#","#...###.....#.....#.#","#.#...#####.#####.#.#","#.#.#.....#.....#...#","#...#.###.#####.###.#","###...#...#.....#...#","#.....#.#...###.#.#K#","#.#####.###.....#...#","#################..E#"],
["#####################","#P....#.......#.....#","#.##..#.#####.#.###.#","#....##.....#.#...#.#","###.....###.#.###.#.#","#...###.....#.....#.#","#.#...#####.#####.#.#","#.#.#.....#.....#...#","#...#.###.#####.###.#","###...#...#.....#...#","#.....#.#...###.#.#K#","#.#####.###.....#...#","#################..E#"]
];
let map,player,key,exit,enemies,shards,level=1,best=Number(localStorage.getItem('neonrift-best')||0),running=false,last=0,moveTimer=0,pulse=0,score=0;
$('best').textContent=best;
function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0);draw()}
new ResizeObserver(resize).observe(canvas);
function loadLevel(){map=maps[0].map(row=>row.split(''));enemies=[];shards=[];for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){let c=map[y][x];if(c==='P'){player={x,y};map[y][x]='.'}if(c==='K'){key={x,y};map[y][x]='.'}if(c==='E'){exit={x,y};map[y][x]='.'}if(c==='.'){}}
 enemies=[{x:10,y:5,dir:1},{x:15,y:9,dir:-1}];$('level').textContent=String(level).padStart(2,'0');$('shards').textContent=score}
function tile(x,y){return map[y]?.[x]||'#'}
function move(dx,dy){if(!running)return;const nx=player.x+dx,ny=player.y+dy;if(tile(nx,ny)==='#')return;player.x=nx;player.y=ny;if(key&&nx===key.x&&ny===key.y){key=null;$('objective').textContent='Key secured. Find the portal!';$('status').textContent='KEY FOUND';score+=10}
 if(nx===exit.x&&ny===exit.y&&!key){level++;score+=25;$('objective').textContent='Rift crossed. New sector incoming.';loadLevel()}
 for(const e of enemies)if(e.x===nx&&e.y===ny)hit();
 $('shards').textContent=score;draw()}
function hit(){score=Math.max(0,score-5);player={x:1,y:1};$('status').textContent='SIGNAL HIT';$('shards').textContent=score}
function pulseNow(){if(!running||pulse>0)return;pulse=1.1;$('status').textContent='PULSE ACTIVE';for(const e of enemies){if(Math.abs(e.x-player.x)+Math.abs(e.y-player.y)<4)e.stun=2}}
function update(dt){if(!running)return;moveTimer+=dt;pulse=Math.max(0,pulse-dt);if(moveTimer>.85){moveTimer=0;for(const e of enemies){if(e.stun){e.stun-=.85;continue}let dx=Math.sign(player.x-e.x),dy=Math.sign(player.y-e.y);let options=[[dx,0],[0,dy],[0,0]];for(const [ax,ay] of options){if(tile(e.x+ax,e.y+ay)!=='#'){e.x+=ax;e.y+=ay;break}}if(e.x===player.x&&e.y===player.y)hit()}}if(pulse===0&&$('status').textContent==='PULSE ACTIVE')$('status').textContent='RUNNING'}
function draw(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;ctx.clearRect(0,0,w,h);const cell=Math.min(w/COLS,h/ROWS),ox=(w-cell*COLS)/2,oy=(h-cell*ROWS)/2;ctx.save();ctx.translate(ox,oy);
ctx.fillStyle='#080b1b';ctx.fillRect(0,0,COLS*cell,ROWS*cell);
for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){let wall=tile(x,y)==='#';ctx.fillStyle=wall?'#171d3b':'#0b1026';ctx.fillRect(x*cell,y*cell,cell-1,cell-1);if(wall){ctx.strokeStyle='#303b70';ctx.strokeRect(x*cell+3,y*cell+3,cell-7,cell-7)}}
function glow(x,y,color,r=cell*.3){ctx.shadowBlur=18;ctx.shadowColor=color;ctx.fillStyle=color;ctx.beginPath();ctx.arc((x+.5)*cell,(y+.5)*cell,r,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0}
if(key)glow(key.x,key.y,'#4dfcff',cell*.18);glow(exit.x,exit.y,key?'#35415f':'#ff4fc8',cell*.28);
for(const e of enemies){glow(e.x,e.y,e.stun?'#4dfcff':'#ff4f75',cell*.25)}
if(pulse>0){ctx.strokeStyle='#4dfcff';ctx.lineWidth=3;ctx.globalAlpha=pulse;ctx.beginPath();ctx.arc((player.x+.5)*cell,(player.y+.5)*cell,cell*(1.5+(1.1-pulse)*3),0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1}
glow(player.x,player.y,'#fff',cell*.23);ctx.fillStyle='#4dfcff';ctx.fillRect((player.x+.5)*cell-2,(player.y+.5)*cell-2,4,4);ctx.restore()}
function start(){loadLevel();running=true;$('overlay').classList.add('hidden');$('status').textContent='RUNNING';$('objective').textContent='Find the key. Reach the portal.';last=performance.now();requestAnimationFrame(loop);draw()}
function loop(t){if(!running)return;let dt=Math.min((t-last)/1000,.05);last=t;update(dt);draw();requestAnimationFrame(loop)}
const dirs={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]};
window.addEventListener('keydown',e=>{if(dirs[e.key]){e.preventDefault();move(...dirs[e.key])}if(e.code==='Space'){e.preventDefault();pulseNow()}});
document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('pointerdown',()=>{const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[b.dataset.dir];move(...d)}));
$('pulse-btn').addEventListener('click',pulseNow);$('start-btn').addEventListener('click',start);
loadLevel();resize();window.addEventListener('beforeunload',()=>{best=Math.max(best,score);localStorage.setItem('neonrift-best',best)});
})();