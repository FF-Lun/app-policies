// 魚種資料。cm 是體長範圍；y 是出沒的水面範圍（數字小＝離岸遠；5 公尺是 200、10 公尺 176、15 公尺 160）；
// mouth 是嘴巴在圖上的位置（0～1，魚頭朝右）；
// poses 是其他姿勢（沒有就只用側面）：mouth 同上，hang 是嘴巴掛在線上時要轉幾弧度，魚身才會垂下來；
// power 是衝刺力道、stamina 是體力、run／rest 是每次衝刺與喘息的秒數範圍、bites 是咬鉤前最多試探幾次
const BASS = {
      leap: { img: 'assets/fish/f06_bass_leap.png', mouth: [0.93, 0.17], hang: -0.85 },
      front: { img: 'assets/fish/f06_bass_front.png', mouth: [0.25, 0.63], hang: 1.9 },
      twist: { img: 'assets/fish/f06_bass_twist.png', mouth: [0.95, 0.12], hang: -0.85 } };
const GILL = {
      leap: { img: 'assets/fish/f01_bluegill_leap.png', mouth: [0.96, 0.15], hang: -0.85 },
      front: { img: 'assets/fish/f01_bluegill_front.png', mouth: [0.2, 0.76], hang: 1.9 },
      twist: { img: 'assets/fish/f01_bluegill_twist.png', mouth: [0.96, 0.13], hang: -0.85 } };
const CARP = {
      leap: { img: 'assets/fish/f03_nigorobuna_leap.png', mouth: [0.95, 0.16], hang: -0.85 },
      front: { img: 'assets/fish/f03_nigorobuna_front.png', mouth: [0.2, 0.82], hang: 1.9 },
      twist: { img: 'assets/fish/f03_nigorobuna_twist.png', mouth: [0.95, 0.12], hang: -0.85 } };
export const FISHES = [
  { id: 'F-01', name: '藍鰓太陽魚', img: 'assets/fish/f01_bluegill_side.png', cm: [10, 24], y: [182, 212],
    mouth: [0.985, 0.55], poses: GILL, power: 0.75, stamina: 0.8, run: [1.4, 2.2], rest: [3.0, 4.4], bites: 1, note: '小小一尾，拉起來倒很有精神。' },
  { id: 'F-03', name: '似五郎鯽', img: 'assets/fish/f03_nigorobuna_side.png', cm: [20, 38], y: [166, 202],
    mouth: [0.985, 0.56], poses: CARP, power: 0.95, stamina: 1.2, run: [1.8, 2.8], rest: [2.8, 4.2], bites: 2, note: '琵琶湖特有的鯽魚，當地拿來做鮒壽司。' },
  { id: 'F-06', name: '青年大口黑鱸', img: 'assets/fish/f06_bass_side.png', cm: [18, 32], y: [157, 188],
    mouth: [0.985, 0.57], poses: BASS,
    power: 1.2, stamina: 1.4, run: [2.0, 3.2], rest: [2.4, 3.6], bites: 0, note: '咬得乾脆，衝得也兇。' },
  // 大魚：先和青年黑鱸共用姿勢圖；rare 是補進魚群時被選中的機率
  { id: 'F-09', name: '大口黑鱸', img: 'assets/fish/f06_bass_side.png', cm: [42, 58], y: [158, 186], rare: 0.15,
    mouth: [0.985, 0.57], poses: BASS, power: 1.3, stamina: 2.1, run: [2.2, 3.4], rest: [2.6, 3.8], bites: 0, note: '沉得像鉤到湖底。' },
];
