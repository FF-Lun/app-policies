# 紙娃娃素材規格

半身像（頭頂到腰），四種基本款：成年男、成年女、少年、少女。眼睛、鼻子嘴巴、髮型、衣服、帽子都能換，膚色有四種。畫風參考 1990 年代後期日本歷史策略遊戲的人物圖：寫實比例、沉穩的神情、布料有細緻的網點陰影。人物是原創的。共 29 張圖，分兩批。

## 做法

1. **一張圖畫四個人**，排成 2×2 四格。同一件衣服四個人各穿一次，所以每件只要生一張圖。
2. **素體 DOLL-00** 已完成：四人光頭、灰色背心、戴手套，一手垂下、一手叉腰。
3. 其他每一張都**重新附上整理好的素體 [doll-base.png](doll-base.png)** 去改，只換一樣東西，身體完全不動。
4. 遊戲比對素體和新圖，把不一樣的部分取下來，就是可以換的零件。所以對位比畫得漂亮更重要。臉、皮膚和手永遠用素體那一份，零件圖上的五官稍微不同沒有關係（眼睛和鼻嘴的圖除外）。

## 共同規格

| 項目 | 規格 |
|---|---|
| 大小 | 1920×1536，5:4，像素格大小和素體一樣 |
| 四格 | 左上成年男、右上成年女、左下少年、右下少女，每格 960×768，不畫分隔線 |
| 位置 | 每人在自己的格子裡左右置中，成人頭頂離格子上緣 135 px，青少年 175 px，身體在格子底邊切齊 |
| 背景 | 純洋紅色 #FF00FF，沒有影子和邊框 |
| 新加的東西 | 不能用洋紅、粉紅和紫色，才分得開背景 |
| 袖子 | 只能是短袖、無袖，或長袖捲到手肘，前臂一定要露出來 |
| 青少年的衣服 | 下排少年、少女的上衣一定要完整蓋住腹部和灰色背心（背心等於內衣），領口、袖口、下襬都不能露出來，任何款式都不做露腹版本。外套也是一般長度 |
| 手套 | 四人都戴和釣魚畫面同一副露指手套，已畫在素體上，每張都不能改 |
| 姿勢 | 每一張都和素體一模一樣，不能換姿勢、不能放大縮小 |

素體：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/ref/doll-base.png
手套和膚色參考：https://raw.githubusercontent.com/FF-Lun/app-policies/claude/project-thread-kriiuu/biwako/assets/gear/hand_spin.png

## 膚色（遊戲換色，不用生圖）

圖一律畫成淺色。遊戲把皮膚換成下面四種，陰影和亮部跟著換，釣魚時的雙手和前臂也用同一色。色碼是起點，做進遊戲後再看著調。

| 名稱 | 亮部 | 中間 | 陰影 |
|---|---|---|---|
| 超淺色 | `#FFE9DC` | `#F6CDB8` | `#CF937F` |
| 淺色（原圖） | `#F8C8A8` | `#EDB286` | `#C87D60` |
| 棕色 | `#D39A6E` | `#B0754A` | `#7D4A30` |
| 深棕 | `#94603F` | `#6E432B` | `#45281C` |

頭髮、衣服、帽子的顏色也由遊戲換。遊戲裡每個人一定穿著一件上衣，不能只穿素體的背心，也不能把外套直接套在背心上。

## 疊的順序（由下往上）

素體、眼睛、鼻嘴、上衣、外套或背心、圍巾、手和手套、頭髮、眼鏡、帽子。戴帽子時，帽子以上的頭髮由遊戲藏起來。

## 第一批：先試對位

這 8 張到齊，就能做出可以換裝的試玩版。

