// ■stage.js

// 各ステージのマスターデータを定義する配列
const STAGE_DATA = [
    null, // インデックス0は空
    
    // 【STAGE 1】チュートリアル：赤ウイルス3体が三角形に並ぶ
    {
        title: "ステージ 01",
        description: "画面をタップして指でクルクル回して円を大きくしよう！もう一度円をタップでウイルスを倒せるぞ！大きくなり続ける赤ウイルスを倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置以外は自動で湧かない
        maxAliveViruses: 3,
        spawnTypes: ['red'], 
        
        initialLayout: {
            rbc: [], // 配置無し
            wbc: [], // 配置無し
            viruses: [
                { type: 'red', x: 187.5, y: 100 }, // 上中央（頂点）
                { type: 'red', x: 100,   y: 250 }, // 左下
                { type: 'red', x: 275,   y: 250 }  // 右下
            ]
        }
    },
    
    // 【STAGE 2】ステルス青ウイルス：消える敵と連鎖の練習（4体配置）
    {
        title: "ステージ 02",
        description: "消えたり現れたりする青ウイルスを倒そう！\n円はその中をタップしない限りいくつでも作れる。重なった円は連鎖させてウイルスを攻撃出来るぞ！",
        mapImage: 'images/map01.png', // map01で統一
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 4,
        spawnTypes: ['blue'],
        initialLayout: {
            rbc: [], // 円妨害用赤血球：0 (配置無し)
            wbc: [], // エサ白血球：0 (配置無し)
            viruses: [
                // 画面サイズ 375×375 の四隅（左上・右上・左下・右下）に均等配置
                { type: 'blue', x: 70,  y: 70 },   // 左上
                { type: 'blue', x: 305, y: 70 },   // 右上
                { type: 'blue', x: 70,  y: 305 },  // 左下
                { type: 'blue', x: 305, y: 305 }   // 右下
            ]
        }
    },

    // 【STAGE 3】増殖する黄ウイルス：分裂する前に手早く全滅させるパズル
    {
        title: "ステージ 03",
        description: "分裂して増え続ける黄ウイルスを倒そう！\n全滅させないと増え続けるぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 12,  
        spawnTypes: ['yellow'],
        initialLayout: {
            rbc: [], 
            wbc: [], // ★ 元の通り「配置なし（空配列）」に戻しました！
            viruses: [
                { type: 'yellow', x: 187.5, y: 100 }, 
                { type: 'yellow', x: 100,   y: 280 }, 
                { type: 'yellow', x: 275,   y: 280 }  
            ]
        }
    },

    // 【STAGE 4】妨害赤血球：避けてターゲットを撃破するテクニカルステージ
    {
        title: "ステージ 04",
        description: "中央にある赤血球までは円を拡大出来ない。\n赤血球を避けて赤ウイルスを３体倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 3,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [{ x: 187.5, y: 187.5 }], 
            wbc: [], // ★ こちらも「配置なし（空配列）」に戻しました！
            viruses: [
                { type: 'red', x: 187.5, y: 80 },  
                { type: 'red', x: 80,    y: 280 }, 
                { type: 'red', x: 295,   y: 280 }  
            ]
        }
    },

// 【STAGE 5】白血球防衛戦：巨大化して迫る赤ウイルスから中央の白血球を守る！
    {
        title: "ステージ 05",
        description: "中央にいる白血球を赤ウイルスから守ろう！\n赤ウイルスが拡大して白血球に触れるとアウトだ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 4,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [], // 円妨害用赤血球：配置なし
            
            // ★ エサ白血球：1体 (画面中央 187.5, 187.5)
            wbc: [{ x: 187.5, y: 187.5 }], 
            
            // ★ 赤ウイルス：4体 (中央の白血球を囲むように右上・右下・左上・左下に配置)
            // キャンバスサイズ 375×375 の中で、中央(187.5, 187.5)から等距離に配置します
            viruses: [
                { type: 'red', x: 100, y: 100 }, // 左上
                { type: 'red', x: 275, y: 100 }, // 右上
                { type: 'red', x: 100, y: 275 }, // 左下
                { type: 'red', x: 275, y: 275 }  // 右下
            ]
        }
    },

// 【STAGE 6】ダブルバリア：中央の赤血球を避けて、四隅の赤ウイルスを素早く狙い撃て！
    {
        title: "ステージ 06",
        description: "中央に縦に並んだ２つの赤血球は、円の拡大を妨害するぞ！\n赤血球を避けながら、急成長する四隅の赤ウイルスをすべて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 4,
        spawnTypes: ['red'],
        initialLayout: {
            // ★ 円妨害用赤血球：2体 (中央の縦ラインに並べる)
            // Y座標を中央（187.5）から上下に少し離して配置します
            rbc: [
                { x: 187.5, y: 125 }, // 中央やや上
                { x: 187.5, y: 250 }  // 中央やや下
            ], 
            
            wbc: [], // エサ白血球：配置なし
            
            // ★ 赤ウイルス：4体 (四隅に配置)
            viruses: [
                { type: 'red', x: 80,  y: 80 },  // 左上
                { type: 'red', x: 295, y: 80 },  // 右上
                { type: 'red', x: 80,  y: 295 }, // 左下
                { type: 'red', x: 295, y: 295 }  // 右下
            ]
        }
    },

// 【STAGE 7】ウイルス大包囲網：巨大化する赤と隠れる青のコンビネーションを連鎖で打ち破れ！
    {
        title: "ステージ 07",
        description: "最終試練！急成長する4体の赤ウイルスと、その隙間に潜む4体の青ウイルスが交互に並ぶ包囲網だ。\n青ウイルスが現れた瞬間を狙い、円を連鎖させて一網打尽にしよう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 8,
        spawnTypes: ['red', 'blue'],
        initialLayout: {
            rbc: [], // 円妨害用赤血球：なし
            wbc: [], // エサ白血球：なし
            
            // 375×375のキャンバス内で、提示されたグリッド配置を再現
            viruses: [
                // ■ 赤ウイルス（四隅やや内側）
                { type: 'red', x: 80,  y: 80 },  // 左上
                { type: 'red', x: 295, y: 80 },  // 右上
                { type: 'red', x: 80,  y: 295 }, // 左下
                { type: 'red', x: 295, y: 295 }, // 右下

                // ● 青ウイルス（赤ウイルスの間を埋める十字配置）
                { type: 'blue', x: 187.5, y: 80 },  // 上中央
                { type: 'blue', x: 80,    y: 187.5 }, // 左中央
                { type: 'blue', x: 295,   y: 187.5 }, // 右中央
                { type: 'blue', x: 187.5, y: 295 }  // 下中央
            ]
        }
    },

// 【STAGE 8】トリプル・スレット：赤・青・黄が織りなす究極の包囲陣！分裂される前に連鎖で制圧せよ！
    {
        title: "ステージ 08",
        description: "３種類のウイルスが勢揃いしたステージ！\n赤・青・黄のウイルスを一度に倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 12,  // 黄ウイルスの分裂上限（12体）に合わせた最大数
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            rbc: [], // 円妨害用赤血球：なし
            wbc: [], // エサ白血球：なし
            
            // 375×375のキャンバス内で、提示された三重の同心円状のグリッド配置を再現
            viruses: [
                // ■ 赤ウイルス（最外周・四隅）
                { type: 'red', x: 75,  y: 75 },  // 左上
                { type: 'red', x: 300, y: 75 },  // 右上
                { type: 'red', x: 75,  y: 300 }, // 左下
                { type: 'red', x: 300, y: 300 }, // 右下

                // ● 青ウイルス（中間・最外周の十字方向）
                { type: 'blue', x: 187.5, y: 75 },  // 上中央
                { type: 'blue', x: 75,    y: 187.5 }, // 左中央
                { type: 'blue', x: 300,   y: 187.5 }, // 右中央
                { type: 'blue', x: 187.5, y: 300 }, // 下中央

                // ◆ 黄ウイルス（最内周・赤と青の内側を固める四角形配置）
                // 中央（187.5）に近すぎず、外側を邪魔しない絶妙な内側の四隅
                { type: 'yellow', x: 130, y: 130 }, // 内側・左上
                { type: 'yellow', x: 245, y: 130 }, // 内側・右上
                { type: 'yellow', x: 130, y: 245 }, // 内側・左下
                { type: 'yellow', x: 245, y: 245 }  // 内側・右下
            ]
        }
    },

// 【STAGE 09】ディスラプト・レイアウト：赤血球の妨害をかいくぐり、互い違いのウイルスを連鎖せよ！
    {
        title: "ステージ 09",
        description: "赤ウイルスと黄ウイルスが上下で互い違いに配置されたステージだ！\n中央にある2つの赤血球は円の拡大を遮る障害物。赤血球を避けながら、うまく円を大きくして連鎖させよう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 6,
        spawnTypes: ['red', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：2体 (中央のライン、X座標を左右にバランスよく配置)
            rbc: [
                { x: 130, y: 187.5 }, // 中央やや左
                { x: 245, y: 187.5 }  // 中央やや右
            ], 
            wbc: [], // エサ白血球：なし
            
            // 375×375のキャンバス内で、提示されたグリッド配置を再現
            viruses: [
                // 【上段ライン】（左：黄、中：赤、右：黄）
                { type: 'yellow', x: 80,    y: 80 },  // 左上
                { type: 'red',    x: 187.5, y: 80 },  // 上中央
                { type: 'yellow', x: 295,   y: 80 },  // 右上

                // 【下段ライン】（左：赤、中：黄、右：赤）
                { type: 'red',    x: 80,    y: 295 }, // 左下
                { type: 'yellow', x: 187.5, y: 295 }, // 下中央
                { type: 'red',    x: 295,   y: 295 }  // 右下
            ]
        }
    },

