
/* 
   let fruits = ["apple", "banana", "orange", "banaann","apple", "banana", "orange", "banaann"];
fruits. push(bmw);
 fruits.pop(benz);
 fruits.unshift(go);
 fruits.shift(you);
 fruits.splice(i);
document.getElementById('demo').innerHTML=fruits;

let fruits = ["apple", "banana", "orange", "banaann", "apple", "banana", "orange", "banaann"];

fruits.push("apple");      // کلمه bmw را به آخر اضافه می‌کند
fruits.pop();            // آخرین مورد (که همان bmw است) را حذف می‌کند
fruits.unshift("orange");    // کلمه go را به اول اضافه می‌کند
fruits.shift();          // اولین مورد (که همان go است) را حذف می‌کند
fruits.splice(1, 2);     // از خانه شماره 1 (banana) شروع کرده و 2 مورد را حذف می‌کند

document.getElementById('demo').innerHTML = fruits;

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Digital Clock</title>
   
</head>
<body>

    <div id="demo"></div>

    <script src="spt.js"></script>
</body>

</html>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>JS Audio + DOM Mini Player</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
      background: #121212;
      color: #ffffff;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
    }
    .player {
      background: #1e1e1e;
      padding: 24px;
      border-radius: 12px;
      width: 320px;
      text-align: center;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
    }
    .status {
      color: #a0a0a0;
      font-size: 14px;
      margin-bottom: 16px;
    }
    .controls {
      display: flex;
      gap: 8px;
      justify-content: center;
      margin-bottom: 16px;
    }
    button {
      background: #2e2e2e;
      color: white;
      border: none;
      padding: 10px 14px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
    }
    button:hover {
      background: #3e3e3e;
    }
    button.primary {
      background: #1db954;
      color: #000;
      font-weight: bold;
    }
    .track-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-top: 1px solid #333;
      padding-top: 14px;
    }
  </style>
</head>
<body>

  <div class="player">
    <h2 id="track-title">SoundHelix Song 1</h2>
    <p class="status" id="status-text">Status: Stopped (0:00)</p>

    <div class="controls">
      <button id="play-btn" class="primary">Play</button>
      <button id="pause-btn">Pause</button>
      <button id="stop-btn">Stop</button>
    </div>

    <!-- Switch tracks dynamically -->
    <div class="track-list">
      <button data-title="SoundHelix Song 1" data-url="https://soundhelix.com">
        Load Track 1
      </button>
      <button data-title="SoundHelix Song 2" data-url="https://soundhelix.com">
        Load Track 2
      </button>
    </div>
  </div>

  <script>
    // 1. Create the Audio object using the constructor
    const audio = new Audio("https://soundhelix.com");

    // 2. Grab DOM elements so we can read/update them
    const titleEl = document.querySelector("#track-title");
    const statusEl = document.querySelector("#status-text");
    const playBtn = document.querySelector("#play-btn");
    const pauseBtn = document.querySelector("#pause-btn");
    const stopBtn = document.querySelector("#stop-btn");
    const trackButtons = document.querySelectorAll(".track-list button");

    // Helper to format seconds into M:SS
    function formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
      return `${mins}:${secs}`;
    }

    // 3. Control audio with play(), pause(), and currentTime
    playBtn.addEventListener("click", () => {
      audio.play();
      statusEl.textContent = `Status: Playing (${formatTime(audio.currentTime)})`;
    });

    pauseBtn.addEventListener("click", () => {
      audio.pause();
      statusEl.textContent = `Status: Paused (${formatTime(audio.currentTime)})`;
    });

    // Remember: Audio has no stop() method — use pause() + currentTime = 0
    stopBtn.addEventListener("click", () => {
      audio.pause();
      audio.currentTime = 0;
      statusEl.textContent = "Status: Stopped (0:00)";
    });

    // 4. Listen to audio events and update the DOM live
    audio.addEventListener("timeupdate", () => {
      if (!audio.paused) {
        statusEl.textContent = `Status: Playing (${formatTime(audio.currentTime)})`;
      }
    });

    audio.addEventListener("ended", () => {
      statusEl.textContent = "Status: Finished";
    });

    // 5. Dynamically change the audio source via .src
    trackButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        audio.pause();
        audio.src = btn.dataset.url;
        titleEl.textContent = btn.dataset.title;
        audio.play();
      });
    });
  </script>

</body>
</html>


const myFirstSet = new Set(Boolean);
document.getElementById('demo').innerHTML = myFirstSet;
// چاپ کردن یک متن ساده (باید داخل کوتیشن باشد)
// چاپ کردن یک متن ساده (باید داخل کوتیشن باشد)m

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 900;
canvas.height = 500;

class InputHandler {
  constructor() {
    this.keys = new Set();
    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
        this.keys.add(e.key);
      }
      if (e.key === 'r' || e.key === 'R') {
        if (game.gameOver) game.restart();
      }
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.key);
    });
  }
}

class Player {
  constructor(game) {
    this.game = game;
    this.width = 52;
    this.height = 42;
    this.x = 120;
    this.groundY = this.game.height - this.height - 55;
    this.y = this.groundY;
    this.vy = 0;
    this.weight = 0.8;
    this.speed = 0;
    this.maxSpeed = 6;
    this.rolling = false;
    this.runCycle = 0;
  }

  update(input) {
    // Horizontal movement
    if (input.keys.has('ArrowRight')) this.speed = this.maxSpeed;
    else if (input.keys.has('ArrowLeft')) this.speed = -this.maxSpeed;
    else this.speed = 0;

    this.x += this.speed;
    if (this.x < 20) this.x = 20;
    if (this.x > this.game.width - this.width - 20) {
      this.x = this.game.width - this.width - 20;
    }

    // Jump
    if (input.keys.has('ArrowUp') && this.onGround()) {
      this.vy = -16;
    }

    // Roll attack (uses Energy)
    if (input.keys.has(' ') && this.game.energy > 0.5) {
      this.rolling = true;
      this.game.energy = Math.max(0, this.game.energy - 0.35);
    } else {
      this.rolling = false;
      this.game.energy = Math.min(this.game.maxEnergy, this.game.energy + 0.08);
    }

    // Vertical physics
    this.y += this.vy;
    if (!this.onGround()) {
      this.vy += this.weight;
    } else {
      this.vy = 0;
      this.y = this.groundY;
    }

    this.runCycle += 0.25;
  }

  onGround() {
    return this.y >= this.groundY;
  }

  draw(ctx) {
    ctx.save();
    // Dust trail
    if (this.onGround() || this.rolling) {
      ctx.fillStyle = 'rgba(200, 210, 230, 0.25)';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(this.x - 10 - i * 12, this.y + this.height - 6, 6 - i, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Energy roll aura
    if (this.rolling) {
      ctx.strokeStyle = '#7be3ff';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(this.x + this.width / 2, this.y + this.height / 2, 34, 0, Math.PI * 2);
      ctx.stroke();
    }

    // White Dog Body
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(this.x, this.y + 12, 38, 22, 8);
    ctx.fill();

    // Head & Snout
    ctx.beginPath();
    ctx.arc(this.x + 38, this.y + 14, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(this.x + 42, this.y + 12, 12, 8);

    // Floppy Ear & Tail
    ctx.fillStyle = '#cfd8e8';
    ctx.beginPath();
    ctx.ellipse(this.x + 31, this.y + 15, 4, 9, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(this.x - 8, this.y + 10, 10, 5);

    // Eye & Nose
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(this.x + 41, this.y + 11, 2, 0, Math.PI * 2);
    ctx.arc(this.x + 53, this.y + 14, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Animated Legs
    ctx.fillStyle = '#ffffff';
    const swing = Math.sin(this.runCycle) * 6;
    ctx.fillRect(this.x + 6 + swing, this.y + 32, 6, 10);
    ctx.fillRect(this.x + 26 - swing, this.y + 32, 6, 10);
    ctx.restore();
  }
}

class Enemy {
  constructor(game) {
    this.game = game;
    this.markedForDeletion = false;
  }
  update(deltaTime) {
    this.x -= this.speedX;
    if (this.x + this.width < 0) this.markedForDeletion = true;
  }
}

class Spider extends Enemy {
  constructor(game) {
    super(game);
    this.width = 36;
    this.height = 30;
    this.x = Math.random() * (game.width - 200) + 180;
    this.y = 0;
    this.maxY = Math.random() * 200 + 80;
    this.speedX = 1.5;
    this.speedY = 2.2;
  }
  update() {
    super.update();
    this.y += this.speedY;
    if (this.y > this.maxY || this.y < 0) this.speedY *= -1;
  }
  draw(ctx) {
    // Web line
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(this.x + this.width / 2, 0);
    ctx.lineTo(this.x + this.width / 2, this.y);
    ctx.stroke();

    // Spider body
    ctx.fillStyle = '#e6ecf5';
    ctx.beginPath();
    ctx.arc(this.x + 18, this.y + 15, 11, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#141a29';
    ctx.fillRect(this.x + 13, this.y + 13, 3, 3);
    ctx.fillRect(this.x + 20, this.y + 13, 3, 3);
  }
}

class Ghost extends Enemy {
  constructor(game) {
    super(game);
    this.width = 40;
    this.height = 34;
    this.x = game.width;
    this.y = Math.random() * 180 + 120;
    this.speedX = Math.random() * 2 + 3;
    this.angle = 0;
  }
  update() {
    super.update();
    this.angle += 0.08;
    this.y += Math.sin(this.angle) * 2.5;
  }
  draw(ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(this.x + 20, this.y + 16, 16, Math.PI, 0);
    ctx.lineTo(this.x + 36, this.y + 32);
    ctx.lineTo(this.x + 4, this.y + 32);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#141a29';
    ctx.beginPath();
    ctx.arc(this.x + 13, this.y + 15, 2.5, 0, Math.PI * 2);
    ctx.arc(this.x + 22, this.y + 15, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

class Zombie extends Enemy {
  constructor(game) {
    super(game);
    this.width = 44;
    this.height = 68;
    this.x = game.width;
    this.y = game.height - this.height - 55;
    this.speedX = 2.4;
  }
  draw(ctx) {
    ctx.fillStyle = '#f2f5fa';
    // Head & Torso
    ctx.beginPath();
    ctx.arc(this.x + 22, this.y + 14, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(this.x + 12, this.y + 26, 20, 26);
    // Outstretched zombie arms
    ctx.fillRect(this.x - 4, this.y + 28, 22, 6);
    ctx.fillRect(this.x - 2, this.y + 37, 20, 6);
    // Legs
    ctx.fillRect(this.x + 12, this.y + 52, 7, 16);
    ctx.fillRect(this.x + 25, this.y + 52, 7, 16);
    // Eyes
    ctx.fillStyle = '#141a29';
    ctx.fillRect(this.x + 14, this.y + 11, 3, 3);
    ctx.fillRect(this.x + 21, this.y + 11, 3, 3);
  }
}

class FloatingText {
  constructor(text, x, y) {
    this.text = text;
    this.x = x;
    this.y = y;
    this.timer = 0;
    this.markedForDeletion = false;
  }
  update() {
    this.y -= 1;
    this.timer++;
    if (this.timer > 45) this.markedForDeletion = true;
  }
  draw(ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(this.text, this.x, this.y);
  }
}

class Game {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.input = new InputHandler();
    this.trees = Array.from({ length: 14 }, (_, i) => ({
      x: i * 95,
      h: 150 + (i % 3) * 55,
      layer: i % 2
    }));
    this.restart();
  }

  restart() {
    this.player = new Player(this);
    this.enemies = [];
    this.floatingTexts = [];
    this.enemyTimer = 0;
    this.enemyInterval = 1100;
    this.score = 0;
    this.energy = 50;
    this.maxEnergy = 100;
    this.lives = 5;
    this.gameTime = 0;
    this.gameOver = false;
  }

  update(deltaTime) {
    if (this.gameOver) return;

    this.gameTime += deltaTime / 1000;
    this.player.update(this.input);

    // Scroll forest trees
    this.trees.forEach((tree) => {
      tree.x -= tree.layer === 0 ? 1.2 : 2.5;
      if (tree.x < -80) tree.x = this.width + 40;
    });

    // Spawn enemies
    if (this.enemyTimer > this.enemyInterval) {
      const rand = Math.random();
      if (rand < 0.35) this.enemies.push(new Spider(this));
      else if (rand < 0.7) this.enemies.push(new Ghost(this));
      else this.enemies.push(new Zombie(this));
      this.enemyTimer = 0;
    } else {
      this.enemyTimer += deltaTime;
    }

    // Update enemies & check collisions
    this.enemies.forEach((enemy) => {
      enemy.update(deltaTime);
      if (this.checkCollision(this.player, enemy)) {
        enemy.markedForDeletion = true;
        if (this.player.rolling) {
          this.score += 1;
          this.energy = Math.min(this.maxEnergy, this.energy + 10);
          this.floatingTexts.push(new FloatingText('+1', enemy.x, enemy.y));
        } else {
          this.lives--;
          if (this.lives <= 0) this.gameOver = true;
        }
      }
    });

    this.enemies = this.enemies.filter((e) => !e.markedForDeletion);
    this.floatingTexts.forEach((t) => t.update());
    this.floatingTexts = this.floatingTexts.filter((t) => !t.markedForDeletion);
  }

  draw(ctx) {
    // Night sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, this.height);
    sky.addColorStop(0, '#182238');
    sky.addColorStop(1, '#36466b');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, this.width, this.height);

    // Soft clouds
    ctx.fillStyle = 'rgba(130, 155, 195, 0.25)';
    ctx.beginPath();
    ctx.arc(200, 140, 45, 0, Math.PI * 2);
    ctx.arc(245, 145, 35, 0, Math.PI * 2);
    ctx.arc(620, 110, 50, 0, Math.PI * 2);
    ctx.fill();

    // Pine tree silhouettes
    this.trees.forEach((tree) => {
      ctx.fillStyle = tree.layer === 0 ? '#1b243b' : '#111726';
      const baseY = this.height - 55;
      for (let tier = 0; tier < 3; tier++) {
        ctx.beginPath();
        ctx.moveTo(tree.x, baseY - tree.h + tier * 35);
        ctx.lineTo(tree.x - 32 - tier * 8, baseY - tier * 30);
        ctx.lineTo(tree.x + 32 + tier * 8, baseY - tier * 30);
        ctx.closePath();
        ctx.fill();
      }
    });

    // Ground
    ctx.fillStyle = '#0c101c';
    ctx.fillRect(0, this.height - 55, this.width, 55);

    this.player.draw(ctx);
    this.enemies.forEach((enemy) => enemy.draw(ctx));
    this.floatingTexts.forEach((t) => t.draw(ctx));

    // Top-left HUD (matches screenshot)
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px sans-serif';
  }
}*/
console.log("سلام دنیا!");

// چاپ کردن نتیجه یک محاسبه
console.log(5 + 10);

// چاپ کردن مقدار یک متغیر (بدون کوتیشن)
let myName = "احمد";
console.log(myName);