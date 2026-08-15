// ■ character.js (画像左端固定・最適化完全版)

// 1. 画像素材の読み込み設定
const mapImg = new Image();
mapImg.src = 'images/map01.png';

const rbcImg = new Image();
rbcImg.src = 'images/rbc01.png'; // 味方（赤血球）

const wbcImg = new Image();
wbcImg.src = 'images/wbc01.png'; // 味方（白血球）

// ウイルス画像オブジェクト
const virusImages = {
    red: new Image(),
    blue: new Image(),
    yellow: new Image()
};
virusImages.red.src = 'images/virus_red01.png';
virusImages.blue.src = 'images/virus_blue01.png';
virusImages.yellow.src = 'images/virus_yellow01.png';

// ボス画像の読み込み設定
const bossImg = new Image();
bossImg.src = 'images/virus_bosspurple01.png';


// ==========================================
// 2. 赤ウイルス クラス（徐々に巨大化する敵）
// ==========================================
class Virus {
    constructor(canvasWidth, canvasHeight, fixedX = null, fixedY = null, options = {}) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.type = 'red';

        this.baseSize = 48;        
        this.currentScale = 1.0;  
        this.growSpeed = options.growSpeed !== undefined ? options.growSpeed : 0.01;   

        this.fullWidth = this.baseSize;
        this.fullHeight = this.baseSize;

        this.width = this.fullWidth / 4;
        this.height = this.fullHeight;

        if (fixedX !== null && fixedY !== null) {
            this.x = fixedX;
            this.y = fixedY;
        } else {
            this.x = Math.random() * (canvasWidth - 100) + 50;
            this.y = Math.random() * (canvasHeight - 100) + 50;
        }

        // ボム設定
        this.isBomb = options.isBomb || false;
        this.bombTimer = (options.bombTimeSec || 10) * 60; // 60fps換算
        this.timeOver = false; 

        this.isDying = false;      
        this.dyingTimer = 0;       
        this.dyingDuration = 30;   
        this.angle = 0;            
        this.isDead = false;       
    }

    get img() {
        return virusImages[this.type];
    }

    isKilled() {
        if (this.isDying) return; 
        this.isDying = true;
    }

    update() {
        if (this.isDying) {
            this.dyingTimer++;
            this.angle += 0.2; 
            if (this.dyingTimer >= this.dyingDuration) {
                this.isDead = true; 
            }
            return; 
        }

        if (this.isBomb) {
            this.bombTimer--;
            if (this.bombTimer <= 0) {
                this.bombTimer = 0;
                this.timeOver = true;
            }
        }

        this.currentScale += this.growSpeed;
        this.fullWidth = this.baseSize * this.currentScale;
        this.fullHeight = this.baseSize * this.currentScale;
        this.width = this.fullWidth / 4;
        this.height = this.fullHeight;
    }

    draw(ctx) {
        if (!this.img.complete || this.img.width === 0) return;

        const spriteWidth = this.img.width / 4;
        const spriteHeight = this.img.height; 
        const sx = 0; // 4パターン画像の一番左（1コマ目）のみを使用

        ctx.save();

        if (this.isDying) {
            ctx.globalAlpha = (this.dyingTimer % 4 < 2) ? 0.3 : 1.0;
        } else {
            ctx.globalAlpha = 1.0;
        }

        ctx.globalCompositeOperation = "source-over";
        ctx.translate(this.x, this.y);
        
        if (this.isDying) {
            ctx.rotate(this.angle); 
        }

        ctx.drawImage(
            this.img,
            sx, 0,
            spriteWidth, spriteHeight,
            -(this.fullWidth / 4) / 2, 
            -this.fullHeight / 2,     
            this.fullWidth / 4,             
            this.fullHeight                  
        );

        if (this.isBomb && !this.isDying && !this.isDead) {
            const sec = Math.ceil(this.bombTimer / 60);
            ctx.fillStyle = (sec <= 3) ? "#ff3366" : "#ffffff";
            ctx.font = "bold 22px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.lineWidth = 4;
            ctx.strokeStyle = "#000000";
            
            ctx.strokeText(sec, 0, 0);
            ctx.fillText(sec, 0, 0);
        }

        ctx.restore();
    }

    checkCollision(circleX, circleY, circleRadius) {
        if (this.isDying) return false;
        const dist = Math.hypot(this.x - circleX, this.y - circleY);
        const virusRadius = this.width / 2; 
        return dist <= (circleRadius + virusRadius);
    }
}

