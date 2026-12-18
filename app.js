/* ===== DATA ===== */
const COLLECTIONS = [
{
 id:'ruqyah', label:'Ruqyah and Protection',
 title:'Comprehensive Quranic Ruqyah',
 purpose:['Protection against sihr (magic)','Protection against the evil eye (al-ayn)','Protection against envy (hasad)','Protection against Shaytan and jinn','Seeking healing from Allah'],
 sections:[
 {category:'General Ruqyah and Protection',verses:[
 {surah:'Al-Fatihah',reference:'1:1-7'},
 {surah:'Al-Baqarah',reference:'2:1-5'},
 {surah:'Al-Baqarah',reference:'2:163-164'},
 {surah:'Al-Baqarah',reference:'2:255',name:'Ayatul Kursi'},
 {surah:'Al-Baqarah',reference:'2:285-286'},
 {surah:'Al-Ikhlas',reference:'112:1-4'},
 {surah:'Al-Falaq',reference:'113:1-5'},
 {surah:'An-Nas',reference:'114:1-6'}]},
 {category:'Verses Concerning Sihr (Magic)',verses:[
 {surah:'Al-Baqarah',reference:'2:102',description:'Harut and Marut and the magic taught to people.'},
 {surah:'Al-Araf',reference:'7:117-122',description:"Allah makes Musa's staff swallow the falsehood of the magicians."},
 {surah:'Yunus',reference:'10:79-82',description:"The confrontation between Musa and Pharaoh's magicians and Allah invalidating their magic."},
 {surah:'Taha',reference:'20:65-70',description:'Musa confronts the magicians and Allah establishes the truth.'}]},
 {category:'Verses Commonly Recited Against the Evil Eye and Envy',verses:[
 {surah:'Al-Qalam',reference:'68:51-52',description:'The verses concerning hostile looks directed towards the Prophet.'},
 {surah:'Al-Falaq',reference:'113:1-5',description:'Seeking protection from the evil of creation and the envier.'},
 {surah:'Al-Baqarah',reference:'2:255',description:'Ayatul Kursi.'}]},
 {category:'Additional Healing and Protection Verses',verses:[
 {surah:'At-Tawbah',reference:'9:14',description:'Allah brings punishment through the believers against those who fight them.'},
 {surah:'Yunus',reference:'10:57',description:'The Quran as healing, guidance and mercy.'},
 {surah:'An-Nahl',reference:'16:69',description:'Allah describes healing in honey.'},
 {surah:'Al-Isra',reference:'17:81-82',description:'Truth overcoming falsehood and the Quran being healing and mercy.'},
 {surah:'Ash-Shuara',reference:'26:80',description:'Prophet Ibrahim declares that Allah is the One who heals him when he becomes ill.'},
 {surah:'Fussilat',reference:'41:44',description:'The Quran as guidance and healing for the believers.'}]},
 {category:'Additional Passages Sometimes Included in Longer Ruqyah',verses:[
 {surah:'Al-Araf',reference:'7:54-56'},
 {surah:'Al-Muminun',reference:'23:115-118'},
 {surah:'As-Saffat',reference:'37:1-10'},
 {surah:'Al-Ahqaf',reference:'46:29-32'},
 {surah:'Ar-Rahman',reference:'55:33-36'},
 {surah:'Al-Hashr',reference:'59:22-24'},
 {surah:'Al-Jinn',reference:'72:1-9'}]}
 ],
 supplications:[
 {name:'Ruqyah for general harm and evil eye',arabic:'بِاسْمِ اللَّهِ أَرْقِيكَ، مِنْ كُلِّ شَيْءٍ يُؤْذِيكَ، مِنْ شَرِّ كُلِّ نَفْسٍ أَوْ عَيْنِ حَاسِدٍ، اللَّهُ يَشْفِيكَ، بِاسْمِ اللَّهِ أَرْقِيكَ',source:'Sahih Muslim'},
 {name:"Seeking protection in Allah's perfect words",arabic:'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',source:'Sahih Muslim'}
 ],
 method:['Make sincere intention to seek healing from Allah.','Recite the Quranic passages.','Blow lightly into cupped palms and wipe over the body.','Recite over drinking water if desired.','Maintain the morning and evening adhkar.','Recite Surah Al-Baqarah regularly in the home.'],
 notes:['The entire Quran is a source of healing.','The listed passages are not all equally established as specific prophetic ruqyah prescriptions.','The additional passages can be recited as Quran and supplication without claiming a special prescribed repetition.','Healing comes from Allah alone.']
},
{
 id:'truth', label:'Truth and Clarity',
 title:'Quranic Verses for Revealing Truth, Exposing Deception and Seeking Clarity',
 purpose:['Asking Allah to establish truth and remove falsehood','Seeking protection against secret plots and injustice','Asking Allah to expose deception','Seeking knowledge of hidden matters','Developing wisdom and the ability to distinguish truth from falsehood',"Seeking Allah's judgement, guidance and protection"],
 sections:[
 {category:'Establishing Truth and Removing Falsehood',verses:[
 {surah:'Al-Anfal',reference:'8:8',description:'Allah establishes truth and removes falsehood.'},
 {surah:'Al-Isra',reference:'17:81-82',description:'Truth arrives and falsehood disappears. The Quran is healing and mercy.'},
 {surah:'Al-Anbiya',reference:'21:18',description:'Allah casts truth against falsehood until falsehood is destroyed.'},
 {surah:'Ash-Shura',reference:'42:24',description:"Allah removes falsehood and establishes truth. He knows what is hidden in people's hearts."},
 {surah:'Saba',reference:'34:48-49',description:'Allah sends down truth and knows the unseen.'}]},
 {category:'Protection Against Plots, Betrayal and Injustice',verses:[
 {surah:'Aal-Imran',reference:'3:54',description:"Those who plotted against Prophet Isa and Allah's response to their plot."},
 {surah:'Al-Anfal',reference:'8:30',description:"The plotting against Prophet Muhammad and Allah's protection."},
 {surah:'Yusuf',reference:'12:52',description:'Allah does not allow the treacherous plots of betrayers to succeed.'},
 {surah:'Ibrahim',reference:'14:42',description:'Allah is never unaware of what wrongdoers do.'},
 {surah:'An-Naml',reference:'27:74-75',description:'Allah knows what people conceal and reveal.'},
 {surah:'Fatir',reference:'35:10',description:'Evil plots ultimately perish.'},
 {surah:'At-Tariq',reference:'86:15-17',description:"The plotting of wrongdoers and Allah's response to their plans."}]},
 {category:"Allah's Knowledge of Hidden Matters and Secrets",verses:[
 {surah:'Al-Baqarah',reference:'2:33',description:'Allah knows what is concealed and what is revealed.'},
 {surah:'Aal-Imran',reference:'3:29',description:'Allah knows what is in the hearts and everything hidden in the heavens and earth.'},
 {surah:'At-Tawbah',reference:'9:78',description:"Allah knows people's secrets and private conversations."},
 {surah:'Yunus',reference:'10:61',description:'Nothing is hidden from Allah, even the smallest thing.'},
 {surah:'Ar-Rad',reference:'13:10',description:'Allah knows what people conceal and what they declare.'},
 {surah:'An-Nahl',reference:'16:19',description:'Allah knows what people conceal and reveal.'},
 {surah:'Taha',reference:'20:7',description:'Allah knows what is spoken aloud and what is kept secret.'},
 {surah:'Al-Anbiya',reference:'21:110',description:'Allah knows what is spoken openly and what is concealed.'},
 {surah:'An-Naml',reference:'27:25',description:'Allah brings forth what is hidden in the heavens and earth.'},
 {surah:'Saba',reference:'34:3',description:"Nothing escapes Allah's knowledge, even the weight of an atom."},
 {surah:'At-Tariq',reference:'86:9',description:'The Day when hidden secrets will be exposed.'}]},
 {category:'Wisdom and Distinguishing Truth from Falsehood',verses:[
 {surah:'Al-Baqarah',reference:'2:269',description:'Allah grants wisdom to whom He wills.'},
 {surah:'Aal-Imran',reference:'3:8',description:'Asking Allah to keep the heart firm upon guidance.'},
 {surah:'Al-Anfal',reference:'8:29',description:'Allah grants Furqan, the ability to distinguish truth from falsehood.'},
 {surah:'Al-Ankabut',reference:'29:69',description:'Allah guides those who strive for His sake.'},
 {surah:'Muhammad',reference:'47:24',description:'Reflecting deeply upon the Quran.'},
 {surah:'Al-Hujurat',reference:'49:6',description:'Verifying information before accepting it or acting upon it.'}]},
 {category:"Seeking Allah's Judgement and Protection",verses:[
 {surah:'Al-Baqarah',reference:'2:286',description:'Asking Allah for forgiveness, mercy and help.'},
 {surah:'An-Nisa',reference:'4:135',description:'Standing firmly for justice, even against oneself and relatives.'},
 {surah:'Al-Maidah',reference:'5:8',description:'Maintaining justice even towards people one dislikes.'},
 {surah:'Al-Anbiya',reference:'21:112',description:'Asking Allah to judge between people in truth.'},
 {surah:'Al-Muminun',reference:'23:97-98',description:"Seeking Allah's protection from the incitements of devils."}]},
 {category:'Prophetic Supplication for Truthfulness and Support',verses:[
 {surah:'Al-Isra',reference:'17:80',description:'Asking Allah for a truthful entrance, a truthful exit and supporting authority.'}]}
 ],
 personal:['O Allah, show me the truth as truth and grant me the ability to follow it.','O Allah, show me falsehood as falsehood and protect me from being deceived by it.','O Allah, if anyone is secretly plotting against me, protect me from their harm and establish justice.','O Allah, grant me wisdom to understand situations clearly.','O Allah, do not allow my assumptions, emotions or desires to deceive me.','O Allah, reveal what I need to know and conceal from me what would harm me to know.','O Allah, guide me towards what is right and protect me from wrongdoing.'],
 notes:['Allah alone possesses complete knowledge of the unseen.','These verses can be recited as Quran and supplication.','There is no established special repetition count for this entire collection.','Do not assume that someone is plotting against you without evidence.','Verify information before acting upon it, as instructed in Quran 49:6.','Ask Allah for truth, justice, wisdom and protection rather than seeking knowledge of the unseen through forbidden practices.']
}
];

