window.NUTRITION_LIVE_CONFIG = Object.freeze({
  supabaseUrl:'https://jpctqlhnsaxorhrjmtoq.supabase.co',
  supabaseKey:'sb_publishable_63oJvSG4-SXCfUSMKtwR_w_ZPbueRCy',
  channelPrefix:'beit-or-nutrition-live:'
});
window.NutritionLive = {
  id(){
    if(globalThis.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  },
  roomCode(){ return String(Math.floor(100000+Math.random()*900000)); },
  topic(code){ return window.NUTRITION_LIVE_CONFIG.channelPrefix+String(code||'').trim(); },
  esc(v){ return String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m])); },
  top5(scores,students){
    return Object.entries(scores||{}).map(([id,score])=>({id,name:(students[id]&&students[id].name)||'תלמיד',score:Number(score)||0}))
      .sort((a,b)=>b.score-a.score||a.name.localeCompare(b.name,'he')).slice(0,5);
  }
};