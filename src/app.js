import { I18N } from './i18n.js';
/* module scope: publish every function used by inline HTML handlers */
Object.assign(window,{ ccReset,chooseLang,closePlayer,closeSearchBtn,closeShareModal,collCreate,collDelete,collModalClose,collModalOpen,collToggle,copyShareLink,escJ,ev,filterCat,halalSetPin,halalToggle,histClear,momentSound,moveRow,navBack,navTo,openGenreCfg,openPlayer,openSearchPage,openShareModal,pfBuildAV,pfCancelNext,pfCast,pfDoSeek,pfEpsSeason,pfGoNext,pfPickAudio,pfPickDub,pfPickSource,pfPickSub,pfPop,pfRetry,pfSetLevel,pfSetQCap,pfSetSpeed,pfSkipIntro,pfSleep,pfSubDelay,pfSwitchEpisode,pfToggleAutoNext,pfToggleEps,pfToggleFull,pfToggleMute,pfTogglePip,pfTogglePlay,pfToggleTheme,pfViewCC,pinModalClose,pinModalOk,promptClearCont,removeFromCont,saveLayout,selectSeasonDD,setCCPrevLang,setCCSetting,setLang,setTheme,shClear,shDel,shGo,showHero,srcCheck,t,toast,toggleList,toggleRowVis,toggleTrending,voiceSearch });
const KEY='8265bd1679663a7ea12ac168da84d2e8',B='https://api.themoviedb.org/3';
const SM='https://image.tmdb.org/t/p/w342',MD='https://image.tmdb.org/t/p/w500',LG='https://image.tmdb.org/t/p/w1280',FACE='https://image.tmdb.org/t/p/w185',COL='ff2a40';

/* ═══════════ i18n — English · العربية · Français · Türkçe ═══════════ */
const LS_LANG='splus_lang';
const LANGS={en:{dir:'ltr',tmdb:'en-US'},ar:{dir:'rtl',tmdb:'ar'},fr:{dir:'ltr',tmdb:'fr-FR'},tr:{dir:'ltr',tmdb:'tr-TR'}};
let UI_LANG=(function(){ try{const v=localStorage.getItem(LS_LANG); return (v&&LANGS[v])?v:'';}catch(e){return '';} })();
function t(k,vars){ const d=I18N[UI_LANG]||I18N.en; let s=(d[k]!==undefined)?d[k]:(I18N.en[k]!==undefined?I18N.en[k]:k);
  if(vars)for(const v in vars)s=s.split('{{'+v+'}}').join(String(vars[v])); return s; }
function tmdbLang(){ return (UI_LANG&&LANGS[UI_LANG])?LANGS[UI_LANG].tmdb:'en-US'; }
function subLangDefault(){ return {en:'en',ar:'ara',fr:'fre',tr:'tur'}[UI_LANG]||'en'; }
function applyLangDom(){ const code=UI_LANG||'en', L=LANGS[code];
  document.documentElement.lang=code; document.documentElement.dir=L.dir;
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const k=el.getAttribute('data-i18n'); if(el.getAttribute('data-i18n-html')==='1')el.innerHTML=t(k); else el.textContent=t(k); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{ el.placeholder=t(el.getAttribute('data-i18n-ph')); }); }
function chooseLang(code){ if(!LANGS[code])return; try{localStorage.setItem(LS_LANG,code);}catch(e){} UI_LANG=code;
  document.documentElement.lang=code; document.documentElement.dir=LANGS[code].dir;
  const ov=document.getElementById('lang-chooser'); if(ov)ov.classList.add('closing');
  setTimeout(()=>location.reload(),320); }
function setLang(code){ if(!LANGS[code]||code===UI_LANG)return; try{localStorage.setItem(LS_LANG,code);}catch(e){} location.reload(); }
function setTheme(v){ try{localStorage.setItem('splus_theme',v);}catch(e){}
  document.documentElement.classList.toggle('light',v==='light');
  const m=document.querySelector('meta[name="theme-color"]'); if(m)m.content=v==='light'?'#f2f3f7':'#000000';
  pfSyncThemeFab(); toast(t('toast.saved')); }
const FAB_SUN='<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke-linecap="round"/></svg>';
const FAB_MOON='<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.4 14.2A8.5 8.5 0 0 1 9.8 3.6a8.5 8.5 0 1 0 10.6 10.6z" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function pfSyncThemeFab(){ const f=document.getElementById('theme-fab'); if(f)f.innerHTML=document.documentElement.classList.contains('light')?FAB_MOON:FAB_SUN; }
function pfToggleTheme(){ setTheme(document.documentElement.classList.contains('light')?'dark':'light'); }
/* ── subtitle (CC) appearance settings — custom renderer, site fonts, preview ── */
const CC_SIZES=[1,1.15,1.35,1.6];
const CC_POS_PCTS=['3.5%','8%','13.5%','19%'];
const CC_SAMPLES={en:'This is how your subtitles will look.',ara:'هكذا ستظهر الترجمة لديك.',fre:'Voici à quoi ressembleront vos sous-titres.',tur:'Altyazılarınız böyle görünecek.'};
function ccNormSize(v){ let n=parseFloat(v); if(isNaN(n))n=1.15; let best=CC_SIZES[0],d=99; CC_SIZES.forEach(s=>{ const dd=Math.abs(s-n); if(dd<d){ d=dd; best=s; } }); return best; }
function ccGet(){
  let col=localStorage.getItem('splus_cc_color')||'#ffffff'; if(col==='#ffe100')col='#ffe14d';
  let bgv=localStorage.getItem('splus_cc_bg'); if(bgv==='0.95')bgv='1';
  return { size:ccNormSize(localStorage.getItem('splus_cc_size')||'1.15'),
    col:col,
    bg:(bgv==null?'0':bgv),
    stroke:(localStorage.getItem('splus_cc_stroke')==null?'1':(localStorage.getItem('splus_cc_stroke')==='1'?'1':'0')),
    pos:(localStorage.getItem('splus_cc_pos')==null?'1':localStorage.getItem('splus_cc_pos')) };
}
function pfApplyCC(){
  const c=ccGet();
  const bgc=(+c.bg<=0)?'rgba(0,0,0,0)':('rgba(0,0,0,'+c.bg+')');
  const rs=document.documentElement.style;
  let pi=parseInt(c.pos); if(isNaN(pi)||pi<0||pi>3)pi=1;
  rs.setProperty('--cc-size',String(c.size));
  rs.setProperty('--cc-col',c.col);
  rs.setProperty('--cc-bg',bgc);
  rs.setProperty('--cc-pos',CC_POS_PCTS[pi]);
  rs.setProperty('--cc-sh', c.stroke==='1'
    ? '.05em .05em 0 rgba(0,0,0,.85),-.05em -.05em 0 rgba(0,0,0,.85),.05em -.05em 0 rgba(0,0,0,.85),-.05em .05em 0 rgba(0,0,0,.85),.03em 0 0 rgba(0,0,0,.85),0 .03em 0 rgba(0,0,0,.85),0 .12em .3em rgba(0,0,0,.45)'
    : '0 1px 3px rgba(0,0,0,.55)');
}
function setCCSetting(k,v){
  const key={size:'splus_cc_size',color:'splus_cc_color',bg:'splus_cc_bg',stroke:'splus_cc_stroke',pos:'splus_cc_pos'}[k];
  if(!key)return;
  try{ localStorage.setItem(key,String(v)); }catch(e){}
  pfApplyCC(); ccRepaintAll();
}
function ccReset(){ ['splus_cc_size','splus_cc_color','splus_cc_bg','splus_cc_stroke','splus_cc_pos','splus_cc_prev_lang'].forEach(k=>{ try{ localStorage.removeItem(k); }catch(e){} }); pfApplyCC(); ccRepaintAll(); toast(t('toast.saved')); }
function ccRepaintAll(){
  pfApplyCC();
  const pb=document.getElementById('cc-page-body'); if(pb)pb.innerHTML=ccPanelHTML();
  if(typeof PF!=='undefined'&&PF&&PF.ccViewOpen&&PF.els&&PF.els.av)pfViewCC();
}
function setCCPrevLang(l){ try{ localStorage.setItem('splus_cc_prev_lang',l); }catch(e){} ccRepaintAll(); }
function ccChipsRow(label,opts,cur,key){
  return '<div class="pf-set-row"><span class="pf-set-lab">'+esc(label)+'</span><div class="pf-chips">'
    +opts.map(o=>'<button class="pf-chip'+(String(o[0])===String(cur)?' on':'')+'" onclick="setCCSetting(\''+key+'\',\''+String(o[0]).replace(/'/g,"\\'")+'\');ccRepaintAll()">'+esc(o[1])+'</button>').join('')
    +'</div></div>';
}
function ccPreviewHTML(){
  const dfl={en:'en',ar:'ara',fr:'fre',tr:'tur'}[UI_LANG]||'en';
  const cur=localStorage.getItem('splus_cc_prev_lang')||dfl;
  const chips=[['en','sublang.en'],['ara','sublang.ara'],['fre','sublang.fre'],['tur','sublang.tur']]
    .map(o=>'<button class="pf-chip'+(cur===o[0]?' on':'')+'" onclick="setCCPrevLang(\''+o[0]+'\')">'+esc(t(o[1]))+'</button>').join('');
  return '<div class="pf-set-row"><span class="pf-set-lab">'+esc(t('cc.preview'))+'</span>'
    +'<div class="pf-cc-prev"><div class="cc-prev-screen"><div class="pf-cc-live" dir="auto"><span>'+esc(CC_SAMPLES[cur]||CC_SAMPLES.en)+'</span></div></div></div>'
    +'<div class="pf-chips">'+chips+'</div></div>';
}
function ccPanelHTML(){
  const c=ccGet();
  return ccChipsRow(t('settings.ccSize'),[['1',t('cc.s')],['1.15',t('cc.m')],['1.35',t('cc.l')],['1.6',t('cc.xl')]],c.size,'size')
    +ccChipsRow(t('settings.ccColor'),[['#ffffff',t('cc.white')],['#ffe14d',t('cc.yellow')]],c.col,'color')
    +ccChipsRow(t('settings.ccBg'),[['0',t('cc.none')],['0.55',t('cc.dim')],['1',t('cc.solid')]],c.bg,'bg')
    +ccChipsRow(t('cc.stroke'),[['1',t('cc.on')],['0',t('cc.off')]],c.stroke,'stroke')
    +ccChipsRow(t('cc.pos'),[['0',t('cc.p0')],['1',t('cc.p1')],['2',t('cc.p2')],['3',t('cc.p3')]],c.pos,'pos')
    +ccPreviewHTML()
    +'<div class="pf-set-row" style="padding-top:2px;"><button class="modal-btn-secondary" style="width:auto;padding:9px 18px;margin:0;align-self:flex-start;" onclick="ccReset()">'+esc(t('cc.reset'))+'</button></div>';
}
function initI18n(){
  applyLangDom();
  pfApplyCC();
  const ccb=document.getElementById('cc-page-body'); if(ccb)ccb.innerHTML=ccPanelHTML();
  if(!UI_LANG){ const ov=document.getElementById('lang-chooser');
    if(ov){ ov.classList.add('on');
      const nav=(navigator.language||'en').toLowerCase().slice(0,2); const sug=LANGS[nav]?nav:'en';
      const el=ov.querySelector('.lc-opt[data-lc="'+sug+'"]'); if(el)el.classList.add('sug'); } }
  const lc=document.getElementById('list-count'); if(lc)lc.textContent=t('list.savedCount',{n:myList.length});
}

/* ═══════════ SCREENIFY+ SOURCES (direct streams, no embeds) ═══════════ */
let SRC_G='', TARBOOSH='', SRC_EMBED='';   /* upstream endpoints live server-side in /api/sources */
async function loadEndpoints(){ try{ const r=await fetch('/api/sources',{cache:'no-store'}); const j=await r.json(); if(j&&j.global)SRC_G=j.global; if(j&&j.tarboosh)TARBOOSH=j.tarboosh; if(j&&j.cinesrc)SRC_EMBED=j.cinesrc; }catch(e){} }
let srcGInfo=null, srcAInfo=null, srcChecking=false;
function pfFetch(url,ms,opts){ const c=new AbortController(); const t=setTimeout(()=>c.abort(),ms||15000); return fetch(url,{signal:c.signal,...(opts||{})}).finally(()=>clearTimeout(t)); }
async function srcProbe(url){
  /* one probe = manifest fetch plus a single silent retry: transient Wi-Fi/LTE drops
     and slow TV-browser startups used to flip the status dot red for the whole session */
  let err=null;
  for(let a=0;a<2;a++){
    try{
      const r=await pfFetch(url+'/manifest.json',15000);
      if(!r.ok){ const e=new Error('http'); e.http=r.status; throw e; }
      return await r.json();
    }
    catch(e){ err=e; if(a===0)await new Promise(res=>setTimeout(res,1200)); }
  }
  throw err;
}
function pfUnrWhy(e){
  if(typeof navigator!=='undefined'&&!navigator.onLine)return 'offline';
  if(e&&e.http)return 'HTTP '+e.http;
  if(e&&e.name==='AbortError')return 'timeout';
  if(e&&e.name==='SyntaxError')return 'bad data';
  return 'network/DNS'; /* fetch TypeError: DNS failure, refused, CORS or an extension block */
}
let srcGen=0;
async function pfDnsOk(host){
  /* public DoH resolvers bypass the device's own DNS settings: if they answer for the
     domain, it is alive worldwide and the probe failure is purely local — a browser
     filter, the router's DNS or the ISP. Null = both resolvers unreachable. */
  try{ const r=await pfFetch('https://cloudflare-dns.com/dns-query?name='+host+'&type=A',8000,{headers:{accept:'application/dns-json'}}); const j=await r.json();
    if(typeof j.Status==='number')return j.Status===0&&(j.Answer||[]).some(a=>a.type===1&&a.data!=='0.0.0.0');
  }catch(e){}
  try{ const r=await pfFetch('https://dns.google/resolve?name='+host+'&type=A',8000); const j=await r.json();
    if(typeof j.Status==='number')return j.Status===0&&(j.Answer||[]).some(a=>a.type===1&&a.data!=='0.0.0.0');
  }catch(e){}
  return null;
}
function pfDiagnoseAfter(e,gen,verEl,dotEl,url){
  /* deep check after a network-level probe failure: dead domain vs blocked locally */
  if(!e||e.http||e.name==='AbortError'||e.name==='SyntaxError')return;
  const host=url.replace(/^https?:\/\//,'').split('/')[0];
  pfDnsOk(host).then(ok=>{
    if(gen!==srcGen||!verEl.isConnected||dotEl.classList.contains('on'))return;
    if(ok===false)verEl.textContent=t('settings.unreachable')+' · dns-blocked';
    else if(ok===true)verEl.textContent=t('settings.unreachable')+' · blocked locally';
  }).catch(()=>{});
}
async function srcCheck(manual){
  const gd=document.getElementById('src-g-dot'); if(!gd||srcChecking)return;
  srcChecking=true; const gen=++srcGen;
  const gv=document.getElementById('src-g-ver'),ad=document.getElementById('src-a-dot'),av=document.getElementById('src-a-ver');
  try{
    if(!srcGInfo){ gv.textContent=t('settings.checking'); srcGInfo=await srcProbe(SRC_G); }
    gv.textContent='v'+(srcGInfo.version||'?')+' · '+t('settings.connected'); gd.className='pf-dot on'; if(manual)toast(t('toast.connected'));
  }catch(e){ gv.textContent=t('settings.unreachable')+' · '+pfUnrWhy(e); gd.className='pf-dot off'; pfDiagnoseAfter(e,gen,gv,gd,SRC_G); if(manual)toast(t('toast.srcUnreachable')); }
  try{
    if(!srcAInfo){ av.textContent=t('settings.checking'); srcAInfo=await srcProbe(TARBOOSH); }
    av.textContent='v'+(srcAInfo.version||'?')+' · '+t('settings.connected'); ad.className='pf-dot on';
  }catch(e){ av.textContent=t('settings.unreachable')+' · '+pfUnrWhy(e); ad.className='pf-dot off'; pfDiagnoseAfter(e,gen,av,ad,TARBOOSH); }
  srcChecking=false;
}
/* a failed check no longer sticks until the next Settings visit: re-probe when the
   connection comes back or the app returns to the foreground (TV sleep/wake) */
window.addEventListener('online',()=>{ if(!srcGInfo||!srcAInfo)srcCheck(); });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&(!srcGInfo||!srcAInfo))srcCheck(); });
function pfQOf(st){ const t=((st.name||'')+' '+(st.title||'')+' '+(st.description||''));
  if(/(\b4K\b|2160p|UHD)/i.test(t))return 2160;
  const m=t.match(/(\d{3,4})\s*p/i); return m?parseInt(m[1],10):0; }
function pfAudioScore(st,kind){ /* 3 = web-safe audio (HLS/AAC), 0 = risky (AC3/DTS silences in many browsers) */
  if(kind==='hls')return 3;
  const d=((st.name||'')+' '+(st.title||'')+' '+(st.description||'')).toLowerCase();
  if(/aac|he-?aac/.test(d))return 3;
  if(/ddp|e-?ac-?3|ac-?3|dd[ ._-]?5|dd\+|dts|true-?hd|dolby|atmos/.test(d))return 0;
  return 1; }
function pfTagOf(st,kind){ if(kind==='hls')return 'HLS';
  const d=((st.name||'')+' '+(st.title||'')+' '+(st.description||'')).toLowerCase();
  if(/(x265|hevc|h\.?265|dolby.?vision|\bdv\b|hdr)/.test(d))return 'HEVC';
  if(/(x264|avc1|h\.?264)/.test(d))return 'H.264';
  return 'Direct'; }