/* ===== SETTINGS ===== */
const $ = s => document.querySelector(s);
const store = {
 get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}},
 has:k=>{try{return localStorage.getItem(k)!==null}catch(e){return false}},
 set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
let state = {
 tab: store.get('tab','ruqyah'),
 showEn: store.get('showEn',true),
 dark: store.has('dark') ? store.get('dark',false) : prefersDark,
 fs: store.get('fs',2),
 favs: store.get('favs',[]),
 recited: store.get('recited',[]),
 onlyFavs:false, query:''
};

/* ===== QURAN DATA (risan/quran-json) ===== */
// Arabic: Uthmani script (Tanzil). English: Saheeh International.
const BASE = 'https://quran-json.risanb.com';
const AR_PATH = '/text/uthmani/chapters/';
const EN_PATH = '/translations/en-saheeh/chapters/';

const NEEDED_CHAPTERS = [...new Set(
 COLLECTIONS.flatMap(c => c.sections.flatMap(s => s.verses.map(v => Number(v.reference.split(':')[0]))))
)].sort((a,b)=>a-b);

// Clear legacy v1 cache that stored empty translations when reading .text instead of .translation
try{ localStorage.removeItem('chapterCache_v1'); }catch(e){}

// Optional pre-bundled quran-data.js populates window.QURAN_DATA.
const chapters = window.QURAN_DATA || store.get('chapterCache_v2',{});
window.QURAN_DATA = chapters;

