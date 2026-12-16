import React, { useEffect, useRef, useState } from 'react';
import { loadEffectsEnabled, saveEffectsEnabled } from '../movemate/effects';
import {
  AUTO_FINISH_OPTIONS,
  loadAutoFinishMin,
  loadRestVibrate,
  loadShowRpe,
  saveAutoFinishMin,
  saveRestVibrate,
  saveShowRpe,
} from '../movemate/settings';
import { flushSyncQueue, loadQueue } from '../movemate/store';
import { getSupabase } from '../movemate/supabaseClient';
import { BODYWEIGHT_KG } from '../movemate/library';

/**
 * 體態數據快照：來源「健康｜核心運算」體重／設定分頁，2026-12-16 查證。
 * 網頁無試算表讀取權限，此處為唯讀顯示；熱量計算以試算表公式為準。
 * 數字更新時由 Muse 同步修改此常數並部署。
 */
const BODY_SNAPSHOT = {
  weightKg: BODYWEIGHT_KG,
  weightDate: '2026-12-14',
  heightCm: 175,
  age: 31,
  checkedAt: '2026-12-16',
};

interface Props {
  onClose: () => void;
  onDownload: () => void;
  onImport: (file: File) => void;
}

const Toggle: React.FC<{
  icon: string;
  title: string;
  desc: string;
  value: boolean;
  onToggle: () => void;
}> = ({ icon, title, desc, value, onToggle }) => (
  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
    <div className="flex items-center gap-3">
      <span className="text-lg">{icon}</span>
      <div>
        <p className="text-xs font-black text-slate-700">{title}</p>
        <p className="text-[10px] text-slate-400">{desc}</p>
      </div>
    </div>
    <button
      onClick={onToggle}
      aria-pressed={value}
      aria-label={`切換${title}`}
      className={`w-12 h-7 rounded-full transition-all relative shrink-0 ${value ? 'bg-indigo-600' : 'bg-slate-300'}`}
    >
      <div className={`w-5 h-5 bg-white rounded-full shadow absolute top-1 transition-all ${value ? 'left-6' : 'left-1'}`} />
    </button>
  </div>
);