| 編號 | 名稱 | 附圖 | 檔名 |
|---|---|---|---|
| [DOLL-00](#doll-00) | 四人素體 | [hand_spin.png](../assets/gear/hand_spin.png)（只參考手套和膚色） | `DOLL-00_doll_base` |
| [EYE-02](#eye-02) | 眼睛：爽朗大眼 | [doll-base.png](doll-base.png) | `EYE-02_eyes_bright` |
| [MOUTH-02](#mouth-02) | 鼻嘴：微笑 | [doll-base.png](doll-base.png) | `MOUTH-02_mouth_smile` |
| [HAIR-01](#hair-01) | 清爽短髮 | [doll-base.png](doll-base.png) | `HAIR-01_hair_short` |
| [HAIR-02](#hair-02) | 低馬尾 | [doll-base.png](doll-base.png) | `HAIR-02_hair_ponytail` |
| [TOP-01](#top-01) | 法蘭絨格紋襯衫 | [doll-base.png](doll-base.png) | `TOP-01_top_flannel` |
| [OUTER-01](#outer-01) | 釣魚背心 | [doll-base.png](doll-base.png) | `OUTER-01_outer_vest` |
| [HAT-01](#hat-01) | 漁夫帽 | [doll-base.png](doll-base.png) | `HAT-01_hat_bucket` |

## 第二批

| 編號 | 名稱 | 附圖 | 檔名 |
|---|---|---|---|
| [EYE-03](#eye-03) | 眼睛：細長鳳眼 | [doll-base.png](doll-base.png) | `EYE-03_eyes_narrow` |
| [EYE-04](#eye-04) | 眼睛：溫柔下垂眼 | [doll-base.png](doll-base.png) | `EYE-04_eyes_gentle` |
| [MOUTH-03](#mouth-03) | 鼻嘴：堅毅 | [doll-base.png](doll-base.png) | `MOUTH-03_mouth_firm` |
| [MOUTH-04](#mouth-04) | 鼻嘴：小巧 | [doll-base.png](doll-base.png) | `MOUTH-04_mouth_small` |
| [HAIR-03](#hair-03) | 鮑伯頭 | [doll-base.png](doll-base.png) | `HAIR-03_hair_bob` |
| [HAIR-04](#hair-04) | 長直髮 | [doll-base.png](doll-base.png) | `HAIR-04_hair_long` |
| [HAIR-05](#hair-05) | 武士髻 | [doll-base.png](doll-base.png) | `HAIR-05_hair_topknot` |
| [HAIR-06](#hair-06) | 微捲中短髮 | [doll-base.png](doll-base.png) | `HAIR-06_hair_wavy` |
| [TOP-02](#top-02) | 條紋短袖 | [doll-base.png](doll-base.png) | `TOP-02_top_stripe` |
| [TOP-03](#top-03) | 粗針織毛衣 | [doll-base.png](doll-base.png) | `TOP-03_top_sweater` |
| [TOP-04](#top-04) | 甚平 | [doll-base.png](doll-base.png) | `TOP-04_top_jinbei` |
| [OUTER-02](#outer-02) | 羽絨背心 | [doll-base.png](doll-base.png) | `OUTER-02_outer_down` |
| [OUTER-03](#outer-03) | 雨衣 | [doll-base.png](doll-base.png) | `OUTER-03_outer_raincoat` |
| [OUTER-04](#outer-04) | 羽織 | [doll-base.png](doll-base.png) | `OUTER-04_outer_haori` |
| [OUTER-05](#outer-05) | 吊帶涉水褲 | [doll-base.png](doll-base.png) | `OUTER-05_outer_waders` |
| [HAT-02](#hat-02) | 毛線帽 | [doll-base.png](doll-base.png) | `HAT-02_hat_beanie` |
| [HAT-03](#hat-03) | 棒球帽 | [doll-base.png](doll-base.png) | `HAT-03_hat_cap` |
| [HAT-04](#hat-04) | 斗笠 | [doll-base.png](doll-base.png) | `HAT-04_hat_kasa` |
| [ACC-01](#acc-01) | 圓框眼鏡 | [doll-base.png](doll-base.png) | `ACC-01_acc_glasses` |
| [ACC-02](#acc-02) | 墨鏡 | [doll-base.png](doll-base.png) | `ACC-02_acc_sunglasses` |
| [ACC-03](#acc-03) | 圍巾 | [doll-base.png](doll-base.png) | `ACC-03_acc_scarf` |

完成後放進 GeminiHub/P_BiwakoFishing。

<a id="doll-00"></a>

## DOLL-00 四人素體

- 附圖：[hand_spin.png](../assets/gear/hand_spin.png)（只參考手套和膚色）
- 檔名：`DOLL-00_doll_base`

```text
Create a base sheet for a dress-up (paper doll) portrait system. Output a 1920x1536 image (5:4) divided into four equal cells of 960x768, two columns and two rows, without any dividing lines.
Top left: an adult man of about 30. Top right: an adult woman of about 30. Bottom left: a teenage boy of about 15. Bottom right: a teenage girl of about 15. The teenagers are slightly smaller, with narrower shoulders and younger faces. Four original people, not based on any real person or existing game character.
Each person is shown from the top of the head to the hips, in the same three-quarter view turned slightly toward the left, with the same calm pose, closed mouth and eyes open. All four are completely bald with smooth heads, like mannequins, because hair is added later.
Clothes: everyone wears a plain light-grey tank top and plain dark-grey trousers. The two adults' tank tops are cropped above the waist; the two teenagers' tank tops have normal length and cover the waist. No pattern, no accessories.
Arms and gloves: the arm on the left side of the cell hangs down relaxed beside the body; the other arm is bent with the hand resting on the hip. There is an empty gap between each arm and the torso. The arms are bare. Both hands wear the same fingerless gloves as in the attached image: dark olive-brown leather with a short strap cuff at the wrist. Use the attached image only for the glove and the skin color; do not draw the fishing rod or the reel.
Skin: all four have the same light peach skin as the hand in the attached image (the game changes the skin color later).
Position in every cell: centered horizontally, the top of the head is 135 px below the top of the cell for the adults and 175 px for the teenagers, the body is cut off straight at the bottom edge of the cell. Heads, arms and hands stay completely inside their own cell.
Lighting: soft neutral daylight from the upper left.
Background: one flat solid magenta (#FF00FF) everywhere, no shadow, no frame.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. 480x384 native resolution scaled 4x, every pixel a 4x4 block. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="eye-02"></a>

## EYE-02 眼睛：爽朗大眼

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`EYE-02_eyes_bright`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). On all four people change only the eyes and eyebrows: lively, slightly larger eyes with straight, thicker eyebrows. Adapt it to each person's age, and keep the same face direction and light peach skin.
The head outline, ears, and every other part of the face stay unchanged. Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="mouth-02"></a>

## MOUTH-02 鼻嘴：微笑

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`MOUTH-02_mouth_smile`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). On all four people change only the nose and mouth: a straight, slim nose and a gentle closed-mouth smile. Adapt it to each person's age, and keep the same face direction and light peach skin.
The head outline, ears, and every other part of the face stay unchanged. Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hair-01"></a>

## HAIR-01 清爽短髮

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAIR-01_hair_short`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: short, slightly messy hair with a side parting.
Same hairstyle on all four people, dark brown. It sits naturally on the head, and the eyes, nose and mouth stay visible. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hair-02"></a>

## HAIR-02 低馬尾

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAIR-02_hair_ponytail`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: long hair tied in a low ponytail that falls over the shoulder on the right side of each cell.
Same hairstyle on all four people, dark brown. It sits naturally on the head, and the eyes, nose and mouth stay visible. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="top-01"></a>

## TOP-01 法蘭絨格紋襯衫

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`TOP-01_top_flannel`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a plaid flannel shirt, buttoned, with the long sleeves neatly rolled up to the elbows.
It has natural folds and covers the grey tank top and the bare waist completely, ending just below the waistband. On the two teenagers in the bottom row this is a strict rule: normal length, never cropped, no bare belly, and no part of the grey tank top may show at the neckline, armholes or hem. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="outer-01"></a>

## OUTER-01 釣魚背心

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`OUTER-01_outer_vest`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a sleeveless khaki fishing vest with many small pockets and a metal ring.
Worn open at the front over the grey tank top, which stays visible in the middle. Normal length, reaching below the waistband on all four people, never cropped. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hat-01"></a>

## HAT-01 漁夫帽

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAT-01_hat_bucket`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a soft cotton bucket hat.
It sits firmly on the bald head and leaves the eyes visible. No hair. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="eye-03"></a>

## EYE-03 眼睛：細長鳳眼

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`EYE-03_eyes_narrow`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). On all four people change only the eyes and eyebrows: calm, narrow eyes that rise slightly at the outer corners, with slim, sharp eyebrows. Adapt it to each person's age, and keep the same face direction and light peach skin.
The head outline, ears, and every other part of the face stay unchanged. Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="eye-04"></a>

## EYE-04 眼睛：溫柔下垂眼

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`EYE-04_eyes_gentle`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). On all four people change only the eyes and eyebrows: gentle, slightly drooping eyes with soft, curved eyebrows. Adapt it to each person's age, and keep the same face direction and light peach skin.
The head outline, ears, and every other part of the face stay unchanged. Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="mouth-03"></a>

## MOUTH-03 鼻嘴：堅毅

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`MOUTH-03_mouth_firm`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). On all four people change only the nose and mouth: a strong, high-bridged nose and a firm, straight mouth. Adapt it to each person's age, and keep the same face direction and light peach skin.
The head outline, ears, and every other part of the face stay unchanged. Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="mouth-04"></a>

## MOUTH-04 鼻嘴：小巧

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`MOUTH-04_mouth_small`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). On all four people change only the nose and mouth: a small, rounded nose and small, full lips in a neutral expression. Adapt it to each person's age, and keep the same face direction and light peach skin.
The head outline, ears, and every other part of the face stay unchanged. Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hair-03"></a>

## HAIR-03 鮑伯頭

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAIR-03_hair_bob`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a chin-length bob with straight bangs above the eyebrows.
Same hairstyle on all four people, dark brown. It sits naturally on the head, and the eyes, nose and mouth stay visible. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hair-04"></a>

## HAIR-04 長直髮

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAIR-04_hair_long`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: long straight hair down to the chest, tucked behind one ear.
Same hairstyle on all four people, dark brown. It sits naturally on the head, and the eyes, nose and mouth stay visible. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hair-05"></a>

## HAIR-05 武士髻

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAIR-05_hair_topknot`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: hair combed back into a traditional Japanese samurai-style tied topknot, without a shaved forehead.
Same hairstyle on all four people, dark brown. It sits naturally on the head, and the eyes, nose and mouth stay visible. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hair-06"></a>

## HAIR-06 微捲中短髮

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAIR-06_hair_wavy`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: loose, wavy ear-length hair with a little volume.
Same hairstyle on all four people, dark brown. It sits naturally on the head, and the eyes, nose and mouth stay visible. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="top-02"></a>

## TOP-02 條紋短袖

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`TOP-02_top_stripe`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a short-sleeved cotton T-shirt with wide horizontal stripes.
It has natural folds and covers the grey tank top and the bare waist completely, ending just below the waistband. On the two teenagers in the bottom row this is a strict rule: normal length, never cropped, no bare belly, and no part of the grey tank top may show at the neckline, armholes or hem. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="top-03"></a>

## TOP-03 粗針織毛衣

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`TOP-03_top_sweater`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a thick cable-knit wool sweater with a round collar, the long sleeves pushed up to the elbows.
It has natural folds and covers the grey tank top and the bare waist completely, ending just below the waistband. On the two teenagers in the bottom row this is a strict rule: normal length, never cropped, no bare belly, and no part of the grey tank top may show at the neckline, armholes or hem. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="top-04"></a>

## TOP-04 甚平

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`TOP-04_top_jinbei`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a traditional Japanese jinbei summer top with wide short sleeves, tied at the side.
It has natural folds and covers the grey tank top and the bare waist completely, ending just below the waistband. On the two teenagers in the bottom row this is a strict rule: normal length, never cropped, no bare belly, and no part of the grey tank top may show at the neckline, armholes or hem. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="outer-02"></a>

## OUTER-02 羽絨背心

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`OUTER-02_outer_down`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a sleeveless puffy quilted down vest with a high collar.
Worn open at the front over the grey tank top, which stays visible in the middle. Normal length, reaching below the waistband on all four people, never cropped. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="outer-03"></a>

## OUTER-03 雨衣

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`OUTER-03_outer_raincoat`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a hooded raincoat with the hood down and the sleeves rolled up to the elbows.
Worn open at the front over the grey tank top, which stays visible in the middle. Normal length, reaching below the waistband on all four people, never cropped. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="outer-04"></a>

## OUTER-04 羽織

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`OUTER-04_outer_haori`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a traditional Japanese haori jacket with a small plain round dot on the chest, its wide sleeves tied back above the elbows with a cord.
Worn open at the front over the grey tank top, which stays visible in the middle. Normal length, reaching below the waistband on all four people, never cropped. The forearms stay bare, and the gloves and hands stay in front of the clothes, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="outer-05"></a>

## OUTER-05 吊帶涉水褲

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`OUTER-05_outer_waders`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: chest-high fishing waders with shoulder straps.
They cover the lower half of the tank top, the waist and the grey trousers. The gloves and hands stay in front of the waders, unchanged.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hat-02"></a>

## HAT-02 毛線帽

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAT-02_hat_beanie`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a knitted wool beanie with a folded edge.
It sits firmly on the bald head and leaves the eyes visible. No hair. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hat-03"></a>

## HAT-03 棒球帽

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAT-03_hat_cap`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a plain baseball cap without any logo.
It sits firmly on the bald head and leaves the eyes visible. No hair. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="hat-04"></a>

## HAT-04 斗笠

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`HAT-04_hat_kasa`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a conical Japanese straw hat (sugegasa) with a chin cord, not wider than the shoulders.
It sits firmly on the bald head and leaves the eyes visible. No hair. It stays inside each cell.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="acc-01"></a>

## ACC-01 圓框眼鏡

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`ACC-01_acc_glasses`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: thin round metal-rimmed glasses with clear lenses; the eyes stay visible.
Nothing else on the head or body changes.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="acc-02"></a>

## ACC-02 墨鏡

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`ACC-02_acc_sunglasses`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: dark polarized fishing sunglasses.
Nothing else on the head or body changes.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```

<a id="acc-03"></a>

## ACC-03 圍巾

- 附圖：[doll-base.png](doll-base.png)
- 檔名：`ACC-03_acc_scarf`

```text
Edit the attached 1920x1536 image (four bald base characters in a 2x2 grid on a magenta background). Add only this one thing, the same design on all four people, fitted to each body: a thick knitted wool scarf wrapped once around the neck, one end hanging on the chest.
Nothing else on the head or body changes.
Everything else stays exactly the same, pixel for pixel: the four people, their skin, pose, arms, gloves, hands, the grey clothes where they are not covered, size, position and the flat magenta (#FF00FF) background. Do not move, resize or redraw the bodies. The result must line up with the original when the two are overlaid, because the game compares both images and cuts out only what was added.
Use plain mid-tone colors and no magenta, pink or purple in the new item, because the game changes its color later. No other new items.
Lighting: soft neutral daylight from the upper left.
Style: detailed portrait art from a late-1990s Japanese historical strategy PC game: realistic proportions, dignified and calm, rich dithered shading on cloth and skin, limited palette, crisp square pixels with hard edges, 1-pixel dark outlines. Use exactly the same pixel size and outline thickness as the attached image. No chibi or big-eyed anime look, no blur, no smooth gradients, no photorealism, no text, no watermark.
```