const pendingChapters = new Map();

function persist(){ store.set('chapterCache_v2',chapters); }

async function loadChapter(n){
 if(chapters[n]) return chapters[n];
 if(pendingChapters.has(n)) return pendingChapters.get(n);
 const promise = (async () => {
  const [ar,en] = await Promise.all([
   fetch(BASE+AR_PATH+n+'.json').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}),
   fetch(BASE+EN_PATH+n+'.json').then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})
  ]);
  const enById = {};
  (en.verses||[]).forEach((v,i)=>{
   const num = parseInt(String(v.id).split(':').pop(),10) || (i+1);
   enById[num] = v;
  });
  const out = {};
  ar.verses.forEach((v,i)=>{
   const num = parseInt(String(v.id).split(':').pop(),10) || (i+1);
   const ev = enById[num] || (en.verses && en.verses[i]);
   const rawEn = (ev && (ev.translation || ev.text)) || '';
   const cleanEn = rawEn.replace(/^\(\d+\)\s*/,'').replace(/\[\d+\]/g,'').trim();
   out[num] = {ar:v.text, en:cleanEn};
  });
  chapters[n]=out;
  persist();
  updateOfflineBadge();
  return out;
 })();
 pendingChapters.set(n, promise);
 try {
  return await promise;
 } finally {
  pendingChapters.delete(n);
 }
}