// ==========================================
// 3. 青ウイルス クラス（ステルス）
// ==========================================
class VirusBlue {
    constructor(canvasWidth, canvasHeight, fixedX = null, fixedY = null, options = {}) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.type = 'blue';

        this.baseSize = 224;        
        this.currentScale = 1.0;  

        this.fullWidth = this.baseSize;
        this.fullHeight = this.baseSize;
        this.width = this.fullWidth / 4;
        this.height = this.fullHeight;

        if (fixedX !== null && fixedY !== null) {
            this.x = fixedX;
            this.y = fixedY;
        } else {
            this.x = Math.random() * (canvasWidth - 130) + 65;
            this.y = Math.random() * (canvasHeight - 130) + 65;
        }

        this.isBomb = options.isBomb || false;
        this.bombTimer = (options.bombTimeSec || 10) * 60;
        this.timeOver = false;

        this.stealthState = 'visible'; 
        this.stealthTimer = 0;
        this.alpha = 1.0;          

        this.isDying = false;
        this.dyingTimer = 0;
        this.dyingDuration = 30;
        this.angle = 0;
        this.isDead = false;
    }

    get img() {
        return virusImages[this.type];
    }

    isKilled() {
        if (this.isDying || this.alpha < 0.15) return; 
        this.isDying = true;
    }

    update() {
        if (this.isDying) {
            this.dyingTimer++;
            this.angle += 0.2; 
            if (this.dyingTimer >= this.dyingDuration) {
                this.isDead = true; 
            }
            return; 
        }

        if (this.isBomb) {
            this.bombTimer--;
            if (this.bombTimer <= 0) {
                this.bombTimer = 0;
                this.timeOver = true;
            }
        }

        this.stealthTimer++;

        if (this.stealthState === 'visible') {
            this.alpha = 1.0;
            if (this.stealthTimer >= 60) { 
                this.stealthState = 'fadingOut';
                this.stealthTimer = 0;
            }
        } 
        else if (this.stealthState === 'fadingOut') {
            this.alpha -= 0.05; 
            if (this.alpha <= 0) {
                this.alpha = 0;
                this.stealthState = 'invisible';
                this.stealthTimer = 0;
            }
        } 
        else if (this.stealthState === 'invisible') {
            this.alpha = 0;
            if (this.stealthTimer >= 60) { 
                this.stealthState = 'visible'; 
                this.stealthTimer = 0;
                this.alpha = 1.0;
            }
        }
    }

    draw(ctx) {
        if (!this.img.complete || this.img.width === 0) return;

        const spriteWidth = this.img.width / 4;
        const spriteHeight = this.img.height; 
        const sx = 0; // 1コマ目固定

        ctx.save();

        if (this.isDying) {
            ctx.globalAlpha = (this.dyingTimer % 4 < 2) ? 0.3 : 1.0;
        } else {
            ctx.globalAlpha = this.alpha;
        }

        ctx.globalCompositeOperation = "source-over";
        ctx.translate(this.x, this.y);
        
        if (this.isDying) {
            ctx.rotate(this.angle); 
        }

        ctx.drawImage(
            this.img,
            sx, 0,
            spriteWidth, spriteHeight,
            -(this.fullWidth / 4) / 2, 
            -this.fullHeight / 2,     
            this.fullWidth / 4,             
            this.fullHeight                  
        );

        if (this.isBomb && !this.isDying && !this.isDead) {
            const sec = Math.ceil(this.bombTimer / 60);
            ctx.fillStyle = (sec <= 3) ? "#ff3366" : "#ffffff";
            ctx.font = "bold 22px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.lineWidth = 4;
            ctx.strokeStyle = "#000000";
            
            ctx.strokeText(sec, 0, 0);
            ctx.fillText(sec, 0, 0);
        }

        ctx.restore();
    }

    checkCollision(circleX, circleY, circleRadius) {
        if (this.isDying || this.alpha < 0.15) return false;
        const dist = Math.hypot(this.x - circleX, this.y - circleY);
        const virusRadius = this.width / 2; 
        return dist <= (circleRadius + virusRadius);
    }
}

