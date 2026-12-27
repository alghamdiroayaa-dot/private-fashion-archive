const ctx=document.querySelector('canvas').getContext('2d');
ctx.fillStyle='#522633';ctx.fillRect(0,0,780,510);
for(let n=0;n<780;n+=3){ctx.fillStyle=n%2?'#803e423e':'#24181f50';ctx.fillRect(n,0,1,510);ctx.fillRect(0,n,780,1)}
const hues=['#ccaa79','#e8cf9e','#b25e50','#c58b65'];
function stitch(x,y,color){ctx.lineWidth=2.2;ctx.strokeStyle=color;ctx.beginPath();ctx.moveTo(x-3,y-3);ctx.lineTo(x+3,y+3);ctx.moveTo(x+3,y-3);ctx.lineTo(x-3,y+3);ctx.stroke()}
for(let j=0;j<65;j++)for(let i=0;i<99;i++){
 const band=Math.min(j,64-j),x=Math.abs(i%24-12),y=Math.abs((j+3)%24-12),d=x+y;
 let color=null;
 if(band===2||band===8||band===11)color=hues[0];
 else if(band>=4&&band<=6&&(i+j)%4<2)color=hues[2];
 else if(band>13){if(d===11||d===9)color=hues[d===11?1:2];else if(d<7&&(x===y||x===0||y===0))color=hues[3];else if(d>17&&(x===y||x===12||y===12))color=hues[0]}
 if(color)stitch(i*8,j*8,color)
}

/*
- رَقيم — عرض بطاقة المقتنى المحسَّن (v3) متصل بـ Supabase
- يُستبدَل بها ملف archive.js القديم مع الاحتفاظ بملف index.html الحالي.
- بيانات الاتصال العامة فقط، لا تضعي هنا secret/service_role.
- عنوان Supabase ومفتاح Publishable مضبوطَان. لا تضعي أي مفتاح secret/service_role هنا.
 */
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
const RAQEEM_CATALOG_SPEC = {"title":"رَقيم | بطاقة توثيق المقتنى الأرشيفية","version":2,"basis":"حقول أرشيفية منتقاة من النموذج الثاني (التوثيق الميداني) في ملف النماذج الثلاثة؛ لا تُنقل قوائم تقييم القطع والتصوير والقياس أو المتابعة الميدانية إلى بطاقة الأرشيف.","sections":[{"code":"identity","title":"التعريف والتصنيف","fields":[{"key":"local_name","label":"الاسم المحلي أو الشعبي","type":"text"},{"key":"object_type","label":"نوع القطعة","type":"text"},{"key":"category","label":"الفئة أو التصنيف","type":"text"},{"key":"parts_count","label":"عدد الأجزاء","type":"number"},{"key":"parts_description","label":"وصف الأجزاء المرتبطة","type":"textarea"},{"key":"related_objects","label":"قطع أو مواد أرشيفية مرتبطة","type":"text"}]},{"code":"provenance","title":"المصدر والمعلومات التاريخية","fields":[{"key":"acquisition_source","label":"مصدر القطعة أو الاقتناء (إن عُرف)","type":"text"},{"key":"acquisition_method","label":"طريقة الاقتناء","type":"select","choices":["","شراء","إهداء","إرث","إعارة","غير معروف","أخرى"]},{"key":"historical_period","label":"الفترة التاريخية","type":"text"},{"key":"approximate_date","label":"التاريخ التقريبي للقطعة","type":"text"},{"key":"information_source","label":"مصدر المعلومات التاريخية","type":"text"},{"key":"certainty","label":"درجة التأكد من المعلومات","type":"select","choices":["","مؤكد","مرجح","غير مؤكد","مجهول"]}]},{"code":"context","title":"السياق الثقافي والاجتماعي","fields":[{"key":"cultural_region","label":"المنطقة الثقافية","type":"text"},{"key":"administrative_region_city","label":"المنطقة الإدارية أو المدينة","type":"text"},{"key":"use_or_occasion","label":"الاستخدام أو المناسبة","type":"text"},{"key":"age_or_social_group","label":"الفئة العمرية أو الاجتماعية (إذا ثبتت)","type":"text"},{"key":"wearing_method","label":"طريقة الارتداء","type":"textarea"},{"key":"cultural_significance","label":"الدلالة الثقافية والاجتماعية (موثقة)","type":"textarea"},{"key":"item_story","label":"قصة القطعة أو خلفيتها المصرح بها","type":"textarea"}]},{"code":"physical","title":"الوصف المادي والتقني","fields":[{"key":"objective_description","label":"وصف موضوعي للقطعة","type":"textarea"},{"key":"primary_material","label":"الخامة الأساسية","type":"text"},{"key":"secondary_materials","label":"الخامات الثانوية","type":"text"},{"key":"colors","label":"الألوان","type":"text"},{"key":"construction_or_sewing","label":"تقنية البناء أو الخياطة","type":"text"},{"key":"embroidery_or_decoration","label":"التطريز أو الزخرفة","type":"text"},{"key":"stitches_or_decorative_elements","label":"الغرز أو العناصر الزخرفية","type":"text"},{"key":"marks_or_patterns","label":"النقوش أو العلامات","type":"text"},{"key":"distinctive_features","label":"السمات المميزة","type":"textarea"}]},{"code":"dimensions","title":"القياسات بالسنتيمتر","fields":[{"key":"length","label":"الطول","type":"number"},{"key":"width","label":"العرض","type":"number"},{"key":"chest_width","label":"عرض الصدر","type":"number"},{"key":"shoulder_width","label":"عرض الكتف","type":"number"},{"key":"sleeve_length","label":"طول الكم","type":"number"},{"key":"sleeve_width","label":"عرض الكم","type":"number"},{"key":"hem_width","label":"عرض الأسفل","type":"number"},{"key":"additional_measurement","label":"قياس إضافي (مع ذكر وحدته)","type":"text"}]},{"code":"condition","title":"الحالة المادية للقطعة","fields":[{"key":"overall_condition","label":"تقدير الحالة العامة","type":"select","choices":["","مستقرة","جيدة","متوسطة","ضعيفة","حرجة"]},{"key":"condition_description","label":"وصف حالة القطعة","type":"textarea"},{"key":"damage_manifestations","label":"مظاهر التلف الظاهرة (إن وجدت)","type":"textarea"},{"key":"previous_repairs","label":"إصلاحات سابقة معروفة (إن وجدت)","type":"textarea"}]},{"code":"rights","title":"نسبة الملكية وحقوق العرض","fields":[{"key":"ownership_attribution","label":"صيغة نسبة القطعة أو المجموعة لصاحبها","type":"text"},{"key":"image_rights","label":"نسبة حقوق صور القطعة","type":"text"},{"key":"citation_text","label":"صيغة الاستشهاد المقترحة","type":"textarea"},{"key":"use_restrictions","label":"شروط استخدام الصور والمعلومات المصرّح بها","type":"textarea"}]}]};

