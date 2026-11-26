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
const formDrills=[
 [
  "vouloir",
  "Je ___ un croissant. (vouloir، صيغة طلب مهذبة)",
  "voudrais",
  "___ baguette et ___ croissant. (أداة نكرة)",
  "Une baguette et un croissant."
 ],
 [
  "prendre",
  "Nous ___ deux kilos de pommes. (présent)",
  "prenons",
  "Un kilo ___ pommes.",
  "de"
 ],
 [
  "coûter",
  "Ces cahiers ___ trois euros. (présent)",
  "coûtent",
  "___ coûte ce stylo ? (بكام؟)",
  "Combien"
 ],
 [
  "commander",
  "Vous ___ un café. (présent)",
  "commandez",
  "Un café ___ moi, merci.",
  "pour"
 ],
 [
  "réserver",
  "Nous ___ une chambre. (présent)",
  "réservons",
  "___ sont les horaires ? (أيّ؟)",
  "Quels"
 ],
 [
  "essayer",
  "Vous ___ cette veste. (présent)",
  "essayez",
  "Cette veste est ___ petite. (صغيرة زيادة)",
  "trop"
 ],
 [
  "croire",
  "Je ___ que ce bouquet est joli. (présent)",
  "crois",
  "Je voudrais ___ ces fleurs. (acheter)",
  "acheter، لأن الفعل التاني مصدر."
 ],
 [
  "venir",
  "Vous ___ lundi ? (présent)",
  "venez",
  "J’ai rendez-vous ___ neuf heures.",
  "à"
 ],
 [
  "pouvoir",
  "Où ___-vous acheter un ticket ? (présent)",
  "pouvez",
  "Je descends ___ la gare. (عند المحطة)",
  "à"
 ],
 [
  "devoir",
  "Tu ___ signer ici. (présent)",
  "dois",
  "Il faut ___ ici. (signer)",
  "signer، بعد il faut بنستخدم المصدر هنا."
 ],
 [
  "permettre",
  "On ne ___ pas de fumer ici. (présent)",
  "permet",
  "Il est interdit ___ fumer.",
  "de"
 ],
 [
  "être",
  "Vous ___ bien le moniteur ? (présent)",
  "êtes",
  "Il y a ___ une piscine ? (للتأكد)",
  "bien"
 ],
 [
  "aller",
  "Je ___ parler au directeur. (présent)",
  "vais",
  "Nous allons ___ demain. (partir)",
  "partir، المستقبل القريب بياخد مصدر."
 ],
 [
  "compter",
  "Nous ___ visiter Lyon. (présent)",
  "comptons",
  "J’ai l’intention ___ partir.",
  "de"
 ],
 [
  "chercher",
  "Vous ___ la gare ? (présent)",
  "cherchez",
  "Le billet est ___ mon sac. (داخل)",
  "dans"
 ],
 [
  "avoir",
  "Vous ___ un garage ? (présent)",
  "avez",
  "Vous avez un balcon ? Oui, j’___ ai un.",
  "en"
 ],
 [
  "préférer",
  "Je ___ cette chambre. (présent)",
  "préfère",
  "Cette chambre est moins chère ___ l’autre.",
  "que"
 ],
 [
  "choisir",
  "Nous ___ la tasse blanche. (présent)",
  "choisissons",
  "Quelle tasse ? ___ de droite. (اللي على اليمين)",
  "Celle"
 ],
 [
  "faire",
  "S’il ___ beau, on sortira. (présent)",
  "fait",
  "S’il ___ demain, on restera ici. (pleuvoir)",
  "pleut، بعد si هنا بنستخدم المضارع."
 ],
 [
  "falloir",
  "Il nous ___ deux chaises. (présent)",
  "faut",
  "J’ai besoin ___ papier.",
  "de"
 ],
 [
  "s’appeler",
  "Comment vous ___ ? (présent، اكتب الضمير والفعل بعد vous)",
  "vous appelez",
  "Je suis ___ pharmacien. (هل نضيف أداة؟)",
  "Je suis pharmacien. المهنة هنا من غير أداة."
 ],
 [
  "oublier",
  "Hier, j’ai ___ mes clés. (participe passé)",
  "oublié",
  "Pardon ___ mon retard.",
  "pour"
 ],
 [
  "rappeler",
  "Je vous ___ demain. (présent)",
  "rappelle",
  "Je téléphone à Léa. Je ___ téléphone.",
  "lui"
 ],
 [
  "lever",
  "___ la main, madame. (lever، impératif)",
  "Levez",
  "___ bougez pas ! (نفي الأمر)",
  "Ne"
 ],
 [
  "voir",
  "Je n’ai pas ___ ton livre. (participe passé)",
  "vu",
  "Je n’ai ___ mangé. (ماكلتش أي حاجة)",
  "rien"
 ],
 [
  "inviter",
  "Nous vous ___ à dîner. (présent)",
  "invitons",
  "On ___ déjeuner ? (aller، présent)",
  "va، حتى لما on معناها إحنا."
 ],
 [
  "aider",
  "Tu m’___ un instant ? (présent)",
  "aides",
  "Il dit ___ le bureau est fermé.",
  "que"
 ],
 [
  "proposer",
  "Je ___ une promenade. (présent)",
  "propose",
  "Et si on ___ au parc ? (aller)",
  "allait، الاقتراح بـ Et si on بياخد imparfait."
 ],
 [
  "tomber",
  "Hier, elle est ___. (tomber)",
  "tombée",
  "J’ai mal ___ gorge.",
  "à la"
 ],
 [
  "aimer",
  "Vous ___ nager ? (présent)",
  "aimez",
  "J’ai envie ___ sortir.",
  "de"
 ],
 [
  "savoir",
  "Je ___ conduire. (présent)",
  "sais",
  "Je sais ___ une équipe. (organiser)",
  "organiser، بعد savoir للتعبير عن مهارة بنستخدم المصدر."
 ],
 [
  "penser",
  "Que ___-vous de ce projet ? (présent)",
  "pensez",
  "Je viens ___ finir. (لسه مخلص)",
  "de"
 ],
 [
  "attendre",
  "Je ne m’___ pas à ce cadeau. (imparfait)",
  "attendais",
  "___ bonne surprise ! (يا لها من مفاجأة)",
  "Quelle"
 ],
 [
  "sembler",
  "Il me ___ que c’est ici. (présent)",
  "semble",
  "Je suis sûr ___ la date. (متأكد من)",
  "de"
 ],
 [
  "porter",
  "Il ___ des lunettes quand je l’ai vu. (imparfait)",
  "portait",
  "Elle a les cheveux ___. (court)",
  "courts، الصفة بتتبع cheveux الجمع."
 ],
 [
  "aller",
  "Ces couleurs te ___ bien. (présent)",
  "vont",
  "___ belle veste ! (يا له من جاكيت جميل)",
  "Quelle"
 ],
 [
  "féliciter",
  "Nous te ___ ! (présent)",
  "félicitons",
  "___ mes félicitations ! (كل تهانيّ)",
  "Toutes"
 ],
 [
  "réussir",
  "Tu ___ la prochaine fois. (futur simple)",
  "réussiras",
  "Le match a été gagné ___ notre équipe.",
  "par"
 ],
 [
  "perdre",
  "Nous avons ___ le match. (participe passé)",
  "perdu",
  "___ à toi, nous avons gagné. (بفضلك)",
  "Grâce"
 ],
 [
  "adorer",
  "J’ai ___ le spectacle. (participe passé)",
  "adoré",
  "___ beau spectacle ! (يا له من عرض جميل)",
  "Quel"
 ]
];
const dayMs=86400000;
function dueForms(){
 return Object.entries(state.forms||{}).filter(([,r])=>r.due<=Date.now()).sort((a,b)=>a[1].due-b[1].due).map(([k])=>k);
}
function beginForms(day){
 const list=day?[day+'.0',day+'.1']:dueForms().slice(0,10);
 if(!list.length)return;
 state.formSession={list,pos:0,show:false};save();location.hash='forms';render();
}
function formsScreen(){
 const f=state.formSession;
 if(!f||f.pos>=f.list.length)return '<section class="hero"><h1>خلصت التدريب</h1>'+href('plan','كمّل خطة اليوم','btn primary')+'</section>';
 const [day,kind]=f.list[f.pos].split('.').map(Number),r=formDrills[day-1],personal=state.personal?.[f.list[f.pos]];
 return href('plan','‹ خطة اليوم','crumb')+'<section class="panel"><small>'+ (personal?'من كروتك':'وحدة '+day)+' · '+(f.pos+1)+' / '+f.list.length+'</small><h2>'+ (personal?'استرجع التعبير':kind?'طبّق القاعدة':'صرّف الفعل · '+safe(r[0]))+'</h2><p dir="auto">'+safe(personal?personal[0]:r[kind?3:1])+'</p>'+
 (f.show?'<p>إجابتك: '+safe(f.draft||'—')+'</p><p dir="auto"><strong>'+safe(personal?personal[1]:r[kind?4:2])+'</strong></p><div class="controls">'+btn('formAgain','نسيتها')+btn('formGood','افتكرتها','primary')+'</div>':'<label>إجابتك <input id="typedForm" dir="ltr" value="'+safe(f.draft||'')+'"></label> '+btn('formReveal','قارن بالإجابة','primary'))+'</section>';
}
function rateForm(ok){
 const f=state.formSession;if(!f||!f.show||f.pos>=f.list.length)return;
 const k=f.list[f.pos],records=state.forms||=( {} ),old=records[k]||{level:0,due:0};
 if(!ok||old.due<=Date.now()){
  const level=ok?Math.min(6,old.level+1):0;
  records[k]={level,due:Date.now()+(level?[0,1,3,7,14,30,60][level]*dayMs:600000)};
 }
 f.pos++;f.show=false;f.draft="";save();render();
}
const fullGrammar='https://studylib.net/doc/28218947/grammaire-progressive-debutant-complet-text';
const fullVocab='https://staff.tiiame.uz/storage/users/92/books/IhaMXpCagsqGsHHgqp3KSFHX6ggcs4q80fhVqa8m.pdf';
const gPages=[8,10,12,14,18,20,22,24,26,28,30,32,34,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,98,100,102,104];
// Group each numbered lesson with a relevant dialogue; balance repeated links across days.
function distribute(field,count){
 const days=Array.from({length:40},()=>[]);
 for(let i=1;i<=count;i++){
  const options=days.map((_,j)=>j).filter(j=>units[j][field].includes(i));
  const index=options.sort((a,b)=>days[a].length-days[b].length||a-b)[0];
  days[index].push(i);
 }
 return days;
}
const grammarDays=distribute('grammar',46),vocabDays=distribute('vocab',29);
function bookWork(day){
 const u=units[day-1],items=[];
 function add(k,title,a,b,url){items.push({k,title,a,b,url});}
 add('c'+day,'المحادثة · '+u.ar,u.page,(units[day]?.page||122)-1,bookURL+'#page='+u.page);
 for(const i of grammarDays[day-1])add('g'+i,'القواعد '+i+' · '+grammarNames[i-1],gPages[i-1],(gPages[i]||106)-1,fullGrammar);
 for(const i of vocabDays[day-1]){
  const p=vocabPages[i-1];
  add('v'+i,'المفردات '+i+' · '+vocabNames[i-1],p,i===13?45:(vocabPages[i]||104)-1,fullVocab+'#page='+(p+1));
 }
 const extras={
  16:['vb1','مراجعة المفردات الأولى',46,47,fullVocab+'#page=47'],
  35:['ga','ملاحق القواعد والتصريف',106,112,fullGrammar],
  36:['vb2','مراجعة المفردات الثانية',104,105,fullVocab+'#page=105'],
  37:['gt1','اختبار القواعد الأول',113,113,fullGrammar],
  38:['gt2','اختبار القواعد الثاني',114,114,fullGrammar],
  39:['gt3','اختبار القواعد الثالث',115,115,fullGrammar],
  40:['vt','التقييم النهائي للمفردات',106,108,fullVocab+'#page=107']
 };
 if(extras[day])add(...extras[day]);
 return items;
}
const allWork=Array.from({length:40},(_,i)=>bookWork(i+1)).flat();
function workList(day,communication){
 const items=bookWork(day).filter(x=>x.k.startsWith('c')===communication);
 return items.map(x=>'<article class="panel"><b>'+safe(x.title)+'</b><p>الصفحات المطبوعة '+x.a+'–'+x.b+' · اقرأ وحلّ التمارين الموجودة على الصفحات.</p>'+sheet('reader/'+x.k,'اقرأ الصفحات وحلّ التمارين')+'<p><label>إجاباتي <textarea dir="auto" data-notes="'+x.k+'" rows="2" style="display:block;width:100%;font:inherit">'+safe(state.bookNotes?.[x.k]||'')+'</textarea></label></p><label><input type="checkbox" data-finished="'+x.k+'" '+(state.bookDone?.[x.k]?'checked':'')+'> خلّصت الصفحات وتمارينها</label></article>').join('');
}
function booksScreen(){
 const missing=Array.from({length:40},(_,i)=>i+1).filter(n=>bookWork(n).some(x=>!state.bookDone?.[x.k]));
 return href('home','‹ الرئيسية','crumb')+'<section class="hero"><h1>إنجاز الكتب الثلاثة</h1><p>'+allWork.filter(x=>state.bookDone?.[x.k]).length+' / '+allWork.length+' تكليف مؤشّر كمكتمل</p></section>'+ (missing.length?missing.map(n=>'<details class="panel"><summary>اليوم '+n+' · '+safe(units[n-1].ar)+'</summary>'+workList(n,true)+workList(n,false)+'</details>').join(''):'<p>أنهيت جميع الصفحات والتمارين المقررة.</p>')+href('assessment','تقييم الجاهزية A1','btn primary');
}
const skillsA1=['الاستماع','القراءة','الكتابة','الكلام'];
function assessment(){
 const grades=state.a1Grades||{},values=skillsA1.map((_,i)=>grades[i]);
 const complete=values.every(v=>typeof v==='number');
 const total=complete?values.reduce((a,b)=>a+b,0):0;
 return href('home','‹ الرئيسية','crumb')+'<section class="panel"><h1>تقييم الجاهزية A1</h1><p>خصّص جلسة أطول للاختبار التجريبي في آخر يوم.</p><p>اختار نموذج DELF A1 tout public جديد، وحلّه بالتوقيت بتاعه. صحّح الفهم بمفتاح الإجابة، واطلب من مدرّس تقييم الكتابة والكلام بشبكة التصحيح.</p>'+examPanel()+skillsA1.map((name,i)=>'<p><label>'+name+' / 25 <input aria-label="'+name+'" type="number" min="0" max="25" step="any" data-score="'+i+'" value="'+(grades[i]??'')+'"></label></p>').join('')+'<p id="gradeStatus">'+(complete?total+'/100 · '+(total>=50&&Math.min(...values)>=5?'حققت حد النجاح في النموذج التدريبي':'راجع المهارات الأضعف وجرّب نموذجًا جديدًا'):'سجّل الدرجات الأربع بعد التصحيح.')+'</p></section>';
}
function beginQuiz(n){
 const outstanding=due(),list=n?units[n-1].cards.map((_,i)=>id(n,i)):outstanding.slice(0,10);
 if(!list.length)return;
 const grouped=list.map(k=>{
  const [d,i]=k.split('.').map(Number),input=units[d-1].cards[i];
  const candidates=[...new Set(units[d-1].cards.map(c=>c[0]))].filter(v=>v!==input[0]);
  function mix(a){for(let j=a.length-1;j>0;j--){const p=Math.floor(Math.random()*(j+1));[a[p],a[j]]=[a[j],a[p]];}return a;}
  return {k,choices:mix([input[0],...mix(candidates).slice(0,2)])};
 });
 state.answerQuiz={items:grouped,pos:0,hits:0};save();location.hash='questions';render();
}
function questionScreen(){
 const q=state.answerQuiz;
 if(!q||q.pos>=q.items.length)return '<section class="panel"><h1>نتيجة الأسئلة</h1><p>'+(q?q.hits+' / '+q.items.length:'')+'</p>'+href('plan','كمّل خطة اليوم')+'</section>';
 const item=q.items[q.pos],[n,i]=item.k.split('.').map(Number),c=units[n-1].cards[i];
 return href('plan','‹ خطة اليوم','crumb')+'<section class="panel"><small>سؤال '+(q.pos+1)+' / '+q.items.length+'</small><h2>'+safe(c[1])+'</h2><p>اختار التعبير الفرنسي المقصود.</p>'+item.choices.map((v,j)=>'<p>'+btn('choose:'+j,'<span lang="fr">'+safe(v)+'</span>')+'</p>').join('')+(item.answer===undefined?'':'<p role="status">'+(item.choices[item.answer]===c[0]?'صح ✓':'الإجابة الصحيحة: '+safe(c[0]))+'</p>'+btn('nextQ','التالي'))+'</section>';
}
function markChoice(j){
 const q=state.answerQuiz,item=q?.items[q.pos];if(!item||item.answer!==undefined||!item.choices[j])return;
 const [n,i]=item.k.split('.').map(Number),ok=item.choices[j]===units[n-1].cards[i][0];
 item.answer=j;if(ok)q.hits++;
 const old=state.cards[item.k]||{level:0,due:0};
 if(!ok||old.due<=Date.now()){
  const level=ok?Math.min(6,old.level+1):0;
  state.cards[item.k]={first:old.first||new Date().toLocaleDateString('en-CA'),level,due:Date.now()+(ok?[0,1,3,7,14,30,60][level]*dayMs:600000)};
 }
 save();render();
}

