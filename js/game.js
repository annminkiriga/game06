// ■ game.js (軽量化・サウンドプール・プリロード対応 完全版)

// 1. キャンバスの準備
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 375;
canvas.height = 375;

const titleImg = new Image();
titleImg.src = 'images/title01.png';

ctx.imageSmoothingEnabled = false;

const uiText = document.querySelector('.ui-text');
const uiPlayControls = document.getElementById('ui-play-controls');
const uiPauseMenu = document.getElementById('ui-pause-menu');
const uiButtonsDiv = document.getElementById('ui-buttons');

const btnPause = document.getElementById('btn-pause');
const btnResume = document.getElementById('btn-resume');
const btnPauseBack = document.getElementById('btn-pause-back');
const btnAction = document.getElementById('btn-action');
const btnBack = document.getElementById('btn-back');

// ==========================================
// ★ サウンド管理 & サウンドプール（メモリリーク防止）
// ==========================================
const sounds = {
    bgmSelect: new Audio('sounds/maou_bgm_cyber21.mp3'),
    bgmPlay: new Audio('sounds/maou_bgm_cyber44.mp3'),
    bgmBoss: new Audio('sounds/maou_bgm_cyber27.mp3'),
    bgmEnding: new Audio('sounds/maou_bgm_cyber04.mp3')
};

sounds.bgmSelect.loop = true;
sounds.bgmPlay.loop = true;
sounds.bgmBoss.loop = true;
sounds.bgmEnding.loop = true;

// SE用のサウンドプール（cloneNodeを使わず、事前に複数作成して回す）
const sePools = {
    seClear: Array.from({ length: 2 }, () => new Audio('sounds/maou_se_magical01.wav')),
    seBossClear: Array.from({ length: 2 }, () => new Audio('sounds/maou_se_effect11.wav')),
    seTapCircle: Array.from({ length: 6 }, () => new Audio('sounds/maou_se_magic_ice01.wav')),
    seKillVirus: Array.from({ length: 6 }, () => new Audio('sounds/maou_se_system20.wav'))
};

const poolIndexes = {
    seClear: 0,
    seBossClear: 0,
    seTapCircle: 0,
    seKillVirus: 0
};

let currentBgm = null;
let isAudioUnlocked = false;

// cloneNodeを使わずプールから再生する軽量関数
function playSE(seKey) {
    const pool = sePools[seKey];
    if (!pool) return;
    
    const audio = pool[poolIndexes[seKey]];
    audio.currentTime = 0;
    audio.play().catch(() => {});
    
    poolIndexes[seKey] = (poolIndexes[seKey] + 1) % pool.length;
}

// ==========================================
// ★ 素材の事前ロード（プリロード機能）
// ==========================================
let isPreloaded = false;

function preloadAssets() {
    const imagesToLoad = [
        titleImg, mapImg, rbcImg, wbcImg, bossImg,
        virusImages.red, virusImages.blue, virusImages.yellow
    ];

    const audioToLoad = [
        sounds.bgmSelect, sounds.bgmPlay, sounds.bgmBoss, sounds.bgmEnding,
        ...sePools.seClear, ...sePools.seBossClear, ...sePools.seTapCircle, ...sePools.seKillVirus
    ];

    let loadedCount = 0;
    const totalAssets = imagesToLoad.length + audioToLoad.length;

    function checkProgress() {
        loadedCount++;
        if (loadedCount >= totalAssets) {
            isPreloaded = true;
        }
    }

    imagesToLoad.forEach(img => {
        if (img.complete) {
            checkProgress();
        } else {
            img.onload = checkProgress;
            img.onerror = checkProgress;
        }
    });

    audioToLoad.forEach(audio => {
        audio.preload = 'auto';
        audio.addEventListener('canplaythrough', checkProgress, { once: true });
        setTimeout(checkProgress, 1500); // 遅延対策のセーフティ
    });
}

// 起動時にプリロード開始
preloadAssets();

function unlockAudio() {
    if (isAudioUnlocked) return Promise.resolve();
    
    return new Promise((resolve) => {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
            const context = new AudioContext();
            if (context.state === 'suspended') {
                context.resume();
            }
            const buffer = context.createBuffer(1, 1, 22050);
            const source = context.createBufferSource();
            source.buffer = buffer;
            source.connect(context.destination);
            source.start(0);
        }

        const allAudioList = [
            sounds.bgmSelect, sounds.bgmPlay, sounds.bgmBoss, sounds.bgmEnding,
            ...sePools.seClear, ...sePools.seBossClear, ...sePools.seTapCircle, ...sePools.seKillVirus
        ];

        const unlockPromises = allAudioList.map(audio => {
            audio.muted = true;
            const p = audio.play();
            if (p !== undefined) {
                return p.then(() => {
                    audio.pause();
                    audio.muted = false;
                    audio.currentTime = 0;
                }).catch(() => {
                    audio.muted = false;
                });
            }
            audio.muted = false;
            return Promise.resolve();
        });

        Promise.all(unlockPromises).then(() => {
            isAudioUnlocked = true;
            resolve();
        });
    });
}

