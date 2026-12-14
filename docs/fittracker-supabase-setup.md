# FitTracker（MoveMate 取代）Supabase 設定與同步介面

規格：`fittracker-movemate-replacement-spec.md`（11 段定案，2026-12-14）。
新流程在 `/gym` 的「引導訓練」分頁；舊重量訓練／有氧／訓練日誌分頁與
localStorage 資料保留不動（規格第 9 段），並行驗收期間雙軌對照。

## 一、Supabase 設定步驟（使用者操作）

1. 至 supabase.com 建立新專案（免費方案即可），記下專案 URL。
2. SQL Editor 依序執行：
   - `supabase/migrations/20261214000001_fittracker_schema.sql`（建表＋RLS）
   - 先至 Authentication > Users 建立使用者（email＋密碼），
     再把 `supabase/migrations/20261214000002_fittracker_seed.sql`
     內的 `YOUR_EMAIL` 改為該 email 後執行（5 份課表種子資料）。
3. Authentication > Providers：確認 Email provider 啟用。
   個人使用建議關閉公開註冊（Allow new users to sign up 關閉），
   只用步驟 2 建立的帳號登入；前端「註冊」按鈕屆時會被拒，屬預期。
4. Project Settings > API 取得：
   - Project URL → 環境變數 `VITE_SUPABASE_URL`
   - anon public key → 環境變數 `VITE_SUPABASE_ANON_KEY`
     （anon key 可放前端，資料保護靠 RLS）
   - service_role key → **只交 Muse 存 Secure Vault**，
     不放前端、不進程式碼、不貼聊天明文（規格第 6 段）。
5. 本機開發：在專案根目錄 `.env.local` 寫入上述兩個 `VITE_` 變數；
   GitHub Pages 部署時改放 GitHub Actions secrets 並在 build 時注入
   （部署另經核可，本次未部署）。
6. 未設定環境變數時前端自動降級本機模式：可完整記錄，
   同步佇列保留，設定並登入後自動補送。

## 二、資料流

- 前端本機優先：每組先寫 localStorage（`ft2_sessions`），介面立即回應；
  同步佇列（`ft2_sync_queue`）背景 upsert 至 Supabase
  `sessions`＋`set_records`，同一 session 以本機為準覆蓋。
- 排程：前端依 4+1 規則自動產生未來 4 週（19:00，週六選修），
  存 `ft2_schedule`；例外調整經聊天由 Muse 改 Supabase
  `scheduled_sessions` 與模板（規格第 4 段）。
- 免費專案閒置暫停：由 Muse 每日排程 ping 保活（待設定）。

## 三、Muse 經 REST API 同步介面約定（規格第 6 段）

Base：`{SUPABASE_URL}/rest/v1`，header 帶 service role key
（`apikey` 與 `Authorization: Bearer`），繞過 RLS。

1. 查待同步完成訓練：
   `GET /sessions?status=eq.completed&sheets_synced_at=is.null&order=started_at.asc`
2. 每筆彙總一列寫入「健康｜核心運算」運動分頁：
   - 日期：`started_at` 的 Asia/Taipei 日期
   - 內容：`{title} {title_zh}({total_sets}組)`
   - MET：5.0（中等重訓預設）
   - 時數：`(ended_at - started_at)` 小時，四捨五入至小數 2 位
   - 備註（來源識別碼）：`FitTracker:{session.id}`
   - 寫入前先以來源識別碼查運動分頁防重複，只新增不改既有列。
3. 同步成功後回填：
   `PATCH /sessions?id=eq.{id}` body `{"sheets_synced_at": "<now ISO>"}`
4. 觸發：使用者說「練好了」立即處理＋每日晚間排程補查；
   無新訓練不打擾（沿用 MoveMate 同步模式）。
5. 模板／排程例外修改：直接 PATCH `templates`、`template_exercises`、
   `scheduled_sessions`；前端種子資料 `seedData.ts` 需同步更新並重新部署，
   否則前端仍以種子為準（MVP 取捨，見下）。

## 四、已知取捨與未完成

- 本機儲存用 localStorage 而非 IndexedDB（語意相同、容量足夠個人紀錄）；
  若紀錄量成長再遷移。
- 前端課表以內建種子 `seedData.ts` 為準，未從 Supabase 讀模板；
  Muse 改模板後需同步改種子並部署。
- 歷史遷移（MoveMate 已完成訓練匯入）尚未實作，待 Supabase 建好後
  由 Muse 經連接器讀出、REST API 寫入（規格第 9 段）。
- 加入主畫面全螢幕：需補 PWA manifest（未做）；不做推播（規格第 8 段）。
