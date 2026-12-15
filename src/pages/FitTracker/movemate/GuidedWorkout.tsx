import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid,
} from 'recharts';
import { EXTRA_EXERCISES, SEED_TEMPLATES } from './seedData';
import type {
  ScheduledSession, SetRecord, SetType, Template, TemplateExercise, WorkoutSession,
} from './types';
import {
  computePRs, effectiveWeightKg, generateSchedule, lastSetsForExercise,
  prefillPlanFromHistory, propagateSetToRemaining,
  scheduleKey, sessionDurationMin, setVolumeKg, weeklyStats,
} from './logic';
import {
  flushSyncQueue, loadQueue, loadSchedule, loadSessions, pullRemoteSessions,
  queueSessionSync, saveSchedule, saveSessions, uuid,
} from './store';
import { getSupabase, isSupabaseConfigured } from './supabaseClient';

type Tab = 'today' | 'history' | 'progress';

const SET_TYPE_LABEL: Record<SetType, string> = {
  warmup: '暖身', normal: '正式', failure: '力竭', drop: '遞減',
};

const ALL_EXERCISES: TemplateExercise[] = (() => {
  const map = new Map<string, TemplateExercise>();
  for (const t of SEED_TEMPLATES) for (const e of t.exercises) {
    if (!map.has(e.exerciseSlug)) map.set(e.exerciseSlug, e);
  }
  for (const e of EXTRA_EXERCISES) {
    if (!map.has(e.exerciseSlug)) map.set(e.exerciseSlug, e);
  }
  return [...map.values()];
})();

function templateBySlug(slug: string): Template {
  return SEED_TEMPLATES.find((t) => t.slug === slug) ?? SEED_TEMPLATES[0];
}