async function getRange(ref){
 const [s,range] = ref.split(':');
 const parts = range.split('-').map(Number);
 const from = parts[0], to = parts[1]||parts[0];
 const ch = await loadChapter(Number(s));
 const list = [];
 for(let i=from;i<=to;i++){ if(ch[i]) list.push({n:i,ar:ch[i].ar,en:ch[i].en}); }
 if(!list.length) throw new Error('Verse not found');
 return list;
}

/* ===== OFFLINE STATUS & CACHING ===== */
async function countCachedChapters(){
 const cachedSet = new Set(Object.keys(chapters).map(Number));
 if('caches' in window){
  try{
   const cache = await caches.open('ruqyah-data-v1');
   const keys = await cache.keys();
   const arSet = new Set();
   const enSet = new Set();
   for(const req of keys){
    const mAr = req.url.match(/\/text\/uthmani\/chapters\/(\d+)\.json$/);
    if(mAr) arSet.add(Number(mAr[1]));
    const mEn = req.url.match(/\/translations\/en-saheeh\/chapters\/(\d+)\.json$/);
    if(mEn) enSet.add(Number(mEn[1]));
   }
   for(const n of arSet){ if(enSet.has(n)) cachedSet.add(n); }
  }catch(e){}
 }
 return NEEDED_CHAPTERS.filter(n => cachedSet.has(n)).length;
}

async function updateOfflineBadge(){
 const pill = $('#offlinePill');
 const btn = $('#save');
 const cached = await countCachedChapters();
 const total = NEEDED_CHAPTERS.length;
 const online = navigator.onLine;

 if(!online){
  pill.textContent = 'Offline mode';
  pill.className = 'pill offline';
 } else if(cached >= total){
  pill.textContent = 'Offline ready';
  pill.className = 'pill ready';
 } else {
  pill.textContent = cached+'/'+total+' surahs cached';
  pill.className = 'pill';
 }

 if(btn && !btn.disabled){
  if(cached >= total){
   btn.textContent = 'Offline ready \u2713';
   btn.classList.add('on');
   btn.title = 'All '+total+' surahs are cached for offline reading';
  } else {
   btn.textContent = 'Cache offline';
   btn.classList.remove('on');
   btn.title = 'Download all '+total+' surahs into app cache for full offline use';
  }
 }
}

async function cacheAllOffline(){
 const btn = $('#save');
 if(btn.disabled) return;
 btn.disabled = true;
 const total = NEEDED_CHAPTERS.length;
 let done = 0;
 let failed = 0;

 const queue = [...NEEDED_CHAPTERS];
 const workers = Array.from({length: 4}, async () => {
  while(queue.length){
   const n = queue.shift();
   try{
    await loadChapter(n);
   }catch(e){
    failed++;
   }
   done++;
   btn.textContent = 'Caching '+done+'/'+total+'...';
  }
 });

 await Promise.all(workers);
 btn.disabled = false;
 await updateOfflineBadge();

 if(failed){
  $('#banner').innerHTML = '<div class="banner"><strong>'+failed+' surah(s) could not be cached.</strong> Check your internet connection and tap "Cache offline" again.</div>';
 } else {
  $('#banner').innerHTML = '';
  loadVisible();
 }
}

/* ===== RENDER ===== */
const esc = t => String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slugify = t => 'sec-' + String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const itemKey = (tab,ref,cat)=>tab+'|'+cat+'|'+ref;

