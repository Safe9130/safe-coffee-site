# SAFE Coffee — 咖啡豆單網站

> **本專案由 Claude Code 與 Codex 協作開發，共用規格集中在 [`AGENTS.md`](./AGENTS.md)。**
> 動工前請先讀 `AGENTS.md`（背景、技術棧、設計規範、豆子資料位置、協作規則都在那裡）。
> 本檔只保留 Claude 專屬備註，避免兩份文件內容重複而失同步。

## Claude 專屬備註

- 修改前先 `git status` 與 `git log --oneline -5`，接續 Codex 或先前的進度，別覆蓋未 commit 的變更。
- 完成一段落就 commit，訊息用繁體中文（見 `AGENTS.md` 的「協作規則」）。
- 開發機**沒有安裝 Node**，`npm` 指令跑不動；要「看成品」請用 `preview/preview.html`
  （瀏覽器直接開），或交由 Vercel 雲端 build。
- 豆單內容（價格 / 品項 / 風味）只改 `src/App.jsx` 的 `BEANS` 陣列；設計 token 在同檔的 `C` / `F`。
- Logo 是內嵌向量 SVG（`Logo` 元件），另存 `assets/safe-coffee-logo.svg` 與黑色 PNG 供標籤機列印；
  改 logo 造型時三處要同步：`Logo` 元件、`assets/` 的 SVG、`preview/preview.html` 的 `makeLogo`。
- 若動了 `App.jsx` 的版面設計，記得同步更新 `preview/preview.html`。
