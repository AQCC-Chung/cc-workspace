# CC Workspace

個人多功能工具站，目前包含兩個模組：

| 模組 | 路由 | 說明 |
| --- | --- | --- |
| FitTracker | `/gym` | 重量訓練與有氧紀錄、週期化建議、Gemini 輔助產生訓練內容與語音 |
| 台股波段監控 | `/stock` | Z-Score、TD 九轉、AVWAP、投信籌碼等短線波段訊號，含 K 線圖、新聞與板塊概況 |

線上版：https://aqcc-chung.github.io/cc-workspace/

> TasteMap、機票搜尋、MeetNote 已於 2026-12-12 封存下架，舊版保存在 branch `archive/pre-slim-2026-12-12`。

## 架構

- 前端：React 19 + Vite + TypeScript，部署於 GitHub Pages（push `main` 自動部署）
- 後端：FastAPI（`backend/`），部署於 Render（`cc-workspace-api`，push `main` 自動部署）
- 股票資料：yfinance、FinMind；AI 功能：Gemini（前端直接呼叫）
- Keep-alive：GitHub Actions 每 10 分鐘 ping 後端 `/health`，避免 Render 免費方案休眠

## 本地開發

前端：

```bash
npm ci
npm run dev        # http://localhost:5173/cc-workspace/
npm run build
npm run lint
```

後端：

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

或用 Docker 一鍵啟動前後端：

```bash
docker-compose up
```

## 環境變數

前端（`.env` 或 GitHub Actions variables）：

| 變數 | 用途 |
| --- | --- |
| `VITE_API_URL` | 後端 API 位址（本地預設 `http://localhost:8000`） |
| `VITE_GEMINI_API_KEY_FREE` | Gemini API key（免費額度優先） |
| `VITE_GEMINI_API_KEY_PAID` | Gemini API key（付費備援） |

注意：`VITE_` 變數會注入前端 bundle，屬公開資訊，key 必須在 Google Cloud 設定 HTTP referrer 與 API 限制。

## 後端 API

| Endpoint | 說明 |
| --- | --- |
| `GET /health` | 健康檢查 |
| `GET /api/stock/scan?tickers=2330,0050` | 掃描標的技術指標與籌碼訊號 |
| `GET /api/stock/chart/{ticker}?interval=1d` | K 線圖資料（1d / 1h / 1m） |
| `GET /api/stock/screener?min_score=5` | 預設清單篩選 |
| `GET /api/stock/news/{ticker}` | 個股新聞 |
| `GET /api/stock/sector-overview` | 各板塊近 1 日／5 日平均漲跌（5 分鐘快取） |

## 待辦

見 [TODO.md](TODO.md)。