const SettingsModal: React.FC<Props> = ({ onClose, onDownload, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [effectsEnabled, setEffectsEnabled] = useState<boolean>(() => loadEffectsEnabled());
  const [restVibrate, setRestVibrate] = useState<boolean>(() => loadRestVibrate());
  const [showRpe, setShowRpe] = useState<boolean>(() => loadShowRpe());
  const [autoFinishMin, setAutoFinishMin] = useState<number>(() => loadAutoFinishMin());
  const [syncEmail, setSyncEmail] = useState<string | null>(null);
  const [queueCount, setQueueCount] = useState<number>(() => loadQueue().length);
  const [syncMsg, setSyncMsg] = useState('');
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    void supabase.auth.getUser().then(({ data }) => {
      setSyncEmail(data.user?.email ?? null);
    });
  }, []);

  const handleSyncNow = async () => {
    setSyncing(true);
    setSyncMsg('');
    const done = await flushSyncQueue();
    const remaining = loadQueue().length;
    setQueueCount(remaining);
    setSyncMsg(
      remaining === 0
        ? done.length > 0
          ? `已同步 ${done.length} 筆，佇列清空`
          : '沒有待同步資料'
        : `仍有 ${remaining} 筆待同步（可能未登入或離線）`,
    );
    setSyncing(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
      e.target.value = '';
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in" onClick={onClose}>
      <div
        className="bg-slate-50 w-full max-w-md h-[90vh] sm:h-auto sm:max-h-[90vh] rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl p-6 sm:p-8 space-y-4 overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-2 px-2">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">設定</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-300 hover:text-slate-700 transition-colors">
            <span className="sr-only">關閉</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Guided Workout */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 space-y-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">引導訓練</p>
          <Toggle
            icon="✨"
            title="完成效果"
            desc="每組閃亮、動作完成鼓勵語、完成訓練掌聲"
            value={effectsEnabled}
            onToggle={() => {
              const next = !effectsEnabled;
              saveEffectsEnabled(next);
              setEffectsEnabled(next);
            }}
          />
          <Toggle
            icon="📳"
            title="休息結束震動"
            desc="倒數歸零或鎖屏期間結束、回到畫面時震動提醒"
            value={restVibrate}
            onToggle={() => {
              const next = !restVibrate;
              saveRestVibrate(next);
              setRestVibrate(next);
            }}
          />
          <Toggle
            icon="🎚️"
            title="RPE 欄位"
            desc="每組輸入區顯示自覺用力程度（選填）"
            value={showRpe}
            onToggle={() => {
              const next = !showRpe;
              saveShowRpe(next);
              setShowRpe(next);
            }}
          />
          <div className="bg-slate-50 p-4 rounded-2xl">
            <div className="flex items-center gap-3">
              <span className="text-lg">🏁</span>
              <div>
                <p className="text-xs font-black text-slate-700">自動結束閒置時間</p>
                <p className="text-[10px] text-slate-400">
                  最後一筆紀錄後無新增達此時間，自動結束訓練（結束時間為最後一筆後 5 分鐘）
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              {AUTO_FINISH_OPTIONS.map((min) => (
                <button
                  key={min}
                  onClick={() => {
                    saveAutoFinishMin(min);
                    setAutoFinishMin(min);
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${
                    autoFinishMin === min
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-slate-500 border border-slate-200'
                  }`}
                >
                  {min} 分鐘
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sync Status */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 space-y-3">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">同步狀態</p>
          <div className="bg-slate-50 p-4 rounded-2xl space-y-1">
            <p className="text-xs font-black text-slate-700">
              {syncEmail ? `已登入：${syncEmail}` : '尚未登入 Supabase'}
            </p>
            <p className="text-[10px] text-slate-400">
              待同步 {queueCount} 筆。訓練完成後自動上傳，Muse 晚間排程記錄至核心運算。
            </p>
            {syncMsg && <p className="text-[10px] font-black text-indigo-600">{syncMsg}</p>}
          </div>
          <button
            onClick={() => void handleSyncNow()}
            disabled={syncing}
            className="w-full flex items-center gap-3 p-4 bg-indigo-50 rounded-2xl hover:bg-indigo-100 transition-all disabled:opacity-50"
          >
            <span className="text-lg">{syncing ? '⏳' : '🔄'}</span>
            <div className="text-left">
              <span className="text-xs font-black text-indigo-700 block">
                {syncing ? '同步中...' : '立即同步'}
              </span>
              <span className="text-[10px] text-indigo-400">把待同步佇列送上 Supabase</span>
            </div>
          </button>
        </div>

        {/* Body Data (read-only snapshot from core sheet) */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 space-y-3">
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">體態數據</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: '體重 (kg)', value: BODY_SNAPSHOT.weightKg },
              { label: '身高 (cm)', value: BODY_SNAPSHOT.heightCm },
              { label: '年齡 (y)', value: BODY_SNAPSHOT.age },
            ].map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{item.label}</p>
                <p className="w-full bg-slate-50 border-2 border-slate-100 p-3 rounded-2xl text-sm font-black text-slate-700 text-center">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slate-400 ml-1">
            來源：健康｜核心運算，體重為 {BODY_SNAPSHOT.weightDate} 最新量測（{BODY_SNAPSHOT.checkedAt} 查證）。
            唯讀顯示，熱量計算以試算表公式為準；量測更新後由 Muse 同步此處。
          </p>
        </div>

        {/* Data Section */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 space-y-3">
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">資料管理</p>

          <button
            onClick={onDownload}
            className="w-full flex items-center gap-3 p-4 bg-indigo-50 rounded-2xl hover:bg-indigo-100 transition-all"
          >
            <span className="text-lg">📥</span>
            <div className="text-left">
              <span className="text-xs font-black text-indigo-700 block">下載備份檔</span>
              <span className="text-[10px] text-indigo-400">匯出 JSON，含引導訓練紀錄與舊資料</span>
            </div>
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center gap-3 p-4 bg-amber-50 rounded-2xl hover:bg-amber-100 transition-all"
          >
            <span className="text-lg">📤</span>
            <div className="text-left">
              <span className="text-xs font-black text-amber-700 block">匯入資料</span>
              <span className="text-[10px] text-amber-400">從 JSON 備份檔還原（舊版備份亦可）</span>
            </div>
          </button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleFileChange} className="hidden" />
        </div>

      </div>
    </div>
  );
};

export default SettingsModal;
