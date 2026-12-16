/* ── screenify access wall (runs independently of the app) ── */
(function(){
  var HE=document.documentElement; if(!HE)return;
  var _CS='html:not([data-sp-ok]) > body{display:none!important}html[data-sp-lock]{overflow:hidden!important;height:100%!important}html[data-sp-lock] > body{height:0!important;min-height:0!important;overflow:hidden!important}';
  var _lk=false,_passed=false,_dead=false,_strike=0,_gate=null,_sS=null,_sD=null,_sh=null;
  var _iA=0,_iB=0,_tsA=0,_tsB=0,_rF=null,_lg0='en',_lg='en',_mo1=null,_mo2=null;
  var _B1='adsbox ad-slot ad-unit banner_ads textads',_B2='ad-banner ad-zone adframe ad-sidebar text-ad';
  var _AU='https://bancadeltempoidea'+'.org/21/'+'e11347484bd32fa4662bbf26a9704dee';
  var _CU='https://www.gstatic.com'+"/generate_204";
  try{_rF=window.requestAnimationFrame.bind(window)||null;}catch(e){_rF=null;}
  var T={
    en:{dir:'ltr',ttl:'Ad blocker detected',txt:'Screenify+ is free thanks to the ads that keep it running. Please disable your ad blocker on this site to continue watching.',st:['Open your ad blocker extension','Pause it or add an exception for this site','Come back and press verify'],btn:'I disabled my ad blocker',chk:'Checking…',err:'An ad blocker is still active. Disable it completely, then try again.',foot:'Ads keep Screenify+ free'},
    ar:{dir:'rtl',ttl:'تم اكتشاف مانع الإعلانات',txt:'يعمل Screenify+ مجاناً بفضل الإعلانات التي تساهم في تشغيله. يرجى تعطيل مانع الإعلانات على هذا الموقع لمتابعة المشاهدة.',st:['افتح إضافة مانع الإعلانات','أوقفها مؤقتاً أو أضف استثناءً لهذا الموقع','عد إلى هنا واضغط تحقق'],btn:'لقد عطّلت مانع الإعلانات',chk:'جارٍ التحقق…',err:'لا يزال مانع الإعلانات مفعّلاً. عطّله بالكامل ثم حاول مرة أخرى.',foot:'الإعلانات تُبقي Screenify+ مجاناً'},
    fr:{dir:'ltr',ttl:'Bloqueur de publicités détecté',txt:'Screenify+ est gratuit grâce aux publicités qui le font fonctionner. Veuillez désactiver votre bloqueur de publicités sur ce site pour continuer.',st:['Ouvrez votre extension bloqueur de publicités','Mettez-la en pause ou ajoutez une exception pour ce site','Revenez puis appuyez sur Vérifier'],btn:"J'ai désactivé mon bloqueur",chk:'Vérification…',err:'Un bloqueur est encore actif. Désactivez-le complètement puis réessayez.',foot:'Les pubs gardent Screenify+ gratuit'},
    tr:{dir:'ltr',ttl:'Reklam engelleyici algılandı',txt:'Screenify+, onu ayakta tutan reklamlar sayesinde ücretsizdir. İzlemeye devam etmek için bu sitede reklam engelleyicinizi devre dışı bırakın.',st:['Reklam engelleyici eklentinizi açın','Duraklatın veya bu site için istisna ekleyin','Geri dönün ve doğrulayın'],btn:'Engelleyiciyi devre dışı bıraktım',chk:'Kontrol ediliyor…',err:'Reklam engelleyici hâlâ aktif. Tamamen kapatıp tekrar deneyin.',foot:"Reklamlar Screenify+'ı ücretsiz tutar"}
  };
  var _SVG='<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ff5a63" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7.5 3v6c0 4.8-3.2 8.6-7.5 10-4.3-1.4-7.5-5.2-7.5-10V5L12 2z"/><line x1="12" y1="8" x2="12" y2="12.5"/><line x1="12" y1="15.5" x2="12.01" y2="15.5"/></svg>';
  try{var v0=localStorage.getItem('splus_lang');if(v0&&T[v0])_lg=_lg0=v0;}catch(e){}
  function _w(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v);}catch(e){}}
  function _one(u){return new Promise(function(rs){var c=null,t=null,dn=false;try{c=new AbortController();}catch(e){}
    function fin(v){if(dn)return;dn=true;try{clearTimeout(t);}catch(e){}rs(v);}
    t=setTimeout(function(){try{if(c)c.abort();}catch(e){}fin(2);},5200);
    try{fetch(u,{mode:'no-cors',cache:'no-store',signal:c?c.signal:undefined}).then(function(){fin(1);}).catch(function(){fin(0);});}
    catch(e){fin(0);}});}
  /* _probe → 1: ad script loads (no blocker) | 2: ad request blocked while network is fine | 3: ad request timed out (slow, not necessarily blocked) | 0: offline/unknown */
  function _probe(){return Promise.all([_one(_AU),_one(_CU)]).then(function(v){
    if(v[0]===1)return 1;
    if(v[0]===2)return v[1]===1?3:0;
    return v[1]===1?2:0;});}
  function _fastProbe(cb){_probe().then(function(r){
    if(r!==2){cb(r);return;}
    setTimeout(function(){_probe().then(function(r2){cb(r2===1?1:(r2===3?3:(r2===2?2:0)));});},700);
  });}
  function _bait(){
    try{
      var els=[],bad=0,i,cs,el;
      for(i=0;i<2;i++){
        el=document.createElement('div');
        el.className=(i===0?_B1:_B2);
        el.id='sp-bt'+i+'-'+Math.floor(Math.random()*1e6);
        el.setAttribute('style','position:fixed!important;left:-320px!important;top:-320px!important;width:42px!important;height:42px!important;pointer-events:none!important;');
        el.innerHTML='&nbsp;';
        HE.appendChild(el);els.push(el);
      }
      for(i=0;i<els.length;i++){
        el=els[i];cs=getComputedStyle(el);
        if(!el.isConnected||el.offsetHeight===0||el.offsetWidth===0||cs.display==='none'||cs.visibility==='hidden'||el.getClientRects().length===0)bad++;
        try{el.remove();}catch(e){}
      }
      return bad>0;
    }catch(e){return false;}
  }
  function _dbl(cb){var a=false;try{a=_bait();}catch(e){}setTimeout(function(){var b=false;try{b=_bait();}catch(e){}cb(a||b);},340);}
  function _ensure(){
    try{
      if(!_sS||!_sS.isConnected){_sS=document.createElement('style');_sS.id='spx-s';_sS.textContent=_CS;var h=document.head||HE;(h.insertBefore?h.insertBefore(_sS,h.firstChild):h.appendChild(_sS));}
      if(!_sD||!_sD.isConnected){_sD=document.createElement('style');_sD.id='spx-d';_sD.textContent=_CS;HE.appendChild(_sD);}
      if(!_sh){try{_sh=new CSSStyleSheet();_sh.insertRule(_CS,0);}catch(e){_sh=null;}}
      if(_sh){var arr=Array.prototype.slice.call(document.adoptedStyleSheets||[]);if(arr.indexOf(_sh)<0){arr.push(_sh);try{document.adoptedStyleSheets=arr;}catch(e){}}}
    }catch(e){}
  }
  function _render(){
    var d=T[_lg]||T.en,pills={en:'EN',ar:'ع',fr:'FR',tr:'TR'};
    if(!_gate||!_gate.isConnected){
      try{if(_gate)_gate.remove();}catch(e){}
      _gate=document.createElement('div');_gate.className='spx-gate';HE.appendChild(_gate);
    }
    _gate.setAttribute('dir',d.dir);
    _gate.innerHTML='<div class="spx-glow"></div><div class="spx-langs">'
      +['en','ar','fr','tr'].map(function(c){return '<button type="button" class="spx-lg'+(c===_lg?' on':'')+'" data-lg="'+c+'">'+pills[c]+'</button>';}).join('')
      +'</div><div class="spx-b"><div class="spx-logo">SCREENIFY<em>+</em></div><div class="spx-shield">'+_SVG+'</div>'
      +'<h1 class="spx-ttl">'+d.ttl+'</h1><p class="spx-txt">'+d.txt+'</p><div class="spx-steps">'
      +d.st.map(function(s,i){return '<div class="spx-st"><i>'+(i+1)+'</i><span>'+s+'</span></div>';}).join('')
      +'</div><button type="button" class="spx-btn" id="spx-yn">'+d.btn+'</button><div class="spx-err" id="spx-ye">'+d.err+'</div><div class="spx-foot">'+d.foot+'</div></div>';
    var yn=_gate.querySelector('#spx-yn');
    if(yn)yn.addEventListener('click',function(){_verify(yn);});
    Array.prototype.forEach.call(_gate.querySelectorAll('.spx-lg'),function(b){
      b.addEventListener('click',function(){var c=b.getAttribute('data-lg');if(c===_lg||!T[c])return;_lg=c;try{localStorage.setItem('splus_lang',c);}catch(e){}_render();});
    });
  }
  function _verify(btn){
    var ye=_gate?_gate.querySelector('#spx-ye'):null;
    if(btn){btn.disabled=true;btn.textContent=T[_lg].chk;}
    if(ye)ye.classList.remove('on');
    _dbl(function(bad){
      if(bad){_vf(btn,ye,true);return;}
      _fastProbe(function(r){_vf(btn,ye,r===2);});
    });
  }
  function _vf(btn,ye,still){
    if(still){if(btn){btn.disabled=false;btn.textContent=T[_lg].btn;}if(ye)ye.classList.add('on');return;}
    _open();
  }
  function _lock(){
    if(_lk)return;_lk=true;_passed=false;_strike=0;
    try{HE.removeAttribute('data-sp-ok');}catch(e){}
    try{HE.setAttribute('data-sp-lock','1');}catch(e){}
    try{document.body.style.setProperty('display','none','important');}catch(e){}
    _w('sp_lk','1');_w('sp_lk_t',''+Date.now());
    _ensure();_render();_raf();
  }
  function _open(){
    _lk=false;_passed=true;
    try{if(_gate){_gate.remove();_gate=null;}}catch(e){}
    try{HE.removeAttribute('data-sp-lock');}catch(e){}
    try{HE.setAttribute('data-sp-ok','1');}catch(e){}
    try{document.body.style.removeProperty('display');}catch(e){}
    _w('sp_lk',null);_w('sp_lk_t',null);
    if(_lg!==_lg0){try{location.reload();}catch(e){}}
  }
  function _raf(){
    if(!_lk||_dead)return;
    try{if(!_gate||!_gate.isConnected)_render();}catch(e){}
    try{if(HE.hasAttribute('data-sp-ok'))HE.removeAttribute('data-sp-ok');}catch(e){}
    try{if(HE.getAttribute('data-sp-lock')!=='1')HE.setAttribute('data-sp-lock','1');}catch(e){}
    try{document.body.style.setProperty('display','none','important');}catch(e){}
    _ensure();
    try{
      if(Date.now()-_tsA>2000){try{clearInterval(_iA);}catch(e){}_iA=setInterval(_tA,850);_tsA=Date.now();}
      if(Date.now()-_tsB>2300){try{clearInterval(_iB);}catch(e){}_iB=setInterval(_tB,2100);_tsB=Date.now();}
    }catch(e){}
    if(_rF)_rF(function(){_raf();});
  }
  function _tA(){
    _tsA=Date.now();
    if(Date.now()-_tsB>2400){try{clearInterval(_iB);}catch(e){}_iB=setInterval(_tB,2100);_tsB=Date.now();}
    if(_lk)return;
    try{if(_passed&&!HE.hasAttribute('data-sp-ok'))HE.setAttribute('data-sp-ok','1');}catch(e){}
    try{if(_bait())_lock();}catch(e){}
  }
  function _tB(){
    _tsB=Date.now();
    if(Date.now()-_tsA>1800){try{clearInterval(_iA);}catch(e){}_iA=setInterval(_tA,850);_tsA=Date.now();}
    if(_lk){try{if(!_gate||!_gate.isConnected)_render();}catch(e){}_ensure();try{if(localStorage.getItem('sp_lk')!=='1')_w('sp_lk','1');}catch(e){}}
    if(!_lk&&_passed){try{if(!HE.hasAttribute('data-sp-ok'))HE.setAttribute('data-sp-ok','1');}catch(e){}_ensure();}
  }
  function _obs(){
    try{
      _mo1=new MutationObserver(function(){
        if(_lk){
          if(HE.hasAttribute('data-sp-ok'))HE.removeAttribute('data-sp-ok');
          if(HE.getAttribute('data-sp-lock')!=='1')HE.setAttribute('data-sp-lock','1');
          if(!_gate||!_gate.isConnected)_render();
          _ensure();
        }else if(_passed&&!HE.hasAttribute('data-sp-ok'))HE.setAttribute('data-sp-ok','1');
      });
      _mo1.observe(HE,{childList:true,attributes:true,attributeFilter:['data-sp-ok','data-sp-lock']});
    }catch(e){}
    try{
      _mo2=new MutationObserver(function(){_ensure();if(_lk&&(!_gate||!_gate.isConnected))_render();});
      _mo2.observe(document.head||HE,{childList:true});
    }catch(e){}
  }
  function _ploop(){
    setTimeout(function(){
      if(_lk||_dead)return;
      _probe().then(function(r){
        if(r===2){_strike++;if(_strike>=2&&!_lk)_lock();}
        else if(r===1)_strike=0;
        if(!_lk&&!_dead)_ploop();
      });
    },_strike>0?6000:25000);
  }
  function _hard(){try{HE.setAttribute('data-sp-ok','1');HE.removeAttribute('data-sp-lock');}catch(e){}_dead=true;}
  try{
    var _off=false;
    try{_off=/[?&]nogate=1/.test(location.search)||localStorage.getItem('sp_x9')==='1';}catch(e){}
    if(_off){_open();return;}
    _sS=document.getElementById('spx-s');
    _ensure();_obs();
    try{Object.defineProperty(window,'SPXG',{get:function(){return _lk?1:0;},set:function(){},configurable:false});}catch(e){}
    /* fast startup decision: bait verdict + network verdict race, both signals run in parallel */
    var _bt=null,_nr=null,_dec=false;
    function _try(){
      if(_dec||_dead)return;
      if(_bt===true){_dec=true;_lock();_ploop();return;}
      if(_bt===false&&_nr!==null){
        _dec=true;
        if(_nr===2){_lock();_ploop();}
        else{_passed=true;try{HE.setAttribute('data-sp-ok','1');}catch(e){}_ploop();}
      }
    }
    _dbl(function(bad){_bt=!!bad;_try();});
    _fastProbe(function(r){_nr=r;_try();});
    _iA=setInterval(_tA,850);_iB=setInterval(_tB,2100);_tsA=_tsB=Date.now();
  }catch(e){_hard();}
})();
