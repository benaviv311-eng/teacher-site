window.LIVE_LESSON_CONFIG = Object.freeze({
  supabaseUrl: 'https://jpctqlhnsaxorhrjmtoq.supabase.co',
  supabaseKey: 'sb_publishable_63oJvSG4-SXCfUSMKtwR_w_ZPbueRCy',
  channelPrefix: 'benaviv-live-lesson:'
});
window.LiveLesson = {
  id(){
    if (globalThis.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  },
  roomCode(){ return String(Math.floor(100000 + Math.random()*900000)); },
  topic(code){ return window.LIVE_LESSON_CONFIG.channelPrefix + String(code || '').trim(); },
  esc(v){ return String(v ?? '').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); }
};