function pfHostScore(h){ return /pixeldrain\./.test(h)?1:2; }
function pfClassify(u,host){
  if(/\.m3u8(\?|#|$)/i.test(u))return 'hls';
  /* Tarboosh serves HLS through a mediaflow proxy whose URL path ends in video.mp4 — the
     content-type is really application/vnd.apple.mpegurl, so it must play via hls.js */
  if(/mediaflow-proxy|\/proxy\/stream\//i.test(u))return 'hls';
  if(/\.r2\.cloudflarestorage\.com$/.test(host))return 'file';
  if(/(^|\.)pixeldrain\.(com|dev)$/.test(host)&&/\/(api\/)?file\//.test(u))return 'file';
  if(/\.(mp4|m4v|webm|mov|mkv|avi|ts)(\?|#|$)/i.test(u))return 'file';
  return null;   /* gateway pages (hubcloud ?id=, html) & junk are skipped */
}
const pfImdbCache={};
async function pfImdbId(id,t){ const k=t+'/'+id; if(pfImdbCache[k]!==undefined)return pfImdbCache[k];
  let v=''; try{ const j=await api(`/${t}/${id}/external_ids`); if(j&&j.imdb_id)v=String(j.imdb_id).replace(/^tt/,''); }catch(e){}
  pfImdbCache[k]=v; return v; }
const pfOrigCache={};
async function pfOrigLang(id,t){ const k=t+'/'+id; if(pfOrigCache[k]!==undefined)return pfOrigCache[k];
  let v=''; try{ const d=await api(`/${t}/${id}`); v=(d&&d.original_language)||''; }catch(e){}
  pfOrigCache[k]=v; return v; }
function pfDubOf(st){ /* detect dub/language variant from the stream title/description (Stremio-style) */
  const d=((st.name||'')+' '+(st.title||'')+' '+(st.description||'')).toLowerCase();
  if(/arabic|\bara\b|عرب|مترجم/.test(d))return 'ara';
  if(/turkish|türk|turk|\btr\b/.test(d))return 'tur';
  if(/\bmulti\b/.test(d))return 'multi';
  if(/english|\beng\b|\ben\b/.test(d))return 'eng';
  return ''; }
function dubName(k){ return {ara:t('sublang.ara'),tur:t('sublang.tur'),eng:t('sublang.en'),multi:t('player.dubMulti')}[k]||String(k).toUpperCase(); }
async function fetchStreams(id,t,s,e){
  const [imdb,orig]=await Promise.all([pfImdbId(id,t),pfOrigLang(id,t)]);           /* tt ids unlock direct-file sources */
  const sp=t==='tv'?`${s}:${e}`:'';
  const mk=(base,kind)=>t==='tv'?`${base}/stream/series/${kind}:${sp}.json`:`${base}/stream/movie/${kind}.json`;
  const paths=[
    {p:mk(SRC_G,'tmdb:'+id),o:'g'},
    ...(imdb?[{p:mk(SRC_G,'tt'+imdb),o:'g'}]:[]),
    {p:mk(TARBOOSH,'tmdb:'+id),o:'tb'},
    ...(imdb?[{p:mk(TARBOOSH,'tt'+imdb),o:'tb'}]:[])
  ];
  const rs=await Promise.allSettled(paths.map(x=>pfFetch(x.p,12000).then(r=>{ if(!r.ok)throw new Error('addon '+r.status); return r.json(); })));
  const all=[]; rs.forEach((x,pi)=>{ if(x.status==='fulfilled'&&x.value&&x.value.streams)x.value.streams.forEach(st=>{ if(st)all.push({st,origin:paths[pi].o}); }); });
  if(!all.length){ if(rs[0]&&rs[0].status==='rejected')throw rs[0].reason||new Error('addon'); return []; }
  const seen={},out=[];
  all.forEach(o=>{
    const st=o.st;
    if(st.externalUrl)return;   /* donation/announcement entries */
    if(!st.url)return;
    let u=String(st.url).trim(); if(u.startsWith('http://'))u='https://'+u.slice(7);
    let host=''; try{host=new URL(u).hostname.replace('www.','');}catch(e2){return;}
    const kind=pfClassify(u,host); if(!kind)return;
    if(seen[u])return; seen[u]=1;
    const q=pfQOf(st);
    const label=q?q+'p':(kind==='hls'?'HLS':'Stream');
    out.push({url:u,kind,q,label,tag:pfTagOf(st,kind),audio:pfAudioScore(st,kind),host,hs:pfHostScore(host),origin:o.origin,dub:pfDubOf(st)});
  });
  /* preferred dub (Stremio-like) first, then audio reliability, then quality — a stream that
     actually has sound beats a silent 4K file. Non-Arabic/Turkish titles push Tarboosh sources
     to the very end; Arabic/Turkish titles boost their matching dubs instead. */
  const isArTr=(orig==='ar'||orig==='tr');
  const prefDub=localStorage.getItem('lwa_pf_dublang')||'auto';
  const dubRank=x=>{ if(prefDub!=='auto'&&x.dub===prefDub)return 3;
    if(isArTr&&(x.dub==='ara'||x.dub==='tur'))return 2;
    if(x.dub==='multi')return 1; return 0; };
  const tbPen=x=>(!isArTr&&x.origin==='tb')?1:0;
  out.sort((a,b)=>{ const dr=dubRank(b)-dubRank(a); if(dr)return dr;
    const tp=tbPen(a)-tbPen(b); if(tp)return tp;
    return (b.audio-a.audio)||(b.q-a.q)||((b.kind==='hls')-(a.kind==='hls'))||(b.hs-a.hs); });
  const pref=localStorage.getItem('lwa_hdhub_q')||'auto';
  if(pref!=='auto'&&out.length){ const top=out[0].audio; const i=out.findIndex(x=>x.audio===top&&x.q===parseInt(pref,10));
    if(i>0)out.unshift(out.splice(i,1)[0]); }
  return out;
}

/* ═══════════ CINESRC EMBED (non-Arabic/Turkish titles) ═══════════ */
/* Third-party player (CineSrc — TMDB-id based) inside a sandboxed iframe. The sandbox
   deliberately omits allow-popups / allow-top-navigation, so the embed's ad popups and
   page redirects are blocked — that is the "adblocker on top" layer. */
function pfEmbedUrl(P){
  const base=String(SRC_EMBED||'https://cinesrc.st/embed').replace(/\/+$/,'');
  return P.t==='tv' ? (base+'/tv/'+P.id+'?s='+P.s+'&e='+P.e) : (base+'/movie/'+P.id);
}
function pfEmbedTeardown(){
  const w=document.getElementById('pf-embed'); if(w){ w.hidden=true; w.innerHTML=''; }
  const st=document.getElementById('pf-stage'); if(st)st.classList.remove('embed');
  PF.embed=false;
}
function pfEmbedStart(P){
  return new Promise(res=>{
    pfEmbedTeardown();
    const w=document.getElementById('pf-embed'); if(!w)return res(false);
    PF.embed=true;
    const st=document.getElementById('pf-stage'); if(st)st.classList.add('embed');
    w.innerHTML='';
    const ifr=document.createElement('iframe');
    ifr.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms allow-presentation');
    ifr.setAttribute('allow','autoplay; fullscreen; encrypted-media; picture-in-picture');
    ifr.setAttribute('allowfullscreen','');
    ifr.title=P.tt||'CineSrc';
    let done=false;
    const tmo=setTimeout(()=>{ if(done)return; done=true; pfEmbedTeardown(); res(false); },14000);
    ifr.addEventListener('load',()=>{ if(done)return; done=true; clearTimeout(tmo);
      pfSpin(false); res(true); });
    ifr.src=pfEmbedUrl(P);
    w.appendChild(ifr); w.hidden=false;
    PF.open=true; PF.started=true;
  });
}

/* ═══════════ SMOOTH NATIVE PLAYER ENGINE ═══════════ */
const PF={open:false,started:false,busy:false,teardown:false,hls:null,v:null,els:{},curP:null,sources:[],srcIdx:-1,
  srcCache:{},posKey:'',resumeAt:0,attempts:0,hideTmr:null,watchTmr:null,autoTmr:null,reTmr:null,nextTmr:null,
  saveLast:0,stall:0,seeking:false,ui:false,speed:1,lastTouch:0,tapT:0,tapX:0,tapTimer:null,nextEp:null,
  subDelay:0,sleepEnd:0,sleepTmr:null,qcap:'',skipDone:{},
  audioSel:[],audioIdx:0,audioAutoSet:false,audioSwapN:0,audioFallbackN:0,audioTried:{},audioCheckN:0,audioAttachAt:0,audioTmr:null,
  subLang:'',subIdx:-1,subGroups:null,subCache:{},subTriedKey:null,showDet:null,badSrc:{},lastBufEnd:0,silentN:0,lastPos:0};

const PF_SVG_PLAY='<svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
const PF_SVG_PAUSE='<svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg>';
const PF_SVG_RW='<svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"/></svg>';
const PF_SVG_FF='<svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M13 6v12l8.5-6L13 6zM12.5 12L4 6v12l8.5-6z"/></svg>';
const PF_SVG_VOLH='<svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const PF_SVG_VOLL='<svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8a5 5 0 0 1 0 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const PF_SVG_MUTE='<svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3z"/><line x1="16" y1="9" x2="22" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="22" y1="9" x2="16" y2="15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const PF_SVG_FS='<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>';
const PF_SVG_FSX='<svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 8h3a2 2 0 0 0 2-2V3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M21 16h-3a2 2 0 0 0-2 2v3"/></svg>';
const PF_SVG_RW10='<svg width="23" height="23" viewBox="0 0 24 24" fill="none"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="15.5" text-anchor="middle" font-size="6.9" font-weight="800" fill="currentColor" font-family="Plus Jakarta Sans,system-ui,sans-serif">10</text></svg>';
const PF_SVG_FF10='<svg width="23" height="23" viewBox="0 0 24 24" fill="none"><path d="M12 5V1l5 5-5 5V7c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6h2c0 4.42-3.58 8-8 8s-8-3.58-8-8 3.58-8 8-8z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><text x="12" y="15.5" text-anchor="middle" font-size="6.9" font-weight="800" fill="currentColor" font-family="Plus Jakarta Sans,system-ui,sans-serif">10</text></svg>';

const PF_HLS_CFG=()=>({enableWorker:true,lowLatencyMode:false,maxBufferLength:45,maxMaxBufferLength:150,backBufferLength:60,
  startLevel:-1,abrEwmaDefaultEstimate:1500000,abrBandWidthFactor:.9,abrBandWidthUpFactor:.8,
  manifestLoadingMaxRetry:3,manifestLoadingRetryDelay:800,manifestLoadingMaxRetryTimeout:5000,
  levelLoadingMaxRetry:6,levelLoadingRetryDelay:800,fragLoadingMaxRetry:8,fragLoadingRetryDelay:800,fragLoadingMaxRetryTimeout:8000,
  nudgeMaxRetry:10,nudgeOffset:.1});

function pfInit(){
  if(PF.v)return;
  const g=id=>document.getElementById(id);
  PF.v=g('pf-video');
  PF.els={stage:g('pf-stage'),poster:g('pf-poster'),spin:g('pf-spinner'),status:g('pf-status'),osd:g('pf-osd'),
    title:g('pf-title'),sub:g('pf-sub'),seek:g('pf-seek'),seekPlay:g('pf-seek-play'),
    seekBuf:g('pf-seek-buf'),thumb:g('pf-thumb'),bubble:g('pf-bubble'),bubT:g('pf-bub-t'),cur:g('pf-cur'),dur:g('pf-dur'),
    big:g('pf-bigplay'),menu:g('pf-menu'),av:g('pf-av'),speedP:g('pf-speed'),epsFull:g('pf-eps-full'),
    err:g('pf-error'),errT:g('pf-err-title'),
    errM:g('pf-err-msg'),nextP:g('pf-next'),nextT:g('pf-next-title'),cring:g('pf-cring'),cnum:g('pf-cnum'),
    ripL:g('pf-rip-l'),ripR:g('pf-rip-r'),vol:g('pf-vol'),mute:g('pf-mute'),playBtn:g('pf-play'),
    qbtn:g('pf-qbtn'),qlabel:g('pf-qlabel'),sbtn:g('pf-sbtn'),fs:g('pf-fs'),pip:g('pf-pip'),nxt:g('pf-nextbtn')};
  PF.els.playBtn.innerHTML=PF_SVG_PLAY;
  document.getElementById('pf-b10').innerHTML=PF_SVG_RW10;
  document.getElementById('pf-f10').innerHTML=PF_SVG_FF10;
  PF.els.fs.innerHTML=PF_SVG_FS;
  PF.autoNext=localStorage.getItem('lwa_pf_autonext')!=='0';
  const sv=localStorage.getItem('lwa_pf_vol'); PF.v.volume=sv==null?1:Math.max(0,Math.min(1,+sv));
  PF.v.muted=localStorage.getItem('lwa_pf_mute')==='1';
  PF.els.vol.value=PF.v.muted?0:PF.v.volume;
  PF.speed=+(localStorage.getItem('lwa_pf_speed')||1); PF.v.playbackRate=PF.speed; PF.els.sbtn.textContent=PF.speed+'x';
  PF.subDelay=Math.max(-30000,Math.min(30000,+(localStorage.getItem('lwa_pf_subdelay')||0)||0));
  PF.qcap=localStorage.getItem('lwa_pf_qcap')||'';
  const cst=document.getElementById('pf-cast'); if(cst&&(('remote' in PF.v)||('webkitShowPlaybackTargetPicker' in PF.v)))cst.style.display='';
  pfVolIcon();
  if(!document.pictureInPictureEnabled)PF.els.pip.style.display='none';
  if(matchMedia('(pointer:coarse)').matches)PF.els.stage.classList.add('touch');

  PF.v.addEventListener('timeupdate',()=>{ pfCCPaint(); pfSkipIntroTick(); if(PF.seeking)return; pfPaintProgress();
    if(PF.v.duration&&Date.now()-PF.saveLast>5000){PF.saveLast=Date.now();pfSaveProgress(PF.v.currentTime,PF.v.duration);} });
  PF.v.addEventListener('progress',pfPaintBuf);
  PF.v.addEventListener('loadedmetadata',()=>{ PF.els.dur.textContent=pfFmt(PF.v.duration); pfSyncAudio(); });
  PF.v.addEventListener('waiting',()=>{ if(PF.open&&!PF.v.paused)pfSpin(true,t('player.buffering')); });
  PF.v.addEventListener('playing',()=>{ if(PF.open){pfSpin(false);PF.els.poster.classList.add('hide');PF.els.big.classList.add('hide');PF.els.playBtn.innerHTML=PF_SVG_PAUSE;pfStartAudioWatch();} });
  PF.v.addEventListener('pause',()=>{ PF.els.big.classList.remove('hide'); PF.els.playBtn.innerHTML=PF_SVG_PLAY; if(PF.ui!==undefined)pfShowUI(); });
  PF.v.addEventListener('ended',()=>{ if(PF.curP&&PF.curP.t==='tv'&&PF.nextEp&&PF.autoNext!==false)pfShowNext(); else pfShowUI(); });
  PF.v.addEventListener('error',()=>{ if(PF.teardown)return; if(PF.open&&!PF.busy)pfQueueReattach(); });
  document.addEventListener('fullscreenchange',()=>{ PF.els.fs.innerHTML=document.fullscreenElement?PF_SVG_FSX:PF_SVG_FS; });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden&&PF.open&&PF.v.duration)pfSaveProgress(PF.v.currentTime,PF.v.duration); });

  /* seek bar */
  const sk=PF.els.seek;
  const frac=ev=>{ const r=sk.getBoundingClientRect(); return Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)); };
  const paint=ev=>{ const f=frac(ev),d=PF.v.duration; if(!d)return;
    PF.els.seekPlay.style.width=(f*100)+'%'; PF.els.thumb.style.left=(f*100)+'%';
    const b=PF.els.bubble; b.style.display='block'; b.style.left=(f*100)+'%';
    PF.els.bubT.textContent=pfFmt(f*d); const cv=document.getElementById('pf-prevcv'); if(cv)cv.hidden=true;
    PF.els.cur.textContent=pfFmt(f*d); };
  sk.addEventListener('pointerdown',ev=>{ if(!PF.v.duration)return; PF.seeking=true; sk.classList.add('drag'); try{sk.setPointerCapture(ev.pointerId);}catch(e){} paint(ev); ev.preventDefault(); });
  sk.addEventListener('pointermove',ev=>{ if(PF.seeking)paint(ev); else if(PF.v.duration){ const f=frac(ev),b=PF.els.bubble,bt=PF.els.bubT; b.style.display='block'; b.style.left=(f*100)+'%'; bt.textContent=pfFmt(f*PF.v.duration); pfPrevShow(f); } });
  sk.addEventListener('pointerup',ev=>{ if(!PF.seeking)return; PF.seeking=false; sk.classList.remove('drag'); const d=PF.v.duration; if(d)PF.v.currentTime=frac(ev)*d; PF.els.bubble.style.display='none'; pfShowUI(); });
  sk.addEventListener('pointercancel',()=>{ PF.seeking=false; sk.classList.remove('drag'); PF.els.bubble.style.display='none'; });
  sk.addEventListener('pointerleave',()=>{ if(!PF.seeking)PF.els.bubble.style.display='none'; });

  /* volume */
  PF.els.vol.addEventListener('input',function(){ PF.v.volume=+this.value; PF.v.muted=this.value==0; pfVolIcon(); localStorage.setItem('lwa_pf_vol',this.value); localStorage.setItem('lwa_pf_mute',PF.v.muted?'1':'0'); });

  /* hold-to-2x (touch): press & hold the right side to temporarily speed up, release to restore */
  PF.els.stage.addEventListener('pointerdown',ev=>{ if(ev.pointerType!=='touch')return;
    if(ev.target.closest('#pf-bottom,#pf-top,.pf-pop,.pf-panel,#pf-bigplay,#pf-spinner,#pf-eps-full'))return;
    PF.holdX=ev.clientX; clearTimeout(PF.holdTmr);
    PF.holdTmr=setTimeout(()=>{ PF.holdTmr=null;
      const v=PF.v; if(!PF.open||!v||v.paused||PF.busy)return;
      if(PF.holdX<innerWidth*.45)return;
      PF.holdRate=true; v.playbackRate=2; pfRipple(1); pfOSD(t('player.hold2x')); },500); });
  PF.els.stage.addEventListener('pointermove',ev=>{ if(ev.pointerType==='touch'&&PF.holdTmr&&Math.abs(ev.clientX-(PF.holdX||0))>16){ clearTimeout(PF.holdTmr); PF.holdTmr=null; } });
  PF.els.stage.addEventListener('pointercancel',()=>{ clearTimeout(PF.holdTmr); PF.holdTmr=null;
    if(PF.holdRate){ PF.holdRate=false; if(PF.v)PF.v.playbackRate=PF.speed||1; } });

  /* mouse & touch surface */
  PF.els.stage.addEventListener('pointermove',ev=>{ if(ev.pointerType==='touch')return; if(!PF.ui)pfShowUI(); else pfScheduleHide(); });
  PF.els.stage.addEventListener('click',ev=>{
    if(Date.now()-PF.lastTouch<600)return;
    if(ev.target.closest('#pf-bottom,#pf-top,.pf-pop,.pf-panel,#pf-bigplay,#pf-spinner,#pf-eps-full'))return;
    const pv=PF.v; if(pv.paused){ const p=pv.play(); if(p&&p.catch)p.catch(()=>{}); } else pv.pause(); pfShowUI();
  });
  PF.els.stage.addEventListener('dblclick',ev=>{
    if(Date.now()-PF.lastTouch<600)return;
    if(ev.target.closest('#pf-bottom,#pf-top,.pf-pop,.pf-panel,#pf-bigplay,#pf-spinner,#pf-eps-full'))return;
    pfToggleFull();
  });
  PF.els.stage.addEventListener('pointerup',ev=>{
    if(ev.pointerType!=='touch')return; PF.lastTouch=Date.now();
    if(PF.holdTmr){ clearTimeout(PF.holdTmr); PF.holdTmr=null; }
    if(PF.holdRate){ PF.holdRate=false; PF.v.playbackRate=PF.speed||1; PF.tapT=0; pfOSD(t('player.speed',{s:PF.speed||1})); return; }
    if(ev.target.closest('#pf-bottom,#pf-top,.pf-pop,.pf-panel,#pf-bigplay,#pf-spinner,#pf-eps-full'))return;
    const now=Date.now(),w=innerWidth,x=ev.clientX;
    if(now-PF.tapT<330&&Math.abs(x-PF.tapX)<90){
      clearTimeout(PF.tapTimer); PF.tapT=0;
      const dir=x<w*.45?-1:(x>w*.55?1:0);
      if(dir){ pfRipple(dir); pfDoSeek(dir*10,true); } else pfToggleUI();
      return;
    }
    PF.tapT=now; PF.tapX=x;
    PF.tapTimer=setTimeout(()=>{ pfToggleUI(); },300);
  });

  /* keyboard */
  document.addEventListener('keydown',e=>{
    if(!document.getElementById('player-modal').classList.contains('on'))return;
    const k=e.key.toLowerCase();
    if(PF.embed){ if(k==='escape'||k==='backspace')closePlayer(); return; }   /* the embed player handles its own keys */
    if(k===' '||k==='k'){ e.preventDefault(); pfTogglePlay(); }
    else if(k==='arrowright'){ e.preventDefault(); pfDoSeek(10,true); }
    else if(k==='arrowleft'){ e.preventDefault(); pfDoSeek(-10,true); }
    else if(k==='arrowup'){ e.preventDefault(); pfBumpVol(.05); }
    else if(k==='arrowdown'){ e.preventDefault(); pfBumpVol(-.05); }
    else if(k==='m'){ pfToggleMute(); }
    else if(k==='['){ pfSubDelay(-250); }
    else if(k===']'){ pfSubDelay(250); }
    else if(k==='f'){ pfToggleFull(); }
    else if(k==='c'){ pfPop('pf-av'); }
    else if(k==='a'){ pfPop('pf-av'); }
    else if(k==='e'){ pfToggleEps(); }
    else if(k==='n'){ if(PF.nextEp)pfGoNext(); }
    else if(k==='escape'){ const ef=document.getElementById('pf-eps-full'); if(ef&&ef.classList.contains('on'))pfToggleEps(false); else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{}); else closePlayer(); }
    else if(/^[0-9]$/.test(k)&&PF.v.duration){ PF.v.currentTime=PF.v.duration*(+k/10); pfOSD(t('player.jump',{time:pfFmt(PF.v.currentTime)})); }
  });
}

function pfFmt(t){ t=Math.max(0,Math.floor(t||0)); const h=Math.floor(t/3600),m=Math.floor((t%3600)/60),s=t%60;
  return h?`${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${m}:${String(s).padStart(2,'0')}`; }
let pfOsdT=null;
function pfOSD(txt){ const o=PF.els.osd; if(!o)return; o.textContent=txt; o.classList.add('show'); clearTimeout(pfOsdT); pfOsdT=setTimeout(()=>o.classList.remove('show'),1000); }
function pfSpin(on,msg){ const s=PF.els.spin; if(!s)return; s.style.display=on?'flex':'none'; if(msg)PF.els.status.textContent=msg; if(on&&PF.els.big)PF.els.big.classList.add('hide'); }
function pfBadge(txt){ pfQLabel(txt); }
function pfQLabel(txt){ const q=PF.els&&PF.els.qlabel; if(q&&txt)q.textContent=txt; }
function pfVolIcon(){ const v=PF.v; if(!v||!PF.els.mute)return; PF.els.mute.innerHTML=(v.muted||v.volume===0)?PF_SVG_MUTE:(v.volume<.5?PF_SVG_VOLL:PF_SVG_VOLH); }
function pfShowUI(){ PF.ui=true; PF.els.stage.classList.add('ui'); pfScheduleHide(); }
function pfHideUI(){ PF.ui=false; PF.els.stage.classList.remove('ui'); PF.els.menu.classList.remove('open'); PF.els.av.classList.remove('open'); PF.els.speedP.classList.remove('open'); }
function pfToggleUI(){ PF.ui?pfHideUI():pfShowUI(); }
function pfScheduleHide(){ clearTimeout(PF.hideTmr); PF.hideTmr=setTimeout(()=>{ if(PF.open&&!PF.v.paused&&!PF.seeking)pfHideUI(); },3200); }
function pfRipple(dir){ const r=dir<0?PF.els.ripL:PF.els.ripR; r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); }
function pfPaintProgress(){ const v=PF.v; if(!v||!v.duration)return; const f=v.currentTime/v.duration*100;
  PF.els.seekPlay.style.width=f+'%'; PF.els.thumb.style.left=f+'%'; PF.els.cur.textContent=pfFmt(v.currentTime); }
function pfPaintBuf(){ const v=PF.v; if(!v||!v.duration||!v.buffered.length)return;
  PF.els.seekBuf.style.width=(v.buffered.end(v.buffered.length-1)/v.duration*100)+'%'; }

function pfTogglePlay(){ const v=PF.v; if(!v)return; if(v.paused){v.play().catch(()=>{});pfOSD(t('player.play'));}else{v.pause();pfOSD(t('player.pause'));} pfShowUI(); }
function pfDoSeek(n,osd){ const v=PF.v; if(!v||!v.duration)return;
  const nt=Math.min(v.duration-0.5,Math.max(0,v.currentTime+n));
  if(Math.abs(nt-v.currentTime)<0.01)return;
  v.currentTime=nt; if(osd)pfOSD((n>0?'+':'−')+Math.abs(n)+'s · '+pfFmt(nt)); pfShowUI(); pfPaintBuf(); }
function pfToggleMute(){ const v=PF.v; v.muted=!v.muted; if(!v.muted&&v.volume===0)v.volume=.5; pfVolIcon(); PF.els.vol.value=v.muted?0:v.volume; pfOSD(v.muted?t('player.muted'):t('player.unmuted')); localStorage.setItem('lwa_pf_mute',v.muted?'1':'0'); }
function pfBumpVol(d){ const v=PF.v; v.volume=Math.max(0,Math.min(1,+(v.volume+d).toFixed(2))); v.muted=false; PF.els.vol.value=v.volume; pfVolIcon(); pfOSD(t('player.volume',{p:Math.round(v.volume*100)})); localStorage.setItem('lwa_pf_vol',v.volume); }

/* ── subtitle sync delay (±30s, persists) ── */
function pfSubDelay(d){
  let v=(d===0)?0:Math.max(-30000,Math.min(30000,(PF.subDelay||0)+d));
  PF.subDelay=v; try{localStorage.setItem('lwa_pf_subdelay',String(v));}catch(e){}
  const c=document.getElementById('pf-sync-val'); if(c)c.textContent=(v>0?'+':'')+(v/1000).toFixed(2)+'s';
  PF.ccLast=null; pfCCPaint(); pfOSD(t('player.subSyncOsd',{s:(v>0?'+':'')+(v/1000).toFixed(2)}));
}

/* ── sleep timer — pauses playback when it fires ── */
function pfSleep(min){
  clearInterval(PF.sleepTmr); PF.sleepEnd=0;
  if(min>0){
    PF.sleepEnd=Date.now()+min*60000;
    PF.sleepTmr=setInterval(()=>{
      if(!PF.sleepEnd)return;
      const left=PF.sleepEnd-Date.now();
      if(left<=0){ clearInterval(PF.sleepTmr); PF.sleepEnd=0; try{PF.v.pause();}catch(e){} pfOSD(t('player.sleepDone')); pfShowUI(); pfBuildMenu(); return; }
      const lb=document.getElementById('pf-sleep-lbl'); if(lb)lb.textContent=pfSleepLabel();
    },1000);
    pfOSD(t('player.sleepOn',{t:min+' min'}));
  } else pfOSD(t('player.sleepOff'));
  pfBuildMenu(); pfShowUI();
}
function pfSleepLabel(){
  if(!PF.sleepEnd)return t('player.sleepOff');
  return t('player.sleepLeft',{t:pfFmt(Math.max(0,(PF.sleepEnd-Date.now())/1000))});
}

/* ── cast (Chromecast via RemotePlayback, AirPlay on Safari) ── */
function pfCast(){
  const v=PF.v; if(!v)return;
  try{ if(v.remote&&v.remote.prompt){ v.remote.prompt().catch(()=>{}); return; } }catch(e){}
  try{ if(v.webkitShowPlaybackTargetPicker){ v.webkitShowPlaybackTargetPicker(); return; } }catch(e){}
  toast(t('player.noCast'));
}

/* ── skip intro (series): shows during the opening, jumps past it ── */
function pfSkipIntroTick(){
  const el=document.getElementById('pf-skipintro'); if(!el)return;
  const P=PF.curP,v=PF.v;
  const show=!!(P&&P.t==='tv'&&v&&v.duration&&!PF.skipDone[PF.posKey]&&!v.paused&&!PF.busy&&v.currentTime>=8&&v.currentTime<92);
  el.classList.toggle('show',show);
}
function pfSkipIntro(){
  if(PF.v&&PF.v.duration){ PF.v.currentTime=Math.min(PF.v.duration-.5,92); pfOSD(t('player.introSkipped')); }
  PF.skipDone[PF.posKey]=1;
  const el=document.getElementById('pf-skipintro'); if(el)el.classList.remove('show');
}

/* ── data-saver quality cap — auto quality never climbs above the chosen height ── */
function pfSetQCap(h){
  PF.qcap=h||''; try{localStorage.setItem('lwa_pf_qcap',PF.qcap);}catch(e){}
  pfApplyQCap(); pfBuildMenu();
  pfOSD(PF.qcap?t('player.capOn',{q:PF.qcap+'p'}):t('player.capOffOsd'));
}
function pfApplyQCap(){
  const h=PF.hls; if(!h||!h.levels||!h.levels.length)return;
  if(!PF.qcap){ try{h.autoLevelCapping=-1;}catch(e){} return; }
  const capN=parseInt(PF.qcap,10); let idx=-1;
  h.levels.forEach((l,i)=>{ if(l.height&&l.height<=capN&&(idx<0||l.height>h.levels[idx].height))idx=i; });
  try{ h.autoLevelCapping=idx; }catch(e){}
}

