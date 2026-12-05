// Telefonda alt kısayol bandı (Tolga 05.12, Trendyol'daki gibi): Ana sayfa · Pazar · Ara · Kaydır · Hesabım.
// Sitede her sayfaya hesap-ikon.js ile gelir; kaydırmalı uygulama (deste) da aynı dosyayı yükler (Tolga 05.12: biri neyse öteki de o). Yalnız dar ekranda (<= 760px) görünür; sayfanın alttaki sabit öğeleri bandın üstüne çıkar.
(()=>{if(window.HP_ALTBAR)return;window.HP_ALTBAR=1;
  const KOK=((document.currentScript&&document.currentScript.src)||'').replace(/veri\/[^/]*$/,'')||'';   // sitenin kökü (uygulamadan yüklenince de site linkleri doğru olsun)
  const yol=location.pathname,deste=/hitpazari-app|:876[89]\//.test(location.href)||!!document.querySelector('[data-git="kesfet"]'),sayfa=deste?'deste':/hit\.html$/.test(yol)?'ev':/urun\.html$/.test(yol)?'urun':/(index\.html|\/)$/.test(yol)?'tunel':'diger';
  const DESTE='https://tolgaarpa.github.io/hitpazari-app/index.html?t=pazar';
  const H=58;   // bandın yüksekliği (px), alttaki güvenli alan hariç
  const css=`.hpab{display:none}
@media(max-width:760px){
  .hpab{position:fixed;left:0;right:0;bottom:0;z-index:145;display:flex;background:#0b0b0df2;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid #2a2a30;padding:0 0 env(safe-area-inset-bottom)}
  .hpab a{flex:1;min-width:0;height:${H}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;color:#9a958c;text-decoration:none;font:600 11px/1 Barlow,sans-serif;letter-spacing:.02em;position:relative;-webkit-tap-highlight-color:transparent}
  .hpab a svg{width:24px;height:24px}
  .hpab a.on{color:#e8201c}
  .hpab a.kay{color:#fff}.hpab a.kay i{display:grid;place-items:center;width:38px;height:30px;border-radius:9px;background:#1b2fa0;margin-top:-2px}.hpab a.kay i svg{width:20px;height:20px}
  .hpab b{position:absolute;top:6px;left:calc(50% + 6px);min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#e8201c;color:#fff;font:700 10px/17px Barlow,sans-serif;text-align:center}
  .hpab b[hidden]{display:none}
  html[data-tema="gunduz"] .hpab{background:#fffffff2;border-top-color:#dcdce1}
  html[data-tema="gunduz"] .hpab a{color:#6a6a72}html[data-tema="gunduz"] .hpab a.on{color:#e8201c}html[data-tema="gunduz"] .hpab a.kay{color:#fff}
  body{padding-bottom:calc(${H}px + env(safe-area-inset-bottom))}
  /* sayfaların alta yapışık öğeleri bandın üstüne */
  .gir{bottom:calc(${H+34}px + env(safe-area-inset-bottom))!important}
  .gir-alt{bottom:calc(${H+8}px + env(safe-area-inset-bottom))!important}
  #toast{bottom:calc(${H+20}px + env(safe-area-inset-bottom))!important}
  .tbar{bottom:calc(${H+10}px + env(safe-area-inset-bottom))!important}
  .hint{bottom:calc(${H+14}px + env(safe-area-inset-bottom))!important}
  #onune{bottom:${H+110}px!important}
  .hpg-sek{bottom:${H+150}px!important}
  #ara .sonuc{padding-bottom:${H+40}px!important}
  /* kaydırmalı uygulama: kendi alt sekmeleri yerine bu band; deste bandın üstünde biter */
  html.hpab-deste #app>nav{display:none!important}
  html.hpab-deste #app{height:calc(100% - ${H}px - env(safe-area-inset-bottom))!important;padding-bottom:0!important;overflow:hidden}   /* uygulamanın içindeki her şey (giriş tüneli, Kaydırmaya başla, teklif/satın al penceresi) bandın üstünde biter */
  html.hpab-deste body{padding-bottom:0}
  html.hpab-deste #ara{bottom:calc(${H}px + env(safe-area-inset-bottom))!important}
  .katman{padding-bottom:calc(${H+24}px + env(safe-area-inset-bottom))!important}
}`;
  const ik={
    ev:'<path d="M3 11.2 12 4l9 7.2V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    pazar:'<path d="M3 4h18M5 4v4a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 4 0V4"/><path d="M5 12v8h14v-8"/>',
    ara:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    kay:'<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M2.5 8v8M21.5 8v8"/>',
    hes:'<circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c.8-4.4 4.2-6.6 8.5-6.6s7.7 2.2 8.5 6.6"/>'};
  const s=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  function kur(){
    const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    const n=document.createElement('div');n.className='hpab';n.setAttribute('role','navigation');n.setAttribute('aria-label','Kısayollar');
    n.innerHTML=`<a href="${KOK}hit.html" data-k="ev">${s(ik.ev)}Ana sayfa</a>
<a href="${KOK}index.html?f=hepsi" data-k="pazar">${s(ik.pazar)}Pazar</a>
<a href="${KOK}index.html?f=hepsi&ara=1" data-k="ara">${s(ik.ara)}Ara</a>
<a href="${DESTE}" data-k="kay" class="kay"><i>${s(ik.kay)}</i>Kaydır</a>
<a href="${KOK}hit.html#hesap" data-k="hes">${s(ik.hes)}Hesabım<b hidden></b></a>`;
    document.body.appendChild(n);
    const A=k=>n.querySelector(`[data-k="${k}"]`);
    // bulunduğun yer kırmızı
    const isaret=()=>{n.querySelectorAll('a').forEach(a=>a.classList.remove('on'));
      const araAcik=document.getElementById('ara')&&document.getElementById('ara').classList.contains('on');
      const k=sayfa==='ev'?(location.hash==='#hesap'?'hes':'ev'):sayfa==='tunel'?(araAcik?'ara':'pazar'):sayfa==='deste'?(araAcik?'ara':'kay'):null;if(k)A(k).classList.add('on')};
    isaret();addEventListener('hashchange',isaret);
    // tünelin içindeyken: Pazar = baştan Hepsi, Ara = arama penceresi, Kaydır = bulunduğun tünelin destesi (sayfadaki düğmeler)
    if(sayfa==='tunel'){
      A('ara').onclick=e=>{const b=document.getElementById('araAc');if(!b)return;e.preventDefault();b.click();setTimeout(isaret,30)};
      A('kay').onclick=e=>{const b=document.getElementById('desteAc');if(!b)return;e.preventDefault();b.click()};
      A('pazar').onclick=e=>{const b=document.querySelector('.serit [data-f="hepsi"]');if(!b)return;e.preventDefault();const p=document.getElementById('ara');if(p&&p.classList.contains('on')){const kp=p.querySelector('.kapat');if(kp)kp.click()}b.click();setTimeout(isaret,30)};
      const p=document.getElementById('ara');if(p)new MutationObserver(isaret).observe(p,{attributes:true,attributeFilter:['class']});
      if(new URLSearchParams(location.search).get('ara')==='1'){const q=new URLSearchParams(location.search);q.delete('ara');history.replaceState(null,'',location.pathname+'?'+q.toString()+location.hash);
        const ac=()=>{const b=document.getElementById('araAc');if(b)b.click();else setTimeout(ac,100)};setTimeout(ac,150)}
    }
    // kaydırmalı uygulamadayken: Kaydır = kartlar (açık sayfayı kapatır), Ara = uygulamanın araması, Pazar = girdiğin tünele dön
    if(sayfa==='deste'){document.documentElement.classList.add('hpab-deste');
      const kapaAra=()=>{const p=document.getElementById('ara');if(p&&p.classList.contains('on')){const k=p.querySelector('.kapat,#araKapat,[data-kapat]');if(k)k.click();else p.classList.remove('on')}};
      A('kay').onclick=e=>{e.preventDefault();kapaAra();const b=document.querySelector('[data-git="kesfet"]');if(b)b.click();setTimeout(isaret,30)};
      A('ara').onclick=e=>{const b=document.getElementById('araAc');if(!b)return;e.preventDefault();b.click();setTimeout(isaret,30)};
      A('pazar').onclick=e=>{const b=document.getElementById('tuneleDon');if(!b)return;e.preventDefault();b.click()};
      const p=document.getElementById('ara');if(p)new MutationObserver(isaret).observe(p,{attributes:true,attributeFilter:['class']});isaret()}
    // ana sayfadayken Hesabım sekmeyi sayfa içinde açar
    if(sayfa==='ev'){A('hes').onclick=e=>{e.preventDefault();if(!(typeof window.sekmeAc==='function'&&window.sekmeAc('hesap')))location.hash='hesap';setTimeout(isaret,30)};
      addEventListener('click',()=>setTimeout(isaret,60),true)}
    // beğeni sayısı (Trendyol'daki favori rozeti gibi)
    const rz=A('hes').querySelector('b');
    const say=()=>{let c=0;try{c=((JSON.parse(localStorage.getItem('halalar-app-v1')||'{}').begeni)||[]).length}catch(e){}rz.textContent=c>99?'99+':c;rz.hidden=!c};
    say();addEventListener('storage',say);addEventListener('hpuye',say);setInterval(say,4000);
  }
  if(document.body)kur();else document.addEventListener('DOMContentLoaded',kur);
})();
