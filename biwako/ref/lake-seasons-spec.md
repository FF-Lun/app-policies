# 夏、秋、冬湖景（含腳邊湖底）：LAKE-SU、LAKE-AU、LAKE-WI

三張都拿同一張春天底圖去改，只換季節。底圖：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/lake-season-base.png （1920×1536）

![春天底圖](lake-season-base.png)

## 三張共同的規格

| 項目 | 規格 |
|---|---|
| 比例與大小 | 5:4，1920×1536（遊戲原生 480×384，放大 4 倍，一個像素格是 4×4），滿版不留白邊 |
| 地平線 | 離頂端 330 px，位置不能動 |
| 構圖 | 山形、鳥居、岸線、每棵樹的位置和大小、大石頭都和底圖一樣，疊起來要對得上 |
| 光線 | 中性的上午日光，天空是乾淨的淡藍色。清晨、黃昏、深夜由遊戲調色 |
| 腳邊湖底 | 從大約 800 px 到底部都看得到湖底。中間維持偏暗、對比低，搶眼的東西放左右兩側 |
| 不能有 | 棧道、木樁和它們的影子，釣竿、釣線、浮標、魚、人、船、圖示、文字、飄在空中的花瓣、落葉和雪 |

棧道由遊戲疊上去，花瓣、落葉和雪也由遊戲畫，所以圖裡都不用有。

請**一張一張生**，每一張都重新附上春天底圖，不要拿上一張結果接著改，不然構圖會越跑越遠。