const steps40=['راجع الجمل المستحقة','اسمع الحوار وردّد','ذاكر القاعدة والمفردات','درّب نفسك على الكلام'];
const minutes40=[10,15,20,15];
function next40(){return (state.planSteps??0);}
function plan40(){
 const cursor=next40();
 if(cursor>=160)return booksScreen()+(dueForms().length?btn('dueForms','راجع الأفعال والتعبيرات المستحقة'):'')+(due().length?btn('quizDue','مراجعة الجمل بالأسئلة'):'');
 const day=1+Math.floor(cursor/4),step=cursor%4,u=units[day-1];
 let material='';
 if(step===0)material=due().length?btn('planReview','ابدأ المراجعة · '+Math.min(10,due().length)):'<p>مفيش مراجعة مستحقة. تقدر تبدأ الحوار دلوقتي.</p>';
 if(step===0&&dueForms().length)material='<div class="controls">'+btn('dueForms','مراجعة الأفعال والقواعد · '+dueForms().length,'primary')+'</div>'+material;
 if(step===0&&due().length)material+=btn('quizDue','مراجعة بأسئلة اختيار');
 if(step===1)material=workList(day,true)+sheet('listen/dialogue/'+day,'اسمع حوار المجموعة');
 if(step===2)material=workList(day,false)+sheet('listen/g/1','تسجيلات القواعد')+' '+sheet('listen/v/1','تسجيلات المفردات')+' '+btn('forms:'+day,'جاوب على الفعل والقاعدة','primary')+'<details class="panel"><summary>احفظ فعل أو تعبير من الصفحات للمراجعة</summary><label>سؤال أو معنى بالعربي <input id="personalPrompt"></label><p><label>الإجابة بالفرنسي <input id="personalAnswer" dir="ltr"></label></p>'+btn('remember','أضف للتكرار المتباعد')+'<p id="personalStatus" role="status"></p></details>';
 if(step===3)material=btn('quiz:'+day,'جاوب على ١٠ أسئلة','primary')+'<p>اكتب جملتين من عندك بالفعل والتعبير اللي اتعلمتهم، وبعدها استخدمهم في حوار بصوتك.</p><textarea rows="3" aria-label="تعبيري الكتابي" data-notes="write'+day+'" style="width:100%;font:inherit">'+safe(state.bookNotes?.['write'+day]||'')+'</textarea>'+btn('planCards:'+day,'تدريب الكروت')+(day===40?href('assessment','نموذج الجاهزية A1'):'');
 return href('home','‹ الرئيسية','crumb')+'<section class="hero"><small>اليوم '+day+' / 40 · '+safe(u.ar)+'</small><h1>'+steps40[step]+'</h1><p>الخطوة '+(step+1)+' / 4 · '+minutes40[step]+' دقيقة مقترحة · حسب عدد التمارين</p></section><section class="panel planMaterial">'+material+'</section><div class="controls">'+btn('planDone:'+cursor,step===3?'أنهيت تدريب اليوم':'أنهيت الخطوة','primary')+href('unit/'+day,'تفاصيل الوحدة')+'</div>';
}

