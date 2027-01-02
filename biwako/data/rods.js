// 三把釣竿（距離是 Allen 2027-01-02 給的）。遊戲規則和畫面都從這裡讀
// reach 拋投最近、最遠幾公尺；room 上鉤的魚最遠能衝到幾公尺；water 哪一段水深處有魚
// swing、flyTime 最近、最遠各要幾秒；gear 齒輪比（遠的竿子特意調大，收線才不會太久）；haul 拉魚時收線的快慢；shape 竿子的長度、彎曲位置（soft 越大越集中在竿尾）、粗細；paint 竿身、亮面、外框、竿尖
export const RODS = [
  { id: 'start', name: '入門竿', reach: [5, 15], room: 20, swing: [0.2, 0.38], flyTime: [0.6, 1.25], gear: 2, haul: 1,
    shape: { len: 2.4, soft: 2.0, butt: 0.02, tip: 0.0024 }, paint: ['#2c4f3d', '#5c8a6c', '#13211d', '#d8d2b8'] },
  { id: 'lure', name: '路亞竿', reach: [15, 40], room: 50, water: [12, 42], swing: [0.28, 0.42], flyTime: [1.15, 1.8], gear: 5.5, haul: 0.9,
    shape: { len: 2.4, soft: 2.5, butt: 0.018, tip: 0.0022 }, paint: ['#26476b', '#6f9cc4', '#101c2b', '#f0e6c8'] },
  { id: 'surf', name: '遠投竿', reach: [40, 75], room: 90, water: [34, 80], swing: [0.36, 0.52], flyTime: [1.7, 2.4], gear: 8.5, haul: 0.75,
    shape: { len: 2.8, soft: 1.7, butt: 0.025, tip: 0.0034 }, paint: ['#6e2b26', '#c07a62', '#26100e', '#f2d27a'] },
];
