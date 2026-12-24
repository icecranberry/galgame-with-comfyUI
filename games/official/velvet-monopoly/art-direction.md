# 蜜糖环岛：桃色大富翁

棋盘是一座在午后云海上营业的微缩游乐园。玩家沿奶油白步道移动，桃粉、天蓝、柠檬黄和薰衣紫四区建在同一片草地上，从外侧庭院沿花砖小径可步入环形赛道。草缘下是向内收束的岩层，植被与水流沿着岩壁向下延伸。中央公园保留圆石掷骰台和喷泉。

购地后，桃粉街的花瓣屋顶会长出侧翼温室与花冠阁楼，蓝街的海滨圆窗小站会扩建条纹灯塔和码头副楼。柠檬街的糖霜店逐层叠起蛋糕，并添上拱形橱窗。紫街的小剧院会打开帷幕，增加尖顶包厢与弯月招牌。低层建筑的地主头像在庭院立牌上，三级地标将头像升上屋顶旗。

## 游戏画面

- 游戏大厅使用横幅主视觉与透明标题字标。右方保留城堡、摩天轮、游园街区和骰子，左方便于排入开局内容。
- 棋局使用无标题的青蓝天空。云层留在外围，步道、住宅、公园、棋子和骰子由 Three.js 绘制。四席使用蓝、粉、紫、绿的厚底座和奶油色圆形头像框，脚边保留四颗配饰指示灯。
- 卡片图形使用珊瑚粉、薄荷绿、奶油黄和清楚的轮廓。动态名称、账单、对话与按钮文字由游戏排版。纪念图在明亮的嘉年华颁奖台中呈现，配套画框保留透明内窗。

## 棋局立绘

四阶段立绘从开局时的默认外观推导。沿用角色形象的英文自然语言格式，每段以角色卡原有的 `Name \(Series\)` 开头，保留形态名及作品名。玩家使用 `The player`，无身份标签的角色不虚构作品。保留同一人的发型、五官、配饰和体型，只调整当前阶段的衣物、表情与动作。单人直立、双脚着地、全身入画，留纯白背景供抠图。

每人用一次 `low` 档请求编写四段描述，阶段和构图由程序确定。写入缓存和提交生图时都校验身份。立绘缓存 v3 按默认外观和身份复用，解锁进度仍归各自棋局。

## GPT Image 原稿与导出

界面的十一张原稿和三维场景的六张材质原稿均由内置 GPT Image 生成。界面成品位于 `web/assets/ui/`，场景材质位于 `web/assets/materials/`。