| 編號 | 季節 | 重點 | 第二張附圖 | 檔名 |
|---|---|---|---|---|
| [LAKE-SU](#lake-su) | 夏 | 深綠的樹、高蘆葦，水更綠，水草多一點 | 不用 | `LAKE-SU_lake_summer` |
| [LAKE-AU](#lake-au) | 秋 | 楓紅與金黃，蘆葦變乾草色，水底兩側有幾片落葉 | [lake-autumn-dusk.jpg](lake-autumn-dusk.jpg)（只參考樹色） | `LAKE-AU_lake_autumn` |
| [LAKE-WI](#lake-wi) | 冬 | 枯枝積雪、雪山，露出水面的石頭頂端有薄雪，湖不結冰 | [lake-winter-night.png](lake-winter-night.png)（只參考積雪） | `LAKE-WI_lake_winter` |

完成後放進 GeminiHub/P_BiwakoFishing。

## LAKE-SU

夏：深綠的樹、高蘆葦，水更綠，水草多一點。

- 附圖 1：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/lake-season-base.png
- 檔名：`LAKE-SU_lake_summer`

```text
Edit the attached 1920x1536 pixel-art image (the finished spring lake) to change only the season to summer. Output a full-bleed 5:4 image at the same size.
Keep the camera and composition locked: the horizon line stays 330 px from the top, and the mountain outline, torii gate, both shorelines, the position and size of every tree, and the large stones all stay exactly where they are. The picture must line up with the original when the two are overlaid.
Summer: every cherry tree becomes a full deep-green leafy tree of the same size, the reeds on the left shore are tall and lush green, the mountains are greener, and the water is clear blue-green.
The reflections in the water match the new trees and mountains.
Lower part (from about 800 px down to the bottom edge, the clear shallows at the viewer's feet): keep the same pebbles, sand and perspective. Add a few more green water plants at the left and right sides. Keep the center calm, medium-dark and low in contrast, because a dark fish and a thin white fishing line will be drawn on top of it.
Lighting: neutral mid-morning daylight. The sky is a plain pale blue with no sun, no moon, no stars and no clouds. No sunset colors and no sun glare on the water (the game tints the picture for dawn, dusk and night).
Do not draw: a dock, wooden planks, posts, their shadows or reflections, fish, people, hands, a fishing rod, line, float, ripple rings, boats, icons, bars, or anything falling through the air.
Style: the same hand-painted retro 16-bit pixel art as the attached image, 480x384 native resolution scaled 4x, crisp 4x4 pixel blocks. No blur, no smooth gradients, no photorealism, no text, no watermark, no border.
```

## LAKE-AU

秋：楓紅與金黃，蘆葦變乾草色，水底兩側有幾片落葉。

- 附圖 1：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/lake-season-base.png
- 附圖 2：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/lake-autumn-dusk.jpg （只參考樹色）
- 檔名：`LAKE-AU_lake_autumn`

```text
Edit the attached 1920x1536 pixel-art image (the finished spring lake) to change only the season to autumn. Output a full-bleed 5:4 image at the same size.
Keep the camera and composition locked: the horizon line stays 330 px from the top, and the mountain outline, torii gate, both shorelines, the position and size of every tree, and the large stones all stay exactly where they are. The picture must line up with the original when the two are overlaid.
Autumn: the trees turn red, orange and golden yellow, the reeds turn straw-colored, and the mountains become brownish purple.
The reflections in the water match the new trees and mountains.
Lower part (from about 800 px down to the bottom edge, the clear shallows at the viewer's feet): keep the same pebbles, sand and perspective. A few red and yellow fallen leaves rest on the lake bed or float near the left and right edges, none in the center. Keep the center calm, medium-dark and low in contrast, because a dark fish and a thin white fishing line will be drawn on top of it.
Lighting: neutral mid-morning daylight. The sky is a plain pale blue with no sun, no moon, no stars and no clouds. No sunset colors and no sun glare on the water (the game tints the picture for dawn, dusk and night).
The second attached image shows the tree colors only. Ignore its sunset light, dock, rod, float, fish and icons.
Do not draw: a dock, wooden planks, posts, their shadows or reflections, fish, people, hands, a fishing rod, line, float, ripple rings, boats, icons, bars, or anything falling through the air.
Style: the same hand-painted retro 16-bit pixel art as the attached image, 480x384 native resolution scaled 4x, crisp 4x4 pixel blocks. No blur, no smooth gradients, no photorealism, no text, no watermark, no border.
```

## LAKE-WI

冬：枯枝積雪、雪山，露出水面的石頭頂端有薄雪，湖不結冰。

- 附圖 1：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/lake-season-base.png
- 附圖 2：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/lake-winter-night.png （只參考積雪）
- 檔名：`LAKE-WI_lake_winter`

```text
Edit the attached 1920x1536 pixel-art image (the finished spring lake) to change only the season to winter. Output a full-bleed 5:4 image at the same size.
Keep the camera and composition locked: the horizon line stays 330 px from the top, and the mountain outline, torii gate, both shorelines, the position and size of every tree, and the large stones all stay exactly where they are. The picture must line up with the original when the two are overlaid.
Winter: the cherry trees are bare branches with a little snow, the conifers and the mountains carry snow, both shorelines are white, and the top of the torii gate has thin snow. The lake is not frozen.
The reflections in the water match the new trees and mountains.
Lower part (from about 800 px down to the bottom edge, the clear shallows at the viewer's feet): keep the same pebbles, sand and perspective. The water is a little colder and bluer, the water plants are sparse and brown, and only the stones that rise above the water have thin snow on top. Keep the center calm, medium-dark and low in contrast, because a dark fish and a thin white fishing line will be drawn on top of it.
Lighting: neutral mid-morning daylight. The sky is a plain pale blue with no sun, no moon, no stars and no clouds. No sunset colors and no sun glare on the water (the game tints the picture for dawn, dusk and night).
The second attached image shows how the snow looks only. Ignore its night colors, dock, rod, float, fish and icons.
Do not draw: a dock, wooden planks, posts, their shadows or reflections, fish, people, hands, a fishing rod, line, float, ripple rings, boats, icons, bars, or anything falling through the air.
Style: the same hand-painted retro 16-bit pixel art as the attached image, 480x384 native resolution scaled 4x, crisp 4x4 pixel blocks. No blur, no smooth gradients, no photorealism, no text, no watermark, no border.
```