function getCollectionKeys(col){
 const keys = [];
 col.sections.forEach(sec => sec.verses.forEach(v => keys.push(itemKey(col.id, v.reference, sec.category))));
 return keys;
}

function updateProgressUI(){
 const col = COLLECTIONS.find(c=>c.id===state.tab) || COLLECTIONS[0];
 const keys = getCollectionKeys(col);
 const done = keys.filter(k => state.recited.includes(k)).length;
 const total = keys.length;
 const pct = total ? Math.round((done / total) * 100) : 0;

 const label = $('#progressText');
 const fill = $('#progressFill');
 const resetBtn = $('#resetRecited');
 if(label) label.textContent = done + ' of ' + total + ' passages recited (' + pct + '%)';
 if(fill) fill.style.width = pct + '%';
 if(resetBtn) resetBtn.classList.toggle('hidden', done === 0);
}

function applySettings(){
 document.body.classList.toggle('dark',state.dark);
 document.body.classList.toggle('hide-en',!state.showEn);
 document.documentElement.style.setProperty('--fs',state.fs+'rem');
 $('#tEn').classList.toggle('on',state.showEn);
 $('#tFav').classList.toggle('on',state.onlyFavs);
 $('#tDark').classList.toggle('on',state.dark);
 $('#tDark').textContent = state.dark ? '\u2600\uFE0F' : '\uD83C\uDF19';
 $('#fsVal').textContent = state.fs.toFixed(1);
 $('#qClear').classList.toggle('hidden', !state.query);

 const col = COLLECTIONS.find(c=>c.id===state.tab) || COLLECTIONS[0];
 const colFavCount = getCollectionKeys(col).filter(k => state.favs.includes(k)).length;
 $('#favCount').textContent = String(colFavCount);

 const themeMeta = document.querySelector('meta[name="theme-color"]');
 if(themeMeta) themeMeta.setAttribute('content', state.dark ? '#151f1b' : '#ebe6dc');
}

function renderTabs(){
 $('#tabs').innerHTML = COLLECTIONS.map(c =>
  '<button type="button" class="tab-btn '+(c.id===state.tab?'on':'')+'" data-tab="'+c.id+'" aria-pressed="'+(c.id===state.tab)+'">'+esc(c.label)+'</button>'
 ).join('');
}

let renderSeq = 0;