/* ── seek-bar hover thumbnails — a tiny second HLS reader, desktop pointer only (TVs/touch never load it) ── */
const PF_PREV={hls:null,vid:null,url:'',t:-1,want:-1,busy:false,frame:null};
function pfPrevStop(){ try{ if(PF_PREV.hls){PF_PREV.hls.destroy();} }catch(e){} PF_PREV.hls=null; PF_PREV.url=''; PF_PREV.t=-1; PF_PREV.want=-1; const cv=document.getElementById('pf-prevcv'); if(cv)cv.hidden=true; }
function pfPrevShow(f){
  const v=PF.v,d=v&&v.duration; if(!d)return;
  const cv=document.getElementById('pf-prevcv'); if(!cv||PF.busy)return;
  const src=PF.sources&&PF.sources[PF.srcIdx];
  const canShow=src&&src.kind==='hls'&&src.url&&window.Hls&&Hls.isSupported()&&!matchMedia('(pointer:coarse)').matches;
  if(!canShow){ if(cv)cv.hidden=true; return; }
  PF_PREV.want=f*d;
  if(PF_PREV.url===src.url&&PF_PREV.frame&&Math.abs(PF_PREV.want-PF_PREV.t)<5){
    try{ cv.getContext('2d').drawImage(PF_PREV.frame,0,0,cv.width,cv.height); }catch(e){}
    cv.hidden=false; return;
  }
  if(PF_PREV.busy)return;
  PF_PREV.url=src.url; PF_PREV.busy=true; setTimeout(pfPrevWork,120);
}
async function pfPrevWork(){
  const cv=document.getElementById('pf-prevcv');
  try{
    const src=PF.sources&&PF.sources[PF.srcIdx]; const t=PF_PREV.want;
    if(!cv||!src||src.kind!=='hls'||!(t>=0)||PF_PREV.url!==src.url)throw 0;
    if(!PF_PREV.hls||PF_PREV.hls.url!==src.url){
      if(PF_PREV.hls){ try{PF_PREV.hls.destroy();}catch(e){} PF_PREV.hls=null; }
      if(!PF_PREV.vid){ PF_PREV.vid=document.createElement('video'); PF_PREV.vid.muted=true; PF_PREV.vid.preload='none'; PF_PREV.vid.setAttribute('playsinline',''); PF_PREV.vid.style.cssText='position:fixed;left:-9999px;top:0;width:168px;height:95px;'; document.body.appendChild(PF_PREV.vid); }
      const h=new Hls(Object.assign(PF_HLS_CFG(),{maxBufferLength:4,maxMaxBufferLength:8,backBufferLength:0,startLevel:0,abrEwmaDefaultEstimate:300000}));
      PF_PREV.hls=h; h.url=src.url;
      h.loadSource(src.url); h.attachMedia(PF_PREV.vid);
      await new Promise((res,rej)=>{ const to=setTimeout(()=>rej(new Error('prev-manifest')),9000); h.on(Hls.Events.MANIFEST_PARSED,()=>{clearTimeout(to);res();}); h.on(Hls.Events.ERROR,(e,d)=>{ if(d&&d.fatal){clearTimeout(to);rej(new Error('prev-err'));} }); });
    }
    const vid=PF_PREV.vid;
    if(!vid.duration||Math.abs(vid.duration-((PF.v&&PF.v.duration)||0))>8)throw 0;
    vid.currentTime=Math.min(Math.max(.1,t),Math.max(.1,(vid.duration||2)-.4));
    await new Promise((res,rej)=>{ const to=setTimeout(()=>rej(new Error('prev-seek')),6000); const ok=()=>{clearTimeout(to);vid.removeEventListener('seeked',ok);res();}; vid.addEventListener('seeked',ok); });
    cv.getContext('2d').drawImage(vid,0,0,cv.width,cv.height); PF_PREV.frame=vid; PF_PREV.t=t; cv.hidden=false;
  }catch(e){ if(cv)cv.hidden=true; }
  PF_PREV.busy=false;
  const src2=PF.sources&&PF.sources[PF.srcIdx];
  if(src2&&src2.url===PF_PREV.url&&Math.abs(PF_PREV.want-PF_PREV.t)>=5)setTimeout(pfPrevWork,50);
}
function pfToggleFull(){ const st=PF.els.stage;
  if(document.fullscreenElement){ document.exitFullscreen().catch(()=>{}); }
  else if(st.requestFullscreen){ st.requestFullscreen().catch(()=>{}); }
  else if(st.webkitRequestFullscreen){ st.webkitRequestFullscreen(); }
  else if(PF.v.webkitEnterFullscreen){ PF.v.webkitEnterFullscreen(); } }
function pfTogglePip(){ if(document.pictureInPictureElement)document.exitPictureInPicture().catch(()=>{});
  else if(document.pictureInPictureEnabled)PF.v.requestPictureInPicture().catch(()=>{}); }
function pfPop(id){ const ids=['pf-menu','pf-speed','pf-av'];
  if(id==='pf-menu')pfBuildMenu(); else if(id==='pf-speed')pfBuildSpeed();
  else if(id==='pf-av')pfBuildAV();
  const el=document.getElementById(id);
  ids.forEach(x=>{ if(x!==id){ const o=document.getElementById(x); if(o)o.classList.remove('open'); } });
  el.classList.toggle('open'); pfShowUI(); }
function pfSetSpeed(sp){ PF.speed=sp; PF.v.playbackRate=sp; PF.els.sbtn.textContent=sp+'x'; localStorage.setItem('lwa_pf_speed',sp); pfPop('pf-speed'); pfOSD(t('player.speed',{s:sp})); }
function pfSetLevel(i){ const h=PF.hls; if(!h)return; h.currentLevel=i; pfQLabel(i===-1?t('player.auto'):((h.levels[i]&&h.levels[i].height)||'')+'p'); pfPop('pf-menu'); pfOSD(i===-1?t('player.qualityAuto'):t('player.quality',{q:((h.levels[i]&&h.levels[i].height)||'')+'p'})); }
function pfPickSource(i){ if(i===PF.srcIdx){ pfPop('pf-menu'); return; }
  const pos=PF.v.currentTime; PF.els.menu.classList.remove('open');
  PF.audioTried={}; PF.audioSwapN=0; PF.audioFallbackN=0;
  PF.busy=true; pfSpin(true,t('player.switching',{q:PF.sources[i].label}));
  pfKillHls(); PF.srcIdx=i; pfBadge(PF.sources[i].label);
  pfAttach(PF.sources[i],pos).then(()=>{ PF.busy=false; pfOnUp(); pfOSD(PF.sources[i].label+' · '+pfFmt(pos)); })
    .catch(()=>{ PF.busy=false; pfReattach(); }); }
function pfQTag(hh){ return hh>=2160?'4K':hh>=1080?'Full HD':hh>=720?'HD':hh>=480?'SD':''; }
function pfBuildMenu(){ const h=PF.hls,lv=h?h.levels:[];
  let q='<p class="pf-mini-h">'+t('player.qualityH')+'</p><div class="pf-col-list">';
  if(h&&lv.length>1){
    q+=`<div class="pf-pop-i${h.currentLevel===-1?' on':''}" onclick="pfSetLevel(-1)"><span class="pf-it"><span class="pf-it-t">${t('player.auto')}</span><span class="pf-it-s">${t('player.adaptive')}</span></span></div>`;
    lv.map((l,i)=>({i,h:l.height,b:l.bitrate||0})).filter(x=>x.h).sort((a,b)=>b.h-a.h).forEach(x=>{
      q+=`<div class="pf-pop-i${h.currentLevel===x.i?' on':''}" onclick="pfSetLevel(${x.i})"><span class="pf-it"><span class="pf-it-t">${x.h}p</span><span class="pf-it-s">${pfQTag(x.h)}</span></span></div>`;
    });
  } else {
    const cur=(h&&lv[0]&&lv[0].height)?lv[0].height+'p':(PF.sources[PF.srcIdx]?esc(PF.sources[PF.srcIdx].label):'HD');
    q+=`<div class="pf-pop-i on"><span class="pf-it"><span class="pf-it-t">${cur}</span><span class="pf-it-s">${t('player.fixed')}</span></span></div>`;
  }
  q+='</div>';
  /* data-saver cap: auto quality never climbs above the chosen height */
  q+='<p class="pf-mini-h" style="margin-top:14px;">'+t('player.maxQ')+'</p><div class="pf-col-list">';
  ['','480','720','1080'].forEach(c=>{ q+=`<div class="pf-pop-i${(PF.qcap||'')===c?' on':''}" onclick="pfSetQCap('${c}')"><span class="pf-it"><span class="pf-it-t">${c?t('player.capMax',{q:c+'p'}):t('player.capOff')}</span></span></div>`; });
  q+='</div>';
  let s='<p class="pf-mini-h">'+t('player.serverH')+'</p><div class="pf-col-list">';
  if(PF.sources.length)PF.sources.forEach((src,i)=>{ const dn=src.dub?'<small>'+esc(dubName(src.dub))+'</small>':''; s+=`<div class="pf-pop-i${i===PF.srcIdx?' on':''}" onclick="pfPickSource(${i})"><span class="pf-it"><span class="pf-it-t">${esc(src.label)}</span><span class="pf-it-s">${esc(src.tag||'')}</span></span>${dn}</div>`; });
  else s+='<div class="pf-loadrow">'+t('loading')+'</div>';
  s+='</div>';
  /* sleep timer */
  s+='<p class="pf-mini-h" style="margin-top:14px;">'+t('player.sleep')+(PF.sleepEnd?' · <span id="pf-sleep-lbl">'+pfSleepLabel()+'</span>':'')+'</p><div class="pf-col-list">';
  const curMin=PF.sleepEnd?Math.max(1,Math.round((PF.sleepEnd-Date.now())/60000)):0;
  [[0,t('player.sleepOff')],[15,'15 min'],[30,'30 min'],[60,'60 min'],[90,'90 min']].forEach(x=>{ const on=(x[0]===0&&!PF.sleepEnd)||(PF.sleepEnd&&curMin===x[0]); s+=`<div class="pf-pop-i${on?' on':''}" onclick="pfSleep(${x[0]})"><span class="pf-it"><span class="pf-it-t">${x[1]}</span></span></div>`; });
  s+='</div>';
  PF.els.menu.innerHTML='<div class="pf-cols"><div class="pf-col">'+q+'</div><div class="pf-col">'+s+'</div></div>';
}
function pfBuildSpeed(){ let html='<p class="pf-mini-h">'+t('player.playbackSpeed')+'</p><div class="pf-col-list">';
  [0.5,0.75,1,1.25,1.5,1.75,2].forEach(sp=>{ html+=`<div class="pf-pop-i${PF.speed===sp?' on':''}" onclick="pfSetSpeed(${sp})"><span class="pf-it"><span class="pf-it-t">${sp===1?t('player.normal'):sp+'x'}</span></span></div>`; });
  PF.els.speedP.innerHTML=html+'</div>';
}

/* ── audio track chooser ── */
function pfSyncAudio(){
  const h=PF.hls, v=PF.v; PF.audioSel=[];
  if(h&&h.audioTracks&&h.audioTracks.length>1){
    PF.audioSel=h.audioTracks.map((tr,i)=>({id:tr.id,name:tr.name||subName(tr.lang)||t('player.audioN',{n:i+1}),lang:tr.lang||'',ch:tr.channels||''}));
    try{ PF.audioIdx=h.audioTrack; }catch(e){}
  } else if(!h&&v&&v.audioTracks&&v.audioTracks.length>1){
    const arr=Array.from(v.audioTracks);
    PF.audioSel=arr.map((tr,i)=>({id:i,name:tr.label||tr.language||t('player.audioN',{n:i+1}),lang:tr.language||'',ch:'',el:tr}));
    const on=arr.findIndex(x=>x.enabled); PF.audioIdx=on>=0?on:0;
  }
  const menu=document.getElementById('pf-av');
  if(menu&&menu.classList.contains('open')){ const c=document.getElementById('pf-av-a'); if(c)c.innerHTML=pfDubVariantsHTML()+pfAudioHTML(); }
}
function pfAudioHTML(){
  let html='<p class="pf-mini-h">'+t('player.audioTrackH')+'</p><div class="pf-col-list">';
  if(!PF.audioSel.length)html+='<div class="pf-loadrow">'+t('player.singleAudio')+'</div>';
  else PF.audioSel.forEach((tk,i)=>{
    const cur=PF.hls?tk.id===PF.hls.audioTrack:i===PF.audioIdx;
    html+=`<div class="pf-pop-i${cur?' on':''}" onclick="pfPickAudio(${i})"><span class="pf-it"><span class="pf-it-t">${esc(tk.name)}</span></span>${tk.ch?(tk.ch==='6'?'<small>5.1</small>':'<small>'+tk.ch+'</small>'):''}</div>`;
  });
  return html+'</div>';
}
function pfBuildAV(){
  PF.ccViewOpen=false;
  PF.els.av.innerHTML='<div class="pf-cols"><div class="pf-col" id="pf-av-a">'+pfDubVariantsHTML()+pfAudioHTML()+'</div><div class="pf-col" id="pf-av-s">'+pfSubsHTML()+'</div></div>'
    +'<div class="pf-pop-foot"><div class="pf-pop-i" onclick="pfViewCC()"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M17.5 7H20M4 17h4.5M13 17h7"/><circle cx="15.2" cy="7" r="2.3"/><circle cx="10.8" cy="17" r="2.3"/></svg><span class="pf-it"><span class="pf-it-t">'+t('player.subLook')+'</span></span></div></div>';
  if(!PF.subGroups)pfSubsFetchFill();
}
function pfViewCC(){
  const el=PF.els.av; if(!el)return;
  PF.ccViewOpen=true;
  el.innerHTML='<div class="pf-backrow"><button class="pf-backbtn" onclick="pfBuildAV()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 19l-7-7 7-7"/></svg>'+t('player.back')+'</button><p class="pf-mini-h">'+t('player.subLook')+'</p></div>'+ccPanelHTML();
}
function pfPickAudio(i){
  const tk=PF.audioSel[i]; if(!tk)return;
  if(PF.hls&&PF.hls.audioTracks&&PF.hls.audioTracks.length>1){ PF.hls.audioTrack=tk.id; }
  else if(tk.el){ try{ Array.from(PF.v.audioTracks).forEach(a=>{a.enabled=(a===tk.el);}); }catch(e){} }
  PF.audioIdx=i; const c=document.getElementById('pf-av-a'); if(c)c.innerHTML=pfDubVariantsHTML()+pfAudioHTML(); pfOSD(t('player.audioOsd',{name:tk.name}));
}
/* ── dub/language variants (Stremio-style) — switch the whole stream to another audio language ── */
function pfDubVariantsHTML(){
  if(!PF.sources.length)return '';
  const map={}; PF.sources.forEach((s,i)=>{ const k=s.dub||'orig'; (map[k]||(map[k]=[])).push(i); });
  const keys=Object.keys(map); if(keys.length<2)return '';
  keys.sort((a,b)=>(b==='orig')-(a==='orig')||(b==='ara')-(a==='ara')||(b==='tur')-(a==='tur')||a.localeCompare(b));
  let html='<p class="pf-mini-h">'+t('player.dubH')+'</p><div class="pf-col-list">';
  keys.forEach(k=>{ const arr=map[k], cur=arr.includes(PF.srcIdx);
    html+=`<div class="pf-pop-i${cur?' on':''}" onclick="pfPickDub('${k}')"><span class="pf-it"><span class="pf-it-t">${esc(k==='orig'?t('player.dubOrig'):dubName(k))}</span></span><small>${arr.length}</small></div>`; });
  return html+'</div>';
}
function pfPickDub(k){
  if(!PF.sources.length)return;
  const cands=PF.sources.map((s,i)=>({i,d:(s.dub||'orig')})).filter(x=>x.d===k).map(x=>x.i);
  if(!cands.length)return;
  if(k&&k!=='orig'){ try{ localStorage.setItem('lwa_pf_dublang',k); }catch(e){} }   /* remember the choice for future episodes */
  const pick=cands.includes(PF.srcIdx)?PF.srcIdx:cands[0];
  if(pick===PF.srcIdx){ const c=document.getElementById('pf-av-a'); if(c)c.innerHTML=pfDubVariantsHTML()+pfAudioHTML(); return; }
  pfPickSource(pick);
}

/* ── subtitles via OpenSubtitles ── */
const OSUB='https://opensubtitles-v3.strem.io';
const SUB_NAMES={ara:'Arabic',eng:'English',tur:'Turkish',fre:'French',spa:'Spanish',ger:'German',ita:'Italian',por:'Portuguese',rus:'Russian',hin:'Hindi',jpn:'Japanese',kor:'Korean',chi:'Chinese',zho:'Chinese',dut:'Dutch',nld:'Dutch',pol:'Polish',swe:'Swedish',nor:'Norwegian',dan:'Danish',fin:'Finnish',ell:'Greek',gre:'Greek',heb:'Hebrew',per:'Persian',fas:'Persian',urd:'Urdu',ind:'Indonesian',tha:'Thai',vie:'Vietnamese',ron:'Romanian',rum:'Romanian',ces:'Czech',cze:'Czech',hun:'Hungarian',ukr:'Ukrainian',bul:'Bulgarian',ben:'Bengali',tam:'Tamil',msa:'Malay',cat:'Catalan',hrv:'Croatian',srp:'Serbian',slk:'Slovak',est:'Estonian',lav:'Latvian',lit:'Lithuanian',ber:'Berber'};
function subName(l){ return SUB_NAMES[l]||(l?String(l).toUpperCase():'Unknown'); }
async function pfFetchSubs(){
  const P=PF.curP; if(!P)return null;
  if(PF.subCache[PF.posKey])return PF.subCache[PF.posKey];
  const imdb=await pfImdbId(P.id,P.t); if(!imdb)throw new Error('no-imdb');
  const path=P.t==='tv'?`/subtitles/series/tt${imdb}:${P.s}:${P.e}.json`:`/subtitles/movie/tt${imdb}.json`;
  const r=await pfFetch(OSUB+path,15000); if(!r.ok)throw new Error('http '+r.status);
  const j=await r.json();
  const g={}; (j.subtitles||[]).forEach(s=>{ if(s&&s.url)(g[s.lang]||(g[s.lang]=[])).push(s); });
  PF.subCache[PF.posKey]=g; return g;
}
function pfBestSub(arr){ return arr.find(s=>/UTF-?8/i.test(s.SubEncoding||''))||arr[0]; }
function pfSrt2Vtt(t){
  t=String(t).replace(/^\uFEFF/,'').replace(/\r/g,'');
  if(/^\s*WEBVTT/.test(t))return t;
  return 'WEBVTT\n\n'+t.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g,'$1.$2');
}
function pfSubOff(){
  const v=PF.v; if(v){ try{ for(let i=0;i<v.textTracks.length;i++)v.textTracks[i].mode='disabled'; }catch(e){} }
  const t=document.getElementById('pf-cc-track'); if(t)t.remove();
  const box=document.getElementById('pf-ccbox'); if(box){ box.innerHTML=''; box.classList.remove('on'); }
  PF.ccLast=''; PF.subLang=''; PF.subIdx=-1;
  const cb=document.getElementById('pf-ccbtn'); if(cb)cb.style.color='#fff';
}
/* custom CC renderer — draws active cues into #pf-ccbox (site fonts, user size/pos/stroke) */
function pfCCPaint(){
  const box=document.getElementById('pf-ccbox'); if(!box||!PF.v)return;
  let txt='';
  try{
    const tr=document.getElementById('pf-cc-track');
    const tt=tr&&tr.track;
    if(tt&&tt.cues&&PF.subDelay){
      /* sync offset active: scan cues manually around (now - delay) — the browser's activeCues ignore the offset */
      const ct=PF.v.currentTime-PF.subDelay/1000, cues=tt.cues, parts=[];
      for(let i=0;i<cues.length;i++){ const cu=cues[i]; if(cu&&cu.text&&cu.startTime<=ct&&ct<cu.endTime)parts.push(String(cu.text).replace(/<[^>]*>/g,'').replace(/\s+$/,'')); }
      txt=parts.join('\n');
    } else if(tt&&tt.activeCues&&tt.activeCues.length){
      const parts=[];
      for(let i=0;i<tt.activeCues.length;i++){ const cu=tt.activeCues[i]; if(cu&&cu.text)parts.push(String(cu.text).replace(/<[^>]*>/g,'').replace(/\s+$/,'')); }
      txt=parts.join('\n');
    }
  }catch(e){}
  if(txt===PF.ccLast)return;
  PF.ccLast=txt;
  if(txt){ box.innerHTML='<span>'+esc(txt)+'</span>'; box.classList.add('on'); }
  else { box.innerHTML=''; box.classList.remove('on'); }
}
function pfHookCCTrack(tr){
  if(!tr)return;
  const hook=()=>{ try{ const tt=tr.track; if(tt){ tt.mode='hidden'; if(!tt._ccHook){ tt._ccHook=1; tt.addEventListener('cuechange',pfCCPaint); } pfCCPaint(); } }catch(e){} };
  tr.addEventListener('load',hook); tr.addEventListener('error',hook);
  setTimeout(hook,60); setTimeout(hook,500);
}
async function pfLoadSubTrack(s,idx){
  try{
    const r=await pfFetch(s.url,15000); if(!r.ok)throw 0;
    const txt=pfSrt2Vtt(await r.text());
    if(!txt.replace(/^WEBVTT[\s\S]{0,20}/,'').trim())throw 0;
    pfSubOff();
    const tr=document.createElement('track');
    tr.id='pf-cc-track'; tr.kind='subtitles'; tr.label=(idx>0?subName(s.lang)+' · '+t('player.subN',{n:idx+1}):subName(s.lang)); tr.srclang=s.lang||'en';
    tr.src=URL.createObjectURL(new Blob([txt],{type:'text/vtt'}));
    PF.v.appendChild(tr);
    pfHookCCTrack(tr);
    PF.subLang=s.lang; PF.subIdx=(idx===undefined||idx===null||idx<0)?0:idx;
    const cb=document.getElementById('pf-ccbtn'); if(cb)cb.style.color='var(--accent)';
  }catch(e){ toast(t('toast.subFail')); }
}
function pfPickSub(lang,idx){
  if(lang==='off'){ pfSubOff(); const c=document.getElementById('pf-av-s'); if(c)c.innerHTML=pfSubsHTML(); pfOSD(t('player.subsOffOsd')); return; }
  const g=PF.subGroups||{}; const arr=g[lang]; if(!arr||!arr.length)return;
  const i=(idx===undefined||idx===null||idx<0||idx>=arr.length)?arr.indexOf(pfBestSub(arr)):idx;
  pfLoadSubTrack(arr[i],i);
  const c=document.getElementById('pf-av-s'); if(c)c.innerHTML=pfSubsHTML();
  pfOSD(t('player.subsOsd',{name:(arr.length>1?subName(lang)+' · '+t('player.subN',{n:i+1}):subName(lang))}));
}
function pfSubsHTML(){
  let html='<p class="pf-mini-h">'+t('player.subsHeader')+'</p><div class="pf-col-list">';
  html+=`<div class="pf-pop-i${!PF.subLang?' on':''}" onclick="pfPickSub('off')"><span class="pf-it"><span class="pf-it-t">${t('player.subsOff')}</span></span></div>`;
  const g=PF.subGroups;
  if(!g){ html+='<div class="pf-loadrow">'+t('player.searchingSubs')+'</div>'; return html+'</div>'+pfSyncRowHTML(); }
  const pref=localStorage.getItem('lwa_pf_sublang')||subLangDefault();
  const langs=Object.keys(g).sort((a,b)=>(b===pref)-(a===pref)||(b==='eng')-(a==='eng')||(b==='ara')-(a==='ara')||(b==='tur')-(a==='tur')||subName(a).localeCompare(subName(b)));
  langs.forEach(l=>{ const arr=g[l];
    /* every subtitle file gets its own entry (OpenSubtitles 1, OpenSubtitles 2, …) so you can switch between them */
    if(arr.length>1){ arr.forEach((s,i)=>{ const on=(PF.subLang===l&&PF.subIdx===i); html+=`<div class="pf-pop-i${on?' on':''}" onclick="pfPickSub('${l}',${i})"><span class="pf-it"><span class="pf-it-t">${subName(l)}</span></span><small>${t('player.subN',{n:i+1})}</small></div>`; }); }
    else { const on=(PF.subLang===l&&PF.subIdx===0); html+=`<div class="pf-pop-i${on?' on':''}" onclick="pfPickSub('${l}',0)"><span class="pf-it"><span class="pf-it-t">${subName(l)}</span></span></div>`; }
  });
  if(!langs.length)html+='<div class="pf-loadrow">'+t('player.noSubs')+'</div>';
  html+='</div>'+pfSyncRowHTML();
  return html;
}
function pfSyncRowHTML(){
  return '<div class="pf-syncrow"><span class="pf-sync-lab">'+t('player.subSync')+'</span><div class="pf-sync-btns">'
    +'<button class="pf-sync-b" onclick="pfSubDelay(-250)">−0.25s</button>'
    +'<button class="pf-sync-b" onclick="pfSubDelay(0)"><span id="pf-sync-val">'+((PF.subDelay||0)>0?'+':'')+((PF.subDelay||0)/1000).toFixed(2)+'s</span></button>'
    +'<button class="pf-sync-b" onclick="pfSubDelay(250)">+0.25s</button></div></div>';
}
function pfSubsFetchFill(){
  pfFetchSubs().then(()=>{ PF.subGroups=PF.subCache[PF.posKey]||{}; const c=document.getElementById('pf-av-s'); if(c&&c.isConnected)pfSubsFetchPaint(c); })
    .catch(()=>{ const c=document.getElementById('pf-av-s'); if(c&&c.isConnected)c.innerHTML='<p class="pf-mini-h">'+t('player.subsHeader')+'</p><div class="pf-col-list"><div class="pf-loadrow">'+t('player.noSubs')+'</div></div>'; });
}
function pfSubsFetchPaint(c){ c.innerHTML=pfSubsHTML(); }
async function pfAutoSubs(){
  try{
    const pref=localStorage.getItem('lwa_pf_sublang')||subLangDefault();
    if(pref==='off')return;
    const g=await pfFetchSubs(); PF.subGroups=g;
    if(PF.subLang)return;
    const pick=g[pref]?pref:(g.eng?'eng':(g.ara?'ara':(g.tur?'tur':Object.keys(g)[0])));
    if(pick&&g[pick]){ const arr=g[pick], best=pfBestSub(arr); pfLoadSubTrack(best,Math.max(0,arr.indexOf(best))); }
  }catch(e){}
}