const $ = selector => document.querySelector(selector);
const el = (tag, text) => { const node = document.createElement(tag); if (text != null) node.textContent = text; return node; };
const action = (text, fn) => { const b = el('button', text); b.type = 'button'; b.onclick = fn; return b; };
const assertOk = result => { if (result.error) throw result.error; return result.data; };
const slugCode = () => 'RQ-' + crypto.randomUUID().replaceAll('-', '').slice(0, 12).toUpperCase();
const clean = value => typeof value === 'string' ? value.trim() : value;
const displayMessage = error => error?.message || 'حدث خطأ غير متوقع. أعيدي المحاولة.';
const allowedPhotos = ['image/jpeg', 'image/png', 'image/webp'];
const publicationCode = {'عام':'public', 'بحثي مقيد':'research_restricted', 'خاص':'private', 'يحتاج تأكيد':'needs_confirmation'};
const groupFields = [['title','اسم المجموعة'], ['owner','اسم مالك المجموعة'], ['notes','نبذة عن المجموعة']];
const pieceFields = [['title','اسم القطعة'], ['number','الرقم الأرشيفي']];
let client = null, user = null, active = null, editing = null, renderedVersion = 0;
let authPanel, authMessage, authForm, authMode = 'login', toolbar;
let archiveView = null, archiveReturnFocus = null;
let pieceQuery = '', pieceRegionFilter = '', cachedPieces = [], cachedMedia = new Map(), cachedRenderId = 0;

function detectRegionKey(record){
  const saved = record?.catalog_data?.region_theme;
  if (saved && RAQEEM_REGION_THEMES[saved]) return saved;
  const text = String(record?.catalog_data?.context?.cultural_region || '').trim();
  if (/وسط|نجد|الرياض|القصيم|حائل/.test(text)) return 'central';
  if (/غرب|حجاز|مكة|جدة|المدينة|الطائف/.test(text)) return 'western';
  if (/شرق|الأحساء|الدمام|الخبر|القطيف/.test(text)) return 'eastern';
  if (/شمال|تبوك|الجوف|الحدود/.test(text)) return 'northern';
  if (/جنوب|عسير|الباحة|جازان|نجران|أبها/.test(text)) return 'southern';
  return '';
}

