(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const hi = () => document.documentElement.lang === 'hi';
  const local = (en,hindi) => hi() ? hindi : en;
  const normalize = value => value.toLowerCase().normalize('NFKC').replace(/[\u093c]/g,'')
    .replace(/[^\p{Letter}\p{Number}\p{Mark}]+/gu,' ').trim();
  const matches = (query,text) => query.split(' ').every(token => text.includes(token));
  const finder = $('#finder'), box = $('#matches');
  if (finder && box) {
    const catalogue = [];
    function add(url,en,hindi,keywords,kind='') {
      if (catalogue.some(entry => entry.url === url)) return;
      catalogue.push({url,en,hindi,kind,index:normalize([en,hindi,keywords,kind].join(' '))});
    }
    add('https://mentor.vkstech.com/','Mentor','Mentor','learning class ai excel skills career interview course book session guidance 1:1 मेंटर सीखें करियर इंटरव्यू पढ़ाई');
    add('https://manpower.vkstech.com/','ManPower','ManPower','man power attendance duty leave roster team shifts schedule staff employees शिफ्ट मैनपावर छुट्टी हाजिरी ड्यूटी');
    add('https://resume.vkstech.com/resume/','Resume Builder','रिज़्यूमे बनाएँ','cv pdf resume bio data biodata naukri रेज्यूमे बायोडाटा नौकरी');
    add('/calculators','All calculators','सभी कैलकुलेटर','calculator calculations tools packaging गणना');
    add('/downloads','Downloads','डाउनलोड','SOP excel template checklist guide work instructions formats documents एसओपी चेकलिस्ट फॉर्मेट');
    add('/blog','Industry Blogs','इंडस्ट्री ब्लॉग्स','articles guides learn लेख पढ़ें');
    add('/youtube','Industry Vlogs','इंडस्ट्री व्लॉग्स','youtube videos VKSTechPro videos यूट्यूब वीडियो');
    add('/apps','Apps & Productivity Tools','काम के ऐप्स और टूल्स','software applications');
    add('/industry','Industrial Tools & Consulting','इंडस्ट्री के टूल्स और सलाह','industry solutions plant manufacturing packaging production tools प्लांट उत्पादन पैकेजिंग इंडस्ट्री सॉल्यूशंस');
    add('/learn','Learn & Grow','सीखें और आगे बढ़ें','learn with Mentor free guides ai excel courses career Mentor के साथ सीखें सीखना गाइड मुफ़्त मेंटर');
    add('/consulting','Plant consulting','प्लांट कंसल्टिंग','kpi process dashboard reporting automation projects consultancy excel सुधार रिपोर्ट');
    add('/consulting#audit','Free plant audit','मुफ़्त प्लांट ऑडिट','audit free consultation help');
    add('/consulting?service=tools#audit','Request a custom tool','कस्टम टूल बनवाएँ','app software automation');
    add('https://packlink.vkstech.com/','PackLink','PackLink','job hiring openings career packaging jobs network नौकरी जॉब पैकलिंक');
    add('https://fitsutra.vkstech.com/','FitSutra','FitSutra','fitness workout exercise health फिटनेस कसरत');
    add('https://cashly.vkstech.com/','Cashly','Cashly','savings money expense finance budget खर्च बचत');
    add('/journey','Career Journey','करियर का सफ़र','vivek founder about photos biography career journey uflex jpfl gls विवेक फोटो अनुभव');
    add('#testimonials','Testimonials','लोगों की राय','review feedback experience अनुभव');
    add('/people','People','हमारे साथी','family team about परिवार');
    add('#contact','Contact VKS Tech','संपर्क करें','whatsapp phone email social enquiry call contact number नंबर संपर्क');
    add('/business-information','Business information','व्यवसाय की जानकारी','privacy payments terms policies refund गोपनीयता भुगतान');
    add('/downloads#sops','Plant SOPs','प्लांट की SOP','downloads procedure metalliser');
    add('/downloads#wis','Work instructions','काम के निर्देश','downloads wi work instruction');
    add('/downloads#formats','Checklists and formats','चेकलिस्ट और फ़ॉर्मैट','downloads production maintenance pm');
    add('/downloads#templates','Excel templates','Excel टेम्पलेट','reports excel downloads format shift');
    const calc = [
      ['film-roll-weight','Film roll weight','फ़िल्म रोल का वज़न','weight wajan vajan kg pet bopp cpp plastic roll ka wajan किलो भार'],
      ['gsm-to-micron','GSM to micron','GSM से माइक्रोन','gsm micron thickness density मोटाई जीएसएम'],
      ['met-capacity','Metalliser capacity','मेटलाइज़र क्षमता','metallizer production output'],
      ['min-manpower','Minimum manpower','न्यूनतम मैनपावर','labour workers manpower staffing staff श्रमिक कितने लोग'],
      ['roll-length','Roll length','रोल की लंबाई','length metres meter lambai मीटर लम्बाई'],
      ['roll-od','Roll outer diameter','रोल का बाहरी व्यास','od diameter core डायमीटर'],
      ['yield','Film yield','फ़िल्म यील्ड','area kg yield क्षेत्रफल'],
      ['machine-utilisation','Machine utilisation','मशीन का उपयोग','utilization downtime efficiency मशीन'],
      ['cost-sqm','Cost per square metre','प्रति वर्ग मीटर लागत','cost sqm price rate rupees कीमत'],
      ['met-conversion-cost','Metallising conversion cost','मेटलाइज़िंग का खर्च','cost metalizing aluminium rate'],
      ['converting-capacity','Converting plant capacity','कन्वर्टिंग प्लांट क्षमता','capacity converting lamination printing slitting']
    ];
    for (const [slug,en,hindi,tags] of calc) add('/calculators/'+slug,en,hindi,tags+' calculator calculation packaging कैलकुलेटर','Calculator');
    for (const link of document.querySelectorAll('.stories a')) {
      const title = link.querySelector('[data-hi]');
      add(link.getAttribute('href'),title.textContent,title.dataset.hi,'blog article लेख','Blog');
    }
    const video = (id,en,hindi,tags) => add('https://www.youtube.com/watch?v='+id,en,hindi,tags+' YouTube video vlog वीडियो व्लॉग','YouTube');
    video('iDqJBVffFmw','Why are chips packets shiny inside?','चिप्स का पैकेट अंदर से क्यों चमकता है?','vacuum metallization packaging chips packet');
    video('GmL6ejoMXoA','Why is a shiny roll put on hold?','चमक एक जैसी, फिर रोल HOLD क्यों?','WVTR OTR optical density metallization');
    video('984JBJdqxAw','ManPower demo in English','ManPower डेमो अंग्रेज़ी में','man power app english shift roster');
    video('NeCmAQQWzz0','ManPower demo in Hindi','ManPower डेमो हिन्दी में','shift roster app hindi शिफ्ट मैनपावर');
    let selected = -1;
    function close() {
      box.hidden = true;
      finder.setAttribute('aria-expanded','false');
      finder.removeAttribute('aria-activedescendant');
      selected = -1;
    }
    function show() {
      const q = normalize(finder.value);
      let result = catalogue.filter(row => matches(q,row.index));
      if (q) result.sort((a,b) => Number(b.index.startsWith(q))-Number(a.index.startsWith(q)));
      box.replaceChildren();
      selected = -1;
      finder.removeAttribute('aria-activedescendant');
      result.slice(0,12).forEach((row,i) => {
        const a = document.createElement('a');
        a.href = row.url;
        a.id = 'hit-'+i;
        a.setAttribute('role','option');
        a.setAttribute('aria-selected','false');
        a.textContent = local(row.en,row.hindi);
        const kind = document.createElement('small');
        kind.textContent = (row.kind==='Calculator' ? local('Calculator','कैलकुलेटर') : row.kind)+' →';
        a.append(kind);
        box.append(a);
      });
      if (!result.length) {
        const msg = document.createElement('div');
        msg.textContent = local('No results. Try “roll weight”, “shift” or “Excel”.','कोई नतीजा नहीं मिला। “रोल”, “शिफ़्ट” या “Excel” आज़माएँ।');
        msg.setAttribute('role','status');
        box.append(msg);
      }
      box.hidden = false;
      finder.setAttribute('aria-expanded','true');
    }
    finder.onfocus = finder.oninput = finder.onclick = show;
    finder.onkeydown = event => {
      if (event.key === 'Escape' && !box.hidden) { event.preventDefault(); close(); }
      if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
      event.preventDefault();
      if (box.hidden) show();
      const links = box.querySelectorAll('a');
      if (!links.length) return;
      if (selected>=0) links[selected].setAttribute('aria-selected','false');
      if (selected===-1 && event.key==='ArrowUp') selected=0;
      selected = (selected + (event.key==='ArrowDown'?1:-1) + links.length)%links.length;
      const item=links[selected];
      item.setAttribute('aria-selected','true');
      finder.setAttribute('aria-activedescendant',item.id);
      item.scrollIntoView({block:'nearest'});
    };
    finder.form.onsubmit = event => {
      event.preventDefault();
      if (box.hidden || !normalize(finder.value)) { finder.focus(); show(); return; }
      box.querySelectorAll('a')[Math.max(selected,0)]?.click();
    };
    box.onclick = close;
    for (const type of ['click','focusin']) document.addEventListener(type,e => { if (!finder.form.contains(e.target)) close(); });
    // Only public titles and slugs are added to the local search index.
    document.addEventListener('DOMContentLoaded',async () => {
      try {
        if (typeof sb==='undefined' || !sb) return;
        const {data} = await sb.from('blogs').select('title,slug').eq('published',true).order('created_at',{ascending:false}).limit(500);
        for (const {title,slug} of data||[]) {
          if (!title || !/^[a-z0-9-]+$/i.test(slug || '')) continue;
          const [en,hindi] = title.split('|').map(s=>s.trim());
          add('/blog/'+slug,en,hindi||en,'blog article लेख '+slug,'Blog');
        }
        if (!box.hidden && selected===-1 && document.activeElement===finder) show();
      } catch {} // Curated links remain available offline.
    });
  } else if (finder) {
    const entries = [...document.querySelectorAll('[data-key]')].map(el=>[el,normalize([el.textContent,el.dataset.key,...[...el.querySelectorAll('[data-hi]')].map(s=>s.dataset.hi)].join(' '))]);
    const filter = () => {
      const q = normalize(finder.value);
      let n=0;
      entries.forEach(([el,index])=>{ el.hidden=!matches(q,index); if(!el.hidden) n++; });
      $('#more').hidden = !!q;
      $('#count').hidden = !q;
      $('#count').textContent = n ? local(n+' result'+(n===1?'':'s'),n+' नतीजे') : local('No app found. Try “shift”, “resume” or “Mentor”.','ऐप नहीं मिला। “शिफ़्ट”, “रिज़्यूमे” या “Mentor” आज़माएँ।');
    };
    finder.oninput=filter;
    finder.form.onsubmit=e=>{e.preventDefault();filter();};
    document.addEventListener('vkslanguage',filter);
  }
  // Keep previous inbound section links working after the homepage reorganisation.
  function deepLink() {
    if (!box) return;
    const hash=location.hash.slice(1);
    const routes={about:'/journey',people:'/people','what-i-offer':'/offer','business-model':'/business-information',connect:'#contact',highlights:'#career-journey','mini-case':'/consulting'};
    if (Object.hasOwn(routes,hash)) location.replace(routes[hash]);
    else if (/^calc-[a-z0-9-]+$/.test(hash)) location.replace('/calculators#'+hash);
    else if (/^blog-[a-z0-9-]+$/.test(hash)) location.replace('/blog/'+hash.slice(5));
  }
  deepLink();
  window.addEventListener('hashchange',deepLink);
  const viewer=$('#viewer');
  if(viewer) {
    viewer.querySelector('button').onclick=()=>viewer.close();
    viewer.onclick=e=>{ if (e.target===viewer) viewer.close(); };
    document.querySelectorAll('.gallery').forEach(async gallery=>{
      const folder='/career-journey/'+gallery.dataset.folder+'/';
      try {
        const list = await (await fetch(folder+'manifest.json')).json();
        list.forEach((file,i)=>{
          if (!/^[\w.-]+\.(?:webp|jpe?g|png)$/i.test(file)) return;
          const a=document.createElement('a'), img=new Image();
          a.href=img.src=folder+file;
          img.alt=gallery.dataset.name+' · '+(i+1);
          img.loading='lazy';
          img.onerror=()=>a.remove();
          a.append(img);
          a.onclick=e=>{
            if (!viewer.showModal) return;
            e.preventDefault();
            const full=viewer.querySelector('img');
            full.src=img.src;
            full.alt=img.alt;
            viewer.showModal();
          };
          gallery.append(a);
        });
      } catch {}
    });
  }
  // Testimonial markup is part of the page. Without JS the full list stays readable.
  const voices = $('#voices');
  if (voices) {
    const cards = Array.from(voices.querySelectorAll('.voice'));
    const controls = $('#voice-nav');
    const counter = $('#voice-position');
    const all = $('#voice-all');
    const dialog = $('#voice-dialog');
    let current = 0;
    // Keep the name and initials visible even if an individual image fails.
    function useInitials(event) {
      if (event.target.matches('.voice-photo img')) event.target.hidden = true;
    }
    voices.addEventListener('error', useInitials, true);
    for (const photo of voices.querySelectorAll('.voice-photo img')) {
      if (photo.complete && !photo.naturalWidth) photo.hidden = true;
    }
    if (cards.length > 1) {
      function select(index) {
        current = (index + cards.length) % cards.length;
        cards.forEach((card, i) => card.classList.toggle('active', i === current));
        counter.textContent = (current + 1) + ' / ' + cards.length;
      }
      select(0);
      voices.classList.add('paged');
      controls.hidden = false;
      $('#voice-prev').onclick = () => select(current - 1);
      $('#voice-next').onclick = () => select(current + 1);
      controls.onkeydown = e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        select(current + (e.key === 'ArrowLeft' ? -1 : 1));
      };
      let start;
      voices.addEventListener('touchstart', e => {
        start = e.touches.length === 1 ? e.touches[0] : null;
      }, {passive:true});
      voices.addEventListener('touchend', e => {
        if (!start || e.touches.length) return;
        const dx = e.changedTouches[0].clientX - start.clientX;
        const dy = e.changedTouches[0].clientY - start.clientY;
        start = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > 2 * Math.abs(dy)) select(current + (dx < 0 ? 1 : -1));
      }, {passive:true});
      if (dialog?.showModal) {
        const grid = dialog.querySelector('.voice-grid');
        grid.addEventListener('error', useInitials, true);
        all.hidden = false;
        all.onclick = () => {
          grid.replaceChildren(...cards.map(card => card.cloneNode(true)));
          dialog.showModal();
          dialog.scrollTop = 0;
        };
        dialog.addEventListener('close', () => grid.replaceChildren());
      }
    }
  }
  const form=$('#updates');
  form.onsubmit=async e=>{
    e.preventDefault();
    const name=$('#nlName').value.trim(),email=$('#nlEmail').value.trim().toLowerCase();
    const button=form.querySelector('button');
    if (!name || $('#nlHp').value || button.disabled) return;
    button.disabled=true;
    try {
      const {error}=await sb.from('subscribers').insert([{name,email,source:'homepage'}]);
      if (error && error.code!=='23505') throw error;
      $('#nlMsg').textContent=local('Thank you. You’re subscribed.','धन्यवाद। आपकी सदस्यता शुरू हो गई है।');
      form.reset();
    } catch {
      $('#nlMsg').textContent=local('Could not subscribe. Please try again later.','सदस्यता नहीं हो पाई। थोड़ी देर बाद दोबारा कोशिश करें।');
    } finally { button.disabled=false; }
  };
})();