// ==========================================
// 4. 赤血球 クラス（味方・移動パターン対応版）
// ==========================================
class RedBloodCell {
    constructor(canvasWidth, canvasHeight, movement = { type: 'none' }) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;

        this.baseX = canvasWidth / 2;
        this.baseY = canvasHeight / 2;
        this.x = this.baseX;
        this.y = this.baseY;

        this.baseSize = 20; 
        this.width = this.baseSize;
        this.height = this.baseSize;

        this.animeTimer = Math.random() * 10; 
        this.scale = 1.0;

        this.moveType = movement.type || 'none';   
        this.speed = movement.speed || 0.02;       
        this.range = movement.range || 50;         
        this.moveAngle = movement.angleOffset || 0; 
    }

    update() {
        this.animeTimer += 0.05; 
        this.scale = 0.85 + Math.sin(this.animeTimer) * 0.15;

        this.width = this.baseSize * this.scale;
        this.height = this.baseSize * this.scale;

        if (this.moveType !== 'none') {
            this.moveAngle += this.speed;

            if (this.moveType === 'vertical') {
                this.y = this.baseY + Math.sin(this.moveAngle) * this.range;
            } 
            else if (this.moveType === 'horizontal') {
                this.x = this.baseX + Math.sin(this.moveAngle) * this.range;
            } 
            else if (this.moveType === 'ccw') {
                this.x = this.baseX + Math.cos(-this.moveAngle) * this.range;
                this.y = this.baseY + Math.sin(-this.moveAngle) * this.range;
            } 
            else if (this.moveType === 'cw') {
                this.x = this.baseX + Math.cos(this.moveAngle) * this.range;
                this.y = this.baseY + Math.sin(this.moveAngle) * this.range;
            }
        }
    }

    draw(ctx) {
        if (!rbcImg.complete || rbcImg.width === 0) return;

        ctx.save();
        ctx.translate(this.x, this.y);

        const pulseAlpha = 0.6 + Math.sin(this.animeTimer * 2.5) * 0.25; 
        const currentRadius = (this.width / 2) + 6;

        const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, currentRadius + 8);
        grad.addColorStop(0, `rgba(255, 255, 255, ${pulseAlpha})`);
        grad.addColorStop(0.5, `rgba(255, 255, 255, ${pulseAlpha * 0.6})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, currentRadius + 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 255, 255, ${pulseAlpha * 0.9})`;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 0, currentRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.drawImage(
            rbcImg,
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
        );

        ctx.restore();
    }

    checkCollision(circleX, circleY, circleRadius) {
        const dist = Math.hypot(this.x - circleX, this.y - circleY);
        const rbcRadius = 10 * this.scale; 
        return dist <= (circleRadius + rbcRadius);
    }
}

// ==========================================
// 5. 黄ウイルス クラス（その場で分裂して増殖する敵）
// ==========================================
class VirusYellow {
    constructor(canvasWidth, canvasHeight, fixedX = null, fixedY = null, options = {}) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.type = 'yellow';

        this.baseSize = 192;        
        this.currentScale = 1.0;  

        this.fullWidth = this.baseSize;
        this.fullHeight = this.baseSize; 
        this.width = this.fullWidth / 4;
        this.height = this.fullHeight;

        if (fixedX !== null && fixedY !== null) {
            this.x = fixedX;
            this.y = fixedY;
        } else {
            this.x = Math.random() * (canvasWidth - 100) + 50;
            this.y = Math.random() * (canvasHeight - 100) + 50;
        }

        this.isBomb = options.isBomb || false;
        this.bombTimer = (options.bombTimeSec || 10) * 60;
        this.timeOver = false;

        this.vx = 0;
        this.vy = 0;
        this.friction = 0.92;

