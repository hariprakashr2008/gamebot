/* GameZone mini-games: Tic-Tac-Toe, Snake, Rock Paper Scissors, Memory Match */
document.addEventListener("DOMContentLoaded", () => {
  // TIC-TAC-TOE
  const cells = [...document.querySelectorAll(".ttt-cell")];
  const tttStatus = document.getElementById("ttt-status");
  const tttScore = document.getElementById("ttt-score");
  let board = Array(9).fill("");
  let turn = "X";
  let tttOver = false;
  let xWins = 0, oWins = 0, draws = 0;
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function updateTttScore(){ tttScore.textContent = `X: ${xWins} · O: ${oWins} · Draws: ${draws}`; }
  function resetTtt(){
    board = Array(9).fill(""); turn = "X"; tttOver = false;
    cells.forEach(c => { c.textContent = ""; c.classList.remove("x-mark","o-mark","winner"); c.disabled = false; });
    tttStatus.textContent = "X's turn";
  }
  cells.forEach((cell, index) => cell.addEventListener("click", () => {
    if (tttOver || board[index]) return;
    board[index] = turn; cell.textContent = turn; cell.classList.add(turn === "X" ? "x-mark" : "o-mark");
    const line = wins.find(combo => combo.every(i => board[i] === turn));
    if (line) {
      tttOver = true; line.forEach(i => cells[i].classList.add("winner"));
      if (turn === "X") xWins++; else oWins++;
      if (window.GameZonePortal) window.GameZonePortal.recordScore("Tic-Tac-Toe", 100);
      tttStatus.textContent = `${turn} wins this round! 🎉`; cells.forEach(c => c.disabled = true); updateTttScore(); return;
    }
    if (board.every(Boolean)) { tttOver = true; draws++; tttStatus.textContent = "It's a draw! 🤝"; updateTttScore(); return; }
    turn = turn === "X" ? "O" : "X"; tttStatus.textContent = `${turn}'s turn`;
  }));
  document.getElementById("ttt-reset").addEventListener("click", resetTtt);

  // SNAKE
  const canvas = document.getElementById("snake-canvas");
  const ctx = canvas.getContext("2d");
  const snakeStatus = document.getElementById("snake-status");
  const snakeScore = document.getElementById("snake-score");
  const tile = 24, cols = canvas.width / tile, rows = canvas.height / tile;
  let snake, food, direction, nextDirection, score, snakeTimer = null, snakeRunning = false, snakeEnded = false;
  let snakeBest = Number(localStorage.getItem("gamezone-snake-best") || 0);
  function randomFood(){
    let p;
    do { p = {x: Math.floor(Math.random()*cols), y: Math.floor(Math.random()*rows)}; }
    while (snake.some(s => s.x === p.x && s.y === p.y));
    return p;
  }
  function drawSnake(){
    ctx.fillStyle = "#100b1b"; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.strokeStyle = "rgba(183,138,255,.07)";
    for(let x=0;x<=canvas.width;x+=tile){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();}
    for(let y=0;y<=canvas.height;y+=tile){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();}
    if(food){ctx.fillStyle="#ff5da8";ctx.shadowColor="#ff5da8";ctx.shadowBlur=14;ctx.beginPath();ctx.arc(food.x*tile+tile/2,food.y*tile+tile/2, tile*.34,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;}
    snake.forEach((part,i)=>{ctx.fillStyle=i===0?"#d8b8ff":"#8f4be8";ctx.shadowColor="#9b5cff";ctx.shadowBlur=i===0?12:4;ctx.fillRect(part.x*tile+2,part.y*tile+2,tile-4,tile-4);});
    ctx.shadowBlur=0;
    if(!snakeRunning && !snakeEnded){ctx.fillStyle="rgba(255,255,255,.85)";ctx.font="bold 18px DM Sans, sans-serif";ctx.textAlign="center";ctx.fillText("PRESS START TO PLAY",canvas.width/2,canvas.height/2);}
    if(snakeEnded){ctx.fillStyle="rgba(8,5,15,.68)";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle="#fff";ctx.font="bold 25px DM Sans, sans-serif";ctx.textAlign="center";ctx.fillText("GAME OVER",canvas.width/2,canvas.height/2-7);ctx.font="14px DM Sans, sans-serif";ctx.fillText("Press Restart to try again",canvas.width/2,canvas.height/2+22);}
  }
  function initSnake(){
    clearInterval(snakeTimer); snakeTimer=null; snake=[{x:Math.floor(cols/2),y:Math.floor(rows/2)},{x:Math.floor(cols/2)-1,y:Math.floor(rows/2)},{x:Math.floor(cols/2)-2,y:Math.floor(rows/2)}];
    direction={x:1,y:0};nextDirection={x:1,y:0};score=0;food=randomFood();snakeRunning=false;snakeEnded=false;snakeScore.textContent="0";snakeStatus.textContent="Press Start to play";drawSnake();
  }
  function endSnake(){clearInterval(snakeTimer);snakeTimer=null;snakeRunning=false;snakeEnded=true;snakeStatus.textContent="Game over! Restart to play again.";drawSnake();}
  function tickSnake(){
    direction=nextDirection;
    const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};
    if(head.x<0||head.x>=cols||head.y<0||head.y>=rows||snake.some((p,i)=>i>0&&p.x===head.x&&p.y===head.y)){endSnake();return;}
    snake.unshift(head);
    if(head.x===food.x&&head.y===food.y){score+=10;snakeScore.textContent=score;if(window.GameZonePortal)window.GameZonePortal.recordScore("Snake Rush",score);if(score>snakeBest){snakeBest=score;localStorage.setItem("gamezone-snake-best",String(snakeBest));snakeStatus.textContent=`New high score: ${snakeBest}!`; }food=randomFood();}
    else snake.pop();
    drawSnake();
  }
  function setDirection(dir){
    const dirs={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};
    const d=dirs[dir]; if(!d)return;
    if(d.x===-direction.x&&d.y===-direction.y)return;
    nextDirection=d;
  }
  document.addEventListener("keydown",e=>{
    const key=e.key.toLowerCase(); const map={arrowup:"up",w:"up",arrowdown:"down",s:"down",arrowleft:"left",a:"left",arrowright:"right",d:"right"};
    if(map[key] && document.activeElement.tagName!=="INPUT"){e.preventDefault();setDirection(map[key]);}
  });
  document.querySelectorAll("[data-dir]").forEach(b=>b.addEventListener("click",()=>setDirection(b.dataset.dir)));
  document.getElementById("snake-start").addEventListener("click",()=>{
    if(snakeEnded)return;
    if(!snakeRunning){snakeRunning=true;snakeStatus.textContent="Collect the glowing food!";snakeTimer=setInterval(tickSnake,125);drawSnake();}
  });
  document.getElementById("snake-pause").addEventListener("click",()=>{
    if(snakeRunning){clearInterval(snakeTimer);snakeTimer=null;snakeRunning=false;snakeStatus.textContent="Paused";drawSnake();}
    else if(!snakeEnded){snakeRunning=true;snakeStatus.textContent="Game resumed";snakeTimer=setInterval(tickSnake,125);drawSnake();}
  });
  document.getElementById("snake-restart").addEventListener("click",initSnake);
  initSnake();

  // ROCK PAPER SCISSORS
  const rpsEmoji={rock:"✊",paper:"✋",scissors:"✌️"};
  let playerWins=0,computerWins=0,rpsDraws=0;
  let rpsBest = Number(localStorage.getItem("gamezone-rps-best") || 0);
  const rpsStatus=document.getElementById("rps-status");
  const rpsScore=document.getElementById("rps-score");
  function updateRps(){rpsScore.textContent=`You: ${playerWins} · Computer: ${computerWins} · Draws: ${rpsDraws}`;}
  document.querySelectorAll("[data-move]").forEach(button=>button.addEventListener("click",()=>{
    const player=button.dataset.move;
    const options=["rock","paper","scissors"];
    const computer=options[Math.floor(Math.random()*3)];
    document.getElementById("rps-player").textContent=rpsEmoji[player];
    document.getElementById("rps-computer").textContent=rpsEmoji[computer];
    if(player===computer){rpsDraws++;rpsStatus.textContent="It's a draw! Try again.";}
    else if((player==="rock"&&computer==="scissors")||(player==="paper"&&computer==="rock")||(player==="scissors"&&computer==="paper")){playerWins++;if(window.GameZonePortal)window.GameZonePortal.recordScore("Rock Paper Scissors",playerWins*10);if(playerWins>rpsBest){rpsBest=playerWins;localStorage.setItem("gamezone-rps-best",String(rpsBest));}rpsStatus.textContent=`You win this round! 🎉 Best wins: ${rpsBest}`;}
    else{computerWins++;rpsStatus.textContent="Computer wins this round. Rematch!";}
    updateRps();
  }));
  document.getElementById("rps-reset").addEventListener("click",()=>{
    playerWins=0;computerWins=0;rpsDraws=0;updateRps();
    document.getElementById("rps-player").textContent="❔";document.getElementById("rps-computer").textContent="❔";rpsStatus.textContent="Score reset. Choose your move!";
  });

  // MEMORY MATCH
  const memoryBoard=document.getElementById("memory-board");
  const memoryCards=[...document.querySelectorAll(".memory-card")];
  const symbols=["👾","🎮","🚀","💎","⚡","🛡️"];
  let deck=[],first=null,lock=false,moves=0,pairs=0,hideTimer=null;
  let memoryBest = Number(localStorage.getItem("gamezone-memory-best") || 0);
  const movesEl=document.getElementById("memory-moves"),pairsEl=document.getElementById("memory-pairs"),memoryStatus=document.getElementById("memory-status");
  function shuffle(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr;}
  function newMemory(){
    clearTimeout(hideTimer);deck=shuffle([...symbols,...symbols]);first=null;lock=false;moves=0;pairs=0;
    movesEl.textContent="0";pairsEl.textContent="Pairs found: 0 / 6";memoryStatus.textContent="Find the matching pairs!";
    memoryCards.forEach((card,i)=>{card.textContent="?";card.classList.remove("flipped","matched");card.disabled=false;card.dataset.symbol=deck[i];card.setAttribute("aria-label","Hidden card");});
  }
  memoryCards.forEach(card=>card.addEventListener("click",()=>{
    if(lock||card.classList.contains("matched")||card===first||card.classList.contains("flipped"))return;
    const index=Number(card.dataset.card);card.textContent=deck[index];card.classList.add("flipped");card.setAttribute("aria-label",`Card ${deck[index]}`);
    if(!first){first=card;return;}
    moves++;movesEl.textContent=moves;
    if(first.dataset.symbol===card.dataset.symbol){
      first.classList.add("matched");card.classList.add("matched");first.disabled=true;card.disabled=true;first=null;pairs++;
      pairsEl.textContent=`Pairs found: ${pairs} / 6`;
      if(pairs===6){if(window.GameZonePortal)window.GameZonePortal.recordScore("Memory Match",Math.max(1,1000-moves*10));if(!memoryBest||moves<memoryBest){memoryBest=moves;localStorage.setItem("gamezone-memory-best",String(memoryBest));memoryStatus.textContent=`New best: ${moves} moves! 🏆`;}else memoryStatus.textContent=`You matched every pair in ${moves} moves! Best: ${memoryBest} 🏆`;}
      else memoryStatus.textContent="Match found! Keep going.";
    }else{
      lock=true;memoryStatus.textContent="Not a match. Try again!";
      const previous=first;hideTimer=setTimeout(()=>{
        [previous,card].forEach(c=>{c.textContent="?";c.classList.remove("flipped");c.setAttribute("aria-label","Hidden card");});
        first=null;lock=false;
      },850);
    }
  }));
  document.getElementById("memory-new").addEventListener("click",newMemory);
  newMemory();
});
