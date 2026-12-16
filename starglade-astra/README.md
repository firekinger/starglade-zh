# Starglade

## 简体中文版

本地版本支持简体中文和英语。首次打开时，中文浏览器自动进入简体中文版，其他浏览器使用英文。点击主页顶部的地球按钮切换语言，浏览器会记住选择。切换语言会重新加载游戏，如果有暂停的对局，会先提示确认。

在 `starglade-astra` 目录中启动静态服务器。

```sh
python3 -m http.server 8137 --bind 127.0.0.1
```

打开 [简体中文版](http://127.0.0.1:8137/?lang=zh-CN) 或 [英文版](http://127.0.0.1:8137/?lang=en)。部署到其他地址时，也可以用 `?lang=zh-CN` 或 `?lang=en` 指定语言。游戏需要支持 WebGL 2 的浏览器。

点击「开始游戏」选择英雄，支持用中英文搜索英雄、称号和皮肤。切换星穹之境、帕尔玛酒店和头彩之城可预览不同造型。点击技能图标查看说明和动画，选好位置与电脑难度后点击「开始对局」。

| 操作 | 键盘和鼠标 | 触屏 |
| --- | --- | --- |
| 移动 | 右键点击地面 | 拖动左侧摇杆 |
| 攻击 | 右键点击目标 | 按住攻击键 |
| 施放技能 | 按住 Q、W、E 或 R 瞄准，松开施放 | 拖动技能瞄准，松开施放 |
| 回城 | 按 B 并保持静止 | 点击回城并保持静止 |
| 商店 | 按 P | 点击金币 |
| 暂停 | 按 Esc | 点击暂停键 |

在「设置 → 画面 → 离线游玩」中点击「保存」，完成后即可在同一浏览器中离线游玩两个语言版本。配音、音乐和场景美术沿用英文版。

### 翻译维护

`i18n/messages.js` 存放界面文案，`i18n/pilots.js` 存放英雄、皮肤和技能名称，`i18n/descriptions.js` 存放英雄与技能说明。修改游戏文件后，运行 `node scripts/refresh-cache.mjs` 更新离线文件校验值，再运行 `node scripts/check-i18n.mjs` 检查翻译与离线清单。

## English

[![Sola and Vesk clash above Aster Reach](./starglade.jpg)](https://kevintngo.github.io/starglade-astra/)

This browser release supports Simplified Chinese and English. Use the globe button on the title screen to switch languages. Voice recordings remain in English.

[Original Starglade release](https://kevintngo.github.io/starglade-astra/)

Choose one of 200 Pilots and fight across three arenas. Push three lanes, take down the pylons and break the enemy orrery. Each 5v5 match runs on your device with four allied bots and five opponents.

## Getting started

Open **Play** to browse 200 Pilots. Each position has 40 specialists. Search by name or outfit, filter by position, or turn the page with the arrows. On touchscreens you can also swipe across the portraits. Select an ability to see its animation and read how it works.

Switch between **Aster Reach**, **Hotel Palma**, and **Jackpot City** at the top of the Pilot screen. The arena changes the scenery and every Pilot’s outfit while keeping the same routes, rules, and stats. Choose a position and bot difficulty, then select **Start match**. The game supports desktop, portrait and landscape layouts in browsers with WebGL 2.

You can also change the setting under **Pause → Change Pilot**. Previewing another theme leaves your paused match intact. Your choice takes effect when you start a new match.

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | Right-click the ground | Drag the left stick |
| Attack | Right-click a target | Tap or aim the attack button |
| Cast | Hold Q, W, E or R, aim and release | Drag a skill and release |
| Shop | Press P | Tap your gold |
| Pause | Press Esc | Tap pause |

This repository hosts the browser release built with Three.js. The game plays music and voice lines after you interact with it. For offline play, use **Save** in the game settings.

[Third-party notices](./third-party.txt) · [Source Sans 3 license](./art/deck/fonts/source-sans-3-OFL.txt) · [Spectral license](./art/deck/fonts/spectral-OFL.txt)
