const canvasEl = document.querySelector('canvas');
if (canvasEl) {
  const ctx = canvasEl.getContext('2d');
  ctx.fillStyle='#522633';ctx.fillRect(0,0,780,510);
  for(let n=0;n<780;n+=3){ctx.fillStyle=n%2?'#803e423e':'#24181f50';ctx.fillRect(n,0,1,510);ctx.fillRect(0,n,780,1)}
  const hues=['#ccaa79','#e8cf9e','#b25e50','#c58b65'];
  const stitch=(x,y,color)=>{ctx.lineWidth=2.2;ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(x-3,y-3);ctx.lineTo(x+3,y+3);ctx.moveTo(x+3,y-3);ctx.lineTo(x-3,y+3);ctx.stroke()};
  for(let j=0;j<65;j++)for(let i=0;i<99;i++){
    const band=Math.min(j,64-j),x=Math.abs(i%24-12),y=Math.abs((j+3)%24-12),d=x+y;
    let color=null;
    if(band===2||band===8||band===11)color=hues[0];
    else if(band>=4&&band<=6&&(i+j)%4<2)color=hues[2];
    else if(band>13){if(d===11||d===9)color=hues[d===11?1:2];else if(d<7&&(x===y||x===0||y===0))color=hues[3];else if(d>17&&(x===y||x===12||y===12))color=hues[0]}
    if(color)stitch(i*8,j*8,color)
  }
}

const RAQEEM_SUPABASE_URL = 'https://yaenncwqjcrayiiefcxi.supabase.co';
const RAQEEM_PUBLISHABLE_KEY = 'sb_publishable_trfCXquk1bdQK3VWLJ0j6A_80nnLRCd';
const RAQEEM_BUCKET = 'raqeem-private';
const RAQEEM_REGION_THEMES = {
  central: { label: 'المنطقة الوسطى', bg: '#f6f1e6', border: '#b18d69', accent: '#714b38' },
  western: { label: 'المنطقة الغربية', bg: '#f8efe9', border: '#b98b78', accent: '#7d352f' },
  eastern: { label: 'المنطقة الشرقية', bg: '#edf3f5', border: '#7b97a8', accent: '#4a6274' },
  northern: { label: 'المنطقة الشمالية', bg: '#f1f4ed', border: '#8c9c7d', accent: '#536445' },
  southern: { label: 'المنطقة الجنوبية', bg: '#faf3e4', border: '#c5a45c', accent: '#8f6a22' }
};
const RAQEEM_CATALOG_SPEC = {"title":"رَقيم | بطاقة توثيق المقتنى الأرشيفية","version":2,"basis":"حقول أرشيفية منتقاة من النموذج الثاني (التوثيق الميداني) في ملف النماذج الثلاثة.","sections":[{"code":"identity","title":"التعريف والتصنيف","fields":[{"key":"local_name","label":"الاسم المحلي أو الشعبي","type":"text"},{"key":"object_type","label":"نوع القطعة","type":"text"},{"key":"category","label":"الفئة (رجالي / نسائي / أطفال)","type":"select","choices":["","نسائي","رجالي","أطفال"]},{"key":"parts_count","label":"عدد الأجزاء","type":"number"},{"key":"parts_description","label":"وصف الأجزاء المرتبطة","type":"textarea"},{"key":"related_objects","label":"قطع أو مواد أرشيفية مرتبطة","type":"text"}]},{"code":"provenance","title":"المصدر والمعلومات التاريخية","fields":[{"key":"acquisition_source","label":"مصدر القطعة أو الاقتناء (إن عُرف)","type":"text"},{"key":"acquisition_method","label":"طريقة الاقتناء","type":"select","choices":["","شراء","إهداء","إرث","إعارة","غير معروف","أخرى"]},{"key":"historical_period","label":"الفترة التاريخية","type":"text"},{"key":"approximate_date","label":"التاريخ التقريبي للقطعة","type":"text"},{"key":"information_source","label":"مصدر المعلومات التاريخية","type":"text"},{"key":"certainty","label":"درجة التأكد من المعلومات","type":"select","choices":["","مؤكد","مرجح","غير مؤكد","مجهول"]}]},{"code":"context","title":"السياق الثقافي والاجتماعي","fields":[{"key":"cultural_region","label":"المنطقة الثقافية","type":"text"},{"key":"administrative_region_city","label":"المنطقة الإدارية أو المدينة","type":"text"},{"key":"use_or_occasion","label":"الاستخدام أو المناسبة","type":"text"},{"key":"age_or_social_group","label":"الفئة العمرية أو الاجتماعية (إذا ثبتت)","type":"text"},{"key":"wearing_method","label":"طريقة الارتداء","type":"textarea"},{"key":"cultural_significance","label":"الدلالة الثقافية والاجتماعية (موثقة)","type":"textarea"},{"key":"item_story","label":"قصة القطعة أو خلفيتها المصرح بها","type":"textarea"}]},{"code":"physical","title":"الوصف المادي والتقني","fields":[{"key":"objective_description","label":"وصف موضوعي للقطعة","type":"textarea"},{"key":"primary_material","label":"الخامة الأساسية","type":"text"},{"key":"secondary_materials","label":"الخامات الثانوية","type":"text"},{"key":"colors","label":"الألوان","type":"text"},{"key":"construction_or_sewing","label":"تقنية البناء أو الخياطة","type":"text"},{"key":"embroidery_or_decoration","label":"التطريز أو الزخرفة","type":"text"},{"key":"stitches_or_decorative_elements","label":"الغرز أو العناصر الزخرفية","type":"text"},{"key":"marks_or_patterns","label":"النقوش أو العلامات","type":"text"},{"key":"distinctive_features","label":"السمات المميزة","type":"textarea"}]},{"code":"dimensions","title":"القياسات بالسنتيمتر","fields":[{"key":"length","label":"الطول","type":"number"},{"key":"width","label":"العرض","type":"number"},{"key":"chest_width","label":"عرض الصدر","type":"number"},{"key":"shoulder_width","label":"عرض الكتف","type":"number"},{"key":"sleeve_length","label":"طول الكم","type":"number"},{"key":"sleeve_width","label":"عرض الكم","type":"number"},{"key":"hem_width","label":"عرض الأسفل","type":"number"},{"key":"additional_measurement","label":"قياس إضافي (مع ذكر وحدته)","type":"text"}]},{"code":"condition","title":"الحالة المادية للقطعة","fields":[{"key":"overall_condition","label":"تقدير الحالة العامة","type":"select","choices":["","مستقرة","جيدة","متوسطة","ضعيفة","حرجة"]},{"key":"condition_description","label":"وصف حالة القطعة","type":"textarea"},{"key":"damage_manifestations","label":"مظاهر التلف الظاهرة (إن وجدت)","type":"textarea"},{"key":"previous_repairs","label":"إصلاحات سابقة معروفة (إن وجدت)","type":"textarea"}]},{"code":"rights","title":"نسبة الملكية وحقوق العرض","fields":[{"key":"ownership_attribution","label":"صيغة نسبة القطعة أو المجموعة لصاحبها","type":"text"},{"key":"image_rights","label":"نسبة حقوق صور القطعة","type":"text"},{"key":"citation_text","label":"صيغة الاستشهاد المقترحة","type":"textarea"},{"key":"use_restrictions","label":"شروط استخدام الصور والمعلومات المصرّح بها","type":"textarea"}]}]};

