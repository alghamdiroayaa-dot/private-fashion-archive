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
 * رَقيم — النسخة المتصلة بـ Supabase
 * يُستبدَل بها ملف archive.js القديم مع الاحتفاظ بملف index.html الحالي.
 * بيانات الاتصال العامة فقط، لا تضعي هنا secret/service_role.
 * عنوان Supabase ومفتاح Publishable مضبوطَان. لا تضعي أي مفتاح secret/service_role هنا.
 */
const RAQEEM_SUPABASE_URL = 'https://yaenncwqjcrayiiefcxi.supabase.co';
const RAQEEM_PUBLISHABLE_KEY = 'sb_publishable_trfCXquk1bdQK3VWLJ0j6A_80nnLRCd';
const RAQEEM_BUCKET = 'raqeem-private';
const RAQEEM_FORM_SPEC = {"top_fields":[{"key":"accession_number","label":"رقم القطعة (مثال: LB-P____)","type":"text"},{"key":"item_name","label":"اسم القطعة","type":"text"},{"key":"documentation_date","label":"تاريخ التوثيق","type":"date"},{"key":"documenter_name","label":"الموثقة","type":"text"}],"sections":[{"code":"A","title":"التعريف والارتباط","fields":[{"key":"local_name","label":"الاسم المحلي/الشعبي","type":"text"},{"key":"type_category","label":"نوع القطعة والفئة","type":"text"},{"key":"parts_count_and_numbers","label":"عدد الأجزاء وأرقامها","type":"text"},{"key":"related_materials","label":"مواد مرتبطة بها","type":"text"},{"key":"current_storage_location","label":"مكان الحفظ الحالي","type":"text"},{"key":"registration_filename","label":"اسم ملف التسجيل","type":"text"}]},{"code":"B","title":"المصدر والملكية","fields":[{"key":"acquisition_source","label":"مصدر الاقتناء","type":"text"},{"key":"acquisition_method","label":"طريقة الاقتناء","type":"select","choices":["شراء","إهداء","إرث","ميداني","مجهول"]},{"key":"acquisition_date","label":"تاريخ الاقتناء","type":"text"},{"key":"previous_owner_or_user","label":"المالك/المستخدم السابق","type":"text"},{"key":"information_source","label":"مصدر المعلومة","type":"select","choices":["مالكة","وثيقة","صورة","مرجع"]},{"key":"certainty","label":"درجة التأكد","type":"select","choices":["مؤكد","مرجح","غير مؤكد","مجهول"]}]},{"code":"C","title":"السياق التاريخي والثقافي","fields":[{"key":"cultural_region","label":"المنطقة الثقافية","type":"text"},{"key":"administrative_region_city","label":"المنطقة الإدارية/المدينة","type":"text"},{"key":"historical_period","label":"الفترة التاريخية","type":"text"},{"key":"approximate_date","label":"التاريخ التقريبي","type":"text"},{"key":"use_or_occasion","label":"الاستخدام/المناسبة","type":"text"},{"key":"age_or_social_group","label":"الفئة العمرية/الاجتماعية","type":"text"},{"key":"wearing_method","label":"طريقة الارتداء","type":"textarea"},{"key":"item_story","label":"قصة القطعة","type":"textarea"},{"key":"oral_information_verbatim","label":"معلومات شفوية أو مصطلحات تحتاج تسجيلًا حرفيًا","type":"textarea"}]},{"code":"D","title":"الوصف المادي","fields":[{"key":"primary_material","label":"الخامة الأساسية","type":"text"},{"key":"secondary_materials","label":"الخامات الثانوية","type":"text"},{"key":"colors","label":"الألوان","type":"text"},{"key":"construction_or_sewing","label":"تقنية البناء/الخياطة","type":"text"},{"key":"embroidery_or_decoration","label":"التطريز/الزخرفة","type":"text"},{"key":"stitches_or_decorative_elements","label":"الغرز/العناصر الزخرفية","type":"text"},{"key":"marks_or_patterns","label":"علامات/نقوش","type":"text"},{"key":"distinctive_features","label":"سمات مميزة","type":"textarea"}]},{"code":"E","title":"القياسات بالسنتيمتر","fields":[{"key":"length","label":"الطول","type":"number","units":"سم"},{"key":"width","label":"العرض","type":"number","units":"سم"},{"key":"chest_width","label":"عرض الصدر","type":"number","units":"سم"},{"key":"shoulder_width","label":"عرض الكتف","type":"number","units":"سم"},{"key":"sleeve_length","label":"طول الكم","type":"number","units":"سم"},{"key":"sleeve_width","label":"عرض الكم","type":"number","units":"سم"},{"key":"hem_width","label":"عرض الأسفل","type":"number","units":"سم"},{"key":"additional_measurement","label":"قياس إضافي","type":"text"}]},{"code":"F","title":"الحالة المادية والمناولة","fields":[{"key":"overall_condition","label":"الحالة العامة","type":"select","choices":["مستقرة","جيدة","متوسطة","ضعيفة","حرجة"]},{"key":"damage_manifestations","label":"مظاهر التلف","type":"textarea"},{"key":"damage_locations","label":"مواقع التلف","type":"textarea"},{"key":"previous_repairs","label":"إصلاحات سابقة","type":"textarea"},{"key":"handling_restrictions","label":"قيود المناولة","type":"multi_select","choices":["لا تعلق","لا تطوى","تحتاج دعمًا"]},{"key":"intervention_priority","label":"أولوية التدخل","type":"select","choices":["منخفضة","متوسطة","مرتفعة","عاجلة"]}]},{"code":"G","title":"وصف الحالة والأسئلة التي تحتاج متابعة","fields":[{"key":"short_condition_description","label":"الوصف المختصر للحالة","type":"textarea"},{"key":"pending_questions","label":"أسئلة/معلومات تحتاج متابعة","type":"textarea"}]},{"code":"H","title":"الملفات والحقوق","fields":[{"key":"camera_photo_range_from","label":"نطاق صور الكاميرا - من","type":"text"},{"key":"camera_photo_range_to","label":"نطاق صور الكاميرا - إلى","type":"text"},{"key":"photo_count","label":"عدد الصور","type":"number"},{"key":"item_folder_name","label":"اسم مجلد القطعة","type":"text"},{"key":"related_document_photo","label":"صورة وثيقة مرتبطة","type":"select","choices":["نعم","لا"]},{"key":"publication_level","label":"مستوى النشر","type":"select","choices":["عام","بحثي مقيد","خاص","يحتاج تأكيد"]},{"key":"data_to_redact","label":"بيانات يجب إخفاؤها","type":"textarea"},{"key":"ownership_attribution","label":"صيغة نسبة الملكية","type":"textarea"},{"key":"approved_photos","label":"الصور المسموح بها","type":"textarea"}]},{"code":"I","title":"الإغلاق","fields":[{"key":"returned_to_original_location","label":"إعادة القطعة إلى مكانها","type":"select","choices":["تمت","لم تتم"]},{"key":"form_completion_status","label":"حالة الاستمارة","type":"select","choices":["مكتملة","تحتاج استكمال"]},{"key":"reviewer_name","label":"اسم المراجعة","type":"text"},{"key":"review_date","label":"تاريخ المراجعة","type":"date"},{"key":"final_notes","label":"ملاحظات أخيرة","type":"textarea"}]}]};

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
const pieceFields = [['title','اسم القطعة'], ['number','رقم الحفظ'], ['fabric','الخامة'], ['notes','وصف القطعة']];
let client = null, user = null, active = null, editing = null, renderedVersion = 0;
let authPanel, authMessage, authForm, authMode = 'login', toolbar;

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
  const switcher = action('إنشاء حساب جديد',()=>{authMode=authMode==='login'?'signup':'login';submit.textContent=authMode==='login'?'دخول':'إنشاء الحساب';switcher.textContent=authMode==='login'?'إنشاء حساب جديد':'العودة لتسجيل الدخول';authMessage.textContent='';}); switcher.className='link';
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
  if(!user){active=null;editing=null;$('#list').replaceChildren();return;}
  try{await render()}catch(err){$('#list').textContent='تعذر جلب بيانات الأرشيف: '+displayMessage(err);}
}
async function loadSupabase(){
  // Dynamic ESM import keeps compatibility with an existing <script src="archive.js" defer>.
  const sdk=await import('https://esm.sh/@supabase/supabase-js@2');
  return sdk.createClient(RAQEEM_SUPABASE_URL, RAQEEM_PUBLISHABLE_KEY, {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
}

// Normalize the user's original UI fields to the SQL tables created in Supabase.
function normalizeCollection(row){return {...row,title:row.name,owner:row.owner_name||'',notes:row.description||''};}
function normalizePiece(row){return {...row,title:row.item_name||'',number:row.accession_number||'',fabric:row.form_data?.D?.primary_material||'',notes:row.form_data?.summary_notes||''};}
async function getCollections(){return (assertOk(await client.from('archive_collections').select('id,name,short_code,description,owner_name,created_at').order('created_at',{ascending:false}))||[]).map(normalizeCollection)}
async function getPieces(collectionId){return (assertOk(await client.from('archive_items').select('id,collection_id,accession_number,item_name,catalog_status,publication_level,form_version,form_data,created_at').eq('collection_id',collectionId).order('created_at',{ascending:false}))||[]).map(normalizePiece)}

function getFormValue(field, record){
  if(field.key==='accession_number')return record?.number||'';
  if(field.key==='item_name')return record?.title||'';
  if(field.key==='documentation_date'||field.key==='documenter_name')return record?.form_data?.documentation?.[field.key]||'';
  const section=field._section;
  return record?.form_data?.[section]?.[field.key]??(field.key==='primary_material'?record?.fabric:'')??'';
}
function createField(field,record,section){
  const wrap=el('div');wrap.className='raqeem-field'+(['textarea','multi_select'].includes(field.type)?' raqeem-field-wide':'');
  const key='raqeem_'+section+'_'+field.key;
  const label=el('label',field.label);label.htmlFor=key;wrap.append(label);
  let input;
  const initial= getFormValue({...field,_section:section},record);
  if(field.type==='multi_select'){
    input=el('div');input.className='checks';
    for(const choice of field.choices||[]){const label2=el('label');const ck=el('input');ck.type='checkbox';ck.name=key;ck.value=choice;ck.checked=Array.isArray(initial)&&initial.includes(choice);label2.append(ck,document.createTextNode(choice));input.append(label2)}
  }else if(field.type==='select'){
    input=el('select');input.append(new Option('— اختاري —',''));
    for(const choice of field.choices||[])input.append(new Option(choice,choice));input.value=String(initial||'');
  }else if(field.type==='textarea'){
    input=el('textarea');input.value=String(initial||'');
  }else{
    input=el('input');input.type=field.type==='number'?'number':field.type==='date'?'date':'text';
    if(field.type==='number'){input.min='0';input.step='any';}
    input.value=String(initial??'');
  }
  if(field.type!=='multi_select')input.name=key;
  input.id=key;wrap.append(input);return wrap;
}
function addDocumentationFields(record){
  const summary=el('p','حقول التوثيق التالية اختيارية حتى تبدئين العمل الميداني. يمكن حفظ المسودة واستكمالها لاحقًا.');summary.className='raqeem-fields-hint';$('#fields').append(summary);
  const doc=el('details');const s=el('summary','معلومات التوثيق (تاريخ التوثيق والموثقة)');doc.append(s);
  const dg=el('div');dg.className='raqeem-form-grid';for(const f of RAQEEM_FORM_SPEC.top_fields.slice(2))dg.append(createField(f,record,'documentation'));doc.append(dg);$('#fields').append(doc);
  for(const sec of RAQEEM_FORM_SPEC.sections){const details=el('details');details.append(el('summary',sec.code+' — '+sec.title));const grid=el('div');grid.className='raqeem-form-grid';for(const f of sec.fields)grid.append(createField(f,record,sec.code));details.append(grid);$('#fields').append(details);}
}
function readField(form,field,section){
  const key='raqeem_'+section+'_'+field.key;
  if(field.type==='multi_select')return form.getAll(key).map(clean);
  const raw=clean(form.get(key));if(raw===''||raw==null)return null;
  if(field.type==='number'){const n=Number(raw);return Number.isFinite(n)?n:null;}
  return raw;
}
function collectDocumentation(form,old){
  const data=structuredClone(old?.form_data||{});
  data.documentation ||= {};
  for(const f of RAQEEM_FORM_SPEC.top_fields.slice(2))data.documentation[f.key]=readField(form,f,'documentation');
  for(const sec of RAQEEM_FORM_SPEC.sections){data[sec.code]||={};for(const f of sec.fields)data[sec.code][f.key]=readField(form,f,sec.code);}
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
  if(active){addDocumentationFields(record);const wrap=el('label','صورة القطعة (اختياري؛ JPG أو PNG أو WebP)');const file=el('input');file.type='file';file.name='photo';file.accept=allowedPhotos.join(',');wrap.append(file);$('#fields').append(wrap);}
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
      const doc=collectDocumentation(form,editing);
      // Preserve the original 4-field quick editor alongside the full research form.
      doc.D ||= {}; doc.D.primary_material=doc.D.primary_material||clean(form.get('fabric'))||null;
      doc.summary_notes=clean(form.get('notes'))||null;
      const number=clean(form.get('number'))||null;
      const payload={collection_id:active.id,item_name:title,accession_number:number,form_data:doc,form_version:1,
        catalog_status:doc.I?.form_completion_status==='مكتملة'?'complete':'needs_completion',
        publication_level:publicationCode[doc.H?.publication_level]||'needs_confirmation'};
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
async function render(){
  if(!user)return;const renderId=++renderedVersion,group=active;
  const rows=group?await getPieces(group.id):await getCollections();
  if(renderId!==renderedVersion||active!==group)return;
  $('#list').replaceChildren();$('#back').hidden=!group;$('#heading').textContent=group?.title||'فهرس المجموعات';
  $('#add').textContent=group?'＋ إضافة قطعة':'＋ إضافة مجموعة';
  if(!rows.length){const blank=el('div',group?'لم تُضف قطع لهذه المجموعة بعد. يمكن توثيقها بعد التصوير.':'لا توجد مجموعات مسجّلة بعد. يمكن إنشاء مجموعة الآن وإضافة قطعها لاحقًا.');blank.className='blank';$('#list').append(blank);return;}
  const media=group?await listMediaForItems(rows.map(x=>x.id)):new Map();
  for(const row of rows){
    const card=el('article');card.append(el('h3',row.title));
    for(const [k,label] of (group?pieceFields:groupFields).slice(1))if(row[k])card.append(el('p',label+' — '+row[k]));
    if(group){
      const photo=media.get(row.id);
      if(photo){const img=el('img');img.alt=row.title;img.loading='lazy';card.append(img);
        const result=await client.storage.from(RAQEEM_BUCKET).createSignedUrl(photo.storage_path,1800);
        if(!result.error && result.data?.signedUrl && renderId===renderedVersion)img.src=result.data.signedUrl;
      }
    }
    const actions=el('div');actions.className='actions';
    if(!group)actions.append(action('فتح المجموعة',()=>{active=row;render().catch(showRenderError)}));
    const edit=action(group?'تعديل القطعة':'تعديل المجموعة',()=>openForm(row));edit.className='ghost';actions.append(edit);card.append(actions);$('#list').append(card);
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
    const backupData={project:'رَقيم',version:1,exported_at:new Date().toISOString(),collections,pieces,media,files};
    const url=URL.createObjectURL(new Blob([JSON.stringify(backupData,null,2)],{type:'application/json'}));
    const a=el('a');a.href=url;a.download='raqeem-private-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch(err){alert('تعذّر تصدير النسخة الاحتياطية: '+displayMessage(err));}
  finally{b.textContent=old;b.disabled=false;}
}
async function boot(){
  installStyles();installAuth();
  $('#back').onclick=()=>{active=null;render().catch(showRenderError)};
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
