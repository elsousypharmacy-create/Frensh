'use strict';
const screen=document.querySelector('#screen');
const groupNames=['السوق والطلبات','من الحجز للاستعلام','القواعد والأماكن','السكن والحياة اليومية','التواصل مع الناس','الدعوات والصحة','الخبرة والرأي','المشاعر وردود الفعل'];
const grammarNames='التعريف بالنفس|السؤال عن الأصل|السكن واللغة|تأنيث الصفات|جمع الصفات|فعل être والنفي|التعريف بشخص|الضمائر المنفصلة|التعليق على شيء|أداة النكرة للمفرد|أداة النكرة للجمع|التعريف بشيء|المعرفة والنكرة|أفعال المجموعة الأولى|السؤال والجواب|تصريف أفعال er|نفي أفعال er|التعبير عن الذوق|الملكية بفعل avoir|الألم والإحساس|السن وفعل avoir|صفات الملكية|أسماء الإشارة قبل الاسم|الأرقام|الساعة|الطقس والفصول|حروف المكان|تركيب il y a|القرب والموقع|الذهاب إلى مكان|فعل aller والمواصلات|أسماء البلدان|فعل faire|أفعال مثل dormir|أفعال مثل attendre|فعل prendre|أدوات التجزئة|تعبيرات الكمية|فعل vouloir|فعل pouvoir|فعل devoir|المستقبل القريب|الماضي مع avoir|الماضي مع être|صيغ الماضي الشاذة|أدوات الاستفهام'.split('|');
const vocabNames='الحروف|الأرقام|في الفصل|تعلم الفرنسي|الاسم|التحية|التعارف|الجنسيات|العنوان|بيانات الاتصال|المهن|الهوايات|الأسرة|الخضار والفاكهة|السوبرماركت|المخبز|المائدة|المطعم|الطعام|الدفع|الاتجاهات|المواصلات|المكتبة|وصف الأشخاص|الملابس|أجزاء الجسم والألم|المشاعر|التفضيلات|إيجار السكن'.split('|');
const vocabPages=[6,8,10,12,14,18,22,24,26,30,34,38,42,48,52,56,60,62,66,68,72,76,82,84,88,92,96,98,100];
const vocabExamples='une lettre · حرف|douze · اتناشر|un cahier · كشكول|répéter · يكرّر|un prénom · الاسم الأول|bonsoir · مساء الخير|enchanté · تشرفنا|égyptien · مصري|une rue · شارع|un numéro · رقم|un pharmacien · صيدلي|nager · يعوم|une sœur · أخت|une poire · كمثرى|un rayon · قسم في متجر|une baguette · عيش باجيت|une fourchette · شوكة|une carafe · دورق|un plat · طبق أكل|la monnaie · الفكّة|à gauche · على الشمال|un arrêt · موقف|une librairie · محل كتب|les cheveux · الشعر|une veste · جاكيت|la gorge · الحلق|étonné · متفاجئ|préférer · يفضّل|un loyer · إيجار'.split('|');
const grammarExamples='Je suis Ahmed.|Vous venez du Caire ?|Je parle français.|Il est prêt. Elle est prête.|Ils sont prêts.|Je ne suis pas libre.|Qui est-ce ?|Et toi ?|C’est pratique.|une chaise|des vélos|Qu’est-ce que c’est ?|Un sac. Le sac de Léa.|Je travaille ici.|Vous cherchez Lina ?|Nous habitons à Lyon.|Je ne travaille pas ici.|J’aime la musique.|J’ai un sac.|J’ai mal au genou.|Il a vingt ans.|Mon frère. Ma sœur.|Ce pull. Cette veste.|Vingt et un euros.|Il est midi.|Il fait chaud.|Le sac est sous la table.|Il y a deux chambres.|Je vis près du parc.|Je vais chez Lina.|Nous allons en bus.|Je vis en Égypte.|Je fais du vélo.|Je pars demain.|Vous attendez ici ?|Je prends le train.|Je voudrais du lait.|Un litre de lait.|Je veux réserver.|Vous pouvez venir ?|Tu dois signer.|Je vais rentrer.|J’ai réservé.|Elle est partie.|Nous avons pris le bus.|À quelle heure partez-vous ?'.split('|');
const grammarURL='https://www.oxico.sk/UKAZKY/Grammaire_progressive.pdf';
const vocabURL='https://www.oxico.sk/UKAZKY/Vocabulaire_progressif.pdf';
const bookURL='https://dn790000.ca.archive.org/0/items/CommunicationProgressiveDuFrancaisNiveauDebutant/Communication_progressive_du_francais_niveau_debutant.pdf';
const key='sousi-progressive-v1';
let state={cards:{},last:1,voice:true,session:null};
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'));}catch{}
function save(){localStorage.setItem(key,JSON.stringify(state));}
const safe=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const href=(path,title,cls='btn')=>'<a class="'+cls+'" href="#'+path+'">'+title+'</a>';
const ext=(url,title)=>'<a class="ref" target="_blank" rel="noopener" href="'+url+'">'+safe(title)+'</a>';
const btn=(action,title,cls='')=>'<button type="button" data-act="'+action+'" class="'+cls+'">'+title+'</button>';
const range=g=>(g*5+1)+'–'+(g*5+5);
const id=(n,i)=>n+'.'+i;
const due=()=>Object.keys(state.cards).filter(k=>state.cards[k].due<=Date.now()).sort((a,b)=>state.cards[a].due-state.cards[b].due);
const seen=n=>units[n-1].cards.filter((_,i)=>state.cards[id(n,i)]).length;
const groupFor=n=>Math.floor((n-1)/5);
function dailyNew(){
 const today=new Date().toLocaleDateString('en-CA');
 const used=Object.values(state.cards).filter(r=>r.first===today).length;
 return units.flatMap((u,i)=>u.cards.map((_,j)=>id(i+1,j))).filter(k=>!state.cards[k]).slice(0,Math.max(0,10-used));
}
function home(){
 const n=state.last,count=due().length;
 return '<section class="hero"><span class="meta">Communication progressive · A1</span><h1>رحلتك في الفرنسي</h1><p>٤٠ وحدة محادثة، مع القواعد والمفردات المرتبطة بكل موقف.</p><div class="controls">'+href('unit/'+n,(Object.keys(state.cards).length?'كمّل':'ابدأ')+' وحدة '+n+' · '+safe(units[n-1].ar),'btn primary')+(count||dailyNew().length?btn('daily','جلسة اليوم · '+count+' مراجعة + '+dailyNew().length+' جديد'):'')+(count?btn('review','راجع المستحق · '+count):'')+'</div></section><h2 class="section">مجموعات الاستماع</h2><div class="grid">'+groupNames.map((name,i)=>href('group/'+(i+1),'<small>الوحدات '+range(i)+'</small><h3>'+name+'</h3><small>'+units.slice(i*5,i*5+5).reduce((a,_,j)=>a+seen(i*5+j+1),0)+' / 50 كارت</small>','group')).join('')+'</div>';
}
function group(g){return href('home','‹ كل المجموعات','crumb')+'<section class="hero"><span class="meta">الوحدات '+range(g)+'</span><h1>'+groupNames[g]+'</h1></section>'+units.slice(g*5,g*5+5).map((u,j)=>{const n=g*5+j+1;return href('unit/'+n,'<b>'+n+'</b><span>'+safe(u.ar)+'<small lang="fr">'+safe(u.fr)+'</small></span><em>'+seen(n)+'/10</em>','unit');}).join('');}
function nav(n){return '<nav class="row">'+(n>1?href('unit/'+(n-1),'→ السابقة'):'<span></span>')+(n<40?href('unit/'+(n+1),'التالية ←'):'')+'</nav>';}
function unit(n){
 const u=units[n-1],g=groupFor(n);
 state.last=n;save();
 const vurl='https://www.youtube.com/watch?v='+videos[g]+'&amp;list=PLc_2878LTvUN6jFcoe-Lg0-8zKK0brCZF';
 return href('group/'+(g+1),'‹ '+groupNames[g],'crumb')+'<section class="hero"><span class="meta">وحدة '+n+' / 40</span><h1>'+safe(u.ar)+'</h1><p lang="fr">'+safe(u.fr)+'</p><div class="controls">'+btn('start:'+n,'ابدأ الكروت · 10','primary')+'</div><p class="count">مراجعة مستحقة '+due().filter(k=>k.startsWith(n+'.')).length+' · جديد '+(10-seen(n))+'</p></section><section class="panel"><div class="row"><h2>استماع الوحدة</h2><span class="tag">تجميعة '+(g+1)+' · الوحدات '+range(g)+'</span></div><p class="muted">الفيديو يجمع خمس وحدات. وحدتك رقم '+(n%5||5)+' في التجميعة.</p><div id="player"></div><div class="controls">'+btn('play:'+g,'▶ شغّل الفيديو','soft')+ext(vurl,'افتح في يوتيوب ↗')+'</div></section><section class="panel"><h2>القواعد في الموقف</h2><ul class="notes">'+u.notes.map(s=>'<li>'+safe(s)+'</li>').join('')+'</ul><h3>من كتاب القواعد A1.1</h3><div class="refs">'+u.grammar.map(i=>ext(grammarURL+'#page='+(i<=20?5:i<=41?6:7),'درس '+i+' · '+grammarNames[i-1]+' — '+grammarExamples[i-1])).join('')+'</div><small class="muted">الرابط بيفتح موضع الدرس في فهرس عيّنة الكتاب.</small></section><section class="panel"><h2>من كتاب المفردات A1.1</h2><div class="refs">'+u.vocab.map(i=>ext(vocabURL+'#page='+(i<=24?2:3),'درس '+i+' · '+vocabNames[i-1]+' — '+vocabExamples[i-1])).join('')+'</div><small class="muted">عيّنة الكتاب بتفتح على الفهرس. صفحة الدرس في النسخة الكاملة: '+u.vocab.map(i=>vocabPages[i-1]).join('، ')+'.</small></section><section class="panel"><h2>الحوار في الكتاب</h2>'+ext(bookURL,'كتاب المحادثة · صفحة '+u.page+' حسب الترقيم المطبوع')+'</section>'+nav(n);
}
function start(n,daily=false){
 const list=n?units[n-1].cards.map((_,i)=>id(n,i)):daily?due().concat(dailyNew()):due().slice(0,10);
 if(!list.length)return;
 if(n)list.sort((a,b)=>priority(a)-priority(b));
 state.session={n,daily,queue:list,pos:0,flipped:false,graded:0};save();location.hash='study';if(location.hash==='#study')render();speakCurrent();
}
function priority(k){const r=state.cards[k];return r?r.due<=Date.now()?0:2:1;}
function current(){const s=state.session;const [n,i]=s.queue[s.pos].split('.').map(Number);return units[n-1].cards[i];}
function speak(text){if(!window.speechSynthesis)return;window.speechSynthesis.cancel();const v=new SpeechSynthesisUtterance(text);v.lang='fr-FR';v.rate=.9;window.speechSynthesis.speak(v);}
function speakCurrent(){if(state.voice&&state.session&&state.session.pos<state.session.queue.length)speak(current()[0]);}
function study(){
 const s=state.session;if(!s)return home();
 const back=s.n?'unit/'+s.n:'home';
 if(s.pos>=s.queue.length)return '<section class="hero"><h1>خلصت الجلسة</h1><p>سجّلت تقييم '+s.graded+' من '+s.queue.length+' كروت.</p>'+href(back,'ارجع للمنهج','btn primary')+'</section>';
 const c=current();
 return '<section class="study">'+href(back,'‹ '+(s.n?'الوحدة '+s.n:'الرئيسية'),'crumb')+'<div class="row"><h2>'+(s.n?safe(units[s.n-1].ar):s.daily?'جلسة اليوم':'المراجعة المستحقة')+'</h2><span class="count">'+(s.pos+1)+' / '+s.queue.length+'</span></div><div class="line"><i style="width:'+((s.pos+1)/s.queue.length*100)+'%"></i></div>'+btn('flip','<strong lang="fr">'+safe(c[0])+'</strong><span>'+(s.flipped?safe(c[1]):'المس الكارت لعرض المعنى')+'</span>','flash')+'<div class="controls">'+btn('speak','اسمع ↻')+btn('voice',state.voice?'الصوت التلقائي شغّال':'الصوت التلقائي مقفول')+'</div><div class="controls">'+btn('again','نسيتها','soft')+btn('skip','تخطّي')+btn('good','افتكرتها','primary')+'</div><div class="row">'+btn('prev','→ السابق','quiet')+btn('skip','التالي ←','quiet')+'</div></section>';
}
function render(){
 const [page,arg]=(location.hash.slice(1)||'home').split('/'),n=Number(arg);
 if(page==='unit'&&Number.isInteger(n)&&n>=1&&n<=40)screen.innerHTML=unit(n);
 else if(page==='group'&&Number.isInteger(n)&&n>=1&&n<=8)screen.innerHTML=group(n-1);
 else if(page==='study')screen.innerHTML=study();
 else screen.innerHTML=home();
}
function advance(action){
 const s=state.session;if(!s||s.pos>=s.queue.length)return;
 if(action==='prev'){s.pos=Math.max(0,s.pos-1);}
 else{
  if(action==='good'||action==='again'){
   const k=s.queue[s.pos],old=state.cards[k]||{level:0};
   s.before=s.before||{};if(!(k in s.before))s.before[k]=old.level;
   const level=action==='again'?0:Math.min(6,s.before[k]+1);
   state.cards[k]={level,first:old.first||new Date().toLocaleDateString('en-CA'),due:Date.now()+[10/1440,1,3,7,14,30,60][level]*86400000};
   s.rated=s.rated||{};s.rated[k]=true;s.graded=Object.keys(s.rated).length;
  }
  s.pos++;
 }
 s.flipped=false;save();window.speechSynthesis?.cancel();render();speakCurrent();
}
screen.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const [a,v]=b.dataset.act.split(':');
 if(a==='daily')return start(0,true);
 if(a==='start'||a==='review')return start(Number(v)||0);
 if(a==='play'){document.querySelector('#player').innerHTML='<iframe title="فيديو الاستماع" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen" allowfullscreen src="https://www.youtube-nocookie.com/embed/'+videos[Number(v)]+'?autoplay=1&playsinline=1"></iframe>';b.hidden=true;b.style.display='none';return;}
 if(a==='speak')return speak(current()[0]);
 if(a==='voice'){state.voice=!state.voice;if(!state.voice)window.speechSynthesis?.cancel();else speakCurrent();}
 else if(a==='flip')state.session.flipped=!state.session.flipped;
 else return advance(a);
 save();render();
});
let touch;
screen.addEventListener('touchstart',e=>{touch=[e.touches[0].clientX,e.touches[0].clientY];},{passive:true});
screen.addEventListener('touchend',e=>{if(!touch||location.hash!=='#study')return;const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)advance(dx>0?'prev':'skip');},{passive:true});
window.addEventListener('hashchange',()=>{if(location.hash!=='#study')window.speechSynthesis?.cancel();render();window.scrollTo(0,0);});
render();
