# LAKE-SP-NEAR：春天湖景加長版（低頭看腳邊水面用）

用途：魚拉近時鏡頭往下看，露出棧道前面的清澈淺水。棧道是另一張圖，會由遊戲疊上去，所以這張圖裡完全不能有棧道。

附圖底稿：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/lake-near-template.png （1920×1536）。粉紅色是要補畫的地方，其他地方照原樣保留。

![底稿](lake-near-template.png)

## 尺寸

| 項目 | 規格 |
|---|---|
| 比例 | 5:4 直接滿版，不留白邊、不加框 |
| 輸出大小 | 1920×1536（遊戲原生 480×384，放大 4 倍，一個像素格是 4×4） |
| 地平線 | 離頂端 330 px（21.5%），位置不能動 |
| 保留範圍 | 頂端到 1080 px 的天空、山、櫻花、鳥居、湖面，照底稿不改構圖、不改顏色 |
| 新畫範圍 | 1080 px 到底部 1536 px，加上底稿裡棧道和木樁留下的粉紅色空缺 |

## 新畫範圍要有什麼

1. 從上到下是同一片湖往自己腳邊延伸：上緣接原本的藍綠色和褐綠色淺水，越往下越清澈，看得到湖底。
2. 湖底是細沙、圓鵝卵石和一點水草。石頭越往下越大：1080 px 附近約 12～40 px 寬，最底部約 25～75 px 寬。
3. 水面有少量細長的橫向波紋和淡淡的光紋，方向和上面的湖面一致。
4. 中間不要有特別搶眼的大石頭，因為魚會在中間掙扎。大一點的石頭放左右兩側。
5. 整體中間偏暗、對比低，深色的魚影和白色釣線放上去都要看得清楚。

## 不能有

- 棧道、木板、木樁，以及它們的影子或倒影（棧道會移動，影子由遊戲畫）
- 魚、人、手、釣竿、船、文字、浮水印、邊框
- 看得出來的接縫、色塊分界或重複拼貼的花紋
- 黃昏色調或強烈陰影。光線是中性的白天

## 給 Gemini 的提示詞（連同底稿圖一起用）

```
Edit the attached 1920x1536 pixel-art image. Fill in only the solid magenta areas. Keep everything that is not magenta exactly as it is: same sky, mountains, cherry trees, torii gate, lake, colors, composition, and the same horizon line (330 px from the top).

The magenta area is the shallow water right at the viewer's feet, seen when a first-person angler at Lake Biwa looks down. Continue the same lake downward with no visible seam: the blue-green and olive shallows gradually become clearer toward the bottom, until the lake bed shows through. Lake bed: fine sand, smooth rounded pebbles and a few thin water plants. Perspective: pebbles grow larger toward the bottom, about 12-40 px wide near the top of the new area and 25-75 px wide at the bottom edge. Add a few thin horizontal ripples and faint light caustics, matching the direction of the existing water. Keep the center calm, medium-dark and low in contrast, because a dark fish and a thin white fishing line will be drawn on top of it. Put any larger stones at the far left and far right.

Style: the same hand-painted retro pixel art as the rest of the image, 480x384 native resolution scaled 4x, crisp 4x4 pixel blocks, no anti-aliasing, no blur, no gradients. Neutral spring daylight.

Do not draw: a dock, wooden planks, posts, their shadows or reflections, fish, people, hands, a fishing rod, boats, text, watermark, border or frame. No magenta may remain. Output a full-bleed 5:4 image.
```

## 收圖

- 檔名：`LAKE-SP-NEAR_lake_spring_near`，放進 GeminiHub/P_BiwakoFishing。
- 上半部如果和底稿有一點點不同也沒關係。遊戲只取新畫的下半部，接縫由 Claude 處理。
- 請先只做春天這一張，試過運鏡再做其他季節。
