
(function(){
  const frame = document.getElementById('contentFrame');
  const chrome = document.querySelector('.frame__chrome');
  const buttons = Array.from(document.querySelectorAll('.nav__btn'));
  const indicator = document.querySelector('.nav__indicator');

  const mapParamToPage = (p)=>({inicio:'inicio.html',sobre:'sobre.html',contato:'contato.html',localizacao:'localizacao.html'})[String(p||'').toLowerCase()]||'inicio.html';

  function setIndicator(target){
    if(!target || !indicator) return;
    const r = target.getBoundingClientRect();
    const nav = target.parentElement.getBoundingClientRect();
    indicator.style.width = r.width + 'px';
    indicator.style.left = (r.left - nav.left) + 'px';
  }

  function setActive(btn){
    buttons.forEach(b=>b.classList.toggle('active', b===btn));
    buttons.forEach(b=>b.removeAttribute('aria-current'));
    if (btn) { btn.setAttribute('aria-current','page'); setIndicator(btn); }
  }

  function loadPage(page){
    const btn = buttons.find(b=>b.dataset.page===page);
    if(btn) setActive(btn);
    chrome.classList.add('is-loading');
    frame.style.transition = 'opacity .7s cubic-bezier(.2,.8,.2,1)';
    frame.style.opacity = 0;
    setTimeout(()=>{ frame.src = page; }, 120);
    const url = new URL(window.location); url.searchParams.set('p', page.replace('.html','')); window.history.replaceState({},'',url);
  }

  buttons.forEach(btn=>btn.addEventListener('click',()=>loadPage(btn.dataset.page)));
  const params = new URLSearchParams(window.location.search);
  const initial = mapParamToPage(params.get('p'));
  if(initial!== 'inicio.html') loadPage(initial); else setIndicator(document.querySelector('.nav__btn.active'));

  function onFrameLoad(){
    try{ const doc = frame.contentDocument || frame.contentWindow.document; if(!doc) return; const h = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight, doc.body.offsetHeight, doc.documentElement.offsetHeight); if(h && h>320) frame.style.height = Math.min(h+24, 2000) + 'px'; }catch(e){}
    requestAnimationFrame(()=>{ frame.style.opacity = 1; chrome.classList.remove('is-loading'); });
  }
  frame.addEventListener('load', onFrameLoad);
  window.addEventListener('resize', ()=> setIndicator(document.querySelector('.nav__btn.active')));
})();
