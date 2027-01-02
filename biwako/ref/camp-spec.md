# 營地素材規格

湖邊營地，一張底圖加上可以擺放的物件。共 29 張，分兩批。第一批 11 張到齊就能做出秋天營地的試玩版。

## 共同規格

- **底圖（CAMP-）**：1920×1536，5:4 滿版（遊戲原生 480×384，放大 4 倍）。比參考圖往下多一段地面，手機直拿時才填得滿。地平線離頂端 540 px，位置不能動。光線是中性的上午日光，清晨、黃昏、深夜由遊戲調色。底圖裡不能有帳篷、桌子、營火和人。
- **物件**：透明背景的 PNG，一張圖一個物件，不畫地面和影子。火光、熱氣、煙和燈光由遊戲畫。
- **一張一張生**。「完成的某某」指前面已經生好的那張圖，要重新附上。

底圖用的底稿：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/camp-template.png （粉紅色是要往下補的地面）
秋天底圖（已完成，改其他季節時附這張）：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/camp-base.png
日光顏色參考：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/assets/scene/lake_autumn.png
角度參考：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/camp-autumn-dusk.png

## 第一批

| 編號 | 名稱 | 附圖 | 檔名 |
|---|---|---|---|
| [CAMP-AU](#camp-au) | 營地・秋 | 第一張 [camp-template.png](camp-template.png)，第二張 [lake_autumn.png](../assets/scene/lake_autumn.png)（只參考日光顏色） | `CAMP-AU_camp_autumn` |
| [TENT-01A](#tent-01a) | 經典三角帆布帳（關燈） | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度與大小） | `TENT-01A_tent_triangle_off` |
| [TENT-01B](#tent-01b) | 經典三角帆布帳（點燈） | 完成的 TENT-01A | `TENT-01B_tent_triangle_on` |
| [FIRE-01](#fire-01) | 離地焚火台（無火） | 不用 | `FIRE-01_firepit` |
| [FIRE-02](#fire-02) | 火苗（3 格） | 不用 | `FIRE-02_flame` |
| [TABLE-01](#table-01) | 木折疊桌 | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `TABLE-01_table` |
| [LAMP-01](#lamp-01) | 營燈（未點亮） | 不用 | `LAMP-01_lantern` |
| [CHAIR-01](#chair-01) | 低矮帆布椅 | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `CHAIR-01_chair` |
| [CHEST-01](#chest-01) | 衣箱 | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `CHEST-01_chest` |
| [DRINK-01](#drink-01) | 手沖黑咖啡 | 不用 | `DRINK-01_coffee` |
| [SNACK-01](#snack-01) | 烤飯糰 | 不用 | `SNACK-01_onigiri` |

## 第二批

| 編號 | 名稱 | 附圖 | 檔名 |
|---|---|---|---|
| [CAMP-SP](#camp-sp) | 營地・春 | [camp-base.png](camp-base.png) | `CAMP-SP_camp_spring` |
| [CAMP-SU](#camp-su) | 營地・夏 | [camp-base.png](camp-base.png) | `CAMP-SU_camp_summer` |
| [CAMP-WI](#camp-wi) | 營地・冬 | [camp-base.png](camp-base.png)，加上 [lake-winter-night.png](lake-winter-night.png)（只參考積雪） | `CAMP-WI_camp_winter` |
| [TENT-02A](#tent-02a) | 圓頂登山帳（關燈） | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度與大小） | `TENT-02A_tent_dome_off` |
| [TENT-02B](#tent-02b) | 圓頂登山帳（點燈） | 完成的 TENT-02A | `TENT-02B_tent_dome_on` |
| [TENT-03A](#tent-03a) | 復古鐘型帳（關燈） | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度與大小） | `TENT-03A_tent_bell_off` |
| [TENT-03B](#tent-03b) | 復古鐘型帳（點燈） | 完成的 TENT-03A | `TENT-03B_tent_bell_on` |
| [KETTLE-01](#kettle-01) | 燒水壺 | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `KETTLE-01_kettle` |
| [GRILL-01](#grill-01) | 串烤香魚 | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `GRILL-01_ayu_skewers` |
| [BUCKET-01](#bucket-01) | 活魚水桶 | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `BUCKET-01_bucket` |
| [BOOK-01](#book-01) | 釣魚日誌 | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `BOOK-01_journal` |
| [RACK-01](#rack-01) | 竿架（三把竿子） | [camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度） | `RACK-01_rod_rack` |
| [DRINK-02](#drink-02) | 熱焙茶 | 不用 | `DRINK-02_hojicha` |
| [DRINK-03](#drink-03) | 冰麥茶 | 不用 | `DRINK-03_mugicha` |
| [DRINK-04](#drink-04) | 熱可可 | 不用 | `DRINK-04_cocoa` |
| [SNACK-02](#snack-02) | 厚切鬆餅 | 不用 | `SNACK-02_pancake` |
| [SNACK-03](#snack-03) | 烤棉花糖 | 不用 | `SNACK-03_marshmallow` |
| [SNACK-04](#snack-04) | 銅鑼燒 | 不用 | `SNACK-04_dorayaki` |

完成後放進 GeminiHub/P_BiwakoFishing。

<a id="camp-au"></a>

## CAMP-AU 營地・秋

- 附圖：第一張 [camp-template.png](camp-template.png)，第二張 [lake_autumn.png](../assets/scene/lake_autumn.png)（只參考日光顏色）
- 檔名：`CAMP-AU_camp_autumn`

```text
Edit the attached 1920x1536 image (first image). Output a full-bleed 5:4 image at the same size, and keep the camera, the horizon line (540 px from the top), the mountains, torii gate, trees, shoreline, rocks and the wooden dock at the lower right exactly where they are.
1. Remove these things completely and repaint what is behind them: the tent with its ropes and pegs, the folding table with the lantern, mug and plate, the campfire with its stand and smoke, and the two icons and small bar at the top left. Where the tent was, leave an empty flat grass clearing. Where the campfire was, keep the bare earth patch.
2. Fill the solid magenta area at the bottom (from 1080 px down): the same grassy ground continues toward the viewer's feet, with trampled grass, a little bare earth, a few small stones and fallen leaves; at the lower right the same wooden dock and water continue downward in the same perspective. Keep it calm and low in contrast, with taller grass only at the far left and far right edges. No visible seam, and no magenta may remain.
3. Change the light from sunset to daytime. The second attached image shows the same lake in autumn daylight: match its sky, water and tree colors.
Lighting: neutral mid-morning daylight. The sky is a plain pale blue with no sun, no moon, no stars and no clouds. No sunset colors and no bright sun glare on the water (the game tints the picture for dawn, dusk and night).
Do not draw a tent, table, chair, lantern, campfire, smoke, food, people, animals, icons, bars, text, or anything falling through the air.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark. 480x384 native resolution scaled 4x, every pixel a 4x4 block.
```

<a id="tent-01a"></a>

## TENT-01A 經典三角帆布帳（關燈）

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度與大小）
- 檔名：`TENT-01A_tent_triangle_off`

```text
Create one game sprite: a classic cream canvas ridge tent with a triangular front. Three-quarter view from the front right, same viewing angle as the tent in the attached image, entrance open toward the lower right, with ropes and pegs. The inside is dark, no light.
Draw it as if it were about 157 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="tent-01b"></a>

## TENT-01B 經典三角帆布帳（點燈）

- 附圖：完成的 TENT-01A
- 檔名：`TENT-01B_tent_triangle_on`

```text
Edit the attached tent sprite so that a warm yellow lantern is lit inside it.
The fabric glows softly from inside and the entrance shows warm light. Keep the outline, size, position, angle, ropes and pegs exactly the same. No glow or halo outside the tent.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Background: fully transparent PNG. Same canvas size as the attached image.
```

<a id="fire-01"></a>

## FIRE-01 離地焚火台（無火）

- 附圖：不用
- 檔名：`FIRE-01_firepit`

```text
Create one game sprite: a low raised camping fire pit: a square dark iron tray on four short legs, holding stacked unlit firewood. No flames, no smoke.
Draw it as if it were about 46 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="fire-02"></a>

## FIRE-02 火苗（3 格）

- 附圖：不用
- 檔名：`FIRE-02_flame`

```text
Create one game sprite: one horizontal strip with exactly 3 looping animation frames of a small campfire flame, equal-sized cells, evenly spaced, same baseline and similar height, orange with a yellow core. Flames only, no wood, no fire pit, no smoke.
Draw it as if it were about 84 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
The flames are the only light; no glow or halo around them.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only the 3 frames in the image, with no dividing lines.
```

<a id="table-01"></a>

## TABLE-01 木折疊桌

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`TABLE-01_table`

```text
Create one game sprite: a small wooden folding camp table with a slatted top and crossed legs, seen slightly from above at the same angle as the table in the attached image. The table top is completely empty.
Draw it as if it were about 88 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="lamp-01"></a>

## LAMP-01 營燈（未點亮）

- 附圖：不用
- 檔名：`LAMP-01_lantern`

```text
Create one game sprite: an old brass kerosene camping lantern with a wire handle and clear, unlit glass. No light, no flame.
Draw it as if it were about 24 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="chair-01"></a>

## CHAIR-01 低矮帆布椅

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`CHAIR-01_chair`

```text
Create one game sprite: a low folding camping chair with a dark wood frame and a faded olive canvas seat, empty, three-quarter view from the front right.
Seen slightly from above, at the same viewing angle as the table in the attached campsite picture. Draw it as if it were about 44 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="chest-01"></a>

## CHEST-01 衣箱

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`CHEST-01_chest`

```text
Create one game sprite: an old wooden travel trunk with brass corners and leather straps, lid slightly open, a folded plaid shirt and a hat brim peeking out.
Seen slightly from above, at the same viewing angle as the table in the attached campsite picture. Draw it as if it were about 46 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="drink-01"></a>

## DRINK-01 手沖黑咖啡

- 附圖：不用
- 檔名：`DRINK-01_coffee`

```text
Create one game sprite: a white enamel camping mug with a dark rim, full of black coffee. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 24 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="snack-01"></a>

## SNACK-01 烤飯糰

- 附圖：不用
- 檔名：`SNACK-01_onigiri`

```text
Create one game sprite: one triangular grilled rice ball with browned soy-sauce edges and a strip of nori, on a small white plate. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 28 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="camp-sp"></a>

## CAMP-SP 營地・春

- 附圖：[camp-base.png](camp-base.png)
- 檔名：`CAMP-SP_camp_spring`

```text
Edit the attached 1920x1536 image (the finished autumn campsite) to change only the season to spring. Output a full-bleed 5:4 image at the same size.
Keep the camera and composition locked: horizon line, mountain outline, torii gate, shoreline, every tree position and size, rocks, empty clearing, bare earth patch and wooden dock stay exactly where they are. The picture must line up with the original when the two are overlaid.
Spring: the red and orange trees become pink cherry trees in full bloom mixed with fresh light-green trees; the grass is young green with a few tiny flowers and a few fallen petals instead of fallen leaves.
Lighting: neutral mid-morning daylight. The sky is a plain pale blue with no sun, no moon, no stars and no clouds. No sunset colors and no bright sun glare on the water (the game tints the picture for dawn, dusk and night).
Do not add a tent, table, chair, lantern, campfire, smoke, food, people, animals, icons, text, or anything falling through the air.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark. 480x384 native resolution scaled 4x, every pixel a 4x4 block.
```

<a id="camp-su"></a>

## CAMP-SU 營地・夏

- 附圖：[camp-base.png](camp-base.png)
- 檔名：`CAMP-SU_camp_summer`

```text
Edit the attached 1920x1536 image (the finished autumn campsite) to change only the season to summer. Output a full-bleed 5:4 image at the same size.
Keep the camera and composition locked: horizon line, mountain outline, torii gate, shoreline, every tree position and size, rocks, empty clearing, bare earth patch and wooden dock stay exactly where they are. The picture must line up with the original when the two are overlaid.
Summer: all trees are full deep green, the grass is lush green, the plumed grass becomes tall green reeds, the mountains are greener, and there are no fallen leaves.
Lighting: neutral mid-morning daylight. The sky is a plain pale blue with no sun, no moon, no stars and no clouds. No sunset colors and no bright sun glare on the water (the game tints the picture for dawn, dusk and night).
Do not add a tent, table, chair, lantern, campfire, smoke, food, people, animals, icons, text, or anything falling through the air.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark. 480x384 native resolution scaled 4x, every pixel a 4x4 block.
```

<a id="camp-wi"></a>

## CAMP-WI 營地・冬

- 附圖：[camp-base.png](camp-base.png)，加上 [lake-winter-night.png](lake-winter-night.png)（只參考積雪）
- 檔名：`CAMP-WI_camp_winter`

```text
Edit the attached 1920x1536 image (the finished autumn campsite) to change only the season to winter. Output a full-bleed 5:4 image at the same size.
Keep the camera and composition locked: horizon line, mountain outline, torii gate, shoreline, every tree position and size, rocks, empty clearing, bare earth patch and wooden dock stay exactly where they are. The picture must line up with the original when the two are overlaid.
Winter: most trees are bare branches with a little snow, the conifers and mountains carry snow, the ground is covered by thin snow with some dry grass showing, and there is thin snow on the rocks, dock and torii top. The bare earth patch stays almost free of snow. The lake is not frozen.
The second attached image shows how the snow looks only; ignore its night colors, rod, float, fish and icons.
Lighting: neutral mid-morning daylight. The sky is a plain pale blue with no sun, no moon, no stars and no clouds. No sunset colors and no bright sun glare on the water (the game tints the picture for dawn, dusk and night).
Do not add a tent, table, chair, lantern, campfire, smoke, food, people, animals, icons, text, or anything falling through the air.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark. 480x384 native resolution scaled 4x, every pixel a 4x4 block.
```

<a id="tent-02a"></a>

## TENT-02A 圓頂登山帳（關燈）

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度與大小）
- 檔名：`TENT-02A_tent_dome_off`

```text
Create one game sprite: a modern dome mountaineering tent, muted forest-green and orange fabric with crossing poles. Three-quarter view from the front right, same viewing angle as the tent in the attached image, entrance open toward the lower right, with ropes and pegs. The inside is dark, no light.
Draw it as if it were about 157 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="tent-02b"></a>

## TENT-02B 圓頂登山帳（點燈）

- 附圖：完成的 TENT-02A
- 檔名：`TENT-02B_tent_dome_on`

```text
Edit the attached tent sprite so that a warm yellow lantern is lit inside it.
The fabric glows softly from inside and the entrance shows warm light. Keep the outline, size, position, angle, ropes and pegs exactly the same. No glow or halo outside the tent.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Background: fully transparent PNG. Same canvas size as the attached image.
```

<a id="tent-03a"></a>

## TENT-03A 復古鐘型帳（關燈）

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度與大小）
- 檔名：`TENT-03A_tent_bell_off`

```text
Create one game sprite: a vintage round bell tent in off-white cotton canvas with one tall center pole and low side walls. Three-quarter view from the front right, same viewing angle as the tent in the attached image, entrance open toward the lower right, with ropes and pegs. The inside is dark, no light.
Draw it as if it were about 157 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="tent-03b"></a>

## TENT-03B 復古鐘型帳（點燈）

- 附圖：完成的 TENT-03A
- 檔名：`TENT-03B_tent_bell_on`

```text
Edit the attached tent sprite so that a warm yellow lantern is lit inside it.
The fabric glows softly from inside and the entrance shows warm light. Keep the outline, size, position, angle, ropes and pegs exactly the same. No glow or halo outside the tent.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Background: fully transparent PNG. Same canvas size as the attached image.
```

<a id="kettle-01"></a>

## KETTLE-01 燒水壺

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`KETTLE-01_kettle`

```text
Create one game sprite: a small dented steel camping kettle with a wire handle and a soot-darkened bottom. No steam.
Seen slightly from above, at the same viewing angle as the table in the attached campsite picture. Draw it as if it were about 26 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="grill-01"></a>

## GRILL-01 串烤香魚

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`GRILL-01_ayu_skewers`

```text
Create one game sprite: three small salt-grilled ayu sweetfish on bamboo skewers, standing upright side by side and leaning slightly, golden brown with white salt on the fins. No fire, no fire pit.
Draw it as if it were about 44 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="bucket-01"></a>

## BUCKET-01 活魚水桶

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`BUCKET-01_bucket`

```text
Create one game sprite: a round blue-grey fishing bucket with a rope handle, half full of clear water. No fish.
Seen slightly from above, at the same viewing angle as the table in the attached campsite picture. Draw it as if it were about 32 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="book-01"></a>

## BOOK-01 釣魚日誌

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`BOOK-01_journal`

```text
Create one game sprite: a closed worn leather notebook with a cloth bookmark and a short pencil on top, lying on a table. No letters or symbols on the cover.
Seen slightly from above, at the same viewing angle as the table in the attached campsite picture. Draw it as if it were about 24 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="rack-01"></a>

## RACK-01 竿架（三把竿子）

- 附圖：[camp-autumn-dusk.png](camp-autumn-dusk.png)（只參考角度）
- 檔名：`RACK-01_rod_rack`

```text
Create one game sprite: a simple wooden stand holding three upright fishing rods with their grips at the bottom: a plain bamboo pole without a reel, a dark green rod with a gold spinning reel, and a thick black rod with a silver drum reel. No fishing line.
Draw it as if it were about 52 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="drink-02"></a>

## DRINK-02 熱焙茶

- 附圖：不用
- 檔名：`DRINK-02_hojicha`

```text
Create one game sprite: a brown Japanese ceramic tea cup without a handle, full of reddish-brown roasted tea. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 24 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="drink-03"></a>

## DRINK-03 冰麥茶

- 附圖：不用
- 檔名：`DRINK-03_mugicha`

```text
Create one game sprite: a clear glass of amber iced barley tea with two ice cubes. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 24 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="drink-04"></a>

## DRINK-04 熱可可

- 附圖：不用
- 檔名：`DRINK-04_cocoa`

```text
Create one game sprite: a dark red mug of hot cocoa with two small white marshmallows on top. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 24 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="snack-02"></a>

## SNACK-02 厚切鬆餅

- 附圖：不用
- 檔名：`SNACK-02_pancake`

```text
Create one game sprite: two thick fluffy pancakes with a square of butter and a little syrup, on a small white plate. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 28 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="snack-03"></a>

## SNACK-03 烤棉花糖

- 附圖：不用
- 檔名：`SNACK-03_marshmallow`

```text
Create one game sprite: two toasted golden-brown marshmallows on one bamboo skewer, resting on a small white plate. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 28 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```

<a id="snack-04"></a>

## SNACK-04 銅鑼燒

- 附圖：不用
- 檔名：`SNACK-04_dorayaki`

```text
Create one game sprite: one dorayaki, two brown pancakes with red bean filling visible at the side, on a small white plate. Seen slightly from above, as if standing on a table. No steam.
Draw it as if it were about 28 pixels wide on a low-resolution grid, then enlarged, so every pixel is a clearly visible square.
Style: late-1990s 16-bit / DOS adventure game pixel art, crisp square pixels with hard edges, limited palette, dithered shading, 1-pixel dark outlines. No blur, no smooth gradients, no photorealism, no text, no watermark.
Lighting: soft neutral daylight from the upper left, no colored light.
Background: fully transparent PNG. No ground, no cast shadow, no frame. The whole object is visible, centered, with empty space on all sides. Only one object in the image.
```