function installStyles(){
  const css = document.createElement('style');
  css.textContent = `
    #raqeem-auth-gate[hidden], #raqeem-toolbar[hidden] {display:none!important}
    #raqeem-auth-gate{position:fixed;inset:0;background:#faf7f3;z-index:9000;display:grid;place-items:center;overflow-y:auto;padding:20px;direction:rtl;font-family:inherit}
    #raqeem-auth-gate .panel{width:min(100%,440px);padding:30px;background:white;border:1px solid #dbcdd0;border-radius:18px;box-shadow:0 15px 60px #30171b18}
    #raqeem-auth-gate h2{margin:0 0 8px;color:#522633}
    #raqeem-auth-gate p{line-height:1.7;color:#575454}
    #raqeem-auth-gate label{display:block;font-weight:600;margin:13px 0 5px}
    #raqeem-auth-gate input{display:block;box-sizing:border-box;width:100%;padding:11px;border:1px solid #c5b9b9;border-radius:10px;font:inherit;direction:ltr}
    #raqeem-auth-gate button{cursor:pointer;margin-top:15px;padding:10px 16px;border:0;border-radius:10px;background:#522633;color:white;font:inherit}
    #raqeem-auth-gate .link{color:#522633;background:transparent;border:0;text-decoration:underline}
    #raqeem-auth-gate .message{white-space:pre-wrap;color:#782735;min-height:25px}
    #raqeem-toolbar{position:fixed;bottom:14px;left:14px;z-index:100;background:#ffffffeb;border:1px solid #e1d6d8;border-radius:14px;padding:8px 12px;direction:rtl;display:flex;gap:12px;align-items:center;box-shadow:0 3px 15px #1910101a}
    #raqeem-toolbar span{font-size:12px;max-width:210px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    #raqeem-toolbar button{background:transparent;color:#522633;border:1px solid #522633;border-radius:8px;padding:5px 9px;cursor:pointer}
    dialog{max-height:92vh;overflow-y:auto}
    #fields details{border:1px solid #ded1d3;border-radius:12px;margin:10px 0;padding:9px 12px}
    #fields details summary{cursor:pointer;color:#522633;font-weight:700}
    #fields .raqeem-form-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:13px}
    #fields .raqeem-field{display:block;min-width:0}
    #fields .raqeem-field input:not([type=checkbox]),#fields .raqeem-field textarea,#fields .raqeem-field select{box-sizing:border-box;width:100%;font:inherit;min-height:38px}
    #fields .raqeem-field textarea{min-height:78px}
    #fields .raqeem-field .checks{display:flex;flex-direction:column;gap:5px}
    #fields .raqeem-field .checks label{display:flex;align-items:center;gap:8px}
    #fields .raqeem-field-wide{grid-column:1/-1}
    #fields .raqeem-fields-hint{font-size:12px;color:#65605f;margin-top:8px}
    #list img{max-width:100%;max-height:280px;object-fit:contain}
    /* شريط البحث والفلترة بالمنطقة داخل المجموعة */
    .rq-piece-filter{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 16px;padding:12px;background:#fbf8f2;border:1px solid #d5c9b7;border-radius:8px}
    .rq-piece-filter input,.rq-piece-filter select{flex:1 1 200px;min-width:180px;padding:9px 12px;border:1px solid #b18d69;border-radius:6px;background:#fff;color:#714b38;font:inherit}
    .rq-piece-filter .rq-filter-count{font-size:13px;color:#8f6a22;font-weight:500;white-space:nowrap}
    /* شبكة عرض المقتنيات داخل المجموعة (بطاقات فاتحة + ألوان المناطق الخمس) */
    #records #list.raqeem-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;align-items:stretch}
    #records #list.raqeem-grid>article{display:flex;flex-direction:column;padding:12px;background:var(--rq-card-bg,#fbf8f2);border:1px solid var(--rq-card-border,#d5c9b7);border-top:4px solid var(--rq-card-accent,#b18d69);border-radius:6px;overflow:hidden}
    #records #list.raqeem-grid>article img{order:-1;width:100%;height:240px;max-width:none;max-height:none;object-fit:contain;background:#f7f2e7;border:1px solid #e5d6bd;border-radius:4px;margin:0 0 12px;padding:8px}
    #records #list.raqeem-grid>article .rq-grid-placeholder{display:grid;place-items:center;width:100%;height:240px;margin-bottom:12px;background:#f7f2e7;border:1px solid #e5d6bd;border-radius:4px;color:#714b38;font-size:13px}
    #records #list.raqeem-grid>article h3{margin:0 0 6px;font-size:16px;line-height:1.45;color:var(--rq-card-accent,#714b38);text-align:center}
    #records #list.raqeem-grid>article p{margin:0;font-size:13px;color:#4a6274;text-align:center}
    #records #list.raqeem-grid>article p:not(.rq-grid-code):not(.rq-grid-region){display:none}
    #records #list.raqeem-grid>article .rq-grid-region{margin-top:4px;color:#8f6a22;font-weight:500}
    #records #list.raqeem-grid>article .actions{margin-top:auto;padding-top:12px;justify-content:center}
    #records #list.raqeem-grid>article .actions button{padding:7px 11px;font-size:12px}
    @media(max-width:1100px){#records #list.raqeem-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
    @media(max-width:820px){#records #list.raqeem-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:520px){#records #list.raqeem-grid{grid-template-columns:1fr}}
    /* رَقيم v3: شاشة مستقلة لقراءة بطاقة المقتنى، دون تغيير الهوية النهائية */
    #raqeem-record-page{position:fixed;inset:0;z-index:5000;overflow-y:auto;background:#f8f5ec;color:#352e27;direction:rtl;overscroll-behavior:contain}
    #raqeem-record-page *{box-sizing:border-box}
    #raqeem-record-page .rq-record-top{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:#faf7f1;border-bottom:1px solid #d8cbb8;padding:14px clamp(16px,4vw,56px)}
    #raqeem-record-page .rq-record-path{font-size:13px;color:#665e53;overflow-wrap:anywhere}
    #raqeem-record-page .rq-record-actions{display:flex;flex-wrap:wrap;gap:8px}
    #raqeem-record-page button{cursor:pointer;border-radius:5px;font:inherit;padding:8px 15px}
    #raqeem-record-page .rq-outline{background:transparent;border:1px solid #9c8890;color:#642c3c}
    #raqeem-record-page .rq-record-body{max-width:1350px;margin:0 auto;padding:clamp(18px,3vw,46px) clamp(16px,4vw,52px) 70px}
    #raqeem-record-page .rq-record-intro{margin-bottom:28px;padding-bottom:22px;border-bottom:1px solid #d8cbb8}
    #raqeem-record-page .rq-record-eyebrow{font-size:13px;color:#7b4a55;margin:0 0 8px}
    #raqeem-record-page .rq-record-intro h1{font-size:clamp(28px,3.3vw,45px);line-height:1.4;font-weight:600;margin:0 0 14px}
    #raqeem-record-page .rq-record-meta{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}
    #raqeem-record-page .rq-record-tag{display:inline-block;border:1px solid #d6cabc;padding:3px 11px;border-radius:100px;font-size:13px;background:#fffaf2;color:#5e514b}
    #raqeem-record-page .rq-record-note{font-size:13px;color:#71675e;margin:0}
    #raqeem-record-page .rq-record-layout{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(270px,.9fr);gap:clamp(16px,3vw,42px);align-items:start}
    #raqeem-record-page .rq-record-sections{min-width:0;display:grid;gap:12px;font-family:"Thmanyah Serif Display",Georgia,'Times New Roman',serif}
    #raqeem-record-page .rq-record-section{border:1px solid #b18d69;background:#e5d6bd;border-radius:9px;overflow:hidden;scroll-margin:90px}
    #raqeem-record-page .rq-record-section[open]{background:#fbf8f2}
    #raqeem-record-page .rq-record-section summary{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:15px 18px;color:#714b38;font-weight:700;cursor:pointer;list-style:none}
    #raqeem-record-page .rq-record-section summary::-webkit-details-marker{display:none}
    #raqeem-record-page .rq-record-section summary::after{content:'＋';font-weight:700;color:#7d352f;margin-right:auto}
    #raqeem-record-page .rq-record-section[open] summary::after{content:'−'}
    #raqeem-record-page .rq-record-count{font-size:12px;font-weight:500;color:#8f6a22;white-space:nowrap}
    #raqeem-record-page .rq-record-section[open] summary{border-bottom:1px solid #b18d69;background:#f7f2e7}
    #raqeem-record-page .rq-record-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 20px;padding:4px 18px 18px}
    #raqeem-record-page .rq-record-pair{min-width:0;padding:12px 0;border-bottom:1px solid #e5d6bd}
    #raqeem-record-page .rq-record-pair dt{color:#4a6274;font-size:13px;font-weight:500;line-height:1.65}
    #raqeem-record-page .rq-record-pair dd{margin:4px 0 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:15px;font-weight:400;line-height:1.8;color:#714b38}
    #raqeem-record-page .rq-record-pair.rq-wide{grid-column:1/-1}
    #raqeem-record-page .rq-record-empty{padding:13px 18px;color:#714b38;font-size:14px;margin:0}
    #raqeem-record-page .rq-record-aside{min-width:0;position:sticky;top:100px;border:1px solid #d5c9b7;background:#f1e9dc;padding:14px;border-radius:9px}
    #raqeem-record-page .rq-record-figure{display:grid;place-items:center;background:#e7dfd3;min-height:270px;border-radius:5px;overflow:hidden}
    #raqeem-record-page .rq-record-main-image{max-width:100%;width:100%;height:auto;max-height:480px;object-fit:contain;display:block}
    #raqeem-record-page .rq-record-placeholder{color:#6e6459;font-size:14px;padding:25px;text-align:center}
    #raqeem-record-page .rq-record-caption{font-size:13px;color:#74665e;margin:12px 2px 4px;overflow-wrap:anywhere}
    #raqeem-record-page .rq-record-thumbs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
    #raqeem-record-page .rq-record-thumbs button{padding:3px;border:2px solid transparent;background:#fff;min-width:54px;min-height:54px}
    #raqeem-record-page .rq-record-thumbs button[aria-pressed=true]{border-color:#742c40}
    #raqeem-record-page .rq-record-thumbs img{width:54px;height:54px;display:block;object-fit:contain}
    #raqeem-record-page :focus-visible{outline:3px solid #a85881;outline-offset:3px}
    @media(max-width:780px){
      #raqeem-record-page .rq-record-layout{grid-template-columns:minmax(0,1fr)}
      #raqeem-record-page .rq-record-aside{position:static;order:-1}
      #raqeem-record-page .rq-record-main-image{max-height:370px}
      #raqeem-record-page .rq-record-grid{grid-template-columns:minmax(0,1fr)}
      #raqeem-record-page .rq-record-top{align-items:flex-start}
    }
  `;
  document.head.append(css);
}