const $ = s => document.querySelector(s);
const el = (tag, text) => { const n = document.createElement(tag); if (text != null) n.textContent = text; return n; };
const action = (text, fn) => { const b = el('button', text); b.type = 'button'; b.onclick = fn; return b; };
const assertOk = r => { if (r.error) throw r.error; return r.data; };
const slugCode = () => 'RQ-' + crypto.randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase();
const clean = v => typeof v === 'string' ? v.trim() : v;
const msg = e => e?.message || 'حدث خطأ غير متوقع.';
const allowedPhotos = ['image/jpeg', 'image/png', 'image/webp'];
const groupFields = [['title','اسم المجموعة'], ['owner','اسم مالك المجموعة'], ['notes','نبذة عن المجموعة']];
const pieceFields = [['title','اسم القطعة'], ['number','الرقم الأرشيفي']];

let client = null, user = null, active = null, browsingAll = false, editing = null, editingPost = null, renderedVersion = 0;
let authPanel, authMessage, authForm, toolbar, archiveView = null, archiveReturnFocus = null;
let pieceQuery = '', selectedCategories = new Set(), selectedRegions = new Set(), selectedTypes = new Set();
let cachedPieces = [], cachedMedia = new Map(), cachedRenderId = 0, collectionIntroPassed = false;

