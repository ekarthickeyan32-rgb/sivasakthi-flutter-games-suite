var cvs = document.getElementById('canvas');
var ctx = cvs.getContext('2d');
var bird = new Image();
var bg = new Image();
var fg = new Image();
var pipeNorth = new Image();
var pipeSouth = new Image();
bird.src = 'images/bird.png';
bg.src = 'images/bg.png';
fg.src = 'images/fg.png';
pipeNorth.src = 'images/pipeNorth.png';
pipeSouth.src = 'images/pipeSouth.png';

// Fixed dimensions for rendering and collision, since the user's custom images might be huge
var bw = 34;
var bh = 24;
var bgW = 288;
var bgH = 512;
var fgW = 288;
var fgH = 118;
var pnW = 52;
var pnH = 242;
var psW = 52;
var psH = 378;

var gap = 85;
var constant;
var bX = 10;
var bY = 150;
var gravity = 1.5;
var score = 0;
var fly = new Audio();
var scor = new Audio();
var hurt = new Audio();
fly.src = 'sounds/dragon-growl.mp3';
scor.src = 'sounds/Epic Dragon Roar.mp3';
hurt.src = 'sounds/dragon-hurt.mp3';
var isGameOver = false;
var hasStarted = false;
document.addEventListener('keydown',moveUp);
cvs.addEventListener('touchstart',moveUp);
cvs.addEventListener('mousedown',moveUp);
function moveUp(){
    if (!hasStarted) hasStarted = true;
    bY -= 25;
    fly.play();
}
var pipe = [];
pipe[0] = {
    x : cvs.width,
    y : 0
};
function draw(){
    if (isGameOver) return;
    
    // Draw background with fixed dimensions to prevent overflow
    if (bg.complete) ctx.drawImage(bg, 0, 0, bgW, bgH);
    else { ctx.fillStyle = "#87CEEB"; ctx.fillRect(0, 0, bgW, bgH); }
    
    if (hasStarted) {
        for(var i = 0; i < pipe.length; i++){
            constant = pnH + gap;
            if (pipeNorth.complete) ctx.drawImage(pipeNorth, pipe[i].x, pipe[i].y, pnW, pnH);
            if (pipeSouth.complete) ctx.drawImage(pipeSouth, pipe[i].x, pipe[i].y + constant, psW, psH);
            
            pipe[i].x--;
            
            if( pipe[i].x == 125 ){
                pipe.push({
                    x : cvs.width,
                    y : Math.floor(Math.random() * pnH) - pnH
                }); 
            }
            
            // detect collision using fixed sizes
            if( bX + bw >= pipe[i].x && bX <= pipe[i].x + pnW && (bY <= pipe[i].y + pnH || bY + bh >= pipe[i].y + constant) || bY + bh >= cvs.height - fgH){
                isGameOver = true;
                hurt.play();
                setTimeout(function(){ location.reload(); }, 1200);
                return;
            }
            
            if(pipe[i].x == 5){
                score++;
                scor.play();
            }
        }
    }
    
    if (fg.complete) ctx.drawImage(fg, 0, cvs.height - fgH, fgW, fgH);
    if (bird.complete) ctx.drawImage(bird, bX, bY, bw, bh);
    
    if (hasStarted) {
        bY += gravity;
    } else {
        ctx.fillStyle = '#FFF';
        ctx.font = '25px Verdana';
        ctx.fillText('Play', 120, cvs.height/2);
    }
    
    ctx.fillStyle = '#000';
    ctx.font = '20px Verdana';
    ctx.fillText('Score : '+score, 10, cvs.height-20);
    
    requestAnimationFrame(draw);
}
draw();
