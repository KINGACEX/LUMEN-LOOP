(() => {
  "use strict";
  const SIZE = 6;
  const levels = [
    {name:"First reflection",source:[0,2],target:[5,4],mirrors:[{x:2,y:2,initial:"/",answer:"\\"},{x:2,y:4,initial:"/",answer:"\\"}],par:2},
    {name:"The long way round",source:[0,1],target:[5,4],mirrors:[{x:1,y:1,initial:"/",answer:"\\"},{x:1,y:4,initial:"/",answer:"\\"}],par:2},
    {name:"A change of direction",source:[0,4],target:[5,1],mirrors:[{x:2,y:4,initial:"\\",answer:"/"},{x:2,y:1,initial:"\\",answer:"/"}],par:2}
  ];
  const $ = id => document.getElementById(id);
  const board = $("board"), beamLine = $("beamLine"), beamGlow = $("beamGlow");
  let levelIndex = 0, moves = 0, mirrors = [], solved = false, soundOn = true, audioCtx = null;
  let progress = readProgress();

  function readProgress() {
    try { return JSON.parse(localStorage.getItem("lumen-loop-progress")) || {unlocked:1,best:{}}; }
    catch { return {unlocked:1,best:{}}; }
  }
  function saveProgress() {
    try { localStorage.setItem("lumen-loop-progress", JSON.stringify(progress)); } catch {}
  }
  function chirp(freq=620,duration=.09) {
    if (!soundOn) return;
    try {
      audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc=audioCtx.createOscillator(), gain=audioCtx.createGain();
      osc.type="sine"; osc.frequency.setValueAtTime(freq,audioCtx.currentTime);
      gain.gain.setValueAtTime(.0001,audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.09,audioCtx.currentTime+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+duration);
      osc.connect(gain); gain.connect(audioCtx.destination); osc.start(); osc.stop(audioCtx.currentTime+duration+.02);
    } catch {}
  }
  function loadLevel(index) {
    levelIndex=index; moves=0; solved=false;
    const data=levels[index];
    mirrors=data.mirrors.map(m=>({...m,dir:m.initial}));
    $("levelName").textContent=String(index+1).padStart(2,"0")+" / "+data.name;
    $("levelProgress").textContent=(index+1)+" / "+levels.length;
    $("best").textContent=progress.best[index] ? progress.best[index]+" ★" : "—";
    $("stars").textContent="☆☆☆"; $("nextButton").hidden=true;
    $("status").textContent="The light is waiting. Rotate a mirror to begin.";
    $("status").classList.remove("success");
    render();
  }
  function render() {
    const data=levels[levelIndex];
    board.innerHTML="";
    for(let y=0;y<SIZE;y++) for(let x=0;x<SIZE;x++) {
      const mirror=mirrors.find(m=>m.x===x&&m.y===y);
      const cell=document.createElement("button");
      cell.type="button"; cell.className="cell"; cell.tabIndex=mirror&&!solved?0:-1;
      if(mirror) {
        cell.classList.add("mirror"); cell.textContent=mirror.dir===" / " ? "/" : mirror.dir;
        cell.setAttribute("aria-label","Mirror at row "+(y+1)+", column "+(x+1)+". Tap to rotate.");
        cell.addEventListener("click",()=>rotate(mirror));
      } else if(x===data.source[0]&&y===data.source[1]) {
        cell.classList.add("source"); cell.textContent="◉"; cell.setAttribute("aria-label","Light source");
      } else if(x===data.target[0]&&y===data.target[1]) {
        cell.classList.add("target"); cell.textContent="✦"; cell.setAttribute("aria-label","Light receiver");
      } else {
        cell.setAttribute("aria-hidden","true"); cell.tabIndex=-1;
      }
      board.appendChild(cell);
    }
    const path=trace();
    const points=path.map(([x,y])=>((x+.5)*100)+","+((y+.5)*100)).join(" ");
    beamLine.setAttribute("points",points); beamGlow.setAttribute("points",points);
    $("moves").textContent=moves;
    $("stars").textContent=solved ? starText() : "☆☆☆";
  }
  function trace() {
    const data=levels[levelIndex], path=[];
    let x=data.source[0],y=data.source[1],dir=0;
    const visited=new Set();
    for(let step=0;step<60;step++) {
      if(x<0||x>=SIZE||y<0||y>=SIZE) break;
      const key=x+","+y+","+dir;
      if(visited.has(key)) break;
      visited.add(key); path.push([x,y]);
      if(x===data.target[0]&&y===data.target[1]) { if(!solved) complete(); break; }
      const mirror=mirrors.find(m=>m.x===x&&m.y===y);
      if(mirror) dir=reflect(dir,mirror.dir);
      if(dir===0)x++; else if(dir===1)y++; else if(dir===2)x--; else y--;
    }
    return path;
  }
  function reflect(dir,orientation) {
    // Directions: east=0, south=1, west=2, north=3.
    if(orientation==="/") return [3,2,1,0][dir];
    return [1,0,3,2][dir];
  }
  function rotate(mirror) {
    if(solved) return;
    mirror.dir=mirror.dir==="/" ? "\\" : "/";
    moves++; chirp(520+moves*35,.07); render();
    if(!solved) $("status").textContent="Follow the beam. A turn can change everything.";
  }
  function starText() {
    const n=moves<=2?3:moves<=4?2:1;
    return "★".repeat(n)+"☆".repeat(3-n);
  }
  function complete() {
    solved=true;
    const stars=moves<=2?3:moves<=4?2:1;
    const previous=progress.best[levelIndex]||0;
    progress.best[levelIndex]=Math.max(previous,stars);
    progress.unlocked=Math.max(progress.unlocked,Math.min(levels.length,levelIndex+2));
    saveProgress();
    $("best").textContent=progress.best[levelIndex]+" ★";
    $("stars").textContent=starText();
    $("status").textContent="Connection made! "+stars+" star"+(stars===1?"":"s")+" earned in "+moves+" move"+(moves===1?"":"s")+".";
    $("status").classList.add("success");
    $("nextButton").hidden=levelIndex>=levels.length-1;
    chirp(880,.18); setTimeout(()=>chirp(1175,.22),100);
    for(const button of board.querySelectorAll(".mirror")) button.tabIndex=-1;
  }
  function reset() {
    const data=levels[levelIndex];
    mirrors=data.mirrors.map(m=>({...m,dir:m.initial}));
    moves=0; solved=false; $("nextButton").hidden=true;
    $("status").textContent="Puzzle reset. Try a different route.";
    $("status").classList.remove("success"); render(); chirp(380,.08);
  }
  function hint() {
    if(solved) return;
    const wrong=mirrors.find(m=>m.dir!==m.answer);
    if(!wrong) return;
    const index=mirrors.indexOf(wrong);
    $("status").textContent="Hint: mirror "+(index+1)+" should face "+(wrong.answer==="/"?"forward slash /":"backslash \\")+".";
    chirp(740,.1);
  }
  $("resetButton").addEventListener("click",reset);
  $("hintButton").addEventListener("click",hint);
  $("nextButton").addEventListener("click",()=>{if(levelIndex<levels.length-1)loadLevel(levelIndex+1);});
  $("soundButton").addEventListener("click",()=>{
    soundOn=!soundOn; $("soundButton").textContent=soundOn?"♫":"♪";
    $("soundButton").title=soundOn?"Sound on":"Sound off";
    $("soundButton").setAttribute("aria-label",soundOn?"Turn sound off":"Turn sound on");
    if(soundOn)chirp();
  });
  const dialog=$("helpDialog");
  $("helpButton").addEventListener("click",()=>dialog.showModal());
  $("closeHelp").addEventListener("click",()=>dialog.close());
  $("gotIt").addEventListener("click",()=>dialog.close());
  if("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));
  }
  loadLevel(0);
})();