// 【STAGE 10】紫の支配者
{
    title: "ステージ 10",
    description: "ボス登場！中央の巨大な紫ボスは直接攻撃が効かないぞ！\n周囲に次々と召喚される赤ウイルスを倒すことで、ボスにダメージを与えられる。合計20体撃破してボスを撃破せよ！",
    mapImage: 'images/map01.png',
    spawnInterval: 15,
    maxAliveViruses: 12,
    spawnTypes: ['red'],
    // ★ 以下の boss 設定を追加します
    boss: {
        maxHp: 20
    },
    initialLayout: {
        rbc: [],
        wbc: [],
        viruses: []
    }
},

    // 【STAGE 11】３種類のウイルス群と中央の赤血球！
    {
        title: "ステージ 11",
        description: "３種類のウイルスが別々に配置されたステージ！\n赤血球を避けて赤・青・黄のウイルスをまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 12,  // 黄ウイルスの分裂上限に対応
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 187.5 } // 中央に障害物
            ], 
            wbc: [], 
            viruses: [
                // 赤ウイルス：3体（上中央の三角形配置）
                { type: 'red', x: 187.5, y: 80 },  
                { type: 'red', x: 135,   y: 130 }, 
                { type: 'red', x: 240,   y: 130 }, 

                // 青ウイルス：3体（左下のL字配置）
                { type: 'blue', x: 80,  y: 240 },  
                { type: 'blue', x: 80,  y: 295 },  
                { type: 'blue', x: 135, y: 295 },  

                // 黄ウイルス：3体（右下のL字配置）
                { type: 'yellow', x: 295, y: 240 }, 
                { type: 'yellow', x: 240, y: 295 }, 
                { type: 'yellow', x: 295, y: 295 }  
            ]
        }
    },

// 【STAGE 12】対角クラスタとダブル対角バリア！
    {
        title: "ステージ 12",
        description: "赤血球を避けて、画面内の赤ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 8,
        spawnTypes: ['red'],
        initialLayout: {
            // ◎ 障害物（赤血球）：2体（右上と左下の斜め配置）
            rbc: [
                { x: 270, y: 135 }, // 右上
                { x: 105, y: 240 }  // 左下
            ], 
            wbc: [], // エサ白血球：なし
            
            // ■ 赤ウイルス：8体（左上2x2ブロック & 右下2x2ブロック）
            viruses: [
                // 【左上ブロック】
                { type: 'red', x: 80,  y: 80 },  
                { type: 'red', x: 135, y: 80 },  
                { type: 'red', x: 80,  y: 135 }, 
                { type: 'red', x: 135, y: 135 }, 

                // 【右下ブロック】
                { type: 'red', x: 240, y: 240 }, 
                { type: 'red', x: 295, y: 240 }, 
                { type: 'red', x: 240, y: 295 }, 
                { type: 'red', x: 295, y: 295 }  
            ]
        }
    },

// 【STAGE 13】赤ウイルス15体サバイバルタイムアタック！
    {
        title: "ステージ 13",
        description: "赤血球を避けて、画面内に次々現れる\n赤ウイルスを１５体倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 20,    // 約0.33秒ごとに1体出現
        maxAliveViruses: 8,     // 画面上に同時に存在できる最大数
        targetKillCount: 15,    // ★ 15体に変更！
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 135 }, // 上
                { x: 105,   y: 240 }, // 左下
                { x: 270,   y: 240 }  // 右下
            ], 
            wbc: [], 
            viruses: [] 
        }
    },

// 【STAGE 14】青ウイルス15体サバイバルタイムアタック！
    {
        title: "ステージ 14",
        description: "赤血球を避けて、画面内に次々現れる\n青ウイルスを１５体倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 20,     // 約0.33秒ごとに1体出現
        maxAliveViruses: 8,    // 画面上に同時に存在できる最大数
        targetKillCount: 15,   // 目標撃破数：15体
        spawnTypes: ['blue'],  // 青ウイルスのみ出現
        initialLayout: {
            // ◎ 障害物（赤血球）：3体（上中央・左下・右下）
            rbc: [
                { x: 187.5, y: 135 }, // 上中央
                { x: 105,   y: 240 }, // 左下
                { x: 270,   y: 240 }  // 右下
            ], 
            wbc: [], 
            viruses: [] // 次々湧くため初期配置は空
        }
    },

// 【STAGE 15】白血球防衛！黄ウイルス20体サバイバル！
    {
        title: "ステージ 15",
        description: "赤血球を避けて、画面内に次々現れる\n黄ウイルスを２０体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,     // 約0.4秒ごとに1体出現
        maxAliveViruses: 8,    // 画面上に同時に存在できる最大数
        targetKillCount: 20,   // 目標撃破数：20体
        spawnTypes: ['yellow'],// 黄ウイルスのみ出現
        initialLayout: {
            // ◎ 障害物（赤血球）：2体（左上・右下）
            rbc: [
                { x: 130, y: 130 }, // 左上
                { x: 245, y: 245 }  // 右下
            ], 
            // ※ エサ白血球：1体（中央 187.5, 187.5）
            wbc: [
                { x: 187.5, y: 187.5 }
            ], 
            viruses: [] // ゲーム中にランダムで次々湧くため初期配置は空
        }
    },

// 【STAGE 16】コ字型包囲陣とトリプルバリア！
    {
        title: "ステージ 16",
        description: "赤血球を避けて、画面内に配置された\n赤ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 13,
        spawnTypes: ['red'],
        initialLayout: {
            // ◎ 円妨害用赤血球：3体 (中央やや右に横並び)
            rbc: [
                { x: 230, y: 187.5 }, // 左
                { x: 275, y: 187.5 }, // 中
                { x: 320, y: 187.5 }  // 右
            ], 
            wbc: [], // エサ白血球：なし

            // ■ 赤ウイルス：13体 (左・上・下のコ字型グリッド配置)
            viruses: [
                // 上ライン（5体）
                { type: 'red', x: 60,  y: 60 },
                { type: 'red', x: 120, y: 60 },
                { type: 'red', x: 180, y: 60 },
                { type: 'red', x: 240, y: 60 },
                { type: 'red', x: 300, y: 60 },

                // 左縦ライン（3体）
                { type: 'red', x: 60,  y: 125 },
                { type: 'red', x: 60,  y: 187.5 },
                { type: 'red', x: 60,  y: 250 },

                // 下ライン（5体）
                { type: 'red', x: 60,  y: 315 },
                { type: 'red', x: 120, y: 315 },
                { type: 'red', x: 180, y: 315 },
                { type: 'red', x: 240, y: 315 },
                { type: 'red', x: 300, y: 315 }
            ]
        }
    },

// 【STAGE 17】S字ステルスラインとダブルバリア！
    {
        title: "ステージ 17",
        description: "赤血球を避けて、画面内に配置された\n青ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 13,
        spawnTypes: ['blue'],
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（左中・右中）
            rbc: [
                { x: 80,  y: 187.5 }, // 左
                { x: 295, y: 187.5 }  // 右
            ], 
            wbc: [], // エサ白血球：なし

            // ● 青ウイルス：13体（S字ラインのグリッド配置）
            viruses: [
                // 最上段（5体）
                { type: 'blue', x: 60,  y: 60 },
                { type: 'blue', x: 120, y: 60 },
                { type: 'blue', x: 180, y: 60 },
                { type: 'blue', x: 240, y: 60 },
                { type: 'blue', x: 300, y: 60 },

                // 上〜中間の接続部（1体）
                { type: 'blue', x: 240, y: 125 },

                // 中央ライン（1体）
                { type: 'blue', x: 187.5, y: 187.5 },

                // 中〜下間の接続部（1体）
                { type: 'blue', x: 135, y: 250 },

                // 最下段（5体）
                { type: 'blue', x: 60,  y: 315 },
                { type: 'blue', x: 120, y: 315 },
                { type: 'blue', x: 180, y: 315 },
                { type: 'blue', x: 240, y: 315 },
                { type: 'blue', x: 300, y: 315 }
            ]
        }
    },

// 【STAGE 18】Hラインの増殖陣とバーティカルバリア！
    {
        title: "ステージ 18",
        description: "赤血球を避けて、画面内に配置された\n黄ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,  // 初期7体から最大16体までぐんぐん分裂・増殖します
        spawnTypes: ['yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：4体 (中央縦ライン)
            rbc: [
                { x: 187.5, y: 35 },  // 一番上
                { x: 187.5, y: 85 },  // 上中央
                { x: 187.5, y: 290 }, // 下中央
                { x: 187.5, y: 340 }  // 一番下
            ], 
            wbc: [], // エサ白血球：なし

            // ◆ 黄ウイルス：7体 (図の配置通り)
            viruses: [
                // 上段（左右2体）
                { type: 'yellow', x: 80,  y: 85 },
                { type: 'yellow', x: 295, y: 85 },

                // 中段（左・中央・右の3体）
                { type: 'yellow', x: 80,    y: 187.5 },
                { type: 'yellow', x: 187.5, y: 187.5 },
                { type: 'yellow', x: 295,   y: 187.5 },

                // 下段（左右2体）
                { type: 'yellow', x: 80,  y: 290 },
                { type: 'yellow', x: 295, y: 290 }
            ]
        }
    },

