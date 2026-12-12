import math

from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import stock_monitor

load_dotenv()

app = FastAPI()

# Allow frontend origins — both local dev and GitHub Pages production
ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:4173",
    "http://localhost:5174",
    "https://aqcc-chung.github.io",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=[],
)


def sanitize(obj):
    """遞迴將 NaN/Inf 轉為 None，避免 JSON 序列化失敗（資料來源不穩時）。"""
    if isinstance(obj, float):
        return obj if math.isfinite(obj) else None
    if isinstance(obj, dict):
        return {k: sanitize(v) for k, v in obj.items()}
    if isinstance(obj, (list, tuple)):
        return [sanitize(v) for v in obj]
    # numpy 等純量型別
    item = getattr(obj, "item", None)
    if callable(item):
        try:
            return sanitize(item())
        except Exception:
            return obj
    return obj

@app.get("/api/stock/scan")
def stock_scan(
    tickers: str = Query(..., description="逗號分隔的台股代號，如 2330,2317,0050"),
):
    """掃描台股標的，回傳技術指標與籌碼面訊號。"""
    ticker_list = [t.strip() for t in tickers.split(",") if t.strip()]
    if not ticker_list:
        return {"error": "tickers 不可為空"}
    return sanitize(stock_monitor.run_scan(ticker_list))


@app.get("/api/stock/chart/{ticker}")
def stock_chart(
    ticker: str,
    interval: str = Query("1d", description="1d | 1h | 1m"),
):
    """取得台股 K 線圖資料（含大盤 ^TWII 用於 RS Line）。"""
    return sanitize(stock_monitor.get_chart_data(ticker, interval))


@app.get("/api/stock/screener")
def stock_screener(
    min_score: int = Query(5, ge=0, le=10, description="最低得分門檻"),
):
    """掃描預設清單，回傳符合得分條件的標的。"""
    return sanitize(stock_monitor.run_screener(min_score))


@app.get("/api/stock/news/{ticker}")
def stock_news(
    ticker: str,
    limit: int = Query(8, ge=1, le=20, description="最多回傳幾則新聞"),
):
    """查詢個股相關新聞（yfinance + Google News RSS）。"""
    return sanitize(stock_monitor.get_stock_news(ticker, limit))


@app.get("/api/stock/sector-overview")
def stock_sector_overview():
    """取得各板塊近期漲跌概況（5分鐘快取）。"""
    return sanitize(stock_monitor.get_sector_overview())


@app.get("/health")
def health_check():
    """Health check endpoint for Render."""
    return {"status": "ok"}
