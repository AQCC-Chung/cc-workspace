# CC Workspace — 未來待辦

## 📋 重構 & 架構
- [x] **封存 TasteMap／機票搜尋／MeetNote**（2026-12-12）— 只保留 FitTracker 與台股波段監控；舊版保存在 Git tag `archive/pre-slim-2026-12-12`
- [ ] **後端拆分 routers/models/services** — 將股票 API 從 `main.py`／`stock_monitor.py` 拆成模組化結構

## 💪 FitTracker
- [ ] **BMI 顯示** — 在日曆或首頁顯示 BMI 指標
- [ ] **體重趨勢圖** — 體重隨時間的折線圖
- [ ] **訓練量/體重比** — 相對力量指標
- [ ] **RPE 趨勢分析** — 各動作的 RPE 走勢，疲勞預警

## 🏗️ DevOps
- [ ] **Docker 本地開發** — `docker-compose up` 一鍵啟動前後端（已加入 Dockerfile）
- [ ] **CI/CD 優化** — code-splitting 減小 bundle size（目前 556KB）
