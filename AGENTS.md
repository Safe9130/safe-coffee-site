# SAFE Coffee — 咖啡豆單網站 · 共用規格（AGENTS）

> 這份 `AGENTS.md` 是 **Claude Code 與 Codex 共用的權威文件**。兩個 AI 都以此為準。
> 修改專案前請先讀完本檔。`CLAUDE.md` 只是指向本檔的入口，內容以本檔為主。

## 協作規則（重要）

- **同一時間只有一個 AI 在改**：使用者會分開下指令，不會讓 Claude 和 Codex 同時動工。
- **每次動工前先 `git status` / `git log --oneline -5`**：確認上一個 AI 留下的狀態，接續而非覆蓋。
- **每完成一個段落就 commit**：commit message 用繁體中文，格式 `類型: 說明`
  （類型如 `設計`、`資料`、`修正`、`文件`、`功能`）。這樣另一個 AI 能從 git log 看懂進度。
- **不要動到別人未 commit 的變更**；如發現有未 commit 的檔案，先向使用者確認。
- **改動範圍要克制**：只改被交辦的部分，保持既有設計一致性（見下方「設計規範」）。

## 專案背景

**SAFE Coffee** 咖啡豆品牌的線上豆單網站（純展示，尚無下單功能）。
商品規格：**半磅熟豆（227g）** 與 **耳掛包（8 包入）** 兩種，價格格式為「半磅 / 耳掛」。

## 技術棧

- **框架**：React 18 + Vite 5（JSX 自動 runtime，元件內不需 `import React`）
- **樣式**：以 inline style 為主，設計 token 集中在 `src/App.jsx` 的 `C`（顏色）與 `F`（字體）兩個物件；
  少量響應式（媒體查詢）放在 `src/index.css`。
- **字體**（Google Fonts，`index.html` 載入）：
  - `Fredoka` — 英文大標題與價格數字（圓潤、有手感）
  - `Noto Sans TC` — 中文品名、分區標題（粗黑體）
  - `Noto Serif TC` — 中文描述、風味（溫暖襯線）
  - `DM Mono` — 產地、英文小標籤
- **部署**：Vercel（連結 GitHub 自動 build；本機不需安裝 Node 也能部署）

## 設計規範（維持一致性）

風格定調：**貼近品牌實體 PDF 豆單** —— 米白紙感 + 森林綠裝飾雙框 + 藝術裝飾（Art-Deco）角飾 + 紅色價格。

顏色 token（`src/App.jsx` 的 `C`）：

| token | 值 | 用途 |
|---|---|---|
| `paper` | `#F4EDDF` | 米白紙背景 |
| `ink` | `#2B2A22` | 品名墨黑 |
| `green` | `#3A5A40` | 森林綠主色（框線、分區） |
| `greenDk` | `#2E4636` | 外框深綠底 |
| `red` | `#C0442E` | 磚紅價格 |
| `gold` | `#B8922A` | 編號、金色點綴 |

處理法標籤顏色（`PROCESS_COLORS`）：日曬 `#c45c3a`、厭氧 `#7B4EA6`、水洗 `#3A5A40`、酵母 `#B8922A`。

其他規則：
- **Logo**：單色向量（`Logo` 元件，內嵌 SVG）——「SAFE COFFEE」字樣 + 3 顆咖啡豆，走簡潔風、可黑白列印。
  網頁用森林綠（`color={C.green}`）。字體用 Arial 系統字（各平台都有、標籤機列印清楚）。
  改 logo 造型時同步 `Logo` 元件、`assets/safe-coffee-logo.svg` 與 `preview/preview.html` 的 `makeLogo`。
- 米白卡片用森林綠「雙框」（`border` + `box-shadow` 兩圈）＋四角 Art-Deco 角飾（`Corner` 元件）。
- 外框深綠底鋪淡淡的扇形 Art-Deco 紋理（`DECO_BG`）。
- 價格清楚標示「半磅 227g / 耳掛 8入」，數字用磚紅色，避免混淆。
- 介面文案以繁體中文為主。

## 咖啡豆資料 = 唯一真實來源

**所有豆子資料定義在 `src/App.jsx` 最上方的 `BEANS` 陣列**（欄位：`no / section / origin /
process / processType / name / flavors[] / halfLb / hangTag`）。
更新豆單內容（價格、品項、風味）**只改這個陣列**，畫面會自動套用。分區清單在 `SECTIONS`、
分區中英文標題在 `SECTION_META`。

目前為 **2026 V2，共 11 款**，分四區：藝妓 & 精品系列 / 日曬 & 特殊處理 / 水洗系列 / 肯亞 & 巴西。

## 專案結構

```
safe-coffee-site/
├── index.html          # 進入點，Google Fonts 載入
├── src/
│   ├── main.jsx        # React 進入點
│   ├── App.jsx         # 主程式：BEANS 資料 + 設計 token + Logo + 全部畫面
│   └── index.css       # 全域基礎樣式 + 響應式媒體查詢
├── assets/             # 品牌素材（logo）
│   ├── safe-coffee-logo.svg        # 向量 logo（單色，可換色/放大）
│   └── safe-coffee-logo-black.png  # 黑色透明底高解析 PNG（標籤機/貼紙用）
├── preview/
│   └── preview.html    # 免安裝靜態預覽（自足單檔；設計與 App.jsx 一致）
├── deploy/
│   └── index.html      # preview.html 的複本，供拖曳式靜態上傳（Netlify Drop 等）
│                       # 更新：cp preview/preview.html deploy/index.html
├── AGENTS.md           # ← 共用規格（本檔）
└── CLAUDE.md           # 指向本檔的入口
```

## 常用指令

```bash
npm install      # 安裝相依套件（第一次；需本機有 Node）
npm run dev      # 本地開發預覽
npm run build    # 打包正式版
```

> **注意**：目前開發機**尚未安裝 Node.js**，`npm` 指令在本機無法執行。
> 因此本專案提供 `preview/preview.html`：不需 Node，直接用瀏覽器開啟即可看到成品（也可列印）。
> 這是自足單檔（logo 為內嵌 SVG）。若改了 `App.jsx` 的設計，需同步更新 `preview/preview.html`。
> 正式站以 Vercel 雲端 build 為準。

## 待開發（下一步方向，非本次範圍）

- 下單功能（購物車、結帳表單：姓名 / 聯絡方式 / 取貨方式 / 備註）
- 後台訂單統計
- 串接 Google Sheets（Apps Script `doPost`/`doGet`）做跨裝置訂單儲存
- 付款：先不做線上金流，訂單送出後由經營者私訊聯繫
