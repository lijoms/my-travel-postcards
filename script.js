/* My Travel Postcards · plain JavaScript, no build step or network required. */
'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const STORAGE_KEY = 'my-travel-postcards-v1';
  const THEMES = {
    terracotta: ['#b94b35', '#fff0d0'], ocean: ['#41687b', '#f6edd7'],
    olive: ['#68734d', '#f5ebca'], rose: ['#bd7c89', '#402e29'], sun: ['#dab446', '#493b2c']
  };
  const SAMPLES = [
  {
    "id": "sample-manila",
    "city": "Manila",
    "country": "Philippines",
    "date": "2025-01-12",
    "title": "manila mornings",
    "memory": "from the airport,the city greets me with sunlight and roads of interwoven lives.",
    "theme": "terracotta",
    "art": "japan",
    "photo": "assets/manila.jpg",
    "sample": true
  },
  {
    "id": "sample-boracay",
    "city": "Boracay",
    "country": "Philippines",
    "date": "2025-02-16",
    "title": "before we set sail",
    "memory": "the summer after highschool,the sun sets before sail, and we knew that these memories were anything but permanent.",
    "theme": "sun",
    "art": "portugal",
    "photo": "assets/boracay.jpg",
    "sample": true
  },
  {
    "id": "sample-singapore",
    "city": "Singapore",
    "country": "Singapore",
    "date": "2025-03-08",
    "title": "beneath the leaves",
    "memory": "observing reality lets your imagination run free. love and nature are more related than we think.",
    "theme": "olive",
    "art": "morocco",
    "photo": "assets/singapore.jpg",
    "sample": true
  },
  {
    "id": "sample-dubai",
    "city": "Dubai",
    "country": "United Arab Emirates",
    "date": "2025-04-04",
    "title": "behind the glass",
    "memory": "on our own streams of life, we see perspectives through glass and water.",
    "theme": "ocean",
    "art": "iceland",
    "photo": "assets/dubai.jpg",
    "sample": true
  },
  {
    "id": "sample-alicante",
    "city": "Alicante",
    "country": "Spain",
    "date": "2025-05-21",
    "title": "at the bus stop",
    "memory": "on a drive around the city, we witnessed the other ways people find their way around it.",
    "theme": "sun",
    "art": "italy",
    "photo": "assets/alicante.JPG",
    "sample": true
  },
  {
    "id": "sample-madrid",
    "city": "Madrid",
    "country": "Spain",
    "date": "2025-05-24",
    "title": "city walks",
    "memory": "different walks of life along the bustling streets of gran via.",
    "theme": "olive",
    "art": "portugal",
    "photo": "assets/madrid.jpg",
    "sample": true
  },
  {
    "id": "sample-interlaken",
    "city": "Interlaken",
    "country": "Switzerland",
    "date": "2025-06-11",
    "title": "under the tree",
    "memory": "capturing a timeless memory, the real view can be watching others witness it.",
    "theme": "olive",
    "art": "japan",
    "photo": "assets/interlaken.jpg",
    "sample": true
  },
  {
    "id": "sample-paris",
    "city": "Paris",
    "country": "France",
    "date": "2025-06-15",
    "title": "lost track of time",
    "memory": "museums are my happy place, they are where i feel like time does not really pass.",
    "theme": "ocean",
    "art": "france",
    "photo": "assets/paris.jpg",
    "sample": true
  },
  {
    "id": "sample-zermatt",
    "city": "Zermatt",
    "country": "Switzerland",
    "date": "2024-12-20",
    "title": "a cold afternoon",
    "memory": "the freezing snowy weather meets the warmth of love and life.",
    "theme": "rose",
    "art": "morocco",
    "photo": "assets/zermatt.jpg",
    "sample": true
  },
  {
    "id": "sample-bucharest",
    "city": "Bucharest",
    "country": "Romania",
    "date": "2026-07-14",
    "title": "a romanian passed her driving exam",
    "memory": "she had 4 panic attacks and threw up, but got a license second try. success!",
    "theme": "rose",
    "art": "portugal",
    "photo": "assets/bucharest.jpg",
    "sample": true
  }
];
  const extraCountries = [
    ['Singapore',1.35,103.82,'Asia'],['Maldives',3.2,73.22,'Asia'],['Malta',35.94,14.38,'Europe'],['Andorra',42.55,1.6,'Europe'],['Monaco',43.74,7.42,'Europe'],['Liechtenstein',47.17,9.55,'Europe'],['San Marino',43.94,12.46,'Europe'],['Vatican City',41.9,12.45,'Europe'],['Bahrain',26.07,50.55,'Asia'],['Barbados',13.19,-59.54,'North America'],['Grenada',12.12,-61.68,'North America'],['Saint Lucia',13.91,-60.98,'North America'],['Antigua and Barbuda',17.06,-61.8,'North America'],['Dominica',15.41,-61.37,'North America'],['Saint Kitts and Nevis',17.33,-62.75,'North America'],['Saint Vincent and the Grenadines',13.25,-61.2,'North America'],['Seychelles',-4.68,55.49,'Africa'],['Mauritius',-20.35,57.55,'Africa'],['Comoros',-11.88,43.87,'Africa'],['Cabo Verde',16.54,-23.04,'Africa'],['São Tomé and Príncipe',.19,6.61,'Africa'],['Samoa',-13.76,-172.1,'Oceania'],['Tonga',-21.18,-175.2,'Oceania'],['Kiribati',1.87,-157.4,'Oceania'],['Tuvalu',-8.52,179.2,'Oceania'],['Nauru',-.52,166.93,'Oceania'],['Palau',7.51,134.58,'Oceania'],['Marshall Islands',7.13,171.18,'Oceania'],['Micronesia',6.89,158.22,'Oceania'],['Cook Islands',-21.24,-159.77,'Oceania'],['Niue',-19.05,-169.86,'Oceania'],['Antarctica',-78,0,'Antarctica']
  ];
  const countries = [...window.COUNTRIES];
  for (const [name,lat,lon,continent] of extraCountries) if (!countries.some(c => c.name === name)) countries.push({name,lat,lon,continent});
  countries.sort((a,b) => a.name.localeCompare(b.name));
  const countryByName = new Map(countries.map(c => [c.name,c]));
  let entries, storageAvailable = true, loadWarning = '';
  function isEntry(e) {
    return e && typeof e.id === 'string' && countryByName.has(e.country) && typeof e.city === 'string' &&
      typeof e.title === 'string' && typeof e.memory === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && e.theme in THEMES &&
      (!e.photo || (typeof e.photo === 'string' && /^(assets\/[a-z]+\.jpg|data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+)$/.test(e.photo)));
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) entries = structuredClone(SAMPLES);
    else {
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || !parsed.every(isEntry)) throw new Error('invalid-data');
      const hasOldSamples=parsed.some(e=>e.sample&&!SAMPLES.some(sample=>sample.id===e.id));
      entries=hasOldSamples?[...parsed.filter(e=>!e.sample),...structuredClone(SAMPLES)]:parsed;
    }
  } catch (error) {
    entries = structuredClone(SAMPLES);
    // Preserve any unreadable stored journal rather than silently overwriting it.
    storageAvailable = false;
    loadWarning = 'Browser storage is unavailable or contains unreadable data. Export your postcards before leaving.';
  }
  let activeFilter='All', query='', editingPhoto='', photoBusy=false, uploadVersion=0, heroIndex=0, toastTimer;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let motionPaused = reducedMotion.matches;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const dateLabel = (date, full=false) => new Intl.DateTimeFormat('en-GB', {month:full?'long':'short', ...(full?{day:'numeric'}:{}),year:'numeric'}).format(new Date(date+'T12:00:00'));
  function toast(message) {
    clearTimeout(toastTimer); $('#toast').textContent=message; $('#toast').hidden=false;
    toastTimer=setTimeout(() => {$('#toast').hidden=true;},5000);
  }
  function persist(next) {
    if (!storageAvailable) { toast('Browser storage is unavailable. Your changes last for this session; export a backup.'); entries=next; return true; }
    try {localStorage.setItem(STORAGE_KEY,JSON.stringify(next));entries=next;return true;}
    catch {return false;}
  }
  function art(entry) {
    const variant = ['japan','italy','portugal','france','morocco','iceland'].includes(entry.art) ? entry.art : 'custom';
    const [bg,ink] = THEMES[entry.theme] || THEMES.terracotta;
    const displayName = entry.city;
    return `<div class="card-art art-${variant} ${entry.photo?'has-photo':'no-photo'}" style="--card-bg:${bg};--card-ink:${ink}">
      ${entry.photo?`<img class="art-photo" src="${esc(entry.photo)}" alt="" loading="lazy">`:''}<div class="art-shade"></div>
      <div class="art-top"><span>GREETINGS FROM</span><span>${esc(entry.country.toUpperCase())}</span></div>
      <div class="art-name ${displayName.length>14?'long-name':''}" ${variant!=='custom'?`style="font-size:${Math.min(28,140/displayName.length).toFixed(2)}cqw"`:''}>${esc(displayName)}</div>
      <span class="art-star" aria-hidden="true"><svg class="star-icon" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 5v90M5 50h90M18 18l64 64M18 82l64-64"/></svg></span><span class="art-stamp" aria-hidden="true"><svg class="plane-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-6 20-4-9-10-4 20-7Z"/><path d="m12 13 10-11"/></svg><small>AIR MAIL</small></span>
      <div class="art-subtitle">${esc(entry.title || 'Wish you were here.')}<small>${esc(entry.country)} · ${esc(entry.date ? dateLabel(entry.date) : 'a memory in the making')}</small></div></div>`;
  }
  function wallItem(entry) {
    return `<article class="postcard-item"><button class="postcard-button" data-entry="${esc(entry.id)}" aria-label="Open postcard from ${esc(entry.city)}, ${esc(entry.country)}">${art(entry)}</button><div class="postcard-caption"><strong>${esc(entry.city)}${entry.city===entry.country?'':', '+esc(entry.country)}</strong><span>${esc(dateLabel(entry.date))}</span></div>${entry.sample?'<span class="sample-label">SAMPLE MEMORY</span>':''}</article>`;
  }
  function renderCollection() {
    const filtered = entries.filter(e => (activeFilter==='All'||countryByName.get(e.country)?.continent===activeFilter) && `${e.country} ${e.city} ${e.title} ${e.memory}`.toLowerCase().includes(query));
    $('#postcard-wall').innerHTML = filtered.map(wallItem).join('');
    $('#empty-state').hidden = filtered.length>0;
    $('#all-count').textContent=entries.length;$('#nav-count').textContent=String(entries.length).padStart(2,'0');
    $('#country-count').textContent=new Set(entries.map(e=>e.country)).size;
    $('#memory-count').textContent=entries.length;
  }
  function updateAll() {renderCollection();renderMap();}
  function setView(view) {
    $('#scrapbook-view').hidden=view!=='scrapbook';$('#map-view').hidden=view!=='map';
    $$('.nav-link').forEach(b=>{const selected=b.dataset.view===view;b.classList.toggle('active',selected);if(selected)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    if(view==='map') renderMap();
    window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'});
  }
  $$('.nav-link[data-view]').forEach(button=>button.addEventListener('click',()=>setView(button.dataset.view)));
  $('.brand').addEventListener('click',()=>setView('scrapbook'));
  $$('.filter').forEach(button=>button.addEventListener('click',()=>{
    activeFilter=button.dataset.filter;$('#more-regions').value='';
    $$('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderCollection();
  }));
  $('#more-regions').addEventListener('change',event=>{
    activeFilter=event.target.value||'All';
    $$('.filter').forEach(b=>{const selected=b.dataset.filter===activeFilter;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});renderCollection();
  });
  $('#search').addEventListener('input',event=>{query=event.target.value.trim().toLowerCase();renderCollection();});

  // Self-contained equirectangular world map. Coordinates match the country pins.
  const point = ([lon,lat]) => [(lon+180)*1000/360,(90-lat)*500/180];
  function polygonPath(rings) {
    return rings.map(ring=>ring.map((coordinate,index)=>{const [x,y]=point(coordinate);return `${index?'L':'M'}${x.toFixed(1)},${y.toFixed(1)}`;}).join('')+'Z').join('');
  }
  function renderMap() {
    const visited = new Set(entries.map(e=>e.country));
    const paths = window.WORLD.features.map(f=>{
      const polygons=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
      return `<path class="country-shape ${visited.has(f.properties.name)?'visited':''}" d="${polygons.map(polygonPath).join('')}"/>`;
    }).join('');
    const pins = [...visited].map(name=>{
      const c=countryByName.get(name);if(!c)return '';
      const [x,y]=point([c.lon,c.lat]);const count=entries.filter(e=>e.country===name).length;
      return `<g class="map-pin" tabindex="0" role="button" aria-label="${esc(name)}, ${count} postcard${count===1?'':'s'}" data-country="${esc(name)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><title>${esc(name)} · ${count} postcard${count===1?'':'s'}</title><circle r="6"/><path d="M0 5v9" stroke="#a9402b" stroke-width="2"/></g>`;
    }).join('');
    $('#world-map').innerHTML=`<svg viewBox="0 0 1000 500" role="group" aria-label="World map of your logged countries"><title>Your travel map. Select a country pin to read its postcards.</title>${paths}${pins}</svg>`;
    const previouslySelected = $('#map-results').dataset.country;
    showMapResults(previouslySelected && visited.has(previouslySelected)?previouslySelected:'');
  }
  function showMapResults(country) {
    $('#map-results').dataset.country=country;
    const selected=country?entries.filter(e=>e.country===country):entries.slice(0,3);
    $('#map-results').innerHTML=`<div class="map-results-heading"><h2>${country?esc(country):'Stories behind the pins'}</h2>${country?'<button class="text-button" id="clear-map-country">Show recent memories <svg class="inline-icon arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></button>':''}</div><div class="postcard-wall">${selected.map(wallItem).join('')}</div>${!entries.length?'<p>Your world is waiting. Add your first postcard to drop a pin.</p>':''}`;
    $('#clear-map-country')?.addEventListener('click',()=>showMapResults(''));
  }
  $('#world-map').addEventListener('click',event=>{const pin=event.target.closest('[data-country]');if(pin)showMapResults(pin.dataset.country);});
  $('#world-map').addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){const pin=event.target.closest('[data-country]');if(pin){event.preventDefault();showMapResults(pin.dataset.country);}}});

  // Postcard editor and live preview.
  $('#country').insertAdjacentHTML('beforeend',countries.map(c=>`<option value="${esc(c.name)}">${esc(c.name)}</option>`).join(''));
  const today = new Date(); today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
  $('#trip-date').max=today.toISOString().slice(0,10);
  function formEntry() {
    return {id:$('#entry-id').value,country:$('#country').value||'Somewhere wonderful',city:$('#city').value.trim()||'YOUR NEXT ADVENTURE',date:$('#trip-date').value,title:$('#entry-title').value.trim()||'Wish you were here.',memory:$('#memory').value.trim(),theme:$('input[name="theme"]:checked').value,photo:editingPhoto,art:'custom'};
  }
  function preview() {$('#live-preview').innerHTML=art(formEntry());}
  function openEditor(entry=null) {
    $('#postcard-form').reset();uploadVersion++;editingPhoto=entry?.photo||'';photoBusy=false;
    $('#entry-id').value=entry?.id||'';$('#country').value=entry?.country||'';$('#city').value=entry?.city||'';$('#trip-date').value=entry?.date||'';$('#entry-title').value=entry?.title||'';$('#memory').value=entry?.memory||'';
    $(`input[name="theme"][value="${entry?.theme||'terracotta'}"]`).checked=true;
    $('#remove-photo').hidden=!editingPhoto;$('#form-error').hidden=true;
    $('#editor-title').innerHTML=entry?'edit postcard.':'new postcard.';
    $('.save-button').innerHTML=entry?'Save my changes <span><svg class="inline-icon arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span>':'Save my postcard <span><svg class="inline-icon arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></span>';
    preview();$('#editor').showModal();
  }
  $$('[data-new]').forEach(button=>button.addEventListener('click',()=>openEditor()));
  $$('[data-close]').forEach(button=>button.addEventListener('click',()=>$('#'+button.dataset.close).close()));
  $$('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}}));
  $('#postcard-form').addEventListener('input',preview);
  $('#remove-photo').addEventListener('click',()=>{uploadVersion++;photoBusy=false;editingPhoto='';$('#photo').value='';$('#remove-photo').hidden=true;preview();});
  function formError(message){$('#form-error').textContent=message;$('#form-error').hidden=false;}
  $('#photo').addEventListener('change',async event=>{
    const file=event.target.files[0];if(!file)return;
    const version=++uploadVersion;
    $('#form-error').hidden=true;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024){formError('Choose a JPG, PNG or WebP photo smaller than 10 MB.');event.target.value='';return;}
    photoBusy=true;
    try {
      const bitmap=await createImageBitmap(file);const canvas=document.createElement('canvas');
      const scale=Math.min(1,1000/Math.max(bitmap.width,bitmap.height));canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
      canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
      if(version!==uploadVersion)return;
      editingPhoto=canvas.toDataURL('image/jpeg',.78);$('#remove-photo').hidden=false;preview();
    } catch {if(version===uploadVersion)formError('This photo could not be read. Please try another one.');}
    finally {if(version===uploadVersion)photoBusy=false;}
  });
  $('#postcard-form').addEventListener('submit',event=>{
    event.preventDefault();$('#form-error').hidden=true;
    if(photoBusy){formError('Your photo is still being prepared. Try saving in a moment.');return;}
    const entry=formEntry();
    if(!countryByName.has(entry.country)||!$('#city').value.trim()||!entry.memory){formError('Add a country, a place, and a memory before sending this postcard.');return;}
    if(!entry.date||entry.date>$('#trip-date').max){formError('Choose the date you visited, today or earlier.');return;}
    const previous=entries.find(e=>e.id===entry.id);
    if(previous){entry.art=previous.country===entry.country && previous.city===entry.city && previous.theme===entry.theme ? previous.art : 'custom';entry.sample=false;}else entry.id=window.crypto?.randomUUID?.()||`postcard-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const next=previous?entries.map(e=>e.id===entry.id?entry:e):[entry,...entries];
    if(!persist(next)){formError('Your browser storage is full. Try removing the photo, or export a backup and remove an older postcard.');return;}
    $('#editor').close();activeFilter='All';query='';$('#search').value='';$('#more-regions').value='';
    $$('.filter').forEach(b=>{const selected=b.dataset.filter==='All';b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
    updateAll();setView('scrapbook');$('#collection').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});
    toast(previous?'Changes saved.':'Postcard saved.');
  });

  function openDetail(id) {
    const entry=entries.find(e=>e.id===id);if(!entry)return;
    $('#detail-content').innerHTML=`<div class="detail-layout"><div>${art(entry)}</div><div class="postcard-back"><span class="detail-stamp" aria-hidden="true"><svg class="plane-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-6 20-4-9-10-4 20-7Z"/><path d="m12 13 10-11"/></svg></span><time datetime="${esc(entry.date)}">${esc(dateLabel(entry.date,true))}</time><h2 id="detail-title">${esc(entry.title)}</h2><p class="detail-location">${esc(entry.city)} · ${esc(entry.country)}</p>${entry.sample?'<span class="sample-label">A SAMPLE MEMORY TO GET YOU STARTED</span>':''}<div class="memory-message">${esc(entry.memory)}</div><div class="detail-actions"><button class="text-button" id="edit-entry">Edit postcard <svg class="inline-icon arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg></button><button class="text-button danger" id="delete-entry">Remove postcard</button></div><div id="delete-confirm" class="delete-confirm" hidden><div>Remove this postcard and its memory?</div><button id="confirm-delete" class="danger">Yes, remove it</button><button id="cancel-delete">Keep it</button><p id="delete-error" class="error" hidden></p></div></div></div>`;
    $('#edit-entry').addEventListener('click',()=>{$('#detail').close();openEditor(entry);});
    $('#delete-entry').addEventListener('click',()=>{$('#delete-confirm').hidden=false;$('#confirm-delete').focus();});
    $('#cancel-delete').addEventListener('click',()=>{$('#delete-confirm').hidden=true;$('#delete-entry').focus();});
    $('#confirm-delete').addEventListener('click',()=>{
      if(!persist(entries.filter(e=>e.id!==id))){$('#delete-error').textContent='The change could not be saved. Export a backup and try again.';$('#delete-error').hidden=false;return;}
      $('#detail').close();updateAll();toast('Postcard removed.');
    });
    $('#detail').showModal();
  }
  document.addEventListener('click',event=>{const card=event.target.closest('[data-entry]');if(card)openDetail(card.dataset.entry);});
  $('#export-data').addEventListener('click',()=>{
    const backup={app:'My Travel Postcards',version:1,exportedAt:new Date().toISOString(),postcards:entries};
    const url=URL.createObjectURL(new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='my-travel-postcards-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
    toast('Your postcard backup is ready. Keep it somewhere safe.');
  });
  const spreads = [
  {
    "country": "Philippines",
    "code": "MNL",
    "script": "Maynila",
    "red": "#bc3c2b",
    "blue": "#304a86",
    "green": "#738060",
    "pink": "#bb8c99",
    "note": "in traffic",
    "coord": "14°35′ N  120°59′ E",
    "city": "MANILA",
    "date": "12 JAN 2025",
    "photo": "manila",
    "ticket": "MANILA / PHOTO ARCHIVE",
    "price": "01"
  },
  {
    "country": "Philippines",
    "code": "BOR",
    "script": "paraw",
    "red": "#da5e35",
    "blue": "#3f777f",
    "green": "#788e63",
    "pink": "#e3b955",
    "note": "one last sail",
    "coord": "11°58′ N  121°55′ E",
    "city": "BORACAY",
    "date": "16 FEB 2025",
    "photo": "boracay",
    "ticket": "BORACAY / PHOTO ARCHIVE",
    "price": "02"
  },
  {
    "country": "Singapore",
    "code": "SGP",
    "script": "新加坡",
    "red": "#a83f37",
    "blue": "#315a5c",
    "green": "#3f6446",
    "pink": "#bf879a",
    "note": "under the leaves",
    "coord": "1°21′ N  103°49′ E",
    "city": "SINGAPORE",
    "date": "08 MAR 2025",
    "photo": "singapore",
    "ticket": "SINGAPORE / PHOTO ARCHIVE",
    "price": "03"
  },
  {
    "country": "United Arab Emirates",
    "code": "DXB",
    "script": "دبي",
    "red": "#b23f38",
    "blue": "#173f78",
    "green": "#4f7771",
    "pink": "#ad8bac",
    "note": "behind the glass",
    "coord": "25°12′ N  55°16′ E",
    "city": "DUBAI",
    "date": "04 APR 2025",
    "photo": "dubai",
    "ticket": "DUBAI / PHOTO ARCHIVE",
    "price": "04"
  },
  {
    "country": "Spain",
    "code": "ALC",
    "script": "Alacant",
    "red": "#b84b33",
    "blue": "#386e86",
    "green": "#7e8257",
    "pink": "#c9a264",
    "note": "at the bus stop",
    "coord": "38°20′ N  0°29′ W",
    "city": "ALICANTE",
    "date": "21 MAY 2025",
    "photo": "alicante",
    "ticket": "ALICANTE / PHOTO ARCHIVE",
    "price": "05"
  },
  {
    "country": "Spain",
    "code": "MAD",
    "script": "cine",
    "red": "#a44032",
    "blue": "#475f70",
    "green": "#7d8248",
    "pink": "#c9a24e",
    "note": "on the way to the cinema",
    "coord": "40°25′ N  3°42′ W",
    "city": "MADRID",
    "date": "24 MAY 2025",
    "photo": "madrid",
    "ticket": "MADRID / PHOTO ARCHIVE",
    "price": "06"
  },
  {
    "country": "Switzerland",
    "code": "INT",
    "script": "pause",
    "red": "#ab4a37",
    "blue": "#3d5e78",
    "green": "#61704e",
    "pink": "#ba9f9b",
    "note": "under the tree",
    "coord": "46°41′ N  7°52′ E",
    "city": "INTERLAKEN",
    "date": "11 JUN 2025",
    "photo": "interlaken",
    "ticket": "INTERLAKEN / PHOTO ARCHIVE",
    "price": "07"
  },
  {
    "country": "France",
    "code": "PAR",
    "script": "tic-tac",
    "red": "#aa3b33",
    "blue": "#3c4b77",
    "green": "#787550",
    "pink": "#bb939d",
    "note": "lost track of time",
    "coord": "48°51′ N  2°21′ E",
    "city": "PARIS",
    "date": "15 JUN 2025",
    "photo": "paris",
    "ticket": "PARIS / PHOTO ARCHIVE",
    "price": "08"
  },
  {
    "country": "Switzerland",
    "code": "ZER",
    "script": "Schnee",
    "red": "#b8392d",
    "blue": "#456d81",
    "green": "#526954",
    "pink": "#a9babe",
    "note": "a cold afternoon",
    "coord": "46°01′ N  7°45′ E",
    "city": "ZERMATT",
    "date": "20 DEC 2024",
    "photo": "zermatt",
    "ticket": "ZERMATT / PHOTO ARCHIVE",
    "price": "09"
  }
];
  function renderHero() {
    const p=spreads[heroIndex];
    const photo=window.POSTCARD_IMAGES?.['assets/'+p.photo+'.jpg'] || 'assets/'+p.photo+'.jpg';
    const mark=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M10 55C70 2 113 31 77 67S-8 87 18 45C34 17 58 16 80 26" fill="none" stroke="currentColor" stroke-width="3"/></svg>`;
    $('#book-spread').innerHTML=`<div class="book-page page-left">
      <div class="collage-bit bit-one"><img src="${photo}" alt=""/><span class="bit-coordinate">${p.coord}</span><span class="cut-letter">${esc(p.code[0])}</span></div>
      <div class="collage-bit bit-two"><div class="sun-print"></div><img src="${photo}" alt=""/><span class="pencil-note">${esc(p.note)}</span><span class="pasted-script">${esc(p.script)}</span></div>
      <div class="collage-bit bit-three"><img src="${photo}" alt=""/><span class="receipt"><b>${esc(p.ticket)}</b><span>FILED / ${esc(p.date)}</span><i class="barcode"></i><small>SAMPLE DATE</small></span><span class="grease-pencil">${mark}</span></div>
      <span class="folio">${String(heroIndex*2+1).padStart(2,'0')}</span>
    </div><div class="book-page page-right">
      <div class="collage-bit bit-four"><img src="${photo}" alt=""/><span class="color-chip">${esc(p.code)}<small>${esc(p.date)}</small></span><span class="dot-sticker">${String(heroIndex+1).padStart(2,'0')}</span></div>
      <div class="collage-bit bit-five"><h2 class="destination-lettering" style="font-size:${Math.min(20,128/p.city.length).toFixed(2)}cqw">${esc(p.city)}</h2><img src="${photo}" alt="${esc(p.city)}, ${esc(p.country)}"/><span class="rough-circle">${esc(p.script)}</span><span class="picture-caption">${esc(p.country.toLowerCase())}<br>${esc(p.date.toLowerCase())}</span></div>
      <div class="collage-bit bit-six"><span class="ticket-heading">${esc(p.ticket)}</span><span class="ticket-price">${esc(p.price)}</span><span class="ticket-small">NO. 00${heroIndex+127} &nbsp; • &nbsp; PHOTO ARCHIVE</span><i class="barcode"></i><span class="pencil-line">${esc(p.note)}</span></div>
      <span class="folio">${String(heroIndex*2+2).padStart(2,'0')}</span>
    </div>`;
    const book=$('#scrapbook-book');book.style.setProperty('--collage-red',p.red);book.style.setProperty('--collage-blue',p.blue);book.style.setProperty('--collage-green',p.green);book.style.setProperty('--collage-pink',p.pink);
    book.dataset.spread=heroIndex;
    $('#page-number').textContent=String(heroIndex+1).padStart(2,'0')+' / '+String(spreads.length).padStart(2,'0');$('#book-tab').textContent=p.code;
    $('#hero-caption').textContent=p.city.toLowerCase()+(p.city.toLowerCase()===p.country.toLowerCase()?'':', '+p.country.toLowerCase())+' / '+p.date.toLowerCase();
  }
  let isTurning=false;
  function turnPage(direction=1) {
    if(isTurning)return;
    isTurning=true;const book=$('#scrapbook-book');
    if(!reducedMotion.matches){const sheet=document.createElement('div');sheet.className='turning-sheet '+(direction<0?'turn-back':'');sheet.innerHTML=$('.page-right').innerHTML;book.append(sheet);}
    setTimeout(()=>{heroIndex=(heroIndex+direction+spreads.length)%spreads.length;renderHero();book.querySelector('.turning-sheet')?.remove();isTurning=false;},reducedMotion.matches?0:650);
  }
  function updateMotionButton(){const button=$('#pause-motion');button.textContent=motionPaused?'play':'pause';button.setAttribute('aria-label',`${motionPaused?'Play':'Pause'} page turning`);button.setAttribute('aria-pressed',String(motionPaused));}
  $('#pause-motion').addEventListener('click',()=>{motionPaused=!motionPaused;updateMotionButton();});
  $('#previous-page').addEventListener('click',()=>turnPage(-1));$('#next-page').addEventListener('click',()=>turnPage(1));$('#page-corner').addEventListener('click',()=>turnPage(1));
  $('#scrapbook-book').tabIndex=0;$('#scrapbook-book').addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();turnPage(event.key==='ArrowRight'?1:-1);}});
  let touchStart=0;$('#scrapbook-book').addEventListener('touchstart',event=>{touchStart=event.changedTouches[0].screenX;},{passive:true});$('#scrapbook-book').addEventListener('touchend',event=>{const distance=event.changedTouches[0].screenX-touchStart;if(Math.abs(distance)>45)turnPage(distance<0?1:-1);},{passive:true});
  function openGallery(){setView('scrapbook');$('#collection').scrollIntoView({behavior:reducedMotion.matches?'instant':'smooth'});}
  $('#open-gallery').addEventListener('click',openGallery);$('#gallery-nav').addEventListener('click',openGallery);
  reducedMotion.addEventListener('change',event=>{motionPaused=event.matches;updateMotionButton();});
  setInterval(()=>{if(!motionPaused&&!document.hidden&&!$('#editor').open&&!$('#detail').open&&!$('#scrapbook-view').hidden)turnPage(1);},5200);
  updateAll();renderHero();updateMotionButton();
  if(loadWarning)toast(loadWarning);
})();