/* ── episode chooser (series) — full-screen overlay ── */
function pfToggleEps(force){
  const el=(PF.els&&PF.els.epsFull)||document.getElementById('pf-eps-full'); if(!el)return;
  const on=(force===undefined)?!el.classList.contains('on'):!!force;
  if(on){ if(!PF.curP||PF.curP.t!=='tv')return; pfBuildEps(); }
  el.classList.toggle('on',on);
  if(on)pfShowUI();
}
function pfToggleAutoNext(ev){
  if(ev&&ev.stopPropagation)ev.stopPropagation();
  PF.autoNext=PF.autoNext===false;
  try{localStorage.setItem('lwa_pf_autonext',PF.autoNext?'1':'0');}catch(e){}
  const b=document.getElementById('pf-autonext'); if(b)b.classList.toggle('on',PF.autoNext!==false);
  pfOSD(PF.autoNext!==false?t('player.autoNextOn'):t('player.autoNextOff'));
}
async function pfBuildEps(){
  const P=PF.curP; if(!P||P.t!=='tv')return;
  const show=document.getElementById('pf-eps-show'), seasEl=document.getElementById('pf-eps-seasons'), listEl=document.getElementById('pf-eps-list');
  if(!seasEl||!listEl)return;
  if(show)show.textContent=P.tt||'';
  const an=document.getElementById('pf-autonext'); if(an)an.classList.toggle('on',PF.autoNext!==false);
  seasEl.innerHTML='<div class="pf-loadrow">'+t('loading')+'</div>'; listEl.innerHTML='';
  try{
    if(!PF.showDet||+PF.showDet.id!==+P.id)PF.showDet=await api('/tv/'+P.id);
    const ss=(PF.showDet.seasons||[]).filter(x=>x.season_number>0);
    if(!ss.length){ seasEl.innerHTML=''; listEl.innerHTML='<div class="pf-loadrow">'+t('player.noEpData')+'</div>'; return; }
    seasEl.innerHTML=ss.map(x=>`<button type="button" class="pf-season${x.season_number===P.s?' on':''}" data-sn="${x.season_number}" onclick="pfEpsSeason(${x.season_number})"><span>${esc(x.name||t('player.season',{n:x.season_number}))}</span><span class="pf-season-n">${(x.episode_count||'')?x.episode_count+' '+t('player.epCount'):''}</span></button>`).join('');
    await pfRenderEps(P.s);
  }catch(e){ seasEl.innerHTML=''; listEl.innerHTML='<div class="pf-loadrow">'+t('player.epsFail')+'</div>'; }
}
function pfEpsSeason(sn){
  const P=PF.curP; if(!P)return;
  document.querySelectorAll('#pf-eps-seasons .pf-season').forEach(b=>b.classList.toggle('on',+b.getAttribute('data-sn')===sn));
  pfRenderEps(sn);
}
async function pfRenderEps(sn){
  const P=PF.curP; if(!P)return;
  const list=document.getElementById('pf-eps-list'); if(!list)return;
  list.innerHTML='<div class="pf-loadrow">'+t('loading')+'</div>';
  try{
    const k=P.id+'_'+sn;
    if(!mSeasonCache[k]){ const d=await api('/tv/'+P.id+'/season/'+sn); mSeasonCache[k]=d.episodes||[]; }
    const eps=mSeasonCache[k];
    list.innerHTML=eps.map(x=>{
      const cur=(P.s===sn&&P.e===x.episode_number);
      const pc=epPct(P.id,sn,x.episode_number);
      const bar=(pc&&pc<100)?`<div class="ep-prog"><div style="width:${pc}%"></div></div>`:'';
      return `<div class="pf-ep-card${cur?' on':''}" onclick="pfSwitchEpisode(${sn},${x.episode_number})"><div class="pf-ep-num">${x.episode_number}</div><div class="pf-ep-thumbw"><img class="pf-ep-thumb" loading="lazy" src="${x.still_path?SM+x.still_path:''}" onerror="this.style.visibility='hidden'">${cur?'<span class="pf-ep-live"><i></i>'+t('player.playingNow')+'</span>':''}</div><div class="pf-ep-body"><div class="pf-ep-name">${esc(x.name||t('player.episode',{n:x.episode_number}))}</div><div class="pf-ep-meta">S${sn} E${x.episode_number}${x.runtime?' · '+x.runtime+'m':''}</div>${bar}<div class="pf-ep-ov">${esc(x.overview||'')}</div></div></div>`;
    }).join('')||('<div class="pf-loadrow">'+t('player.noEps')+'</div>');
    const on=list.querySelector('.pf-ep-card.on'); if(on&&on.scrollIntoView){try{on.scrollIntoView({block:'center'});}catch(e){}}
    if(sn===P.s){ const ce=eps.find(x=>x.episode_number===P.e); if(ce&&ce.name&&PF.els.sub)PF.els.sub.textContent='S'+sn+' E'+P.e+' · '+ce.name; }
  }catch(e){ list.innerHTML='<div class="pf-loadrow">'+t('player.epsFail2')+'</div>'; }
}
async function pfSwitchEpisode(sn,ep){
  const P=PF.curP; if(!P)return;
  pfToggleEps(false);
  if(P.s===sn&&P.e===ep)return;
  if(PF.v&&PF.v.duration&&PF.v.currentTime>0)pfSaveProgress(PF.v.currentTime,PF.v.duration);
  P.s=sn; P.e=ep;
  PF.posKey='tv:'+P.id+':'+sn+':'+ep;
  const saved=pfPosAll()[PF.posKey];
  PF.resumeAt=(saved&&saved.pos>30&&(!saved.dur||saved.pos<saved.dur*0.95))?saved.pos:0;
  PF.wasResumed=PF.resumeAt>0;
  PF.els.title.textContent=P.tt;
  PF.els.sub.textContent='S'+sn+' E'+ep;
  pfQLabel(t('player.auto'));
  PF.attempts=0; PF.nextEp=null; PF.stall=0; PF.sources=[]; PF.srcIdx=-1; PF.busy=false;
  PF.audioTried={}; PF.audioSwapN=0; PF.audioFallbackN=0; PF.badSrc={}; PF.silentN=0; PF.lastBufEnd=0; PF.subIdx=-1;
  PF.subLang=''; PF.subGroups=null;
  PF.els.nxt.style.display='none'; PF.els.err.classList.remove('on'); PF.els.nextP.classList.remove('on');
  pfSubOff(); pfKillHls();
  pfSpin(true,t('player.loadingSE',{s:sn,e:ep}));
  pfStartPipeline();
  updateCont(P.id,'tv',sn,ep,P.tt,P.p,P.bd);
  pfPrepareNext();
}

/* ── silent-audio watchdog: auto-recover when a stream has no decodable sound ── */
function pfStartAudioWatch(){
  clearTimeout(PF.audioTmr);
  PF.audioTmr=setTimeout(pfCheckSilent,5000);
}
function pfCheckSilent(){
  if(!PF.open||PF.busy||PF.teardown)return;
  const v=PF.v; if(!v)return;
  if(v.paused||v.muted||v.volume===0||v.readyState<3||!v.duration)return;
  if(Date.now()-PF.audioAttachAt<10000)return;
  let silent=false;
  try{
    if(v.webkitAudioDecodedByteCount!==undefined)silent=(v.webkitAudioDecodedByteCount===0);
    else if(v.mozHasAudio!==undefined)silent=(v.mozHasAudio===false);
    else if(v.audioTracks&&v.audioTracks.length){ let on=false; for(const t of v.audioTracks)if(t.enabled)on=true; silent=!on; }
    else return; /* no audio metrics in this browser — never guess */
  }catch(e){ return; }
  if(!silent){
    PF.silentN=0;
    if(PF.audioCheckN<3){ PF.audioCheckN++; pfStartAudioWatch(); }
    return;
  }
  /* require three consecutive silent readings (≈15 s of evidence) before acting — no false positives */
  PF.silentN=(PF.silentN||0)+1;
  if(PF.silentN<3){ pfStartAudioWatch(); return; }
  PF.silentN=0;
  if(PF.audioFallbackN>=2){ pfOSD(t('player.noAudio')); pfShowUI(); return; }
  const h=PF.hls;
  if(h&&h.audioTracks&&h.audioTracks.length>1&&PF.audioSwapN<h.audioTracks.length-1){
    PF.audioSwapN++; h.audioTrack=(h.audioTrack+1)%h.audioTracks.length;
    pfOSD(t('player.noSoundTrack'));
    pfStartAudioWatch(); return;
  }
  pfSilentFallback();
}
function pfSilentFallback(){
  if(PF.audioFallbackN>=2){ pfOSD(t('player.noAudio')); pfShowUI(); return; }   /* max 2 auto switches — no endless source hopping */
  const cur=PF.srcIdx, cands=[];
  for(let i=0;i<PF.sources.length;i++) if(i!==cur&&!PF.audioTried[i]&&(PF.badSrc[i]||0)<2)cands.push(i);
  if(!cands.length){ pfOSD(t('player.noAudio')); pfShowUI(); return; }
  cands.sort((a,b)=>(PF.sources[b].audio||0)-(PF.sources[a].audio||0));
  const i=cands[0]; PF.audioTried[i]=1; PF.audioFallbackN++;
  const pos=PF.v.currentTime;
  PF.busy=true; pfSpin(true,t('player.noSoundSwitch'));
  pfKillHls(); PF.srcIdx=i; pfBadge(PF.sources[i].label);
  pfAttach(PF.sources[i],pos).then(()=>{ PF.busy=false; pfOnUp(); pfOSD(t('player.audioFixed',{q:PF.sources[i].label})); })
    .catch(()=>{ PF.busy=false; pfSilentFallback(); });
}
/* ── attach & pipeline ── */
function pfKillHls(){ if(PF.hls){ try{PF.hls.destroy();}catch(e){} PF.hls=null; }
  try{ PF.v.removeAttribute('src'); PF.v.load(); }catch(e){} }
function pfQueueReattach(){ if(PF.open&&!PF.busy&&!PF.teardown){ clearTimeout(PF.reTmr); PF.reTmr=setTimeout(pfReattach,600); } }

