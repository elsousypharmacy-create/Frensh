// Course sheets are routes, so refresh and the browser Back button preserve the lesson.
const mediaBase='https://sousi-progressive-reader.elsousypharmacy.workers.dev';
const pdfLibrary=new URL('./vendor/pdfjs/',document.baseURI).href;
const examDocs={
 paper:['ورقة الاستماع والقراءة والكتابة','delf-dalf-a1-tp-candidat-coll-sujet-demo'],
 key:['إجابات الفهم','delf-dalf-a1-tp-correcteur-sujet-demo'],
 oral:['أسئلة الكلام','delf-dalf-a1-tp-candidat-ind-sujet-demo'],
 examiner:['تعليمات امتحان الكلام','delf-dalf-a1-tp-examinateur-sujet-demo0'],
 writing:['تقييم الكتابة','grille-pe-a1'],speaking:['تقييم الكلام','grille-po-a1']
};
function sheet(to,label){
 return '<a class="resourceTile" data-sheet href="#'+to+'"><span>'+safe(label)+'</span><b aria-hidden="true">‹</b></a>';
}
function resourceReturn(){
 return sessionStorage.getItem('sousi-sheet-return')||'plan';
}
function resourceHeader(title){
 return href(resourceReturn(),'› رجوع للدرس','crumb')+'<h1 class="sheetTitle">'+safe(title)+'</h1>';
}
const firstVocabTrack={"6": 1, "7": 4, "8": 7, "9": 10, "10": 15, "11": 17, "12": 18, "14": 19, "15": 22, "16": 24, "17": 27, "18": 29, "19": 33, "20": 34, "21": 37, "22": 39, "24": 44, "25": 47, "26": 49, "27": 52, "28": 53, "30": 54, "31": 56, "32": 58, "34": 60, "35": 63, "36": 64, "37": 67, "38": 68, "39": 70, "40": 71, "41": 75, "42": 76, "43": 79, "44": 80, "45": 84, "47": 85, "48": 87, "49": 90, "50": 91, "51": 95, "52": 99, "53": 102, "54": 103, "55": 104, "56": 105, "57": 109, "58": 110, "59": 112, "60": 114, "62": 116, "63": 118, "64": 120, "65": 122, "66": 123, "67": 125, "68": 127, "69": 128, "70": 130, "71": 132, "72": 135, "74": 137, "75": 141, "76": 142, "77": 144, "78": 146, "79": 150, "80": 151, "81": 154, "82": 155, "84": 158, "86": 161, "88": 166, "89": 170, "90": 171, "92": 174, "93": 177, "94": 178, "95": 181, "96": 182, "98": 184, "99": 186, "100": 187, "101": 189, "102": 190, "103": 191, "104": 194, "105": 197, "654": 121, "808": 153};
function examPanel(){
 return '<div class="examDocs">'+Object.entries(examDocs).map(([k,v])=>sheet('reader/'+k,v[0])).join('')+'</div><label class="mediaLabel">تسجيل الامتحان</label><audio controls preload="none" src="https://www.france-education-international.fr/sites/default/files/2021-05/delf-dalf-a1-tp-demo-complet.mp3"></audio>';
}
function listenScreen(type,number){
 if(type==='dialogue'){
  const day=Math.min(40,Math.max(1,Number.isInteger(number)?number:1)),g=groupFor(day);
  return resourceHeader('استماع المحادثة')+'<section class="panel"><small>الوحدات '+range(g)+'</small><h2>'+safe(groupNames[g])+'</h2><iframe class="courseVideo" title="حوار المجموعة" src="https://www.youtube-nocookie.com/embed/'+videos[g]+'?playsinline=1" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-presentation" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></section><details class="panel"><summary>اسمع جمل الوحدة بصوت الجهاز</summary>'+units[day-1].cards.map(([fr,ar],i)=>'<p><button type="button" class="phraseSound" data-phrase="'+day+'.'+i+'"><span lang="fr">'+safe(fr)+'</span> ♫</button><small>'+safe(ar)+'</small></p>').join('')+'</details>';
 }
 if(type!=='g'&&type!=='v')return home();
 const count=type==='g'?58:197;
 const selected=Number.isInteger(number)&&number>=1&&number<=count?number:1;
 return resourceHeader(type==='g'?'صوت القواعد':'صوت المفردات')+'<section class="panel"><label for="trackChoice">رقم التسجيل المكتوب في الكتاب</label><select id="trackChoice">'+Array.from({length:count},(_,i)=>'<option value="'+(i+1)+'" '+(i+1===selected?'selected':'')+'>Piste '+(i+1)+'</option>').join('')+'</select><audio id="bookTrack" controls preload="metadata" src="'+mediaBase+'/audio/'+type+'/'+selected+'"></audio><div class="row">'+(selected>1?href('listen/'+type+'/'+(selected-1),'السابق'):'<span></span>')+(selected<count?href('listen/'+type+'/'+(selected+1),'التالي'):'')+'</div></section>';
}
function readerInfo(key){
 const x=allWork.find(x=>x.k===key);
 if(x)return {...x,book:key[0],source:x.url};
 if(Object.hasOwn(examDocs,key))return {k:key,title:examDocs[key][0],a:1,b:null,book:'exam',source:'https://www.france-education-international.fr/document/'+examDocs[key][1]};
 return null;
}
function readerScreen(key){
 const x=readerInfo(key);if(!x)return home();
 return resourceHeader(x.title)+'<section class="readerSheet" data-reader="'+safe(key)+'"><div class="readerTools"><button id="readPrev" type="button" aria-label="الصفحة السابقة">→</button><span id="readNumber"></span><button id="readNext" type="button" aria-label="الصفحة التالية">←</button></div><div id="paperView" aria-busy="true"><p role="status">بيفتح الصفحة…</p></div><label class="localPaper" hidden>استخدم نسخة PDF من جهازك <input type="file" id="ownPaper" accept="application/pdf,.pdf"></label></section><details class="panel answerPad"><summary>اكتب إجاباتي</summary><textarea rows="4" dir="auto" data-notes="'+key+'">'+safe(state.bookNotes?.[key]||'')+'</textarea></details>';
}
let reading=null;
function closeReader(){
 const old=reading;reading=null;
 if(old){old.job?.cancel();old.task?.destroy().catch(()=>{});}
}
async function ownBook(id,file){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('sousi-private-books',1);
  open.onupgradeneeded=()=>open.result.createObjectStore('books');
  open.onerror=()=>reject(open.error);
  open.onsuccess=()=>{
   const db=open.result,tx=db.transaction('books',file?'readwrite':'readonly'),store=tx.objectStore('books');
   const req=file?store.put(file,id):store.get(id);
   tx.oncomplete=()=>{db.close();resolve(file||req.result);};
   tx.onerror=()=>{db.close();reject(tx.error);};
  };
 });
}
function attachReader(key){
 const x=readerInfo(key);if(!x)return;
 const stored=Number(sessionStorage.getItem('reader-page:'+key));
 const r={page:stored>=x.a&&(!x.b||stored<=x.b)?stored:x.a,end:x.b,epoch:0};reading=r;
 const view=document.querySelector('#paperView'),prev=document.querySelector('#readPrev'),next=document.querySelector('#readNext');
 const offset=x.book==='v'?1:x.book==='g'?2:0;
 function controls(){
  document.querySelector('#readNumber').textContent='صفحة '+r.page+(r.end?' / '+r.end:'');
  prev.disabled=r.page<=x.a;next.disabled=!!r.end&&r.page>=r.end;
 }
 function embed(){
  const f=document.createElement('iframe');f.className='originalPage';f.title=x.title;
  f.setAttribute('sandbox','allow-scripts allow-same-origin allow-forms');
  if(x.book==='g')f.src=fullGrammar+'#page='+(r.page+offset);
  else f.src='https://docs.google.com/gview?embedded=true&url='+encodeURIComponent(x.source.split('#')[0])+'#page='+(r.page+offset);
  view.replaceChildren(f);
  document.querySelector('.localPaper').hidden=false;
  prev.disabled=true;next.disabled=true;document.querySelector('#readNumber').textContent='استخدم تمرير العارض · '+(x.b?'ص '+x.a+'–'+x.b:x.title);
  view.setAttribute('aria-busy','false');
 }
 async function paint(){
  controls();sessionStorage.setItem('reader-page:'+key,String(r.page));
  const track=firstVocabTrack[r.page];const previous=document.querySelector('#inlineVocab');if(previous)previous.remove();
  if(x.book==='v'&&track){const audio=document.createElement('audio');audio.id='inlineVocab';audio.controls=true;audio.preload='none';audio.src=mediaBase+'/audio/v/'+track;view.after(audio);}
  if(r.fallback){embed();return;}
  if(!r.doc)return;
  const epoch=++r.epoch;r.job?.cancel();
  try{
   const page=await r.doc.getPage(r.page+offset);if(reading!==r||epoch!==r.epoch)return;
   const base=page.getViewport({scale:1}),width=Math.max(view.clientWidth,280),resolution=Math.min(window.devicePixelRatio||1,2);
   const vp=page.getViewport({scale:width*resolution/base.width});
   const canvas=document.createElement('canvas');canvas.width=Math.ceil(vp.width);canvas.height=Math.ceil(vp.height);canvas.setAttribute('aria-label',x.title+' صفحة '+r.page);
   r.job=page.render({canvasContext:canvas.getContext('2d'),viewport:vp});await r.job.promise;
   if(reading!==r||epoch!==r.epoch)return;
   view.replaceChildren(canvas);view.setAttribute('aria-busy','false');
  }catch(e){if(reading===r&&epoch===r.epoch&&e.name!=='RenderingCancelledException'){r.fallback=true;embed();}}
 }
 prev.onclick=()=>{if(r.page>x.a){r.page--;paint();}};next.onclick=()=>{if(!r.end||r.page<r.end){r.page++;paint();}};controls();
 async function open(buffer){
  if(!buffer&&(x.book==='g'||x.book==='exam')){r.fallback=true;embed();return;}
  r.fallback=false;
  try{
   const pdf=await import(pdfLibrary+'pdf.min.mjs');if(reading!==r)return;
   pdf.GlobalWorkerOptions.workerSrc=pdfLibrary+'pdf.worker.min.mjs';
   const file=mediaBase+'/book/'+x.book;
   r.task=pdf.getDocument(buffer?{data:buffer,isEvalSupported:false}:{url:file,isEvalSupported:false});r.doc=await r.task.promise;if(reading!==r)return;
   r.end=Math.min(r.end||Infinity,r.doc.numPages-offset);r.page=Math.min(r.page,r.end);await paint();
  }catch{if(reading===r){r.fallback=true;embed();}}
 }
 const input=document.querySelector('#ownPaper');
 const fileKey=x.book==='exam'?key:x.book;
 input.onchange=async()=>{const chosen=input.files[0];if(!chosen)return;
  try{await ownBook(fileKey,chosen);}catch{}
  if(reading===r){r.page=x.a;await open(await chosen.arrayBuffer());}
 };
 ownBook(fileKey).catch(()=>null).then(async file=>{if(reading===r)await open(file?await file.arrayBuffer():null);});
}
document.addEventListener('click',event=>{
 const phrase=event.target.closest('[data-phrase]');if(phrase){const [n,i]=phrase.dataset.phrase.split('.').map(Number);speak(units[n-1].cards[i][0]);return;}
 const link=event.target.closest('a[data-sheet]');if(link){
  sessionStorage.setItem('sousi-sheet-return',location.hash.slice(1)||'home');
  const open=[...document.querySelectorAll('#screen details')].map((d,i)=>d.open?i:-1).filter(i=>i>=0);
  sessionStorage.setItem('sousi-sheet-view',JSON.stringify({open,y:window.scrollY}));
 }
});
document.addEventListener('change',event=>{
 if(event.target.id==='trackChoice'){
  const kind=location.hash.split('/')[1];
  location.replace('#listen/'+kind+'/'+Number(event.target.value));
 }
});
function courseNav(page){
 const current=Math.min(40,1+Math.floor(next40()/4));
 const items=[['home','الرئيسية','m3 10 9-7 9 7v10h-6v-7H9v7H3z','home'],['group/'+(groupFor(current)+1),'المسار','M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14M8 7h8M8 11h6','group'],['books','التقدّم','M12 20V10M18 20V4M6 20v-4','books']];
 return '<nav class="bottomNav">'+items.map(([to,title,path,active])=>href(to,'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+title,(active===page||active==='group'&&['unit','plan'].includes(page))?'active':'')).join('')+'</nav>';
}

window.addEventListener('hashchange',e=>{
 const previous=new URL(e.oldURL).hash;
 if(!/^#(?:reader|listen)\//.test(previous)||(location.hash.slice(1)||'home')!==resourceReturn())return;
 const view=JSON.parse(sessionStorage.getItem('sousi-sheet-view')||'{}');
 requestAnimationFrame(()=>{
  const items=document.querySelectorAll('#screen details');for(const i of view.open||[])if(items[i])items[i].open=true;
  window.scrollTo(0,view.y||0);
 });
});
