# SEIG Vibe Lab2 - 网页小游戏合集

本项目包含两个基于原生 HTML5 + CSS3 + JavaScript 开发的网页小游戏，无需任何第三方依赖，直接在浏览器中打开即可运行。

## 项目结构

```
lab2/
└── game/
    ├── game/          # 贪吃蛇游戏
    │   ├── index.html
    │   ├── style.css
    │   └── game.js
    └── gobang/        # 五子棋游戏
        ├── index.html
        ├── style.css
        └── gobang.js
```

## 游戏介绍

### 1. 贪吃蛇游戏

经典的贪吃蛇游戏，使用 HTML5 Canvas 绘制。

**功能特性：**
- 方向键 / WASD 双模式控制
- 实时分数与最高分统计（本地存储持久化）
- 暂停 / 继续功能
- 游戏结束自动判定（撞墙 / 撞自身）
- 精美渐变 UI 界面

**运行方式：** 在浏览器中打开 `game/game/index.html`

---

### 2. 五子棋游戏

标准 15×15 五子棋对弈游戏，支持双人对战。

**功能特性：**
- 15×15 标准棋盘，Canvas 绘制，含星位标记
- 鼠标点击落子，黑白交替
- 横、竖、斜四方向五子连珠自动判定
- 悔棋功能（可逐步撤销）
- 暂停 / 继续 / 重新开始
- 双方胜场统计
- 响应式设计，适配移动端

**运行方式：** 在浏览器中打开 `game/gobang/index.html`

## 技术栈

| 技术 | 说明 |
|------|------|
| HTML5 Canvas | 棋盘与游戏画面绘制 |
| CSS3 | 界面美化、渐变、动画、响应式布局 |
| 原生 JavaScript | 游戏逻辑、事件处理、状态管理 |

## 快速开始

1. 克隆仓库：
   ```bash
   git clone https://gitee.com/blindst/seig-vibe-lab2.git
   ```
2. 用浏览器打开对应游戏的 `index.html` 即可开始游戏。