function detectRegionKey(record){
  const saved = record && record.catalog_data ? record.catalog_data.region_theme : '';
  if (saved && RAQEEM_REGION_THEMES[saved]) return saved;
  const ctx = record && record.catalog_data && record.catalog_data.context ? record.catalog_data.context : {};
  const text = ((ctx.cultural_region || '') + ' ' + (ctx.administrative_region_city || '')).trim();
  if (/وسط|نجد|الرياض|القصيم|حائل/.test(text)) return 'central';
  if (/غرب|حجاز|مكة|جدة|المدينة|الطائف/.test(text)) return 'western';
  if (/شرق|الأحساء|الدمام|الخبر|القطيف/.test(text)) return 'eastern';
  if (/شمال|تبوك|الجوف|الحدود/.test(text)) return 'northern';
  if (/جنوب|عسير|الباحة|جازان|نجران|أبها/.test(text)) return 'southern';
  return '';
}
function getAdminRegionLabel(record){
  const val = clean(record?.catalog_data?.context?.administrative_region_city);
  if (val) return val;
  const key = detectRegionKey(record);
  return RAQEEM_REGION_THEMES[key]?.label || '';
}
function isMuniraCollection(group){
  return /منيرة\s*السناني/.test(`${group?.title || ''} ${group?.owner || ''}`);
}
function removeCollectionIntro(){
  $('#rq-collection-intro')?.remove();
  $('#rq-archive-shell')?.classList.remove('is-intro-only');
}
function ensureCollectionIntro(group){
  removeCollectionIntro();
  if (!group || !isMuniraCollection(group)) return;
  const shell = $('#rq-archive-shell');
  const card = el('section'); card.id = 'rq-collection-intro'; card.className = 'rq-collection-intro';
  const eyebrow = el('div', 'ملف تعريفي بالمجموعة'); eyebrow.className = 'rq-intro-eyebrow';
  card.append(eyebrow, el('h3', group.title || 'مجموعة منيرة السناني'), el('p', group.notes || 'مجموعة أزياء خاصة تُوثَّق ضمن أرشيف «رَقيم».'));
  const meta = el('div'); meta.className = 'rq-collection-meta';
  if (group.owner) meta.append(el('span', 'صاحبة المجموعة: ' + group.owner));
  if (group.short_code) meta.append(el('span', 'الرمز: ' + group.short_code));
  meta.append(el('span', 'عدد القطع المسجّلة: ' + cachedPieces.length));
  card.append(meta);
  const actions = el('div'); actions.className = 'rq-collection-actions';
  if (!collectionIntroPassed) {
    actions.append(action('الدخول لاستعراض صور المقتنيات ←', () => { collectionIntroPassed = true; removeCollectionIntro(); renderFilteredPieces(); }));
  } else {
    const backBtn = action('العودة إلى الصفحة التعريفية', () => { collectionIntroPassed = false; ensureCollectionIntro(group); });
    backBtn.className = 'ghost'; actions.append(backBtn);
  }
  const editBtn = action('تعديل بيانات المجموعة', () => openForm(group));
  editBtn.className = 'ghost'; actions.append(editBtn); card.append(actions);
  if (shell) { shell.before(card); shell.classList.toggle('is-intro-only', !collectionIntroPassed); }
  else { $('#list').before(card); }
}