function render(){
 applySettings();
 renderTabs();
 const col = COLLECTIONS.find(c=>c.id===state.tab) || COLLECTIONS[0];
 const q = state.query.trim().toLowerCase();
 const jumpChips = [];

 let html = '<section class="hero-card">'
  +'<div class="hero-kicker">'+esc(col.label)+'</div>'
  +'<h2>'+esc(col.title)+'</h2>'
  +'<details class="purpose-details" open><summary>Purpose of this collection</summary>'
  +'<ul class="purpose-list">'+col.purpose.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></details>'
  +'</section>';

 html += '<div class="progress-card" aria-label="Recitation progress">'
  +'<div class="progress-info">'
  +'<div class="progress-label"><span>Session Recitation Progress</span><span id="progressText"></span></div>'
  +'<div class="progress-track"><div id="progressFill" class="progress-fill"></div></div>'
  +'</div>'
  +'<button id="resetRecited" class="btn progress-reset hidden" type="button">Reset</button>'
  +'</div>';

 let matchedCount = 0;

 col.sections.forEach(sec=>{
  const items = sec.verses.filter(v=>{
   const key = itemKey(col.id,v.reference,sec.category);
   if(state.onlyFavs && !state.favs.includes(key)) return false;
   if(!q) return true;
   return [v.surah,v.reference,v.name,v.description,sec.category].filter(Boolean).join(' ').toLowerCase().includes(q);
  });
  if(!items.length) return;
  matchedCount += items.length;
  const secId = slugify(sec.category);
  jumpChips.push({id:secId, label:sec.category});

  html += '<div class="cat-heading" id="'+secId+'">'
   +'<span class="cat-dot" aria-hidden="true"></span>'
   +'<h3>'+esc(sec.category)+'</h3>'
   +'<span class="cat-count">'+items.length+'</span>'
   +'</div>';

  items.forEach(v=>{
   const key = itemKey(col.id,v.reference,sec.category);
   const isFav = state.favs.includes(key);
   const isRecited = state.recited.includes(key);
   const displayTitle = v.name ? v.name : v.surah;
   const badgeLabel = v.name ? (v.surah + ' \u00B7 ' + v.reference) : v.reference;

   html += '<article class="card '+(isRecited?'recited':'')+'" data-ref="'+esc(v.reference)+'" data-title="'+esc(displayTitle)+'" data-key="'+esc(key)+'">'
    +'<div class="card-top">'
    +'<div class="card-id">'
    +'<span class="ref-badge">'+esc(badgeLabel)+'</span>'
    +'<span class="card-title">'+esc(displayTitle)+'</span>'
    +'</div>'
    +'<div class="card-actions">'
    +'<button type="button" class="action-pill recite '+(isRecited?'on':'')+'" data-recite="'+esc(key)+'" title="Mark as recited" aria-label="Mark as recited" aria-pressed="'+isRecited+'">'+(isRecited?'\u2713 Recited':'\u2713')+'</button>'
    +'<button type="button" class="action-pill copy-btn" data-copy="verse" title="Copy passage" aria-label="Copy passage">Copy</button>'
    +'<button type="button" class="action-pill fav '+(isFav?'on':'')+'" data-fav="'+esc(key)+'" title="Favorite" aria-label="Toggle favorite" aria-pressed="'+isFav+'">'+(isFav?'\u2605':'\u2606')+'</button>'
    +'</div>'
    +'</div>'
    +(v.description?'<div class="desc">'+esc(v.description)+'</div>':'')
    +'<div class="body"><div class="skeleton ar-skel"></div><div class="skeleton en-skel"></div></div>'
    +'</article>';
  });
 });

 if(matchedCount === 0){
  html += '<div class="empty-state">'
   +'<h3>No matching passages</h3>'
   +'<p>'+(state.onlyFavs ? 'You have not starred any verses in this collection yet, or none match your search.' : 'Try searching by surah name, verse number, or keyword.')+'</p>'
   +'<button type="button" class="btn btn-clay" id="clearFiltersBtn">Clear filters</button>'
   +'</div>';
 }

 if(!state.onlyFavs && !q){
  if(col.supplications){
   const sId = 'sec-supplications';
   jumpChips.push({id:sId, label:'Prophetic Supplications'});
   html += '<div class="cat-heading" id="'+sId+'"><span class="cat-dot" aria-hidden="true"></span><h3>Prophetic Supplications</h3><span class="cat-count">'+col.supplications.length+'</span></div>'
    + col.supplications.map(s =>
     '<article class="card card-gold" data-dua-title="'+esc(s.name)+'" data-dua-source="'+esc(s.source)+'">'
     +'<div class="card-top">'
     +'<div class="card-id"><span class="source-tag">'+esc(s.source)+'</span><span class="card-title">'+esc(s.name)+'</span></div>'
     +'<div class="card-actions"><button type="button" class="action-pill copy-btn" data-copy="dua" title="Copy supplication">Copy</button></div>'
     +'</div>'
     +'<div class="ar">'+s.arabic+'</div>'
     +'</article>'
    ).join('');
  }
  if(col.personal){
   const pId = 'sec-personal-dua';
   jumpChips.push({id:pId, label:'Personal Dua'});
   html += '<div class="cat-heading" id="'+pId+'"><span class="cat-dot" aria-hidden="true"></span><h3>Personal Dua Requests</h3><span class="cat-count">'+col.personal.length+'</span></div>'
    +'<div class="info-box"><ul class="dua-list">'+col.personal.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></div>';
  }
  if(col.method){
   const mId = 'sec-method';
   jumpChips.push({id:mId, label:'Method'});
   html += '<div class="cat-heading" id="'+mId+'"><span class="cat-dot" aria-hidden="true"></span><h3>Method</h3></div>'
    +'<div class="info-box"><ol class="method-list">'+col.method.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ol></div>';
  }
  const nId = 'sec-notes';
  jumpChips.push({id:nId, label:'Notes'});
  html += '<div class="cat-heading" id="'+nId+'"><span class="cat-dot" aria-hidden="true"></span><h3>Notes</h3></div>'
   +'<div class="info-box"><ul class="notes-list">'+col.notes.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul></div>';
 }

 $('#jumpStrip').innerHTML = jumpChips.length > 1
  ? jumpChips.map(c => '<a class="jump-chip" href="#'+c.id+'">'+esc(c.label)+'</a>').join('')
  : '';
 $('#content').innerHTML = html;
 updateProgressUI();
 loadVisible(++renderSeq);
}