function playBGM(bgmAudio) {
    if (currentBgm === bgmAudio) return;
    stopAllBGM();

    currentBgm = bgmAudio;
    if (currentBgm) {
        currentBgm.currentTime = 0;
        currentBgm.play().catch(err => {});
    }
}

function stopAllBGM() {
    if (currentBgm) {
        currentBgm.pause();
        currentBgm.currentTime = 0;
    }
    currentBgm = null;
}

function pauseBGM() {
    if (currentBgm) {
        currentBgm.pause();
    }
}

function resumeBGM() {
    if (currentBgm) {
        currentBgm.play().catch(err => {});
    }
}

function drawRoundRect(ctx, x, y, width, height, radius) {
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(x, y, width, height, radius);
    } else {
        if (width < 2 * radius) radius = width / 2;
        if (height < 2 * radius) radius = height / 2;
        ctx.moveTo(x + radius, y);
        ctx.arcTo(x + width, y, x + width, y + height, radius);
        ctx.arcTo(x + width, y + height, x, y + height, radius);
        ctx.arcTo(x, y + height, x, y, radius);
        ctx.arcTo(x, y, x + width, y, radius);
    }
}

// ==========================================
// レコード（記録）管理処理 (localStorage)
// ==========================================
const RECORD_STORAGE_KEY = 'virus_game_records';

function getRecord(stageNum) {
    try {
        const data = localStorage.getItem(RECORD_STORAGE_KEY);
        if (!data) return null;
        const records = JSON.parse(data);
        return records[stageNum] || null;
    } catch (e) {
        return null;
    }
}

function saveRecord(stageNum, rank, scoreValue, isTimeBased) {
    try {
        const data = localStorage.getItem(RECORD_STORAGE_KEY);
        let records = data ? JSON.parse(data) : {};
        const oldRecord = records[stageNum];

        const rankPriority = { 'S': 4, 'A': 3, 'B': 2, 'C': 1 };
        let isUpdated = false;

        if (!oldRecord) {
            isUpdated = true;
        } else {
            const oldPriority = rankPriority[oldRecord.rank] || 0;
            const newPriority = rankPriority[rank] || 0;

            if (newPriority > oldPriority) {
                isUpdated = true;
            } else if (newPriority === oldPriority) {
                if (scoreValue < oldRecord.scoreValue) {
                    isUpdated = true;
                }
            }
        }

        if (isUpdated) {
            records[stageNum] = {
                rank: rank,
                scoreValue: scoreValue,
                isTimeBased: isTimeBased
            };
            localStorage.setItem(RECORD_STORAGE_KEY, JSON.stringify(records));
        }
    } catch (e) {
        console.error("Failed to save record:", e);
    }
}

// ゲーム状態変数
let isPressing = false;
let currentCircle = null;
let fixedCircles = [];
let particles = [];
let lineEffects = [];
let viruses = [];
let lastAngle = null;

let rbcList = [];         
let wbcList = [];         
let boss = null;

let bossIntroTimer = 0;
const BOSS_INTRO_DURATION = 120;

let gameState = 'title';
let currentStageCursor = 1;
let selectedStage = 1;
let virusSpawnTimer = 0;
const SPAWN_INTERVAL = 60; 

const GROWTH_SPEED = 9;     
const MAX_GROWTH_PER_FRAME = 7.0; 

let tapCount = 0;
let stageKillCount = 0; 
let stageSpawnedCount = 0; 

let startTime = 0;
let clearTimeSec = 0;
let clearRank = 'C';
let specialTitle = '';
let isDefenseStage = false;
let chainTimeouts = [];

canvas.addEventListener('mousedown', startPress);
canvas.addEventListener('mousemove', movePress);
canvas.addEventListener('mouseup', endPress);

canvas.addEventListener('touchstart', (e) => { e.preventDefault(); startPress(e); }, { passive: false });
canvas.addEventListener('touchmove', (e) => { e.preventDefault(); movePress(e); }, { passive: false });
canvas.addEventListener('touchend', (e) => { e.preventDefault(); endPress(); }, { passive: false });

btnAction.addEventListener('click', handleActionBtn);
btnBack.addEventListener('click', backToStageSelect);

btnPause.addEventListener('click', triggerPause);
btnResume.addEventListener('click', triggerResume);
btnPauseBack.addEventListener('click', backToStageSelect);

function getMaxStages() {
    return (typeof MAX_STAGES !== 'undefined') ? MAX_STAGES : (STAGE_DATA.length - 1);
}

function backToStageSelect() {
    gameState = 'stage_select';
    playBGM(sounds.bgmSelect); 
    updateUI();
}

function triggerPause() {
    if (gameState !== 'playing') return;
    gameState = 'paused';
    isPressing = false;
    currentCircle = null;
    pauseBGM();
    updateUI();
}

function triggerResume() {
    if (gameState !== 'paused') return;
    gameState = 'playing';
    resumeBGM();
    updateUI();
}

// タップ・マウス座標をCanvasの解像度(375x375)に正確補正する関数
function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    const canvasX = ((clientX - rect.left) / rect.width) * canvas.width;
    const canvasY = ((clientY - rect.top) / rect.height) * canvas.height;
    return { x: canvasX, y: canvasY };
}

