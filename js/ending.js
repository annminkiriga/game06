// ■ js/ending.js (インターバル追加＆パーティクル爆発演出 完全版)

let endingTimer = 0;
let endingStep = 0;
let endingCircles = [];
let endingParticles = [];
let endingFadeAlpha = 0;
let endingStepTimer = 0;

// アニメーション制御用変数
let endingSubState = 0; 
let endingTextAlpha = 1.0; // テキストの透明度制御

function startEnding() {
    gameState = 'ending';
    endingTimer = 0;
    endingStep = 0;
    endingStepTimer = 0;
    endingSubState = 0;
    endingTextAlpha = 1.0;
    endingCircles = [];
    endingParticles = [];
    endingFadeAlpha = 0;

    stopAllBGM();
    if (sounds.bgmEnding) {
        playBGM(sounds.bgmEnding);
    }

    updateUI();
}

// タップ（クリック）によるスキップ処理
function skipEnding() {
    if (gameState !== 'ending') return;
    stopAllBGM();
    endingCircles = [];
    endingParticles = [];
    gameState = 'title';
    updateUI();
}

// エンディング専用のパーティクル生成（本編のcreateExplosion相当）
function createEndingExplosion(x, y, radius) {
    const particleCount = Math.floor(radius * 0.6) + 15;
    for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        endingParticles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: Math.random() * 3.5 + 1.5,
            alpha: 1.0,
            decay: Math.random() * 0.02 + 0.015,
            color: "rgba(0, 210, 255, 0.9)"
        });
    }
}

function updateEnding() {
    endingTimer++;
    endingStepTimer++;

    // パーティクル更新
    for (let i = endingParticles.length - 1; i >= 0; i--) {
        const p = endingParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        if (p.alpha <= 0) endingParticles.splice(i, 1);
    }

    // 1ステップの時間設定 (表示:約6秒 ＋ 切り替えの間:約1秒 ＝ 合計約7秒 / 420フレーム)
    const STEP_DURATION = 420; 
    const INTERVAL_START = 360; // 360フレーム目からブラックアウト開始

    // 各ステップの切り替え前（約1秒間）のテキストフェードアウト・間（インターバル）設定
    if (endingStepTimer >= INTERVAL_START && endingStep < 4) {
        endingTextAlpha = Math.max(0, 1.0 - (endingStepTimer - INTERVAL_START) / 30);
    } else {
        endingTextAlpha = 1.0;
    }

    // 各配列の演出制御
    if (endingStep === 0) {
        // 【配列①】Thank you for playing! / Cure Attack! ALL STAGES CLEARED
        if (endingStepTimer === 30) {
            const outerY = [60, 60, 315, 315, 315];
            const outerX = [90, 285, 60, 187.5, 315];
            for (let i = 0; i < 5; i++) {
                endingCircles.push({
                    x: outerX[i],
                    y: outerY[i],
                    radius: 8,
                    targetRadius: 35,
                    expanding: true
                });
            }
        }

        endingCircles.forEach(c => {
            if (c.expanding && c.radius < c.targetRadius) {
                c.radius += 0.75;
            }
        });

        if (endingStepTimer === 180 && endingCircles.length > 0) {
            triggerEndingChain();
        }

        if (endingStepTimer >= STEP_DURATION) {
            nextEndingStep();
        }
    }
    else if (endingStep === 1) {
        // 【配列②】Game design / アンミン Annmin
        if (endingStepTimer === 30) {
            endingCircles = [
                { x: 187.5, y: 70, radius: 8, targetRadius: 35, expanding: true },
                { x: 310, y: 290, radius: 8, targetRadius: 35, expanding: true },
                { x: 65, y: 290, radius: 8, targetRadius: 35, expanding: true }
            ];
        }

        endingCircles.forEach(c => {
            if (c.expanding && c.radius < c.targetRadius) {
                c.radius += 0.75;
            }
        });

        if (endingStepTimer === 170 && endingCircles.length > 0) {
            endingCircles.forEach(c => createEndingExplosion(c.x, c.y, c.radius));
            endingCircles = [];
        }

        if (endingStepTimer >= STEP_DURATION) {
            nextEndingStep();
        }
    }
    else if (endingStep === 2) {
        // 【配列③】GRAPHICS & PROGRAMMING / ジェミニ Gemini
        if (endingStepTimer === 30) {
            const center = { x: 187.5, y: 187.5 };
            const count = 8;
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 / count) * i;
                endingCircles.push({
                    x: center.x + Math.cos(angle) * 140,
                    y: center.y + Math.sin(angle) * 110,
                    radius: 5,
                    targetRadius: 22,
                    expanding: true
                });
            }
        }

        endingCircles.forEach(c => {
            if (c.expanding && c.radius < c.targetRadius) {
                c.radius += 0.6;
            }
        });

        if (endingStepTimer === 180 && endingCircles.length > 0) {
            triggerEndingChain();
        }

        if (endingStepTimer >= STEP_DURATION) {
            nextEndingStep();
        }
    }
    else if (endingStep === 3) {
        // 【配列④】MUSIC & SOUND EFFECTS / 魔王魂 maou damashii
        if (endingStepTimer === 30 && endingSubState === 0) {
            endingSubState = 1;
            for (let i = 0; i < 5; i++) {
                endingCircles.push({
                    x: 60 + i * 63.75,
                    y: 80,
                    radius: 6,
                    targetRadius: 28,
                    expanding: true
                });
            }
        }

        if (endingStepTimer === 140 && endingSubState === 1) {
            triggerEndingChain();
            endingSubState = 2;
        }

        if (endingStepTimer === 190 && endingSubState === 2) {
            endingSubState = 3;
            for (let i = 0; i < 5; i++) {
                endingCircles.push({
                    x: 315 - i * 63.75,
                    y: 295,
                    radius: 6,
                    targetRadius: 28,
                    expanding: true
                });
            }
        }

        if (endingStepTimer === 290 && endingSubState === 3) {
            triggerEndingChain();
            endingSubState = 4;
        }

        endingCircles.forEach(c => {
            if (c.expanding && c.radius < c.targetRadius) {
                c.radius += 0.75;
            }
        });

        if (endingStepTimer >= STEP_DURATION) {
            nextEndingStep();
        }
    }
    else if (endingStep === 4) {
        // 【配列⑤】CONGRATULATIONS!
        if (endingStepTimer === 30) {
            endingCircles = [
                { x: 60, y: 60, radius: 8, targetRadius: 45, expanding: true },
                { x: 315, y: 60, radius: 8, targetRadius: 45, expanding: true },
                { x: 60, y: 315, radius: 8, targetRadius: 45, expanding: true },
                { x: 315, y: 315, radius: 8, targetRadius: 45, expanding: true }
            ];
        }

        if (endingStepTimer === 130) {
            endingCircles.push({
                x: 187.5, y: 187.5, radius: 5, targetRadius: 55, expanding: true, isCenter: true
            });
        }

        endingCircles.forEach(c => {
            if (c.expanding && c.radius < c.targetRadius) {
                c.radius += 0.9;
            }
        });

        if (endingStepTimer === 250 && endingCircles.length > 0) {
            endingCircles.forEach(c => createEndingExplosion(c.x, c.y, c.radius));
            endingCircles = [];
        }

        // ラストの超低速ジワーッとフェードアウト
        if (endingStepTimer >= 300) {
            endingFadeAlpha += 0.004;
            if (endingFadeAlpha >= 1.0) {
                endingFadeAlpha = 1.0;
                stopAllBGM();
                gameState = 'title';
                updateUI();
            }
        }
    }
}

