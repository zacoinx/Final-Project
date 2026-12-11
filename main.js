import Character from "./character";
import Platform from "./Platform.js";
import Button from "./button.js";
import drawForestBackground from "./background.js";

function setup() {
    createCanvas(500, 500);
    platforms.push(...createStartingPlatforms());
}

const gameState = {
    lose: "gameLost",
    intro: "gameIntro",
    active: "gameActive",
};

const startButton = new Button(200, 300, 100, 50, "Start Game");
let currentGameState = gameState.intro;
const gameCharacter = new Character(180, 400, 40, 45, 0);
const platforms = [];
const cameraTargetY = 190;
let score = 0;

function createStartingPlatforms() {
    return [
        new Platform(150, 460, 100),
        new Platform(50, 350, 100),
        new Platform(280, 250, 100),
        new Platform(100, 150, 100),
        new Platform(300, 70, 100),
        new Platform(400, 200, 100),
        new Platform(50, 250, 100),
    ];
}

function resetGame() {
    gameCharacter.xPos = 180;
    gameCharacter.yPos = 400;
    gameCharacter.velocityY = 0;
    platforms.splice(0, platforms.length, ...createStartingPlatforms());
    score = 0;
    currentGameState = gameState.active;
}

function draw() {
    drawForestBackground();

    platforms.forEach(platform => platform.display()); 
    gameCharacter.design();

    if (currentGameState === gameState.active) { // Game is active
        if (gameCharacter.move(platforms)) {
            score += 1;
        }

        if (gameCharacter.velocityY < 0 && gameCharacter.yPos < cameraTargetY) {
            const cameraShift = cameraTargetY - gameCharacter.yPos;
            gameCharacter.yPos = cameraTargetY;
            platforms.forEach(platform => {
                platform.y += cameraShift;
            });
        }

        for (let i = platforms.length - 1; i >= 0; i--) { // Iterate backwards to safely remove platforms
            if (platforms[i].y > height + platforms[i].height) {
                platforms.splice(i, 1);
                const highestPlatformY = Math.min(...platforms.map(platform => platform.y)); // Find the highest platform's y position
                const platformWidth = 100;
                const x = random(0, width - platformWidth); 
                const y = highestPlatformY - random(75, 110);
                platforms.push(new Platform(x, y, platformWidth));
            }
        }

        if (gameCharacter.yPos > height) {
            currentGameState = gameState.lose;
        }

        drawScore();
    }

    if (currentGameState === gameState.intro) {
        drawMessage("Doodle Jump", "Use the left and right arrow keys to move.");
        startButton.draw();
    } else if (currentGameState === gameState.lose) {
        drawMessage("Game Over", `Score ${score}. Press the button to try again.`);
        startButton.draw();
    }
}

function drawScore() {
    fill(0);
    noStroke();
    textAlign(LEFT, TOP);
    textSize(20);
    text(`Score ${score}`, 20, 20);
}

function drawMessage(title, instructions) {
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(30);
    text(title, width / 2, 220);
    textSize(16);
    text(instructions, width / 2, 265);
}

function keyPressed() { // optional restarting the game key by using spacebar.
    if ((currentGameState === gameState.intro || currentGameState === gameState.lose) && key === " ") {
        resetGame();
    }
}

function mousePressed() { // otherwise, use the button.
    if (
        (currentGameState === gameState.intro || currentGameState === gameState.lose) &&
        startButton.isHovered()
    ) {
        resetGame();
    }
}
