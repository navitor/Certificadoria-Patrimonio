/* ============================================================
   Helpers compartilhados dos previews
   ============================================================ */
(function(){
  'use strict';

  const THEME_KEY = 'preview_theme';

  function daysUntil(dateStr){
    if(!dateStr) return null;
    const today = new Date(); today.setHours(0,0,0,0);
    const target = new Date(dateStr + 'T00:00:00');
    if(isNaN(target)) return null;
    return Math.round((target - today) / 86400000);
  }

  function statusOf(dateStr){
    const d = daysUntil(dateStr);
    if(d === null) return {key:'ok', label:'EM DIA'};
    if(d < 0)  return {key:'vencido', label:'VENCIDO', dias:d};
    if(d <= 15) return {key:'urgente', label:'URGENTE', dias:d};
    if(d <= 30) return {key:'atencao', label:'ATENÇÃO', dias:d};
    if(d <= 60) return {key:'proximo', label:'PRÓXIMO', dias:d};
    return {key:'ok', label:'EM DIA', dias:d};
  }

  function sealText(status){
    if(status.key === 'vencido') return {n: Math.abs(status.dias), u:'DIAS VENC.'};
    return {n: status.dias, u:'DIAS'};
  }

  function progressInfo(emissao, vencimento){
    const remaining = daysUntil(vencimento);
    if(remaining === null) return null;
    let total = 0;
    if(emissao){
      const e = new Date(emissao + 'T00:00:00');
      const v = new Date(vencimento + 'T00:00:00');
      if(!isNaN(e) && !isNaN(v)) total = Math.round((v - e) / 86400000);
    }
    if(!total || total <= 0) total = Math.max(365, Math.abs(remaining));
    const pct = Math.max(0, Math.min(1, remaining / total));
    return { remaining, total, pct };
  }

  function fmtDate(dateStr){
    if(!dateStr) return '—';
    const p = String(dateStr).slice(0,10).split('-');
    if(p.length !== 3) return String(dateStr);
    return p[2] + '/' + p[1] + '/' + p[0];
  }

  function escapeHtml(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(ch){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];
    });
  }

  function onlyDigits(s){ return String(s||'').replace(/\D/g,''); }

  function matches(c, q){
    if(!q) return true;
    const t = q.toLowerCase();
    const digits = onlyDigits(q);
    return (c.nome||'').toLowerCase().includes(t)
        || (c.titular||'').toLowerCase().includes(t)
        || (c.documento||'').toLowerCase().includes(t)
        || (digits && onlyDigits(c.documento).includes(digits));
  }

  // Carrega dados reais (servidor) com fallback para a amostra embutida (file://)
  async function loadCerts(){
    try{
      const res = await fetch('../test/BKP.json', {cache:'no-store'});
      if(res.ok){
        const data = await res.json();
        const arr = Array.isArray(data) ? data : (data.certificados || []);
        if(arr && arr.length) return arr;
      }
    }catch(e){ /* file:// ou offline */ }
    return (window.SAMPLE_CERTS || []).slice();
  }

  function getTheme(){
    try{ return localStorage.getItem(THEME_KEY) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
    catch(e){ return 'light'; }
  }
  function applyTheme(t){
    if(t === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
  }
  function toggleTheme(){
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    try{ localStorage.setItem(THEME_KEY, next); }catch(e){}
    applyTheme(next);
  }

  function initTheme(){
    applyTheme(getTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach(function(btn){
      btn.addEventListener('click', function(){ toggleTheme(); });
    });
    try{
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e){
        if(!localStorage.getItem(THEME_KEY)) applyTheme(e.matches ? 'dark' : 'light');
      });
    }catch(e){}
  }

  window.PreviewUI = {
    daysUntil, statusOf, sealText, progressInfo, fmtDate, escapeHtml, onlyDigits, matches,
    loadCerts, getTheme, applyTheme, toggleTheme, initTheme
  };
})();