        this.spawnTimer = 0;
        this.spawnInterval = (options.splitInterval !== undefined) ? options.splitInterval : (options.yellowSplitInterval !== undefined ? options.yellowSplitInterval : 180); 
        this.wantsToSplit = false;

        this.isDying = false;
        this.dyingTimer = 0;
        this.dyingDuration = 30;
        this.angle = 0;
        this.isDead = false;
    }

    get img() {
        return virusImages[this.type];
    }

    isKilled() {
        if (this.isDying) return; 
        this.isDying = true;
    }

    launch() {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 4;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
    }

    update() {
        if (this.isDying) {
            this.dyingTimer++;
            this.angle += 0.2; 
            if (this.dyingTimer >= this.dyingDuration) {
                this.isDead = true; 
            }
            return; 
        }

        if (this.isBomb) {
            this.bombTimer--;
            if (this.bombTimer <= 0) {
                this.bombTimer = 0;
                this.timeOver = true;
            }
        }

        if (Math.abs(this.vx) > 0.01 || Math.abs(this.vy) > 0.01) {
            this.x += this.vx;
            this.y += this.vy;
            this.vx *= this.friction;
            this.vy *= this.friction;

            if (this.x < 24) { this.x = 24; this.vx *= -1; }
            if (this.x > this.canvasWidth - 24) { this.x = this.canvasWidth - 24; this.vx *= -1; }
            if (this.y < 24) { this.y = 24; this.vy *= -1; }
            if (this.y > this.canvasHeight - 24) { this.y = this.canvasHeight - 24; this.vy *= -1; }
        }

        this.fullWidth = this.baseSize * this.currentScale;
        this.fullHeight = this.baseSize * this.currentScale;
        this.width = this.fullWidth / 4;
        this.height = this.fullHeight;

        this.spawnTimer++;
        if (this.spawnTimer >= this.spawnInterval) {
            this.spawnTimer = 0;
            this.wantsToSplit = true;
        }
    }

    draw(ctx) {
        if (!this.img.complete || this.img.width === 0) return;

        const spriteWidth = this.img.width / 4;
        const spriteHeight = this.img.height; 
        const sx = 0; // 1コマ目固定

        ctx.save();

        if (this.isDying) {
            ctx.globalAlpha = (this.dyingTimer % 4 < 2) ? 0.3 : 1.0;
        } else {
            ctx.globalAlpha = 1.0;
        }

        ctx.globalCompositeOperation = "source-over";
        ctx.translate(this.x, this.y);
        
        if (this.isDying) {
            ctx.rotate(this.angle); 
        }

        ctx.drawImage(
            this.img,
            sx, 0,
            spriteWidth, spriteHeight,
            -(this.fullWidth / 4) / 2, 
            -this.fullHeight / 2,     
            this.fullWidth / 4,             
            this.fullHeight                  
        );

        if (this.isBomb && !this.isDying && !this.isDead) {
            const sec = Math.ceil(this.bombTimer / 60);
            ctx.fillStyle = (sec <= 3) ? "#ff3366" : "#ffffff";
            ctx.font = "bold 22px sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.lineWidth = 4;
            ctx.strokeStyle = "#000000";
            
            ctx.strokeText(sec, 0, 0);
            ctx.fillText(sec, 0, 0);
        }

        ctx.restore();
    }

    checkCollision(circleX, circleY, circleRadius) {
        if (this.isDying) return false;
        const dist = Math.hypot(this.x - circleX, this.y - circleY);
        const virusRadius = this.width / 2; 
        return dist <= (circleRadius + virusRadius);
    }
}

// ==========================================
// 6. 白血球 クラス（守るべき味方）
// ==========================================
class WhiteBloodCell {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;

        this.x = canvasWidth / 2 - 60;
        this.y = canvasHeight / 2 - 60;

        this.baseSize = 56; 
        this.width = this.baseSize;
        this.height = this.baseSize;