const GuidedWorkout: React.FC = () => {
  const [tab, setTab] = useState<Tab>('today');
  const [sessions, setSessions] = useState<WorkoutSession[]>(() => loadSessions());
  const [schedule, setSchedule] = useState<ScheduledSession[]>(() => loadSchedule());
  const [queueCount, setQueueCount] = useState<number>(() => loadQueue().length);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authForm, setAuthForm] = useState({ email: '', password: '' });
  const [authMsg, setAuthMsg] = useState('');
  const [restLeft, setRestLeft] = useState<number | null>(null);
  const [swapOpen, setSwapOpen] = useState(false);
  const [historyOpenId, setHistoryOpenId] = useState<string | null>(null);
  const [trendSlug, setTrendSlug] = useState<string>(ALL_EXERCISES[0]?.exerciseSlug ?? '');
  const restTimer = useRef<number | null>(null);

  const active = sessions.find((s) => s.status === 'active') ?? null;
  const completed = useMemo(
    () => sessions.filter((s) => s.status === 'completed')
      .sort((a, b) => b.startedAt.localeCompare(a.startedAt)),
    [sessions],
  );

  // 排程自動產生未來 4 週（規格第 4 段）
  useEffect(() => {
    setSchedule((prev) => {
      const keys = new Set(prev.map(scheduleKey));
      const added = generateSchedule(new Date(), 4, keys);
      if (!added.length) return prev;
      const next = [...prev, ...added].sort((a, b) => a.scheduledFor.localeCompare(b.scheduledFor));
      saveSchedule(next);
      return next;
    });
  }, []);

  // Auth 狀態
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    const syncBothWays = async () => {
      await tryFlush();
      const merged = await pullRemoteSessions(loadSessions());
      if (merged) setSessions(merged);
    };
    supabase.auth.getUser().then(({ data }) => {
      setUserEmail(data.user?.email ?? null);
      if (data.user) void syncBothWays();
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserEmail(session?.user?.email ?? null);
      if (session) void syncBothWays();
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persist = useCallback((next: WorkoutSession[]) => {
    setSessions(next);
    saveSessions(next);
  }, []);

  const tryFlush = useCallback(async () => {
    const done = await flushSyncQueue();
    setQueueCount(loadQueue().length);
    if (done.length) {
      setSessions((prev) => {
        const next = prev.map((s) =>
          done.includes(s.id) ? { ...s, syncedAt: new Date().toISOString() } : s);
        saveSessions(next);
        return next;
      });
    }
  }, []);

  // 網路恢復時補送同步佇列
  useEffect(() => {
    const onOnline = () => void tryFlush();
    window.addEventListener('online', onOnline);
    void tryFlush();
    return () => window.removeEventListener('online', onOnline);
  }, [tryFlush]);

  const updateActive = useCallback((updater: (s: WorkoutSession) => WorkoutSession) => {
    setSessions((prev) => {
      const next = prev.map((s) => (s.status === 'active' ? updater(s) : s));
      saveSessions(next);
      return next;
    });
  }, []);

  const startSession = (templateSlug: string, scheduledId: string | null) => {
    const t = templateBySlug(templateSlug);
    const session: WorkoutSession = {
      id: uuid(),
      templateSlug: t.slug,
      title: t.title,
      titleZh: t.titleZh,
      scheduledId,
      startedAt: new Date().toISOString(),
      endedAt: null,
      status: 'active',
      sets: [],
      cursorExercise: 0,
      cursorSet: 0,
      // 開練即把上次同動作紀錄預填進各組空格
      plan: prefillPlanFromHistory(
        JSON.parse(JSON.stringify(t.exercises)) as TemplateExercise[], sessions),
      syncedAt: null,
    };
    persist([...sessions, session]);
    queueSessionSync(session);
    setQueueCount(loadQueue().length);
    void tryFlush();
  };

  const startRest = (seconds: number) => {
    if (restTimer.current) window.clearInterval(restTimer.current);
    setRestLeft(seconds);
    restTimer.current = window.setInterval(() => {
      setRestLeft((prev) => {
        if (prev === null || prev <= 1) {
          if (restTimer.current) window.clearInterval(restTimer.current);
          navigator.vibrate?.(200);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 目前組的輸入狀態
  const curExercise = active?.plan[active.cursorExercise] ?? null;
  const curPlanned = curExercise?.sets[active?.cursorSet ?? 0] ?? null;
  const lastSets = useMemo(
    () => (curExercise ? lastSetsForExercise(sessions, curExercise.exerciseSlug, active?.id) : []),
    [sessions, curExercise, active?.id],
  );
  const lastSet = lastSets[active?.cursorSet ?? 0] ?? lastSets[lastSets.length - 1] ?? null;

  const [input, setInput] = useState({ weight: '', left: '', right: '', reps: '', rpe: '', setType: 'normal' as SetType, notes: '' });
  const inputKey = active ? `${active.id}-${active.cursorExercise}-${active.cursorSet}` : '';
  const lastInputKey = useRef('');
  useEffect(() => {
    if (!active || !curExercise || lastInputKey.current === inputKey) return;
    lastInputKey.current = inputKey;
    const isDumbbellPair = curPlanned?.targetWeightLeftKg != null;
    // 計畫空格已含上次紀錄與本次打勾套入值，優先於上次紀錄顯示
    setInput({
      weight: String(curPlanned?.targetWeightKg ?? lastSet?.weightKg ?? ''),
      left: String(curPlanned?.targetWeightLeftKg ?? lastSet?.weightLeftKg ?? ''),
      right: String(curPlanned?.targetWeightRightKg ?? lastSet?.weightRightKg ?? ''),
      reps: String(curPlanned?.targetReps ?? lastSet?.reps ?? ''),
      rpe: '',
      setType: 'normal',
      notes: '',
    });
    void isDumbbellPair;
  }, [inputKey, active, curExercise, curPlanned, lastSet]);

  const completeSet = () => {
    if (!active || !curExercise) return;
    const isPair = curPlanned?.targetWeightLeftKg != null || input.left !== '' || input.right !== '';
    const record: SetRecord = {
      id: uuid(),
      exerciseSlug: curExercise.exerciseSlug,
      exerciseNameZh: curExercise.nameZh,
      exerciseNameEn: curExercise.nameEn,
      setIndex: active.cursorSet,
      weightKg: isPair ? null : (input.weight === '' ? null : Number(input.weight)),
      weightLeftKg: isPair && input.left !== '' ? Number(input.left) : null,
      weightRightKg: isPair && input.right !== '' ? Number(input.right) : null,
      reps: input.reps === '' ? null : Number(input.reps),
      durationSec: curPlanned?.targetDurationSec ?? null,
      rpe: input.rpe === '' ? null : Number(input.rpe),
      setType: input.setType,
      notes: input.notes,
      completedAt: new Date().toISOString(),
    };
    let nextEx = active.cursorExercise;
    let nextSet = active.cursorSet + 1;
    if (nextSet >= curExercise.sets.length) { nextEx += 1; nextSet = 0; }
    const updated: WorkoutSession = {
      ...active,
      // 打勾後把本組重量與次數套入同動作後續空格
      plan: propagateSetToRemaining(active.plan, active.cursorExercise, active.cursorSet, record),
      sets: [...active.sets, record],
      cursorExercise: Math.min(nextEx, active.plan.length - 1),
      cursorSet: nextEx >= active.plan.length ? curExercise.sets.length : nextSet,
    };
    updateActive(() => updated);
    queueSessionSync(updated);
    setQueueCount(loadQueue().length);
    void tryFlush();
    if (nextEx < active.plan.length) startRest(curExercise.restSeconds);
  };

  const jumpTo = (exIdx: number) => {
    if (!active) return;
    const doneCount = active.sets.filter(
      (s) => s.exerciseSlug === active.plan[exIdx].exerciseSlug).length;
    updateActive((s) => ({
      ...s, cursorExercise: exIdx,
      cursorSet: Math.min(doneCount, s.plan[exIdx].sets.length - 1),
    }));
    lastInputKey.current = '';
  };

  const addSet = () => {
    if (!active || !curExercise) return;
    updateActive((s) => {
      const plan = s.plan.map((e, i) => i === s.cursorExercise
        ? { ...e, sets: [...e.sets, { ...e.sets[e.sets.length - 1] }] } : e);
      return { ...s, plan };
    });
  };

  const swapExercise = (replacement: TemplateExercise) => {
    if (!active) return;
    updateActive((s) => {
      const plan = s.plan.map((e, i) => i === s.cursorExercise
        ? prefillPlanFromHistory(
          [{ ...JSON.parse(JSON.stringify(replacement)) as TemplateExercise, sortOrder: e.sortOrder }],
          sessions,
        )[0]
        : e);
      return { ...s, plan, cursorSet: 0 };
    });
    lastInputKey.current = '';
    setSwapOpen(false);
  };

  const finishSession = () => {
    if (!active) return;
    if (!window.confirm(`完成訓練？共 ${active.sets.length} 組。`)) return;
    const done: WorkoutSession = {
      ...active, status: 'completed', endedAt: new Date().toISOString(),
    };
    persist(sessions.map((s) => (s.id === done.id ? done : s)));
    if (done.scheduledId) {
      setSchedule((prev) => {
        const next = prev.map((sc) => sc.id === done.scheduledId
          ? { ...sc, status: 'completed' as const } : sc);
        saveSchedule(next);
        return next;
      });
    }
    queueSessionSync(done);
    setQueueCount(loadQueue().length);
    void tryFlush();
    setRestLeft(null);
  };

  const signIn = async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { error } = await supabase.auth.signInWithPassword(authForm);
    setAuthMsg(error ? `登入失敗：${error.message}` : '登入成功');
  };

  const signUp = async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { error } = await supabase.auth.signUp(authForm);
    setAuthMsg(error ? `註冊失敗：${error.message}` : '註冊完成，請登入（若專案開啟信箱確認，請先點確認信）');
  };

  const todayStr = new Date().toISOString().slice(0, 10);
  const upcoming = schedule.filter((s) => s.scheduledFor.slice(0, 10) >= todayStr).slice(0, 12);
  const prs = useMemo(() => computePRs(sessions), [sessions]);
  const weekly = useMemo(() => weeklyStats(sessions), [sessions]);
  const trendData = useMemo(() => {
    return [...completed].reverse().flatMap((session) => {
      const sets = session.sets.filter((s) => s.exerciseSlug === trendSlug);
      if (!sets.length) return [];
      return [{
        date: session.startedAt.slice(5, 10),
        maxWeight: Math.max(...sets.map(effectiveWeightKg)),
        volume: sets.reduce((sum, s) => sum + setVolumeKg(s), 0),
      }];
    });
  }, [completed, trendSlug]);

  const numField = (
    label: string, value: string, onChange: (v: string) => void, step = '0.5',
  ) => (
    <label className="flex flex-col gap-1 text-xs font-bold text-slate-500">
      {label}
      <input
        type="number" inputMode="decimal" step={step} value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-slate-300 px-3 py-3 text-lg font-black text-slate-800"
      />
    </label>
  );

  return (
    <div className="space-y-4">
      {/* 同步與登入狀態 */}
      <div className="rounded-2xl bg-white p-4 shadow-sm border border-slate-200 text-sm">
        {!isSupabaseConfigured() ? (
          <p className="font-bold text-amber-600">
            本機模式：尚未設定 Supabase（VITE_SUPABASE_URL／VITE_SUPABASE_ANON_KEY），
            紀錄保存在此裝置，設定後自動補同步。待同步 {queueCount} 筆。
          </p>
        ) : userEmail ? (
          <p className="font-bold text-slate-600">
            已登入 {userEmail}｜待同步 {queueCount} 筆
            <button className="ml-3 text-indigo-600 underline" onClick={() => void tryFlush()}>立即同步</button>
          </p>
        ) : (
          <div className="space-y-2">
            <p className="font-bold text-slate-600">登入後同步至 Supabase（未登入仍可本機記錄）</p>
            <div className="flex gap-2 flex-wrap">
              <input type="email" placeholder="Email" value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2" />
              <input type="password" placeholder="密碼" value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                className="rounded-xl border border-slate-300 px-3 py-2" />
              <button onClick={signIn} className="rounded-xl bg-indigo-600 px-4 py-2 font-black text-white">登入</button>
              <button onClick={signUp} className="rounded-xl bg-slate-200 px-4 py-2 font-black text-slate-700">註冊</button>
            </div>
            {authMsg && <p className="text-xs font-bold text-slate-500">{authMsg}</p>}
          </div>
        )}
      </div>

      <nav className="flex p-1.5 bg-slate-200/50 rounded-2xl">
        {([['today', '今日／排程'], ['history', '歷史'], ['progress', '趨勢／PR']] as [Tab, string][]).map(([key, label]) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex-1 py-3 text-xs font-black rounded-xl ${tab === key ? 'bg-white text-indigo-600 shadow' : 'text-slate-500'}`}>
            {label}
          </button>
        ))}
      </nav>

      {tab === 'today' && !active && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {SEED_TEMPLATES.map((t) => (
              <button key={t.slug} onClick={() => startSession(t.slug, null)}
                className="rounded-2xl bg-white border border-slate-200 p-4 text-left shadow-sm">
                <p className="font-black text-slate-800">{t.titleZh}</p>
                <p className="text-xs font-bold text-slate-400">{t.title}｜{t.exercises.length} 動作</p>
              </button>
            ))}
          </div>
          <h3 className="font-black text-slate-700">未來排程（4+1 自動產生，均 19:00）</h3>
          {upcoming.map((s) => (
            <div key={s.id} className="flex items-center justify-between rounded-2xl bg-white border border-slate-200 p-3">
              <div>
                <p className="font-black text-slate-800">
                  {s.scheduledFor.slice(0, 10)} {templateBySlug(s.templateSlug).titleZh}
                  {s.optional && <span className="ml-2 text-xs text-amber-600">選修</span>}
                </p>
                <p className="text-xs font-bold text-slate-400">{s.status === 'completed' ? '已完成' : '待練'}</p>
              </div>
              {s.status !== 'completed' && (
                <button onClick={() => startSession(s.templateSlug, s.id)}
                  className="rounded-xl bg-indigo-600 px-4 py-2 font-black text-white">開始</button>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'today' && active && curExercise && (
        <div className="space-y-3">
          <div className="rounded-2xl bg-slate-900 text-white p-4">
            <p className="text-xs font-bold text-slate-400">{active.title}｜已完成 {active.sets.length} 組</p>
            <h3 className="text-xl font-black">{curExercise.nameZh}</h3>
            <p className="text-xs text-slate-300">{curExercise.notesZh}</p>
            {curExercise.supersetGroup && (
              <p className="text-xs font-black text-amber-300">超級組 {curExercise.supersetGroup}：與相鄰動作無縫銜接</p>
            )}
          </div>

          {restLeft !== null && (
            <div className="rounded-2xl bg-indigo-600 text-white p-4 flex items-center justify-between">
              <p className="font-black text-lg">休息 {restLeft} 秒</p>
              <div className="flex gap-2">
                <button className="rounded-lg bg-white/20 px-3 py-1 font-black"
                  onClick={() => setRestLeft((v) => (v ?? 0) + 30)}>+30 秒</button>
                <button className="rounded-lg bg-white px-3 py-1 font-black text-indigo-700"
                  onClick={() => setRestLeft(null)}>跳過</button>
              </div>
            </div>
          )}

          <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <p className="font-black text-slate-700">
              第 {active.cursorSet + 1}／{curExercise.sets.length} 組
              {curPlanned?.targetReps != null && <span className="text-slate-400">｜目標 {curPlanned.targetReps} 下</span>}
              {lastSet && <span className="text-slate-400">｜上次 {effectiveWeightKg(lastSet)}kg×{lastSet.reps ?? '-'}</span>}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {curPlanned?.targetWeightLeftKg != null ? (
                <>
                  {numField('左手 kg', input.left, (v) => setInput({ ...input, left: v }))}
                  {numField('右手 kg', input.right, (v) => setInput({ ...input, right: v }))}
                </>
              ) : (
                numField('重量 kg', input.weight, (v) => setInput({ ...input, weight: v }))
              )}
              {numField('次數', input.reps, (v) => setInput({ ...input, reps: v }), '1')}
              {numField('RPE（選填）', input.rpe, (v) => setInput({ ...input, rpe: v }), '0.5')}
            </div>
            <div className="flex gap-2 items-center flex-wrap">
              {(Object.keys(SET_TYPE_LABEL) as SetType[]).map((t) => (
                <button key={t} onClick={() => setInput({ ...input, setType: t })}
                  className={`rounded-full px-3 py-1 text-xs font-black ${input.setType === t ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {SET_TYPE_LABEL[t]}
                </button>
              ))}
              <input placeholder="備註（選填）" value={input.notes}
                onChange={(e) => setInput({ ...input, notes: e.target.value })}
                className="flex-1 min-w-32 rounded-xl border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <button onClick={completeSet}
              className="w-full rounded-2xl bg-indigo-600 py-4 font-black text-white text-lg">
              完成這組
            </button>
            <div className="flex gap-2">
              <button onClick={addSet} className="flex-1 rounded-xl bg-slate-100 py-2 font-black text-slate-600">加一組</button>
              <button onClick={() => setSwapOpen(!swapOpen)} className="flex-1 rounded-xl bg-slate-100 py-2 font-black text-slate-600">換動作</button>
              <button onClick={finishSession} className="flex-1 rounded-xl bg-emerald-600 py-2 font-black text-white">完成訓練</button>
            </div>
            {swapOpen && (
              <div className="max-h-56 overflow-y-auto space-y-1">
                {ALL_EXERCISES.map((e) => (
                  <button key={e.exerciseSlug} onClick={() => swapExercise(e)}
                    className="block w-full text-left rounded-lg bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700">
                    {e.nameZh}（{e.nameEn}）
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-3 space-y-1">
            <p className="text-xs font-black text-slate-400">{curExercise.nameZh} 各組（打勾後自動套入後續空格）</p>
            {curExercise.sets.map((s, j) => {
              const rec = active.sets.find(
                (r) => r.exerciseSlug === curExercise.exerciseSlug && r.setIndex === j);
              const plannedKg = s.targetWeightLeftKg != null
                ? `${s.targetWeightLeftKg}+${s.targetWeightRightKg ?? s.targetWeightLeftKg}`
                : (s.targetWeightKg ?? '-');
              return (
                <div key={j} className={`flex justify-between rounded-lg px-3 py-1.5 text-sm font-bold ${j === active.cursorSet && !rec ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-50 text-slate-600'}`}>
                  <span>第 {j + 1} 組</span>
                  {rec
                    ? <span>✓ {effectiveWeightKg(rec)}kg × {rec.reps ?? '-'}</span>
                    : <span className="text-slate-400">{plannedKg}kg × {s.targetReps ?? '-'}</span>}
                </div>
              );
            })}
          </div>

          <div className="space-y-1">
            {active.plan.map((e, i) => {
              const done = active.sets.filter((s) => s.exerciseSlug === e.exerciseSlug).length;
              return (
                <button key={`${e.exerciseSlug}-${i}`} onClick={() => jumpTo(i)}
                  className={`flex w-full justify-between rounded-xl px-3 py-2 text-sm font-bold ${i === active.cursorExercise ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-slate-600 border border-slate-200'}`}>
                  <span>{i + 1}. {e.nameZh}{e.supersetGroup ? `（超級組 ${e.supersetGroup}）` : ''}</span>
                  <span>{done}／{e.sets.length} 組</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'history' && (
        <div className="space-y-2">
          {completed.length === 0 && <p className="font-bold text-slate-400">尚無完成紀錄</p>}
          {completed.map((s) => (
            <div key={s.id} className="rounded-2xl bg-white border border-slate-200 p-4">
              <button className="w-full text-left" onClick={() => setHistoryOpenId(historyOpenId === s.id ? null : s.id)}>
                <p className="font-black text-slate-800">
                  {s.startedAt.slice(0, 10)} {s.titleZh}
                  <span className="ml-2 text-xs text-slate-400">
                    {s.sets.length} 組｜{sessionDurationMin(s)} 分鐘｜{s.syncedAt ? '已同步' : '待同步'}
                  </span>
                </p>
              </button>
              {historyOpenId === s.id && (
                <ul className="mt-2 space-y-1 text-sm font-bold text-slate-600">
                  {s.sets.map((r) => (
                    <li key={r.id}>
                      {r.exerciseNameZh} 第{r.setIndex + 1}組：
                      {effectiveWeightKg(r)}kg × {r.reps ?? '-'}
                      {r.setType !== 'normal' && `（${SET_TYPE_LABEL[r.setType]}）`}
                      {r.rpe != null && ` RPE ${r.rpe}`}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'progress' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <h3 className="font-black text-slate-700 mb-2">每動作趨勢</h3>
            <select value={trendSlug} onChange={(e) => setTrendSlug(e.target.value)}
              className="mb-3 rounded-xl border border-slate-300 px-3 py-2 font-bold">
              {ALL_EXERCISES.map((e) => (
                <option key={e.exerciseSlug} value={e.exerciseSlug}>{e.nameZh}</option>
              ))}
            </select>
            {trendData.length ? (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" fontSize={11} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Line type="monotone" dataKey="maxWeight" name="最大重量 kg" stroke="#4f46e5" />
                  <Line type="monotone" dataKey="volume" name="總量 kg" stroke="#10b981" />
                </LineChart>
              </ResponsiveContainer>
            ) : <p className="font-bold text-slate-400">此動作尚無紀錄</p>}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <h3 className="font-black text-slate-700 mb-2">每週訓練量</h3>
            {weekly.length ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={weekly}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="weekStart" fontSize={11} />
                  <YAxis fontSize={11} />
                  <Tooltip />
                  <Bar dataKey="sets" name="組數" fill="#4f46e5" />
                  <Bar dataKey="volumeKg" name="噸位 kg" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            ) : <p className="font-bold text-slate-400">尚無資料</p>}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <h3 className="font-black text-slate-700 mb-2">PR 牆</h3>
            {prs.length === 0 && <p className="font-bold text-slate-400">尚無 PR</p>}
            <div className="grid grid-cols-2 gap-2">
              {prs.map((pr) => (
                <div key={pr.exerciseSlug} className="rounded-xl bg-slate-50 p-3">
                  <p className="font-black text-slate-800 text-sm">{pr.nameZh}</p>
                  <p className="text-xs font-bold text-slate-500">
                    最大 {pr.maxWeightKg}kg｜推估 1RM {pr.best1RM.toFixed(1)}kg
                  </p>
                  <p className="text-xs font-bold text-slate-400">{pr.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuidedWorkout;
