const LIVE_CONFIG = {
  supabaseUrl: 'https://jpctqlhnsaxorhrjmtoq.supabase.co',
  publishableKey: 'sb_publishable_63oJvSG4-SXCfUSMKtwR_w_ZPbueRCy',
  functionName: 'live-quiz'
};

const { createClient } = window.supabase;
const liveSupabase = createClient(LIVE_CONFIG.supabaseUrl, LIVE_CONFIG.publishableKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  realtime: { params: { eventsPerSecond: 10 } }
});

const LIVE_API_URL = `${LIVE_CONFIG.supabaseUrl}/functions/v1/${LIVE_CONFIG.functionName}`;

async function liveApi(action, payload = {}) {
  const response = await fetch(LIVE_API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'apikey': LIVE_CONFIG.publishableKey
    },
    body: JSON.stringify({ action, ...payload })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || data.error) {
    throw new Error(data.error || data.message || `שגיאת שרת (${response.status})`);
  }
  return data;
}

function liveEscape(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function liveFormatTimer(endsAt) {
  if (!endsAt) return '';
  const diff = Math.max(0, new Date(endsAt).getTime() - Date.now());
  return String(Math.ceil(diff / 1000));
}

function liveSubscribeRoom(roomId, onChange) {
  return liveSupabase
    .channel(`live-room-${roomId}`)
    .on('postgres_changes', {
      event: '*', schema: 'public', table: 'live_room_state', filter: `room_id=eq.${roomId}`
    }, payload => onChange(payload.new || payload.old))
    .subscribe();
}

function liveSubscribeScores(roomId, onChange) {
  return liveSupabase
    .channel(`live-scores-${roomId}`)
    .on('postgres_changes', {
      event: '*', schema: 'public', table: 'live_player_scores', filter: `room_id=eq.${roomId}`
    }, payload => onChange(payload))
    .subscribe();
}

function liveHostStorageKey(roomId) { return `or_live_host_${roomId}`; }
function livePlayerStorageKey(roomId) { return `or_live_player_${roomId}`; }
function liveSetJson(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function liveGetJson(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); }
  catch { return null; }
}

function liveToast(message, type = 'info') {
  let el = document.getElementById('liveToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'liveToast';
    el.className = 'live-toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.dataset.type = type;
  el.classList.add('show');
  clearTimeout(window.__liveToastTimer);
  window.__liveToastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

window.LiveQuiz = {
  config: LIVE_CONFIG,
  supabase: liveSupabase,
  api: liveApi,
  escape: liveEscape,
  formatTimer: liveFormatTimer,
  subscribeRoom: liveSubscribeRoom,
  subscribeScores: liveSubscribeScores,
  hostStorageKey: liveHostStorageKey,
  playerStorageKey: livePlayerStorageKey,
  setJson: liveSetJson,
  getJson: liveGetJson,
  toast: liveToast
};