// 【STAGE 19】３色ウイルスの要塞とトリプル・ダイヤゴナルバリア！
    {
        title: "ステージ 19",
        description: "赤血球を避けて、画面内に配置された\n赤・青・黄ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,  // ★ 12 から 16 に変更（初期12体 ＋ 黄ウイルスの分裂枠）
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：3体（対角線上に並ぶバリア）
            rbc: [
                { x: 141, y: 141 }, // 2行2列目
                { x: 187.5, y: 187.5 }, // 3行3列目（中央）
                { x: 234, y: 234 }  // 4行4列目
            ], 
            wbc: [], // エサ白血球：なし

            // ウイルス群（計12体）
            viruses: [
                // ◆ 黄ウイルス：2体
                { type: 'yellow', x: 94, y: 94 },   // (1,1)
                { type: 'yellow', x: 281, y: 281 }, // (5,5)

                // ■ 赤ウイルス：5体（右上エリア）
                { type: 'red', x: 187.5, y: 94 }, // (1,3)
                { type: 'red', x: 234, y: 94 },   // (1,4)
                { type: 'red', x: 281, y: 94 },   // (1,5)
                { type: 'red', x: 234, y: 141 },  // (2,4)
                { type: 'red', x: 281, y: 141 },  // (2,5)

                // ● 青ウイルス：5体（左下エリア）
                { type: 'blue', x: 94, y: 234 },  // (4,1)
                { type: 'blue', x: 141, y: 234 }, // (4,2)
                { type: 'blue', x: 94, y: 281 },  // (5,1)
                { type: 'blue', x: 141, y: 281 }, // (5,2)
                { type: 'blue', x: 187.5, y: 281 } // (5,3)
            ]
        }
    },

// 【STAGE 20】青き支配者の覚醒
{
    title: "ステージ 20",
    description: "ボス戦再び！中央の巨大青ボスは直接攻撃が効かないぞ！\n周りに次々と現れる青ウイルスを倒してダメージを与えよう！合計30体撃破でボス撃破だ！",
    mapImage: 'images/map01.png',
    spawnInterval: 15,
    maxAliveViruses: 12,
    spawnTypes: ['blue'],
    // ★ 以下の boss 設定を追加します
    boss: {
        maxHp: 30
    },
    initialLayout: {
        rbc: [],
        wbc: [],
        viruses: []
    }
},

// 【STAGE 21】ムービングバリア：上下に動く赤血球と四角形枠の赤ウイルス陣！
    {
        title: "ステージ 21",
        description: "動く赤血球が登場！\n画面内に配置された赤ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,
        spawnTypes: ['red'],
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央配置・上下移動パターン1）
            // 可動範囲 range: 40px, スピード speed: 0.02
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'vertical', range: 40, speed: 0.02 } 
                }
            ], 
            
            wbc: [], // エサ白血球：なし

            // ■ 赤ウイルス：16体（外周の四角形枠グリッド配置）
            // 7x7グリッド座標（ピクセル換算）:
            // 列: 2列目(105), 3列目(146.25), 4列目(187.5), 5列目(228.75), 6列目(270)
            // 行: 2行目(105), 3行目(146.25), 4行目(187.5), 5行目(228.75), 6行目(270)
            viruses: [
                // 【上辺（5体）】
                { type: 'red', x: 105,    y: 105 },
                { type: 'red', x: 146.25, y: 105 },
                { type: 'red', x: 187.5,  y: 105 },
                { type: 'red', x: 228.75, y: 105 },
                { type: 'red', x: 270,    y: 105 },

                // 【左辺の中間（3体）】
                { type: 'red', x: 105, y: 146.25 },
                { type: 'red', x: 105, y: 187.5 },
                { type: 'red', x: 105, y: 228.75 },

                // 【右辺の中間（3体）】
                { type: 'red', x: 270, y: 146.25 },
                { type: 'red', x: 270, y: 187.5 },
                { type: 'red', x: 270, y: 228.75 },

                // 【下辺（5体）】
                { type: 'red', x: 105,    y: 270 },
                { type: 'red', x: 146.25, y: 270 },
                { type: 'red', x: 187.5,  y: 270 },
                { type: 'red', x: 228.75, y: 270 },
                { type: 'red', x: 270,    y: 270 }
            ]
        }
    },

// 【STAGE 22】クロス・ステルス：左右に動く赤血球と上下に離れた青ウイルス群！
    {
        title: "ステージ 22",
        description: "動く赤血球を避けて、画面内に配置された\n青ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 12,
        spawnTypes: ['blue'],
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央配置・左右移動パターン2）
            // 可動範囲 range: 50px, スピード speed: 0.025
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 50, speed: 0.025 } 
                }
            ], 
            
            wbc: [], // エサ白血球：なし

            // ● 青ウイルス：12体（上下に離した3×2ブロック配置）
            // 7x7グリッド座標（ピクセル換算）:
            // X座標: 3列目(146.25), 4列目(187.5), 5列目(228.75)
            // Y座標: 上ブロック（1行目: 63.75, 2行目: 105）
            //        下ブロック（6行目: 270, 7行目: 311.25）
            viruses: [
                // 【最上部ブロック（3×2 ＝ 6体）】
                { type: 'blue', x: 146.25, y: 63.75 },
                { type: 'blue', x: 187.5,  y: 63.75 },
                { type: 'blue', x: 228.75, y: 63.75 },
                { type: 'blue', x: 146.25, y: 105 },
                { type: 'blue', x: 187.5,  y: 105 },
                { type: 'blue', x: 228.75, y: 105 },

                // 【最下部ブロック（3×2 ＝ 6体）】
                { type: 'blue', x: 146.25, y: 270 },
                { type: 'blue', x: 187.5,  y: 270 },
                { type: 'blue', x: 228.75, y: 270 },
                { type: 'blue', x: 146.25, y: 311.25 },
                { type: 'blue', x: 187.5,  y: 311.25 },
                { type: 'blue', x: 228.75, y: 311.25 }
            ]
        }
    },

// 【STAGE 23】サークル・オービット：内側を周回する赤血球と外周を囲む黄ウイルス！
    {
        title: "ステージ 23",
        description: "動く赤血球を避けて、画面内に配置された\n黄ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,  // 初期8体 ＋ 分裂上限に合わせた枠
        spawnTypes: ['yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央寄りの内側を左回り回転）
            // 可動範囲 radius: 70px, スピード speed: 0.015
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 70, speed: 0.015 } 
                }
            ], 
            
            wbc: [], // エサ白血球：なし

            // ◆ 黄ウイルス：8体（赤血球の軌道より外側：半径125pxの正円状配置）
            viruses: [
                { type: 'yellow', x: 187.5, y: 62.5  }, // 真上
                { type: 'yellow', x: 275.9, y: 99.1  }, // 右上
                { type: 'yellow', x: 312.5, y: 187.5 }, // 真右
                { type: 'yellow', x: 275.9, y: 275.9 }, // 右下
                { type: 'yellow', x: 187.5, y: 312.5 }, // 真下
                { type: 'yellow', x: 99.1,  y: 275.9 }, // 左下
                { type: 'yellow', x: 62.5,  y: 187.5 }, // 真左
                { type: 'yellow', x: 99.1,  y: 99.1  }  // 左上
            ]
        }
    },

// 【STAGE 24】ダブル・オービット：8の字に交錯する赤血球と18体の3色ウイルス！
    {
        title: "ステージ 24",
        description: "動く赤血球を避けて、画面内に配置された\n赤・青・黄ウイルスを合計１８体倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 22,  // 初期18体 ＋ 黄ウイルスの分裂枠
        targetKillCount: 18,  // ★ 時間制評価フラグ（18体撃破でタイム測定評価）
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（上下で逆回転し、8の字軌道を描く）
            // 上側：(187.5, 110) を中心に左回り回転（回転半径 range: 45px, スピード speed: 0.02）
            // 下側：(187.5, 265) を中心に右回り回転（回転半径 range: 45px, スピード speed: 0.02）
            rbc: [
                { 
                    x: 187.5, 
                    y: 110, 
                    move: { type: 'ccw', range: 45, speed: 0.02 } 
                },
                { 
                    x: 187.5, 
                    y: 265, 
                    move: { type: 'cw', range: 45, speed: 0.02 } 
                }
            ], 
            
            wbc: [], // エサ白血球：なし

            // 画面全体に散らばる赤・青・黄のウイルス計18体
            viruses: [
                // ■ 赤ウイルス（6体）
                { type: 'red', x: 60,  y: 60 },
                { type: 'red', x: 315, y: 60 },
                { type: 'red', x: 187.5, y: 187.5 }, // 8の字の交差エリア
                { type: 'red', x: 60,  y: 315 },
                { type: 'red', x: 315, y: 315 },
                { type: 'red', x: 187.5, y: 35 },

                // ● 青ウイルス（6体）
                { type: 'blue', x: 125, y: 60 },
                { type: 'blue', x: 250, y: 60 },
                { type: 'blue', x: 60,  y: 187.5 },
                { type: 'blue', x: 315, y: 187.5 },
                { type: 'blue', x: 125, y: 315 },
                { type: 'blue', x: 250, y: 315 },

                // ◆ 黄ウイルス（6体）
                { type: 'yellow', x: 60,  y: 125 },
                { type: 'yellow', x: 315, y: 125 },
                { type: 'yellow', x: 187.5, y: 340 },
                { type: 'yellow', x: 60,  y: 250 },
                { type: 'yellow', x: 315, y: 250 },
                { type: 'yellow', x: 187.5, y: 140 }
            ]
        }
    },

