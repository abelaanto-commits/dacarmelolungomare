'use strict';
const cfg=window.LUNGOMARE, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'it', activeCategory=0;
const tr=o=>typeof o==='string'?o:(o?.[lang]??o?.it??'');
function el(tag,txt){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n}
const isCroc=cfg.venue==='crocifisso'; const venueName=isCroc?'Da Carmelo al Crocifisso':'Da Carmelo al Lungomare'; const phone=isCroc?'+39 0931 138 5898':'+39 0931 138 0163'; const booking=cfg.booking;
const privacyNotice=$('#booking-privacy');
const privacyReady=booking.privacyPublished === true && !!privacyNotice;
const bookingReady=booking.enabled && /^https:\/\//.test(booking.endpoint) && privacyReady && booking.times.length>0 && booking.guests.length>0;
function renderMenu() {
  const tabs = $('#menu-tabs');
  const items = $('#menu-items');
  const note = $('#menu-extra');
  tabs.replaceChildren();
  items.replaceChildren();

  const category = cfg.menu[activeCategory];
  $('#menu-empty').hidden = !!category;
  $('#menu-data').hidden = !category;
  if (!category) return;

  cfg.menu.forEach((group, index) => {
    const button = el('button', tr(group.name));
    button.type = 'button';
    button.setAttribute('aria-pressed', String(index === activeCategory));
    button.setAttribute('aria-controls', 'menu-items');
    button.onclick = () => {
      activeCategory = index;
      renderMenu();
      tabs.children[index]?.focus();
    };
    tabs.append(button);
  });

  note.textContent = tr(category.note);
  note.hidden = !note.textContent;
  items.setAttribute('aria-label', tr(category.name));

  for (const item of category.items) {
    const row = el('article');
    row.className = 'menu-item';
    const heading = el('header');
    heading.append(el('h3', tr(item.name)), el('span', item.price));
    row.append(heading);
    const description = tr(item.description);
    if (description) row.append(el('p', description));
    if (item.allergens?.length) {
      const label = lang === 'it' ? 'Allergeni' : 'Allergens';
      const allergenText = el('p', `${label}: ${item.allergens.join(', ')}`);
      allergenText.className = 'menu-allergen-codes';
      row.append(allergenText);
    }
    items.append(row);
  }
}
function renderGallery(){const grid=$('#gallery-grid');grid.replaceChildren();grid.hidden=!cfg.gallery.length;$('#gallery-empty').hidden=!!cfg.gallery.length;for(const item of cfg.gallery){const b=el('button');b.type='button';const img=el('img');img.src=item.src;img.alt=tr(item.alt);img.loading='lazy';b.append(img);b.setAttribute('aria-label',img.alt);b.onclick=()=>{const d=$('#lightbox');$('#lightbox-image').src=img.src;$('#lightbox-image').alt=img.alt;d.showModal()};grid.append(b)}}
function setLanguage(l){lang=l;document.documentElement.lang=l;$$('[data-it][data-en]').forEach(n=>n.textContent=n.dataset[l]);$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));document.title=venueName+(l==='it'?' | Ortigia, Siracusa':' | Ortigia, Syracuse'); $$('[data-page]').forEach(a=>{const parts=a.dataset.page.split('#');a.href=parts[0]+(l==='en'?'?lang=en':'')+(parts[1]?'#'+parts[1]:'')});$('.hamburger').setAttribute('aria-label',l==='it'?'Menu di navigazione':'Navigation menu');$('#close-lightbox').setAttribute('aria-label',l==='it'?'Chiudi':'Close');$('#nav').setAttribute('aria-label',l==='it'?'Navigazione':'Navigation');$('#menu-tabs').setAttribute('aria-label',l==='it'?'Categorie menù':'Menu categories');$('#hours').hidden=!cfg.hours;$('#hours-pending').hidden=!!cfg.hours;if(cfg.hours){$('#hours').textContent=tr(cfg.hours)}renderMenu();renderGallery();$('#form-status').textContent='';try{const u=new URL(location.href);if(l==='en')u.searchParams.set('lang','en');else u.searchParams.delete('lang');history.replaceState(null,'',u)}catch(e){}}
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));