const ui=(ar,fr)=>state.language==='fr'?fr:ar;
function settingsScreen(){
 return href('home',ui('› الرئيسية','‹ Accueil'),'crumb')+'<section class="panel"><h1>'+ui('الإعدادات','Paramètres')+'</h1><label for="appLanguage">'+ui('لغة الواجهة','Langue de l’application')+'</label><select id="appLanguage"><option value="ar" '+(state.language!=='fr'?'selected':'')+'>العربية</option><option value="fr" '+(state.language==='fr'?'selected':'')+'>Français</option></select></section>';
}
function helpScreen(){
 const items=state.language==='fr'?[
 ['Le programme','Une unité par jour pendant 40 jours. Le bouton du programme reprend la prochaine étape.'],
 ['Votre séance','Révisions, dialogue et écoute, grammaire et vocabulaire, puis exercices et expression.'],
 ['Livres et réponses','Lisez les pages dans le lecteur et saisissez vos réponses. Elles sont enregistrées sur cet appareil. Cochez le travail après avoir terminé les exercices.'],
 ['Révisions espacées','Une réponse oubliée revient après 10 minutes. Les réponses retenues reviennent après 1, 3, 7, 14, 30 puis 60 jours. Ouvrez les révisions pour répondre.'],
 ['Cartes','Touchez pour afficher le sens. Utilisez les flèches ou glissez pour changer de carte.']
 ]:[
 ['خطة المذاكرة','وحدة كل يوم لمدة ٤٠ يوم. زر كمّل الخطة يفتح أول خطوة لسه مخلّصتهاش.'],
 ['خطوات اليوم','مراجعة، ثم الحوار والاستماع، ثم القواعد والمفردات، وبعدها الأسئلة والتعبير.'],
 ['الكتب والإجابات','اقرأ الصفحات جوّه القارئ واكتب إجاباتك. الحفظ على الجهاز الحالي. علّم التكليف مكتمل بعد حل تمارين الصفحات.'],
 ['التكرار المتباعد','لو نسيت السؤال يستحق بعد ١٠ دقايق. لو افتكرته تتدرّج المراجعات بعد يوم، ٣، ٧، ١٤، ٣٠، و٦٠ يوم. افتح المراجعة عشان تجاوب المستحق.'],
 ['الكروت','المس الكارت لعرض الترجمة، واستخدم الأسهم أو السحب للتنقّل.']
 ];
 return href('home',ui('› الرئيسية','‹ Accueil'),'crumb')+'<h1>'+ui('طريقة الاستخدام','Mode d’emploi')+'</h1>'+items.map(([a,b])=>'<section class="panel"><h2>'+a+'</h2><p>'+b+'</p></section>').join('');
}
function applyLanguage(){
 const fr=state.language==='fr';document.documentElement.lang=fr?'fr':'ar';document.documentElement.dir=fr?'ltr':'rtl';
 const actions=document.querySelector('#homeActions');actions.hidden=document.body.dataset.screen!=='home';
 actions.children[0].setAttribute('aria-label',ui('إعدادات اللغة','Paramètres de langue'));
 actions.children[1].setAttribute('aria-label',ui('تعليمات الاستخدام','Mode d’emploi'));
 if(!fr)return;
 const words={'الرئيسية':'Accueil','المسار':'Parcours','التقدّم':'Progression','كروت اليوم':'Cartes du jour','تقييم A1':'Évaluation A1','جمل جديدة':'Nouvelles phrases','مراجعة مستحقة':'Révisions à faire','وحدة مكتملة':'Unités terminées','السابق':'Précédente','التالي':'Suivante','افتكرتها':'Retenu','نسيتها':'Oublié','تخطّي':'Passer','قارن بالإجابة':'Comparer la réponse','اكشف الإجابة':'Afficher la réponse','إجابتك':'Votre réponse','كمّل الكروت المفتوحة':'Reprendre les cartes','جاوب على الأسئلة':'Exercices','القواعد والأفعال':'Grammaire et verbes','مفردات الوحدة':'Vocabulaire','اقرأ الحوار':'Lire le dialogue','كروت الدرس':'Cartes de la leçon','تدرّب على التصريف':'Conjugaison','› خريطة الدروس':'‹ Parcours','كمّل خطة اليوم':'Continuer le programme','اقرأ الصفحات وحلّ التمارين':'Pages et exercices','إجاباتي':'Mes réponses','خلّصت الصفحات وتمارينها':'Pages et exercices terminés','أنهيت الخطوة':'Étape terminée','أنهيت تدريب اليوم':'Séance terminée','تفاصيل الوحدة':'Détails de l’unité','تسجيلات القواعد':'Audio de grammaire','تسجيلات المفردات':'Audio de vocabulaire'};
 const walker=document.createTreeWalker(screen,NodeFilter.SHOW_TEXT);let node;
 while(node=walker.nextNode()){
  const content=node.parentElement.closest('textarea,input,[lang="fr"],.flash,.notes');
  if(content&&screen.contains(content))continue;
  const value=node.nodeValue.trim();
  if(words[value])node.nodeValue=node.nodeValue.replace(value,words[value]);
  else if(value.startsWith('الوحدة الحالية · '))node.nodeValue=value.replace('الوحدة الحالية','Leçon actuelle');
  else if(value.startsWith('كمّل خطة الـ٤٠ يوم · اليوم '))node.nodeValue=value.replace('كمّل خطة الـ٤٠ يوم · اليوم','Programme de 40 jours · Jour');
 }
 const title=screen.querySelector('.lessonLink b');if(title)title.textContent=units[Math.min(39,Math.floor(next40()/4))].fr;
}
function home(){
 const n=Math.min(40,1+Math.floor(next40()/4)),u=units[n-1],count=due().length,fresh=u.cards.filter((_,i)=>!state.cards[id(n,i)]).length;
 const today=new Date().toLocaleDateString('en-CA');
 const learned=Object.values(state.cards).filter(c=>c.first===today).length;
 const session=state.session,resume=session&&session.pos<session.queue.length;
 return `<section class="dashboard"><div class="dailyRing" style="--arc:${Math.floor(next40()/4)*2.5}%"><div><strong dir="ltr">${Math.floor(next40()/4)}/40</strong><small>وحدة مكتملة</small></div></div>
 <div class="dashCounts"><div><strong>${fresh}</strong><span>جمل جديدة</span></div><div><strong>${count}</strong><span>مراجعة مستحقة</span></div></div>
 ${href('unit/'+n,'<span class="tileIcon">▤</span><span><small>الوحدة الحالية · '+n+'</small><b>'+safe(u.ar)+'</b><small lang="fr">'+safe(u.fr)+'</small></span><i>‹</i>','lessonLink')}
 ${href('plan',next40()>=160?'عرض الخطة المكتملة':'كمّل خطة الـ٤٠ يوم · اليوم '+n,'btn primary')}
 ${resume?href('study','كمّل الكروت المفتوحة','btn'):''}
 <div class="homeTools">${btn('start:'+n,'كروت اليوم')}${href('assessment','تقييم A1')}</div>
 ${count?btn('review','راجع المستحق · '+count,'quiet'):''}
 </section>`;
}
const journeyWorlds=[
 ['La vallée','#8ed4dc','#b7db96','#73ad81','#427f65'],
 ['Les dunes','#efc69a','#eace83','#c5a265','#936c4c'],
 ['La forêt','#95cbbd','#94c59a','#609d83','#366c59'],
 ['Les falaises','#a4cfe2','#c3d4a3','#82a78d','#506f6b'],
 ['Les Alpes','#b4c8db','#d8e6df','#9bb6b7','#677e8c'],
 ['Le crépuscule','#d7b3c1','#cbb6c5','#9b90b0','#685e86']
];
function group(g){
 const [,sky,light,grass,shade]=journeyWorlds[g % journeyWorlds.length];
 const stops=[[82,360],[270,275],[148,215],[77,144],[242,84]];
 const road=stops.reduce((d,[x,y],i)=>{
  if(!i)return 'M'+x+' '+y;
  const [px,py]=stops[i-1],mid=(px+x)/2;
  return d+' C'+mid+' '+py+' '+mid+' '+y+' '+x+' '+y;
 },'');
 const grove=[[21,175,.78],[41,196,.6],[313,183,.9],[337,194,.65],[29,284,.95],[52,300,.69],[312,351,.82],[335,365,.64],[231,393,.65],[217,385,.49]];
 const trees=grove.map(([x,y,k])=>`<use href="#jTree" transform="translate(${x} ${y}) scale(${k})"/>`).join('');
 const landmarks=[
  '<g transform="translate(36 91)"><path d="M0 5h51l-4 4H0" fill="${shade}" opacity=".5"/><path d="M5 4v-20h9v6h18v-14h10V4" fill="#eee0b4"/><path d="m2-16 8-13 8 13zm27-8 8-14 8 14z" fill="#8b5c60"/><path d="M20 4v-8q3-6 6 0v8m9-22h3v5h-3" fill="#796e67"/></g>',
  '<g fill="#c99b62" stroke="#986f4d" stroke-width="2"><path d="m15 98 27-38 26 38zm45 0 18-25 18 25z"/><path d="m42 60 7 38h19z" fill="#aa794c"/></g>',
  '<g transform="translate(42 94)"><path d="M0 0v-39m0 21-12-10m12 2 10-12" fill="none" stroke="#695342" stroke-width="5"/><g fill="#46826a"><circle cx="-11" cy="-33" r="13"/><circle cx="10" cy="-39" r="14"/><circle cy="-48" r="15"/></g></g>',
  '<g transform="translate(42 96)"><path d="m-8 0 4-34h8L8 0z" fill="#ffe4c5"/><path d="m-6-15 1-8H5l1 8z" fill="#b96453"/><path d="M-5-35v-9H5v9z" fill="#fff5ae"/><path d="m-9-44 9-7 9 7zm1 10H8v3H-8z" fill="#56636a"/></g>',
  '<path d="m0 95 37-59 23 30 15-20 38 54z" fill="#849ead"/><path d="m22 60 15-24 13 17-8-3-5 7-4-5zM63 62l12-16 12 17-12-6z" fill="#fff8e6"/>',
  '<g transform="translate(43 94)" fill="none" stroke="#665071" stroke-width="3"><path d="M-16 0Q-3-26 0-55 3-26 16 0M-9-13H9M-5-26H5M-12 0q12-19 24 0M0-55v-7"/></g>'
 ];
 const landmark=landmarks[g % landmarks.length];
 const land=`<svg class="journeyLand" viewBox="0 0 360 414" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="jSky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${sky}"/><stop offset="1" stop-color="#e5ead2"/></linearGradient><linearGradient id="jGrass" x2=".35" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${grass}"/></linearGradient>
 <g id="jTree"><ellipse cy="2" rx="12" ry="4" fill="${shade}" opacity=".33"/><path d="M-2 0v-15h4V0" fill="#665e4b"/><path d="M0-37l-9 17h4l-8 13q12 5 26 0l-8-13h4z" fill="${shade}"/><path d="M0-37v32q8 0 13-2L5-20h4z" fill="#263e3c" opacity=".23"/></g></defs>
 <rect width="360" height="414" fill="url(#jSky)"/><circle cx="289" cy="34" r="17" fill="#fff0bd"/>
 <g fill="#fff" opacity=".62"><path d="M12 31q1-7 10-7 4-13 17-9 7 1 11 11 11-1 14 5z"/><path d="M139 25q3-6 10-5 3-9 13-7 7 1 9 7 7 0 10 5z"/></g>
 <path d="M0 91L43 51l27 21 48-48 34 36 26-18 42 39 70-39 70 43v50H0" fill="${shade}" opacity=".48"/>
 <path d="m95 47 23-23 17 18-12-5-6 6-3-8z" fill="#eef2df" opacity=".84"/>
 <path d="M0 102Q55 63 109 84t100-1q85-37 151 3v328H0" fill="url(#jGrass)"/>
 <path d="M360 124Q237 129 273 161q41 25 87 31v36q-65-20-96-47-46-43 96-57M0 228q78 13 70 44-9 35-70 53v-19q48-16 52-36 5-18-52-31" fill="#70b8c0"/><path d="M360 130q-117 7-81 32 37 25 81 34M0 311q116-48 11-77" fill="none" stroke="#c4eee3" stroke-width="2" opacity=".8"/>
 <path d="M0 370q94-24 144 7t125 4q47-17 91-6v39H0" fill="${shade}" opacity=".25"/>
 ${landmark}
 ${trees}<path d="${road}" fill="none" stroke="${shade}" stroke-width="13" stroke-linecap="round" opacity=".5"/><path d="${road}" fill="none" stroke="#edddac" stroke-width="9" stroke-linecap="round"/><path d="${road}" fill="none" stroke="#b39466" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round"/></svg>`;

 const pins=stops.map(([x,y],j)=>{
  const n=g*5+j+1,u=units[n-1],current=n===state.last;
  return `<a class="journeyStop ${seen(n)===10?'cleared':''}" href="#unit/${n}" ${current?'aria-current="step"':''} aria-label="وحدة ${n} · ${safe(u.ar)}" style="left:${x/360*100}%;top:${y/414*100}%"><span class="stone">${n}</span><span class="stopTitle" lang="fr">${safe(u.fr)}</span></a>`;
 }).join('');
 const options=groupNames.map((name,i)=>`<option value="${i+1}" ${i===g?'selected':''}>${range(i)} · ${safe(name)}</option>`).join('');
 return `<section id="days">${href('home','‹ الرئيسية','crumb')}<h1>${safe(groupNames[g])}</h1><div class="journeyControls" dir="ltr">${g?href('group/'+g,'‹'): '<span></span>'}<select aria-label="مجموعة الاستماع" id="worldChoice">${options}</select>${g<7?href('group/'+(g+2),'›'):'<span></span>'}</div><div class="journeyBoard" dir="ltr">${land}${pins}</div></section>`;
}
function nav(n){return '<nav class="row">'+(n>1?href('unit/'+(n-1),'→ السابقة'):'<span></span>')+(n<40?href('unit/'+(n+1),'التالية ←'):'')+'</nav>';}
function unit(n){
 const u=units[n-1],g=groupFor(n);
 state.last=n;save();
 return href('group/'+(g+1),'› خريطة الدروس','crumb')+'<section class="lessonHead"><small>Unité '+n+' / 40</small><h1>'+safe(u.ar)+'</h1><p lang="fr">'+safe(u.fr)+'</p></section><div class="lessonTiles">'+btn('start:'+n,'<strong>كروت الدرس</strong><small>١٠ جمل · جديد '+(10-seen(n))+' · مراجعة '+due().filter(k=>k.startsWith(n+'.')).length+'</small>','primary lessonStart')+sheet('reader/c'+n,'اقرأ الحوار')+sheet('listen/dialogue/'+n,'اسمع حوار المجموعة '+(g+1))+btn('quiz:'+n,'جاوب على الأسئلة','soft')+'</div><details class="panel"><summary>القواعد والأفعال</summary><ul class="notes">'+u.notes.map(s=>'<li>'+safe(s)+'</li>').join('')+'</ul>'+u.grammar.map(i=>sheet('reader/g'+i,grammarNames[i-1])).join('')+btn('forms:'+n,'تدرّب على التصريف')+'</details><details class="panel"><summary>مفردات الوحدة</summary>'+u.vocab.map(i=>sheet('reader/v'+i,vocabNames[i-1]+' · صفحة '+vocabPages[i-1])).join('')+'</details>'+nav(n);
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
const unitIcons=["🥐", "🍅", "🏷️", "☕", "🏨", "👗", "💐", "🗓️", "🚇", "📝", "⛔", "🏊", "⛺", "🚲", "🧭", "🏠", "🏖️", "🍽️", "🌦️", "💻", "👋", "🙏", "📞", "🏋️", "🙅", "💌", "🤝", "🧺", "💊", "🎸", "💼", "💬", "🎁", "🤔", "🕶️", "📿", "🎉", "🏆", "⚽", "🎭"];
const phraseIcons={"Comment vous appelez-vous ?": "🙋", "Quelle est votre nationalité ?": "🌍", "Je suis d'origine égyptienne.": "🇪🇬", "Que faites-vous dans la vie ?": "💼", "Je travaille dans une pharmacie.": "💊", "Vous avez quel âge ?": "🎂", "Vous êtes marié ? Vous avez des enfants ?": "💍", "Je suis marié, j'ai un enfant.": "👨‍👩‍👦", "Quels sont vos loisirs ?": "🎨", "J'aime la musique.": "🎵", "Quelles langues parlez-vous ?": "🗣️", "Je parle arabe, anglais et un peu français.": "🗣️", "Mon adresse mail est…": "📧", "Comment allez-vous ?": "🙂", "Je vais bien, merci. Et vous ?": "😊", "Coucou !": "👋", "Merci infiniment.": "🙏", "Mille mercis.": "🙏", "Je vous remercie.": "🤝", "Merci du fond du cœur.": "❤️", "C'est gentil de votre part.": "😊", "Je n'oublierai jamais votre aide.": "🤲", "Je vous en prie.": "🙂", "Avec plaisir.": "😄", "Pas de souci.": "👌", "Il n'y a pas de quoi.": "🙂", "Tout le plaisir est pour moi.": "😊", "Ça me fait plaisir.": "😄", "Le chien est petit.": "🐕", "La voiture est rouge.": "🚗", "L'homme est grand.": "🧍", "Les enfants sont à la maison.": "🏠", "J'ai un ami et une amie.": "👫", "Il y a des images sur la table.": "🖼️", "Tu es gentil.": "😊", "Elle est égyptienne.": "👩", "Nous sommes amis.": "🤝", "Vous êtes étudiants ?": "🧑‍🎓", "Ils ont une grande maison.": "🏡", "Nous avons deux voitures.": "🚙", "En Égypte, on parle arabe.": "🇪🇬", "Je voudrais un croissant, s'il vous plaît.": "🥐", "Et avec ceci ?": "🤔", "Je vais prendre une tarte aux fraises.": "🍓", "Je voudrais envoyer ce paquet.": "📦", "Est-ce que vous avez des timbres ?": "✉️", "Ce sera tout ?": "✅", "Donnez-moi un carnet de timbres.": "📮", "Je voudrais un kilo de tomates.": "🍅", "Une livre de fraises, s'il vous plaît.": "🍓", "Je voudrais aussi un peu de persil.": "🌿", "Il me faut une douzaine d'œufs.": "🥚", "Je vais prendre deux bouteilles d'eau.": "💧", "Il me faut du jambon et de la crème.": "🛒", "J'ai beaucoup d'amis.": "👥", "Ce stylo fait combien ?": "🖊️", "Ça fait combien ?": "💶", "Vous pouvez répéter ?": "🔁", "C'est pour offrir.": "🎁", "Je voudrais commander un plateau de fruits de mer.": "🦐", "Pour combien de personnes ?": "👥", "C'est à quel nom ?": "📝", "Vous avez choisi ?": "🍽️", "Je vais prendre le menu à douze euros.": "📋", "Et comme boisson ?": "🥤", "Une carafe d'eau, s'il vous plaît.": "💧", "Est-ce que vous avez une chambre libre ?": "🏨", "Le petit-déjeuner est compris ?": "🍳", "Désolé, l'hôtel est complet.": "🚫", "Je voudrais un aller-retour Paris-Lille.": "🎫", "Quels sont les horaires ?": "🕐", "En première ou en seconde ?": "🚆", "Est-ce que je peux essayer cette jupe ?": "👗", "C'est trop court.": "📏", "Quelle taille faites-vous ?": "📐", "Cette couleur vous va très bien.": "🎨", "Quelle pointure faites-vous ?": "👟", "Vous avez ce modèle en trente-neuf ?": "👞", "Je vais réfléchir.": "🤔", "Je ne sais pas vraiment.": "🤷", "Je crois que ce modèle est bien.": "💭", "J'hésite un peu.": "😕", "Vous croyez ?": "🧐", "Je voudrais prendre rendez-vous.": "📅", "Le plus tôt possible, s'il vous plaît.": "⏩", "Lundi à dix-huit heures trente, ça vous convient ?": "🕡", "C'est la première fois que je viens.": "1️⃣", "J'avais rendez-vous mercredi.": "📆", "J'ai un empêchement.": "⚠️", "Je voudrais reporter mon rendez-vous.": "🔄", "Où est-ce que je peux acheter des tickets ?": "🎟️", "À quelle station est-ce que je dois descendre ?": "🚇", "Vous devez changer à Palais-Royal.": "🔀", "C'est direct ?": "➡️", "Je voudrais des renseignements, s'il vous plaît.": "ℹ️", "Est-ce que vous avez une brochure ?": "📄", "Les inscriptions commencent à partir du premier juin.": "📝", "Qu'est-ce qui se passe ?": "❓", "À quelle heure est-ce que ça commence ?": "🕗", "D'où est-ce que vous venez ?": "🌍", "Qu'est-ce que je dois faire ?": "🤔", "Vous devez aller à l'ambassade.": "🏛️", "Il faut un visa.": "🛂", "Je téléphone à ma femme.": "📞", "Est-ce que je peux prendre une photo ?": "📷", "Il est interdit de fumer.": "🚭", "C'est dangereux.": "⚠️", "Ce n'est pas autorisé.": "🚫", "Vous êtes bien le moniteur ?": "🏊", "Il y a bien une piscine ?": "🏊‍♂️", "Tu es sûr ?": "🧐", "Ce n'est pas normal !": "😠", "Vous plaisantez !": "😤", "Je vais en parler au directeur.": "👔", "Nous allons partir en vacances.": "🏖️", "Nous avons l'intention de louer des vélos.": "🚲", "Je vous rends le chèque.": "💳", "Tu ne me comprends pas !": "😩", "Je voudrais ouvrir un compte.": "🏦", "Un jour, j'achèterai une maison.": "🏡", "Je dois d'abord faire des économies.": "💰", "Je cherche le rayon papeterie.": "🔎", "C'est au fond du magasin.": "🏬", "C'est au deuxième étage, à gauche.": "⬅️", "Ils sont derrière vous.": "🔙", "Nous sommes perdus.": "😕", "C'est loin d'ici ?": "📍", "Vous prenez la deuxième rue à droite.": "➡️", "Je ne trouve plus mon portefeuille.": "👛", "Je l'ai perdu.": "😟", "On m'a volé mon sac.": "👜", "Je dois aller au commissariat.": "👮", "Je vous téléphone à propos de l'annonce.": "📞", "La cuisine est équipée ?": "🍳", "Il y a un garage ? — Oui, il y en a un.": "🚗", "Vous avez des enfants ? — Oui, j'en ai un.": "👶", "La Bretagne est plus belle que la Normandie.": "🏞️", "C'est moins loin.": "📍", "Il y a autant de choses à voir.": "👀", "Je préfère celui-ci.": "👆", "Celle qui est dans le placard.": "🗄️", "S'il fait beau, nous irons à la plage.": "🏖️", "Si j'ai le temps, je téléphonerai à ma cousine.": "📞", "Il fait gris.": "☁️", "Même s'il pleut, ce sera agréable.": "🌧️", "De quoi avons-nous besoin ?": "🤔", "Il nous faut deux ordinateurs.": "💻", "J'ai besoin d'un téléphone mobile.": "📱", "Ça fait plaisir de te voir !": "😄", "Vous vous connaissez ?": "🤝", "Voici Léo, mon voisin.": "🏘️", "Dis bonjour à Renaud de ma part !": "👋", "Je suis désolé d'être en retard.": "⏰", "Ce n'est pas grave.": "🙂", "Il n'y a pas de mal !": "👌", "Est-ce que je pourrais parler à Guillaume ?": "📞", "Il n'est pas là.": "🚪", "Je peux prendre un message ?": "📝", "D'accord, je lui dirai !": "✅", "C'est de la part de qui ?": "☎️", "Ne quittez pas, je vous le passe.": "🔀", "Son poste est occupé.": "📵", "Je le rappellerai plus tard.": "🔁", "Levez la jambe droite.": "🦵", "N'oubliez pas de souffler !": "💨", "Allongez-vous par terre.": "🧘", "Viens avec moi !": "🚶", "Prends le ballon !": "⚽", "Ne le mets pas dans ta bouche !": "🚫", "Je n'ai pas cassé le plat !": "🍽️", "Ce n'est pas moi !": "🙅", "Je ne l'ai pas vu.": "👀", "Je n'ai rien mangé.": "🍪", "Vous êtes libres vendredi soir ?": "📅", "C'est gentil de nous inviter.": "😊", "Je viendrai avec plaisir.": "😄", "Je suis vraiment désolé, je ne serai pas là.": "😔", "Une autre fois, j'espère !": "🤞", "Tu es libre pour déjeuner ?": "🍽️", "On va déjeuner ?": "🥗", "Vous pouvez lui dire que je serai en retard ?": "⏰", "Je m'en occupe tout de suite.": "⚡", "Ça t'ennuierait de répondre au téléphone ?": "📞", "Et si on faisait un pique-nique ?": "🧺", "On pourrait aller dans la forêt.": "🌲", "Bonne idée !": "💡", "Qu'est-ce que tu dirais d'un café ?": "☕", "Je voudrais quelque chose pour la digestion.": "💊", "Vous avez de la fièvre ?": "🤒", "Prenez deux comprimés, deux fois par jour.": "💊", "Il tousse et il a mal à la gorge.": "😷", "Qu'est-ce qui vous est arrivé ?": "❓", "Je me suis cassé la jambe.": "🦵", "Je suis tombée dans l'escalier.": "🪜", "Qu'est-ce qui ne va pas ?": "🩺", "Je me suis fait mal à la cheville.": "🦶", "Quand j'appuie là, ça fait mal ?": "👆", "Je vais vous prescrire une radio.": "🩻", "J'aime bien sortir.": "🚶", "Je déteste faire la queue.": "😤", "J'ai horreur du cirque.": "🎪", "Je sais conduire.": "🚗", "Je connais bien les enfants.": "👶", "Je suis libre tous les soirs.": "🌙", "Qu'est-ce que tu penses de ce projet ?": "💭", "À mon avis, c'est trop cher.": "💸", "Je trouve que c'est intéressant.": "👍", "Je viens d'arriver.": "🚪", "Quelle bonne surprise !": "🎉", "Ça alors !": "😲", "Je suis étonné.": "😮", "J'en suis sûr !": "💯", "Il sait ce qu'il veut.": "🎯", "Ce qui est certain, c'est qu'il trouvera du travail.": "✅", "Je ne me rappelle pas bien.": "🤔", "Il me semble que j'ai entendu du bruit.": "👂", "Vous n'êtes pas sorti ?": "🚪", "Il était assez grand et brun.": "🧍", "Il portait des lunettes de soleil.": "🕶️", "Quand il est arrivé, il faisait beau.": "☀️", "Je n'ai rien remarqué de spécial.": "🔍", "Qu'il est beau, ce collier !": "📿", "Ça te va très bien.": "😍", "Que tu es élégante !": "✨", "J'ai une bonne nouvelle !": "📣", "Bravo ! Je te félicite !": "👏", "Toutes mes félicitations !": "🎊", "Tout va bien.": "👍", "Courage ! Tu feras mieux la prochaine fois.": "💪", "Ne t'inquiète pas.": "🤗", "Ce n'est pas grave, c'est juste un match.": "⚽", "Le match a été gagné par notre équipe.": "🏆", "À cause de la pluie, le match est annulé.": "🌧️", "Grâce à toi, nous avons gagné.": "🙌", "Je ne suis pas d'accord.": "🙅", "C'était magnifique !": "🤩", "Quel beau spectacle !": "🎭", "J'ai adoré !": "❤️", "Les acteurs sont extraordinaires.": "🎬", "C'est un peu long, mais c'est génial.": "⏳", "Je suis impressionné.": "😮"};
function study(){
 const s=state.session;if(!s)return home();
 const back=s.fromPlan?'plan':s.n?'unit/'+s.n:'home';
 if(s.pos>=s.queue.length)return '<section class="hero"><h1>خلصت الجلسة</h1><p>سجّلت تقييم '+s.graded+' من '+s.queue.length+' كروت.</p>'+href(back,'ارجع للمنهج','btn primary')+'</section>';
 const c=current(),n=Number(s.queue[s.pos].split('.')[0]);
 const photos={4:'coffee',8:'date',21:'bonjour',27:'handshake'};
 const visual=photos[n]?'<img src="../a1/visual-pilot/'+photos[n]+'.webp" alt="">':'<b aria-hidden="true">'+safe(phraseIcons[c[0]]||unitIcons[n-1])+'</b>';
 return '<section class="study">'+href(back,'‹ '+(s.n?'الوحدة '+s.n:'الرئيسية'),'crumb')+'<div class="row"><h2>'+(s.n?safe(units[s.n-1].ar):s.daily?'جلسة اليوم':'المراجعة المستحقة')+'</h2><span class="count">'+(s.pos+1)+' / '+s.queue.length+'</span></div><div class="line"><i style="width:'+((s.pos+1)/s.queue.length*100)+'%"></i></div>'+btn('flip','<span class="scene">'+visual+'</span><strong lang="fr">'+safe(c[0])+'</strong><span>'+(s.flipped?safe(c[1]):'المس الكارت لعرض المعنى')+'</span>','flash')+'<div class="controls">'+btn('speak','اسمع ↻')+btn('voice',state.voice?'الصوت التلقائي شغّال':'الصوت التلقائي مقفول')+'</div><div class="controls">'+btn('again','نسيتها','soft')+btn('skip','تخطّي')+btn('good','افتكرتها','primary')+'</div><div class="row">'+btn('prev','→ السابق','quiet')+btn('skip','التالي ←','quiet')+'</div></section>';
}
function render(){
 closeReader();
 const [page,arg,track]=(location.hash.slice(1)||'home').split('/'),n=Number(arg);
 document.body.dataset.screen=page;
 if(page==='unit'&&Number.isInteger(n)&&n>=1&&n<=40)screen.innerHTML=unit(n);
 else if(page==='group'&&Number.isInteger(n)&&n>=1&&n<=8)screen.innerHTML=group(n-1);
 else if(page==='reader'){screen.innerHTML=readerScreen(arg);attachReader(arg);}
 else if(page==='listen')screen.innerHTML=listenScreen(arg,Number(track));
 else if(page==='settings')screen.innerHTML=settingsScreen();
 else if(page==='help')screen.innerHTML=helpScreen();
 else if(page==='books')screen.innerHTML=booksScreen();
 else if(page==='assessment')screen.innerHTML=assessment();
 else if(page==='questions')screen.innerHTML=questionScreen();
 else if(page==='forms')screen.innerHTML=formsScreen();
 else if(page==='plan')screen.innerHTML=plan40();
 else if(page==='study')screen.innerHTML=study();
 else screen.innerHTML=home();
 if(['home','group','books','unit','plan','assessment'].includes(page))screen.insertAdjacentHTML('beforeend',courseNav(page));
 applyLanguage();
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
screen.addEventListener('input',e=>{
 const el=e.target;
 if(el.hasAttribute('data-notes')){(state.bookNotes||={})[el.dataset.notes]=el.value;save();}
 if(el.id==='typedForm'){state.formSession.draft=el.value;save();}
});
screen.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='appLanguage'){state.language=el.value==='fr'?'fr':'ar';save();render();return;}
 if(el.hasAttribute('data-finished')){(state.bookDone||={})[el.dataset.finished]=el.checked;el.setCustomValidity('');save();if(location.hash==='#books')render();}
 if(el.hasAttribute('data-score')){
  const g=state.a1Grades||={};if(el.value===''||!el.validity.valid)delete g[el.dataset.score];else g[el.dataset.score]=el.valueAsNumber;
  save();if(el.validity.valid)render();else el.reportValidity();
 }
});
screen.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const [a,v]=b.dataset.act.split(':');
 if(a==='quiz'||a==='quizDue')return beginQuiz(Number(v)||0);
 if(a==='choose')return markChoice(Number(v));
 if(a==='nextQ'){const q=state.answerQuiz;if(q?.items[q.pos]?.answer!==undefined){q.pos++;save();render();}return;}
 if(a==='remember'){
  const p=screen.querySelector('#personalPrompt'),ans=screen.querySelector('#personalAnswer'),msg=screen.querySelector('#personalStatus');
  if(!p.value.trim()||!ans.value.trim()){msg.textContent='اكتب السؤال والإجابة الأول.';return;}
  state.personal||={};const k='extra:'+JSON.stringify([p.value.trim(),ans.value.trim()]);
  if(!state.personal[k]){state.personal[k]=[p.value.trim(),ans.value.trim()];(state.forms||={})[k]={level:0,due:Date.now()};save();}
  msg.textContent='اتحفظ في مراجعة الأفعال والتعبيرات.';p.value='';ans.value='';return;
 }
 if(a==='forms'||a==='dueForms')return beginForms(Number(v)||0);
 if(a==='formReveal'){state.formSession.show=true;save();render();return;}
 if(a==='formAgain'||a==='formGood')return rateForm(a==='formGood');
 if(a==='planDone'){
 const step=next40()%4,day=Math.floor(next40()/4)+1;
 if((step===1||step===2)&&bookWork(day).some(x=>x.k.startsWith('c')===(step===1)&&!state.bookDone?.[x.k])){
  const box=screen.querySelector('input[data-finished]:not(:checked)');if(box){box.focus();box.scrollIntoView({block:'center'});box.setCustomValidity('علّم الصفحات بعد ما تخلص تمارينها');box.reportValidity();}return;
 }if(Number(v)===next40()&&next40()<160){state.planSteps=next40()+1;save();render();window.scrollTo(0,0);}return;}
 if(a==='planCards'||a==='planReview'){start(a==='planCards'?Number(v):0);if(state.session){state.session.fromPlan=true;save();render();}return;}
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
screen.addEventListener('change',e=>{if(e.target.id==='worldChoice')location.hash='group/'+e.target.value;});
window.addEventListener('hashchange',()=>{if(location.hash!=='#study')window.speechSynthesis?.cancel();render();window.scrollTo(0,0);});
render();