function spawnVirus() {
    const stageInfo = STAGE_DATA[selectedStage];
    if (!stageInfo) return;

    const randType = stageInfo.spawnTypes[Math.floor(Math.random() * stageInfo.spawnTypes.length)];

    let spawnX, spawnY;
    
    if (wbcList.length > 0) {
        let isSafe = false;
        let attempts = 0;
        
        while (!isSafe && attempts < 30) {
            spawnX = Math.random() * (canvas.width - 100) + 50;
            spawnY = Math.random() * (canvas.height - 100) + 50;
            
            let tooClose = false;
            for (let wbc of wbcList) {
                const dist = Math.hypot(spawnX - wbc.x, spawnY - wbc.y);
                if (dist < 110) {
                    tooClose = true;
                    break;
                }
            }
            if (!tooClose) {
                isSafe = true;
            }
            attempts++;
        }
    } else {
        spawnX = Math.random() * (canvas.width - 100) + 50;
        spawnY = Math.random() * (canvas.height - 100) + 50;
    }

    let isBomb = false;
    let bombTimeSec = 10;

    if (stageInfo.bombRate && Math.random() < stageInfo.bombRate) {
        isBomb = true;
        if (stageInfo.bombTimeSec) {
            bombTimeSec = stageInfo.bombTimeSec;
        } else if (randType === 'blue') {
            bombTimeSec = Math.floor(Math.random() * 3) + 8;
        } else if (randType === 'yellow') {
            bombTimeSec = Math.floor(Math.random() * 5) + 4;
        }
    }

    const options = { 
        isBomb: isBomb, 
        bombTimeSec: bombTimeSec,
        growSpeed: stageInfo.redGrowSpeed,
        splitInterval: stageInfo.yellowSplitInterval
    };

    if (randType === 'red') {
        viruses.push(new Virus(canvas.width, canvas.height, spawnX, spawnY, options));
    } else if (randType === 'blue') {
        viruses.push(new VirusBlue(canvas.width, canvas.height, spawnX, spawnY, options));
    } else if (randType === 'yellow') {
        viruses.push(new VirusYellow(canvas.width, canvas.height, spawnX, spawnY, options));
    }
}

function startPress(e) {
    const coords = getCanvasCoords(e);
    const maxStages = getMaxStages();

    if (gameState === 'ending') {
        skipEnding();
        return;
    }

    if (gameState === 'title') {
        unlockAudio().then(() => {
            gameState = 'stage_select';
            playBGM(sounds.bgmSelect); 
            updateUI();
        });
        return;
    }

    unlockAudio();

    if (gameState === 'stage_select') {
        if (coords.x >= 40 && coords.x <= 90 && coords.y >= 190 && coords.y <= 240) {
            currentStageCursor--;
            if (currentStageCursor < 1) currentStageCursor = maxStages;
            updateUI();
            return;
        }

        if (coords.x >= 285 && coords.x <= 335 && coords.y >= 190 && coords.y <= 240) {
            currentStageCursor++;
            if (currentStageCursor > maxStages) currentStageCursor = 1;
            updateUI();
            return;
        }

        if (coords.x >= 110 && coords.x <= 265 && coords.y >= 190 && coords.y <= 240) {
            selectedStage = currentStageCursor;
            initGame(selectedStage);
            return;
        }
        return;
    }

    if (gameState === 'playing') {
        let clickedCircleIndex = -1;
        for (let i = fixedCircles.length - 1; i >= 0; i--) {
            const c = fixedCircles[i];
            const dist = Math.hypot(coords.x - c.x, coords.y - c.y);
            if (dist <= c.radius) {
                clickedCircleIndex = i;
                break; 
            }
        }

        if (clickedCircleIndex !== -1) {
            tapCount++;

            const connectedIndices = [...new Set(findConnectedCircles(clickedCircleIndex))];
            const originCircle = fixedCircles[clickedCircleIndex];

            const chainedCircles = connectedIndices.map(index => {
                const c = fixedCircles[index];
                const dist = Math.hypot(c.x - originCircle.x, c.y - originCircle.y);
                return { circle: c, dist: dist };
            });
            chainedCircles.sort((a, b) => a.dist - b.dist);

            const sortedIndices = connectedIndices.sort((a, b) => b - a);
            sortedIndices.forEach(index => {
                fixedCircles.splice(index, 1);
            });

            const CHAIN_DELAY_MS = 200;

            chainedCircles.forEach((item, order) => {
                const timeoutId = setTimeout(() => {
                    if (gameState !== 'playing') return;

                    const target = item.circle;
                    playSE('seTapCircle');
                    createExplosion(target.x, target.y, target.radius);

                    for (let j = viruses.length - 1; j >= 0; j--) {
                        if (viruses[j].checkCollision(target.x, target.y, target.radius)) {
                            if (!viruses[j].isDying) {
                                playSE('seKillVirus');
                                viruses[j].isKilled();
                                stageKillCount++;
                            }
                        }
                    }
                }, order * CHAIN_DELAY_MS);
                chainTimeouts.push(timeoutId);
            });

            return;
        }

        isPressing = true;
        currentCircle = {
            x: coords.x,
            y: coords.y,
            radius: 10, 
            color: "rgba(0, 180, 255, 0.25)"
        };
        lastAngle = null; 
    }
}