// 【STAGE 25】ダブル・プロテクト：動く赤血球と2体の白血球を守る15体サバイバル！
    {
        title: "ステージ 25",
        description: "赤血球を避けて、画面内に次々現れる\n赤ウイルスを１５体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 20,     // 約0.33秒ごとに1体出現
        maxAliveViruses: 8,    // 画面上に同時に存在できる最大数
        targetKillCount: 15,   // 目標撃破数：15体（時間制評価）
        spawnTypes: ['red'],   // 赤ウイルスのみ出現
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央配置・上下移動パターン1）
            // 7x7グリッド座標 (4, 4) ＝ ピクセル換算 (187.5, 187.5)
            // 可動範囲 range: 40px, スピード speed: 0.02
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'vertical', range: 40, speed: 0.02 } 
                }
            ], 
            
            // ※ エサ白血球：2体 (左右配置)
            // 7x7グリッド座標 (2, 4) ＝ ピクセル換算 (105, 187.5)
            // 7x7グリッド座標 (6, 4) ＝ ピクセル換算 (270, 187.5)
            wbc: [
                { x: 105, y: 187.5 }, // 左
                { x: 270, y: 187.5 }  // 右
            ], 

            viruses: [] // ランダム出現のため初期配置は空
        }
    },

// 【STAGE 26】バーティカル・ガード：左右に動く赤血球と上下の白血球を守る15体サバイバル！
    {
        title: "ステージ 26",
        description: "赤血球を避けて、画面内に次々現れる\n黄ウイルスを１５体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,     // 約0.4秒ごとに1体出現（増殖系のため少し調整）
        maxAliveViruses: 8,    // 画面上に同時に存在できる最大数
        targetKillCount: 15,   // 目標撃破数：15体（時間制評価）
        spawnTypes: ['yellow'], // 黄ウイルスのみ出現
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央配置・左右移動パターン2）
            // 7x7グリッド座標 (4, 4) ＝ ピクセル換算 (187.5, 187.5)
            // 可動範囲 range: 50px, スピード speed: 0.025
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 50, speed: 0.025 } 
                }
            ], 
            
            // ※ エサ白血球：2体 (上下配置)
            // 7x7グリッド座標 (4, 2) ＝ ピクセル換算 (187.5, 105)
            // 7x7グリッド座標 (4, 6) ＝ ピクセル換算 (187.5, 270)
            wbc: [
                { x: 187.5, y: 105 }, // 上
                { x: 187.5, y: 270 }  // 下
            ], 

            viruses: [] // ランダム出現のため初期配置は空
        }
    },

// 【STAGE 27】クロッシング・ガーディアン：8の字回転バリアと2体の白血球を守る15体サバイバル！
    {
        title: "ステージ 27",
        description: "動く赤血球を避けて、画面内に次々現れる\n赤・青・黄ウイルスを１５体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,     // 約0.4秒ごとに1体出現
        maxAliveViruses: 8,    // 画面上に同時に存在できる最大数
        targetKillCount: 15,   // ★ 各5体ずつの計15体に変更！（時間制評価）
        spawnTypes: ['red', 'blue', 'yellow'], // 3種類のウイルスがランダム出現
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（上下で8の字を描くようにゆっくり回転移動）
            rbc: [
                { 
                    x: 187.5, 
                    y: 105, 
                    move: { type: 'ccw', range: 35, speed: 0.015 } 
                },
                { 
                    x: 187.5, 
                    y: 270, 
                    move: { type: 'cw', range: 35, speed: 0.015 } 
                }
            ], 
            
            // ※ エサ白血球：2体（中央やや左右）
            wbc: [
                { x: 146.25, y: 187.5 }, // 左
                { x: 228.75, y: 187.5 }  // 右
            ], 

            viruses: [] // ランダム発生
        }
    },

// 【STAGE 28】クロス・タイムボム：青（ステルス）と黄（増殖）の時限爆弾コンビ！
    {
        title: "ステージ 28",
        description: "時間内に倒さないといけないウイルスが出現！！\nカウントダウンがゼロになる前に青・黄のウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 18,  // 黄ボムの分裂枠を考慮した上限設定
        spawnTypes: ['blue', 'yellow'],
        initialLayout: {
            rbc: [], // 円妨害用赤血球：なし
            wbc: [], // エサ白血球：なし

            // 7x7グリッド配置図に対応した青ボム（6体）＆黄ボム（6体）の計12体
            // カウントダウン：一律9秒（bombTimeSec: 9）
            viruses: [
                // 【左上エリア】●青ボム 3体
                { type: 'blue', x: 105, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 160, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105, y: 115, isBomb: true, bombTimeSec: 9 },

                // 【右上エリア】◆黄ボム 3体
                { type: 'yellow', x: 215, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270, y: 115, isBomb: true, bombTimeSec: 9 },

                // 【左下エリア】◆黄ボム 3体
                { type: 'yellow', x: 105, y: 260, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 105, y: 315, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 160, y: 315, isBomb: true, bombTimeSec: 9 },

                // 【右下エリア】●青ボム 3体
                { type: 'blue', x: 270, y: 260, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 215, y: 315, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 270, y: 315, isBomb: true, bombTimeSec: 9 }
            ]
        }
    },

// 【STAGE 29】クロス・ダブルボム：中央の赤血球と青・黄ボム16体のタイムリミットバトル！
    {
        title: "ステージ 29",
        description: "赤血球を避けて、時間内に倒さないといけない\n青・黄のウイルスをまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 20,  // 黄ボムの分裂増殖枠を考慮した上限設定
        spawnTypes: ['blue', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央 187.5, 187.5）
            rbc: [
                { x: 187.5, y: 187.5 }
            ], 
            wbc: [], // エサ白血球：なし

            // 7x7グリッド配置図に対応（青ボム8体 & 黄ボム8体 / 一律9秒）
            // 座標計算: 105, 146.25, 228.75, 270 (X/Y軸)
            viruses: [
                // 【左上エリア】●青ボム 4体 (2x2)
                { type: 'blue', x: 105,    y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105,    y: 146.25, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 146.25, isBomb: true, bombTimeSec: 9 },

                // 【右上エリア】◆黄ボム 4体 (2x2)
                { type: 'yellow', x: 228.75, y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270,    y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 228.75, y: 146.25, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270,    y: 146.25, isBomb: true, bombTimeSec: 9 },

                // 【左下エリア】◆黄ボム 4体 (2x2)
                { type: 'yellow', x: 105,    y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 146.25, y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 105,    y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 146.25, y: 270,    isBomb: true, bombTimeSec: 9 },

                // 【右下エリア】●青ボム 4体 (2x2)
                { type: 'blue', x: 228.75, y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 270,    y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 228.75, y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 270,    y: 270,    isBomb: true, bombTimeSec: 9 }
            ]
        }
    },

// 【STAGE 30】紫ボスの逆襲：動く赤血球と白血球防衛を交えたボス最終決戦！
    {
        title: "ステージ 30",
        description: "ボスの逆襲！中央の巨大ボスは直接攻撃が効かないぞ！\n白血球を守りつつ、次々と現れる赤・青・黄のウイルスを合計40体倒してボスを撃破せよ！",
        mapImage: 'images/map01.png',
        spawnInterval: 12,    // 1秒に5体発生（60FPS / 12フレーム ＝ 5体）
        maxAliveViruses: 16,  // 画面内に同時に存在できる上限数
        spawnTypes: ['red', 'blue', 'yellow'], // 3種類ミックス出現
        // ★ ボス設定を追加
        boss: {
            maxHp: 40
        },
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央 187.5, 187.5 を中心に半径60pxでゆっくり左回り回転）
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 60, speed: 0.015 } 
                }
            ], 
            
            // ※ エサ白血球：1体 (グリッド4行6列目 ＝ 187.5, 295)
            wbc: [
                { x: 187.5, y: 295 }
            ], 

            viruses: [] // ランダム召喚のため初期配置は空
        }
    },

