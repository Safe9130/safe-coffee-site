# 發布上線指南（GitHub + Vercel）

把 SAFE Coffee 豆單網站放到網路上、拿到可分享給客人的網址。
**本機不需安裝 Node**，build 在 Vercel 雲端進行。

## 需要的帳號（都有免費方案）
- GitHub：https://github.com  （放程式碼）
- Vercel：https://vercel.com  （自動 build + 部署，用 GitHub 登入最方便）

---

## Step 1 — 在 GitHub 建立空 repo
1. 登入 GitHub → 右上「+」→ **New repository**
2. Repository name 填 `safe-coffee`（或你喜歡的名字）
3. **不要**勾選 Add README / .gitignore / license（保持空的）
4. 按 **Create repository**，複製它給的網址（像 `https://github.com/你的帳號/safe-coffee.git`）

## Step 2 — 把專案推上去
在 `safe-coffee-site` 資料夾開終端機，執行（把網址換成你的）：

```bash
git remote add origin https://github.com/你的帳號/safe-coffee.git
git push -u origin main
```

> 第一次 push 會要求登入 GitHub（Windows 會跳出瀏覽器授權，照著點即可）。
> 之後每次更新只要 `git push`。

## Step 3 — 用 Vercel 部署
1. 到 https://vercel.com → **用 GitHub 登入**
2. **Add New… → Project** → 選剛剛的 `safe-coffee` repo → **Import**
3. Vercel 會自動偵測是 **Vite**（Build: `npm run build`、Output: `dist`），不用改設定
4. 按 **Deploy**，等 1～2 分鐘
5. 完成後得到網址，例如 `https://safe-coffee.vercel.app`

> 想要更好記的網址：Vercel 專案 → Settings → Domains 可改子網域名稱。

## Step 4 — 分享給客人
- 直接把網址傳給客人，或做成 QR code 印在包裝／名片／店內。
- 手機、電腦都能看（已做響應式，手機優先）。

---

## 之後要更新豆單／設計
1. 改 `src/App.jsx` 的 `BEANS`（價格、品項、風味）或設計
2. 執行：
   ```bash
   git add -A
   git commit -m "資料: 更新豆單"
   git push
   ```
3. Vercel 偵測到 push 會**自動重新部署**，網址不變。

## （選用）綁定自己的網域
買一個網域後，到 Vercel 專案 → Settings → Domains 加入，依指示設定 DNS 即可。