function installStyles(){
  const css = document.createElement('style');
  css.textContent = `
    #raqeem-auth-gate[hidden],#raqeem-toolbar[hidden]{display:none!important}
    #raqeem-auth-gate{position:fixed;inset:0;background:#f7f2e7;z-index:9000;display:grid;place-items:center;padding:20px;direction:rtl}
    #raqeem-auth-gate .panel{width:min(100%,440px);padding:30px;background:#fbf8f2;border:1px solid #b18d69;border-radius:14px}
    #raqeem-auth-gate label{display:block;margin:13px 0 5px}
    #raqeem-auth-gate input{width:100%;padding:11px;border:1px solid #b18d69;border-radius:8px;direction:ltr}
    #raqeem-auth-gate button{margin-top:15px;padding:10px 16px;border:0;border-radius:8px;background:#7d352f;color:#fbf8f2;cursor:pointer}
    #raqeem-auth-gate .message{white-space:pre-wrap;color:#7d352f;min-height:25px}
    #raqeem-toolbar{position:fixed;bottom:14px;left:14px;z-index:100;background:#fbf8f2;border:1px solid #b18d69;border-radius:12px;padding:8px 12px;display:flex;gap:12px;align-items:center}
    #fields details{border:1px solid #d5c9b7;border-radius:10px;margin:10px 0;padding:9px 12px;background:#fff}
    #fields .raqeem-form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:13px}
    .rq-collection-intro{background:#fbf8f2;border:1px solid #b18d69;border-radius:10px;padding:24px;margin:0 0 18px}
    .rq-collection-meta{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}
    .rq-collection-meta span{background:#f7f2e7;border:1px solid #d5c9b7;border-radius:999px;padding:4px 12px;font-size:13px}
    .rq-collection-actions{display:flex;flex-wrap:wrap;gap:10px}
    #rq-archive-shell.is-intro-only .rq-browse-main>.rq-piece-filter,#rq-archive-shell.is-intro-only #list,#rq-archive-shell.is-intro-only #rq-facets-aside{display:none}
    .rq-archive-shell{display:grid;grid-template-columns:270px minmax(0,1fr);gap:22px;align-items:start}
    .rq-facets-aside{background:#fbf8f2;border:1px solid #b18d69;border-radius:8px;overflow:hidden;position:sticky;top:18px}
    .rq-facets-head{background:#714b38;color:#fbf8f2;padding:12px 16px;font-weight:700}
    .rq-facet-group{border-bottom:1px solid #e5d6bd}
    .rq-facet-group summary{padding:12px 16px;font-weight:700;cursor:pointer}
    .rq-facet-options{padding:0 16px 12px;display:grid;gap:7px}
    .rq-clear-filters{width:calc(100% - 28px);margin:14px;background:#7d352f;color:#fbf8f2;border:0;border-radius:6px;padding:9px 12px;cursor:pointer}
    .rq-piece-filter{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 16px;padding:12px;background:#fbf8f2;border:1px solid #d5c9b7;border-radius:8px}
    .rq-piece-filter input{flex:1 1 240px;padding:9px 12px;border:1px solid #b18d69;border-radius:6px}
    #records #list.raqeem-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
    #records #list.raqeem-grid>article{display:flex;flex-direction:column;padding:12px;background:var(--rq-card-bg,#fbf8f2);border:1px solid var(--rq-card-border,#d5c9b7);border-top:4px solid var(--rq-card-accent,#b18d69);border-radius:6px}
    #records #list.raqeem-grid>article img{order:-1;width:100%;height:220px;object-fit:contain;background:#f7f2e7;margin-bottom:12px}
    #raqeem-record-page{position:fixed;inset:0;z-index:5000;overflow-y:auto;background:#f7f2e7;padding:24px}
    @media(max-width:920px){.rq-archive-shell{grid-template-columns:1fr}#records #list.raqeem-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  document.head.append(css);
}

function installAuth(){
  authPanel = el('section'); authPanel.id = 'raqeem-auth-gate';
  const panel = el('div'); panel.className = 'panel';
  panel.append(el('h2','رَقيم | دخول إدارة الأرشيف'));
  authForm = el('form');
  const emailLabel = el('label','البريد الإلكتروني'); const email = el('input'); email.type='email'; email.required=true; emailLabel.append(email);
  const passLabel = el('label','كلمة المرور'); const pass = el('input'); pass.type='password'; pass.required=true; pass.minLength=6; passLabel.append(pass);
  const submit = el('button','دخول'); submit.type='submit';
  authForm.append(emailLabel,passLabel,submit); panel.append(authForm);
  authMessage = el('p'); authMessage.className = 'message'; panel.append(authMessage); authPanel.append(panel); document.body.append(authPanel);
  toolbar = el('div'); toolbar.id = 'raqeem-toolbar'; toolbar.hidden = true;
  const emailText = el('span'); emailText.id = 'raqeem-user-email';
  const signout = action('تسجيل خروج', async () => { await client.auth.signOut(); await applyUser(null); });
  toolbar.append(emailText, signout); document.body.append(toolbar);
  authForm.onsubmit = async ev => {
    ev.preventDefault(); submit.disabled = true; authMessage.textContent = '';
    try {
      const res = await client.auth.signInWithPassword({ email: clean(email.value), password: pass.value });
      assertOk(res); await applyUser(res.data.user);
    } catch (e) { authMessage.textContent = msg(e); }
    finally { submit.disabled = false; }
  };
}

function showSetup(m){ authPanel.hidden=false; toolbar.hidden=true; authForm.hidden=true; authMessage.textContent=m; }
async function applyUser(next){
  user = next || null; authPanel.hidden = Boolean(user); toolbar.hidden = !user;
  $('#raqeem-user-email').textContent = user?.email || '';
  if (!user) { active=null; browsingAll=false; collectionIntroPassed=false; editing=null; editingPost=null; removeCollectionIntro(); $('#list').replaceChildren(); $('#blogList')?.replaceChildren(); unwrapArchiveShell(); return; }
  await render();
  await renderBlog();
}
async function loadSupabase(){
  const sdk = await import('https://esm.sh/@supabase/supabase-js@2');
  return sdk.createClient(RAQEEM_SUPABASE_URL, RAQEEM_PUBLISHABLE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
}

const normalizeCollection = r => ({ ...r, title: r.name, owner: r.owner_name || '', notes: r.description || '' });
const normalizePiece = r => ({ ...r, title: r.item_name || '', number: r.accession_number || '' });
async function getCollections(){ return (assertOk(await client.from('archive_collections').select('id,name,short_code,description,owner_name,created_at').order('created_at',{ascending:false}))||[]).map(normalizeCollection); }
async function getPieces(id){ return (assertOk(await client.from('archive_items').select('id,collection_id,accession_number,item_name,catalog_status,publication_level,form_version,catalog_data,created_at').eq('collection_id',id).order('created_at',{ascending:false}))||[]).map(normalizePiece); }
async function getAllPieces(){ return (assertOk(await client.from('archive_items').select('id,collection_id,accession_number,item_name,catalog_status,publication_level,form_version,catalog_data,created_at').order('created_at',{ascending:false}))||[]).map(normalizePiece); }

function createField(field, record, section){
  const wrap = el('div'); wrap.className = 'raqeem-field';
  const key = 'raqeem_' + section + '_' + field.key;
  const label = el('label', field.label); label.htmlFor = key; wrap.append(label);
  const initial = record?.catalog_data?.[section]?.[field.key] ?? '';
  let input;
  if (field.type === 'select') {
    input = el('select'); input.append(new Option('— غير محدد —',''));
    for (const c of field.choices || []) if (c) input.append(new Option(c, c));
    input.value = String(initial || '');
  } else if (field.type === 'textarea') {
    input = el('textarea'); input.value = String(initial || '');
  } else {
    input = el('input'); input.type = field.type === 'number' ? 'number' : 'text'; input.value = String(initial ?? '');
  }
  input.name = key; input.id = key; wrap.append(input); return wrap;
}
function addCatalogFields(record){
  const rCard = el('details'); rCard.open = true; rCard.append(el('summary','لون البطاقة حسب المنطقة'));
  const rSel = el('select'); rSel.name = 'region_theme'; rSel.append(new Option('تلقائي',''));
  for (const [k,v] of Object.entries(RAQEEM_REGION_THEMES)) rSel.append(new Option(v.label, k));
  rSel.value = record?.catalog_data?.region_theme || ''; rCard.append(rSel); $('#fields').append(rCard);
  for (const sec of RAQEEM_CATALOG_SPEC.sections){
    const d = el('details'); d.append(el('summary', sec.title));
    const g = el('div'); g.className = 'raqeem-form-grid';
    for (const f of sec.fields) g.append(createField(f, record, sec.code));
    d.append(g); $('#fields').append(d);
  }
}
function collectCatalogData(form, record){
  const data = structuredClone(record?.catalog_data || {});
  const t = String(clean(form.get('region_theme')) || '');
  data.region_theme = RAQEEM_REGION_THEMES[t] ? t : null;
  for (const sec of RAQEEM_CATALOG_SPEC.sections){
    data[sec.code] ||= {};
    for (const f of sec.fields){
      const raw = clean(form.get('raqeem_' + sec.code + '_' + f.key));
      data[sec.code][f.key] = raw === '' || raw == null ? null : (f.type === 'number' ? Number(raw) : raw);
    }
  }
  return data;
}
function openForm(record){
  editing = record; editingPost = null; $('#fields').replaceChildren(); $('#error').textContent = '';
  const formEl = $('dialog').querySelector('form') || $('form');
  if (formEl) formEl.onsubmit = saveForm;
  const isPiece = Boolean(active || record?.collection_id);
  $('#formTitle').textContent = (record ? 'تعديل ' : 'إضافة ') + (isPiece ? 'قطعة' : 'مجموعة');
  for (const [k,l] of isPiece ? pieceFields : groupFields){
    const wrap = el('label', l); const inp = el(k === 'notes' ? 'textarea' : 'input');
    inp.name = k; inp.required = k === 'title'; inp.value = record?.[k] || ''; wrap.append(inp); $('#fields').append(wrap);
  }
  if (isPiece){ addCatalogFields(record); const f = el('input'); f.type='file'; f.name='photo'; f.accept=allowedPhotos.join(','); $('#fields').append(el('label','صورة القطعة'), f); }
  $('dialog').showModal();
}
async function attachPhoto(itemId, collectionId, file){
  if (!allowedPhotos.includes(file.type)) throw Error('صيغة الصورة غير مدعومة.');
  const ext = ({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'})[file.type];
  const path = `${user.id}/${collectionId}/${itemId}/${crypto.randomUUID()}.${ext}`;
  assertOk(await client.storage.from(RAQEEM_BUCKET).upload(path, file, { contentType: file.type, upsert: false }));
  assertOk(await client.from('archive_media').insert({ item_id: itemId, storage_path: path, file_name: file.name, media_type: 'image', is_publicly_approved: false }));
}
async function saveForm(ev){
  ev.preventDefault(); if (!user) return;
  const form = new FormData(ev.target), title = clean(form.get('title'));
  if (!title) return;
  const isPiece = Boolean(active || editing?.collection_id);
  const colId = active?.id || editing?.collection_id;
  if (!isPiece){
    const payload = { name: title, owner_name: clean(form.get('owner')) || null, description: clean(form.get('notes')) || null };
    if (editing){
      const upd = assertOk(await client.from('archive_collections').update(payload).eq('id', editing.id).select('id,name,short_code,description,owner_name,created_at').single());
      if (active?.id === editing.id) active = normalizeCollection(upd);
    } else {
      assertOk(await client.from('archive_collections').insert({ ...payload, short_code: slugCode() }).select('id').single());
    }
  } else {
    const payload = { collection_id: colId, item_name: title, accession_number: clean(form.get('number')) || null, catalog_data: collectCatalogData(form, editing), form_version: 2 };
    let id;
    if (editing){ assertOk(await client.from('archive_items').update(payload).eq('id', editing.id).select('id').single()); id = editing.id; }
    else { id = assertOk(await client.from('archive_items').insert(payload).select('id').single()).id; }
    const photo = form.get('photo'); if (photo instanceof File && photo.size) await attachPhoto(id, colId, photo);
  }
  $('dialog').close(); await render();
}
async function listMediaForItems(ids){
  if (!ids.length) return new Map();
  const rows = assertOk(await client.from('archive_media').select('item_id,storage_path,file_name').in('item_id', ids).eq('media_type','image').order('created_at',{ascending:true})) || [];
  const map = new Map(); for (const r of rows) if (!map.has(r.item_id)) map.set(r.item_id, r); return map;
}
function closeArchiveRecord(){ if (!archiveView) return; archiveView.remove(); archiveView = null; document.body.style.overflow = ''; if (archiveReturnFocus?.isConnected) archiveReturnFocus.focus(); }
async function showArchiveRecord(record){
  closeArchiveRecord(); archiveReturnFocus = document.activeElement;
  const page = el('section'); page.id = 'raqeem-record-page';
  const top = el('div'); top.append(el('span', record.title), action('→ العودة', closeArchiveRecord), action('تعديل', () => { closeArchiveRecord(); openForm(record); }));
  page.append(top);
  const data = record.catalog_data || {};
  for (const sec of RAQEEM_CATALOG_SPEC.sections){
    const d = el('details'); d.append(el('summary', sec.title));
    for (const f of sec.fields){ const v = data[sec.code]?.[f.key]; if (v != null && v !== '') d.append(el('p', f.label + ': ' + v)); }
    page.append(d);
  }
  const media = assertOk(await client.from('archive_media').select('storage_path,file_name').eq('item_id', record.id).eq('media_type','image')) || [];
  for (const m of media){
    const u = await client.storage.from(RAQEEM_BUCKET).createSignedUrl(m.storage_path, 900);
    if (!u.error && u.data?.signedUrl){ const img = el('img'); img.src = u.data.signedUrl; img.style.maxWidth = '420px'; page.append(img); }
  }
  document.body.append(page); archiveView = page; document.body.style.overflow = 'hidden';
}

function resetFilters(){ pieceQuery=''; selectedCategories.clear(); selectedRegions.clear(); selectedTypes.clear(); }
function unwrapArchiveShell(){ const s=$('#rq-archive-shell'), l=$('#list'); if (s && l){ s.before(l); s.remove(); } }
function ensureArchiveShell(){
  let shell = $('#rq-archive-shell'); const list = $('#list');
  if (!shell){
    shell = el('div'); shell.id = 'rq-archive-shell'; shell.className = 'rq-archive-shell';
    const aside = el('aside'); aside.id = 'rq-facets-aside'; aside.className = 'rq-facets-aside';
    const main = el('div'); main.className = 'rq-browse-main';
    const bar = el('div'); bar.className = 'rq-piece-filter';
    const search = el('input'); search.type = 'search'; search.placeholder = 'ابحثي باسم القطعة أو الرقم الأرشيفي...';
    search.oninput = () => { pieceQuery = search.value; renderFilteredPieces(); };
    const count = el('span'); count.id = 'rq-filter-count';
    bar.append(search, count); list.before(shell); main.append(bar, list); shell.append(aside, main);
  }
  renderFacets();
}
function makeFacetGroup(title, options, set){
  const d = el('details'); d.className='rq-facet-group'; d.open=true; d.append(el('summary',title));
  const w = el('div'); w.className='rq-facet-options';
  for (const o of options){ const l=el('label'); const c=el('input'); c.type='checkbox'; c.checked=set.has(o); c.onchange=()=>{ c.checked?set.add(o):set.delete(o); renderFilteredPieces(); }; l.append(c,el('span',o)); w.append(l); }
  d.append(w); return d;
}
function renderFacets(){
  const aside = $('#rq-facets-aside'); if (!aside) return; aside.replaceChildren(el('div','الفئات والتصفية')); aside.firstChild.className='rq-facets-head';
  const regions = [...new Set(cachedPieces.map(getAdminRegionLabel).filter(Boolean))].sort();
  const types = [...new Set(cachedPieces.map(r => clean(r.catalog_data?.identity?.object_type)).filter(Boolean))].sort();
  aside.append(makeFacetGroup('الفئة',['نسائي','رجالي','أطفال'],selectedCategories), makeFacetGroup('المنطقة الإدارية',regions,selectedRegions), makeFacetGroup('نوع القطعة',types,selectedTypes));
  const clr = action('✕ إزالة الفلاتر', () => { resetFilters(); renderFacets(); renderFilteredPieces(); }); clr.className='rq-clear-filters'; aside.append(clr);
}
function matchesPieceFilter(row){
  if (selectedCategories.size && !selectedCategories.has(clean(row.catalog_data?.identity?.category)||'')) return false;
  if (selectedRegions.size && !selectedRegions.has(getAdminRegionLabel(row))) return false;
  if (selectedTypes.size && !selectedTypes.has(clean(row.catalog_data?.identity?.object_type)||'')) return false;
  const q = clean(pieceQuery).toLowerCase(); if (!q) return true;
  return [row.title, row.number, getAdminRegionLabel(row), row.catalog_data?.identity?.object_type].filter(Boolean).join(' ').toLowerCase().includes(q);
}
async function renderFilteredPieces(){
  const renderId = cachedRenderId, filtered = cachedPieces.filter(matchesPieceFilter);
  const c = $('#rq-filter-count'); if (c) c.textContent = `${filtered.length} من ${cachedPieces.length} قطعة`;
  $('#list').replaceChildren();
  for (const row of filtered){
    const card = el('article');
    const t = RAQEEM_REGION_THEMES[detectRegionKey(row)];
    if (t){ card.style.setProperty('--rq-card-bg',t.bg); card.style.setProperty('--rq-card-border',t.border); card.style.setProperty('--rq-card-accent',t.accent); }
    card.append(el('h3', row.title));
    if (row.number) card.append(el('p', 'الرقم الأرشيفي — ' + row.number));
    const p = cachedMedia.get(row.id);
    if (p){ const img=el('img'); img.alt=row.title; card.append(img); const u=await client.storage.from(RAQEEM_BUCKET).createSignedUrl(p.storage_path,1800); if(!u.error&&u.data?.signedUrl&&renderId===cachedRenderId)img.src=u.data.signedUrl; }
    const acts = el('div'); acts.className='actions';
    acts.append(action('عرض البطاقة', () => showArchiveRecord(row)), action('تعديل', () => openForm(row)));
    card.append(acts); $('#list').append(card);
  }
}
async function render(){
  if (!user) return; const renderId=++renderedVersion, group=active, allMode=browsingAll, showing=Boolean(group||allMode);
  const rows = group ? await getPieces(group.id) : (allMode ? await getAllPieces() : await getCollections());
  if (renderId!==renderedVersion||active!==group||browsingAll!==allMode) return;
  $('#back').hidden=!showing; $('#browseAll').hidden=showing; $('#add').hidden=allMode;
  $('#heading').textContent = group ? group.title : (allMode ? 'استعراض كل المقتنيات' : 'مجموعات الأزياء');
  $('#add').textContent = group ? '＋ إضافة قطعة' : '＋ إضافة مجموعة';
  $('#list').replaceChildren(); $('#list').classList.toggle('raqeem-grid', showing);
  if (!showing){
    collectionIntroPassed=false; removeCollectionIntro(); unwrapArchiveShell(); resetFilters();
    for (const r of rows){
      const card=el('article'); card.append(el('h3',r.title));
      if (r.owner) card.append(el('p','اسم مالك المجموعة — '+r.owner));
      const acts=el('div'); acts.className='actions';
      acts.append(action('فتح المجموعة',()=>{active=r;browsingAll=false;collectionIntroPassed=false;resetFilters();render();}), action('تعديل المجموعة',()=>openForm(r)));
      card.append(acts); $('#list').append(card);
    }
    return;
  }
  cachedPieces=rows; cachedMedia=await listMediaForItems(rows.map(x=>x.id)); cachedRenderId=renderId;
  ensureArchiveShell();
  if (group) ensureCollectionIntro(group); else { collectionIntroPassed=false; removeCollectionIntro(); }
  await renderFilteredPieces();
}

async function getBlogPosts() {
  return assertOk(await client.from('blog_posts').select('*').order('created_at', { ascending: false })) || [];
}
async function renderBlog() {
  const wrap = $('#blogList');
  if (!wrap || !user) return;
  let posts = [];
  try { posts = await getBlogPosts(); } catch (e) { wrap.textContent = 'تأكدي من إنشاء جدول blog_posts في Supabase.'; return; }
  wrap.replaceChildren();
  if (!posts.length) {
    const empty = el('div', 'لا توجد مقالات مضافة بعد.');
    empty.className = 'blank';
    wrap.append(empty);
    return;
  }
  for (const post of posts) {
    const card = el('article');
    card.className = 'card-soft';
    if (post.cover_path) {
      const img = el('img');
      img.alt = post.title;
      img.style.width = '100%';
      img.style.maxHeight = '200px';
      img.style.objectFit = 'cover';
      img.style.borderRadius = '6px';
      const u = await client.storage.from(RAQEEM_BUCKET).createSignedUrl(post.cover_path, 1800);
      if (!u.error && u.data?.signedUrl) img.src = u.data.signedUrl;
      card.append(img);
    }
    if (post.category) {
      const cat = el('span', post.category);
      cat.className = 'blog-meta';
      card.append(cat);
    }
    card.append(el('h3', post.title));
    if (post.excerpt) card.append(el('p', post.excerpt));
    const acts = el('div');
    acts.className = 'actions';
    acts.append(
      action('قراءة', () => alert((post.title || '') + '\n\n' + (post.body || post.excerpt || ''))),
      action('تعديل', () => openBlogForm(post)),
      action('حذف', async () => {
        if (!confirm('حذف هذا الموضوع؟')) return;
        assertOk(await client.from('blog_posts').delete().eq('id', post.id));
        await renderBlog();
      })
    );
    card.append(acts);
    wrap.append(card);
  }
}
function openBlogForm(post) {
  editingPost = post || null; editing = null;
  $('#fields').replaceChildren();
  $('#error').textContent = '';
  $('#formTitle').textContent = editingPost ? 'تعديل موضوع' : 'إضافة موضوع جديد';
  for (const [k, l, t] of [
    ['b_title', 'عنوان الموضوع', 'input'],
    ['b_category', 'التصنيف (مثال: الأرشفة الرقمية)', 'input'],
    ['b_excerpt', 'نبذة مختصرة', 'textarea'],
    ['b_body', 'نص الموضوع الكامل', 'textarea']
  ]) {
    const lbl = el('label', l);
    const inp = el(t);
    inp.name = k;
    inp.required = k === 'b_title';
    const map = { b_title: 'title', b_category: 'category', b_excerpt: 'excerpt', b_body: 'body' };
    inp.value = editingPost?.[map[k]] || '';
    lbl.append(inp);
    $('#fields').append(lbl);
  }
  const f = el('input');
  f.type = 'file';
  f.name = 'b_cover';
  f.accept = allowedPhotos.join(',');
  const fl = el('label', 'صورة الموضوع (اختياري)');
  fl.append(f);
  $('#fields').append(fl);
  const formEl = $('dialog').querySelector('form') || $('form');
  formEl.onsubmit = async ev => {
    ev.preventDefault();
    try {
      const fd = new FormData(ev.target);
      let coverPath = editingPost?.cover_path || null;
      const file = fd.get('b_cover');
      if (file instanceof File && file.size) {
        const ext = ({ 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' })[file.type] || 'jpg';
        coverPath = `${user.id}/blog/${crypto.randomUUID()}.${ext}`;
        assertOk(await client.storage.from(RAQEEM_BUCKET).upload(coverPath, file, { contentType: file.type, upsert: false }));
      }
      const payload = {
        title: clean(fd.get('b_title')),
        category: clean(fd.get('b_category')) || null,
        excerpt: clean(fd.get('b_excerpt')) || null,
        body: clean(fd.get('b_body')) || null,
        cover_path: coverPath
      };
      if (editingPost) assertOk(await client.from('blog_posts').update(payload).eq('id', editingPost.id));
      else assertOk(await client.from('blog_posts').insert(payload));
      $('dialog').close();
      await renderBlog();
    } catch (e) {
      $('#error').textContent = msg(e);
    }
  };
  $('dialog').showModal();
}

async function backup(){
  const b=$('#backup'); b.disabled=true;
  try {
    const collections=(await client.from('archive_collections').select('*')).data||[];
    const items=(await client.from('archive_items').select('*')).data||[];
    const media=(await client.from('archive_media').select('*')).data||[];
    const url=URL.createObjectURL(new Blob([JSON.stringify({exported_at:new Date().toISOString(),collections,items,media},null,2)],{type:'application/json'}));
    const a=el('a'); a.href=url; a.download='raqeem-backup.json'; a.click(); URL.revokeObjectURL(url);
  } finally { b.disabled=false; }
}
async function boot(){
  installStyles(); installAuth();
  $('#back').onclick=()=>{active=null;browsingAll=false;collectionIntroPassed=false;resetFilters();removeCollectionIntro();render();};
  $('#browseAll').onclick=()=>{active=null;browsingAll=true;collectionIntroPassed=false;resetFilters();removeCollectionIntro();render();};
  $('#add').onclick=()=>openForm(null);
  const addPostBtn = $('#addPost');
  if (addPostBtn) addPostBtn.onclick = () => openBlogForm(null);
  $('#cancel').onclick=()=>$('dialog').close();
  $('#backup').onclick=backup;
  try {
    client = await loadSupabase();
    client.auth.onAuthStateChange((_ev,s)=>{ if(s?.user?.id!==user?.id) applyUser(s?.user||null); });
    const { data, error } = await client.auth.getUser();
    if (error && error.name !== 'AuthSessionMissingError') throw error;
    await applyUser(data?.user || null);
  } catch (e) { showSetup('تعذر الاتصال بـSupabase: ' + msg(e)); }
}
boot();