// 【STAGE 31】タイムリミット・ディファレンス：妨害赤血球と爆発時間の異なるボムの複合ステージ！
    {
        title: "ステージ 31",
        description: "赤血球を避けて、赤ウイルスと時間内に倒さないと\nいけない青・黄のウイルスをまとめて倒そう！\n黄ウイルスの方が早く爆発するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 22,  // 黄ボムの分裂増殖枠を考慮した上限設定
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中央 4行4列目 ＝ 187.5, 187.5）
            rbc: [
                { x: 187.5, y: 187.5 }
            ], 
            wbc: [], // エサ白血球：なし

            // 7x7グリッド配置図（ピクセル座標換算）
            // 列: 1列目(63.75), 2列目(105), 3列目(146.25), 4列目(187.5), 5列目(228.75), 6列目(270), 7列目(311.25)
            // 行: 2行目(105), 3行目(146.25), 5行目(228.75), 6行目(270)
            viruses: [
                // ■ 赤ウイルス：6体（上段 3×2 ブロック）
                { type: 'red', x: 146.25, y: 105 },
                { type: 'red', x: 187.5,  y: 105 },
                { type: 'red', x: 228.75, y: 105 },
                { type: 'red', x: 146.25, y: 146.25 },
                { type: 'red', x: 187.5,  y: 146.25 },
                { type: 'red', x: 228.75, y: 146.25 },

                // ● 青ボム：6体（下段左 3×2 ブロック / 9秒）
                { type: 'blue', x: 63.75,  y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105,    y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 63.75,  y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105,    y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 270,    isBomb: true, bombTimeSec: 9 },

                // ◆ 黄ボム：6体（下段右 3×2 ブロック / 5秒）
                { type: 'yellow', x: 228.75, y: 228.75, isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 270,    y: 228.75, isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 311.25, y: 228.75, isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 228.75, y: 270,    isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 270,    y: 270,    isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 311.25, y: 270,    isBomb: true, bombTimeSec: 6 }
            ]
        }
    },

// 【STAGE 32】クロス・モーション・サバイバル：交錯移動する2体の赤血球と可変時限ボムの乱戦！
    {
        title: "ステージ 32",
        description: "赤血球を避けて、時間内に倒さないといけない\n青・黄のウイルスを早く倒そう！\n場所も時間もランダムなので注意しよう！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,     // 約0.4秒ごとに1体出現
        maxAliveViruses: 8,    // 画面上に同時に存在できる最大数
        targetKillCount: 12,   // 青・黄あわせて合計12体撃破でクリア（時間制評価）
        bombRate: 1.0,         // 出現する敵をすべてボム化
        bombTimeSec: 8,        // ボムタイムの基準値
        spawnTypes: ['blue', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（中央から1体は上下移動、1体は左右移動でクロス交差）
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'vertical', range: 50, speed: 0.025 } 
                },
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 50, speed: 0.025 } 
                }
            ], 
            wbc: [], // エサ白血球：なし
            viruses: [] // サバイバルステージのためランダム湧き（初期配置は空）
        }
    },

// 【STAGE 33】時計回りのサークル時限包囲陣！
    {
        title: "ステージ 33",
        description: "赤血球を避けて、時間内に倒さないといけない\n青ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 12,
        targetKillCount: 12,  // 時間制評価フラグ（12体撃破でタイム測定評価）
        spawnTypes: ['blue'],
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（青ウイルスの正円軌道上をピッタリ右回り回転移動）
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'cw', range: 105, speed: 0.02 } 
                }
            ], 
            
            wbc: [], // エサ白血球：なし

            // ● 青ボム：12体（中心:187.5, 187.5、半径:105px の正円上に配置）
            // 真上（12時方向）から時計回りに30度刻みで 5秒 -> 6秒 -> ... -> 16秒 と配置
            viruses: [
                // 1. 真上（12時方向）- 5秒
                { type: 'blue', x: 187.5, y: 82.5,   isBomb: true, bombTimeSec: 5 },
                // 2. 1時方向 - 6秒
                { type: 'blue', x: 240.0, y: 96.6,   isBomb: true, bombTimeSec: 6 },
                // 3. 2時方向 - 7秒
                { type: 'blue', x: 278.4, y: 135.0,  isBomb: true, bombTimeSec: 7 },
                // 4. 真右（3時方向）- 8秒
                { type: 'blue', x: 292.5, y: 187.5,  isBomb: true, bombTimeSec: 8 },
                // 5. 4時方向 - 9秒
                { type: 'blue', x: 278.4, y: 240.0,  isBomb: true, bombTimeSec: 9 },
                // 6. 5時方向 - 10秒
                { type: 'blue', x: 240.0, y: 278.4,  isBomb: true, bombTimeSec: 10 },
                // 7. 真下（6時方向）- 11秒
                { type: 'blue', x: 187.5, y: 292.5,  isBomb: true, bombTimeSec: 11 },
                // 8. 7時方向 - 12秒
                { type: 'blue', x: 135.0, y: 278.4,  isBomb: true, bombTimeSec: 12 },
                // 9. 8時方向 - 13秒
                { type: 'blue', x: 96.6,  y: 240.0,  isBomb: true, bombTimeSec: 13 },
                // 10. 真左（9時方向）- 14秒
                { type: 'blue', x: 82.5,  y: 187.5,  isBomb: true, bombTimeSec: 14 },
                // 11. 10時方向 - 15秒
                { type: 'blue', x: 96.6,  y: 135.0,  isBomb: true, bombTimeSec: 15 },
                // 12. 11時方向 - 16秒
                { type: 'blue', x: 135.0, y: 96.6,   isBomb: true, bombTimeSec: 16 }
            ]
        }
    },

// 【STAGE 34】Xラインの交互バリアと黄ボムの時限包囲陣！
    {
        title: "ステージ 34",
        description: "赤血球を避けて、時間内に倒さないといけない\n黄ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 12,  // 黄ボムの分裂枠を考慮
        targetKillCount: 9,   // 時間制評価フラグ（9体撃破でタイム測定評価）
        spawnTypes: ['yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（内側に寄せて移動幅を狭め、交互に上下移動）
            // 3列目(146.25px) と 5列目(228.75px) に配置
            rbc: [
                { 
                    x: 146.25, 
                    y: 270, 
                    move: { type: 'vertical', range: 40, speed: 0.025 } 
                },
                { 
                    x: 228.75, 
                    y: 105, 
                    move: { type: 'vertical', range: 40, speed: 0.025, angleOffset: Math.PI } 
                }
            ], 
            
            wbc: [], // エサ白血球：なし

            // ◆ 黄ボム：9体（ひし形/X字状配置・一律8秒）
            viruses: [
                // 外側 4体（8秒）
                { type: 'yellow', x: 105, y: 105, isBomb: true, bombTimeSec: 8 }, // 左上
                { type: 'yellow', x: 270, y: 105, isBomb: true, bombTimeSec: 8 }, // 右上
                { type: 'yellow', x: 105, y: 270, isBomb: true, bombTimeSec: 8 }, // 左下
                { type: 'yellow', x: 270, y: 270, isBomb: true, bombTimeSec: 8 }, // 右下

                // 中間 4体（8秒）
                { type: 'yellow', x: 146.25, y: 146.25, isBomb: true, bombTimeSec: 8 }, // 内側・左上
                { type: 'yellow', x: 228.75, y: 146.25, isBomb: true, bombTimeSec: 8 }, // 内側・右上
                { type: 'yellow', x: 146.25, y: 228.75, isBomb: true, bombTimeSec: 8 }, // 内側・左下
                { type: 'yellow', x: 228.75, y: 228.75, isBomb: true, bombTimeSec: 8 }, // 内側・右下

                // 中央 1体（8秒）
                { type: 'yellow', x: 187.5, y: 187.5, isBomb: true, bombTimeSec: 8 }  // 画面中央
            ]
        }
    },

// 【STAGE 35】高速巨大化！中央白血球の包囲防衛戦！
    {
        title: "ステージ 35",
        description: "白血球に到達する前に、赤ウイルスを倒そう！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 12,
        spawnTypes: ['red'],
        redGrowSpeed: 0.02,   // 通常(0.01)の2倍速で高速拡大
        initialLayout: {
            rbc: [], // 円妨害用赤血球：なし

            // ※ エサ白血球：1体（画面中央 187.5, 187.5）
            wbc: [
                { x: 187.5, y: 187.5 }
            ],

            // ■ 赤ウイルス：12体（中心:187.5, 187.5、半径:80px に円周を狭めて配置）
            viruses: [
                { type: 'red', x: 187.5, y: 107.5,  growSpeed: 0.02 }, // 12時方向
                { type: 'red', x: 227.5, y: 118.2,  growSpeed: 0.02 }, // 1時方向
                { type: 'red', x: 256.8, y: 147.5,  growSpeed: 0.02 }, // 2時方向
                { type: 'red', x: 267.5, y: 187.5,  growSpeed: 0.02 }, // 3時方向
                { type: 'red', x: 256.8, y: 227.5,  growSpeed: 0.02 }, // 4時方向
                { type: 'red', x: 227.5, y: 256.8,  growSpeed: 0.02 }, // 5時方向
                { type: 'red', x: 187.5, y: 267.5,  growSpeed: 0.02 }, // 6時方向
                { type: 'red', x: 147.5, y: 256.8,  growSpeed: 0.02 }, // 7時方向
                { type: 'red', x: 118.2, y: 227.5,  growSpeed: 0.02 }, // 8時方向
                { type: 'red', x: 107.5, y: 187.5,  growSpeed: 0.02 }, // 9時方向
                { type: 'red', x: 118.2, y: 147.5,  growSpeed: 0.02 }, // 10時方向
                { type: 'red', x: 147.5, y: 118.2,  growSpeed: 0.02 }  // 11時方向
            ]
        }
    },