function installAuth(){
  authPanel = el('section'); authPanel.id = 'raqeem-auth-gate';
  const panel = el('div'); panel.className = 'panel';
  panel.append(el('h2','رَقيم | دخول إدارة الأرشيف'));
  panel.append(el('p','مجموعات الأرشيف وملفاتها خاصة. سجّلي الدخول بحساب Supabase المخصص للأرشيف.'));
  authForm = el('form'); authForm.id = 'raqeem-login-form';
  const emailLabel = el('label','البريد الإلكتروني'); const email = el('input'); email.type='email'; email.required=true; email.autocomplete='email'; email.id='raqeem-email'; emailLabel.append(email);
  const passLabel = el('label','كلمة المرور'); const pass = el('input'); pass.type='password'; pass.required=true; pass.minLength=6; pass.autocomplete='current-password'; pass.id='raqeem-password'; passLabel.append(pass);
  const submit = el('button','دخول'); submit.type='submit'; submit.id='raqeem-login-submit';
  const switcher = action('إنشاء حساب جديد',()=>{authMode=authMode==='login'?'signup':'login';submit.textContent=authMode==='login'?'دخول':'إنشاء الحساب';switcher.textContent=authMode==='login'?'إنشاء حساب جديد':'العودة لتسجيل الدخول';authMessage.textContent='';}); switcher.className='link';switcher.hidden=true;
  authForm.append(emailLabel,passLabel,submit,switcher); panel.append(authForm); authMessage=el('p'); authMessage.className='message';authMessage.setAttribute('role','status');panel.append(authMessage);authPanel.append(panel);document.body.append(authPanel);
  toolbar=el('div'); toolbar.id='raqeem-toolbar'; toolbar.hidden=true;
  const emailText=el('span');emailText.id='raqeem-user-email';
  const signout=action('تسجيل خروج',async()=>{signout.disabled=true;try{await assertOk(await client.auth.signOut());await applyUser(null)}catch(e){alert('تعذّر تسجيل الخروج: '+displayMessage(e))}finally{signout.disabled=false}});
  toolbar.append(emailText,signout);document.body.append(toolbar);
  authForm.onsubmit=async ev=>{
    ev.preventDefault();submit.disabled=true;authMessage.textContent='';
    try{
      const credentials={email:clean(email.value),password:pass.value};
      if(authMode==='signup'){
        const result=await client.auth.signUp({ ...credentials, options:{emailRedirectTo:location.origin+location.pathname} });
        assertOk(result);
        if(!result.data.session){authMessage.textContent='إذا كان التسجيل متاحًا، افحصي بريدك لتأكيد الحساب، ثم عودي لتسجيل الدخول.';return;}
        await applyUser(result.data.user);
      }else{
        const result=await client.auth.signInWithPassword(credentials);assertOk(result);await applyUser(result.data.user);
      }
    }catch(err){authMessage.textContent='تعذّر إكمال العملية: '+displayMessage(err)}
    finally{submit.disabled=false;}
  };
}