async function loadVisible(seq){
 const cards = [...document.querySelectorAll('.card[data-ref]')];
 let failed = 0, firstErr = '';
 $('#banner').innerHTML = '';
 await Promise.all(cards.map(async card => {
  try{
   const verses = await getRange(card.dataset.ref);
   if(seq !== undefined && seq !== renderSeq) return;
   card.querySelector('.body').innerHTML = verses.map(v =>
    '<div class="verse-block">'
    +'<div class="ar">'+esc(v.ar)+' <span class="ayah-num">\u06DD'+v.n.toLocaleString('ar-EG')+'</span></div>'
    +'<div class="en"><span class="en-num">'+v.n+'</span><span>'+esc(v.en)+'</span></div>'
    +'</div>'
   ).join('');
  }catch(e){
   if(seq !== undefined && seq !== renderSeq) return;
   failed++; if(!firstErr) firstErr = e.message || String(e);
   card.querySelector('.body').innerHTML = '<div class="status">Could not load this verse'+(navigator.onLine?'':' (not cached offline yet)')+'.</div>';
  }
 }));
 if(seq !== undefined && seq !== renderSeq) return;
 if(failed){
  $('#banner').innerHTML = '<div class="banner"><strong>'+failed+' passage(s) could not load.</strong> '
   +(navigator.onLine ? 'Reason: '+esc(firstErr)+'. Check your connection and refresh.' : 'You are offline and these surahs have not been cached yet. Connect once and tap "Cache offline".')
   +'</div>';
 }
}

async function copyCardText(btn){
 const card = btn.closest('.card');
 if(!card) return;
 let text = '';
 if(btn.dataset.copy === 'dua'){
  const ar = card.querySelector('.ar')?.textContent?.trim() || '';
  text = card.dataset.duaTitle + ' (' + card.dataset.duaSource + ')\n\n' + ar;
 } else {
  const title = card.dataset.title || '';
  const ref = card.dataset.ref || '';
  const blocks = [...card.querySelectorAll('.verse-block')];
  if(!blocks.length) return;
  const lines = blocks.map(b => {
   const ar = b.querySelector('.ar')?.textContent?.trim() || '';
   const enNum = b.querySelector('.en-num')?.textContent?.trim() || '';
   const enTxt = b.querySelector('.en span:last-child')?.textContent?.trim() || '';
   return state.showEn ? (ar + '\n[' + enNum + '] ' + enTxt) : ar;
  });
  text = title + ' (' + ref + ')\n\n' + lines.join('\n\n');
 }
 try{
  await navigator.clipboard.writeText(text);
  const old = btn.textContent;
  btn.textContent = 'Copied \u2713';
  btn.classList.add('copied');
  setTimeout(()=>{ btn.textContent = old; btn.classList.remove('copied'); }, 1600);
 }catch(e){}
}

/* ===== PWA INSTALL PROMPT ===== */
let deferredInstallPrompt = null;
const installBtn = $('#installBtn');

window.addEventListener('beforeinstallprompt', e => {
 e.preventDefault();
 deferredInstallPrompt = e;
 if(installBtn) installBtn.classList.remove('hidden');
});