// 【STAGE 36】高速増殖＆連続リスポーン！黄ウイルスの波状攻撃！
    {
        title: "ステージ 36",
        description: "白血球に到達する前に、黄ウイルスを倒そう！\n黄ウイルスは通常より早く増殖し、さらに倒した後からも発生するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 40,       // リスポーン間隔（約0.66秒）
        maxAliveViruses: 24,     // ★ 分裂できるように上限を 16 から 24 に引き上げ！
        targetKillCount: 24,     // クリア目標撃破数：24体
        spawnTypes: ['yellow'],
        yellowSplitInterval: 90, // 約1.5秒に1回増殖
        initialLayout: {
            rbc: [],

            // ※ エサ白血球：1体（画面中央 187.5, 187.5）
            wbc: [
                { x: 187.5, y: 187.5 }
            ],

            // ◆ 黄ウイルス：16体（左上2x2エリア & 右下2x2エリア）
            viruses: [
                // 【左上2×2ブロック】
                { type: 'yellow', x: 105,    y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 105,    y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 105,    y: 146.25, splitInterval: 90 },
                { type: 'yellow', x: 105,    y: 146.25, splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 146.25, splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 146.25, splitInterval: 90 },

                // 【右下2×2ブロック】
                { type: 'yellow', x: 228.75, y: 228.75, splitInterval: 90 },
                { type: 'yellow', x: 228.75, y: 228.75, splitInterval: 90 },
                { type: 'yellow', x: 270,    y: 228.75, splitInterval: 90 },
                { type: 'yellow', x: 270,    y: 228.75, splitInterval: 90 },
                { type: 'yellow', x: 228.75, y: 270,    splitInterval: 90 },
                { type: 'yellow', x: 228.75, y: 270,    splitInterval: 90 },
                { type: 'yellow', x: 270,    y: 270,    splitInterval: 90 },
                { type: 'yellow', x: 270,    y: 270,    splitInterval: 90 }
            ]
        }
    },

// 【STAGE 37】ツイン・サークル・プロテクト：対角で高速拡大する赤ウイルスの二重包囲網！
    {
        title: "ステージ 37",
        description: "２つの白血球を赤ウイルスから守れ！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,
        spawnTypes: ['red'],
        redGrowSpeed: 0.02,   // 通常(0.01)の2倍速で高速拡大
        initialLayout: {
            rbc: [], // 円妨害用赤血球：なし

            // ※ エサ白血球：2体（左上 [105, 105] と 右下 [270, 270] に配置）
            wbc: [
                { x: 105, y: 105 }, // 左上の白血球
                { x: 270, y: 270 }  // 右下の白血球
            ],

            // ■ 赤ウイルス：16体（各白血球を中心に半径80pxの正円状に8体ずつ配置）
            viruses: [
                // 【左上白血球 (105, 105) の周囲 8体】
                { type: 'red', x: 105,   y: 25,    growSpeed: 0.02 }, // 真上
                { type: 'red', x: 161.5, y: 48.5,  growSpeed: 0.02 }, // 右上
                { type: 'red', x: 185,   y: 105,   growSpeed: 0.02 }, // 真右
                { type: 'red', x: 161.5, y: 161.5, growSpeed: 0.02 }, // 右下
                { type: 'red', x: 105,   y: 185,   growSpeed: 0.02 }, // 真下
                { type: 'red', x: 48.5,  y: 161.5, growSpeed: 0.02 }, // 左下
                { type: 'red', x: 25,    y: 105,   growSpeed: 0.02 }, // 真左
                { type: 'red', x: 48.5,  y: 48.5,  growSpeed: 0.02 }, // 左上

                // 【右下白血球 (270, 270) の周囲 8体】
                { type: 'red', x: 270,   y: 190,   growSpeed: 0.02 }, // 真上
                { type: 'red', x: 326.5, y: 213.5, growSpeed: 0.02 }, // 右上
                { type: 'red', x: 350,   y: 270,   growSpeed: 0.02 }, // 真右
                { type: 'red', x: 326.5, y: 326.5, growSpeed: 0.02 }, // 右下
                { type: 'red', x: 270,   y: 350,   growSpeed: 0.02 }, // 真下
                { type: 'red', x: 213.5, y: 326.5, growSpeed: 0.02 }, // 左下
                { type: 'red', x: 190,   y: 270,   growSpeed: 0.02 }, // 真左
                { type: 'red', x: 213.5, y: 213.5, growSpeed: 0.02 }  // 左上
            ]
        }
    },

// 【STAGE 38】トリプル・バリア＆ダブル・ガード：障害物を避けて15体の高速拡大赤ウイルスを駆逐せよ！
    {
        title: "ステージ 38",
        description: "白血球に到達する前に、赤ウイルスを倒そう！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,      // 開始時に即座に次々と湧かせる（白血球回避ロジック適用）
        maxAliveViruses: 15,
        targetKillCount: 15,   // 15体撃破でタイム計測クリア
        spawnTypes: ['red'],
        redGrowSpeed: 0.02,   // 通常(0.01)の2倍速で高速拡大
        initialLayout: {
            // ◎ 円妨害用赤血球：3体（グリッド位置: [2行2列目], [4行4列目], [6行6列目]）
            rbc: [
                { x: 105,   y: 105 },  // 左上
                { x: 187.5, y: 187.5 },// 中央
                { x: 270,   y: 270 }   // 右下
            ],

            // ※ エサ白血球：2体（グリッド位置: [2行6列目] と [6行2列目]）
            wbc: [
                { x: 270, y: 105 }, // 右上
                { x: 105, y: 270 }  // 左下
            ],

            viruses: []
        }
    },

// 【STAGE 39】トリプル・バリア＆ダブル・ガード Ⅱ：高速増殖する黄ウイルスの波状攻撃！
    {
        title: "ステージ 39",
        description: "白血球に到達する前に、黄ウイルスを倒そう！\n黄ウイルスは通常より早く増殖し、さらに倒した後からも発生するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        // 開始時に即座に次々と湧かせる（白血球回避ロジック適用）
        maxAliveViruses: 16,     // 分裂・追加生成を合わせた同時存在数の上限
        targetKillCount: 16,     // 合計16体撃破でタイム計測クリア
        spawnTypes: ['yellow'],
        yellowSplitInterval: 90, // 通常(180)の2倍速で高速増殖（約1.5秒間隔）
        initialLayout: {
            // ◎ 円妨害用赤血球：3体（グリッド位置: [2行6列目], [4行4列目], [6行2列目]）
            rbc: [
                { x: 270,   y: 105 },  // 右上
                { x: 187.5, y: 187.5 },// 中央
                { x: 105,   y: 270 }   // 左下
            ],

            // ※ エサ白血球：2体（グリッド位置: [2行2列目] と [6行6列目]）
            wbc: [
                { x: 105, y: 105 }, // 左上
                { x: 270, y: 270 }  // 右下
            ],

            // 白血球から110px以上離れた安全な位置にランダム生成
            viruses: []
        }
    },

// 【STAGE 40】四重奏の支配者：回転バリアと白血球防衛を伴うボス最終試練！
    {
        title: "ステージ 40",
        description: "動く赤血球を避けて、画面内に配置された\n赤・青・黄ウイルスを倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 12,    // 1秒に5体発生（60FPS / 12フレーム ＝ 1秒に5体）
        maxAliveViruses: 16,  // 画面内に同時に存在できる上限数
        spawnTypes: ['red', 'blue', 'yellow'], // 赤・青・黄の3種類がランダム発生
        redGrowSpeed: 0.02,   // 赤ウイルスの拡大速度2倍
        yellowSplitInterval: 90, // 黄ウイルスの増殖速度2倍（約1.5秒間隔）
        
        // ★ ボス設定：合計40HP（40体撃破でクリア）
        boss: {
            maxHp: 40
        },

        initialLayout: {
            // ◎ 円妨害用赤血球：2体（グリッド4行2列目 と 4行6列目を起点に左右対称でゆっくり回転移動）
            // 左側: (105, 187.5) を中心に半径45pxで左回り回転 (ccw)
            // 右側: (270, 187.5) を中心に半径45pxで右回り回転 (cw)
            rbc: [
                { 
                    x: 105, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 45, speed: 0.015 } 
                },
                { 
                    x: 270, 
                    y: 187.5, 
                    move: { type: 'cw', range: 45, speed: 0.015 } 
                }
            ], 

            // ※ エサ白血球：1体（グリッド6行4列目 ＝ 187.5, 270）
            wbc: [
                { x: 187.5, y: 270 }
            ], 

            viruses: [] // ボスによるランダム召喚（白血球回避ロジック適用）のため初期配置は空
        }
    },

// 【STAGE 41】トリプル・カラー・ライン＆ダブル・バーティカルバリア：交錯移動する赤血球と3色陣型！
    {
        title: "ステージ 41",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,  // 黄ウイルスの分裂増殖枠を考慮
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（グリッド 2行5列目 と 6行3列目、位相をMath.PI分ずらして上下交互移動）
            rbc: [
                { 
                    x: 228.75, 
                    y: 105, 
                    move: { type: 'vertical', range: 45, speed: 0.025 } 
                },
                { 
                    x: 146.25, 
                    y: 270, 
                    move: { type: 'vertical', range: 45, speed: 0.025, angleOffset: Math.PI } 
                }
            ], 

            wbc: [], // エサ白血球：なし

            // 7x7グリッド配置図に対応した3色ウイルス群（計13体）
            viruses: [
                // ● 青ウイルス（2列目・2行目〜6行目に縦一列 5体）
                { type: 'blue', x: 105, y: 105 },
                { type: 'blue', x: 105, y: 146.25 },
                { type: 'blue', x: 105, y: 187.5 },
                { type: 'blue', x: 105, y: 228.75 },
                { type: 'blue', x: 105, y: 270 },

                // ◆ 黄ウイルス（4行目・3列目〜5列目に横一列 3体）
                { type: 'yellow', x: 146.25, y: 187.5 },
                { type: 'yellow', x: 187.5,  y: 187.5 },
                { type: 'yellow', x: 228.75, y: 187.5 },

                // ■ 赤ウイルス（6列目・2行目〜6行目に縦一列 5体）
                { type: 'red', x: 270, y: 105 },
                { type: 'red', x: 270, y: 146.25 },
                { type: 'red', x: 270, y: 187.5 },
                { type: 'red', x: 270, y: 228.75 },
                { type: 'red', x: 270, y: 270 }
            ]
        }
    },

