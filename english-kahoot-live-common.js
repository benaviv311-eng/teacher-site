window.ENGLISH_KAHOOT_LIVE_CONFIG = Object.freeze({
  supabaseUrl: 'https://jpctqlhnsaxorhrjmtoq.supabase.co',
  supabaseKey: 'sb_publishable_63oJvSG4-SXCfUSMKtwR_w_ZPbueRCy',
  channelPrefix: 'beit-or-english-kahoot:'
});
window.EnglishKahootLive = {
  id(){
    if (crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  },
  roomCode(){ return String(Math.floor(100000 + Math.random()*900000)); },
  esc(v){ return String(v ?? '').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); },
  topic(code){ return window.ENGLISH_KAHOOT_LIVE_CONFIG.channelPrefix + String(code).trim(); },
  leaderboard(scores, players){
    return Object.entries(scores).map(([id,score])=>({id,name:(players[id]&&players[id].name)||'Player',score:Number(score)||0}))
      .sort((a,b)=>b.score-a.score || a.name.localeCompare(b.name,'en'));
  }
};