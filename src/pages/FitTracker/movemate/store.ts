import type { ScheduledSession, SyncOp, WorkoutSession } from './types';
import { enqueueSyncOp, markSyncAttempt, removeSyncOp } from './logic';
import { getSupabase } from './supabaseClient';

/**
 * 本機優先儲存：localStorage 先行（規格第 8 段 IndexedDB 為目標，
 * MVP 先以 localStorage 實作相同語意：介面立即回應、背景同步佇列、
 * 同 session 本機為準；資料量為個人訓練紀錄，容量足夠）。
 * 鍵名與舊 FitTracker 區隔，舊資料不遷移、不刪除（規格第 9 段）。
 */
const KEYS = {
  sessions: 'ft2_sessions',
  schedule: 'ft2_schedule',
  queue: 'ft2_sync_queue',
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('本機儲存失敗', e);
  }
}

export const loadSessions = (): WorkoutSession[] => read(KEYS.sessions, []);
export const saveSessions = (s: WorkoutSession[]): void => write(KEYS.sessions, s);
export const loadSchedule = (): ScheduledSession[] => read(KEYS.schedule, []);
export const saveSchedule = (s: ScheduledSession[]): void => write(KEYS.schedule, s);
export const loadQueue = (): SyncOp[] => read(KEYS.queue, []);
export const saveQueue = (q: SyncOp[]): void => write(KEYS.queue, q);

export function uuid(): string {
  return crypto.randomUUID();
}

export function queueSessionSync(session: WorkoutSession): SyncOp[] {
  const op: SyncOp = {
    id: uuid(),
    type: 'upsert_session',
    sessionId: session.id,
    payload: session,
    createdAt: new Date().toISOString(),
    attempts: 0,
  };
  const next = enqueueSyncOp(loadQueue(), op);
  saveQueue(next);
  return next;
}

/**
 * 背景同步：將佇列中的 session upsert 至 Supabase。
 * 未設定 Supabase 或未登入時直接回傳，佇列保留待之後補送。
 * 回傳成功同步的 session id 清單。
 */
export async function flushSyncQueue(): Promise<string[]> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data: auth } = await supabase.auth.getUser();
  const user = auth.user;
  if (!user) return [];

  const done: string[] = [];
  let queue = loadQueue();
  for (const op of [...queue]) {
    const s = op.payload;
    try {
      const { error: sessionError } = await supabase.from('sessions').upsert({
        id: s.id,
        user_id: user.id,
        template_slug: s.templateSlug,
        title: s.title,
        title_zh: s.titleZh,
        scheduled_id: s.scheduledId,
        started_at: s.startedAt,
        ended_at: s.endedAt,
        status: s.status,
        total_sets: s.sets.length,
        source_id: `FitTracker:${s.id}`,
        plan_snapshot: s.plan,
        cursor_exercise: s.cursorExercise,
        cursor_set: s.cursorSet,
      });
      if (sessionError) throw sessionError;

      // 本機為準：先刪後寫該 session 的 set_records
      const { error: deleteError } = await supabase
        .from('set_records')
        .delete()
        .eq('session_id', s.id);
      if (deleteError) throw deleteError;

      if (s.sets.length) {
        const { error: setsError } = await supabase.from('set_records').insert(
          s.sets.map((r) => ({
            id: r.id,
            user_id: user.id,
            session_id: s.id,
            exercise_slug: r.exerciseSlug,
            exercise_name_zh: r.exerciseNameZh,
            exercise_name_en: r.exerciseNameEn,
            set_index: r.setIndex,
            weight_kg: r.weightKg,
            weight_left_kg: r.weightLeftKg,
            weight_right_kg: r.weightRightKg,
            reps: r.reps,
            duration_sec: r.durationSec,
            rpe: r.rpe,
            set_type: r.setType,
            notes: r.notes,
            completed_at: r.completedAt,
          })),
        );
        if (setsError) throw setsError;
      }
      queue = removeSyncOp(queue, op.id);
      done.push(s.id);
    } catch (e) {
      console.error('同步失敗，保留佇列待補送', e);
      queue = markSyncAttempt(queue, op.id);
    }
    saveQueue(queue);
  }
  return done;
}
