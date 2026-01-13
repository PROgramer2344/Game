const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const tileSize = 24;
const rows = 21;
const cols = 19;

let score = 0;

// Maze: 1 = wall, 0 = dot
const maze = [
 "1111111111111111111",
 "1000000001000000001",
 "1011111101011111101",
 "1000000000000000001",
 "1011110111110111101",
 "1000000100000100001",
 "1111110101110101111",
 "1000000101000100001",
 "1011111101011111101",
 "1000000001000000001",
 "1111110111110111111",
 "1000000100000100001",
 "1011111101011111101",
 "1000000000000000001",
 "1011110111110111101",
 "1000000100000100001",
 "1011111101011111101",
 "1000000001000000001",
 "1011111101011111101",
 "1000000000000000001",
 "1111111111111111111"
].map(row => row.split(""));

// Pac Boy
let pac = {
  x: 1,
  y: 1,
  dx: 1,
  dy: 0
};

// Ghost
let ghost = {
  x: 17,
  y: 19,
  dx: -1,
  dy: 0
};

// Input
document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp")    [pac.dx, pac.dy] = [0,-1];
  if (e.key === "ArrowDown")  [pac.dx, pac.dy] = [0,1];
  if (e.key === "ArrowLeft")  [pac.dx, pac.dy] = [-1,0];
  if (e.key === "ArrowRight") [pac.dx, pac.dy] = [1,0];
});

function canMove(x,y){
  return maze[y][x] !== "1";
}

function drawMaze(){
  for(let y=0;y<rows;y++){
    for(let x=0;x<cols;x++){
      if(maze[y][x]==="1"){
        ctx.fillStyle = "#0033cc";
        ctx.fillRect(x*tileSize,y*tileSize,tileSize,tileSize);
      } else if(maze[y][x]==="0"){
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(x*tileSize+12,y*tileSize+12,3,0,Math.PI*2);
        ctx.fill();
      }
    }
  }
}

function update(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  // Pac move
  let nx = pac.x + pac.dx;
  let ny = pac.y + pac.dy;
  if(canMove(nx,ny)){
    pac.x = nx;
    pac.y = ny;
  }

  if(maze[pac.y][pac.x]==="0"){
    maze[pac.y][pac.x]=" ";
    score++;
    document.getElementById("score").innerText = "Score: " + score;
  }

  // Ghost move (grid-based)
  let gx = ghost.x + ghost.dx;
  let gy = ghost.y + ghost.dy;
  if(!canMove(gx,gy)){
    const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
    [ghost.dx,ghost.dy] = dirs[Math.floor(Math.random()*4)];
  } else {
    ghost.x = gx;
    ghost.y = gy;
  }

  // Collision
  if(pac.x===ghost.x && pac.y===ghost.y){
    location.reload(); // auto restart
  }

  drawMaze();

  // Pac Boy
  ctx.fillStyle="yellow";
  ctx.beginPath();
  ctx.arc(pac.x*tileSize+12,pac.y*tileSize+12,10,0,Math.PI*2);
  ctx.fill();

  // Ghost
  ctx.fillStyle="red";
  ctx.beginPath();
  ctx.arc(ghost.x*tileSize+12,ghost.y*tileSize+12,10,0,Math.PI*2);
  ctx.fill();

  requestAnimationFrame(update);
}

update();