async function pfPreflight(src){
  /* fast-skip dead/unsupported sources instead of burning the full attach timeout.
     - MKV/AVI/TS direct files can never demux in a browser <video> — skip instantly (this used to
       look like endless buffering while the player waited for a file it could never decode).
     - HLS resolvers (HTTP 500 / HTML error pages) are probed only on browsers that need hls.js
       (Safari/iOS native HLS sends no Origin and must not be pre-judged).
     - Direct files get a cheap ranged probe: a definitive HTTP error skips them, but CORS/network
       failures are ignored so <video> still gets its chance. */
  if(/\.mkv(\?|#|$)|\.avi(\?|#|$)|\.ts(\?|#|$)/i.test(src.url))throw new Error('unsupported-container');
  if(src.kind!=='hls'){
    if(src.__pre!==undefined)return; src.__pre=1;
    try{
      const c=new AbortController(); const t=setTimeout(()=>c.abort(),6000);
      const r=await fetch(src.url,{headers:{Range:'bytes=0-1'},signal:c.signal}); clearTimeout(t);
      if(r.status>=400)throw new Error('HTTP '+r.status);
      return;
    }catch(e){ if(/^HTTP /.test(String((e&&e.message)||e)))throw new Error('unavailable'); return; }
  }
  if(src.__pre!==undefined)return;
  src.__pre=1;
  const v=PF.v; if(!v||v.canPlayType('application/vnd.apple.mpegurl'))return;
  try{
    const c=new AbortController(); const t=setTimeout(()=>c.abort(),7000);
    const r=await fetch(src.url,{signal:c.signal}); clearTimeout(t);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const txt=await r.text();
    if(!/^[\s\uFEFF]*#EXTM3U/i.test(txt))throw new Error('not-m3u8');
  }catch(e){ throw new Error('unavailable'); }
}

async function pfAttach(src,resumeAt){
  await pfPreflight(src);
  return new Promise((res,rej)=>{
    const v=PF.v; let done=false,h=null,playBlocked=false;
    const ok=()=>{ if(done)return; done=true; clearTimeout(tm); cleanup(); PF.audioCheckN=0; PF.audioAttachAt=Date.now(); res(); };
    const bad=err=>{ if(done)return; done=true; clearTimeout(tm); cleanup(); rej(err||new Error('fail')); };
    const cleanup=()=>{ v.removeEventListener('playing',onPlay); v.removeEventListener('canplay',onCan); v.removeEventListener('loadedmetadata',onMeta); v.removeEventListener('error',onErr); };
    const tm=setTimeout(()=>{ bad(new Error('timeout')); },src.kind==='hls'?16000:24000);
    const onPlay=()=>ok();
    const onCan=()=>{ if(playBlocked)ok(); };
    const onMeta=()=>{ PF.els.dur.textContent=pfFmt(v.duration); if(resumeAt>0&&resumeAt<(v.duration||1e12))try{v.currentTime=resumeAt;}catch(e){} };
    const onErr=()=>bad(new Error(src.kind==='hls'?'media':'decode'));
    v.addEventListener('playing',onPlay);
    v.addEventListener('canplay',onCan);
    v.addEventListener('loadedmetadata',onMeta);
    v.addEventListener('error',onErr);
    const tryPlay=()=>{ try{ const p=v.play(); if(p&&p.catch)p.catch(()=>{ playBlocked=true; if(v.readyState>=2)ok(); }); }catch(e){ playBlocked=true; if(v.readyState>=2)ok(); } };
    try{ v.pause(); }catch(e){}
    if(src.kind==='hls'){
      const nativeHls=v.canPlayType('application/vnd.apple.mpegurl');
      if(nativeHls){
        /* Safari/iOS: native HLS media fetch sends no Origin — works even on origin-gated hosts */
        v.src=src.url;
        tryPlay();
      } else if(window.Hls&&Hls.isSupported()){
        h=new Hls(PF_HLS_CFG());
        PF.audioAutoSet=false;
        h.on(Hls.Events.MANIFEST_PARSED,()=>{ if(PF.open&&PF.els.menu.classList.contains('open'))pfBuildMenu();
          try{ pfApplyQCap(); const ats=h.audioTracks||[]; if(ats.length>1&&!PF.audioAutoSet){ PF.audioAutoSet=true; const ai=ats.findIndex(t=>/mp4a|aac/i.test(t.audioCodec||'')); if(ai>=0)h.audioTrack=ai; } }catch(e){} });
        h.on(Hls.Events.AUDIO_TRACKS_UPDATED,()=>{ pfSyncAudio(); });
        h.on(Hls.Events.AUDIO_TRACK_SWITCHED,()=>{ if(PF.hls)PF.audioIdx=PF.hls.audioTrack; });
        h.on(Hls.Events.LEVEL_SWITCHED,(e,d)=>{ try{ const l=h.levels[d.level]; if(l&&l.height)pfQLabel((h.autoLevelEnabled?t('player.auto')+' · ':'')+l.height+'p'); }catch(e){} });
        h.on(Hls.Events.ERROR,(ev,d)=>{
          if(!d.fatal){ return; }
          if(d.type===Hls.ErrorTypes.MEDIA_ERROR&&!h.__rec){ h.__rec=1; try{h.recoverMediaError(); return;}catch(e){} }
          /* after playback started, a dropped connection is retried inside the same hls instance first —
             this stops the player from randomly hopping to another source mid-playback */
          if(d.type===Hls.ErrorTypes.NETWORK_ERROR&&!h.__netrec&&PF.open&&PF.started){ h.__netrec=1; try{h.startLoad(); return;}catch(e){} }
          if(done){ pfQueueReattach(); return; }
          bad(new Error(d.details||'hls'));
        });
        PF.hls=h;
        h.loadSource(src.url); h.attachMedia(v);
        tryPlay();
      } else { bad(new Error('unsupported')); }
    } else {
      /* direct file (PixelDrain / R2 direct MKV/MP4) — native playback via range requests */
      PF.hls=null;
      try{ v.removeAttribute('crossorigin'); }catch(e){}
      v.src=src.url; v.load();
      tryPlay();
    }
  });
}

async function pfStartPipeline(){
  const P=PF.curP; if(!P)return;
  clearTimeout(PF.autoTmr); PF.attempts++;
  PF.els.err.classList.remove('on');
  pfPrevStop();
  PF.audioTried={}; PF.audioSwapN=0; PF.audioFallbackN=0;
  pfSpin(true,t('player.fetching'));
  /* Arabic & Turkish titles (or a preferred Arabic/Turkish audio) keep the direct player
     with Tarboosh as always; everything else plays through the CineSrc embed in a
     sandboxed iframe. If the embed cannot load, we fall back to direct streams. */
  const prefDub=localStorage.getItem('lwa_pf_dublang')||'auto';
  if(SRC_EMBED&&prefDub!=='ara'&&prefDub!=='tur'){
    let orig=''; try{ orig=await pfOrigLang(P.id,P.t); }catch(e2){}
    if(orig!=='ar'&&orig!=='tr'){
      pfSpin(true,t('player.connecting'));
      if(await pfEmbedStart(P))return;
      pfSpin(true,t('player.fetching'));
    }
  }
  const cached=PF.srcCache[PF.posKey];
  let sources=cached&&Date.now()-cached.ts<240000?cached.list:null;
  if(!sources){
    try{ sources=await fetchStreams(P.id,P.t,P.s,P.e); PF.srcCache[PF.posKey]={list:sources,ts:Date.now()}; }
    catch(err){ return pfFail(t('player.cantReach'),t('player.cantReachMsg')); }
  }
  if(!sources.length){ return pfFail(t('player.noStream'),t('player.noStreamMsg')); }
  PF.sources=sources;
  for(let i=0;i<sources.length;i++){
    if(!PF.curP||PF.curP!==P)return;
    PF.srcIdx=i; pfBadge(sources[i].label);
    pfSpin(true,t('player.starting',{q:sources[i].label}));
    try{ await pfAttach(sources[i],PF.resumeAt||0); PF.resumeAt=0; pfOnUp(); if(PF.wasResumed)pfOSD(t('player.resumedOsd',{time:pfFmt(PF.v.currentTime)})); return; }
    catch(err){ pfSpin(true,t('player.tryingNext',{q:sources[i].label})); await new Promise(r=>setTimeout(r,300)); }
  }
  pfFail(t('player.noPlay'),t('player.noPlayMsg',{n:PF.sources.length}));
}
function pfFail(title,msg){ pfSpin(false);
  PF.els.errT.textContent=title;
  let left=8; const auto=PF.attempts<5;
  PF.els.errM.textContent=msg+(auto?' '+t('player.autoRetry',{n:left}):'');
  PF.els.err.classList.add('on');
  clearInterval(PF.autoTmr);
  if(auto){ PF.autoTmr=setInterval(()=>{ left--;
    if(left>0){ PF.els.errM.textContent=msg+' '+t('player.autoRetry',{n:left}); }
    else{ clearInterval(PF.autoTmr); PF.els.err.classList.remove('on'); pfStartPipeline(); } },1000); }
}
function pfRetry(){ PF.attempts=0; clearInterval(PF.autoTmr); PF.els.err.classList.remove('on'); delete PF.srcCache[PF.posKey]; pfStartPipeline(); }

let pfReattachBusy=false;
async function pfReattach(){
  if(!PF.open||PF.busy||pfReattachBusy||!PF.sources.length)return;
  pfReattachBusy=true; PF.busy=true; clearInterval(PF.autoTmr);
  const pos=PF.v.currentTime, first=PF.srcIdx;
  /* pass 1: retry the SAME source — most glitches are a dropped connection, not a dead source.
     pass 2: try other sources that have not failed repeatedly — stops random source hopping. */
  const order=[first];
  for(let i=0;i<PF.sources.length;i++) if(i!==first&&(PF.badSrc[i]||0)<2)order.push(i);
  try{
    for(const i of order){
      if(!PF.open){ PF.busy=false; return; }
      pfSpin(true,t('player.reconnecting',{q:PF.sources[i].label})+(i!==first?' '+t('player.secondPass'):''));
      pfKillHls(); PF.srcIdx=i; pfBadge(PF.sources[i].label);
      try{ await pfAttach(PF.sources[i],pos); PF.busy=false; pfOnUp(); pfOSD(t('player.reconnected',{q:PF.sources[i].label})); return; }
      catch(err){ PF.badSrc[i]=(PF.badSrc[i]||0)+1; }
    }
  } finally { pfReattachBusy=false; }
  PF.busy=false;
  pfFail(t('player.interrupted'),t('player.interruptedMsg'));
}

function pfOnUp(){
  clearInterval(PF.watchTmr);
  pfSpin(false); PF.open=true; PF.started=true;
  PF.els.poster.classList.add('hide');
  if(PF.v.paused){ PF.els.big.classList.remove('hide'); PF.els.playBtn.innerHTML=PF_SVG_PLAY; }
  else { PF.els.big.classList.add('hide'); PF.els.playBtn.innerHTML=PF_SVG_PAUSE; }
  PF.reattachN=0; PF.lastPos=0; PF.stall=0;
  if(!PF.contAdded){ PF.contAdded=true; const P=PF.curP; updateCont(P.id,P.t,P.s,P.e,P.tt,P.p,P.bd); }
  pfPrepareNext();
  if(PF.subTriedKey!==PF.posKey){ PF.subTriedKey=PF.posKey; pfAutoSubs(); }
  pfShowUI(); pfPaintProgress(); pfPaintBuf();
  PF.watchTmr=setInterval(pfWatch,4000);
}
function pfWatch(){ const v=PF.v; if(!PF.open||PF.busy||!v)return;
  const be=(v.buffered&&v.buffered.length)?v.buffered.end(v.buffered.length-1):0;
  const grew=be>PF.lastBufEnd+0.25; PF.lastBufEnd=be;
  const moved=v.currentTime-PF.lastPos>0.4; PF.lastPos=v.currentTime;
  /* only treat it as a real stall when the playhead is frozen AND the buffer is not growing —
     a slow 4K start used to trip the old check and randomly swap sources mid-playback */
  if(!v.paused&&v.currentTime>0&&v.readyState<3&&!grew&&!moved){ if(++PF.stall>=6){ PF.stall=0; pfReattach(); } }
  else PF.stall=0; }

/* ── progress persistence ── */
function pfPosAll(){ try{return JSON.parse(localStorage.getItem('lwa_pos_v2')||'{}');}catch(e){return{};} }
function epPct(tid,sn,en){ const m=pfPosAll()['tv:'+tid+':'+sn+':'+en]; if(!m||!m.pos||!m.dur)return 0;
  if(m.pos>=m.dur*0.95)return 100; return Math.max(1,Math.round(m.pos/m.dur*100)); }
function pfSaveProgress(pos,dur){
  if(!PF.curP||!dur||!pos)return;
  const pct=Math.min(99,Math.max(1,Math.round(pos/dur*100)));
  const m=pfPosAll(); m[PF.posKey]={pos,dur,ts:Date.now()};
  const ks=Object.keys(m); if(ks.length>200){ ks.sort((a,b)=>m[a].ts-m[b].ts).slice(0,ks.length-200).forEach(k=>delete m[k]); }
  localStorage.setItem('lwa_pos_v2',JSON.stringify(m));
  const P=PF.curP;
  const e=contW.find(x=>+x.id===+P.id&&x.type===P.t&&(P.t!=='tv'||(+x.s===+P.s&&+x.ep===+P.e)));
  if(e){ e.pos=pos; e.dur=dur; e.pct=pct; }
  else { contW.unshift({id:+P.id,type:P.t,s:+P.s,ep:+P.e,title:P.tt,poster:P.p,backdrop:P.bd,ts:Date.now(),pos,dur,pct}); if(contW.length>40)contW.length=40; }
  saveCont();
  const card=document.querySelector('#rt-cont .cont-card[data-cid="'+P.id+'"]');
  if(card){ const f=card.querySelector('.cont-prog-fill'); if(f)f.style.width=pct+'%'; }
  try{ if(P.tt&&pos>45)pfHistRec(P,pct,Math.round(pos/60)); }catch(e){}
}

/* ── next episode ── */
async function pfPrepareNext(){
  const P=PF.curP; if(!P||P.t!=='tv'){ PF.els.nxt.style.display='none'; PF.nextEp=null; return; }
  try{
    const k=P.id+'_'+P.s;
    if(!mSeasonCache[k]){ const d=await api('/tv/'+P.id+'/season/'+P.s); mSeasonCache[k]=d.episodes||[]; }
    const eps=mSeasonCache[k]; const nx=eps.find(x=>x.episode_number===P.e+1);
    if(nx&&eps.length){ PF.nextEp={s:P.s,ep:P.e+1,name:nx.name||t('player.episode',{n:P.e+1})};
      PF.els.nxt.style.display='flex'; }
    else { PF.nextEp=null; PF.els.nxt.style.display='none'; }
  }catch(e){ PF.nextEp=null; }
}
function pfShowNext(){
  const n=PF.nextEp; if(!n)return;
  PF.els.nextT.textContent='S'+n.s+' · E'+n.ep+' — '+n.name;
  PF.els.nextP.classList.add('on');
  let left=5; PF.els.cnum.textContent=left; PF.els.cring.style.background='conic-gradient(var(--accent) 0%, rgba(255,255,255,.12) 0%)';
  clearInterval(PF.nextTmr);
  PF.nextTmr=setInterval(()=>{ left--;
    if(left<=0){ pfCancelNext(); pfGoNext(); return; }
    PF.els.cnum.textContent=left;
    PF.els.cring.style.background='conic-gradient(var(--accent) '+((5-left)/5*100)+'%, rgba(255,255,255,.12) 0%)';
  },1000);
}
function pfCancelNext(){ clearInterval(PF.nextTmr); PF.els.nextP.classList.remove('on'); }
function pfGoNext(){ pfCancelNext(); const P=PF.curP,n=PF.nextEp; if(!P||!n)return; openPlayer(P.id,'tv',n.s,n.ep,P.tt,P.p,P.bd); }

/* ── open / close (public API used by cards, hero, episodes) ── */
function openPlayer(id,ty,s=1,e=1,ttl,p,bd){
  pfInit();
  const P={id:+id,t:ty,s:+s||1,e:+e||1,tt:ttl||(curInfo&&curInfo.title)||t('player.nowPlaying'),p:p||(curInfo&&curInfo.poster)||'',bd:bd||(curInfo&&curInfo.backdrop)||''};
  PF.curP=P; PF.open=false; PF.started=false; PF.contAdded=false; PF.attempts=0; PF.nextEp=null; PF.stall=0; PF.busy=false; PF.wasResumed=false; PF.embed=false; pfEmbedTeardown();
  PF.tioSrc=null; PF.tioTr=null; PF.tioVs=null;
  PF.audioSel=[]; PF.audioIdx=0; PF.audioSwapN=0; PF.audioFallbackN=0; PF.audioTried={}; PF.audioCheckN=0; PF.badSrc={}; PF.lastBufEnd=0; PF.silentN=0; PF.subIdx=-1; PF.holdRate=false; clearTimeout(PF.holdTmr); PF.holdTmr=null;
  PF.subLang=''; PF.subGroups=null; PF.showDet=null;
  PF.posKey=(ty==='tv'?'tv:'+id+':'+P.s+':'+P.e:'movie:'+id);
  const saved=pfPosAll()[PF.posKey];
  PF.resumeAt=(saved&&saved.pos>30&&(!saved.dur||saved.pos<saved.dur*0.95))?saved.pos:0;
  PF.wasResumed=PF.resumeAt>0;
  PF.els.title.textContent=P.tt;
  PF.els.sub.textContent=ty==='tv'?('S'+P.s+' E'+P.e):t('type.movie');
  pfQLabel(t('player.auto'));
  PF.els.nxt.style.display='none';
  PF.els.err.classList.remove('on'); PF.els.nextP.classList.remove('on');
  PF.els.poster.classList.remove('hide');
  PF.els.poster.style.backgroundImage=P.bd?('url('+LG+P.bd+')'):'none';
  PF.els.cur.textContent='0:00'; PF.els.dur.textContent='0:00';
  PF.els.seekPlay.style.width='0%'; PF.els.seekBuf.style.width='0%';
  if(PF.els.epsFull)PF.els.epsFull.classList.remove('on');
  const eb=document.getElementById('pf-epsbtn'); if(eb)eb.style.display=ty==='tv'?'inline-flex':'none';
  const cb=document.getElementById('pf-ccbtn'); if(cb)cb.style.display='flex';
  pfSubOff();
  document.getElementById('player-modal').classList.add('on');
  document.body.style.overflow='hidden';
  pfShowUI();
  pfStartPipeline();
}
function closePlayer(){
  if(!PF.els.stage)return;
  const v=PF.v;
  PF.teardown=true;
  if(PF.embed)pfEmbedTeardown();
  if(v){ try{ if(!v.paused)v.pause(); }catch(e){}
    if(v.duration&&PF.curP&&v.currentTime>0)pfSaveProgress(v.currentTime,v.duration); }
  clearTimeout(PF.hideTmr); clearTimeout(PF.audioTmr); clearInterval(PF.watchTmr); clearInterval(PF.autoTmr); clearInterval(PF.nextTmr); clearTimeout(PF.reTmr); clearTimeout(PF.holdTmr); PF.holdTmr=null; PF.holdRate=false; if(PF.v){ try{ PF.v.playbackRate=PF.speed||1; }catch(e){} }
  ['pf-menu','pf-speed','pf-av'].forEach(x=>{ const o=document.getElementById(x); if(o)o.classList.remove('open'); });
  const ef=document.getElementById('pf-eps-full'); if(ef)ef.classList.remove('on');
  pfSubOff();
  pfCancelNext(); pfKillHls(); pfPrevStop(); clearInterval(PF.sleepTmr); PF.sleepEnd=0;
  setTimeout(()=>{ PF.teardown=false; },200);
  document.getElementById('player-modal').classList.remove('on');
  if(document.pictureInPictureElement)document.exitPictureInPicture().catch(()=>{});
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  if(!document.getElementById('info-page').classList.contains('on'))document.body.style.overflow='';
  PF.open=false; PF.started=false; PF.curP=null; PF.sources=[]; PF.srcIdx=-1; PF.busy=false;
}

const NETFLIX_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="#E50914" style="margin-right:8px;"><path d="M6 2v20h4v-9.5l6 9.5h4V2h-4v9.5L10 2H6z"/></svg>`;
const APPLE_SVG = `<svg viewBox="0 0 384 512" width="16" height="16" fill="#fff" style="margin-right:8px;"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>`;

let HALAL_ON=false; try{HALAL_ON=localStorage.getItem('splus_halal')==='1';}catch(e){}
const HALAL_RE=new RegExp('(\\bsex\\b|sexy|\\bporn\\b|nude|nudity|erotic|\\bxxx\\b|hentai|orgy|threesome|prostitut|brothel|stripper|masturbat|condom|blowjob|\\bgay\\b|lesbian|lgbt|homosexual|queer|transgender|\\bseks\\b|çıplak|eşcinsel|إباح|\\bجنس\\b|عاري|\\bمثلي\\b|شهوان|سكس|kissing|seduce|affair|lingerie|bikini|naked|topless|hooker|escort|fetish|incest|adulter|playboy|boobs|orgasm|foreplay)','i');
function isBanned(tt, ov) {
  const title=(tt||'').toLowerCase(), ovq=(ov||'').toLowerCase();
  if(title.includes('hentai')||ovq.includes('hentai'))return true;
  /* 'overflow' only as an exact standalone title (blocks the adult anime "Overflow")
     — real titles like "This Sea Will Overflow" (Taşacak Bu Deniz) must still show */
  if(/^(the\s+)?overflow(\s*[:\-]?\s*(part|season)?\s*\d+)?$/.test(title.trim()))return true;
  /* Halal Mode — keyword filter over title + overview (opt-in, see settings) */
  if(HALAL_ON&&HALAL_RE.test((tt||'')+' '+(ov||'')))return true;
  return false;
}

let myList=JSON.parse(localStorage.getItem('lwa_l')||'[]');
let contW=(function(){ try{ const a=JSON.parse(localStorage.getItem('lwa_c')||'[]'); return Array.isArray(a)?a.filter(x=>x&&x.id!=null).map(x=>({...x,id:+x.id})):[]; }catch(e){ return []; } })();
let currentHub='home', heroItems=[], heroIdx=0, heroTmr=null, curP=null, curInfo=null, mSeasonCache={}, saTimer=null;
let curTrendWindow = 'day'; 

const ALL_ROWS={
  cont:{id:'cont',title:'row.cont',special:'cont'},
  new_eps:{id:'new_eps',title:'row.newEps',special:'neweps'},
  trend_reg:{id:'trend_reg',title:'row.trendReg',p:'/trending/all/week',t:'auto'},
  tr_all:{id:'tr_all',title:'row.trAll',p:'/trending/all/day',t:'auto'}, 
  netflix:{id:'netflix',title:'row.netflix',p:'/discover/tv',x:'&with_networks=213&sort_by=popularity.desc',t:'tv'}, 
  apple:{id:'apple',title:'row.apple',p:'/discover/tv',x:'&with_networks=2552&sort_by=popularity.desc',t:'tv'}, 
  pop_mov:{id:'pop_mov',title:'row.popMov',p:'/movie/popular',t:'movie'}, 
  pop_tv:{id:'pop_tv',title:'row.popTv',p:'/tv/popular',t:'tv'}, 
  ar_tr:{id:'ar_tr',title:'row.arTr',p:'/discover/tv',x:'&with_original_language=ar|tr&sort_by=popularity.desc&vote_count.gte=20',t:'tv'}, 
  action:{id:'action',title:'row.action',p:'/discover/movie',x:'&with_genres=28&sort_by=popularity.desc',t:'movie'}, 
  scifi:{id:'scifi',title:'row.scifi',p:'/discover/movie',x:'&with_genres=878&sort_by=popularity.desc',t:'movie'}, 
  drama_tv:{id:'drama_tv',title:'row.drama',p:'/discover/tv',x:'&with_genres=18&sort_by=popularity.desc',t:'tv'}, 
  pop_anime:{id:'pop_anime',title:'row.anime',p:'/discover/tv',x:'&with_genres=16&sort_by=popularity.desc',t:'tv'}, 
  action_anime:{id:'action_anime',title:'row.actionAnime',p:'/discover/tv',x:'&with_genres=16,10759&sort_by=popularity.desc',t:'tv'},
  top_mov:{id:'top_mov',title:'row.topMov',p:'/movie/top_rated',t:'movie'},
  now_play:{id:'now_play',title:'row.inTheaters',p:'/movie/now_playing',t:'movie'},
  coming:{id:'coming',title:'row.coming',p:'/movie/upcoming',t:'movie'},
  comedy_mov:{id:'comedy_mov',title:'row.comedy',p:'/discover/movie',x:'&with_genres=35&sort_by=popularity.desc',t:'movie'},
  horror:{id:'horror',title:'row.horror',p:'/discover/movie',x:'&with_genres=27&sort_by=popularity.desc',t:'movie'},
  romance_mov:{id:'romance_mov',title:'row.romance',p:'/discover/movie',x:'&with_genres=10749&sort_by=popularity.desc',t:'movie'},
  thriller:{id:'thriller',title:'row.thriller',p:'/discover/movie',x:'&with_genres=53&sort_by=popularity.desc',t:'movie'},
  documentary:{id:'documentary',title:'row.docu',p:'/discover/movie',x:'&with_genres=99&sort_by=popularity.desc',t:'movie'},
  family_mov:{id:'family_mov',title:'row.family',p:'/discover/movie',x:'&with_genres=10751&sort_by=popularity.desc',t:'movie'},
  top_tv:{id:'top_tv',title:'row.topTv',p:'/tv/top_rated',t:'tv'},
  airing:{id:'airing',title:'row.airing',p:'/tv/airing_today',t:'tv'},
  on_air:{id:'on_air',title:'row.onAir',p:'/tv/on_the_air',t:'tv'},
  turkish_tv:{id:'turkish_tv',title:'row.turkish',p:'/discover/tv',x:'&with_original_language=tr&sort_by=popularity.desc&vote_count.gte=10',t:'tv'},
  arabic_tv:{id:'arabic_tv',title:'row.arabic',p:'/discover/tv',x:'&with_original_language=ar&sort_by=popularity.desc&vote_count.gte=10',t:'tv'},
  korean_tv:{id:'korean_tv',title:'row.korean',p:'/discover/tv',x:'&with_original_language=ko&sort_by=popularity.desc&vote_count.gte=10',t:'tv'},
  crime_tv:{id:'crime_tv',title:'row.crime',p:'/discover/tv',x:'&with_genres=80&sort_by=popularity.desc',t:'tv'},
  reality:{id:'reality',title:'row.reality',p:'/discover/tv',x:'&with_genres=10764&sort_by=popularity.desc',t:'tv'},
  top_anime:{id:'top_anime',title:'row.topAnime',p:'/discover/tv',x:'&with_genres=16&sort_by=vote_average.desc&vote_count.gte=300',t:'tv'},
  anime_mov:{id:'anime_mov',title:'row.animeMov',p:'/discover/movie',x:'&with_genres=16&sort_by=popularity.desc',t:'movie'},
  anime_mov_top:{id:'anime_mov_top',title:'row.animeMovTop',p:'/discover/movie',x:'&with_genres=16&sort_by=vote_average.desc&vote_count.gte=300',t:'movie'},
  mystery_mov:{id:'mystery_mov',title:'row.mystery',p:'/discover/movie',x:'&with_genres=9648&sort_by=popularity.desc',t:'movie'},
  fantasy_mov:{id:'fantasy_mov',title:'row.fantasy',p:'/discover/movie',x:'&with_genres=14&sort_by=popularity.desc',t:'movie'},
  war_mov:{id:'war_mov',title:'row.war',p:'/discover/movie',x:'&with_genres=10752&sort_by=popularity.desc',t:'movie'},
  western_mov:{id:'western_mov',title:'row.western',p:'/discover/movie',x:'&with_genres=37&sort_by=popularity.desc',t:'movie'},
  history_mov:{id:'history_mov',title:'row.history',p:'/discover/movie',x:'&with_genres=36&sort_by=popularity.desc',t:'movie'},
  music_mov:{id:'music_mov',title:'row.music',p:'/discover/movie',x:'&with_genres=10402&sort_by=popularity.desc',t:'movie'},
  bollywood_mov:{id:'bollywood_mov',title:'row.bollywood',p:'/discover/movie',x:'&with_original_language=hi&sort_by=popularity.desc&vote_count.gte=20',t:'movie'},
  korean_mov:{id:'korean_mov',title:'row.koreanMov',p:'/discover/movie',x:'&with_original_language=ko&sort_by=popularity.desc&vote_count.gte=20',t:'movie'},
  turkish_mov:{id:'turkish_mov',title:'row.turkishMov',p:'/discover/movie',x:'&with_original_language=tr&sort_by=popularity.desc&vote_count.gte=10',t:'movie'},
  arabic_mov:{id:'arabic_mov',title:'row.arabicMov',p:'/discover/movie',x:'&with_original_language=ar&sort_by=popularity.desc&vote_count.gte=10',t:'movie'},
  scifi_tv:{id:'scifi_tv',title:'row.scifiTv',p:'/discover/tv',x:'&with_genres=10765&sort_by=popularity.desc',t:'tv'},
  comedy_tv:{id:'comedy_tv',title:'row.comedyTv',p:'/discover/tv',x:'&with_genres=35&sort_by=popularity.desc',t:'tv'},
  mystery_tv:{id:'mystery_tv',title:'row.mysteryTv',p:'/discover/tv',x:'&with_genres=9648&sort_by=popularity.desc',t:'tv'},
  animation_tv:{id:'animation_tv',title:'row.animTv',p:'/discover/tv',x:'&with_genres=16&sort_by=popularity.desc&vote_count.gte=5',t:'tv'},
  talk_tv:{id:'talk_tv',title:'row.talkTv',p:'/discover/tv',x:'&with_genres=10767&sort_by=popularity.desc',t:'tv'},
  family_tv:{id:'family_tv',title:'row.familyTv',p:'/discover/tv',x:'&with_genres=10751&sort_by=popularity.desc',t:'tv'},
  anime_scifi:{id:'anime_scifi',title:'row.animeScifi',p:'/discover/tv',x:'&with_genres=16,10765&sort_by=popularity.desc',t:'tv'},
  anime_comedy:{id:'anime_comedy',title:'row.animeComedy',p:'/discover/tv',x:'&with_genres=16,35&sort_by=popularity.desc',t:'tv'},
  anime_drama:{id:'anime_drama',title:'row.animeDrama',p:'/discover/tv',x:'&with_genres=16,18&sort_by=popularity.desc',t:'tv'},
  anime_mystery:{id:'anime_mystery',title:'row.animeMystery',p:'/discover/tv',x:'&with_genres=16,9648&sort_by=popularity.desc',t:'tv'}
};
function rowT(r){ if(!r)return ''; if(r.id==='trend_reg')return t('row.trendReg',{c:t('reg.'+treg())}); if(r.id&&r.id.indexOf('coll-')===0){ const c=(typeof colls!=='undefined')&&colls.find(x=>'coll-'+x.id===r.id); if(c)return esc(c.name); } return t(r.title); }

let defaultLayout = [{id:'cont',vis:true}, {id:'new_eps',vis:true}, {id:'tr_all',vis:true}, {id:'trend_reg',vis:true}, {id:'netflix',vis:true}, {id:'apple',vis:true}, {id:'pop_mov',vis:true}, {id:'pop_tv',vis:true}, {id:'ar_tr',vis:true}, {id:'turkish_tv',vis:true}, {id:'arabic_tv',vis:true}, {id:'korean_tv',vis:true}, {id:'top_mov',vis:true}, {id:'now_play',vis:true}, {id:'action',vis:true}, {id:'comedy_mov',vis:true}, {id:'horror',vis:true}, {id:'top_tv',vis:true}, {id:'airing',vis:true}, {id:'drama_tv',vis:true}, {id:'pop_anime',vis:true}, {id:'action_anime',vis:true}, {id:'top_anime',vis:true}, {id:'mystery_mov',vis:true}, {id:'fantasy_mov',vis:true}, {id:'war_mov',vis:true}, {id:'western_mov',vis:true}, {id:'history_mov',vis:true}, {id:'music_mov',vis:true}, {id:'bollywood_mov',vis:true}, {id:'korean_mov',vis:true}, {id:'turkish_mov',vis:true}, {id:'arabic_mov',vis:true}, {id:'scifi_tv',vis:true}, {id:'comedy_tv',vis:true}, {id:'mystery_tv',vis:true}, {id:'animation_tv',vis:true}, {id:'talk_tv',vis:true}, {id:'family_tv',vis:true}, {id:'anime_mov',vis:true}, {id:'anime_mov_top',vis:true}];
let userLayout = JSON.parse(localStorage.getItem('splus_layout')) || defaultLayout;
if(!Array.isArray(userLayout)||userLayout.some(r=>r.id==='providers')) { userLayout = defaultLayout; localStorage.setItem('splus_layout',JSON.stringify(userLayout)); }
/* 'Trending Moments+' row was removed from home — strip it from previously saved layouts */
userLayout = userLayout.filter(r=>r&&r.id!=='moments_row');
/* merge in newly shipped rows so existing users get the new sections without losing their order */
defaultLayout.forEach(r=>{ if(!userLayout.some(x=>x&&x.id===r.id)) userLayout.push({id:r.id,vis:true}); });

/* ── SETTINGS LOGIC ── */
function openSettingsPage() {
  document.querySelectorAll('.page-container').forEach(p=>p.classList.remove('active')); document.getElementById('page-settings').classList.add('active'); document.querySelectorAll('.dock-item').forEach(d=>d.classList.remove('on')); document.getElementById('nl-settings').classList.add('on');
  const pq=document.getElementById('pf-prefq'); if(pq)pq.value=localStorage.getItem('lwa_hdhub_q')||'auto';
  const psub=document.getElementById('pf-prefsub'); if(psub)psub.value=localStorage.getItem('lwa_pf_sublang')||subLangDefault();
  const pdub=document.getElementById('pf-prefdub'); if(pdub)pdub.value=localStorage.getItem('lwa_pf_dublang')||'auto';
  const ls=document.getElementById('pf-lang'); if(ls)ls.value=UI_LANG||'en';
  const th=document.getElementById('pf-theme'); if(th)th.value=(localStorage.getItem('splus_theme')==='light'?'light':'dark');
  renderHalalSw();
  const ccb=document.getElementById('cc-page-body'); if(ccb)ccb.innerHTML=ccPanelHTML();
  srcCheck(); renderSettingsLayout(); window.scrollTo(0,0);
}
function renderSettingsLayout() {
  document.getElementById('settings-layout-list').innerHTML = userLayout.map((r,i)=>`
    <div class="settings-row">
      <div style="display:flex;align-items:center;gap:12px;">
        <button onclick="toggleRowVis(${i})" style="color:${r.vis?'#2dff8e':'#ff2a40'}"><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="${r.vis?'M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z':'M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22'}"></path></svg></button>
        <span class="sr-label" style="opacity:${r.vis?1:0.5}">${rowT(ALL_ROWS[r.id])||t('settings.row')}</span>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="sr-btn${i===0?' off':''}" onclick="moveRow(${i},-1)" ${i===0?'disabled':''}><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg></button>
        <button class="sr-btn${i===userLayout.length-1?' off':''}" onclick="moveRow(${i},1)" ${i===userLayout.length-1?'disabled':''}><svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg></button>
      </div>
    </div>
  `).join('');
}
function toggleRowVis(i){ userLayout[i].vis=!userLayout[i].vis; renderSettingsLayout(); }
function moveRow(i,dir){ const t=userLayout[i]; userLayout[i]=userLayout[i+dir]; userLayout[i+dir]=t; renderSettingsLayout(); }
function saveLayout(){ localStorage.setItem('splus_layout',JSON.stringify(userLayout)); toast(t('toast.saved')); loadHub('home',true); }

/* ── AD BANNERS ──
   Banner frames point at https://ads.screenify.cv/banner.html — a tiny document served
   by our own worker on its own subdomain. That gives the ad a REAL origin: ad-network
   anti-fraud refuses to fill frames with an opaque origin (about:srcdoc got script but
   never content), while the iframe sandbox still keeps it powerless:
   - allow-same-origin lets the frame keep its ads.screenify.cv identity, which remains
     a DIFFERENT origin from the page — the ad can never touch this document;
   - NO allow-popups (hard requirement): window.open and target=_blank are blocked by
     the browser itself — a new tab can never appear, not even on a real click;
   - no allow-top-navigation: the tab can't be hijacked either.
   Fill detection runs INSIDE banner.html (server-side document) and reports back via
   postMessage, same protocol as the previous srcdoc verifier. The ad key now lives
   only in the worker — it is no longer present in this bundle. */
const AD_FRAME_URL='https://ads.screenify.cv/banner.html';
let adOb=null, adSeq=0;
const adTokens=new Map();   /* token -> iframe element awaiting a fill verdict */
function adMsgHook(){
  if(adMsgHook._on)return; adMsgHook._on=true;
  window.addEventListener('message',function(e){
    const d=e&&e.data; if(!d||!d.spAd||!d.spAd.id)return;
    const fr=adTokens.get(d.spAd.id); if(!fr)return;
    if(d.spAd.ok){ adTokens.delete(d.spAd.id); return; }           /* filled — keep the banner */
    if(d.spAd.fin){ adTokens.delete(d.spAd.id);                     /* empty — retire it */
      /* multi-frame slot: drop only the empty frame — its sibling may be filled;
         when the LAST remaining frame comes back empty, remove the whole banner */
      const wrap=fr.closest('.ad-wrap');
      if(wrap&&wrap.querySelectorAll('.ad-frame').length>1){ fr.remove(); }
      else{ const b=fr.closest('.ad-banner'); if(b)b.remove(); }
    }
  });
}
function makeAdBanner(cls){
  const el=document.createElement('div'); el.className='ad-banner'+(cls?' '+cls:'');
  /* four units per slot: 4 across on wide screens, 2 on tablets, 1 on phones —
     hidden frames are display:none and IntersectionObserver never fires for them,
     so smaller screens make zero wasted ad requests.
     Click policy: allow-popups + allow-popups-to-escape-sandbox let a USER CLICK
     open the advertiser page in a new tab. The ad still cannot touch this document
     (it stays cross-origin) and cannot navigate our tab (no allow-top-navigation).
     The CineSrc player iframe keeps its popup-free sandbox. */
  const FR=(x)=>'<iframe class="ad-frame'+(x?' '+x:'')+'" scrolling="no" frameborder="0" sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox" allow="autoplay; fullscreen; clipboard-write" title="Advertisement"></iframe>';
  el.innerHTML='<div class="ad-wrap"><span class="ad-mark">'+t('ad.label')+'</span>'+FR('')+FR('ad-frame-b')+FR('ad-frame-c')+FR('ad-frame-d')+'</div>';
  return el;
}
function mountAdBanners(scope){
  if(!scope)return; adMsgHook();
  scope.querySelectorAll('.ad-frame:not([data-adon])').forEach(fr=>{
    fr.setAttribute('data-adon','1');
    const token='t'+(++adSeq)+'_'+Math.floor(Math.random()*1e6);
    fr.setAttribute('data-adtok',token);
    if(!adOb) adOb=new IntersectionObserver(es=>es.forEach(en=>{
      if(!en.isIntersecting)return;
      adOb.unobserve(en.target);
      const f=en.target, tok=f.getAttribute('data-adtok');
      f.setAttribute('src',AD_FRAME_URL+'?t='+encodeURIComponent(tok));
      /* retire-timer armed only NOW, when the frame actually loads: frames hidden
         by CSS (2nd banner on phones) never intersect — arming at registration
         would wipe the whole slot on mobile before the visible frame reports */
      setTimeout(function(){
        if(!adTokens.has(tok))return; adTokens.delete(tok);
        if(!f.isConnected)return;
        const wrap=f.closest('.ad-wrap');
        if(wrap&&wrap.querySelectorAll('.ad-frame').length>1){ f.remove(); }
        else{ const b=f.closest('.ad-banner'); if(b)b.remove(); }
      },20000);
    }),{rootMargin:'700px 0px'});
    adTokens.set(token,fr);
    adOb.observe(fr);
  });
}

/* ── GRID LOGIC ── */
let curGridPage=1, curGridCfg=null;
function openGridCfg(cfg,title){
  document.querySelectorAll('.page-container').forEach(p=>p.classList.remove('active')); document.getElementById('page-grid').classList.add('active'); window.scrollTo(0,0);
  curGridCfg=cfg; curGridPage=1; document.getElementById('grid-title').textContent=title||rowT(cfg)||t('grid.category'); document.getElementById('category-grid-items').innerHTML=''; document.getElementById('load-more-btn').style.display='none';
  return loadGridMore();
}
async function openGridPage(rowId){ const cfg=ALL_ROWS[rowId]; if(!cfg)return; return openGridCfg(cfg,rowT(cfg)); }
async function loadGridMore(){
  if(!curGridCfg)return; const btn=document.getElementById('load-more-btn'); btn.textContent=t('loading');
  try{
    const d=await api(curGridCfg.p,(curGridCfg.x||'')+`&page=${curGridPage}`);
    const items=(d.results||[]).filter(x=>x.poster_path && !isBanned(x.title||x.name, x.overview));
    const gEl=document.getElementById('category-grid-items');
    let base=gEl.querySelectorAll(':scope > .card').length, html='';
    items.forEach((it,i)=>{ html+=cHTML(it,curGridCfg.t==='auto'?(it.media_type||'movie'):curGridCfg.t,i,null); base++; if(base%20===0) html+=makeAdBanner('ad-in-grid').outerHTML; });
    if(curGridPage===1) gEl.innerHTML=html; else gEl.insertAdjacentHTML('beforeend',html);
    mountAdBanners(gEl);
    if(curGridPage<(d.total_pages||1)){ btn.style.display='block'; btn.textContent=t('loadMore'); btn.onclick=()=>{curGridPage++;loadGridMore();}; } else btn.style.display='none';
  }catch{ btn.textContent=t('errorLoading'); }
}

/* ── MOMENTS+ LOGIC ── */
let momentsData = [], momentsPage = 1, isFetchingMoments = false, momentsObserver = null;
async function openMomentsPage() {
  document.querySelectorAll('.page-container').forEach(p=>p.classList.remove('active')); document.getElementById('page-moments').classList.add('active'); document.querySelectorAll('.dock-item').forEach(d=>d.classList.remove('on')); document.getElementById('nl-moments').classList.add('on');
  if(momentsData.length === 0) await fetchMoreMoments();
  setupMomentsObserver();
}
async function fetchMoreMoments() {
  if(isFetchingMoments) return; isFetchingMoments = true;
  try {
    const d = await api(`/trending/all/day`, `&page=${momentsPage}`);
    const items = (d.results||[]).filter(x => !isBanned(x.title||x.name, x.overview));
    for(let it of items) { momentsData.push({...it}); appendMomentToDOM(it); }
    momentsPage++;
  } catch(e) {}
  isFetchingMoments = false;
}
function appendMomentToDOM(it) {
  const container = document.getElementById('moments-feed'); const tt = esc(it.title || it.name); const type = it.media_type || 'movie';
  const html = `<div class="moment-slide" data-muted="1" data-mtype="${type}" data-mid="${it.id}">
      <div class="moment-vid-wrap"><img class="moment-fallback" src="${it.backdrop_path?LG+it.backdrop_path:''}" alt=""></div>
      <button class="moment-snd-btn" onclick="ev(event); momentSound(this)" aria-label="Sound">${MOM_SND_OFF}</button>
      <div class="moment-overlay">
         <div class="moment-meta">
            <div class="moment-badge">${t(type==='tv'?'moments.series':'moments.movie')}</div>
            <h2 class="moment-title">${tt}</h2>
            <p class="moment-desc">${esc(it.overview)}</p>
            <button class="moment-info-btn" onclick="ev(event); navTo('#info-${type}-${it.id}')"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> ${t('moments.viewInfo')}</button>
         </div>
      </div>
    </div>`;
  container.insertAdjacentHTML('beforeend', html);
  const slide = container.lastElementChild;
  if(momentsObserver) momentsObserver.observe(slide);
  ensureMomentsLazy().observe(slide);   /* YouTube trailer hydrates when the slide is scrolled near */
}
const MOM_SND_ON='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const MOM_SND_OFF='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 9l6 6M22 9l-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const momentsVidCache={}; let momentUnmuted=null;
let momentsLazy=null;
function ensureMomentsLazy(){
  if(momentsLazy)return momentsLazy;
  momentsLazy=new IntersectionObserver(es=>{ es.forEach(e=>{
    const s=e.target, c=document.getElementById('page-moments'); if(!c)return;
    const r=s.getBoundingClientRect(), cr=c.getBoundingClientRect();
    if(Math.abs((r.top+r.height/2)-(cr.top+cr.height/2)) > cr.height*2.2) return;  /* still far away — keep observing */
    momentsLazy.unobserve(s); momentHydrate(s);
  }); },{root:document.getElementById('page-moments'), rootMargin:'120% 0px'});
  return momentsLazy;
}
async function momentHydrate(slide){
  if(slide.dataset.hydrated)return; slide.dataset.hydrated='1';
  const type=slide.dataset.mtype, id=slide.dataset.mid;
  const key=await momentTrailerKey({id},type);
  if(!key||!slide.isConnected)return;
  const wrap=slide.querySelector('.moment-vid-wrap');
  const ifr=document.createElement('iframe');
  ifr.loading='lazy'; ifr.allow='autoplay; encrypted-media';
  ifr.src=`https://www.youtube.com/embed/${key}?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=${key}&controls=0&modestbranding=1&rel=0&playsinline=1&iv_load_policy=3&disablekb=1&fs=0`;
  wrap.appendChild(ifr); slide.classList.add('mv');
}
async function momentTrailerKey(it,type){
  const k=type+'/'+it.id; if(momentsVidCache[k]!==undefined)return momentsVidCache[k];
  let key='';
  try{ const d=await api(`/${type}/${it.id}/videos`); const vs=(d.results||[]).filter(v=>v.site==='YouTube');
    const best=vs.find(v=>v.type==='Trailer')||vs.find(v=>v.type==='Teaser')||vs[0]; if(best)key=best.key;
  }catch(e){}
  momentsVidCache[k]=key; return key;
}
function momentSound(btn){
  const slide=btn.closest('.moment-slide'); if(!slide)return;
  const ifr=slide.querySelector('iframe'); if(!ifr)return;
  if(momentUnmuted&&momentUnmuted!==slide){ const oi=momentUnmuted.querySelector('iframe'); if(oi)try{oi.contentWindow.postMessage('{"event":"command","func":"mute","args":""}','*');}catch(e){}
    const ob=momentUnmuted.querySelector('.moment-snd-btn'); if(ob)ob.innerHTML=MOM_SND_OFF; momentUnmuted.dataset.muted='1'; }
  const wantMute=slide.dataset.muted!=='1'?true:false;
  try{ ifr.contentWindow.postMessage('{"event":"command","func":"'+(wantMute?'mute':'unMute')+'","args":""}','*'); }catch(e){}
  slide.dataset.muted=wantMute?'1':'0'; btn.innerHTML=wantMute?MOM_SND_OFF:MOM_SND_ON;
  momentUnmuted=wantMute?null:slide;
}
function setupMomentsObserver() {
  if(momentsObserver) momentsObserver.disconnect();
  momentsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const iframe = entry.target.querySelector('iframe'); if(!iframe) return;
      if(entry.isIntersecting && document.getElementById('page-moments').classList.contains('active')) iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
      else iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.moment-slide').forEach(slide => momentsObserver.observe(slide));
}
document.getElementById('page-moments').addEventListener('scroll', function() { if(this.scrollTop + this.clientHeight >= this.scrollHeight - 1200) fetchMoreMoments(); });

/* ── ROUTING ── */
window.addEventListener('popstate', handleRoute);
function navTo(hash){ closeSearchPage(); history.pushState(null,null,hash); handleRoute(); }
function navBack() { history.back(); }
function handleRoute(){
  const h=window.location.hash; document.body.style.overflow = ''; document.getElementById('search-overlay').classList.remove('open'); document.getElementById('player-modal').classList.remove('on');
  if(h.startsWith('#info-')){ const p=h.split('-'); document.getElementById('cast-page').classList.remove('on'); if(p[2]) openInfoPage(p[2],p[1],true); }
  else if(h.startsWith('#cast-')){ const p=h.split('-'); document.getElementById('info-page').classList.remove('on'); if(p[1]) openCastPage(p[1]); }
  else if(h.startsWith('#grid-')){ const p=h.split('-'); document.getElementById('info-page').classList.remove('on'); document.getElementById('cast-page').classList.remove('on'); if(p[1]==='genre')openGenreRoute(); else openGridPage(p[1]); }
  else {
    document.getElementById('info-page').classList.remove('on'); document.getElementById('cast-page').classList.remove('on');
    if(h==='#list') goList(true); 
    else if(h==='#settings') openSettingsPage();
    else if(h==='#moments') openMomentsPage();
    else if(h==='#movies') loadHub('movies',true); else if(h==='#tv') loadHub('tv',true); else if(h==='#anime') loadHub('anime',true);
    else if(h==='#cal') openCalPage(false);
    else if(h==='#search') openSearchPage(false);
    else loadHub('home',true);
  }
  document.body.classList.toggle('home-active', document.getElementById('page-home').classList.contains('active'));
}

async function api(p,x=''){ const c=new AbortController(); const t=setTimeout(()=>c.abort(),12000); try{ const r=await fetch(`${B}${p}?api_key=${KEY}&language=${tmdbLang()}${x}`,{signal:c.signal}); return await r.json(); }catch{ return {}; } finally{ clearTimeout(t); } }
function toast(m){ const w=document.getElementById('toast-wrap'),t=document.createElement('div');t.className='toast';t.textContent=m;w.appendChild(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),300);},2500); }
function esc(s){return s?s.toString().replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'): '';}
function escJ(s){return s?esc(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'"): '';}
function ev(e){e.stopPropagation();e.preventDefault();}
function skels(n){return Array(n).fill(`<div class="skel"></div>`).join('');}

window.addEventListener('DOMContentLoaded', async ()=>{ await loadEndpoints(); initI18n(); initCats(); pfApplyCC(); pfSyncThemeFab(); window.location.hash ? handleRoute() : (UI_LANG&&loadHub('home',true)); srcCheck(); });
const CATS=[{id:'all',k:'cat.all'},{id:'trending',k:'cat.trending'},{id:'movies',k:'cat.movies'},{id:'series',k:'cat.series'},{id:'anime',k:'cat.anime'}];
function initCats(){ document.getElementById('cat-inner').innerHTML=CATS.map(c=>`<button class="ctab${c.id==='all'?' on':''}" data-id="${c.id}" onclick="filterCat('${c.id}')">${t(c.k)}</button>`).join(''); }
function filterCat(id){ document.querySelectorAll('.ctab').forEach(t=>t.classList.toggle('on',t.dataset.id===id)); if(id==='movies')navTo('#movies'); else if(id==='series')navTo('#tv'); else if(id==='anime')navTo('#anime'); else navTo('#home'); }

const HUBS={
  home:{hero:'/trending/all/week', rows:[]}, /* dynamically loaded from userLayout */
  movies:{hero:'/trending/movie/week', rows:['cont','pop_mov','now_play','top_mov','coming','action','scifi','thriller','mystery_mov','comedy_mov','romance_mov','horror','fantasy_mov','war_mov','western_mov','history_mov','music_mov','family_mov','documentary','anime_mov','bollywood_mov','korean_mov','turkish_mov','arabic_mov']},
  tv:{hero:'/trending/tv/week', rows:['cont','pop_tv','airing','top_tv','on_air','netflix','apple','drama_tv','crime_tv','mystery_tv','scifi_tv','comedy_tv','animation_tv','family_tv','reality','talk_tv','ar_tr','turkish_tv','arabic_tv','korean_tv']},
  anime:{hero:'/discover/tv?with_genres=16&sort_by=popularity.desc', rows:['cont','pop_anime','action_anime','top_anime','anime_scifi','anime_comedy','anime_drama','anime_mystery','anime_mov','anime_mov_top']}
};

async function toggleTrending(win) {
  if(curTrendWindow === win) return; curTrendWindow = win; document.getElementById('tt-day').classList.toggle('active', win === 'day'); document.getElementById('tt-week').classList.toggle('active', win === 'week'); ALL_ROWS.tr_all.p = `/trending/all/${win}`;
  const el = document.getElementById('rt-tr_all'); el.innerHTML = skels(8); 
  try {
    const d = await api(`/trending/all/${win}`, ''); const items = (d.results||[]).filter(x=>x.poster_path && !isBanned(x.title||x.name, x.overview)).slice(0, 10);
    el.innerHTML = items.map((it, i) => cHTML(it, it.media_type||'movie', i, i+1)).join('');
  } catch(e){}
}

async function loadHub(hubId, skipRoute=false){
  if(!skipRoute && window.location.hash !== '#'+hubId && hubId !== 'home') history.pushState(null, null, '#'+hubId);
  currentHub=hubId; document.querySelectorAll('.page-container').forEach(p=>p.classList.remove('active')); document.getElementById('page-home').classList.add('active'); document.getElementById('cat-strip').style.display=hubId==='home'?'block':'none'; document.querySelectorAll('.dock-item').forEach(d=>d.classList.remove('on'));
  document.body.classList.toggle('home-active', hubId==='home');
  const dm={home:'nl-home',movies:'nl-mov',tv:'nl-tv',anime:'nl-ani'}; if(document.getElementById(dm[hubId])) document.getElementById(dm[hubId]).classList.add('on');

  const cfg=HUBS[hubId], uP=cfg.hero.split('?'), hd=await api(uP[0],uP[1]?'&'+uP[1]:'');
  heroItems=(hd.results||[]).filter(x=>x.backdrop_path&&x.overview && !isBanned(x.title||x.name, x.overview)).slice(0,5);
  if(!IS_TV) await Promise.all(heroItems.map(async it=>{ try{ const imgs=await api(`/${it.media_type||(hubId==='tv'||hubId==='anime'?'tv':'movie')}/${it.id}/images`,'&include_image_language=en,null'); it._logo=(imgs.logos||[]).find(l=>l.file_path)?.file_path||null; }catch{} }));
  buildHeroDots();
  showHero(0);

  const c=document.getElementById('rows'); c.innerHTML='';
  const rowsToLoad=(hubId==='home'?userLayout.filter(r=>r.vis).map(r=>r.id):cfg.rows).filter(id=>!(HALAL_ON&&(id==='horror'||id==='romance_mov')));
  /* Continue Watching is ALWAYS the first row — a saved layout order from the
     settings editor used to drop it wherever it pleased (looked "random") */
  const _ci=rowsToLoad.indexOf('cont'); if(_ci>0){ rowsToLoad.splice(_ci,1); rowsToLoad.unshift('cont'); }

  let adPos=0, adGap=0; const AD_GAPS=[2,3];
  rowsToLoad.forEach((rId, ri)=>{ 
    const rCfg=ALL_ROWS[rId]||(rId&&rId.indexOf('coll-')===0?{id:rId,title:'',special:'coll'}:null); if(!rCfg)return; 
    const el=document.createElement('div'); el.className='row'; el.id='row-'+rCfg.id;
    
    let titleHtml = `<span style="display:flex;align-items:center;">${rowT(rCfg)}</span>`;
    if(rId === 'netflix') titleHtml = `<span style="display:flex;align-items:center;">${NETFLIX_SVG} ${rowT(rCfg)}</span>`;
    if(rId === 'apple') titleHtml = `<span style="display:flex;align-items:center;">${APPLE_SVG} ${rowT(rCfg)}</span>`;
    if(rId === 'tr_all') {
      titleHtml = `<div class="trend-header-wrap"><span style="display:flex;align-items:center;">${rowT(rCfg)}</span><div class="trend-toggle"><button class="${curTrendWindow==='day'?'active':''}" id="tt-day" onclick="toggleTrending('day')">${t('trend.today')}</button><button class="${curTrendWindow==='week'?'active':''}" id="tt-week" onclick="toggleTrending('week')">${t('trend.week')}</button></div></div>`;
    }
    
    if(rCfg.special==='cont'){ el.innerHTML=`<div class="row-hdr"><span>${rowT(rCfg)}</span><button class="cont-clear-all" title="${t('settings.clearCont')}" aria-label="${t('settings.clearCont')}" onclick="ev(event);document.getElementById('clear-modal').classList.add('on')"><svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M10 11v6M14 11v6"/></svg></button></div><div class="row-track" id="rt-cont"></div>`; if(!contW.length)el.style.display='none'; }
    else if(rCfg.special==='neweps'){ el.innerHTML=`<div class="row-hdr"><span>${rowT(rCfg)}</span></div><div class="row-track" id="rt-new_eps">${skels(6)}</div>`; }
    else if(rCfg.special==='coll'){ el.innerHTML=`<div class="row-hdr"><span>${rowT(rCfg)}</span><button class="cont-clear-all" title="${t('coll.manage')}" aria-label="${t('coll.manage')}" onclick="ev(event);collModalOpen('${rCfg.id.slice(5)}')"><svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4z"/></svg></button></div><div class="row-track" id="rt-${rCfg.id}">${skels(6)}</div>`; const _cc=colls.find(x=>'coll-'+x.id===rId); if(!_cc||!_cc.items.length)el.style.display='none'; }
    else { el.innerHTML=`<div class="row-hdr">${titleHtml}<button class="see-all-btn" onclick="navTo('#grid-${rCfg.id}')">${t('seeAll')} <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button></div><div class="row-track" id="rt-${rCfg.id}">${skels(8)}</div>`; }
    c.appendChild(el);
    adPos++;
    if(adPos>=AD_GAPS[adGap%AD_GAPS.length] && ri<rowsToLoad.length-1){ c.appendChild(makeAdBanner()); adGap++; adPos=0; }
  });
  mountAdBanners(c);
  renderCont();
  fillNewEps(); renderCollRows(); buildFilterStrip(hubId);
  
  rowsToLoad.forEach(async rId=>{ 
    const rCfg=ALL_ROWS[rId]; if(!rCfg||rCfg.special)return; 
    try{ 
      if(rId === 'tr_all') { 
        const d = await api(`/trending/all/${curTrendWindow}`); const items = (d.results||[]).filter(x=>x.poster_path && !isBanned(x.title||x.name, x.overview)).slice(0, 10); 
        document.getElementById('rt-tr_all').innerHTML = items.map((it, i) => cHTML(it, it.media_type||'movie', i, i+1)).join(''); 
      } else { 
        const d = await api(rCfg.p,((rCfg.id==='trend_reg')?'&region='+treg():(rCfg.x||''))+'&page=1'); const items = (d.results||[]).filter(x=>x.poster_path && !isBanned(x.title||x.name, x.overview)); 
        const el=document.getElementById('rt-'+rCfg.id); if(el) el.innerHTML = items.map((it, i) => cHTML(it, rCfg.t==='auto'?(it.media_type||'movie'):rCfg.t, i, null)).join(''); 
      }
    } catch{} 
  });
}

const HERO_MS=8000;
function heroSoon(it){ const d=it.release_date||it.first_air_date||''; return !!(d&&new Date(d)>new Date()); }
function buildHeroDots(){
  const w=document.getElementById('hero-dots'); if(!w)return;
  if(heroItems.length<2){ w.hidden=true; w.innerHTML=''; return; }
  w.hidden=false;
  w.innerHTML=heroItems.map((_,i)=>`<button type="button" class="hero-dot" aria-label="${i+1}" onclick="showHero(${i})"><span class="hf"></span></button>`).join('');
}
function showHero(i){
  heroIdx=i; const it=heroItems[i]; if(!it)return;
  const bg=document.getElementById('hero-bg'); bg.style.opacity=0; setTimeout(()=>{bg.style.backgroundImage=`url(${LG}${it.backdrop_path})`;bg.style.opacity=1;},300);
  const lg=document.getElementById('hero-logo-img'), tEl=document.getElementById('hero-title');
  if(it._logo){lg.src=`${MD}${it._logo}`; lg.style.display='block'; tEl.style.display='none';} else{lg.style.display='none'; tEl.style.display='block'; tEl.textContent=it.title||it.name||'';}
  document.getElementById('hero-desc').textContent=it.overview||''; document.getElementById('h-rat').textContent='★ '+(it.vote_average||0).toFixed(1); document.getElementById('h-yr').textContent=(it.release_date||it.first_air_date||'').slice(0,4);
  let mT=it.media_type||((currentHub==='tv'||currentHub==='anime')?'tv':'movie'); document.getElementById('h-tp').textContent=mT==='tv'?t('type.tv'):t('type.movie');
  /* unreleased item → green Coming Soon badge, no Play button */
  const soon=heroSoon(it);
  const sb=document.getElementById('hero-soon'); if(sb)sb.style.display=soon?'inline-flex':'none';
  const hb=document.getElementById('hero-badge'); if(hb)hb.style.display=soon?'none':'inline-flex';
  const hp=document.getElementById('h-play');
  if(hp){ hp.style.display=soon?'none':''; hp.onclick=soon?null:()=>openPlayer(it.id,mT,1,1,it.title||it.name||'',it.poster_path,it.backdrop_path); }
  document.getElementById('h-info').onclick=()=>navTo(`#info-${mT}-${it.id}`);
  /* progress dots: past slides full, current slide fills over HERO_MS, upcoming empty */
  document.querySelectorAll('#hero-dots .hero-dot').forEach((d,di)=>{
    d.classList.toggle('act',di===i); d.classList.toggle('done',di<i);
    const f=d.querySelector('.hf'); if(!f)return;
    f.style.transition='none'; f.style.width=di<i?'100%':'0';
    if(di===i){ void f.offsetWidth; f.style.transition='width '+HERO_MS+'ms linear'; f.style.width='100%'; }
  });
  clearTimeout(heroTmr); heroTmr=setTimeout(()=>showHero((heroIdx+1)%heroItems.length),HERO_MS);
}

function cHTML(it,type,idx=0,rank=null){
  const raw=it.title||it.name||'';
  const p=it.poster_path?`${MD}${it.poster_path}`:'', tt=esc(raw), rat=(it.vote_average||0).toFixed(1), inL=myList.some(m=>+m.id===+it.id);
  const isRanked = rank !== null; const rankHtml = isRanked ? `<div class="rank-num">${rank}</div>` : '';
  const pillHtml = (rat&&rat!=='0.0')?`<span class="rate-pill">★ ${rat}</span>`:'';
  const rd=it.release_date||it.first_air_date||'';
  const soon=rd?new Date(rd)>new Date():false;
  const soonHtml = soon?`<span class="soon-pill">${esc(t('info.comingSoon'))}</span>`:'';
  const playHtml = soon?'':`<button class="cb pl" onclick="ev(event);openPlayer(${it.id},'${type}',1,1,'${escJ(raw)}','${escJ(it.poster_path||'')}','${escJ(it.backdrop_path||'')}')"><svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg></button>`;
  return `<div class="card ${isRanked?'ranked':''}" onclick="navTo('#info-${type}-${it.id}')" style="animation-delay:${Math.min(idx*0.04,0.5)}s">
    ${rankHtml}
    <div class="cimg"><img loading="lazy" src="${p}" alt="${tt}"><div class="cov"><span class="c-titlebar-name">${tt}</span><span class="c-titlebar-rat">★ ${rat}</span>
    <div class="c-acts">${playHtml}
    <button class="cb" onclick="ev(event);toggleList(${it.id},'${escJ(raw)}','${escJ(it.poster_path||'')}','${type}', ${it.vote_average||0})">${inL?'✓':'+'}</button></div></div>${pillHtml}${soonHtml}</div></div>`;
}

function renderCont(){
  const tr=document.getElementById('rt-cont'); if(!tr)return;
  if(!contW.length){if(document.getElementById('row-cont'))document.getElementById('row-cont').style.display='none'; return;}
  if(document.getElementById('row-cont'))document.getElementById('row-cont').style.display='block';
  tr.innerHTML=contW.map((it,i)=>{
    const imgUrl = it.backdrop ? `${LG}${it.backdrop}` : (it.poster ? `${MD}${it.poster}` : '');
    return `<div class="cont-card" data-cid="${it.id}" data-cep="${it.ep||0}" onclick="navTo('#info-${it.type}-${it.id}')"><div class="cont-img-wrap"><img loading="lazy" src="${imgUrl}"><div class="cont-cov"><button class="cont-play-btn" onclick="ev(event);openPlayer(${it.id},'${it.type}',${it.s||1},${it.ep||1},'${escJ(it.title)}','${escJ(it.poster||'')}','${escJ(it.backdrop||'')}')"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg></button></div><button class="cont-remove-btn" onclick="ev(event);removeFromCont(${it.id})">×</button></div><div class="cont-info"><div class="cont-title">${esc(it.title)}</div><div class="cont-ep">${it.type==='tv'?`S${it.s||1} · E${it.ep||1}`:''}</div><div class="cont-prog-bar"><div class="cont-prog-fill" style="width:${it.pct||0}%"></div></div></div></div>`;
  }).join('');
}

function saveCont(){ try{ localStorage.setItem('lwa_c',JSON.stringify(contW)); }catch(e){} }
function updateCont(id,t,s,ep,tt,p,bd){
  /* keep the stored progress when re-adding the SAME episode (the old code wiped pos/pct here,
     which made titles silently lose their "continue" state); bump it to the front otherwise */
  const old=contW.find(x=>+x.id===+id&&x.type===t);
  const keep=(old&&(t!=='tv'||(+old.s===+s&&+old.ep===+ep)))?{pos:old.pos,dur:old.dur,pct:old.pct}:{};
  contW=contW.filter(x=>!(+x.id===+id&&x.type===t));
  contW.unshift({id:+id,type:t,s:+s,ep:+ep,title:tt,poster:p,backdrop:bd,ts:Date.now(),pos:keep.pos,dur:keep.dur,pct:keep.pct});
  if(contW.length>40)contW.length=40;
  saveCont(); renderCont();
}
function removeFromCont(id){ contW=contW.filter(x=>+x.id!==+id); saveCont(); renderCont(); toast(t('toast.removed')); }
function promptClearCont(){ contW=[]; saveCont(); renderCont(); document.getElementById('clear-modal').classList.remove('on'); toast(t('toast.cleared')); }

function toggleList(id,tt,p,ty,r){ const i=myList.findIndex(m=>+m.id===+id); if(i>-1){myList.splice(i,1);toast(t('toast.removed'));}else{myList.push({id,title:tt,poster:p,type:ty,rating:r});toast(t('toast.added'));} localStorage.setItem('lwa_l',JSON.stringify(myList)); updateListBtn(id); if(document.getElementById('page-list').classList.contains('active'))goList(true); }
function updateListBtn(id){ const lb=document.getElementById('ip-btn-list'); if(!lb || (curInfo && +curInfo.id !== +id)) return; const inL=myList.some(m=>+m.id===+id); lb.innerHTML=inL?`<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg> ${t('info.inList')}`:`<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> ${t('info.list')}`; if(inL) lb.classList.add('active'); else lb.classList.remove('active'); }
function goList(s=false){ if(!s)history.pushState(null,null,'#list'); document.querySelectorAll('.page-container').forEach(p=>p.classList.remove('active')); document.getElementById('page-list').classList.add('active'); document.querySelectorAll('.dock-item').forEach(d=>d.classList.remove('on')); document.getElementById('nl-list').classList.add('on'); document.getElementById('list-count').textContent=t('list.savedCount',{n:myList.length}); document.getElementById('list-grid').innerHTML=myList.map((it,i)=>cHTML({id:it.id,title:it.title,name:it.title,poster_path:it.poster,vote_average:parseFloat(it.rating||0)},it.type,i,null)).join('')||('<p>'+t('list.empty')+'</p>'); renderHist(); }

function openSearchPage(push=true){
  if(push && window.location.hash!=='#search') history.pushState(null,null,'#search');
  document.getElementById('search-overlay').classList.add('open'); document.body.style.overflow='hidden';
  const inp=document.getElementById('sa-search-inp');
  if(!inp.value.trim()){ document.getElementById('sa-grid').innerHTML=''; if(push) setTimeout(()=>inp.focus(),120); }
  renderHistory();
}
function closeSearchPage(){ document.getElementById('search-overlay').classList.remove('open'); document.body.style.overflow=''; }
function closeSearchBtn(){ if(window.location.hash==='#search' && history.length>1) history.back(); else { closeSearchPage(); if(window.location.hash==='#search') history.replaceState(null,null,window.location.pathname+window.location.search); } }
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&window.location.hash==='#search'&&document.getElementById('search-overlay').classList.contains('open')) closeSearchBtn(); });
/* ── search history ── */
const SH_KEY='splus_shist';
function shGet(){ try{return JSON.parse(localStorage.getItem(SH_KEY)||'[]');}catch(e){return[];} }
function shSave(q){ q=(q||'').trim(); if(!q)return; let h=shGet().filter(x=>x.q!==q); h.unshift({q,ts:Date.now()}); h=h.slice(0,8); try{localStorage.setItem(SH_KEY,JSON.stringify(h));}catch(e){} }
function shClear(){ try{localStorage.setItem(SH_KEY,'[]');}catch(e){} renderHistory(); }
function shDel(q){ try{ localStorage.setItem(SH_KEY,JSON.stringify(shGet().filter(x=>x.q!==q))); }catch(e){} renderHistory(); toast(t('toast.removed')); }
function shGo(q){ const inp=document.getElementById('sa-search-inp'); if(!inp)return; inp.value=q; inp.dispatchEvent(new Event('input')); }
function renderHistory(){
  const el=document.getElementById('sa-history'); if(!el)return;
  const inp=document.getElementById('sa-search-inp'); const h=shGet();
  if((inp&&inp.value.trim())||!h.length){ el.classList.remove('show'); el.innerHTML=''; return; }
  el.innerHTML=`<div class="sh-head"><span class="sh-title">${t('search.history')}</span><button class="sh-clear" onclick="shClear()">${t('search.clear')}</button></div><div class="sh-chips">${h.map(x=>`<button class="sh-chip" onclick="shGo('${escJ(x.q)}')"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><span>${esc(x.q)}</span><span class="sh-x" role="button" title="${t('search.remove')}" aria-label="${t('search.remove')}: ${esc(x.q)}" onclick="ev(event);shDel('${escJ(x.q)}')"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></span></button>`).join('')}</div>`;
  el.classList.add('show');
}
let saSeq=0;
const SA_CACHE=new Map(); let saAbort=null;
async function doSearch(q){
  const seq=++saSeq, grid=document.getElementById('sa-grid');
  const ck=tmdbLang()+'|'+q.toLowerCase();
  const paint=merged=>{ grid.innerHTML=merged.length?merged.map((it,idx)=>cHTML(it,it.media_type||'movie',idx,null)).join(''):'<p class="sa-empty">'+t('search.noResults')+'</p>'; };
  if(SA_CACHE.has(ck)){ paint(SA_CACHE.get(ck)); return; }
  grid.innerHTML=skels(8);
  if(saAbort){ try{saAbort.abort();}catch(e){} }
  saAbort=new AbortController(); const sig=saAbort.signal;
  const langs=[tmdbLang()]; if(!langs.includes('en-US'))langs.push('en-US');
  if(!langs.includes('tr-TR'))langs.push('tr-TR');   /* always search Turkish titles too — “tasacak bu deniz” has no Turkish diacritics */
  if(/[\u0600-\u06FF]/.test(q)&&!langs.includes('ar'))langs.push('ar');
  try{
    const res=await Promise.all(langs.map(l=>fetch(`${B}/search/multi?api_key=${KEY}&language=${l}&query=${encodeURIComponent(q)}&include_adult=false`,{signal:sig}).then(r=>r.json()).catch(()=>({}))));
    if(seq!==saSeq)return;
    const seen=new Set(), merged=[];
    res.forEach(d=>(d.results||[]).forEach(x=>{
      if(!x.poster_path||x.media_type==='person')return;
      if(isBanned(x.title||x.name,x.overview))return;
      const k=(x.media_type||'movie')+'-'+x.id; if(seen.has(k))return; seen.add(k); merged.push(x);
    }));
    if(SA_CACHE.size>30)SA_CACHE.clear();
    SA_CACHE.set(ck,merged);
    if(merged.length)shSave(q);
    paint(merged);
  }catch{ if(seq===saSeq) grid.innerHTML='<p class="sa-empty">'+t('search.noResults')+'</p>'; }
}
document.getElementById('sa-search-inp').addEventListener('input',function(){ const q=this.value.trim(); clearTimeout(saTimer); if(!q){saSeq++;document.getElementById('sa-grid').innerHTML='';renderHistory();return;} if(q.toLowerCase().includes('hentai') || q.toLowerCase().includes('overflow')) { saSeq++; document.getElementById('sa-grid').innerHTML='<p class="sa-empty">'+t('search.noResults')+'</p>'; return; } saTimer=setTimeout(()=>doSearch(q),300); });

