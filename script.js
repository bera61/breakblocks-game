const gameBoard = document.querySelector('.gameboard');
const ctx = gameBoard.getContext('2d');
const width = gameBoard.width;
const height = gameBoard.height;
const paddleSpeed=50;
const ballRadius = 12.5;
let ballSpeed = 2;
let ballX = gameBoard.width / 2;
let ballY = gameBoard.height/2;
let ballXDirection = randomNumber(-1.5, 1.5);;
let ballYDirection = randomNumber(1, 1.5);;
let runnnig = true;
const blockGap = 20;

let platform = {
    width: 150,
    height: 25,
    x:325,
    y: 750,
}

let blocks = [
    {
        width:150,
        height:25,
        x:50,
        y:100,
    },
    {
        width:150,
        height:25,
        x:200 + blockGap,
        y:100,
    },
    {
        width:150,
        height:25,
        x:350 + (2*blockGap),
        y:100,
    },
    {
        width:150,
        height:25,
        x:500 + (3*blockGap),
        y:100,
    },
    {
        width:150,
        height:25,
        x:50,
        y:125 +blockGap,
    },
    {
        width:150,
        height:25,
        x:200 + blockGap,
        y:125 + blockGap,
    },
    {
        width:150,
        height:25,
        x:350 + (2*blockGap),
        y:125 + blockGap,
    },
    {
        width:150,
        height:25,
        x:500 + (3*blockGap),
        y:125 + blockGap,
    },
    
]


StartGame();

function StartGame(){
        nextTick();
        MovePlatform();
}
function nextTick(){
    gameLoop = setInterval(()=>{
        clearTheBoard();
        drawBlocks();
        moveBall();
        drawBall(ballX, ballY);
        DrawPlatform();
        checkCollision();
        checkGameOver();
    },10)
}
function clearTheBoard(){
    ctx.clearRect(0, 0, gameBoard.width , gameBoard.height);
}

function DrawPlatform(){
    ctx.fillStyle = 'red';
    ctx.fillRect(platform.x , platform.y, platform.width , platform.height);
}
function MovePlatform(){
    document.addEventListener('keydown' , (e)=>{
        console.log(e.key)
        if(e.key === 'a' || e.key === 'ArrowLeft'){
            platform.x -= paddleSpeed;
        }
        if(e.key === 'd' || e.key === 'ArrowRight'){
            platform.x += paddleSpeed;
        }
        checkCollision();
        clearTheBoard()
        DrawPlatform();
    })
}
function checkCollision(){
    if(platform.x < 0 ){
        platform.x=0;
    }
    if(platform.x + platform.width > gameBoard.width){
        platform.x=650;
    }
    if(ballX < 0 || ballX + ballRadius > gameBoard.width){
        ballXDirection = -1 * ballXDirection;
    }if(ballY +  ballRadius > gameBoard.height){
        running = false;
    }if (
        ballY + ballRadius >= platform.y &&
        ballX + ballRadius >= platform.x &&
        ballX - ballRadius <= platform.x + platform.width
    ) {
        ballYDirection = -ballYDirection;
    }
    for (let i = 0; i < blocks.length; i++) {
        let block = blocks[i];

        if (
            ballX + ballRadius >= block.x && // sağdan çarpışma
            ballX - ballRadius <= block.x + block.width && // soldan çarpışma
            ballY + ballRadius >= block.y && // üstten çarpışma
            ballY - ballRadius <= block.y + block.height // alttan çarpışma
        ) {
            ballYDirection *= -1; // top yukarı/ aşağı seker
            blocks.splice(i, 1); // ✅ bloğu sil
            break; // tek seferde bir blok sil
        }
    }
}

function drawBall(ballX , ballY){
    ctx.fillStyle = "blue";
    ctx.beginPath();
    ctx.arc(ballX, ballY , ballRadius , 0 , 2*Math.PI);
    ctx.fill();
}

function moveBall(){
    ballX += (ballSpeed * ballXDirection);
    ballY += (ballSpeed * ballYDirection);
}

function randomNumber(min, max){
    return Math.floor(Math.random()*(max-min))+min;
}

function drawBlocks() {
    blocks.forEach((block) => {
        ctx.fillStyle = 'blue';
        ctx.fillRect(block.x, block.y, block.width, block.height);
    });
}

function checkGameOver() {
    if (ballY + ballRadius > gameBoard.height) {
        runnnig = false; // doğru isim
        clearInterval(gameLoop);
        alert('Game Over');
    }
}
