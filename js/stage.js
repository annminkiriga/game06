// ■ stage.js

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
            rbc: [],
            wbc: [],
            viruses: [
                { type: 'red', x: 187.5, y: 100 },
                { type: 'red', x: 100,   y: 250 },
                { type: 'red', x: 275,   y: 250 } 
            ]
        }
    },
    
    // 【STAGE 2】ステルス青ウイルス：消える敵と連鎖の練習（4体配置）
    {
        title: "ステージ 02",
        description: "消えたり現れたりする青ウイルスを倒そう！\n円はその中をタップしない限りいくつでも作れる。重なった円は連鎖させてウイルスを攻撃出来るぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999,
        maxAliveViruses: 4,
        spawnTypes: ['blue'],
        initialLayout: {
            rbc: [],
            wbc: [],
            viruses: [
                { type: 'blue', x: 70,  y: 70 },  
                { type: 'blue', x: 305, y: 70 },  
                { type: 'blue', x: 70,  y: 305 }, 
                { type: 'blue', x: 305, y: 305 }  
            ]
        }
    },

    // 【STAGE 3】増殖する黄ウイルス
    {
        title: "ステージ 03",
        description: "分裂して増え続ける黄ウイルスを倒そう！\n全滅させないと増え続けるぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 12,  
        spawnTypes: ['yellow'],
        initialLayout: {
            rbc: [], 
            wbc: [], 
            viruses: [
                { type: 'yellow', x: 187.5, y: 100 }, 
                { type: 'yellow', x: 100,   y: 280 }, 
                { type: 'yellow', x: 275,   y: 280 }  
            ]
        }
    },

    // 【STAGE 4】妨害赤血球
    {
        title: "ステージ 04",
        description: "中央にある赤血球までは円を拡大出来ない。\n赤血球を避けて赤ウイルスを３体倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 3,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [{ x: 187.5, y: 187.5 }], 
            wbc: [], 
            viruses: [
                { type: 'red', x: 187.5, y: 80 },  
                { type: 'red', x: 80,    y: 280 }, 
                { type: 'red', x: 295,   y: 280 }  
            ]
        }
    },

    // 【STAGE 5】白血球防衛戦
    {
        title: "ステージ 05",
        description: "中央にいる白血球を赤ウイルスから守ろう！\n赤ウイルスが拡大して白血球に触れるとアウトだ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999,
        maxAliveViruses: 4,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [], 
            wbc: [{ x: 187.5, y: 187.5 }], 
            viruses: [
                { type: 'red', x: 100, y: 100 }, 
                { type: 'red', x: 275, y: 100 }, 
                { type: 'red', x: 100, y: 275 }, 
                { type: 'red', x: 275, y: 275 }  
            ]
        }
    },

    // 【STAGE 6】ダブルバリア
    {
        title: "ステージ 06",
        description: "中央に縦に並んだ２つの赤血球は、円の拡大を妨害するぞ！\n赤血球を避けながら、急成長する四隅の赤ウイルスをすべて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999,
        maxAliveViruses: 4,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 125 }, 
                { x: 187.5, y: 250 }  
            ], 
            wbc: [], 
            viruses: [
                { type: 'red', x: 80,  y: 80 },  
                { type: 'red', x: 295, y: 80 },  
                { type: 'red', x: 80,  y: 295 }, 
                { type: 'red', x: 295, y: 295 }  
            ]
        }
    },

    // 【STAGE 7】ウイルス大包囲網
    {
        title: "ステージ 07",
        description: "最終試練！急成長する4体の赤ウイルスと、その隙間に潜む4体の青ウイルスが交互に並ぶ包囲網だ。\n青ウイルスが現れた瞬間を狙い、円を連鎖させて一網打尽にしよう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999,
        maxAliveViruses: 8,
        spawnTypes: ['red', 'blue'],
        initialLayout: {
            rbc: [], 
            wbc: [], 
            viruses: [
                { type: 'red', x: 80,  y: 80 },  
                { type: 'red', x: 295, y: 80 },  
                { type: 'red', x: 80,  y: 295 }, 
                { type: 'red', x: 295, y: 295 }, 

                { type: 'blue', x: 187.5, y: 80 },  
                { type: 'blue', x: 80,    y: 187.5 }, 
                { type: 'blue', x: 295,   y: 187.5 }, 
                { type: 'blue', x: 187.5, y: 295 }  
            ]
        }
    },

    // 【STAGE 8】トリプル・スレット
    {
        title: "ステージ 08",
        description: "３種類のウイルスが勢揃いしたステージ！\n赤・青・黄のウイルスを一度に倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999,
        maxAliveViruses: 12,  
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            rbc: [], 
            wbc: [], 
            viruses: [
                { type: 'red', x: 75,  y: 75 },  
                { type: 'red', x: 300, y: 75 },  
                { type: 'red', x: 75,  y: 300 }, 
                { type: 'red', x: 300, y: 300 }, 

                { type: 'blue', x: 187.5, y: 75 },  
                { type: 'blue', x: 75,    y: 187.5 }, 
                { type: 'blue', x: 300,   y: 187.5 }, 
                { type: 'blue', x: 187.5, y: 300 }, 

                { type: 'yellow', x: 130, y: 130 }, 
                { type: 'yellow', x: 245, y: 130 }, 
                { type: 'yellow', x: 130, y: 245 }, 
                { type: 'yellow', x: 245, y: 245 }  
            ]
        }
    },

    // 【STAGE 09】ディスラプト・レイアウト
    {
        title: "ステージ 09",
        description: "赤ウイルスと黄ウイルスが上下で互い違いに配置されたステージだ！\n中央にある2つの赤血球は円の拡大を遮る障害物。赤血球を避けながら、うまく円を大きくして連鎖させよう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999,
        maxAliveViruses: 6,
        spawnTypes: ['red', 'yellow'],
        initialLayout: {
            rbc: [
                { x: 130, y: 187.5 }, 
                { x: 245, y: 187.5 }  
            ], 
            wbc: [], 
            viruses: [
                { type: 'yellow', x: 80,    y: 80 },  
                { type: 'red',    x: 187.5, y: 80 },  
                { type: 'yellow', x: 295,    y: 80 },  

                { type: 'red',    x: 80,    y: 295 }, 
                { type: 'yellow', x: 187.5, y: 295 }, 
                { type: 'red',    x: 295,    y: 295 }  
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
        spawnInterval: 99999, 
        maxAliveViruses: 12,  
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 187.5 } 
            ], 
            wbc: [], 
            viruses: [
                { type: 'red', x: 187.5, y: 80 },  
                { type: 'red', x: 135,   y: 130 }, 
                { type: 'red', x: 240,   y: 130 }, 

                { type: 'blue', x: 80,  y: 240 },  
                { type: 'blue', x: 80,  y: 295 },  
                { type: 'blue', x: 135, y: 295 },  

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
        spawnInterval: 99999, 
        maxAliveViruses: 8,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [
                { x: 270, y: 135 }, 
                { x: 105, y: 240 }  
            ], 
            wbc: [], 
            viruses: [
                { type: 'red', x: 80,  y: 80 },  
                { type: 'red', x: 135, y: 80 },  
                { type: 'red', x: 80,  y: 135 }, 
                { type: 'red', x: 135, y: 135 }, 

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
        spawnInterval: 20,    
        maxAliveViruses: 8,     
        targetKillCount: 15,    
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 135 }, 
                { x: 105,   y: 240 }, 
                { x: 270,   y: 240 }  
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
        spawnInterval: 20,      
        maxAliveViruses: 8,    
        targetKillCount: 15,   
        spawnTypes: ['blue'],  
        initialLayout: {
            rbc: [
                { x: 187.5, y: 135 }, 
                { x: 105,   y: 240 }, 
                { x: 270,   y: 240 }  
            ], 
            wbc: [], 
            viruses: [] 
        }
    },

    // 【STAGE 15】白血球防衛！黄ウイルス20体サバイバル！
    {
        title: "ステージ 15",
        description: "赤血球を避けて、画面内に次々現れる\n黄ウイルスを２０体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,      
        maxAliveViruses: 8,    
        targetKillCount: 20,   
        spawnTypes: ['yellow'],
        initialLayout: {
            rbc: [
                { x: 130, y: 130 }, 
                { x: 245, y: 245 }  
            ], 
            wbc: [
                { x: 187.5, y: 187.5 }
            ], 
            viruses: [] 
        }
    },

    // 【STAGE 16】コ字型包囲陣とトリプルバリア！
    {
        title: "ステージ 16",
        description: "赤血球を避けて、画面内に配置された\n赤ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 13,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [
                { x: 230, y: 187.5 }, 
                { x: 275, y: 187.5 }, 
                { x: 320, y: 187.5 }  
            ], 
            wbc: [], 

            viruses: [
                { type: 'red', x: 60,  y: 60 },
                { type: 'red', x: 120, y: 60 },
                { type: 'red', x: 180, y: 60 },
                { type: 'red', x: 240, y: 60 },
                { type: 'red', x: 300, y: 60 },

                { type: 'red', x: 60,  y: 125 },
                { type: 'red', x: 60,  y: 187.5 },
                { type: 'red', x: 60,  y: 250 },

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
        spawnInterval: 99999, 
        maxAliveViruses: 13,
        spawnTypes: ['blue'],
        initialLayout: {
            rbc: [
                { x: 80,  y: 187.5 }, 
                { x: 295, y: 187.5 }  
            ], 
            wbc: [], 

            viruses: [
                { type: 'blue', x: 60,  y: 60 },
                { type: 'blue', x: 120, y: 60 },
                { type: 'blue', x: 180, y: 60 },
                { type: 'blue', x: 240, y: 60 },
                { type: 'blue', x: 300, y: 60 },

                { type: 'blue', x: 240, y: 125 },
                { type: 'blue', x: 187.5, y: 187.5 },
                { type: 'blue', x: 135, y: 250 },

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
        spawnInterval: 99999, 
        maxAliveViruses: 16,  
        spawnTypes: ['yellow'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 35 },  
                { x: 187.5, y: 85 },  
                { x: 187.5, y: 290 }, 
                { x: 187.5, y: 340 }  
            ], 
            wbc: [], 

            viruses: [
                { type: 'yellow', x: 80,  y: 85 },
                { type: 'yellow', x: 295, y: 85 },

                { type: 'yellow', x: 80,    y: 187.5 },
                { type: 'yellow', x: 187.5, y: 187.5 },
                { type: 'yellow', x: 295,   y: 187.5 },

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
        spawnInterval: 99999, 
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            rbc: [
                { x: 141, y: 141 }, 
                { x: 187.5, y: 187.5 }, 
                { x: 234, y: 234 }  
            ], 
            wbc: [], 

            viruses: [
                { type: 'yellow', x: 94, y: 94 },   
                { type: 'yellow', x: 281, y: 281 }, 

                { type: 'red', x: 187.5, y: 94 }, 
                { type: 'red', x: 234, y: 94 },   
                { type: 'red', x: 281, y: 94 },   
                { type: 'red', x: 234, y: 141 },  
                { type: 'red', x: 281, y: 141 },  

                { type: 'blue', x: 94, y: 234 },  
                { type: 'blue', x: 141, y: 234 }, 
                { type: 'blue', x: 94, y: 281 },  
                { type: 'blue', x: 141, y: 281 }, 
                { type: 'blue', x: 187.5, y: 281 } 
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
        boss: {
            maxHp: 30
        },
        initialLayout: {
            rbc: [],
            wbc: [],
            viruses: []
        }
    },

    // 【STAGE 21】ムービングバリア
    {
        title: "ステージ 21",
        description: "動く赤血球が登場！\n画面内に配置された赤ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 16,
        spawnTypes: ['red'],
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'vertical', range: 40, speed: 0.02 } 
                }
            ], 
            wbc: [], 

            viruses: [
                { type: 'red', x: 105,    y: 105 },
                { type: 'red', x: 146.25, y: 105 },
                { type: 'red', x: 187.5,  y: 105 },
                { type: 'red', x: 228.75, y: 105 },
                { type: 'red', x: 270,    y: 105 },

                { type: 'red', x: 105, y: 146.25 },
                { type: 'red', x: 105, y: 187.5 },
                { type: 'red', x: 105, y: 228.75 },

                { type: 'red', x: 270, y: 146.25 },
                { type: 'red', x: 270, y: 187.5 },
                { type: 'red', x: 270, y: 228.75 },

                { type: 'red', x: 105,    y: 270 },
                { type: 'red', x: 146.25, y: 270 },
                { type: 'red', x: 187.5,  y: 270 },
                { type: 'red', x: 228.75, y: 270 },
                { type: 'red', x: 270,    y: 270 }
            ]
        }
    },

    // 【STAGE 22】クロス・ステルス
    {
        title: "ステージ 22",
        description: "動く赤血球を避けて、画面内に配置された\n青ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 12,
        spawnTypes: ['blue'],
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 50, speed: 0.025 } 
                }
            ], 
            wbc: [], 

            viruses: [
                { type: 'blue', x: 146.25, y: 63.75 },
                { type: 'blue', x: 187.5,  y: 63.75 },
                { type: 'blue', x: 228.75, y: 63.75 },
                { type: 'blue', x: 146.25, y: 105 },
                { type: 'blue', x: 187.5,  y: 105 },
                { type: 'blue', x: 228.75, y: 105 },

                { type: 'blue', x: 146.25, y: 270 },
                { type: 'blue', x: 187.5,  y: 270 },
                { type: 'blue', x: 228.75, y: 270 },
                { type: 'blue', x: 146.25, y: 311.25 },
                { type: 'blue', x: 187.5,  y: 311.25 },
                { type: 'blue', x: 228.75, y: 311.25 }
            ]
        }
    },

    // 【STAGE 23】サークル・オービット
    {
        title: "ステージ 23",
        description: "動く赤血球を避けて、画面内に配置された\n黄ウイルスをまとめて倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 16,  
        spawnTypes: ['yellow'],
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 70, speed: 0.015 } 
                }
            ], 
            wbc: [], 

            viruses: [
                { type: 'yellow', x: 187.5, y: 62.5  }, 
                { type: 'yellow', x: 275.9, y: 99.1  }, 
                { type: 'yellow', x: 312.5, y: 187.5 }, 
                { type: 'yellow', x: 275.9, y: 275.9 }, 
                { type: 'yellow', x: 187.5, y: 312.5 }, 
                { type: 'yellow', x: 99.1,  y: 275.9 }, 
                { type: 'yellow', x: 62.5,  y: 187.5 }, 
                { type: 'yellow', x: 99.1,  y: 99.1  }  
            ]
        }
    },

    // 【STAGE 24】ダブル・オービット
    {
        title: "ステージ 24",
        description: "動く赤血球を避けて、画面内に配置された\n赤・青・黄ウイルスを合計１８体倒そう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 22,  
        targetKillCount: 18,  
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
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
            wbc: [], 

            viruses: [
                { type: 'red', x: 60,  y: 60 },
                { type: 'red', x: 315, y: 60 },
                { type: 'red', x: 187.5, y: 187.5 }, 
                { type: 'red', x: 60,  y: 315 },
                { type: 'red', x: 315, y: 315 },
                { type: 'red', x: 187.5, y: 35 },

                { type: 'blue', x: 125, y: 60 },
                { type: 'blue', x: 250, y: 60 },
                { type: 'blue', x: 60,  y: 187.5 },
                { type: 'blue', x: 315, y: 187.5 },
                { type: 'blue', x: 125, y: 315 },
                { type: 'blue', x: 250, y: 315 },

                { type: 'yellow', x: 60,  y: 125 },
                { type: 'yellow', x: 315, y: 125 },
                { type: 'yellow', x: 187.5, y: 340 },
                { type: 'yellow', x: 60,  y: 250 },
                { type: 'yellow', x: 315, y: 250 },
                { type: 'yellow', x: 187.5, y: 140 }
            ]
        }
    },

    // 【STAGE 25】ダブル・プロテクト
    {
        title: "ステージ 25",
        description: "赤血球を避けて、画面内に次々現れる\n赤ウイルスを１５体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 20,     
        maxAliveViruses: 8,    
        targetKillCount: 15,   
        spawnTypes: ['red'],   
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'vertical', range: 40, speed: 0.02 } 
                }
            ], 
            wbc: [
                { x: 105, y: 187.5 }, 
                { x: 270, y: 187.5 }  
            ], 

            viruses: [] 
        }
    },

    // 【STAGE 26】バーティカル・ガード
    {
        title: "ステージ 26",
        description: "赤血球を避けて、画面内に次々現れる\n黄ウイルスを１５体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,     
        maxAliveViruses: 8,    
        targetKillCount: 15,   
        spawnTypes: ['yellow'], 
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 50, speed: 0.025 } 
                }
            ], 
            wbc: [
                { x: 187.5, y: 105 }, 
                { x: 187.5, y: 270 }  
            ], 

            viruses: [] 
        }
    },

    // 【STAGE 27】クロッシング・ガーディアン
    {
        title: "ステージ 27",
        description: "動く赤血球を避けて、画面内に次々現れる\n赤・青・黄ウイルスを１５体倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,     
        maxAliveViruses: 8,    
        targetKillCount: 15,   
        spawnTypes: ['red', 'blue', 'yellow'], 
        initialLayout: {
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
            wbc: [
                { x: 146.25, y: 187.5 }, 
                { x: 228.75, y: 187.5 }  
            ], 

            viruses: [] 
        }
    },

    // 【STAGE 28】クロス・タイムボム
    {
        title: "ステージ 28",
        description: "時間内に倒さないといけないウイルスが出現！！\nカウントダウンがゼロになる前に青・黄のウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 18,  
        spawnTypes: ['blue', 'yellow'],
        initialLayout: {
            rbc: [], 
            wbc: [], 

            viruses: [
                { type: 'blue', x: 105, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 160, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105, y: 115, isBomb: true, bombTimeSec: 9 },

                { type: 'yellow', x: 215, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270, y: 60,  isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270, y: 115, isBomb: true, bombTimeSec: 9 },

                { type: 'yellow', x: 105, y: 260, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 105, y: 315, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 160, y: 315, isBomb: true, bombTimeSec: 9 },

                { type: 'blue', x: 270, y: 260, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 215, y: 315, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 270, y: 315, isBomb: true, bombTimeSec: 9 }
            ]
        }
    },

    // 【STAGE 29】クロス・ダブルボム
    {
        title: "ステージ 29",
        description: "赤血球を避けて、時間内に倒さないといけない\n青・黄のウイルスをまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 20,  
        spawnTypes: ['blue', 'yellow'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 187.5 }
            ], 
            wbc: [], 

            viruses: [
                { type: 'blue', x: 105,    y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105,    y: 146.25, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 146.25, isBomb: true, bombTimeSec: 9 },

                { type: 'yellow', x: 228.75, y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270,    y: 105,    isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 228.75, y: 146.25, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 270,    y: 146.25, isBomb: true, bombTimeSec: 9 },

                { type: 'yellow', x: 105,    y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 146.25, y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 105,    y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'yellow', x: 146.25, y: 270,    isBomb: true, bombTimeSec: 9 },

                { type: 'blue', x: 228.75, y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 270,    y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 228.75, y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 270,    y: 270,    isBomb: true, bombTimeSec: 9 }
            ]
        }
    },

    // 【STAGE 30】紫ボスの逆襲
    {
        title: "ステージ 30",
        description: "ボスの逆襲！中央の巨大ボスは直接攻撃が効かないぞ！\n白血球を守りつつ、次々と現れる赤・青・黄のウイルスを合計40体倒してボスを撃破せよ！",
        mapImage: 'images/map01.png',
        spawnInterval: 12,    
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'], 
        boss: {
            maxHp: 40
        },
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 60, speed: 0.015 } 
                }
            ], 
            wbc: [
                { x: 187.5, y: 295 }
            ], 

            viruses: [] 
        }
    },

    // 【STAGE 31】タイムリミット・ディファレンス
    {
        title: "ステージ 31",
        description: "赤血球を避けて、赤ウイルスと時間内に倒さないと\nいけない青・黄のウイルスをまとめて倒そう！\n黄ウイルスの方が早く爆発するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 22,  
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            rbc: [
                { x: 187.5, y: 187.5 }
            ], 
            wbc: [], 

            viruses: [
                { type: 'red', x: 146.25, y: 105 },
                { type: 'red', x: 187.5,  y: 105 },
                { type: 'red', x: 228.75, y: 105 },
                { type: 'red', x: 146.25, y: 146.25 },
                { type: 'red', x: 187.5,  y: 146.25 },
                { type: 'red', x: 228.75, y: 146.25 },

                { type: 'blue', x: 63.75,  y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105,    y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 228.75, isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 63.75,  y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 105,    y: 270,    isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 146.25, y: 270,    isBomb: true, bombTimeSec: 9 },

                { type: 'yellow', x: 228.75, y: 228.75, isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 270,    y: 228.75, isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 311.25, y: 228.75, isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 228.75, y: 270,    isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 270,    y: 270,    isBomb: true, bombTimeSec: 6 },
                { type: 'yellow', x: 311.25, y: 270,    isBomb: true, bombTimeSec: 6 }
            ]
        }
    },

    // 【STAGE 32】クロス・モーション・サバイバル
    {
        title: "ステージ 32",
        description: "赤血球を避けて、時間内に倒さないといけない\n青・黄のウイルスを早く倒そう！\n場所も時間もランダムなので注意しよう！",
        mapImage: 'images/map01.png',
        spawnInterval: 25,     
        maxAliveViruses: 8,    
        targetKillCount: 12,   
        bombRate: 1.0,         
        bombTimeSec: 8,        
        spawnTypes: ['blue', 'yellow'],
        initialLayout: {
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
            wbc: [], 
            viruses: [] 
        }
    },

    // 【STAGE 33】時計回りのサークル時限包囲陣！
    {
        title: "ステージ 33",
        description: "赤血球を避けて、時間内に倒さないといけない\n青ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 12,
        targetKillCount: 12,  
        spawnTypes: ['blue'],
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'cw', range: 105, speed: 0.02 } 
                }
            ], 
            wbc: [], 

            viruses: [
                { type: 'blue', x: 187.5, y: 82.5,   isBomb: true, bombTimeSec: 5 },
                { type: 'blue', x: 240.0, y: 96.6,   isBomb: true, bombTimeSec: 6 },
                { type: 'blue', x: 278.4, y: 135.0,  isBomb: true, bombTimeSec: 7 },
                { type: 'blue', x: 292.5, y: 187.5,  isBomb: true, bombTimeSec: 8 },
                { type: 'blue', x: 278.4, y: 240.0,  isBomb: true, bombTimeSec: 9 },
                { type: 'blue', x: 240.0, y: 278.4,  isBomb: true, bombTimeSec: 10 },
                { type: 'blue', x: 187.5, y: 292.5,  isBomb: true, bombTimeSec: 11 },
                { type: 'blue', x: 135.0, y: 278.4,  isBomb: true, bombTimeSec: 12 },
                { type: 'blue', x: 96.6,  y: 240.0,  isBomb: true, bombTimeSec: 13 },
                { type: 'blue', x: 82.5,  y: 187.5,  isBomb: true, bombTimeSec: 14 },
                { type: 'blue', x: 96.6,  y: 135.0,  isBomb: true, bombTimeSec: 15 },
                { type: 'blue', x: 135.0, y: 96.6,   isBomb: true, bombTimeSec: 16 }
            ]
        }
    },

    // 【STAGE 34】Xラインの交互バリアと黄ボムの時限包囲陣！
    {
        title: "ステージ 34",
        description: "赤血球を避けて、時間内に倒さないといけない\n黄ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 12,  
        targetKillCount: 9,   
        spawnTypes: ['yellow'],
        initialLayout: {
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
            wbc: [], 

            viruses: [
                { type: 'yellow', x: 105, y: 105, isBomb: true, bombTimeSec: 8 }, 
                { type: 'yellow', x: 270, y: 105, isBomb: true, bombTimeSec: 8 }, 
                { type: 'yellow', x: 105, y: 270, isBomb: true, bombTimeSec: 8 }, 
                { type: 'yellow', x: 270, y: 270, isBomb: true, bombTimeSec: 8 }, 

                { type: 'yellow', x: 146.25, y: 146.25, isBomb: true, bombTimeSec: 8 }, 
                { type: 'yellow', x: 228.75, y: 146.25, isBomb: true, bombTimeSec: 8 }, 
                { type: 'yellow', x: 146.25, y: 228.75, isBomb: true, bombTimeSec: 8 }, 
                { type: 'yellow', x: 228.75, y: 228.75, isBomb: true, bombTimeSec: 8 }, 

                { type: 'yellow', x: 187.5, y: 187.5, isBomb: true, bombTimeSec: 8 }  
            ]
        }
    },

    // 【STAGE 35】高速巨大化！
    {
        title: "ステージ 35",
        description: "白血球に到達する前に、赤ウイルスを倒そう！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 12,
        spawnTypes: ['red'],
        redGrowSpeed: 0.02,   
        initialLayout: {
            rbc: [], 
            wbc: [
                { x: 187.5, y: 187.5 }
            ],

            viruses: [
                { type: 'red', x: 187.5, y: 107.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 227.5, y: 118.2,  growSpeed: 0.02 }, 
                { type: 'red', x: 256.8, y: 147.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 267.5, y: 187.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 256.8, y: 227.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 227.5, y: 256.8,  growSpeed: 0.02 }, 
                { type: 'red', x: 187.5, y: 267.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 147.5, y: 256.8,  growSpeed: 0.02 }, 
                { type: 'red', x: 118.2, y: 227.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 107.5, y: 187.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 118.2, y: 147.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 147.5, y: 118.2,  growSpeed: 0.02 }  
            ]
        }
    },

    // 【STAGE 36】高速増殖＆連続リスポーン！
    {
        title: "ステージ 36",
        description: "白血球に到達する前に、黄ウイルスを倒そう！\n黄ウイルスは通常より早く増殖し、さらに倒した後からも発生するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 40,       
        maxAliveViruses: 24,     
        targetKillCount: 24,     
        spawnTypes: ['yellow'],
        yellowSplitInterval: 90, 
        initialLayout: {
            rbc: [],
            wbc: [
                { x: 187.5, y: 187.5 }
            ],

            viruses: [
                { type: 'yellow', x: 105,    y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 105,    y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 105,    splitInterval: 90 },
                { type: 'yellow', x: 105,    y: 146.25, splitInterval: 90 },
                { type: 'yellow', x: 105,    y: 146.25, splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 146.25, splitInterval: 90 },
                { type: 'yellow', x: 146.25, y: 146.25, splitInterval: 90 },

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

    // 【STAGE 37】ツイン・サークル・プロテクト
    {
        title: "ステージ 37",
        description: "２つの白血球を赤ウイルスから守れ！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 16,
        spawnTypes: ['red'],
        redGrowSpeed: 0.02,   
        initialLayout: {
            rbc: [], 
            wbc: [
                { x: 105, y: 105 }, 
                { x: 270, y: 270 }  
            ],

            viruses: [
                { type: 'red', x: 105,   y: 25,    growSpeed: 0.02 }, 
                { type: 'red', x: 161.5, y: 48.5,  growSpeed: 0.02 }, 
                { type: 'red', x: 185,   y: 105,   growSpeed: 0.02 }, 
                { type: 'red', x: 161.5, y: 161.5, growSpeed: 0.02 }, 
                { type: 'red', x: 105,   y: 185,   growSpeed: 0.02 }, 
                { type: 'red', x: 48.5,  y: 161.5, growSpeed: 0.02 }, 
                { type: 'red', x: 25,    y: 105,   growSpeed: 0.02 }, 
                { type: 'red', x: 48.5,  y: 48.5,  growSpeed: 0.02 }, 

                { type: 'red', x: 270,   y: 190,   growSpeed: 0.02 }, 
                { type: 'red', x: 326.5, y: 213.5, growSpeed: 0.02 }, 
                { type: 'red', x: 350,   y: 270,   growSpeed: 0.02 }, 
                { type: 'red', x: 326.5, y: 326.5, growSpeed: 0.02 }, 
                { type: 'red', x: 270,   y: 350,   growSpeed: 0.02 }, 
                { type: 'red', x: 213.5, y: 326.5, growSpeed: 0.02 }, 
                { type: 'red', x: 190,   y: 270,   growSpeed: 0.02 }, 
                { type: 'red', x: 213.5, y: 213.5, growSpeed: 0.02 }  
            ]
        }
    },

    // 【STAGE 38】トリプル・バリア＆ダブル・ガード
    {
        title: "ステージ 38",
        description: "白血球に到達する前に、赤ウイルスを倒そう！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,      
        maxAliveViruses: 15,
        targetKillCount: 15,   
        spawnTypes: ['red'],
        redGrowSpeed: 0.02,   
        initialLayout: {
            rbc: [
                { x: 105,   y: 105 },  
                { x: 187.5, y: 187.5 },
                { x: 270,   y: 270 }   
            ],

            wbc: [
                { x: 270, y: 105 }, 
                { x: 105, y: 270 }  
            ],

            viruses: []
        }
    },

    // 【STAGE 39】トリプル・バリア＆ダブル・ガード Ⅱ
    {
        title: "ステージ 39",
        description: "白血球に到達する前に、黄ウイルスを倒そう！\n黄ウイルスは通常より早く増殖し、さらに倒した後からも発生するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        
        maxAliveViruses: 16,     
        targetKillCount: 16,     
        spawnTypes: ['yellow'],
        yellowSplitInterval: 90, 
        initialLayout: {
            rbc: [
                { x: 270,   y: 105 },  
                { x: 187.5, y: 187.5 },
                { x: 105,   y: 270 }   
            ],

            wbc: [
                { x: 105, y: 105 }, 
                { x: 270, y: 270 }  
            ],

            viruses: []
        }
    },

    // 【STAGE 40】四重奏の支配者
    {
        title: "ステージ 40",
        description: "動く赤血球を避けて、画面内に配置された\n赤・青・黄ウイルスを倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 12,    
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'], 
        redGrowSpeed: 0.02,   
        yellowSplitInterval: 90, 
        
        boss: {
            maxHp: 40
        },

        initialLayout: {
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

            wbc: [
                { x: 187.5, y: 270 }
            ], 

            viruses: [] 
        }
    },

    // 【STAGE 41】トリプル・カラー・ライン＆ダブル・バーティカルバリア
    {
        title: "ステージ 41",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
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

            wbc: [], 

            viruses: [
                { type: 'blue', x: 105, y: 105 },
                { type: 'blue', x: 105, y: 146.25 },
                { type: 'blue', x: 105, y: 187.5 },
                { type: 'blue', x: 105, y: 228.75 },
                { type: 'blue', x: 105, y: 270 },

                { type: 'yellow', x: 146.25, y: 187.5 },
                { type: 'yellow', x: 187.5,  y: 187.5 },
                { type: 'yellow', x: 228.75, y: 187.5 },

                { type: 'red', x: 270, y: 105 },
                { type: 'red', x: 270, y: 146.25 },
                { type: 'red', x: 270, y: 187.5 },
                { type: 'red', x: 270, y: 228.75 },
                { type: 'red', x: 270, y: 270 }
            ]
        }
    },

    // 【STAGE 42】ビッグ・オービット＆トライアングル・コンボ
    {
        title: "ステージ 42",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'],
        initialLayout: {
            rbc: [
                { 
                    x: 187.5, 
                    y: 187.5, 
                    move: { type: 'ccw', range: 105, speed: 0.02 } 
                }
            ], 

            wbc: [], 

            viruses: [
                { type: 'red', x: 187.5,  y: 105 },    
                { type: 'red', x: 146.25, y: 146.25 }, 
                { type: 'red', x: 105,    y: 187.5 },  
                { type: 'red', x: 105,    y: 228.75 }, 
                { type: 'red', x: 105,    y: 270 },    

                { type: 'yellow', x: 146.25, y: 228.75 }, 
                { type: 'yellow', x: 187.5,  y: 228.75 }, 
                { type: 'yellow', x: 228.75, y: 228.75 }, 

                { type: 'blue', x: 228.75, y: 146.25 }, 
                { type: 'blue', x: 270,    y: 187.5 },  
                { type: 'blue', x: 270,    y: 228.75 }, 
                { type: 'blue', x: 270,    y: 270 }      
            ]
        }
    },

    // 【STAGE 43】ホリゾンタル・バリア＆トリプル・ミックス
    {
        title: "ステージ 43",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      
        yellowSplitInterval: 90, 
        initialLayout: {
            rbc: [
                { 
                    x: 270, 
                    y: 187.5, 
                    move: { type: 'horizontal', range: 45, speed: 0.025 } 
                }
            ], 

            wbc: [], 

            viruses: [
                { type: 'red', x: 105, y: 105,    growSpeed: 0.02 },
                { type: 'red', x: 105, y: 146.25, growSpeed: 0.02 },
                { type: 'red', x: 105, y: 187.5,  growSpeed: 0.02 },
                { type: 'red', x: 105, y: 228.75, growSpeed: 0.02 },
                { type: 'red', x: 105, y: 270,    growSpeed: 0.02 },

                { type: 'blue', x: 270,    y: 105 },    
                { type: 'blue', x: 228.75, y: 146.25 }, 
                { type: 'blue', x: 146.25, y: 187.5 },  
                { type: 'blue', x: 187.5,  y: 187.5 },  

                { type: 'yellow', x: 228.75, y: 228.75, splitInterval: 90 }, 
                { type: 'yellow', x: 270,    y: 270,    splitInterval: 90 }  
            ]
        }
    },

    // 【STAGE 44】デュアル・オービット＆トリプル・フォーメーション
    {
        title: "ステージ 44",
        description: "動く赤血球を避けて、赤・青・黄ウイルスを\nまとめて倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      
        yellowSplitInterval: 90, 
        initialLayout: {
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

            wbc: [], 

            viruses: [
                { type: 'blue', x: 105, y: 105 },
                { type: 'blue', x: 105, y: 146.25 },
                { type: 'blue', x: 105, y: 187.5 },
                { type: 'blue', x: 105, y: 228.75 },
                { type: 'blue', x: 105, y: 270 },

                { type: 'yellow', x: 146.25, y: 146.25, splitInterval: 90 }, 
                { type: 'yellow', x: 187.5,  y: 187.5,  splitInterval: 90 }, 
                { type: 'yellow', x: 228.75, y: 146.25, splitInterval: 90 }, 

                { type: 'red', x: 270, y: 105,    growSpeed: 0.02 },
                { type: 'red', x: 270, y: 146.25, growSpeed: 0.02 },
                { type: 'red', x: 270, y: 187.5,  growSpeed: 0.02 },
                { type: 'red', x: 270, y: 228.75, growSpeed: 0.02 },
                { type: 'red', x: 270, y: 270,    growSpeed: 0.02 }
            ]
        }
    },

    // 【STAGE 45】クアッド・サークル・プロテクト
    {
        title: "ステージ 45",
        description: "４つの白血球を赤ウイルスから守れ！\n赤ウイルスは通常より早く拡大するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 99999, 
        maxAliveViruses: 24,  
        spawnTypes: ['red'],
        redGrowSpeed: 0.013,  
        initialLayout: {
            rbc: [
                { x: 187.5, y: 187.5 }
            ],

            wbc: [
                { x: 105, y: 105 }, 
                { x: 270, y: 105 }, 
                { x: 105, y: 270 }, 
                { x: 270, y: 270 }  
            ],

            viruses: [
                { type: 'red', x: 105,   y: 45,     growSpeed: 0.013 }, 
                { type: 'red', x: 146.25,y: 45,     growSpeed: 0.013 }, 
                { type: 'red', x: 187.5, y: 105,    growSpeed: 0.013 }, 
                { type: 'red', x: 146.25,y: 146.25, growSpeed: 0.013 }, 
                { type: 'red', x: 105,   y: 187.5,  growSpeed: 0.013 }, 
                { type: 'red', x: 45,    y: 146.25, growSpeed: 0.013 }, 
                { type: 'red', x: 45,    y: 105,    growSpeed: 0.013 }, 
                { type: 'red', x: 45,    y: 45,     growSpeed: 0.013 }, 

                { type: 'red', x: 270,   y: 45,     growSpeed: 0.013 }, 
                { type: 'red', x: 330,   y: 45,     growSpeed: 0.013 }, 
                { type: 'red', x: 330,   y: 105,    growSpeed: 0.013 }, 
                { type: 'red', x: 330,   y: 146.25, growSpeed: 0.013 }, 
                { type: 'red', x: 270,   y: 187.5,  growSpeed: 0.013 }, 
                { type: 'red', x: 228.75,y: 146.25, growSpeed: 0.013 }, 

                { type: 'red', x: 45,    y: 270,    growSpeed: 0.013 }, 
                { type: 'red', x: 45,    y: 330,    growSpeed: 0.013 }, 
                { type: 'red', x: 105,   y: 330,    growSpeed: 0.013 }, 
                { type: 'red', x: 146.25,y: 330,    growSpeed: 0.013 }, 
                { type: 'red', x: 187.5, y: 270,    growSpeed: 0.013 }, 
                { type: 'red', x: 146.25,y: 228.75, growSpeed: 0.013 }, 

                { type: 'red', x: 330,   y: 270,    growSpeed: 0.013 }, 
                { type: 'red', x: 330,   y: 330,    growSpeed: 0.013 }, 
                { type: 'red', x: 270,   y: 330,    growSpeed: 0.013 }, 
                { type: 'red', x: 228.75,y: 228.75, growSpeed: 0.013 }  
            ]
        }
    },

    // 【STAGE 46】クロス・トリプル・サバイバル
    {
        title: "ステージ 46",
        description: "赤血球を避けて、赤ウイルスと時間内に倒さないと\nいけない、青・黄ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        
        maxAliveViruses: 24,     
        targetKillCount: 24,     
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      
        bombRate: 1.0,           
        bombTimeSec: 8,          
        initialLayout: {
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

            wbc: [], 

            viruses: []
        }
    },

    // 【STAGE 47】クロス・モーション・サバイバル Ⅱ
    {
        title: "ステージ 47",
        description: "赤血球を避けて、赤ウイルスと時間内に倒さないと\nいけない、青・黄ウイルスを早く倒そう！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        
        maxAliveViruses: 24,     
        targetKillCount: 24,     
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      
        bombRate: 1.0,           
        bombTimeSec: 10,         
        initialLayout: {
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

            wbc: [], 

            viruses: []
        }
    },

    // 【STAGE 48】クロス・ガーディアン＆トリプル・プロテクト
    {
        title: "ステージ 48",
        description: "動く赤血球を避けて、白血球を守ろう！\n赤・黄ウイルスは通常より早く拡大・増殖するぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        
        maxAliveViruses: 16,     
        targetKillCount: 16,     
        spawnTypes: ['red', 'yellow'],
        redGrowSpeed: 0.02,      
        yellowSplitInterval: 90, 
        initialLayout: {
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

            wbc: [
                { x: 187.5, y: 105 }, 
                { x: 105,   y: 270 }, 
                { x: 270,   y: 270 }  
            ], 

            viruses: []
        }
    },

    // 【STAGE 49】トリプル・オービット＆センタラー・プロテクト
    {
        title: "ステージ 49",
        description: "動く赤血球を避けて、白血球を守ろう！\n赤・黄ウイルスは通常より早く拡大・増殖する上に、\n時間制限もあるぞ！",
        mapImage: 'images/map01.png',
        spawnInterval: 1,        
        maxAliveViruses: 24,     
        targetKillCount: 24,     
        spawnTypes: ['red', 'blue', 'yellow'],
        redGrowSpeed: 0.02,      
        bombRate: 1.0,           
        bombTimeSec: 12,         
        initialLayout: {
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

            wbc: [
                { x: 187.5, y: 187.5 }
            ], 

            viruses: []
        }
    },

    // 【STAGE 50】FINAL BOSS：絶望のウイルス・ロード！
    {
        title: "ステージ 50 - FINAL",
        description: "動く赤血球を避けて、画面内に配置された\n赤・青・黄ウイルスを倒し、白血球を守ろう！！",
        mapImage: 'images/map01.png',
        spawnInterval: 12,    
        maxAliveViruses: 16,  
        spawnTypes: ['red', 'blue', 'yellow'], 
        redGrowSpeed: 0.02,   
        yellowSplitInterval: 90, 
        
        boss: {
            maxHp: 42
        },

        initialLayout: {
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

            wbc: [
                { x: 187.5, y: 270 }
            ], 

            viruses: [] 
        }
    }

]; // 配列の閉じカッコ

const MAX_STAGES = STAGE_DATA.length - 1;