if(installBtn){
 installBtn.addEventListener('click', async () => {
  if(!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  try { await deferredInstallPrompt.userChoice; } catch(e) {}
  deferredInstallPrompt = null;
  installBtn.classList.add('hidden');
 });
}

window.addEventListener('appinstalled', () => {
 deferredInstallPrompt = null;
 if(installBtn) installBtn.classList.add('hidden');
});

/* ===== SERVICE WORKER REGISTRATION ===== */
let waitingWorker = null;

function showUpdateToast(worker){
 waitingWorker = worker;
 const toast = $('#updateToast');
 if(toast) toast.classList.remove('hidden');
}

const updateBtn = $('#updateBtn');
if(updateBtn){
 updateBtn.addEventListener('click', () => {
  if(waitingWorker){
   waitingWorker.postMessage({type:'SKIP_WAITING'});
  }
 });
}

if('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')){
 navigator.serviceWorker.register('./sw.js').then(reg => {
  if(reg.waiting) showUpdateToast(reg.waiting);
  reg.addEventListener('updatefound', () => {
   const installing = reg.installing;
   if(!installing) return;
   installing.addEventListener('statechange', () => {
    if(installing.state === 'installed' && navigator.serviceWorker.controller){
     showUpdateToast(installing);
    }
   });
  });
 }).catch(() => {});

 let refreshing = false;
 navigator.serviceWorker.addEventListener('controllerchange', () => {
  if(refreshing) return;
  refreshing = true;
  window.location.reload();
 });
}

/* ===== EVENTS ===== */
document.addEventListener('click',e=>{
 const t = e.target.closest('button'); if(!t) return;
 if(t.dataset.tab){
  state.tab = t.dataset.tab;
  store.set('tab',state.tab);
  render();
  window.scrollTo({top:0,behavior:'smooth'});
 } else if(t.dataset.fav){
  const k = t.dataset.fav, i = state.favs.indexOf(k);
  if(i>=0) state.favs.splice(i,1); else state.favs.push(k);
  store.set('favs',state.favs);
  const nowOn = state.favs.includes(k);
  t.classList.toggle('on', nowOn);
  t.setAttribute('aria-pressed', String(nowOn));
  t.textContent = nowOn ? '\u2605' : '\u2606';
  applySettings();
  if(state.onlyFavs && !nowOn) render();
 } else if(t.dataset.recite){
  const k = t.dataset.recite, i = state.recited.indexOf(k);
  if(i>=0) state.recited.splice(i,1); else state.recited.push(k);
  store.set('recited',state.recited);
  const nowOn = state.recited.includes(k);
  t.classList.toggle('on', nowOn);
  t.setAttribute('aria-pressed', String(nowOn));
  t.textContent = nowOn ? '\u2713 Recited' : '\u2713';
  const card = t.closest('.card');
  if(card) card.classList.toggle('recited', nowOn);
  updateProgressUI();
 } else if(t.dataset.copy){
  copyCardText(t);
 } else if(t.id === 'resetRecited'){
  const col = COLLECTIONS.find(c=>c.id===state.tab) || COLLECTIONS[0];
  const colKeys = new Set(getCollectionKeys(col));
  state.recited = state.recited.filter(k => !colKeys.has(k));
  store.set('recited', state.recited);
  render();
 } else if(t.id === 'clearFiltersBtn'){
  state.onlyFavs = false;
  state.query = '';
  $('#q').value = '';
  render();
 }
});

$('#tEn').onclick=()=>{state.showEn=!state.showEn;store.set('showEn',state.showEn);applySettings();};
$('#tFav').onclick=()=>{state.onlyFavs=!state.onlyFavs;render();};
$('#tDark').onclick=()=>{state.dark=!state.dark;store.set('dark',state.dark);applySettings();};
$('#plus').onclick=()=>{state.fs=Math.min(4,+(state.fs+0.25).toFixed(2));store.set('fs',state.fs);applySettings();};
$('#minus').onclick=()=>{state.fs=Math.max(1.2,+(state.fs-0.25).toFixed(2));store.set('fs',state.fs);applySettings();};
$('#save').onclick=cacheAllOffline;
$('#q').addEventListener('input',e=>{state.query=e.target.value;render();});
$('#qClear').onclick=()=>{state.query='';$('#q').value='';$('#q').focus();render();};

const fabTop = $('#fabTop');
if(fabTop){
 window.addEventListener('scroll', () => {
  fabTop.classList.toggle('visible', window.scrollY > 360);
 }, {passive:true});
 fabTop.onclick = () => window.scrollTo({top:0,behavior:'smooth'});
}

window.addEventListener('online', () => { updateOfflineBadge(); loadVisible(); });
window.addEventListener('offline', updateOfflineBadge);

render();
updateOfflineBadge();