| 原稿标识 | 画面与构图要求 | 游戏资源 |
| --- | --- | --- |
| `40d85782-9dca-49e0-8418-fc6cd507c952` | 横幅封面，午后蓝天上浮着一座精细的彩色嘉年华玩具岛。重点建筑位于右侧，左侧留出完整天空 | `suite-cover.webp` |
| `12861b4e-a82f-4f6e-b69d-8fc6717f3cc7` | 开阔的碧蓝天空，奶白云朵与远方丘陵围在边缘，中心留给实时棋盘 | `carnival-sky.webp` |
| `98b0342f-cb01-483f-b01b-ba5872a95702` | 「蜜糖环岛」透明立体字标，蜜桃到蜂蜜色、青绿到湖蓝色糖果字，保留奶油轮廓、骰子与星芒。副标题「桃色大富翁」由页面排版 | `title-mark.png` |
| `97103a16-f395-4483-8e14-54dfd0b4c14a` | 糖果珐琅与手绘描线的六件玩具道具，三列二行依次为骰子、蝴蝶胸针、紫烟香炉、带钥匙的信封、拍立得相机和地契 | `card-dice.webp`、`card-brooch.webp`、`card-incense.webp`、`card-invite.webp`、`card-photo.webp`、`card-deed.webp` |
| `5ce10b1e-4722-4a5b-8388-a6f04c616f73` | 俯视圆形实体骰钮，两颗白骰嵌在粉色面板上，奶油裱花与黄色星星围边 | `roll-dice-medallion.png` |
| `b41575ef-7278-47cc-bcd2-e5da8421d16f` | 竖版奶油色道具卡底，细金线沿圆角包边，四角点缀小星芒，中央留给道具与文字 | `velvet-card-frame.png` |
| `ea4228ba-3115-4795-80d0-fd74812ae5be` | 横向票券式契约面板，粉彩波浪花边与小星点，正文区域保持浅色稳定 | `contract-panel-bg.png` |
| `87bd68ff-68fb-4d67-82e2-8fa75413029e` | 二行二列的透明状态图标。按阅读顺序为针织外套、爱心、蝴蝶结和感叹号提示票 | `attire-shame-icons.png` |
| `9fdb366b-cbbb-40a3-92d0-7eabb11702da` | 薄荷与粉色的立体即时相机贴纸，前方吐出彩虹风景相片 | `steal-photo-stamp.png` |
| `6e1e1ab4-546c-445c-97ee-35606e0c9524` | 宽幅嘉年华纪念画框，细金边镶彩带、星形装饰；中央开窗透出纪念照 | `finale-cg-frame.png` |
| `6eafc20c-3547-4288-a6bb-5586db25e330` | 午后颁奖台，宝石爱心奖杯、鎏金钥匙、契约和飞舞的彩纸在前景，远处可见嘉年华 | `finale-suite.webp` |

### 三维材质

| 原稿标识 | 纹理用途 | 成品 |
| --- | --- | --- |
| `f5d24753-fa02-4a00-ace6-f55cdcd34008` | 含三叶草、细草叶和零星小花的双色草坪 | `grass.webp` |
| `3d407754-1313-4246-b7a7-7c3ea36320b4` | 横向延展的陶土与浅岩层，层间有冷灰夹石 | `cliff.webp` |
| `8bf1ba9d-d9a0-47a7-a9c9-1386ea7dcb71` | 扇形拼接的暖色花砖和鹅卵石 | `pavers.webp` |
| `1519d089-df23-4209-8e9d-83e78b9d6db9` | 错列的鱼鳞釉瓦，底色浅暖，随街区染色 | `roof.webp` |
| `e7787bca-4632-4c0c-8e6a-32ae4140895b` | 奶杏色石膏，细笔触与零星露砖 | `plaster.webp` |
| `7875b022-ce3e-4ee1-b578-8fa45a6fb456` | 带横楣、拱窗、暖光玻璃和盆栽窗台的完整门面 | `windows.webp` |

## 素材处理

头像使用玩家和角色自己的图片，缺图时显示姓名首字。六件道具各自裁到主体边缘，再按统一占比放入透明方形画布。状态图集同样逐格居中后合回 2×2 图集。标题与骰钮收掉多余的透明边缘，骰钮主体在正方形触区内居中。

导出用原始 Alpha 区分主体、边缘和透明区。对半透明边缘上的近白像素，用邻近实体像素修正底色，保留骰钮裱花、浅色外框与字标内的奶油高光。封面、天空、结算插画使用 WebP，字标、面板与框体使用带 Alpha 的 PNG。封面底图沿用原稿。六张场景纹理以 768 × 768 的不透明 WebP 导出，统一嵌入三维场景包，让宿主沙箱和本地试玩使用相同的画面。

<details>
<summary>本次字标与材质的 GPT Image 提示词</summary>

**字标**