function showSetup(message){
  authPanel.hidden=false;toolbar.hidden=true;
  authForm.hidden=true;
  authMessage.textContent=message;
}
async function applyUser(next){
  user=next||null;
  authPanel.hidden=Boolean(user);toolbar.hidden=!user;
  $('#raqeem-user-email').textContent=user?.email||'';
  if(!user){closeArchiveRecord();active=null;editing=null;pieceQuery='';pieceRegionFilter='';$('#list').replaceChildren();removePieceFilterBar();return;}
  try{await render()}catch(err){$('#list').textContent='تعذر جلب بيانات الأرشيف: '+displayMessage(err);}
}
async function loadSupabase(){
  const sdk=await import('https://esm.sh/@supabase/supabase-js@2');
  return sdk.createClient(RAQEEM_SUPABASE_URL, RAQEEM_PUBLISHABLE_KEY, {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
}

function normalizeCollection(row){return {...row,title:row.name,owner:row.owner_name||'',notes:row.description||''};}
function normalizePiece(row){return {...row,title:row.item_name||'',number:row.accession_number||''};}
async function getCollections(){return (assertOk(await client.from('archive_collections').select('id,name,short_code,description,owner_name,created_at').order('created_at',{ascending:false}))||[]).map(normalizeCollection)}
async function getPieces(collectionId){return (assertOk(await client.from('archive_items').select('id,collection_id,accession_number,item_name,catalog_status,publication_level,form_version,catalog_data,created_at').eq('collection_id',collectionId).order('created_at',{ascending:false}))||[]).map(normalizePiece)}

function getFormValue(field, record, section){
  return record?.catalog_data?.[section]?.[field.key] ?? '';
}
function createField(field,record,section){
  const wrap=el('div');wrap.className='raqeem-field'+(field.type==='textarea'?' raqeem-field-wide':'');
  const key='raqeem_'+section+'_'+field.key;
  const label=el('label',field.label);label.htmlFor=key;wrap.append(label);
  let input;const initial=getFormValue(field,record,section);
  if(field.type==='select'){
    input=el('select');input.append(new Option('— غير محدد —',''));
    for(const choice of field.choices||[])if(choice)input.append(new Option(choice,choice));
    input.value=String(initial||'');
  }else if(field.type==='textarea'){
    input=el('textarea');input.value=String(initial||'');
  }else{
    input=el('input');input.type=field.type==='number'?'number':'text';
    if(field.type==='number'){input.min='0';input.step='any';}
    input.value=String(initial??'');
  }
  input.name=key;input.id=key;wrap.append(input);return wrap;
}
function addCatalogFields(record){
  const hint=el('p','هذه بطاقة المقتنى الأرشيفية، وليست استمارة العمل الميداني. لا تضيفي هنا ملاحظاتك الخاصة، أرقام لقطات الكاميرا أو قوائم الفحص. اتركي ما لا تعرفينه فارغًا.');hint.className='raqeem-fields-hint';$('#fields').append(hint);
  if(record && Number(record.form_version||1)<2){
    const legacy=el('p','تنبيه: هذه القطعة لها نموذج ميداني قديم محفوظ احتياطيًا في قاعدة البيانات، لكنه لا يظهر هنا ولا يُنشر. عَبّئي بطاقة الأرشيف الجديدة بصورة مستقلة.');legacy.className='raqeem-fields-hint';$('#fields').append(legacy);
  }
  const regionCard=el('details');regionCard.open=true;
  regionCard.append(el('summary','لون البطاقة حسب المنطقة (المناطق الخمس)'));
  const rgrid=el('div');rgrid.className='raqeem-form-grid';
  const rWrap=el('label','اختيار لون البطاقة');
  const rSelect=el('select');rSelect.name='region_theme';
  rSelect.append(new Option('تلقائي / افتراضي',''));
  for(const [k,cfg] of Object.entries(RAQEEM_REGION_THEMES))rSelect.append(new Option(cfg.label,k));
  rSelect.value=record?.catalog_data?.region_theme || '';
  rWrap.append(rSelect);rgrid.append(rWrap);regionCard.append(rgrid);$('#fields').append(regionCard);
  for(const sec of RAQEEM_CATALOG_SPEC.sections){
    const details=el('details');details.append(el('summary',sec.title));
    const grid=el('div');grid.className='raqeem-form-grid';
    for(const f of sec.fields)grid.append(createField(f,record,sec.code));
    details.append(grid);$('#fields').append(details);
  }
  const permissions=el('details');permissions.append(el('summary','إدارة البطاقة والإتاحة (لا تظهر في بطاقة العرض)'));
  const pgrid=el('div');pgrid.className='raqeem-form-grid';
  const statusWrap=el('label','حالة استكمال البطاقة');const status=el('select');status.name='catalog_record_status';
  status.append(new Option('مسودة - تحتاج استكمال','needs_completion'),new Option('مكتملة','complete'));
  status.value=record?.catalog_status||'needs_completion';statusWrap.append(status);pgrid.append(statusWrap);
  const accessWrap=el('label','مستوى الإتاحة (لا ينشر أي شيء تلقائيًا)');const access=el('select');access.name='catalog_publication_level';
  for(const [value,label] of [['private','خاص'],['needs_confirmation','يحتاج تأكيد'],['research_restricted','بحثي مقيد'],['public','عام - بعد التأكد من التصاريح']])access.append(new Option(label,value));
  access.value=record?.publication_level||'private';accessWrap.append(access);pgrid.append(accessWrap);
  permissions.append(pgrid);$('#fields').append(permissions);
}
function readCatalogField(form,field,section){
  const raw=clean(form.get('raqeem_'+section+'_'+field.key));
  if(raw===''||raw==null)return null;
  if(field.type==='number'){const n=Number(raw);return Number.isFinite(n)?n:null;}
  return raw;
}
function collectCatalogData(form,record){
  const data=structuredClone(record?.catalog_data||{});
  const selectedTheme=String(clean(form.get('region_theme'))||'');
  data.region_theme = RAQEEM_REGION_THEMES[selectedTheme] ? selectedTheme : null;
  for(const sec of RAQEEM_CATALOG_SPEC.sections){
    data[sec.code] ||= {};
    for(const f of sec.fields)data[sec.code][f.key]=readCatalogField(form,f,sec.code);
  }
  return data;
}

function openForm(record){
  editing=record;$('#fields').replaceChildren();$('#error').textContent='';
  $('#formTitle').textContent=(record?'تعديل ':'إضافة ')+(active?'قطعة':'مجموعة');
  for(const [key,label] of active?pieceFields:groupFields){
    const wrap=el('label',label+(key==='title'?'':' (اختياري)'));
    const input=el(key==='notes'?'textarea':'input');
    input.name=key;input.required=key==='title';input.maxLength=key==='notes'?5000:200;input.value=record?.[key]||'';
    wrap.append(input);$('#fields').append(wrap);
  }
  if(active){addCatalogFields(record);const wrap=el('label','صورة القطعة (اختياري؛ JPG أو PNG أو WebP)');const file=el('input');file.type='file';file.name='photo';file.accept=allowedPhotos.join(',');wrap.append(file);$('#fields').append(wrap);}
  $('dialog').showModal();
}

async function attachPhoto(itemId,file){
  if(!allowedPhotos.includes(file.type))throw Error('صيغة الصورة غير مدعومة. استخدمي JPG أو PNG أو WebP.');
  if(file.size>50*1024*1024)throw Error('حجم الصورة تجاوز حد التخزين الحالي البالغ 50 ميجابايت.');
  const suffix=({'image/jpeg':'jpg','image/png':'png','image/webp':'webp'})[file.type];
  const path=`${user.id}/${active.id}/${itemId}/${crypto.randomUUID()}.${suffix}`;
  assertOk(await client.storage.from(RAQEEM_BUCKET).upload(path,file,{contentType:file.type,upsert:false}));
  try{
    assertOk(await client.from('archive_media').insert({item_id:itemId,storage_path:path,file_name:file.name,media_type:'image',is_publicly_approved:false}));
  }catch(err){await client.storage.from(RAQEEM_BUCKET).remove([path]);throw err;}
}
async function saveForm(ev){
  ev.preventDefault();if(!user)return;
  const button=ev.submitter;if(button)button.disabled=true;
  let savedItem=false;
  try{
    const form=new FormData(ev.target),title=clean(form.get('title'));
    if(!title)throw Error('أدخلي الاسم أولًا.');
    if(!active){
      const payload={name:title,owner_name:clean(form.get('owner'))||null,description:clean(form.get('notes'))||null};
      if(editing)assertOk(await client.from('archive_collections').update(payload).eq('id',editing.id).select('id').single());
      else assertOk(await client.from('archive_collections').insert({...payload,short_code:slugCode()}).select('id').single());
    }else{
      const metadata=collectCatalogData(form,editing);
      const number=clean(form.get('number'))||null;
      const status=String(form.get('catalog_record_status')||'needs_completion');
      const visibility=String(form.get('catalog_publication_level')||'private');
      if(!['complete','needs_completion'].includes(status))throw Error('حالة البطاقة غير صالحة.');
      if(!['private','needs_confirmation','research_restricted','public'].includes(visibility))throw Error('مستوى الإتاحة غير صالح.');
      const payload={collection_id:active.id,item_name:title,accession_number:number,
        catalog_data:metadata,form_version:2,catalog_status:status,publication_level:visibility};
      let id;
      if(editing){assertOk(await client.from('archive_items').update(payload).eq('id',editing.id).select('id').single());id=editing.id;}
      else{id=assertOk(await client.from('archive_items').insert(payload).select('id').single()).id;}
      savedItem=true;
      const photo=form.get('photo');if(photo instanceof File&&photo.size)await attachPhoto(id,photo);
    }
    $('dialog').close();await render();
  }catch(err){
    $('#error').textContent=(savedItem?'تم حفظ بيانات القطعة، لكن تعذّر رفع الصورة: ':'تعذّر الحفظ: ')+displayMessage(err);
  }finally{if(button)button.disabled=false;}
}

async function listMediaForItems(ids){
  if(!ids.length)return new Map();
  const rows=assertOk(await client.from('archive_media').select('item_id,storage_path,file_name').in('item_id',ids).eq('media_type','image').order('created_at',{ascending:true}))||[];
  const byItem=new Map();for(const x of rows)if(!byItem.has(x.item_id))byItem.set(x.item_id,x);
  return byItem;
}
function closeArchiveRecord(){
  if(!archiveView)return;
  archiveView.remove();archiveView=null;
  for(const node of document.querySelectorAll('body > header, body > main, body > footer'))node.inert=false;
  document.body.style.overflow='';
  if(archiveReturnFocus?.isConnected)archiveReturnFocus.focus();
  archiveReturnFocus=null;
}
async function showArchiveRecord(record){
  closeArchiveRecord();
  archiveReturnFocus=document.activeElement;
  const page=el('section');page.id='raqeem-record-page';page.setAttribute('role','dialog');
  page.setAttribute('aria-modal','true');page.setAttribute('aria-labelledby','raqeem-record-title');
  page.tabIndex=-1;
  const top=el('div');top.className='rq-record-top';
  const trail=el('div','رَقيم / '+(active?.title||'المجموعة')+' / بطاقة المقتنى');trail.className='rq-record-path';
  const controls=el('div');controls.className='rq-record-actions';
  const back=action('→ العودة إلى المجموعة',closeArchiveRecord);back.className='rq-outline';
  const edit=action('تعديل بيانات المقتنى',()=>{closeArchiveRecord();openForm(record)});
  controls.append(back,edit);top.append(trail,controls);page.append(top);
  const body=el('div');body.className='rq-record-body';
  const intro=el('div');intro.className='rq-record-intro';
  const eyebrow=el('p','بطاقة مقتنى أرشيفية · عرض إدارة');eyebrow.className='rq-record-eyebrow';intro.append(eyebrow);
  const title=el('h1',record.title);title.id='raqeem-record-title';intro.append(title);
  const meta=el('div');meta.className='rq-record-meta';
  const data=record.catalog_data||{};
  const regionTheme=RAQEEM_REGION_THEMES[detectRegionKey(record)];
  const summary=[
    ['الرقم الأرشيفي',record.number],
    ['المنطقة',regionTheme?.label || data.context?.cultural_region],
    ['النوع',data.identity?.object_type],
    ['الخامة',data.physical?.primary_material],
    ['حالة البطاقة',record.catalog_status==='complete'?'مكتملة':'تحتاج استكمال']
  ];
  for(const [label,value] of summary){if(value!==null&&value!==undefined&&value!==''){
    const tag=el('span',label+': '+value);tag.className='rq-record-tag';meta.append(tag);
  }}
  intro.append(meta);
  const note=el('p','هذه معاينة داخل حساب الإدارة، وليست صفحة منشورة للجمهور.');note.className='rq-record-note';intro.append(note);
  body.append(intro);
  const layout=el('div');layout.className='rq-record-layout';
  const sections=el('div');sections.className='rq-record-sections';
  for(const [index,sec] of RAQEEM_CATALOG_SPEC.sections.entries()){
    const details=el('details');details.className='rq-record-section';details.open=index===0;
    const heading=el('summary');const label=el('span',sec.title);
    const values=sec.fields.map(f=>({field:f,value:data[sec.code]?.[f.key]}))
      .filter(x=>x.value!==null&&x.value!==undefined&&x.value!=='');
    const count=el('span',values.length+' من '+sec.fields.length+' حقول');count.className='rq-record-count';
    heading.append(label,count);details.append(heading);
    if(!values.length){const empty=el('p','لا توجد بيانات مسجّلة في هذا القسم بعد.');empty.className='rq-record-empty';details.append(empty);}
    else{
      const grid=el('dl');grid.className='rq-record-grid';
      for(const {field,value} of values){
        const pair=el('div');pair.className='rq-record-pair'+(field.type==='textarea'||String(value).length>105?' rq-wide':'');
        pair.append(el('dt',field.label),el('dd',String(value)));grid.append(pair);
      }
      details.append(grid);
    }
    sections.append(details);
  }
  const aside=el('aside');aside.className='rq-record-aside';aside.setAttribute('aria-label','صور المقتنى');
  const figure=el('div');figure.className='rq-record-figure';
  const loading=el('div','جارٍ تحميل صور المقتنى...');loading.className='rq-record-placeholder';figure.append(loading);
  const caption=el('p','صور المقتنى');caption.className='rq-record-caption';
  const thumbs=el('div');thumbs.className='rq-record-thumbs';
  aside.append(figure,caption,thumbs);layout.append(sections,aside);body.append(layout);page.append(body);
  page.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();closeArchiveRecord();return;}
    if(event.key==='Tab'){
      const focusables=[...page.querySelectorAll('button:not([disabled]),a[href],summary,[tabindex]:not([tabindex="-1"])')]
        .filter(node=>node.getClientRects().length>0);
      if(!focusables.length)return;
      const first=focusables[0],last=focusables[focusables.length-1];
      if(event.shiftKey&&(document.activeElement===first||document.activeElement===page)){
        event.preventDefault();last.focus();
      }else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
    }
  });
  document.body.append(page);archiveView=page;
  for(const node of document.querySelectorAll('body > header, body > main, body > footer'))node.inert=true;
  document.body.style.overflow='hidden';
  page.scrollTop=0;back.focus();
  try{
    const media=assertOk(await client.from('archive_media')
      .select('storage_path,file_name').eq('item_id',record.id).eq('media_type','image')
      .order('created_at',{ascending:true}).limit(40))||[];
    if(archiveView!==page)return;
    figure.replaceChildren();
    if(!media.length){const placeholder=el('p','لا توجد صور مرفوعة لهذه القطعة.');placeholder.className='rq-record-placeholder';figure.append(placeholder);caption.textContent='يمكن إضافة الصور من تعديل القطعة.';return;}
    const images=[];
    for(const photo of media){
      const result=await client.storage.from(RAQEEM_BUCKET).createSignedUrl(photo.storage_path,900);
      if(archiveView!==page)return;
      if(!result.error&&result.data?.signedUrl)images.push({url:result.data.signedUrl,name:photo.file_name||'صورة المقتنى'});
    }
    if(!images.length){const placeholder=el('p','تعذّر فتح الصور. تحققي من صلاحيات الوصول.');placeholder.className='rq-record-placeholder';figure.append(placeholder);return;}
    const img=el('img');img.className='rq-record-main-image';figure.append(img);
    const buttons=[];
    const select=(index)=>{
      img.src=images[index].url;img.alt=images[index].name||record.title;
      caption.textContent=`الصورة ${index+1} من ${images.length} · ${images[index].name}`;
      buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    };
    for(const [i,photo] of images.entries()){
      const btn=action(' ',()=>select(i));btn.textContent='';btn.setAttribute('aria-label','عرض الصورة '+(i+1));
      btn.setAttribute('aria-pressed','false');
      const thumb=el('img');thumb.src=photo.url;thumb.alt='';thumb.loading='lazy';btn.append(thumb);thumbs.append(btn);buttons.push(btn);
    }
    select(0);
  }catch(err){if(archiveView===page){figure.replaceChildren(el('p','تعذّر جلب الصور: '+displayMessage(err)));}}
}