async function openInfoPage(id,type,s=false){
  if(!s) history.pushState(null,null,`#info-${type}-${id}`); const pg=document.getElementById('info-page'); pg.scrollTop=0; pg.classList.add('on'); document.body.style.overflow='hidden';
  try{
    const [det,cred,sim,vids]=await Promise.all([api(`/${type}/${id}`),api(`/${type}/${id}/credits`),api(`/${type}/${id}/similar`),api(`/${type}/${id}/videos`)]);
    curInfo={id,type,poster:det.poster_path,backdrop:det.backdrop_path}; const tt=det.title||det.name||''; document.getElementById('ip-title').textContent=tt;
    if(det.backdrop_path)document.getElementById('ip-anim-bg').style.backgroundImage=`url(${LG}${det.backdrop_path})`;
    const l=(await api(`/${type}/${id}/images`,'&include_image_language=en,null').catch(()=>({}))).logos||[]; if(l[0]){document.getElementById('ip-logo-img').src=`${MD}${l[0].file_path}`;document.getElementById('ip-logo-img').style.display='block';document.getElementById('ip-title').style.display='none';}else{document.getElementById('ip-logo-img').style.display='none';document.getElementById('ip-title').style.display='block';}
    const r=(det.vote_average||0).toFixed(1), yr=(det.release_date||det.first_air_date||'').slice(0,4), g=(det.genres||[]).slice(0,3).map(x=>`<span class="ip-chip">${x.name}</span>`).join('');
    document.getElementById('ip-meta').innerHTML=`<span class="ip-rat">★ ${r}</span><span class="ip-chip">${yr}</span><span class="ip-chip">${type==='tv'?t('type.tv'):t('type.movie')}</span>${g}`;
    document.getElementById('ip-overview').textContent=det.overview||'';
    
    updateListBtn(id); document.getElementById('ip-btn-list').onclick=()=>toggleList(id,tt,det.poster_path,type,det.vote_average||0);
    
    let rDate = det.release_date || det.first_air_date || '';
    let isReleased = true; if(rDate && new Date(rDate) > new Date()) isReleased = false;
    const pbtn = document.getElementById('ip-btn-play');
    const rEl = document.getElementById('ip-release');
    if(!isReleased) {
      pbtn.innerHTML = `<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${t('info.comingSoon')}`;
      pbtn.style.background = 'rgba(255,255,255,0.1)'; pbtn.style.color = 'rgba(255,255,255,0.5)'; pbtn.style.cursor = 'not-allowed'; pbtn.onclick = null; pbtn.onmouseover=null; pbtn.onmouseout=null;
      if(rEl){ let fd=rDate; try{ fd=new Date(rDate).toLocaleDateString({en:'en-US',ar:'ar',fr:'fr-FR',tr:'tr-TR'}[UI_LANG]||'en-US',{year:'numeric',month:'short',day:'numeric'}); }catch(e){}
        rEl.textContent=t('info.releases',{d:fd}); rEl.style.display='block'; }
    } else {
      if(rEl)rEl.style.display='none';
      /* watched before? offer CONTINUE (with the exact episode for series) instead of a plain Play.
         Checks both the Continue-watching row and the raw saved positions (history entries can be
         removed while watch positions survive) — the latest touched episode wins for series. */
      const sv=contW.find(x=>+x.id===+id&&x.type===type);
      const all=pfPosAll();
      let cs=1, ce=1, pk=(type==='movie')?('movie:'+id):null;
      if(type==='tv'&&sv){ cs=sv.s||1; ce=sv.ep||1; pk='tv:'+id+':'+cs+':'+ce; }
      if(type==='tv'&&!sv){ let bestK=null;
        Object.keys(all).forEach(k=>{ if(k.indexOf('tv:'+id+':')===0&&(!bestK||all[k].ts>all[bestK].ts))bestK=k; });
        if(bestK){ const pp=bestK.split(':'); cs=+pp[2]||1; ce=+pp[3]||1; pk=bestK; } }
      const ps=pk?all[pk]:null;
      const resumable=ps&&ps.pos>30&&(!ps.dur||ps.pos<ps.dur*0.95);
      if(resumable){
        const lbl=type==='tv'?t('info.continueEp',{s:cs,e:ce}):t('info.continue');
        pbtn.innerHTML = `<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg> ${esc(lbl)}`;
        pbtn.style.background=''; pbtn.style.color=''; pbtn.style.cursor='pointer';
        pbtn.onclick = ()=>openPlayer(id,type,cs,ce,tt,det.poster_path,det.backdrop_path);
      } else {
        pbtn.innerHTML = `<svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg> ${t('play')}`;
        pbtn.style.background = ''; pbtn.style.color = ''; pbtn.style.cursor = 'pointer'; pbtn.onclick = ()=>{ const sv2=contW.find(x=>+x.id===+id); openPlayer(id,type,sv2?.s||1,sv2?.ep||1,tt,det.poster_path,det.backdrop_path); };
      }
    }
    
    const tr=(vids.results||[]).find(x=>x.type==='Trailer'&&x.site==='YouTube');
    const tb=document.getElementById('ip-btn-trailer'); if(tr){tb.style.display='flex'; tb.onclick=()=>openTrailer(tr.key);} else tb.style.display='none';

    if(det.belongs_to_collection) {
      document.getElementById('ip-collection-sec').style.display='block'; document.getElementById('ip-collection-title').textContent = det.belongs_to_collection.name; document.getElementById('ip-collection-grid').innerHTML = skels(4);
      api(`/collection/${det.belongs_to_collection.id}`).then(cData => {
        const parts = (cData.parts||[]).filter(x=>x.poster_path && !isBanned(x.title, x.overview)).sort((a,b)=>new Date(a.release_date)-new Date(b.release_date));
        document.getElementById('ip-collection-grid').innerHTML = parts.map(p=>cHTML(p, 'movie', 0, null)).join('');
      });
    } else document.getElementById('ip-collection-sec').style.display='none';

    document.getElementById('ip-cast').innerHTML=(cred.cast||[]).slice(0,10).map(c=>`<div class="cast-card" onclick="navTo('#cast-${c.id}')"><img class="cast-avatar" src="${c.profile_path?FACE+c.profile_path:''}"><div class="cast-name">${esc(c.name)}</div><div class="cast-role">${esc(c.character)}</div></div>`).join('');
    document.getElementById('ip-similar').innerHTML=(sim.results||[]).filter(x=>x.poster_path && !isBanned(x.title||x.name, x.overview)).slice(0,10).map(i=>`<div class="card" onclick="navTo('#info-${type}-${i.id}')" style="width:100%"><img loading="lazy" src="${MD}${i.poster_path}" style="border-radius:10px;"></div>`).join('');
    
    if(type==='tv'){ const ss=(det.seasons||[]).filter(x=>x.season_number>0); document.getElementById('season-select').innerHTML=ss.map(x=>`<option value="${x.season_number}">${x.name}</option>`).join(''); document.getElementById('ip-seasons-sec').style.display='block'; if(ss.length)selectSeasonDD(id,ss[0].season_number); } else document.getElementById('ip-seasons-sec').style.display='none';
  }catch{}
}

