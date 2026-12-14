<div align="center">

<img src="docs/assets/banner.svg" alt="ala — Finding Chance in Structure" width="100%" />

<br />
<br />

[![React](https://img.shields.io/badge/React-19-181C24?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-181C24?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-181C24?style=flat-square&logo=vite&logoColor=646CFF)](https://vite.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-181C24?style=flat-square&logo=framer&logoColor=FFFFFF)](https://www.framer.com/motion/)
[![Phosphor Icons](https://img.shields.io/badge/Phosphor_Icons-2.1-181C24?style=flat-square)](https://phosphoricons.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-1B73E8?style=flat-square)](LICENSE)

<h3>
  <strong>Finding Chance in Structure · 在结构中发现偶然</strong>
</h3>

<p>
  <strong>ala</strong> 是一款采用 <strong>macOS CorelDRAW 亮白制图工作台架构</strong> 的本地优先生成式版式与海报工作室。<br />
  将瑞士网格、数学曲线、照片显著性避让、原生中文竖排与「5 维基因锁抽卡」融为一体，让每一次 <code>Space</code> 都在秩序中生长出意料之外的高级版面。
</p>

<p>
  <a href="#-视觉预览">视觉预览</a> ·
  <a href="#-为什么做-ala">设计哲学</a> ·
  <a href="#-核心能力">核心能力</a> ·
  <a href="#-架构设计">架构设计</a> ·
  <a href="#-快速开始">快速开始</a> ·
  <a href="#-快捷键一览">快捷键</a> ·
  <a href="#-路线图">路线图</a>
</p>

<br />

<img src="docs/assets/hero-workspace.png" alt="ala Daylight CorelDRAW Workspace" width="100%" />

</div>

---

## 为什么做 `ala`？

传统设计工具让人从一片空白画布开始反复试错；而常见的 AI / 随机模板工具往往只能「全盘重抽」——配色绝了但版式不对，再点一次一切归零。

**`ala` 提出「可控的偶然（Lock & Mutate）」**：用数学与瑞士网格兜住审美的下限，用 5 维基因锁把控制权交还给设计师，用多宫格印样与基因杂交加速直觉筛选。

| 维度 | 传统模板工具 | 盲抽式随机生成器 | **ala 生成式工作室** |
| :--- | :--- | :--- | :--- |
| **构图自由度** | 固定死板，换文案就崩 | 随机乱拼，极易遮挡重叠 | **BSP 递归黄金分割 + 碰撞避让 + Photo Guard** |
| **迭代可控性** | 手动逐个元素拖改 | 点一次全盘重置 | **5 维基因锁（骨架 / 配色 / 字体 / 图片 / 文案）** |
| **筛选效率** | 单张逐一微调 | 一次只看 1 张 | **`1× / 4× / 9×` 联系表印样 + 底部收藏页与基因杂交** |
| **中文排版体验** | 西文逻辑硬套，常断行 | 缺少中式构图气质 | **32 套中文混合预设 + 原生 `Vertical CJK` 竖排 + 朱印** |
| **真实交稿能力** | 导出单张，换比例重排 | 仅适合当灵感玩具 | **Campaign Kit 4 比例一键延展 + 本地商业字体导入 + 2× PNG / SVG** |

---

## 视觉预览

<table>
  <tr>
    <td width="50%">
      <img src="docs/assets/focus-drafting.png" alt="Full-Canvas Daylight Drafting Mode" width="100%" />
      <p align="center"><strong>全画布亮白制图视野</strong><br />收起右侧 <code>检查器</code>，纯白画板 + 左侧精简工具栏 + 最右侧 CDR 标志性竖排色板条，点选色块秒级换色。</p>
    </td>
    <td width="50%">
      <img src="docs/assets/contact-sheet.png" alt="4-Up Contact Sheet Multi-Draw" width="100%" />
      <p align="center"><strong>4× / 9× 联系表多抽模式</strong><br />遵循当前基因锁一次生成多组同源变体，像摄影师挑底片一样一眼锁定最佳构图，点击直接放大精修。</p>
    </td>
  </tr>
  <tr>
    <td colspan="2">
      <img src="docs/assets/campaign-kit.png" alt="Campaign Kit Adaptive Multi-Ratio Export" width="100%" />
      <p align="center"><strong>Campaign Kit · 一键全尺寸自适应延展</strong><br />锁定同一 Seed DNA（配色、字体、结构语言），同屏实时预览并批量导出 <code>3:4</code> 海报、<code>9:16</code> 竖屏、<code>1:1</code> 方图、<code>16:9</code> 横幅全套 2× 高清 PNG。</p>
    </td>
  </tr>
</table>

---

## 核心能力

### 1. macOS CorelDRAW 亮白专业工作台
- **双层桌面工具栏**：顶部为 `文件 / 编辑 / 版式 / 文字 / 视图` 菜单栏与居中文档名；下方为 **上图下文标准图标栏**（`缩放`、`查看模式`、`ala. 抽卡`、`换字`、`解锁字`、`竖排`、`正交 / 非正交 / 数学曲线`、`切片 / 实验 / 避让 / 标尺`、`多尺寸`、`导出`、`检查器`）+ **CDR 属性栏**（画板比例、`W × H` 像素读数、纵横一键翻转、内联基因锁）。
- **最右侧竖排色板条（`CdrColorStrip`）**：紧贴窗口右缘常驻，顶部「无底色 `⊘`」+ 14 枚画廊色盘 + 5 枚当前照片主色 + 自定义取色器，点一下即刻换色。
- **底部页面标签栏**：还原 `< 1 的 1 > + [页 1] [★ 收藏页]` 交互，支持将心仪版式存为独立收藏页，并支持一键 **基因杂交（Remix）**（提取收藏页的骨架 × 当前配色与字体）。
- **可折叠 4 页签检查器**：采用去卡片化的 1px 细线 Cockpit 布局，划分为 `Presets`、`Layers`（11 层眼睛开关图层栈）、`Type`、`Color` 四个专业面板。

### 2. 「在结构中发现偶然」生成式空间引擎
- **3 种几何构造模式**：
  - `Orthogonal`：瑞士正交模数网格 + 黄金分割 BSP 递归分区。
  - `Non-orthogonal`：非正交斜轴、错位浮层与磨砂内嵌画框。
  - `Math curve`：黄金同心圆弧、切线轨道、二次贝塞尔扫掠线与点阵肌理。
- **Photo Guard（6×6 显著性视觉避让）**：对内置艺术底图或拖入的本地照片实时计算 6×6 边缘复杂度与亮度热力图，优先把主标题排布到最安静的区域；当文字大面积落于高纹理区时，自动补充自适应可读性护底与极性反白。
- **Random Slice 建筑切片**：将画面图像按网格切分为错位条带与灰度/原色拼接。
- **11 层独立控制**：`Title`、`Small`、`Dash`、`Decor`、`Graphics`（大字水印）、`Nodes`（十字锚点）、`Lines`、`Grid`、`Zones`、`Image`、`Base` 逐层可视化开关。

### 3. 72 套中英风格预设 · 原生中文竖排 · 本地商业字体
- 内置 **40 套英文编辑预设** + **32 套中文混合预设**，支持 `Save as` / `Update` 本地持久化自定义风格。
- **原生中文竖排（`Vertical CJK`）**：支持一键切换 `横排 / 竖排`，中式对联、日式书装、水墨题字预设自动启用右起竖排与传统朱红方圆印。
- **本地商业字体动态加载**：通过浏览器原生 `FontFace API` 导入本地 `.ttf / .otf / .woff / .woff2` 字体，实时用于 `Display / Support / Meta` 三角色并支持 2× PNG 无损导出。
- **画布直接编辑（`Unlock text`）**：8 控点蓝色虚线框支持点击改字、自由拖拽坐标、左右拖动调节换行宽度。

### 4. 本地优先 · 生产级导出与分享
- **零后端、100% 本地运行**：内置 6 套离线程式化 Canvas 艺术底图，支持拖拽任意本地图片直接上画布并自动量化提取 5 个主色；无外链跨域污染风险。
- **高分导出**：一键导出 **2× 高清 PNG**、**Vector SVG** 以及 **Campaign Kit 4 比例批量 PNG**。
- **Seed 链接分享**：点击 `分享` 将完整版式基因编码至 URL Hash，打开链接即可 1:1 复现当前画板。

---

## 架构设计

```mermaid
flowchart LR
    A["State + 5 Gene Locks"] --> B["Mulberry32 Seeded PRNG"]
    I["Artwork / Local Photo"] --> S["6×6 Saliency & Color Extractor"]
    S --> C["Layout Engine (BSP / Curves / Vertical CJK)"]
    B --> C
    C --> D["PosterSurface (Single / 4× / 9× / Kit)"]
    D --> E["Inline Text Editor (8-Handle BBox)"]
    D --> F["Canvas 2× PNG & Vector SVG Exporter"]
```

---

## 快速开始

### 环境要求
- Node.js `>= 18`
- npm `>= 9`

### 本地运行

```bash
# 1. 克隆仓库
git clone https://github.com/Juleeeke/autolayout.git ala
cd ala

# 2. 安装依赖
npm install

# 3. 启动本地开发服务器
npm run dev
```

打开浏览器访问 `http://127.0.0.1:5173/` 即可开始创作。

### 生产构建

```bash
npm run build
npm run preview
```

---

## 快捷键一览

| 分类 | 快捷键 | 功能说明 |
| :--- | :--- | :--- |
| **抽卡与进化** | `Space` | 触发 `ala.` 抽卡（严格遵循已锁定的基因维度） |
| | `S` | `Shake` 仅重组字体搭配、字重与间距节奏 |
| | `⌘Z` / `⇧⌘Z` | 撤销 / 重做抽卡历史（最多保留 40 步） |
| | `K` | 将当前版式收藏到底部页面栏（支持杂交 Remix） |
| **视图与画布** | `1` / `2` / `3` | 切换 `1×` 单页 / `4×` 四宫格 / `9×` 九宫格 |
| | `R` | 显示 / 隐藏水平与垂直像素标尺 |
| **专业工具坞** | `V` | 解锁 / 锁定画布直接编辑与拖拽 |
| | `T` | 切换字符面板并进入文字编辑 |
| | `G` / `C` / `I` | 切换网格图层 / 随机切片刀 / 置入图片 |
| | `X` / `P` | 开关实验模式 / 开关照片视觉避让 |
| **导出** | `E` | 一键导出当前画板 2× 高清 PNG |

---

## 目录结构

```text
ala/
├── docs/assets/                  # README 矢量头图与高清实机展示图
├── .agents/skills/               # 内置 design-taste-frontend 审美规范
├── src/
│   ├── components/
│   │   ├── MenuBar.tsx           # macOS 标题栏、中文下拉菜单与文档标题
│   │   ├── TopToolbar.tsx        # CorelDRAW 双层标准图标栏 + 属性栏
│   │   ├── LeftToolDock.tsx      # 左侧精简工具坞与前/背景叠色块
│   │   ├── PosterCanvas.tsx      # 可复用 PosterSurface、像素标尺与 8 控点内联编辑
│   │   ├── SidebarInspector.tsx  # 可折叠 4 页签检查器（Presets / Layers / Type / Color）
│   │   ├── CdrColorStrip.tsx     # 最右侧 CorelDRAW 标志性竖排色板条
│   │   ├── ContactSheetGrid.tsx  # 4× / 9× 瀑布错帧联系表多抽网格
│   │   ├── SavedBoardTray.tsx    # 底部 CorelDRAW 页面标签栏（收藏与杂交）
│   │   ├── CampaignKitModal.tsx  # 4 比例自适应延展与批量导出弹窗
│   │   ├── ImagePickerModal.tsx  # 内置艺术底图库与本地图片上传
│   │   └── MotionPrimitives.tsx  # Framer Motion 磁吸 ala. 按键与液态玻璃灵动岛
│   ├── engine/
│   │   └── layoutEngine.ts       # BSP 递归网格、数学曲线、Photo Guard、竖排与碰撞引擎
│   ├── data/
│   │   └── presets.ts            # 72 套中英风格预设、字体目录与多套文案库
│   ├── utils/
│   │   ├── artworks.ts           # 6 套离线程式化 Canvas 艺术底图
│   │   ├── color.ts              # 14 套画廊色盘与图像主色量化提取
│   │   ├── saliency.ts           # 6×6 边缘复杂度与亮度显著性分析器
│   │   ├── fontLoader.ts         # 本地字体 FontFace API 加载器
│   │   ├── shareLink.ts          # URL Hash Seed 编解码
│   │   ├── exporter.ts           # 2× 高清 PNG（含竖排）& Vector SVG 导出器
│   │   └── prng.ts               # Mulberry32 确定性伪随机数生成器
│   └── types/
│       └── autolayout.ts         # 完整 TypeScript 类型定义
├── LICENSE                       # MIT License
└── package.json
```

---

## 路线图

- [x] **v1.0** — CorelDRAW 亮白桌面工作台、5 维基因锁、72 套中英预设、`1×/4×/9×` 联系表、Photo Guard 视觉避让、原生中文竖排、本地字体导入、Campaign Kit 多尺寸导出、Seed 链接分享
- [ ] **v1.1** — 动态版式抽卡（Kinetic `ala.`）：曲线文字呼吸与入场编排，支持导出 MP4 / GIF / WebM
- [ ] **v1.2** — Figma / Illustrator 分组可再编辑矢量 SVG 与印刷出血线 PDF 导出
- [ ] **v1.3** — AI 语义情绪驱动（输入一句主题自动匹配文案、配色、字体与网格张力）

---

## License

基于 [MIT License](LICENSE) 开源。欢迎 Star、Fork 与二次创作。