function removePieceFilterBar(){
  $('#rq-piece-filter')?.remove();
}
function ensurePieceFilterBar(){
  let bar = $('#rq-piece-filter');
  if (!bar) {
    bar = el('div');
    bar.id = 'rq-piece-filter';
    bar.className = 'rq-piece-filter';
    const search = el('input');
    search.type = 'search';
    search.placeholder = 'ابحثي باسم القطعة أو الرقم أو المنطقة...';
    search.value = pieceQuery;
    const region = el('select');
    region.append(new Option('كل المناطق الخمس', ''));
    for (const [k, cfg] of Object.entries(RAQEEM_REGION_THEMES)) region.append(new Option(cfg.label, k));
    region.value = pieceRegionFilter;
    const count = el('span');
    count.id = 'rq-filter-count';
    count.className = 'rq-filter-count';
    search.oninput = () => { pieceQuery = search.value; renderFilteredPieces(); };
    region.onchange = () => { pieceRegionFilter = region.value; renderFilteredPieces(); };
    bar.append(search, region, count);
    $('#list').before(bar);
  } else {
    bar.querySelector('input').value = pieceQuery;
    bar.querySelector('select').value = pieceRegionFilter;
  }
}

function matchesPieceFilter(row){
  const regionKey = detectRegionKey(row);
  if (pieceRegionFilter && regionKey !== pieceRegionFilter) return false;
  const q = clean(pieceQuery).toLowerCase();
  if (!q) return true;
  const meta = row.catalog_data || {};
  const haystack = [
    row.title,
    row.number,
    RAQEEM_REGION_THEMES[regionKey]?.label,
    meta.context?.cultural_region,
    meta.context?.administrative_region_city,
    meta.identity?.local_name,
    meta.identity?.object_type,
    meta.physical?.primary_material
  ].filter(Boolean).join(' ').toLowerCase();
  return haystack.includes(q);
}