Use case: text-localization. Reference image is an edit target for a Chinese board game logo. Replace all four original Chinese characters with these four exact Simplified Chinese characters in the exact written order: 蜜糖环岛. 字形务必规范：蜜（宀必虫）、糖（米唐）、环（王不）、岛（简体岛）。One horizontal logo only. Match the illustrated reference: raised rounded but clearly legible Chinese dimensional letters, the first two coral-to-honey-gold, next two turquoise-to-aqua, ivory sticker contour, dark petrol extruded sides and polished candy highlights. Preserve the two creamy red-pip dice and one tiny sparkle perched at upper right. Keep well-defined open counters inside the glyphs, carefully differentiated strokes, completely legible at 220px. Four glyphs all on one line; absolutely no subtitles, no English, no punctuation, no old lettering. All four characters fully visible with modest transparent margin. Genuine RGBA transparent PNG, only logo artwork. No white rectangular matte, checker pattern, cast backdrop or ground. Flat front view.

**材质的共用要求**

Use case: stylized-concept. Production high-definition square game surface art for a premium cheerful hand-painted Japanese toy-town real estate board game. Hand-painted gouache and enamel miniature art direction, believable close-view brushwork and immediately legible from far away. A flat material albedo texture, completely full bleed. Orthographic, even neutral illumination, no directional cast shadows or photoreal grunge. No text, lettering, map view, labels, borders, watermarks or UI.

**grass**

Top-down repeating swatch of hand-painted miniature grass for the island lawn. Rich garden-green, celadon and a few viridian clover tufts, small painterly curved blades, sparse tiny leaf and flower specks. About 16 small clusters per edge, quiet tiny surface variation, no large flowers or bare dirt. Continuous lawn all the way to edges. Usable as an organic ground albedo.

**cliff**

Side-on continuous handpainted terracotta sandstone cliff strata, layered warm peach ochre, toasted biscuit tawny clay, sienna crevices, some larger cool slate insets; long gently meandering horizontal geological strata with soft chiseled facets from a lovingly hand carved toy. Twelve or more stretched out strata across the height, natural rather than rigid brickwork. No horizon top, grass or sky. Usable as a horizontal wrapping vertical rock wall albedo.

**pavers**

Overhead full-bleed handpainted field of warmly shaded ivory limestone pavers and round little cobblestones interlocking in sweeping arced fan patterns. Honey beige joint, cream ochre stone faces, soft pale rose and light green accent stones occasionally. Tightly fitted, hand brushed, tiny bevel line on a few edges. A square field of stone only; NO standalone path bordered by grass. About 16 stones across, elegant organic repeating pavement for shop lanes and a fountain paving.

**roof**

Straight-on orthographic repeating 2D swatch of overlapping glazed scallop/fish-scale toy roof tiles, six to nine rows of soft rounded overlapping scales, alternating offset, fine handpainted edge highlights and slim shadow lip. Desaturated light warm pale biscuit-pearl with blush edges (for runtime color tinting). Polished painted ceramic miniature, fill frame. No building, ridgeline or sky, useful as warm-neutral albedo for dyeing peach, sky blue, lemon and lavender.

**plaster**

Straight-on full-frame hand-painted confectionery stucco and fine ceramic plaster wall surface, warm ivory with a drop of peach, soft stipple and sparse exposed warm biscuit brick strokes organized into organic small clusters. The stone clusters occupy less than 12 percent of area, wide quiet stretches for painted shop walls. Delicate brush marks, low contrast and subtle midtone separation, no windows, doors, framing or rendered building. Tileable tintable wall albedo.

**windows**

One single ornate FRONT FACING toy shop display-window DECAL for the center of a miniature shop facade. Centered luminous arched window with warm amber glass, turquoise and warm cream wooden mullions, dark bluish inner reveals, a curved upper transom, a carved sill with exactly two tiny green leaf pots and warm bronze hardware. Perfectly straight orthographic architectural elevation on a completely plain seamless warm ivory rectangular plaster surround, window plus sill fills central 87% of square. Distinct silhouettes, calm large color blocks in real architectural detail. No letters, figures or shop sign. Edge all ivory plaster, avoid heavy exterior shadows. Intended as one centered full 0..1 UV graphic, not a sheet.

除窗贴外，材质提示均追加 `Match all four edges seamlessly for repeated tiling in a game, without obvious grid seams.`

</details>
