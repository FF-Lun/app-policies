// 魚種資料。cm 是體長範圍；y 是出沒的水面範圍（數字小＝離岸遠）；
// power 是衝刺力道、stamina 是體力、run／rest 是每次衝刺與喘息的秒數範圍、bites 是咬鉤前最多試探幾次
export const FISHES = [
  { id: 'F-01', name: '藍鰓太陽魚', img: 'assets/fish/f01_bluegill.png', cm: [10, 24], y: [165, 212],
    power: 0.75, stamina: 0.8, run: [0.6, 1.0], rest: [1.4, 2.2], bites: 1, note: '小小一尾，拉起來倒很有精神。' },
  { id: 'F-03', name: '似五郎鯽', img: 'assets/fish/f03_nigorobuna.png', cm: [20, 38], y: [135, 190],
    power: 0.95, stamina: 1.3, run: [0.9, 1.5], rest: [1.2, 2.0], bites: 2, note: '琵琶湖特有的鯽魚，當地拿來做鮒壽司。' },
  { id: 'F-06', name: '青年大口黑鱸', img: 'assets/fish/f06_bass_young.png', cm: [18, 32], y: [108, 165],
    power: 1.25, stamina: 1.5, run: [1.0, 1.9], rest: [0.9, 1.6], bites: 0, note: '咬得乾脆，衝得也兇。' },
];
