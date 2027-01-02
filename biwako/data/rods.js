// 三把釣竿（距離是 Allen 2027-01-02 給的）。遊戲規則和畫面都從這裡讀
// reach 拋投最近、最遠幾公尺；room 上鉤的魚最遠能衝到幾公尺；water 哪一段水深處有魚
// swing、flyTime 最近、最遠各要幾秒；gear 齒輪比（遠的竿子特意調大，收線才不會太久）；haul 拉魚時收線的快慢；shape 竿子的長度、彎曲位置（soft 越大越集中在竿尾）、粗細；paint 竿身、亮面、外框、竿尖
// turns 平常每秒轉幾圈（沒有捲線器的竹竿是帶線的快慢）；nodes 竹節的位置；ring 導環在竿身下側 -1、上側 1、沒有 0
// hold 手的圖，座標是 1024 見方的圖上像素：top 竿身從哪裡接出去，rise 手離畫面底部多高。reel 捲線器：hub 搖把的軸心、arm 搖把多長、flat 從側面看過去壓多扁、tilt 往哪邊斜、line 線從哪裡出來
// 收線的手分兩張圖，size 是圖的大小：hand 手（pinch 握丸接桿子的位置、wrist 手腕），fore 前臂（arm 圖上的方向、len 手腕到手肘多長）；rotor 紡車式捲線器的線架：搖把一圈它繞線杯 ratio 圈，線從滾輪出來（hub 線杯軸心、r 離軸心多遠、up 多高、deep 前後差多少），有它就不用 line；elbow 手肘在軸心的哪裡，從 Gemini 每一格的前臂反推，拿竿不動時的位置就固定在畫面上
// bait 掛什麼餌：img 圖、w 在 5 公尺處的寬度、eye 綁線的位置；glow 晚上會發光；float 是浮標下面掛餌，沒有就是餌自己浮在水面
export const RODS = [
  { id: 'start', name: '竹竿', reach: [5, 15], room: 20, swing: [0.2, 0.38], flyTime: [0.6, 1.25], gear: 2, turns: 1.6, haul: 1,
    shape: { len: 3.6, soft: 1.5, butt: 0.023, tip: 0.0024 }, paint: ['#a67c3b', '#d4ad63', '#3b2712', '#d8d2b8'], nodes: [0.05, 0.16, 0.28, 0.41, 0.54, 0.67, 0.79, 0.9], ring: 0,
    hold: { img: 'hand_bamboo', top: [480, 352], rise: 47 }, bait: { img: 'bait_worm', w: 7, eye: [0.8, 0.02], float: true } },
  { id: 'lure', name: '路亞竿', reach: [15, 40], room: 50, water: [12, 42], swing: [0.28, 0.42], flyTime: [1.15, 1.8], gear: 8, turns: 1.1, haul: 0.9,
    shape: { len: 2.4, soft: 2.0, butt: 0.02, tip: 0.0024 }, paint: ['#2c4f3d', '#5c8a6c', '#13211d', '#f3ecd0'], ring: -1,
    hold: { img: 'hand_spin', top: [392, 210], rise: 69 }, reel: { img: 'crank_arm', hub: [360, 808], arm: 184, flat: 0.64, tilt: 0.1, rotor: { img: 'reel_rotor', spool: 'reel_spool', cells: 24, size: 200, at: [50, 225], ratio: 3, hub: [336, 690], r: 122, up: 118, deep: 36.6 }, size: 0.386, elbow: [-295, 245],
      hand: { img: 'reel_spin_hand', pinch: [189, 33], wrist: [41.5, 152] }, fore: { img: 'reel_spin_arm', wrist: [360.5, 29], arm: 1.032, len: 195 } }, bait: { img: 'bait_topwater', w: 17, eye: [0.02, 0.3] } },
  { id: 'surf', name: '遠投竿', reach: [40, 75], room: 90, water: [34, 80], swing: [0.36, 0.52], flyTime: [1.7, 2.4], gear: 12.4, turns: 1.1, haul: 0.75,
    shape: { len: 3, soft: 1.5, butt: 0.022, tip: 0.0026 }, paint: ['#252a30', '#6b7580', '#0c0f12', '#f97316'], ring: 1,
    hold: { img: 'hand_drum', top: [392, 210], rise: 27 }, reel: { img: 'crank_arm_silver', hub: [450, 270], arm: 164, flat: 0.64, tilt: 0.22, line: [580, 190], size: 0.313, elbow: [-290, 450],
      hand: { img: 'reel_drum_hand', pinch: [200, 30], wrist: [55, 246.5] }, fore: { img: 'reel_drum_arm', wrist: [250, 27.5], arm: 1.245, len: 256 } }, bait: { img: 'bait_glow', w: 12, eye: [0.9, 0.05], float: true, glow: true } },
];