function findConnectedCircles(startIndex) {
    const connected = [startIndex];
    const queue = [startIndex];

    while (queue.length > 0) {
        const currentIndex = queue.shift();
        const currentCircle = fixedCircles[currentIndex];

        for (let i = 0; i < fixedCircles.length; i++) {
            if (connected.includes(i)) continue;

            const otherCircle = fixedCircles[i];
            const dist = Math.hypot(currentCircle.x - otherCircle.x, currentCircle.y - otherCircle.y);
            
            if (dist <= (currentCircle.radius + otherCircle.radius)) {
                connected.push(i);
                queue.push(i);
            }
        }
    }
    return connected;
}

function movePress(e) {
    if (gameState !== 'playing') return;
    if (!isPressing || !currentCircle) return;

    const coords = getCanvasCoords(e);
    const currentAngle = Math.atan2(coords.y - currentCircle.y, coords.x - currentCircle.x);

    if (lastAngle !== null) {
        let angleDiff = currentAngle - lastAngle;
        if (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        if (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

        const absAngleDiff = Math.abs(angleDiff);

        let growth = absAngleDiff * GROWTH_SPEED; 
        if (growth > MAX_GROWTH_PER_FRAME) growth = MAX_GROWTH_PER_FRAME;

        let isBlocked = false;
        for (let i = 0; i < rbcList.length; i++) {
            if (rbcList[i].checkCollision(currentCircle.x, currentCircle.y, currentCircle.radius)) {
                isBlocked = true;
                break;
            }
        }

        if (isBlocked) {
            growth = 0;
        }

        currentCircle.radius += growth; 
    }
    lastAngle = currentAngle;
}

function endPress() {
    if (gameState !== 'playing') return;
    if (!isPressing) return;
    isPressing = false;

    if (currentCircle) {
        if (currentCircle.radius > 15) {
            fixedCircles.push(currentCircle);
        }
        currentCircle = null;
    }
}

function createExplosion(x, y, radius) {
    // 描画負荷軽減のため生成上限を調整
    if (particles.length > 120) return;

    const particleCount = Math.floor(radius * 0.4) + 12; 
    
    for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2; 

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: Math.random() * 3.5 + 1.5, 
            alpha: 1, 
            decay: Math.random() * 0.025 + 0.02, 
            color: "rgba(0, 210, 255, 0.9)"
        });
    }
}

function createWbcDeathEffect(x, y) {
    const numLines = 8;
    const length = 12;
    const speed = 4;

    for (let i = 0; i < numLines; i++) {
        const angle = (Math.PI * 2 / numLines) * i;
        lineEffects.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            angle: angle,
            length: length,
            life: 1.0,       
            decay: 0.04,     
            color: "#ffffff" 
        });
    }
}

function calculateClearRank() {
    clearTimeSec = Math.floor((Date.now() - startTime) / 1000);
    specialTitle = '';

    const stageInfo = STAGE_DATA[selectedStage];
    const isTimeBased = isDefenseStage || Boolean(stageInfo && stageInfo.boss) || Boolean(stageInfo && stageInfo.targetKillCount);

    if (isTimeBased) {
        if (clearTimeSec <= 15) {
            clearRank = 'S';
            specialTitle = 'GOD SPEED！！';
        } else if (clearTimeSec <= 30) {
            clearRank = 'A';
        } else if (clearTimeSec <= 45) {
            clearRank = 'B';
        } else {
            clearRank = 'C';
        }
    } else {
        if (tapCount <= 1) {
            clearRank = 'S';
            specialTitle = 'ONE TAP DESTROYED！！';
        } else if (tapCount <= 3) {
            clearRank = 'A';
        } else if (tapCount <= 5) {
            clearRank = 'B';
        } else {
            clearRank = 'C';
        }
    }

    const scoreVal = isTimeBased ? clearTimeSec : tapCount;
    saveRecord(selectedStage, clearRank, scoreVal, isTimeBased);
}

