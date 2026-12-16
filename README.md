# Starglade · 简体中文版

Starglade 简体中文版，一款支持中英文切换的 5v5 MOBA 网页游戏。

你可以从 200 名英雄中选择一位，与四名电脑队友一起攻破对方的星仪。对局在本机运行，支持键鼠和触屏。

[玩法与操作](./starglade-astra/README.md) · [English guide](./starglade-astra/README.md#english) · [原版游戏](https://kevintngo.github.io/starglade-astra/)

![中文版选人界面，展示索拉的技能、地图选择和电脑难度](./docs/hero-select-zh.jpg)

本项目基于 Starglade 的浏览器发行版制作，保留英文界面和原版配音。简体中文覆盖菜单、对局提示、商店、计分板、200 名英雄、400 套主题皮肤和 800 个技能。选人时可直接输入中文或英文名称，例如「塔薇」或 Tavi。

## 本地运行

在仓库根目录执行以下命令，无需安装前端依赖或构建游戏。

```sh
python3 -m http.server 8137 --bind 127.0.0.1 --directory starglade-astra
```

使用支持 WebGL 2 的浏览器打开 [简体中文版](http://127.0.0.1:8137/?lang=zh-CN) 或 [英文版](http://127.0.0.1:8137/?lang=en)。从主页顶部的地球按钮切换语言时，浏览器会记住你的选择。切换语言会刷新页面，请先结束当前对局。

要离线游玩，请在「设置 → 画面 → 离线游玩」中点击「保存」，等待显示「已保存」。

## 部署到 GitHub Pages

1. 将整个仓库推送至 GitHub，保留根目录的 `index.html`、`.nojekyll` 和 `starglade-astra/`。
2. 打开仓库的 **Settings → Pages**，选择 **Deploy from a branch**，将发布来源设为 **main** 和 **/ (root)**，然后保存。详见 [GitHub Pages 发布设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
3. 打开 Pages 提供的站点地址。根入口会跳转到游戏目录，并保留 `?lang=zh-CN` 或 `?lang=en` 等参数。

如果使用其他静态托管服务，也可以直接将 `starglade-astra/` 设为站点根目录。

## 维护翻译

译文集中在 [i18n](./starglade-astra/i18n/) 目录中。界面文案见 [messages.js](./starglade-astra/i18n/messages.js)，英雄和皮肤名称见 [pilots.js](./starglade-astra/i18n/pilots.js)，技能与英雄说明见 [descriptions.js](./starglade-astra/i18n/descriptions.js)。

修改运行文件后，用 Node.js 22 或更高版本更新离线清单并验证。请将更新后的 `sw.js` 和 `site-index.json` 一起提交。

```sh
node starglade-astra/scripts/refresh-cache.mjs
node starglade-astra/scripts/check-i18n.mjs
```

## 来源与致谢

原作来自 [kevintngo / starglade-astra](https://github.com/kevintngo/starglade-astra)。本仓库提供基于浏览器发行版的中文本地化。原版游戏、音乐、配音及美术的权利归各自权利人所有。

[第三方组件声明](./starglade-astra/third-party.txt) · [Source Sans 3 字体许可](./starglade-astra/art/deck/fonts/source-sans-3-OFL.txt) · [Spectral 字体许可](./starglade-astra/art/deck/fonts/spectral-OFL.txt)