async function renderFilteredPieces(){
  const renderId = cachedRenderId;
  const filtered = cachedPieces.filter(matchesPieceFilter);
  const countEl = $('#rq-filter-count');
  if (countEl) countEl.textContent = `${filtered.length} من ${cachedPieces.length} قطعة`;
  $('#list').replaceChildren();
  if (!filtered.length) {
    const blank = el('div', 'لا توجد قطع مطابقة للبحث أو المنطقة المحددة.');
    blank.className = 'blank';
    $('#list').append(blank);
    return;
  }
  for (const row of filtered) {
    const card = el('article');
    const regionKey = detectRegionKey(row);
    const theme = RAQEEM_REGION_THEMES[regionKey];
    if (theme) {
      card.style.setProperty('--rq-card-bg', theme.bg);
      card.style.setProperty('--rq-card-border', theme.border);
      card.style.setProperty('--rq-card-accent', theme.accent);
    }
    card.append(el('h3', row.title));
    if (row.number) {
      const codeLine = el('p', 'الرقم الأرشيفي — ' + row.number);
      codeLine.className = 'rq-grid-code';
      card.append(codeLine);
    }
    const regionText = theme?.label || row.catalog_data?.context?.cultural_region;
    if (regionText) {
      const regionLine = el('p', 'المنطقة — ' + regionText);
      regionLine.className = 'rq-grid-region';
      card.append(regionLine);
    }
    const photo = cachedMedia.get(row.id);
    if (photo) {
      const img = el('img'); img.alt = row.title; img.loading = 'lazy'; card.append(img);
      const result = await client.storage.from(RAQEEM_BUCKET).createSignedUrl(photo.storage_path, 1800);
      if (!result.error && result.data?.signedUrl && renderId === cachedRenderId) img.src = result.data.signedUrl;
    } else {
      const ph = el('div', 'لا توجد صورة'); ph.className = 'rq-grid-placeholder'; card.prepend(ph);
    }
    const actions = el('div'); actions.className = 'actions';
    actions.append(action('عرض بطاقة المقتنى', () => showArchiveRecord(row).catch(showRenderError)));
    const edit = action('تعديل القطعة', () => openForm(row)); edit.className = 'ghost'; actions.append(edit);
    card.append(actions);
    $('#list').append(card);
  }
}