function updateUI() {
    if (!uiText) return;

    uiPlayControls.style.display = 'none';
    uiPauseMenu.style.display = 'none';
    uiButtonsDiv.style.display = 'none';

    if (gameState === 'title') {
        uiText.innerText = "画面をタップしてスタート！";
    } 
    else if (gameState === 'stage_select') {
        const currentStageInfo = STAGE_DATA[currentStageCursor];
        if (currentStageInfo) {
            uiText.innerText = `【${currentStageInfo.title}】\n${currentStageInfo.description}`;
        }
    } 
    else if (gameState === 'playing') {
        const currentStageInfo = STAGE_DATA[selectedStage];
        if (currentStageInfo) {
            uiText.innerText = `【${currentStageInfo.title} プレイ中】\n${currentStageInfo.description}`;
        } else {
            uiText.innerText = `STAGE ${selectedStage} プレイ中！\nすべてのウイルスを駆逐しろ！`;
        }
        uiPlayControls.style.display = 'block';
    } 
    else if (gameState === 'paused') {
        uiText.innerText = `⏸ STAGE ${selectedStage} 一時停止中 ⏸\n再開するか、ステージ選択に戻ることができます。`;
        uiPauseMenu.style.display = 'block';
    } 
    else if (gameState === 'clear') {
        let resultDetail = "";
        const stageInfo = STAGE_DATA[selectedStage];
        const isTimeBased = isDefenseStage || Boolean(stageInfo && stageInfo.boss) || Boolean(stageInfo && stageInfo.targetKillCount);

        if (isTimeBased) {
            resultDetail = `クリアタイム: ${clearTimeSec}秒`;
        } else {
            resultDetail = `使用タップ数: ${tapCount}回`;
        }
        
        uiText.innerText = `✨ STAGE ${selectedStage} クリア！ ✨\n${resultDetail} / 評価: 【${clearRank}】ランク\n${specialTitle ? specialTitle + "\n" : ""}お見事！ウイルスを完全に死滅させました！`;
        uiButtonsDiv.style.display = 'block';

        if (selectedStage === getMaxStages()) {
            btnAction.innerText = "エンディングへ";
            btnAction.style.display = 'block';
            btnBack.innerText = "ステージ選択に戻る";
        } else if (selectedStage < getMaxStages()) {
            btnAction.innerText = "次のステージへ";
            btnAction.style.display = 'block';
            btnBack.innerText = "ステージ選択に戻る";
        } else {
            btnAction.style.display = 'none'; 
        }
    }
    else if (gameState === 'gameover') {
        uiText.innerText = "💀 GAME OVER 💀\n白血球が破壊されてしまいました...";
        uiButtonsDiv.style.display = 'block';
        btnAction.innerText = "リトライ";
        btnAction.style.display = 'block';
        btnBack.innerText = "ステージ選択に戻る";
    }
    else if (gameState === 'ending') {
        uiText.innerText = "🎉 全ステージクリアおめでとうございます！";
    }
}

function handleActionBtn() {
    if (gameState === 'clear') {
        if (selectedStage === getMaxStages()) {
            startEnding();
        } else if (selectedStage < getMaxStages()) {
            selectedStage++;
            initGame(selectedStage);
        }
    } else if (gameState === 'gameover') {
        initGame(selectedStage);
    }
}

