// Shared navigation enhances the original top bar on older pages.
(() => {
  const legacy = !document.querySelector('.mast');
  if (legacy) {
    const bar = document.querySelector('body > .topbar,body > nav');
    if (!bar) return;
    bar.outerHTML = `<header class="mast"><div class="header-in">
 <a class="brand" href="/"><img src="/assets/logo.jpeg" width="58" height="58" alt="">VKS Tech</a>
 <div role="navigation" class="wide" aria-label="Main"><a href="https://mentor.vkstech.com/">Mentor</a><details><summary><span data-hi="ऐप्स और टूल्स">Apps &amp; Tools</span><svg aria-hidden="true" class="ico i-down" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m5 9 7 7 7-7"/></svg></summary><div><a href="/apps"><span data-hi="ऐप्स और टूल्स">Apps &amp; Tools</span></a><a href="https://manpower.vkstech.com/">ManPower</a><a href="https://resume.vkstech.com/resume/"><span data-hi="रिज़्यूमे बनाएँ">Resume Builder</span></a><a href="/learn"><span data-hi="क्या सीखें">Learning topics</span></a></div></details>
<details><summary><span data-hi="इंडस्ट्री">Industry</span><svg aria-hidden="true" class="ico i-down" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m5 9 7 7 7-7"/></svg></summary><div><a href="/industry"><span data-hi="उद्योग के लिए समाधान">Industry Solutions</span></a><a href="/calculators"><span data-hi="कैलकुलेटर">Calculators</span></a><a href="/downloads"><span data-hi="डाउनलोड">Downloads</span></a><a href="/consulting"><span data-hi="कंसल्टिंग">Consulting</span></a></div></details>
<details><summary><span data-hi="व्लॉग और ब्लॉग">Vlogs &amp; Blogs</span><svg aria-hidden="true" class="ico i-down" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m5 9 7 7 7-7"/></svg></summary><div><a href="/youtube"><span data-hi="इंडस्ट्री व्लॉग्स">Industry Vlogs</span></a><a href="/blog"><span data-hi="इंडस्ट्री ब्लॉग्स">Industry Blogs</span></a></div></details>
<details><summary><span data-hi="परिचय">About</span><svg aria-hidden="true" class="ico i-down" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m5 9 7 7 7-7"/></svg></summary><div><a href="/#career-journey"><span data-hi="करियर का सफ़र">Career Journey</span></a><a href="/#testimonials"><span data-hi="लोगों की राय">Testimonials</span></a><a href="/people"><span data-hi="हमारे साथी">People</span></a></div></details></div>
 <div class="language" aria-label="Language"><button type="button" lang="en" data-lang="en">EN</button> / <button type="button" lang="hi" data-lang="hi">हिन्दी</button></div>
 <a href="/#contact" class="outline contact-link"><span data-hi="संपर्क">Contact</span></a>
 <button id="menu" type="button" aria-label="Menu" aria-controls="mobile-nav" aria-expanded="false"><svg aria-hidden="true" class="ico i-menu" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M3 5h18M3 12h18M3 19h18"/></svg><svg aria-hidden="true" class="ico i-close" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m5 5 14 14M5 19 19 5"/></svg></button>
 <div role="navigation" id="mobile-nav" aria-label="Mobile" hidden>
 <h3><span data-hi="देखें">Explore</span></h3><a href="https://mentor.vkstech.com/"><img class="app-logo" alt="" src="/assets/icon-mentor512.jpg" width="72" height="72">Mentor<svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="/apps"><svg aria-hidden="true" class="ico i-file" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 5h5"/></svg><span data-hi="ऐप्स और टूल्स">Apps &amp; Tools</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="https://manpower.vkstech.com/"><img class="app-logo" alt="" src="/assets/icon-manpower512.png" width="72" height="72">ManPower<svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="/industry"><svg aria-hidden="true" class="ico i-box" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m2 7 10-5 10 5v11l-10 5-10-5zM2 7l10 5 10-5M12 12v11M7 4.5l10 5V15"/></svg><span data-hi="उद्योग के लिए समाधान">Industry Solutions</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="/calculators"><svg aria-hidden="true" class="ico i-calc" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="2" rx="3" width="18" height="20"/><path d="M7 7h10M8 12h.1M12 12h.1M16 12h.1M8 17h.1M12 17h.1M16 17h.1" stroke-width="2.6"/></svg><span data-hi="कैलकुलेटर">Calculators</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="/downloads"><svg aria-hidden="true" class="ico i-download" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2v14m-6-6 6 6 6-6M2 16v5h20v-5"/></svg><span data-hi="डाउनलोड">Downloads</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<h3><span data-hi="व्लॉग और ब्लॉग">Vlogs &amp; Blogs</span></h3><a href="/youtube"><svg aria-hidden="true" class="ico i-video" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg><span data-hi="इंडस्ट्री व्लॉग्स">Industry Vlogs</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="/blog"><svg aria-hidden="true" class="ico i-blog" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><rect x="3" y="2" rx="2" width="18" height="20"/><path d="M8 7h8m-8 5h8m-8 5h5"/></svg><span data-hi="इंडस्ट्री ब्लॉग्स">Industry Blogs</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<h3><span data-hi="परिचय">About</span></h3><a href="/#career-journey"><svg aria-hidden="true" class="ico i-person" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><circle cx="12" cy="7" r="5"/><path d="M2 22a10 8 0 0 1 20 0z"/></svg><span data-hi="करियर का सफ़र">Career Journey</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="/#testimonials"><svg aria-hidden="true" class="ico i-quote" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path fill="currentColor" stroke="none" d="M1 17Q0 8 10 4v2Q5 9 5 13a4 4 0 1 1-4 4m12 0Q12 8 22 4v2q-5 3-5 7a4 4 0 1 1-4 4"/></svg><span data-hi="लोगों की राय">Testimonials</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
<a href="/people"><svg aria-hidden="true" class="ico i-people" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><circle cx="7" cy="8" r="3"/><circle cx="18" cy="8" r="3"/><path d="M1 19q1-9 11-5m0 5q1-9 11-4"/></svg><span data-hi="हमारे साथी">People</span><svg aria-hidden="true" class="ico i-right" viewBox="0 0 24 24" stroke-width="1.9" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><path d="m9 5 7 7-7 7"/></svg></a>
 <a class="green" href="/#contact"><span data-hi="संपर्क करें">Contact</span></a></div>
</div></header>`;
    const current = location.pathname.split('/')[1];
    const page = document.querySelector('.wide a[href="/'+ current +'"]');
    page?.closest('details')?.classList.add('current');
  }
  const root = document.documentElement;
  const menu = document.getElementById('menu');
  const panel = document.getElementById('mobile-nav');
  const groups = [...document.querySelectorAll('.wide details')];
  function openMenu(open) {
    panel.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.onclick = () => openMenu(panel.hidden);
  panel.onclick = event => { if (event.target.closest('a')) openMenu(false); };
  function closeOutside(event) {
    for (const group of groups) if (!group.contains(event.target)) group.open = false;
    if (!menu.contains(event.target) && !panel.contains(event.target)) openMenu(false);
  }
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!panel.hidden) { openMenu(false); menu.focus(); }
    for (const group of groups) if (group.open) {
      group.open = false;
      group.querySelector('summary').focus();
    }
  });
  matchMedia('(max-width: 1030px)').addEventListener('change', () => {
    openMenu(false);
    groups.forEach(group => group.open = false);
  });
  const texts = [...document.querySelectorAll('[data-hi]')].map(el => [el,el.textContent]);
  const fields = [...document.querySelectorAll('[data-ph]')].map(el => [el,el.placeholder]);
  const compact = matchMedia('(max-width:760px)');
  function labels(lang) {
    fields.forEach(([el,en]) => {
      const small = el.id==='finder' && document.querySelector('#matches') && compact.matches;
      const ph = small ? (lang==='hi' ? 'VKS Tech पर खोजें' : 'Search VKS Tech') : (lang==='hi' ? el.dataset.ph : en);
      el.placeholder = ph;
      el.setAttribute('aria-label',ph);
    });
  }
  function apply(lang, changeUrl) {
    if (lang !== 'hi') lang = 'en';
    if (changeUrl) {
      const url = new URL(location.href);
      url.searchParams.set('lang',lang);
      history.replaceState(history.state, '', url);
    }
    try { localStorage.setItem('vkstech_lang',lang); } catch {}
    if (legacy && typeof window.setLang === 'function') {
      try { window.setLang(lang); } catch {}
    }
    root.lang = lang;
    for (const [el,en] of texts) el.textContent = lang==='hi' ? el.dataset.hi : en;
    labels(lang);
    document.querySelectorAll('.mast [data-lang]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang===lang)));
    const demo = document.querySelector('.demo');
    if (demo) demo.href = 'https://www.youtube.com/watch?v=' + (lang==='hi'?'NeCmAQQWzz0':'984JBJdqxAw');
    document.querySelector('.hero .search button')?.setAttribute('aria-label',lang==='hi'?'खोजें':'Search');
    document.dispatchEvent(new Event('vkslanguage'));
  }
  compact.addEventListener('change', () => labels(root.lang));
  document.querySelectorAll('.mast [data-lang]').forEach(btn => btn.onclick = () => apply(btn.dataset.lang,true));
  let initial = new URLSearchParams(location.search).get('lang');
  try { initial ||= localStorage.getItem('vkstech_lang'); } catch {}
  apply(initial,false);
})();