// 【STAGE 42】ビッグ・オービット＆トライアングル・コンボ：大回転バリアと3色山型陣形！
    {
        title: "ステージ 42",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,  // 黄ウイルスの分裂枠を考慮
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（中心: 187.5, 187.5、半径: 105px の大軌道を左回り回転）
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 105, speed: 0.02 } 
                }
            ], 

            wbc: [], // エサ白血球：なし

            // 7x7グリッド配置図に対応した3色ウイルス群（計12体）
            viruses: [
                // ■ 赤ウイルス（山型〜左縦ライン 5体）
                { type: 'red', x: 187.5,  y: 105 },    // 2行4列目（頂点）
                { type: 'red', x: 146.25, y: 146.25 }, // 3行3列目
                { type: 'red', x: 105,    y: 187.5 },  // 4行2列目
                { type: 'red', x: 105,    y: 228.75 }, // 5行2列目
                { type: 'red', x: 105,    y: 270 },    // 6行2列目

                // ◆ 黄ウイルス（5行目・中央横ライン 3体）
                { type: 'yellow', x: 146.25, y: 228.75 }, // 5行3列目
                { type: 'yellow', x: 187.5,  y: 228.75 }, // 5行4列目
                { type: 'yellow', x: 228.75, y: 228.75 }, // 5行5列目

                // ● 青ウイルス（右側縦ライン 4体）
                { type: 'blue', x: 228.75, y: 146.25 }, // 3行5列目
                { type: 'blue', x: 270,    y: 187.5 },  // 4行6列目
                { type: 'blue', x: 270,    y: 228.75 }, // 5行6列目
                { type: 'blue', x: 270,    y: 270 }     // 6行6列目
            ]
        }
    },

// 【STAGE 43】ホリゾンタル・バリア＆トリプル・ミックス：左右移動障害物と高速拡大・増殖の3色陣形！
    {
        title: "ステージ 43",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,  // 黄ウイルスの分裂増殖枠を考慮
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      // 赤ウイルスの拡大速度2倍
        yellowSplitInterval: 90, // 黄ウイルスの増殖速度2倍（約1.5秒間隔）
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（グリッド 4行6列目 ＝ 270, 187.5 を起点に左右移動）
            rbc: [
                { 
                    x: 270, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 45, speed: 0.025 } 
                }
            ], 

            wbc: [], // エサ白血球：なし

            // 7x7グリッド配置図に対応した3色ウイルス群（計11体）
            viruses: [
                // ■ 赤ウイルス（2列目・2行目〜6行目に縦一列 5体 / 2倍速拡大）
                { type: 'red', x: 105, y: 105,    growSpeed: 0.02 },
                { type: 'red', x: 105, y: 146.25, growSpeed: 0.02 },
                { type: 'red', x: 105, y: 187.5,  growSpeed: 0.02 },
                { type: 'red', x: 105, y: 228.75, growSpeed: 0.02 },
                { type: 'red', x: 105, y: 270,    growSpeed: 0.02 },

                // ● 青ウイルス（右上〜中央エリア 4体）
                { type: 'blue', x: 270,    y: 105 },    // 2行6列目
                { type: 'blue', x: 228.75, y: 146.25 }, // 3行5列目
                { type: 'blue', x: 146.25, y: 187.5 },  // 4行3列目
                { type: 'blue', x: 187.5,  y: 187.5 },  // 4行4列目

                // ◆ 黄ウイルス（右下エリア 2体 / 2倍速増殖）
                { type: 'yellow', x: 228.75, y: 228.75, splitInterval: 90 }, // 5行5列目
                { type: 'yellow', x: 270,    y: 270,    splitInterval: 90 }  // 6行6列目
            ]
        }
    },

// 【STAGE 44】デュアル・オービット＆トリプル・フォーメーション：対の回転バリアと高速拡大・増殖の3色陣形！
    {
        title: "ステージ 44",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 16,  // 黄ウイルスの分裂増殖枠を考慮
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      // 赤ウイルスの拡大速度2倍
        yellowSplitInterval: 90, // 黄ウイルスの増殖速度2倍（約1.5秒間隔）
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（グリッド 4行3列目 と 4行5列目を起点に左右対称でゆっくり回転移動）
            // 左側: (146.25, 187.5) を中心に半径35pxで左回り回転 (ccw)
            // 右側: (228.75, 187.5) を中心に半径35pxで右回り回転 (cw)
            rbc: [
                { 
                    x: 146.25, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 35, speed: 0.015 } 
                },
                { 
                    x: 228.75, 
                    y: 187.5, 
                    move: { type: 'cw', range: 35, speed: 0.015 } 
                }
            ], 

            wbc: [], // エサ白血球：なし

            // 7x7グリッド配置図に対応した3色ウイルス群（計13体）
            viruses: [
                // ● 青ウイルス（2列目・2行目〜6行目に縦一列 5体）
                { type: 'blue', x: 105, y: 105 },
                { type: 'blue', x: 105, y: 146.25 },
                { type: 'blue', x: 105, y: 187.5 },
                { type: 'blue', x: 105, y: 228.75 },
                { type: 'blue', x: 105, y: 270 },

                // ◆ 黄ウイルス（中央ひし形配置 3体 / 2倍速増殖）
                { type: 'yellow', x: 146.25, y: 146.25, splitInterval: 90 }, // 3行3列目
                { type: 'yellow', x: 187.5,  y: 187.5,  splitInterval: 90 }, // 4行4列目（中央）
                { type: 'yellow', x: 228.75, y: 146.25, splitInterval: 90 }, // 3行5列目

                // ■ 赤ウイルス（6列目・2行目〜6行目に縦一列 5体 / 2倍速拡大）
                { type: 'red', x: 270, y: 105,    growSpeed: 0.02 },
                { type: 'red', x: 270, y: 146.25, growSpeed: 0.02 },
                { type: 'red', x: 270, y: 187.5,  growSpeed: 0.02 },
                { type: 'red', x: 270, y: 228.75, growSpeed: 0.02 },
                { type: 'red', x: 270, y: 270,    growSpeed: 0.02 }
            ]
        }
    },

// 【STAGE 45】クアッド・サークル・プロテクト：中央障害物と4箇所の白血球を守る高速拡大防衛戦！
    {
        title: "ステージ 45",
        description: "４つの白血球を赤ウイルスから守れ！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, // 初期配置のみ
        maxAliveViruses: 24,  // 24体一斉配置
        spawnTypes: ['red'],
        redGrowSpeed: 0.013,  // 通常(0.01)の1.3倍速へ調整
        initialLayout: {
            // ◎ 円妨害用赤血球：1体（画面中央 [187.5, 187.5] に配置）
            rbc: [
                { x: 187.5, y: 187.5 }
            ],

            // ※ エサ白血球：4体（左上[105, 105], 右上[270, 105], 左下[105, 270], 右下[270, 270]）
            wbc: [
                { x: 105, y: 105 }, // 左上
                { x: 270, y: 105 }, // 右上
                { x: 105, y: 270 }, // 左下
                { x: 270, y: 270 }  // 右下
            ],

            // ■ 赤ウイルス：24体（各白血球を中心に8体ずつ均等配置 / 拡大速度1.3倍）
            viruses: [
                // 【左上白血球 (105, 105) の周囲】
                { type: 'red', x: 105,   y: 45,    growSpeed: 0.013 }, // 真上
                { type: 'red', x: 146.25,y: 45,    growSpeed: 0.013 }, // 右上
                { type: 'red', x: 187.5, y: 105,   growSpeed: 0.013 }, // 真右 (中央上)
                { type: 'red', x: 146.25,y: 146.25,growSpeed: 0.013 }, // 右下
                { type: 'red', x: 105,   y: 187.5, growSpeed: 0.013 }, // 真下 (中央左)
                { type: 'red', x: 45,    y: 146.25,growSpeed: 0.013 }, // 左下
                { type: 'red', x: 45,    y: 105,   growSpeed: 0.013 }, // 真左
                { type: 'red', x: 45,    y: 45,    growSpeed: 0.013 }, // 左上

                // 【右上白血球 (270, 105) の周囲】
                { type: 'red', x: 270,   y: 45,    growSpeed: 0.013 }, // 真上
                { type: 'red', x: 330,   y: 45,    growSpeed: 0.013 }, // 右上
                { type: 'red', x: 330,   y: 105,   growSpeed: 0.013 }, // 真右
                { type: 'red', x: 330,   y: 146.25,growSpeed: 0.013 }, // 右下
                { type: 'red', x: 270,   y: 187.5, growSpeed: 0.013 }, // 真下 (中央右)
                { type: 'red', x: 228.75,y: 146.25,growSpeed: 0.013 }, // 左下

                // 【左下白血球 (105, 270) の周囲】
                { type: 'red', x: 45,    y: 270,   growSpeed: 0.013 }, // 真左
                { type: 'red', x: 45,    y: 330,   growSpeed: 0.013 }, // 左下
                { type: 'red', x: 105,   y: 330,   growSpeed: 0.013 }, // 真下
                { type: 'red', x: 146.25,y: 330,   growSpeed: 0.013 }, // 右下
                { type: 'red', x: 187.5, y: 270,   growSpeed: 0.013 }, // 真右 (中央下)
                { type: 'red', x: 146.25,y: 228.75,growSpeed: 0.013 }, // 右上

                // 【右下白血球 (270, 270) の周囲】
                { type: 'red', x: 330,   y: 270,   growSpeed: 0.013 }, // 真右
                { type: 'red', x: 330,   y: 330,   growSpeed: 0.013 }, // 右下
                { type: 'red', x: 270,   y: 330,   growSpeed: 0.013 }, // 真下
                { type: 'red', x: 228.75,y: 228.75,growSpeed: 0.013 }  // 左上
            ]
        }
    },

