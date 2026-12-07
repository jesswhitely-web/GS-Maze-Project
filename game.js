// Creative settings: let the troop choose these during the meeting.
const SETTINGS = { title:'Maze Starter', player:'●', finish:'★', gate:'🔒', winMessage:'You reached the finish!' };
// # = wall, . = path, S = start, F = finish, G = trivia gate.
// The sample maze has three required gates. Keep a question for every gate.
const MAP = [
 '#########',
 '#S.G....#',
 '#######.#',
 '#...G...#',
 '#.#######',
 '#...G..F#',
 '#########'
];
const $ = id => document.getElementById(id);
const gates = new Map(); let start, finish;
MAP.forEach((row,y)=>[...row].forEach((c,x)=>{if(c==='S')start={x,y};if(c==='F')finish={x,y};if(c==='G')gates.set(`${x},${y}`,gates.size)}));
let player, opened, pending, won;
$('title').textContent=SETTINGS.title;document.title=SETTINGS.title;
function render(){
 const board=$('maze');board.style.gridTemplateColumns=`repeat(${MAP[0].length},1fr)`;board.replaceChildren();
 MAP.forEach((row,y)=>[...row].forEach((c,x)=>{const t=document.createElement('div');t.className='tile';const key=`${x},${y}`;
 if(c==='#')t.classList.add('wall');
 if(c==='F'){t.classList.add('finish');t.textContent=SETTINGS.finish;}
 if(c==='G'&&!opened.has(key)){t.classList.add('gate');t.textContent=SETTINGS.gate;}
 if(player.x===x&&player.y===y){t.classList.add('player');t.textContent=SETTINGS.player;}
 board.append(t);}));
 $('status').textContent=won?SETTINGS.winMessage:`Gates opened: ${opened.size} / ${gates.size}`;
}
function arrive(x,y){player={x,y};won=x===finish.x&&y===finish.y;render();}
function move(dx,dy){if(won||$('quiz').open)return;const x=player.x+dx,y=player.y+dy,c=MAP[y]?.[x];if(!c||c==='#')return;const key=`${x},${y}`;if(c==='G'&&!opened.has(key)){ask(x,y,key);return;}arrive(x,y);}
function ask(x,y,key){const q=QUESTIONS[gates.get(key)];if(!q){$('status').textContent='A question is missing for this gate.';return;}pending={x,y,key};$('question').textContent=q.question;$('feedback').textContent='';$('answers').replaceChildren();q.choices.forEach((choice,i)=>{const b=document.createElement('button');b.textContent=choice;b.onclick=()=>{if(i===q.correct){opened.add(key);$('quiz').close();arrive(x,y);pending=null;}else{$('feedback').textContent='Not quite. Try again!';}};$('answers').append(b);});$('quiz').showModal();}
function reset(){if($('quiz').open)$('quiz').close();player={...start};opened=new Set();pending=null;won=false;render();}
$('cancel').onclick=()=>{$('quiz').close();pending=null;};$('reset').onclick=reset;
document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>move(...b.dataset.move.split(',').map(Number)));
const directions={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};document.addEventListener('keydown',e=>{if(directions[e.key]&&!$('quiz').open){e.preventDefault();move(...directions[e.key]);}});reset();