        this.animeTimer = Math.random() * 10; 
        this.scale = 1.0;
        this.isDead = false; 
    }

    update(virusesArray) {
        if (this.isDead) return;

        this.animeTimer += 0.05;
        this.scale = 0.90 + Math.sin(this.animeTimer) * 0.10;

        this.width = this.baseSize * this.scale;
        this.height = this.baseSize * this.scale;

        const wbcRadius = (this.baseSize / 2) * this.scale; 

        for (let i = 0; i < virusesArray.length; i++) {
            const v = virusesArray[i];
            if (v.isDying) continue; 

            if (v.type === 'blue' && v.alpha < 0.15) continue;

            const dist = Math.hypot(this.x - v.x, this.y - v.y);
            const virusRadius = v.width / 2; 

            if (dist <= (wbcRadius + virusRadius)) {
                this.isDead = true;
                break;
            }
        }
    }

    draw(ctx) {
        if (this.isDead) return; 
        if (!wbcImg.complete || wbcImg.width === 0) return;

        ctx.save();
        ctx.translate(this.x, this.y);

        ctx.drawImage(
            wbcImg,
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
        );

        ctx.restore();
    }

    checkCollision(circleX, circleY, circleRadius) {
        return false; 
    }
}

// ==========================================
// 7. ボスウイルスクラス
// ==========================================
class VirusBoss {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.type = 'boss_purple';

        this.x = canvasWidth / 2;
        this.y = canvasHeight / 2;

        this.baseSize = 512; 
        
        this.maxHp = 20;     
        this.hp = 20;

        this.currentScale = 1.0;
        this.fullWidth = this.baseSize;
        this.fullHeight = this.baseSize;

        this.width = this.fullWidth / 4;
        this.height = this.fullHeight;

        this.animeTimer = 0;
        this.isDead = false;

        this.damageFlashTimer = 0; 
        this.isDying = false;      
        this.dyingTimer = 0;       
        this.dyingDuration = 60;   
        this.angle = 0;
    }

    damage() {
        if (this.isDying || this.isDead) return;

        this.hp--;
        this.damageFlashTimer = 8;

        if (this.hp <= 0) {
            this.hp = 0;
            this.isDying = true; 
        }
    }

    update() {
        if (this.isDying) {
            this.dyingTimer++;
            this.angle += 0.15;

            const progress = this.dyingTimer / this.dyingDuration;
            const deathScale = 1.0 + progress * 2.2; 

            this.fullWidth = this.baseSize * this.currentScale * deathScale;
            this.fullHeight = this.baseSize * this.currentScale * deathScale;

            if (this.dyingTimer >= this.dyingDuration) {
                this.isDead = true;
            }
            return;
        }

        if (this.damageFlashTimer > 0) {
            this.damageFlashTimer--;
        }

        this.animeTimer += 0.05;

        const hpRatio = 0.25 + (this.hp / this.maxHp) * 0.75;
        
        this.currentScale = hpRatio;
        this.fullWidth = this.baseSize * this.currentScale;
        this.fullHeight = this.baseSize * this.currentScale * (1.0 + Math.sin(this.animeTimer) * 0.05);

        this.width = this.fullWidth / 4;
        this.height = this.fullHeight;
    }

    draw(ctx) {
        if (!bossImg.complete || bossImg.width === 0) return;

        const spriteWidth = bossImg.width / 4;
        const spriteHeight = bossImg.height; 
        const sx = 0; // 1コマ目固定

        ctx.save();

        if (this.isDying) {
            ctx.globalAlpha = (this.dyingTimer % 4 < 2) ? 0.3 : 1.0;
        } else if (this.damageFlashTimer > 0) {
            ctx.globalAlpha = (this.damageFlashTimer % 2 === 0) ? 0.4 : 1.0;
        } else {
            ctx.globalAlpha = 1.0;
        }

        ctx.translate(this.x, this.y);

        if (this.isDying) {
            ctx.rotate(this.angle);
        }

        ctx.drawImage(
            bossImg,
            sx, 0,
            spriteWidth, spriteHeight,
            -(this.fullWidth / 4) / 2,
            -this.fullHeight / 2,
            this.fullWidth / 4,
            this.fullHeight
        );

        ctx.restore();
    }

    checkCollision(circleX, circleY, circleRadius) {
        return false;
    }
}