if(cfg.video){const m=$('#hero-media'),v=el('video');v.src=cfg.video;v.poster=cfg.poster||'';v.preload='metadata';v.autoplay=true;v.muted=true;v.loop=true;v.playsInline=true;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){m.classList.add('has-video');$('.hero').classList.add('video-active');m.append(v);v.addEventListener('error',()=>{m.classList.remove('has-video');$('.hero').classList.remove('video-active');v.remove()})}}
const hamb=$('.hamburger'),nav=$('#nav');function closeNav(){nav.classList.remove('open');hamb.setAttribute('aria-expanded','false')}hamb.addEventListener('click',()=>{const on=nav.classList.toggle('open');hamb.setAttribute('aria-expanded',String(on))});$$('#nav a').forEach(a=>a.addEventListener('click',closeNav));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
function scrollUpdate(){const top=window.scrollY, max=document.documentElement.scrollHeight-innerHeight;$('#header').classList.toggle('compact',top>65);const r=$('#prenota').getBoundingClientRect();$('.mobile-book').classList.toggle('on-book',r.top<innerHeight*.65&&r.bottom>innerHeight*.2)}let pending=false;addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{scrollUpdate();pending=false})}},{passive:true});addEventListener('resize',scrollUpdate);
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');obs.unobserve(e.target)}}),{threshold:.1});document.documentElement.classList.add('js');$$('.reveal').forEach(n=>obs.observe(n))}
// The map is embedded directly in the page; no click is required.
$('#close-lightbox').addEventListener('click',()=>$('#lightbox').close());$('#lightbox').addEventListener('click',e=>{if(e.target===$('#lightbox'))$('#lightbox').close()});
const form=$('#booking-form');
$('#gallery-demo').hidden=!cfg.demoGallery;
$('#booking-demo').hidden=bookingReady;$('#booking-confirmation').hidden=!bookingReady;$('#booking-offline').hidden=true;form.hidden=false;form.querySelectorAll('input,select,textarea,button').forEach(el=>el.disabled=!bookingReady);$('#booking-call').hidden=bookingReady;if(privacyNotice)privacyNotice.hidden=!privacyReady;
const date=form.elements.booking_date;date.min=[new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Rome'}),booking.openingDate].sort().at(-1);
for(const [name,values] of [['booking_time',booking.times],['guests',booking.guests]])for(const value of values){const opt=el('option',String(value));opt.value=value;form.elements[name].append(opt)}
let requestId='';
form.addEventListener('input',()=>{requestId=''});
form.addEventListener('submit',async e=>{e.preventDefault();const status=$('#form-status'),button=form.querySelector('button[type=submit]');if(!bookingReady){status.textContent=lang==='it'?'Prenota telefonicamente al '+phone+'.':'Please book by phone at '+phone+'.';return;}button.disabled=true;status.textContent=lang==='it'?'Invio in corso…':'Sending…';requestId=requestId||crypto.randomUUID();const payload=new URLSearchParams(new FormData(form));payload.set('request_id',requestId);payload.set('action','create_lungomare_public');try{const res=await fetch(booking.endpoint,{method:'POST',body:payload,redirect:'follow',credentials:'omit'});if(!res.ok)throw Error('HTTP');const data=await res.json();if(data.ok!==true){status.textContent=lang==='it'?'Richiesta non accettata. Controlla i dati o chiama il locale.':'Request not accepted. Check your details or call the venue.';return;}status.textContent=lang==='it'?'Richiesta ricevuta. Attendi la conferma del locale.':'Request received. Please wait for confirmation from the venue.';form.reset();requestId=''}catch(err){status.textContent=lang==='it'?'Ricezione non verificabile. Chiama il locale prima di riprovare.':'Receipt could not be verified. Please call before trying again.'}finally{button.disabled=false}});
setLanguage(lang);scrollUpdate();