// 【STAGE 46】クロス・トリプル・サバイバル：左右交互移動バリアと可変ボムの24体乱戦！
    {
        title: "ステージ 46",
        description: "赤血球を避けて、赤ウイルスと時間内に倒さないと\nいけない、青・黄ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        // 開始時に即座に次々と湧かせる
        maxAliveViruses: 24,     // 画面上に同時に存在できる上限（24体一斉生成）
        targetKillCount: 24,     // 合計24体撃破でタイム計測クリア
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      // 赤ウイルスの拡大速度2倍
        bombRate: 1.0,           // 出現する青・黄ウイルスをボム化
        bombTimeSec: 8,          // ボムタイムの基準値：8秒
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（グリッド 2行2列目 と 6行6列目を起点に左右交互移動）
            // 上側: (105, 105) を中心に左右移動
            // 下側: (270, 270) を中心に逆位相（angleOffset: Math.PI）で左右移動
            rbc: [
                { 
                    x: 105, 
                    y: 105, 
                    move: { type: 'horizontal', range: 45, speed: 0.025 } 
                },
                { 
                    x: 270, 
                    y: 270, 
                    move: { type: 'horizontal', range: 45, speed: 0.025, angleOffset: Math.PI } 
                }
            ], 

            wbc: [], // エサ白血球：なし

            // スポーン処理によりランダム生成されるため初期配置は空
            viruses: []
        }
    },

// 【STAGE 47】クロス・モーション・サバイバル Ⅱ：中央交錯バリアと可変ボムの24体乱戦！
    {
        title: "ステージ 47",
        description: "赤血球を避けて、赤ウイルスと時間内に倒さないと\nいけない、青・黄ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        // 開始時に即座に次々と湧かせる
        maxAliveViruses: 24,     // 画面上に同時に存在できる上限（24体一斉生成）
        targetKillCount: 24,     // 合計24体撃破でタイム計測クリア
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      // 赤ウイルスの拡大速度2倍
        bombRate: 1.0,           // 出現する青・黄ウイルスをボム化
        bombTimeSec: 10,         // ボムタイムの基準値：10秒に調整
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（中心 [187.5, 187.5] から1体は上下、1体は左右に交錯移動）
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'vertical', range: 50, speed: 0.025 } 
                },
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 50, speed: 0.025 } 
                }
            ], 

            wbc: [], // エサ白血球：なし

            // スポーン処理によりランダム生成されるため初期配置は空
            viruses: []
        }
    },

// 【STAGE 48】クロス・ガーディアン＆トリプル・プロテクト：交錯移動バリアと3体の白血球を守る防衛戦！
    {
        title: "ステージ 48",
        description: "動く赤血球を避けて、白血球を守ろう！\n赤・黄ウイルスは通常より早く拡大・増殖するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        // 開始時に即座に次々と湧かせる（白血球回避ロジック適用）
        maxAliveViruses: 16,     // 初期発生＋増殖枠を含めた画面上限
        targetKillCount: 16,     // 合計16体撃破でタイム計測クリア
        spawnTypes: ['red', 'yellow'],
        redGrowSpeed: 0.02,      // 赤ウイルスの拡大速度2倍
        yellowSplitInterval: 90, // 黄ウイルスの増殖速度2倍（約1.5秒間隔）
        initialLayout: {
            // ◎ 円妨害用赤血球：2体（中心 [187.5, 187.5] から1体は上下、1体は左右に交錯移動）
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'vertical', range: 50, speed: 0.025 } 
                },
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 50, speed: 0.025 } 
                }
            ], 

            // ※ エサ白血球：3体（上中央 [187.5, 105]、左下 [105, 270]、右下 [270, 270]）
            wbc: [
                { x: 187.5, y: 105 }, // 上中央
                { x: 105,   y: 270 }, // 左下
                { x: 270,   y: 270 }  // 右下
            ], 

            // 白血球から110px以上離れた位置にランダム発生（白血球回避ロジック適用）
            viruses: []
        }
    },

// 【STAGE 49】トリプル・オービット＆センタラー・プロテクト：3つの回転バリアと中央白血球の時限防衛戦！
    {
        title: "ステージ 49",
        description: "動く赤血球を避けて、白血球を守ろう！\n赤・黄ウイルスは通常より早く拡大・増殖する上に、\n時間制限もあるぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        // 開始時に即座に次々と湧かせる（白血球回避ロジック適用）
        maxAliveViruses: 24,     // 画面上に同時に存在できる上限（24体一斉生成）
        targetKillCount: 24,     // 合計24体撃破でタイム計測クリア
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      // 赤ウイルスの拡大速度2倍
        bombRate: 1.0,           // 出現する青・黄ウイルスをボム化
        bombTimeSec: 12,         // ボムタイムの基準値：12秒に調整
        initialLayout: {
            // ◎ 円妨害用赤血球：3体（上 [187.5, 105]、左下 [105, 270]、右下 [270, 270] を中心に回転移動）
            // 上: 右回り(cw)、左下: 左回り(ccw)、右下: 右回り(cw)
            rbc: [
                { 
                    x: 187.5, 
                    y: 105, 
                    move: { type: 'cw', range: 35, speed: 0.02 } 
                },
                { 
                    x: 105, 
                    y: 270, 
                    move: { type: 'ccw', range: 35, speed: 0.02 } 
                },
                { 
                    x: 270, 
                    y: 270, 
                    move: { type: 'cw', range: 35, speed: 0.02 } 
                }
            ], 

            // ※ エサ白血球：1体（画面中央 [187.5, 187.5]）
            wbc: [
                { x: 187.5, y: 187.5 }
            ], 

            // 白血球から110px以上離れた位置にランダム発生（白血球回避ロジック適用）
            viruses: []
        }
    },

// 【STAGE 50】FINAL BOSS：絶望のウイルス・ロード！四重回転バリアと極限の防衛戦！
    {
        title: "ステージ 50 - FINAL",
        description: "動く赤血球を避けて、画面内に配置された\n赤・青・黄ウイルスを倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 12,    // 1秒に5体発生（60FPS / 12フレーム ＝ 1秒に5体）
        maxAliveViruses: 16,  // 画面内に同時に存在できる上限数
        spawnTypes: ['red', 'blue', 'yellow'], // 赤・青・黄の3種類がランダム発生
        redGrowSpeed: 0.02,   // 赤ウイルスの拡大速度2倍
        yellowSplitInterval: 90, // 黄ウイルスの増殖速度2倍（約1.5秒間隔）
        
        // ★ ラスボス設定：合計42HP（42体撃破でクリア）
        boss: {
            maxHp: 42
        },

        initialLayout: {
            // ◎ 円妨害用赤血球：4体（グリッド 四隅付近を起点に左右交互の方向でゆっくり回転移動）
            // 左上[105, 105]: 左回り(ccw), 右上[270, 105]: 右回り(cw)
            // 左下[105, 270]: 右回り(cw),  右下[270, 270]: 左回り(ccw)
            rbc: [
                { 
                    x: 105, 
                    y: 105, 
                    move: { type: 'ccw', range: 35, speed: 0.018 } 
                },
                { 
                    x: 270, 
                    y: 105, 
                    move: { type: 'cw', range: 35, speed: 0.018 } 
                },
                { 
                    x: 105, 
                    y: 270, 
                    move: { type: 'cw', range: 35, speed: 0.018 } 
                },
                { 
                    x: 270, 
                    y: 270, 
                    move: { type: 'ccw', range: 35, speed: 0.018 } 
                }
            ], 

            // ※ エサ白血球：1体（グリッド 6行4列目 ＝ 187.5, 270）
            wbc: [
                { x: 187.5, y: 270 }
            ], 

            viruses: [] // ボスによるランダム召喚（白血球回避ロジック適用）のため初期配置は空
        }
    }

]; // 配列の閉じカッコ

// 最大ステージ数をデータから自動取得（自動的に +1 に更新されます）
const MAX_STAGES = STAGE_DATA.length - 1;