async function selectSeasonDD(tvId,sn){ const g=document.getElementById('ip-eps'); g.innerHTML=t('loading'); const k=`${tvId}_${sn}`; if(!mSeasonCache[k]){const d=await api(`/tv/${tvId}/season/${sn}`);mSeasonCache[k]=d.episodes||[];} g.innerHTML=mSeasonCache[k].map(e=>{ const pc=epPct(tvId,sn,e.episode_number); return `<div class="epc2" onclick="openPlayer(${tvId},'tv',${sn},${e.episode_number},'',null,null)"><img class="ep-thumb" src="${e.still_path?SM+e.still_path:''}"><div class="ep-info"><h4>E${e.episode_number}: ${esc(e.name)}</h4><span>${esc(e.overview)}</span>${pc&&pc<100?`<div class="ep-prog"><div style="width:${pc}%"></div></div>`:''}</div></div>`; }).join(''); }

async function openCastPage(id){ 
  document.getElementById('cast-page').classList.add('on'); 
  const [d,c]=await Promise.all([api(`/person/${id}`),api(`/person/${id}/combined_credits`)]); 
  document.getElementById('cp-name').textContent=d.name||''; document.getElementById('cp-known').textContent=d.known_for_department||t('cast.actor'); document.getElementById('cp-bio').textContent=(d.biography||'').slice(0,300)+'..'; document.getElementById('cp-photo').src=d.profile_path?FACE+d.profile_path:''; document.getElementById('cp-credits').innerHTML=(c.cast||[]).filter(x=>x.poster_path && !isBanned(x.title||x.name, x.overview)).slice(0,15).map((it,i)=>cHTML(it,it.media_type||'movie',i,null)).join(''); 
}

function openTrailer(key) { window.open('https://www.youtube.com/watch?v='+key, '_blank', 'noopener'); }

