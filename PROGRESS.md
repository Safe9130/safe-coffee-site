# SAFE Coffee 豆單網站 — 進度報告

> 最後更新：2026-08-24

## 一句話總結

SAFE Coffee 2026 V2 咖啡豆單網站已**重新設計並正式上線**，可用網址／QR code 分享給客人；
專案同時建置成 Claude Code 與 Codex 可協作的 git 專案。

## 線上資訊

| 項目 | 連結 / 位置 |
|---|---|
| 🌐 正式網址（分享給客人） | https://safe-coffee-site.vercel.app/ |
| 📦 GitHub 程式碼 | https://github.com/Safe9130/safe-coffee-site |
| 📱 QR code | `assets/safe-coffee-qrcode.png`（掃描開啟上方網址） |
| 💻 本機專案 | `D:\AI\Safe_Coffee\safe-coffee-site` |

---

## 已完成項目

### 1. 豆單版面重新設計（貼近品牌實體 PDF 風格）
- 米白紙感底 + 森林綠 Art-Deco 裝飾雙框 + 四角古典角飾 + 深綠底扇形紋理
- 字體：Fredoka（英文大標／數字）、Noto Sans TC（粗黑品名）、Noto Serif TC（描述）、DM Mono（標籤）
- **內容／價格／品項完全未變**（11 款豆、四大分區，逐筆核對過）

### 2. 全新品牌 Logo
- 簡潔單色向量：「SAFE COFFEE」字樣 + 3 顆咖啡豆，字體清楚
- **可黑白列印、標籤機適用**
- 交付檔：
  - `assets/safe-coffee-logo.svg`（向量，可放大／換色）
  - `assets/safe-coffee-logo-black.png`（黑色透明底高解析 PNG）
- 網站的舊 1.3MB base64 圖已改為內嵌 SVG，載入更快

### 3. 價格顯示強化
- 半磅熟豆 = **磚紅色塊**、耳掛包 = **森林綠色塊**，用底色清楚區分
- 價格數字加大（手機約 28px）；頂端加「紅=半磅、綠=耳掛」色彩圖例

### 4. 字體與響應式
- 品名／分區標題／處理法標籤全面加大，改用 `clamp()` 手機電腦自動縮放
- **手機優先**排版，實測 375px 無破版；線上版已驗證正常

### 5. 發布上線
- git 專案 → 推上 GitHub（分支 `main`）→ Vercel 自動 build 部署
- 已產生 QR code 供實體分享（包裝／名片／店內）

### 6. Claude ⇄ Codex 協作環境
- `AGENTS.md`：兩邊共用的權威規格（Codex 主要讀這份）
- `CLAUDE.md`：指向 AGENTS.md 的入口 + Claude 專屬備註
- 規則：同一時間只有一個 AI 動工、動工前先看 git log、每段落用繁中 commit

---

## 技術重點（給接手的人）

- **框架**：React 18 + Vite 5，樣式以 inline style 為主
- **豆子資料唯一來源**：`src/App.jsx` 的 `BEANS` 陣列
- **設計 token**：同檔 `C`（顏色）/ `F`（字體）
- **本機無 Node.js**：`npm` 指令跑不動；要看成品用 `preview/preview.html`，正式站靠 Vercel 雲端 build
- **免安裝預覽**：`preview/preview.html`（自足單檔）；`deploy/index.html`（拖曳式上傳備援）

## 更新豆單流程（超簡單）

```bash
# 1. 改 src/App.jsx 的 BEANS（價格 / 品項 / 風味）
# 2. 送出
git add -A
git commit -m "資料: 更新豆單"
git push
# 3. Vercel 自動重新部署，網址與 QR code 不變
```

---

## 待辦 / 可選項目

- [ ] 用手機實掃 QR code 確認可正常開啟
- [ ] （選用）Vercel 子網域改成更好記的名字，或綁自己的品牌網域
- [ ] （選用）桌機版國旗顯示成「ET」的小調整（手機正常，僅 Windows 桌機）
- [ ] （未來）加入線上下單功能：購物車、結帳表單、後台訂單統計、串接 Google Sheets

## 版本記錄（git commit）

- `設計: 重製 2026 V2 豆單版面（貼近品牌實體 PDF 風格）`
- `設計: 新增 SAFE COFFEE 單色向量 logo 並更新到網頁`
- `設計: 價格改雙色塊區分、加大字體、手機優先響應式`
- `發布: 新增 deploy/index.html 供拖曳式靜態上傳`
- `文件: 新增 DEPLOY.md 發布上線指南`
- `素材: 新增網站 QR code`
