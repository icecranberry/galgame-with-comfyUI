# 人生重开模拟器音频署名

## 场景配乐

四首原曲均由 Kevin MacLeod（Incompetech）创作，以 [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) 授权。本游戏使用 FFmpeg 截取乐段，将末尾与开头交叉混合，调整响度，导出为无内嵌封面的 128 kb/s MP3。

| 游戏文件 | 原曲与授权页 | 游戏内循环时长 |
| --- | --- | --- |
| bgm/shrine.mp3 | [Heartwarming](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100207) | 46.83 秒 |
| bgm/journey.mp3 | [Carefree](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400037) | 80 秒 |
| bgm/crisis.mp3 | [Nerves](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100698) | 56.89 秒 |
| bgm/epilogue.mp3 | [Reminiscing](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100097) | 71.11 秒 |

## 环境音与拟音

原素材按 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 发布。桧木室的雨声由 Kresiek The Furry 录制，取自《跑团模拟器》已加工的 25 秒循环，再经高低通滤波与响度调整转为 OGG Vorbis。[AMB Rain Loop 2](https://opengameart.org/content/amb-rain-loop-2)

拟音使用 Kenney 的录音。摇签中的两次骰碰取自《跑团模拟器》对 Casino Audio 的剪辑，全部拟音经 FFmpeg 转为单声道 OGG Vorbis。[Interface Sounds](https://kenney.nl/assets/interface-sounds) · [Casino Audio](https://kenney.nl/assets/casino-audio)

| 游戏文件 | 原素材 | 加工 |
| --- | --- | --- |
| ambience/shrine_room.ogg | AMB Rain Loop 2 | 压低雨声高频，保留室内听感 |
| sfx/shaker_rattle.ogg | drop_001、drop_002、drop_003、dice-throw-1、dice-throw-3 | 五层错峰短碰撞，衰减尾响 |
| sfx/wood_clack.ogg | drop_002、drop_001 | 双击叠合、降调、滤波 |
| sfx/paper_flip.ogg | scratch_001、scroll_001 | 摩擦叠合、裁切、淡出 |
| sfx/weight_drop.ogg | glass_001 | 降调、保留铜盘般的尾响 |
| sfx/gold_chime.ogg | confirmation_004 | 过滤极高低频 |
| sfx/year_tick.ogg | tick_001、switch_004 | 叠合柔化高频，缩短机械尾音 |
| sfx/crisis_hit.ogg | bong_001、error_004 | 叠合、降调，突出低频 |
| sfx/milestone.ogg | confirmation_002 | 限制频带、调整响度 |
| sfx/shutter.ogg | click_003、switch_001 | 错峰混合触点及机械回弹，截短尾响 |
| sfx/stamp.ogg | bong_001 | 降调、低通，缩短落章尾音 |
| sfx/coin.ogg | glass_004 | 去低频、保留清脆尾音 |