let sUrl=''; function openShareModal(){ if(!curInfo)return; const SO=location.protocol.indexOf('http')===0?location.origin+location.pathname:'https://screenifyplus.online/'; sUrl=SO+'#info-'+curInfo.type+'-'+curInfo.id; document.getElementById('share-title-text').textContent=t('share.of',{title:document.getElementById('ip-title').textContent}); document.getElementById('share-url-box').textContent=sUrl; document.getElementById('share-tg-btn').onclick=()=>window.open(`https://t.me/share/url?url=${encodeURIComponent(sUrl)}`, '_blank'); document.getElementById('share-modal').classList.add('on'); }
function closeShareModal(){ document.getElementById('share-modal').classList.remove('on'); }
function copyShareLink(){ navigator.clipboard.writeText(sUrl).then(()=>toast(t('toast.copied'))).catch(()=>toast(t('toast.copyFail'))); }

/* ═══════════ REGION / GENRE FILTERS / COLLECTIONS / CALENDAR / HISTORY / HALAL / D-PAD ═══════════ */
function treg(){ return ({ar:'MA',tr:'TR',fr:'FR'}[UI_LANG])||'US'; }

/* ── genre filter strip (Movies / TV hubs) — TMDB genre names, localized ── */
let LAST_GENRE={type:'movie',gid:0,name:''};
function getGenresCache(type){
  const k='splus_gen_'+type+'_'+tmdbLang();
  try{ const c=JSON.parse(localStorage.getItem(k)||'null'); if(Array.isArray(c)&&c.length)return c; }catch(e){}
  api(`/genre/${type}/list`).then(d=>{ const g=(d.genres||[]).slice(0,15); if(g.length){ try{localStorage.setItem(k,JSON.stringify(g));}catch(e){} if(currentHub==='movies'||currentHub==='tv')buildFilterStrip(currentHub); } }).catch(()=>{});
  return [];
}
function buildFilterStrip(hub){
  const fs=document.getElementById('filter-strip'); if(!fs)return;
  if(hub!=='movies'&&hub!=='tv'){ fs.style.display='none'; fs.innerHTML=''; return; }
  const type=hub==='movies'?'movie':'tv';
  const gens=getGenresCache(type);
  const chips=['<button class="ftab on" onclick="openGenreCfg(\''+type+'\',0,\''+escJ(t('cat.all'))+'\')">'+t('cat.all')+'</button>']
    .concat(gens.map(g=>`<button class="ftab" onclick="openGenreCfg('${type}',${g.id},'${escJ(g.name)}')">${esc(g.name)}</button>`));
  fs.innerHTML=chips.join(''); fs.style.display='flex';
}
function openGenreCfg(type,gid,name,push=true){
  LAST_GENRE={type,gid,name};
  if(push)history.pushState(null,null,'#grid-genre');
  return openGridCfg({id:'genre',p:type==='tv'?'/discover/tv':'/discover/movie',x:(gid?'&with_genres='+gid:'')+'&sort_by=popularity.desc&vote_count.gte=30',t:type},name||t('grid.category'));
}
function openGenreRoute(){ openGenreCfg(LAST_GENRE.type,LAST_GENRE.gid,LAST_GENRE.name,false); }

/* ── custom collections — named rows on the home screen ── */
let colls=(function(){try{const a=JSON.parse(localStorage.getItem('splus_colls')||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}})();
function collPersist(){ try{localStorage.setItem('splus_colls',JSON.stringify(colls));}catch(e){} }
function collModalOpen(cid){ const m=document.getElementById('coll-modal'); if(!m)return; m.dataset.cid=cid||''; m.classList.add('on'); collModalRender(); }
function collModalClose(){ const m=document.getElementById('coll-modal'); if(!m)return; const wasRow=!!m.dataset.cid; m.classList.remove('on'); m.dataset.cid=''; if(wasRow)loadHub(currentHub,true); }
function collModalRender(){
  const m=document.getElementById('coll-modal'); const list=document.getElementById('coll-list'); if(!m||!list)return;
  const cid=m.dataset.cid; const cur=curInfo?{id:+curInfo.id,type:curInfo.type,title:curInfo.title||curInfo.name||'',poster:curInfo.poster_path||'',rating:curInfo.vote_average||0}:null;
  let html='';
  if(cid){ const c=colls.find(x=>String(x.id)===String(cid));
    html+=`<div class="coll-items">${(c?c.items:[]).map((it,i)=>cHTML({id:it.id,title:it.title,name:it.title,poster_path:it.poster,vote_average:parseFloat(it.rating||0)},it.type,i,null)).join('')||('<p>'+t('coll.empty')+'</p>')}</div>`
      +(c?`<button class="modal-btn-danger" style="margin-top:14px;" onclick="collDelete(${c.id})">${t('coll.delete')}</button>`:'');
  } else {
    html=colls.map(c=>{ const has=cur&&c.items.some(x=>+x.id===+cur.id&&x.type===cur.type);
      return `<div class="coll-row"><span class="coll-name">${esc(c.name)}<small>${c.items.length}</small></span>${cur?`<button class="pf-sync-b" onclick="collToggle(${c.id})" style="${has?'background:var(--accent);border-color:var(--accent);color:#fff;':''}">${has?'−':'+'}</button>`:''}</div>`; }).join('')
      +(colls.length?'':'<p>'+t('coll.empty')+'</p>');
  }
  html+=`<div style="display:flex;gap:8px;margin-top:14px;"><input id="coll-new-name" type="text" placeholder="${esc(t('coll.new'))}" maxlength="40" style="flex:1;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:10px 14px;color:var(--text-main);font-family:inherit;outline:none;"><button class="modal-btn-primary" style="width:auto;padding:10px 18px;margin:0;" onclick="collCreate()">${t('coll.create')}</button></div>`;
  list.innerHTML=html;
}
function collToggle(cid){
  const c=colls.find(x=>x.id===cid); if(!c||!curInfo)return;
  const i=c.items.findIndex(x=>+x.id===+curInfo.id&&x.type===curInfo.type);
  if(i>-1){ c.items.splice(i,1); toast(t('coll.removed',{c:c.name})); }
  else { c.items.push({id:+curInfo.id,type:curInfo.type,title:curInfo.title||curInfo.name||'',poster:curInfo.poster_path||'',rating:curInfo.vote_average||0}); toast(t('coll.added',{c:c.name})); }
  collPersist(); collModalRender();
}
function collCreate(){
  const inp=document.getElementById('coll-new-name'); const name=((inp&&inp.value)||'').trim(); if(!name)return;
  const c={id:Date.now(),name,items:[]}; colls.push(c);
  if(!userLayout.some(r=>r.id==='coll-'+c.id)){ userLayout.push({id:'coll-'+c.id,vis:true}); try{localStorage.setItem('splus_layout',JSON.stringify(userLayout));}catch(e){} }
  collPersist(); collModalRender(); toast(t('toast.saved'));
}
function collDelete(cid){
  const i=colls.findIndex(x=>x.id===cid); if(i<0)return;
  colls.splice(i,1); collPersist();
  const li=userLayout.findIndex(r=>r.id==='coll-'+cid); if(li>-1){userLayout.splice(li,1); try{localStorage.setItem('splus_layout',JSON.stringify(userLayout));}catch(e){}}
  collModalClose(); toast(t('toast.removed'));
}
function renderCollRows(){
  colls.forEach(c=>{ const tr=document.getElementById('rt-coll-'+c.id); if(!tr)return;
    tr.innerHTML=c.items.map((it,i)=>cHTML({id:it.id,title:it.title,name:it.title,poster_path:it.poster,vote_average:parseFloat(it.rating||0)},it.type,i,null)).join('');
    const rowEl=document.getElementById('row-coll-'+c.id); if(rowEl)rowEl.style.display=c.items.length?'block':'none'; });
}

/* ── new-episodes row — TMDB last_episode_to_air for the shows in your List (cached 1h) ── */
const NEWEP={ts:0,list:[]};
async function fillNewEps(){
  const el=document.getElementById('rt-new_eps'); if(!el)return;
  const rowEl=document.getElementById('row-new_eps');
  const tv=myList.filter(x=>x.type==='tv').slice(0,14);
  const paint=items=>{
    if(!items.length){ if(rowEl)rowEl.style.display='none'; if(el)el.innerHTML=''; return; }
    if(rowEl)rowEl.style.display='block';
    el.innerHTML=items.map(x=>{ const it=x.show, ep=x.item;
      return `<div class="card" onclick="navTo('#info-tv-${it.id}')"><div class="cimg"><img loading="lazy" src="${MD}${it.poster_path||''}" alt=""><span class="newep-pill">${t('row.newEpTag',{s:ep.season_number||1,e:ep.episode_number||1})}</span></div></div>`; }).join('');
  };
  if(!tv.length){ if(rowEl)rowEl.style.display='none'; return; }
  if(NEWEP.ts&&Date.now()-NEWEP.ts<3600000){ paint(NEWEP.list); return; }
  try{
    const ds=await Promise.all(tv.map(x=>api(`/tv/${x.id}`).catch(()=>null)));
    const now=Date.now(), items=[];
    ds.forEach((d,i)=>{ if(!d)return; const le=d.last_episode_to_air; if(!le||!le.air_date)return;
      const days=(now-new Date(le.air_date+'T00:00:00'))/86400000;
      if(days<0||days>21)return;
      items.push({show:d,item:le}); });
    NEWEP.ts=now; NEWEP.list=items; paint(items);
  }catch(e){ if(rowEl)rowEl.style.display='none'; }
}

/* ── release calendar — upcoming movies grouped by month, region-aware ── */
async function openCalPage(push=true){
  if(push&&window.location.hash!=='#cal')history.pushState(null,null,'#cal');
  document.querySelectorAll('.page-container').forEach(p=>p.classList.remove('active')); document.getElementById('page-cal').classList.add('active'); document.querySelectorAll('.dock-item').forEach(d=>d.classList.remove('on')); const nc=document.getElementById('nl-cal'); if(nc)nc.classList.add('on'); window.scrollTo(0,0);
  const body=document.getElementById('cal-body'); body.innerHTML=skels(8);
  try{
    const d=await api('/movie/upcoming','&region='+treg());
    const items=(d.results||[]).filter(x=>x.release_date&&x.poster_path&&!isBanned(x.title,x.overview)).sort((a,b)=>a.release_date.localeCompare(b.release_date));
    const months={}; items.forEach(x=>{ const m=x.release_date.slice(0,7); (months[m]||(months[m]=[])).push(x); });
    const lg=(UI_LANG==='ar')?'ar':UI_LANG;
    body.innerHTML=Object.keys(months).sort().map(m=>{
      const dt=new Date(m+'-01T00:00:00'); const label=dt.toLocaleDateString(lg==='tr'?'tr-TR':(lg==='fr'?'fr-FR':(lg==='ar'?'ar':'en-US')),{month:'long',year:'numeric'});
      return `<h2 class="cal-month">${esc(label)}</h2><div class="search-results-grid">${months[m].map(x=>calCard(x)).join('')}</div>`;
    }).join('')||('<p>'+t('cal.empty')+'</p>');
  }catch(e){ body.innerHTML='<p>'+t('errorLoading')+'</p>'; }
}
function calCard(x){
  const dd=x.release_date?new Date(x.release_date+'T00:00:00'):null;
  const day=dd?dd.getDate():'', mon=dd?dd.toLocaleDateString('en',{month:'short'}):'';
  return `<div class="cal-card" onclick="navTo('#info-movie-${x.id}')"><div class="cimg"><img loading="lazy" src="${MD}${x.poster_path||''}" alt=""><div class="cal-date"><b>${day}</b><span>${mon}</span></div></div></div>`;
}

/* ── watch history + stats ── */
function pfHistRec(P,pct,wm){
  try{
    let h=JSON.parse(localStorage.getItem('lwa_hist')||'[]'); if(!Array.isArray(h))h=[];
    const i=h.findIndex(x=>x.id==P.id&&x.type===P.t);
    const rec={id:+P.id,type:P.t,title:P.tt||'',poster:P.p||'',backdrop:P.bd||'',ts:Date.now(),pct:pct||0,wm:Math.max(0,wm||0)};
    if(i>-1)h.splice(i,1); h.unshift(rec); h=h.slice(0,150);
    localStorage.setItem('lwa_hist',JSON.stringify(h));
  }catch(e){}
}
function histClear(){ try{localStorage.setItem('lwa_hist','[]');}catch(e){} renderHist(); toast(t('toast.cleared')); }
function renderHist(){
  const sec=document.getElementById('hist-sec'); if(!sec)return;
  let h=[]; try{ h=JSON.parse(localStorage.getItem('lwa_hist')||'[]'); if(!Array.isArray(h))h=[]; }catch(e){}
  if(!h.length){ sec.style.display='none'; return; } sec.style.display='block';
  const mins=h.reduce((a,x)=>a+(x.wm||0),0);
  const week=h.filter(x=>Date.now()-(x.ts||0)<604800000).length;
  const lg=(UI_LANG==='ar')?'ar':UI_LANG;
  const stats=document.getElementById('hist-stats');
  stats.innerHTML=`<div class="hist-stat"><b>${(mins/60).toFixed(1)}h</b><span>${t('hist.hours')}</span></div><div class="hist-stat"><b>${h.length}</b><span>${t('hist.titles')}</span></div><div class="hist-stat"><b>${week}</b><span>${t('hist.week')}</span></div>`;
  const list=document.getElementById('hist-list');
  list.innerHTML=h.map(x=>{ const d=new Date(x.ts||0); const img=x.backdrop?LG+x.backdrop:(x.poster?MD+x.poster:'');
    return `<div class="card" onclick="navTo('#info-${x.type}-${x.id}')"><div class="cimg"><img loading="lazy" src="${img}" alt=""><span class="newep-pill" style="background:var(--accent);color:#fff;">${(x.pct||0)}%</span></div></div><div style="margin-top:8px;font-size:.85rem;font-weight:700;">${esc(x.title||'')}</div><div style="font-size:.72rem;color:var(--text-muted);">${d.toLocaleDateString(lg==='tr'?'tr-TR':(lg==='fr'?'fr-FR':(lg==='ar'?'ar':'en-US')),{month:'short',day:'numeric'})} · ${t('hist.min',{n:x.wm||0})}</div>`;
  }).join('');
}

/* ── Halal Mode — PIN-protected content filter ── */
function pinHash(p){ let h=5381; p=String(p||''); for(let i=0;i<p.length;i++){ h=(((h<<5)+h)+p.charCodeAt(i))>>>0; } return h.toString(16); }
let PIN_MODE='set',PIN_CB=null,PIN_FIRST='';
function halalSetPin(){
  if(localStorage.getItem('splus_hpin')){ pinAsk(null,t('halal.pinEnter'),()=>{ PIN_MODE='set'; pinModalShow(t('halal.pinTitle'),t('halal.pinConfirm')); }); }
  else { PIN_MODE='set'; pinModalShow(t('halal.pinTitle'),t('halal.pinConfirm')); }
}
function halalToggle(){
  const apply=(on)=>{ HALAL_ON=on; try{localStorage.setItem('splus_halal',on?'1':'0');}catch(e){} renderHalalSw(); loadHub(currentHub,true); toast(t('toast.saved')); };
  if(HALAL_ON){ /* turning OFF: the PIN (if one was set) guards the way back */
    if(localStorage.getItem('splus_hpin')) pinAsk(null,t('halal.pinEnter'),()=>apply(false)); else apply(false);
  }
  else apply(true); /* turning ON: instant — no PIN setup blocking the switch */
}
function renderHalalSw(){ const sw=document.getElementById('halal-sw'); if(sw)sw.classList.toggle('on',HALAL_ON); }
function pinModalShow(title,msg){ document.getElementById('pin-title').textContent=title||''; document.getElementById('pin-msg').textContent=msg||''; document.getElementById('pin-err').style.display='none'; document.getElementById('pin-inp').value=''; document.getElementById('pin-modal').classList.add('on'); setTimeout(()=>{const i=document.getElementById('pin-inp'); if(i)i.focus();},100); }
function pinAsk(cb,title,after){ PIN_CB=cb||null; PIN_AFTER=after||null; PIN_MODE='ask'; pinModalShow(t('halal.pinTitle'),title||t('halal.pinEnter')); }
let PIN_AFTER=null;
function pinModalClose(){ document.getElementById('pin-modal').classList.remove('on'); PIN_CB=null; PIN_AFTER=null; PIN_FIRST=''; PIN_MODE='set'; }
function pinModalOk(){
  const v=document.getElementById('pin-inp').value.trim(); const err=document.getElementById('pin-err');
  if(v.length<4){ err.style.display='block'; err.textContent=t('halal.pinNeed'); return; }
  if(PIN_MODE==='set'||PIN_MODE==='set2'){
    if(PIN_MODE==='set'){ PIN_FIRST=v; PIN_MODE='set2'; document.getElementById('pin-msg').textContent=t('halal.pinConfirm'); document.getElementById('pin-inp').value=''; return; }
    if(v!==PIN_FIRST){ err.style.display='block'; err.textContent=t('halal.pinWrong'); return; }
    try{localStorage.setItem('splus_hpin',pinHash(v));}catch(e){} pinModalClose(); toast(t('halal.pinSaved')); return;
  }
  if(String(localStorage.getItem('splus_hpin')||'')!==pinHash(v)){ err.style.display='block'; err.textContent=t('halal.pinWrong'); return; }
  const cb=PIN_CB, after=PIN_AFTER; pinModalClose(); if(cb)cb(); if(after)after();
}

/* ── voice search (Web Speech API, browser-dependent) ── */
function voiceSearch(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const mb=document.getElementById('sa-mic');
  if(!SR){ toast(t('search.noVoice')); return; }
  const r=new SR(); r.lang=({ar:'ar-MA',tr:'tr-TR',fr:'fr-FR'}[UI_LANG])||'en-US'; r.interimResults=false; r.maxAlternatives=1;
  if(mb)mb.classList.add('listening');
  r.onresult=e=>{ const q=(e.results&&e.results[0]&&e.results[0][0]&&e.results[0][0].transcript)||''; const inp=document.getElementById('sa-search-inp'); if(q&&inp){ inp.value=q; inp.dispatchEvent(new Event('input')); } };
  r.onerror=r.onend=()=>{ if(mb)mb.classList.remove('listening'); };
  try{ r.start(); }catch(e){ if(mb)mb.classList.remove('listening'); }
}

/* ── TV / D-pad spatial navigation + remote media keys (Tizen / webOS / Android TV) ── */
const IS_TV=/SMART-TV|TIZEN|Tizen|Web0S|WebOS|HbbTV|NetCast|Viera|BRAVIA|AFT|GoogleTV|CrKey/i.test(navigator.userAgent);
if(IS_TV)document.documentElement.classList.add('tv');
const DPAD_SEL='button, .card, .dock-item, .ctab, .ftab, .sh-chip, .sh-clear, .pf-pop-i, .pf-switch, .pf-sync-b, select, input[type=range], input[type=password], .epc2, .cast-card, .cont-card, .cal-card, .hero-dot, .see-all-btn, .cont-clear-all, .cont-remove-btn, .cont-play-btn, [tabindex="0"]';
let dpadEl=null;
function dpadRoot(){
  const mo=document.querySelector('.modal-overlay.on'); if(mo)return mo;
  const pm=document.getElementById('player-modal'); if(pm&&pm.classList.contains('on')){ const pp=document.querySelector('.pf-pop.open, #pf-eps-full.on'); return pp||pm; }
  const so=document.getElementById('search-overlay'); if(so&&so.classList.contains('open'))return so;
  const cp=document.getElementById('cast-page'); if(cp&&cp.classList.contains('on'))return cp;
  const ip=document.getElementById('info-page'); if(ip&&ip.classList.contains('on'))return ip;
  return document.querySelector('.page-container.active')||document;
}
function dpadCandidates(){
  const root=dpadRoot();
  return [...root.querySelectorAll(DPAD_SEL)].filter(el=>{
    const r=el.getBoundingClientRect(); if(r.width<2||r.height<2)return false;
    const st=getComputedStyle(el); if(st.visibility==='hidden'||st.display==='none'||+st.opacity===0)return false;
    if(el.disabled)return false; return true;
  });
}
function dpadFocus(el){
  document.querySelectorAll('.dpad-focus').forEach(x=>x.classList.remove('dpad-focus')); if(!el)return;
  dpadEl=el; el.classList.add('dpad-focus');
  try{ el.focus({preventScroll:true}); }catch(e){}
  try{ el.scrollIntoView({block:'nearest',inline:'nearest'}); }catch(e){}
}
function dpadMove(dx,dy){
  const els=dpadCandidates(); if(!els.length)return;
  if(!dpadEl||!dpadEl.isConnected||!els.includes(dpadEl)){ dpadFocus(els.find(el=>el.classList.contains('dock-item')&&el.classList.contains('on'))||els[0]); return; }
  const r=dpadEl.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2;
  const rtl=document.documentElement.dir==='rtl'; if(rtl)dx=-dx;
  let best=null,bs=Infinity;
  for(const el of els){ if(el===dpadEl)continue;
    const b=el.getBoundingClientRect(); const ddx=(b.left+b.width/2)-cx, ddy=(b.top+b.height/2)-cy;
    const fwd=(dx!==0)?ddx*dx:ddy*dy; if(fwd<=2)continue;
    const cross=(dx!==0)?Math.abs(ddy):Math.abs(ddx);
    const s=fwd+cross*2.5; if(s<bs){bs=s;best=el;}
  }
  if(best)dpadFocus(best);
}
function dpadBack(){
  if(document.getElementById('player-modal').classList.contains('on')){closePlayer();return;}
  if(document.getElementById('search-overlay').classList.contains('open')){closeSearchBtn();return;}
  const mo=document.querySelector('.modal-overlay.on'); if(mo){mo.classList.remove('on'); document.body.style.overflow=''; return;}
  if(document.getElementById('info-page').classList.contains('on')||document.getElementById('cast-page').classList.contains('on')||document.getElementById('page-grid').classList.contains('active')||document.getElementById('page-cal').classList.contains('active')){history.back();return;}
  history.back();
}
document.addEventListener('keydown',e=>{
  if(!IS_TV)return;
  const k=e.keyCode;
  if(k===10009||k===461){ e.preventDefault(); e.stopPropagation(); dpadBack(); return; }
  if(document.getElementById('player-modal').classList.contains('on')){
    if(k===415||k===19||k===10252){ e.preventDefault(); pfTogglePlay(); }
    else if(k===417){ e.preventDefault(); pfDoSeek(30,true); }
    else if(k===412){ e.preventDefault(); pfDoSeek(-30,true); }
    return;
  }
  if([37,38,39,40].includes(k)){
    const ae=document.activeElement;
    if(ae&&(ae.tagName==='INPUT'||ae.tagName==='TEXTAREA')&&!['range','password','checkbox','button'].includes((ae.type||'').toLowerCase()))return;
    e.preventDefault(); dpadMove(k===39?1:(k===37?-1:0),k===40?1:(k===38?-1:0));
  } else if(k===13&&dpadEl&&document.activeElement!==dpadEl){ e.preventDefault(); dpadEl.click(); }
});

/* ── PWA — installable manifest (data URL, works from a single file) ── */
(function(){
  try{
    const icon='data:image/svg+xml;base64,'+btoa('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="110" fill="#0a0b10"/><text x="256" y="336" font-family="Arial,sans-serif" font-size="180" font-weight="800" fill="#e8336d" text-anchor="middle">S+</text></svg>');
    const m={name:'Screenify+',short_name:'Screenify+',start_url:location.pathname,scope:'./',display:'standalone',background_color:'#0a0b10',theme_color:'#0a0b10',icons:[{src:icon,sizes:'any',type:'image/svg+xml',purpose:'any'}]};
    const l=document.createElement('link'); l.rel='manifest'; l.href='data:application/manifest+json,'+encodeURIComponent(JSON.stringify(m));
    document.head.appendChild(l);
    const ai=document.createElement('link'); ai.rel='apple-touch-icon'; ai.href=icon; document.head.appendChild(ai);
    const mc=document.createElement('meta'); mc.name='apple-mobile-web-app-capable'; mc.content='yes'; document.head.appendChild(mc);
  }catch(e){}
})();