function nextEndingStep() {
    endingStep++;
    endingStepTimer = 0;
    endingSubState = 0;
    endingTextAlpha = 1.0;
    endingCircles = [];
}

// 連鎖消滅演出＋弾ける爆発エフェクトの呼び出し
function triggerEndingChain() {
    if (endingCircles.length === 0) return;
    
    const c = endingCircles.shift();
    createEndingExplosion(c.x, c.y, c.radius);

    if (endingCircles.length > 0) {
        setTimeout(() => {
            if (gameState === 'ending') {
                triggerEndingChain();
            }
        }, 150);
    }
}

function drawEnding(ctx) {
    ctx.fillStyle = "#0a0a10";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 円の描画
    endingCircles.forEach(c => {
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 180, 255, 0.25)";
        ctx.fill();
        ctx.strokeStyle = "rgba(0, 210, 255, 0.8)";
        ctx.lineWidth = 3;
        ctx.stroke();
    });

    // パーティクル（爆発エフェクト）描画
    for (let p of endingParticles) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
    }

    // 各ステップのテキスト描画（透明度 endingTextAlpha による滑らかな切り替え）
    ctx.save();
    ctx.globalAlpha = endingTextAlpha;
    ctx.textAlign = "center";

    if (endingStep === 0) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText("Thank you for playing!", canvas.width / 2, 140);

        ctx.fillStyle = "#ffea00";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("Cure Attack!", canvas.width / 2, 195);

        ctx.fillStyle = "#00b4ff";
        ctx.font = "bold 16px sans-serif";
        ctx.fillText("ALL STAGES CLEARED", canvas.width / 2, 235);
    }
    else if (endingStep === 1) {
        ctx.fillStyle = "#888";
        ctx.font = "bold 14px sans-serif";
        ctx.fillText("Game design", canvas.width / 2, 160);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("アンミン Annmin", canvas.width / 2, 205);
    }
    else if (endingStep === 2) {
        ctx.fillStyle = "#888";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText("GRAPHICS & PROGRAMMING", canvas.width / 2, 160);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("ジェミニ Gemini", canvas.width / 2, 205);
    }
    else if (endingStep === 3) {
        ctx.fillStyle = "#888";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText("MUSIC & SOUND EFFECTS", canvas.width / 2, 160);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText("魔王魂 maou damashii", canvas.width / 2, 205);
    }
    else if (endingStep === 4) {
        const flash = Math.floor(Date.now() / 200) % 2 === 0;
        ctx.fillStyle = flash ? "#ffea00" : "#ff3366";
        ctx.font = "bold 26px sans-serif";
        ctx.fillText("CONGRATULATIONS!", canvas.width / 2, 195);
    }

    ctx.restore();

    // フェードアウト用黒オーバーレイ
    if (endingFadeAlpha > 0) {
        ctx.fillStyle = `rgba(0, 0, 0, ${endingFadeAlpha})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
}