async function render(){
  if(!user)return;const renderId=++renderedVersion,group=active;
  const rows=group?await getPieces(group.id):await getCollections();
  if(renderId!==renderedVersion||active!==group)return;
  $('#list').replaceChildren();
  $('#list').classList.toggle('raqeem-grid',Boolean(group));
  $('#back').hidden=!group;$('#heading').textContent=group?.title||'فهرس المجموعات';
  $('#add').textContent=group?'＋ إضافة قطعة':'＋ إضافة مجموعة';
  if(!group){
    removePieceFilterBar();
    pieceQuery='';pieceRegionFilter='';
  }
  if(!rows.length){
    if(group)removePieceFilterBar();
    const blank=el('div',group?'لم تُضف قطع لهذه المجموعة بعد. يمكن توثيقها بعد التصوير.':'لا توجد مجموعات مسجّلة بعد. يمكن إنشاء مجموعة الآن وإضافة قطعها لاحقًا.');
    blank.className='blank';$('#list').append(blank);return;
  }
  if(group){
    cachedPieces = rows;
    cachedMedia = await listMediaForItems(rows.map(x=>x.id));
    cachedRenderId = renderId;
    ensurePieceFilterBar();
    await renderFilteredPieces();
    return;
  }
  for(const row of rows){
    const card=el('article');card.append(el('h3',row.title));
    for(const [k,label] of groupFields.slice(1))if(row[k])card.append(el('p',label+' — '+row[k]));
    const actions=el('div');actions.className='actions';
    actions.append(action('فتح المجموعة',()=>{active=row;pieceQuery='';pieceRegionFilter='';render().catch(showRenderError)}));
    const edit=action('تعديل المجموعة',()=>openForm(row));edit.className='ghost';actions.append(edit);card.append(actions);$('#list').append(card);
  }
}
function showRenderError(err){$('#list').textContent='تعذّر تحميل الأرشيف: '+displayMessage(err);}

function blobAsDataURL(blob){return new Promise((resolve,reject)=>{const fr=new FileReader();fr.onload=()=>resolve(fr.result);fr.onerror=()=>reject(fr.error);fr.readAsDataURL(blob)});}
async function fetchAll(table){
  let all=[],offset=0;const page=500;
  while(true){const data=assertOk(await client.from(table).select('*').range(offset,offset+page-1))||[];all.push(...data);if(data.length<page)break;offset+=page;}
  return all;
}
async function backup(){
  if(!user)return;
  const b=$('#backup');b.disabled=true;const old=b.textContent;b.textContent='جارٍ تجهيز النسخة...';
  try{
    const collections=await fetchAll('archive_collections'),pieces=await fetchAll('archive_items'),media=await fetchAll('archive_media');
    const files=[];
    for(const row of media){
      const data=assertOk(await client.storage.from(RAQEEM_BUCKET).download(row.storage_path));
      files.push({storage_path:row.storage_path,file_name:row.file_name,mime_type:data.type,base64_data_url:await blobAsDataURL(data)});
    }
    const backupData={project:'رَقيم',version:2,exported_at:new Date().toISOString(),collections,pieces,media,files};
    const url=URL.createObjectURL(new Blob([JSON.stringify(backupData,null,2)],{type:'application/json'}));
    const a=el('a');a.href=url;a.download='raqeem-private-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch(err){alert('تعذّر تصدير النسخة الاحتياطية: '+displayMessage(err));}
  finally{b.textContent=old;b.disabled=false;}
}
async function boot(){
  installStyles();installAuth();
  $('#back').onclick=()=>{active=null;pieceQuery='';pieceRegionFilter='';render().catch(showRenderError)};
  $('#add').onclick=()=>openForm(null);
  $('#cancel').onclick=()=>$('dialog').close();
  ($('dialog').querySelector('form')||$('form'))?.addEventListener('submit',saveForm);
  $('#backup').onclick=backup;
  if(!/^https:\/\/[^/]+\.supabase\.co\/?$/.test(RAQEEM_SUPABASE_URL)||!RAQEEM_PUBLISHABLE_KEY.startsWith('sb_publishable_')){
    showSetup('لم يكتمل الربط بعد. افتحي ملف archive.js وعدّلي RAQEEM_SUPABASE_URL وRAQEEM_PUBLISHABLE_KEY فقط، باستخدام عنوان مشروع Supabase والمفتاح العام. لا تضيفي مفاتيح secret أو service_role.');
    return;
  }
  try{
    client=await loadSupabase();
    client.auth.onAuthStateChange((_event,session)=>{if(session?.user?.id!==user?.id){setTimeout(()=>applyUser(session?.user||null),0);}});
    const {data,error}=await client.auth.getUser();
    if(error&&error.name!=='AuthSessionMissingError')throw error;
    await applyUser(data?.user||null);
  }catch(err){showSetup('تعذر الاتصال بـSupabase: '+displayMessage(err)+'\nتحققي من عنوان المشروع واتصال الإنترنت.');}
}
boot().catch(err=>{console.error('Raqeem startup error:',err);alert('تعذّر بدء رَقيم: '+displayMessage(err));});
