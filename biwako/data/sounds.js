// 每個季節、時段有哪些聲音：[叫聲, 最短隔幾秒, 最長隔幾秒, 大小, 一開始最快幾秒後]。叫聲的做法在 src/wild.js
// 水拍棧道和風一直都有，這裡只放蟲、鳥、蛙和晚鐘；寧可少，留白才悠閒
const bell = ['bell', 55, 95, 1, 9], grebe = ['grebe', 38, 80, 0.7, 12];
export const SOUNDS = {
  spring: {
    dawn: [['warbler', 7, 14, 1, 2], ['warbler', 13, 26, 0.45, 6], ['chirp', 9, 20, 0.8, 4], grebe],
    day: [['warbler', 16, 34, 0.9, 4], ['chirp', 9, 22, 1, 2]],
    dusk: [['chirp', 20, 42, 0.6, 5], ['warbler', 45, 90, 0.45, 20], bell],
    night: [['frog', 5, 13, 0.6, 2], ['frog', 11, 26, 0.3, 6]],
  },
  summer: {
    dawn: [['higurashi', 8, 17, 0.9, 2], ['higurashi', 12, 26, 0.45, 6], grebe],
    day: [['abura', 14, 21, 0.75, 1], ['minmin', 13, 30, 0.85, 5], ['minmin', 26, 50, 0.4, 14]],
    dusk: [['higurashi', 7, 15, 1, 2], ['higurashi', 10, 21, 0.5, 5], bell],
    night: [['frog', 2.5, 6, 0.75, 1], ['frog', 2.5, 7, 0.5, 2], ['frog', 4, 10, 0.3, 3]],
  },
  autumn: {
    dawn: [['shrike', 20, 42, 0.7, 5], ['cricket', 5, 13, 0.4, 2], grebe],
    day: [['shrike', 22, 48, 0.9, 4], ['chirp', 13, 30, 0.8, 9]],
    dusk: [['cricket', 3.5, 9, 0.65, 1], ['bellcricket', 12, 26, 0.5, 8], bell],
    night: [['bellcricket', 4.5, 10, 0.9, 1], ['cricket', 3.5, 9, 0.6, 3], ['bellcricket', 8, 18, 0.4, 6]],
  },
  winter: {
    dawn: [['swan', 14, 32, 0.8, 4], ['gust', 12, 26, 0.7, 2], grebe],
    day: [['duck', 20, 44, 0.7, 5], ['swan', 28, 60, 0.7, 12], ['gust', 16, 34, 0.6, 3]],
    dusk: [['gust', 9, 20, 1, 2], ['swan', 45, 90, 0.45, 22], bell],
    night: [['gust', 11, 26, 0.8, 3], ['owl', 30, 65, 0.9, 12]],
  },
};
