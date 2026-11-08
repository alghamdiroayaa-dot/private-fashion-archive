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
const $ = selector => document.querySelector(selector);
const dbReady = new Promise((resolve,reject) => {
  const request = indexedDB.open('private-fashion-collections',1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore('collections',{keyPath:'id'});
    request.result.createObjectStore('pieces',{keyPath:'id'}).createIndex('collection','collection');
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});
async function records(store, value, collection) {
  const db = await dbReady;
  return new Promise((resolve,reject) => {
    const tx = db.transaction(store,value ? 'readwrite':'readonly');
    const table = tx.objectStore(store);
    const req = value ? table.put(value) : collection ? table.index('collection').getAll(collection) : table.getAll();
    tx.oncomplete = () => resolve(req.result);
    tx.onabort = () => reject(tx.error);
  });
}
let active=null, editing=null;
const groupFields=[['title','اسم المجموعة'],['owner','اسم مالك المجموعة'],['notes','نبذة عن المجموعة']];
const pieceFields=[['title','اسم القطعة'],['number','رقم الحفظ'],['fabric','الخامة'],['notes','وصف القطعة']];
function el(tag,text){const node=document.createElement(tag);node.textContent=text;return node}
function action(text,fn){const b=el('button',text);b.onclick=fn;return b}
function openForm(record){
  editing=record;$('#fields').replaceChildren();$('#error').textContent='';
  $('#formTitle').textContent=(record?'تعديل ':'إضافة ')+(active?'قطعة':'مجموعة');
  for(const [key,label] of active?pieceFields:groupFields){
    const wrap=el('label',label+(key==='title'?'':' (اختياري)'));
    const input=document.createElement(key==='notes'?'textarea':'input');
    input.name=key;input.required=key==='title';input.maxLength=key==='notes'?5000:200;input.value=record?.[key]||'';
    wrap.append(input);$('#fields').append(wrap);
  }
  if(active){const wrap=el('label','صورة القطعة (اختياري)');const file=document.createElement('input');file.type='file';file.name='photo';file.accept='image/jpeg,image/png,image/webp';wrap.append(file);$('#fields').append(wrap)}
  $('dialog').showModal();
}
const urls=[];
async function render(){
  const group=active;
  const rows=await records(group?'pieces':'collections',null,group?.id);
  if(active!==group)return;
  urls.splice(0).forEach(url=>URL.revokeObjectURL(url));
  $('#list').replaceChildren();$('#back').hidden=!group;$('#heading').textContent=group?.title||'فهرس المجموعات';
  $('#add').textContent=group?'＋ إضافة قطعة':'＋ إضافة مجموعة';
  if(!rows.length){const blank=el('div',group?'لم تُضف قطع لهذه المجموعة بعد. يمكن توثيقها بعد التصوير.':'لا توجد مجموعات مسجّلة بعد. يمكن إنشاء مجموعة الآن وإضافة قطعها لاحقًا.');blank.className='blank';$('#list').append(blank)}
  for(const row of rows){
    const card=el('article','');card.append(el('h3',row.title));
    for(const [k,label] of (group?pieceFields:groupFields).slice(1))if(row[k])card.append(el('p',label+' — '+row[k]));
    if(row.photo){const img=new Image();const url=URL.createObjectURL(row.photo);urls.push(url);img.src=url;img.alt=row.title;card.append(img)}
    const actions=el('div','');actions.className='actions';
    if(!group)actions.append(action('فتح المجموعة',()=>{active=row;render()}));
    const edit=action(group?'تعديل القطعة':'تعديل المجموعة',()=>openForm(row));edit.className='ghost';actions.append(edit);card.append(actions);$('#list').append(card);
  }
}
$('#back').onclick=()=>{active=null;render()};$('#add').onclick=()=>openForm(null);$('#cancel').onclick=()=>$('dialog').close();
$('form').onsubmit=async event=>{
  event.preventDefault();const button=event.submitter;button.disabled=true;
  try{
    const form=new FormData(event.target);const row={...editing,id:editing?.id||crypto.randomUUID()};
    for(const [k] of active?pieceFields:groupFields)row[k]=form.get(k).trim();
    if(!row.title)throw Error('أدخلي الاسم أولًا.');
    if(active){row.collection=active.id;const photo=form.get('photo');if(photo?.size)row.photo=photo}
    await records(active?'pieces':'collections',row);$('dialog').close();await render();
  }catch(err){$('#error').textContent=err.message==='أدخلي الاسم أولًا.'?err.message:'تعذّر الحفظ. تحققي من مساحة التخزين وحاولي مجددًا.'}finally{button.disabled=false}
};
$('#backup').onclick=async()=>{
  const collections=await records('collections'),pieces=await records('pieces');
  for(const row of pieces)if(row.photo)row.photo=await new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=fail;r.readAsDataURL(row.photo)});
  const url=URL.createObjectURL(new Blob([JSON.stringify({collections,pieces},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='fashion-archive.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
render().catch(()=>{$('#list').textContent='تعذر فتح تخزين المتصفح. تحققي من إعدادات المتصفح ثم أعيدي فتح الصفحة.'});