function initGame(stageNum) {
    // 既存タイマーの完全クリア
    chainTimeouts.forEach(id => clearTimeout(id));
    chainTimeouts.length = 0;

    // 配列の要素を完全にリセット（ガベージコレクション用）
    fixedCircles.length = 0;
    particles.length = 0;
    lineEffects.length = 0;
    viruses.length = 0;
    rbcList.length = 0;
    wbcList.length = 0;

    isPressing = false;
    currentCircle = null;
    virusSpawnTimer = 0;

    tapCount = 0;
    stageKillCount = 0; 
    stageSpawnedCount = 0; 
    startTime = Date.now();
    clearRank = 'C';
    specialTitle = '';

    const stageInfo = STAGE_DATA[stageNum];
    if (!stageInfo) return;

    mapImg.src = stageInfo.mapImage;

    const layout = stageInfo.initialLayout;

    if (layout.rbc && layout.rbc.length > 0) {
        layout.rbc.forEach(rData => {
            const tempRbc = new RedBloodCell(canvas.width, canvas.height, rData.move || { type: 'none' });
            tempRbc.baseX = rData.x;
            tempRbc.baseY = rData.y;
            tempRbc.x = rData.x;
            tempRbc.y = rData.y;
            rbcList.push(tempRbc);
        });
    }

    if (layout.wbc && layout.wbc.length > 0) {
        layout.wbc.forEach(wData => {
            const tempWbc = new WhiteBloodCell(canvas.width, canvas.height);
            tempWbc.x = wData.x;
            tempWbc.y = wData.y;
            wbcList.push(tempWbc);
        });
    }

    isDefenseStage = (wbcList.length > 0);

    boss = null;
    bossIntroTimer = 0;
    if (stageInfo.boss) {
        boss = new VirusBoss(canvas.width, canvas.height);
        const hp = stageInfo.boss.maxHp || 20;
        boss.maxHp = hp;
        boss.hp = hp;
        bossIntroTimer = BOSS_INTRO_DURATION;
        playBGM(sounds.bgmBoss);
    } else {
        playBGM(sounds.bgmPlay); 
    }

    if (layout.viruses && layout.viruses.length > 0) {
        layout.viruses.forEach(vData => {
            const options = { 
               isBomb: vData.isBomb || false, 
               bombTimeSec: vData.bombTimeSec || 10,
               growSpeed: vData.growSpeed !== undefined ? vData.growSpeed : stageInfo.redGrowSpeed,
               splitInterval: vData.splitInterval || stageInfo.yellowSplitInterval
           };
            
            if (vData.type === 'red') {
                viruses.push(new Virus(canvas.width, canvas.height, vData.x, vData.y, options));
            } else if (vData.type === 'blue') {
                viruses.push(new VirusBlue(canvas.width, canvas.height, vData.x, vData.y, options));
            } else if (vData.type === 'yellow') {
                viruses.push(new VirusYellow(canvas.width, canvas.height, vData.x, vData.y, options));
            }
        });
        stageSpawnedCount = layout.viruses.length; 
    }

    gameState = 'playing';
    updateUI();
}

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#1a1a1a"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (gameState === 'title') {
        if (titleImg.complete && titleImg.width > 0) {
            ctx.drawImage(titleImg, 0, 0, canvas.width, canvas.height);
        } else {
            ctx.fillStyle = "#fff";
            ctx.font = "bold 24px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("クルクル円発生ミニゲーム", canvas.width / 2, 150);
        }
        
        if (Math.floor(Date.now() / 500) % 2 === 0) {
            ctx.fillStyle = "#00b4ff";
            ctx.font = "bold 16px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("- TAP TO START -", canvas.width / 2, 280);
        }
    }
    else if (gameState === 'stage_select') {
        ctx.fillStyle = "#fff";
        ctx.font = "bold 22px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("STAGE SELECT", canvas.width / 2, 65);

        ctx.font = "14px sans-serif";
        ctx.fillStyle = "#aaa";
        ctx.fillText("左右の矢印でステージを選んで決定", canvas.width / 2, 95);

        // ★ レコード表示エリア
        const rec = getRecord(currentStageCursor);
        ctx.save();
        ctx.fillStyle = "#222";
        ctx.strokeStyle = "#444";
        ctx.lineWidth = 2;
        ctx.beginPath();
        drawRoundRect(ctx, 40, 115, 295, 55, 8);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = "center";
        if (rec) {
            const rankColors = { 'S': '#ffea00', 'A': '#ff3366', 'B': '#00b4ff', 'C': '#aaa' };
            ctx.fillStyle = rankColors[rec.rank] || '#fff';
            ctx.font = "bold 26px sans-serif";
            ctx.fillText(rec.rank, 75, 152);

            ctx.fillStyle = "#888";
            ctx.font = "11px sans-serif";
            ctx.fillText("RANK", 75, 130);

            ctx.fillStyle = "#fff";
            ctx.font = "bold 16px sans-serif";
            const unitText = rec.isTimeBased ? `${rec.scoreValue} 秒` : `${rec.scoreValue} タップ`;
            ctx.fillText(`BEST RECORD: ${unitText}`, 200, 150);
        } else {
            ctx.fillStyle = "#666";
            ctx.font = "bold 15px sans-serif";
            ctx.fillText("BEST RECORD : -- (未クリア)", 187.5, 148);
        }
        ctx.restore();

        // 矢印（左）
        ctx.fillStyle = "#333";
        ctx.strokeStyle = "#00b4ff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        drawRoundRect(ctx, 40, 190, 50, 50, 8);
        ctx.fill();
        ctx.stroke();
        
        ctx.fillStyle = "#00b4ff";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText("◁", 65, 222);

        // ステージ選択ボタン（中央）
        ctx.fillStyle = "#222";
        ctx.strokeStyle = (currentStageCursor === 1) ? "#00b4ff" : "#ff3366";
        ctx.beginPath();
        drawRoundRect(ctx, 110, 190, 155, 50, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fff";
        ctx.font = "bold 16px sans-serif";
        ctx.fillText(`STAGE ${currentStageCursor}`, 187, 215);
        
        ctx.font = "11px sans-serif";
        ctx.fillStyle = "#888";
        ctx.fillText("タップして決定", 187, 232);

        // 矢印（右）
        ctx.fillStyle = "#333";
        ctx.strokeStyle = "#00b4ff";
        ctx.beginPath();
        drawRoundRect(ctx, 285, 190, 50, 50, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#00b4ff";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText("▹", 310, 222);
    }
    else if (gameState === 'playing' || gameState === 'paused' || gameState === 'clear' || gameState === 'gameover') {
        if (mapImg.complete && mapImg.width > 0) {
            ctx.drawImage(mapImg, 0, 0, canvas.width, canvas.height);
        }

        const stageInfo = STAGE_DATA[selectedStage];
        const currentInterval = stageInfo ? stageInfo.spawnInterval : SPAWN_INTERVAL;
        const currentMaxAlive = stageInfo ? stageInfo.maxAliveViruses : 3;

        if (gameState === 'playing') {
            const isBossIntroActive = (boss && bossIntroTimer > 0);

            if (!isBossIntroActive) {
                virusSpawnTimer++;
            }

            if (virusSpawnTimer >= currentInterval) {
                virusSpawnTimer = 0;
                
                const aliveVirusesCount = viruses.filter(v => !v.isDying).length;
                if (aliveVirusesCount < currentMaxAlive) {
                    if (boss && !boss.isDying && !boss.isDead) {
                        let spawnX, spawnY;
                        let isSafe = false;
                        let attempts = 0;

                        while (!isSafe && attempts < 30) {
                            const angle = Math.random() * Math.PI * 2;
                            const dist = Math.random() * 30 + 90;
                            spawnX = boss.x + Math.cos(angle) * dist;
                            spawnY = boss.y + Math.sin(angle) * dist;
                        
                            spawnX = Math.max(40, Math.min(canvas.width - 40, spawnX));
                            spawnY = Math.max(40, Math.min(canvas.height - 40, spawnY));

                            let tooClose = false;
                            for (let wbc of wbcList) {
                                const distToWbc = Math.hypot(spawnX - wbc.x, spawnY - wbc.y);
                                if (distToWbc < 110) {
                                    tooClose = true;
                                    break;
                                }
                            }
                            if (!tooClose) {
                                isSafe = true;
                            }
                            attempts++;
                        }

                        const spawnTypes = (stageInfo && stageInfo.spawnTypes) ? stageInfo.spawnTypes : ['red'];
                        const randType = spawnTypes[Math.floor(Math.random() * spawnTypes.length)];

                        const options = {
                            growSpeed: stageInfo ? stageInfo.redGrowSpeed : undefined,
                            splitInterval: stageInfo ? stageInfo.yellowSplitInterval : undefined
                        };

                        if (randType === 'blue') {
                            viruses.push(new VirusBlue(canvas.width, canvas.height, spawnX, spawnY));
                        } else if (randType === 'yellow') {
                            viruses.push(new VirusYellow(canvas.width, canvas.height, spawnX, spawnY, options));
                        } else {
                            viruses.push(new Virus(canvas.width, canvas.height, spawnX, spawnY, options));
                        }
                    }
                    else if (!boss) {
                        const maxTarget = stageInfo ? (stageInfo.targetKillCount || Infinity) : Infinity;
                        if (stageSpawnedCount < maxTarget) {
                            spawnVirus();
                            stageSpawnedCount++; 
                        }
                    }
                }
            }

            const anyWbcDead = wbcList.some(wbc => wbc.isDead);
            if (anyWbcDead) {
                gameState = 'gameover';
                stopAllBGM(); 
                updateUI();
            }

            // 【ステージクリア判定】
            if (boss) {
                if (boss.isDead) {
                    gameState = 'clear';
                    calculateClearRank();
                    stopAllBGM(); 
                    playSE('seBossClear');
                    updateUI();
                }
            } 
            else if (stageInfo && stageInfo.targetKillCount) {
                if (stageKillCount >= stageInfo.targetKillCount && viruses.length === 0) {
                    gameState = 'clear';
                    calculateClearRank();
                    stopAllBGM(); 
                    playSE('seClear');
                    updateUI();
                }
            } 
            else {
                if (viruses.length === 0) {
                    gameState = 'clear';
                    calculateClearRank();
                    stopAllBGM(); 
                    playSE('seClear');
                    updateUI();
                }
            }
        }

        if (boss) {
            if (bossIntroTimer > 0) {
                if (gameState === 'playing') bossIntroTimer--;
            } else if (gameState === 'playing') {
                boss.update();
            }

            boss.draw(ctx);

            if (boss.isDying && gameState === 'playing') {
                if (Math.random() < 0.5) { 
                    const rx = boss.x + (Math.random() - 0.5) * (boss.fullWidth / 3);
                    const ry = boss.y + (Math.random() - 0.5) * (boss.fullHeight / 3);
                    createExplosion(rx, ry, Math.random() * 25 + 15);
                    playSE('seKillVirus');
                }
            }

            if (bossIntroTimer > 0 && gameState === 'playing') {
                ctx.save();
                ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
                ctx.fillRect(0, 130, canvas.width, 115);

                ctx.strokeStyle = "#ff0033";
                ctx.lineWidth = 4;
                ctx.strokeRect(0, 130, canvas.width, 115);

                const flash = Math.floor(Date.now() / 200) % 2 === 0;
                ctx.fillStyle = flash ? "#ff0033" : "#ffffff";
                ctx.font = "black 24px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText("⚠️ WARNING ⚠️", canvas.width / 2, 170);

                ctx.fillStyle = "#ffcc00";
                ctx.font = "bold 14px sans-serif";
                ctx.fillText("TARGET: GIANT VIRUS BOSS", canvas.width / 2, 210);
                ctx.restore();
            }
        }

        for (let i = viruses.length - 1; i >= 0; i--) {
            if (gameState === 'playing') {
                viruses[i].update();
                
                if (viruses[i].isBomb && viruses[i].timeOver) {
                    gameState = 'gameover';
                    stopAllBGM();
                    uiText.innerText = "💀 GAME OVER 💀\nウイルスの時限爆弾が爆発しました...";
                    uiButtonsDiv.style.display = 'block';
                    btnAction.innerText = "リトライ";
                    btnAction.style.display = 'block';
                    break;
                }
            }
            viruses[i].draw(ctx);

            if (gameState === 'playing' && viruses[i].type === 'yellow' && viruses[i].wantsToSplit) {
                const currentMaxAlive = stageInfo ? stageInfo.maxAliveViruses : 16;
                
                if (viruses.length < currentMaxAlive) {
                    viruses[i].wantsToSplit = false;
                    
                    const childOptions = {
                        isBomb: viruses[i].isBomb,
                        bombTimeSec: 10,
                        splitInterval: viruses[i].spawnInterval
                    };

                    const child = new VirusYellow(canvas.width, canvas.height, viruses[i].x, viruses[i].y, childOptions);
                    
                    if (viruses[i].isBomb) {
                        child.bombTimer = viruses[i].bombTimer;
                    }

                    child.launch();
                    viruses.push(child);
                } else {
                    viruses[i].spawnTimer = viruses[i].spawnInterval - 30; 
                    viruses[i].wantsToSplit = false;
                }
            }

            if (gameState === 'playing' && viruses[i].isDead) {
                if (boss) {
                    boss.damage();
                }
                viruses.splice(i, 1);
            }
        }

        rbcList.forEach(r => {
            if (gameState === 'playing') {
                r.update();
            }
            r.draw(ctx);
        });

        wbcList.forEach(w => {
            if (gameState === 'playing' && !w.isDead) {
                w.update(viruses);
                if (w.isDead) {
                    createWbcDeathEffect(w.x, w.y);
                }
            }
            w.draw(ctx);
        });

        fixedCircles.forEach(c => {
            ctx.beginPath();
            ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
            ctx.fillStyle = c.color; 
            ctx.fill();
            ctx.strokeStyle = "rgba(0, 130, 255, 0.6)"; 
            ctx.lineWidth = 3;
            ctx.stroke();
        });

        if (isPressing && currentCircle && gameState === 'playing') {
            ctx.beginPath();
            ctx.arc(currentCircle.x, currentCircle.y, currentCircle.radius, 0, Math.PI * 2);
            ctx.fillStyle = currentCircle.color;
            ctx.fill();
            ctx.strokeStyle = "rgba(0, 150, 255, 0.8)";
            ctx.lineWidth = 4;
            ctx.stroke();
            
            ctx.beginPath();
            ctx.arc(currentCircle.x, currentCircle.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 150, 255, 0.8)";
            ctx.fill();
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            if (gameState === 'playing') {
                p.x += p.vx;
                p.y += p.vy;
                p.alpha -= p.decay;
            }

            if (p.alpha <= 0) {
                particles.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color; 
            ctx.fill();
            ctx.restore();
        }

        for (let i = lineEffects.length - 1; i >= 0; i--) {
            const le = lineEffects[i];
            if (gameState === 'playing') {
                le.x += le.vx;
                le.y += le.vy;
                le.life -= le.decay; 
            }

            if (le.life <= 0) {
                lineEffects.splice(i, 1);
                continue;
            }

            ctx.save();
            ctx.globalAlpha = le.life; 
            ctx.strokeStyle = le.color;
            ctx.lineWidth = 3; 
            ctx.beginPath();
            
            const startX = le.x - Math.cos(le.angle) * le.length;
            const startY = le.y - Math.sin(le.angle) * le.length;
            
            ctx.moveTo(startX, startY);
            ctx.lineTo(le.x, le.y);
            ctx.stroke();
            ctx.restore();
        }

        if (gameState === 'paused') {
            ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#ffaa00";
            ctx.font = "bold 28px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("PAUSE", canvas.width / 2, canvas.height / 2);
        }

        if (gameState === 'clear') {
            ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#00b4ff";
            ctx.font = "bold 26px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("STAGE CLEAR!", canvas.width / 2, 80);

            ctx.fillStyle = "#fff";
            ctx.font = "bold 14px sans-serif";
            
            const isTimeBased = isDefenseStage || Boolean(stageInfo && stageInfo.boss) || Boolean(stageInfo && stageInfo.targetKillCount);
            if (isTimeBased) {
                ctx.fillText(`TIME: ${clearTimeSec} sec`, canvas.width / 2, 120);
            } else {
                ctx.fillText(`TAPS: ${tapCount}`, canvas.width / 2, 120);
            }

            ctx.fillStyle = "#fff";
            ctx.font = "bold 18px sans-serif";
            ctx.fillText("RANK", canvas.width / 2 - 40, 195);

            ctx.font = "bold 72px sans-serif";
            if (clearRank === 'S') {
                ctx.fillStyle = "#ffea00"; 
            } else if (clearRank === 'A') {
                ctx.fillStyle = "#ff3366"; 
            } else if (clearRank === 'B') {
                ctx.fillStyle = "#00b4ff"; 
            } else {
                ctx.fillStyle = "#888"; 
            }
            ctx.fillText(clearRank, canvas.width / 2 + 35, 215);

            if (specialTitle) {
                const flash = Math.floor(Date.now() / 250) % 2 === 0;
                ctx.fillStyle = flash ? "#ff1493" : "#ffea00";
                ctx.font = "bold 18px sans-serif";
                ctx.fillText(specialTitle, canvas.width / 2, 280);
            }
        }

        if (gameState === 'gameover') {
            ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#ff3366";
            ctx.font = "bold 28px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
        }
    }

    if (gameState === 'ending') {
        updateEnding();
        drawEnding(ctx);
    }

    requestAnimationFrame(gameLoop);
}

updateUI();
gameLoop();
