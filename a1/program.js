// 40-day program built from the teacher's notes and Communication progressive du français (CLE 2018)
// day: {t:title, src:source, p:[from,to] book pages, g:[grammar notes], c:[[fr,ar,emoji]], bank:[topic idx], sp:speaking task, k:'study'|'review'|'final'}
const PROGRAM=[
{t:"التعارف — Se présenter",src:"ملف المدام Se présenter + ملف الشرح المرسوم",g:["Je m'appelle + الاسم = اسمي …","Je suis + الجنسية / المهنة = أنا مصري / أنا صيدلي (من غير un قبل المهنة)","J'ai + السن + ans = عمري … (بنستخدم avoir مش être)","vous للرسمي والغرباء، tu للأصحاب والأهل"],c:[
["Comment vous appelez-vous ?","ما اسمك؟ (رسمي)","🙋"],
["Quelle est votre nationalité ?","ما جنسيتك؟","🌍"],
["Je suis d'origine égyptienne.","أنا من أصل مصري.","🇪🇬"],
["Que faites-vous dans la vie ?","ماذا تعمل؟","💼"],
["Je travaille dans une pharmacie.","أعمل في صيدلية.","💊"],
["Vous avez quel âge ?","كم عمرك؟ (رسمي)","🎂"],
["Vous êtes marié ? Vous avez des enfants ?","هل أنت متزوج؟ هل عندك أطفال؟","💍"],
["Je suis marié, j'ai un enfant.","أنا متزوج، وعندي طفل.","👨‍👩‍👦"],
["Quels sont vos loisirs ?","ما هواياتك؟","🎨"],
["J'aime la musique.","أحب الموسيقى.","🎵"],
["Quelles langues parlez-vous ?","ما اللغات التي تتكلمها؟","🗣️"],
["Je parle arabe, anglais et un peu français.","أتكلم العربية والإنجليزية وقليلًا من الفرنسية.","🗣️"],
["Mon adresse mail est…","بريدي الإلكتروني هو…","📧"]],bank:[],sp:"قدّم نفسك في 6 جمل: اسمك، جنسيتك، شغلك، سنك، عيلتك، واللغات اللي بتتكلمها."},

{t:"التحية والشكر — Saluer et remercier",src:"ملف المدام Merci + vocabulaire + ملف الشرح المرسوم",g:["Bonjour للصبح والنهار، Bonsoir بالليل، Salut وCoucou بين الأصحاب","Comment allez-vous ? رسمي — Ça va ? غير رسمي","شكر قوي: Merci beaucoup / Merci infiniment / Mille mercis","الرد: De rien / Je vous en prie / Avec plaisir / Pas de souci"],c:[
["Comment allez-vous ?","كيف حالك؟ (رسمي)","🙂"],
["Je vais bien, merci. Et vous ?","أنا بخير، شكرًا. وأنت؟","😊"],
["Coucou !","أهلًا! (بين الأصحاب)","👋"],
["Merci infiniment.","شكرًا بلا حدود.","🙏"],
["Mille mercis.","ألف شكر.","🙏"],
["Je vous remercie.","أشكرك. (رسمي)","🤝"],
["Merci du fond du cœur.","شكرًا من كل قلبي.","❤️"],
["C'est gentil de votre part.","هذا لطف منك.","😊"],
["Je n'oublierai jamais votre aide.","لن أنسى مساعدتك أبدًا.","🤲"],
["Je vous en prie.","العفو. (رسمي)","🙂"],
["Avec plaisir.","بكل سرور.","😄"],
["Pas de souci.","لا مشكلة.","👌"],
["Il n'y a pas de quoi.","لا شكر على واجب.","🙂"],
["Tout le plaisir est pour moi.","السرور كله لي.","😊"],
["Ça me fait plaisir.","هذا يسعدني.","😄"]],bank:[0],sp:"مثّل موقف: تسلّم على حد رسمي، تسأله عن حاله، وتشكره على مساعدته بطريقتين."},

{t:"القواعد الأولى — articles, pronoms, être, avoir",src:"ملف المدام Grammaire",g:["أدوات التعريف: le (مذكر) — la (مؤنث) — les (جمع) — l' قبل حرف متحرك أو h","أدوات النكرة: un (مذكر) — une (مؤنث) — des (جمع)","الضمائر: je, tu, il, elle, on, nous, vous, ils, elles — و on في الكلام = nous","être: je suis, tu es, il est, nous sommes, vous êtes, ils sont","avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont"],c:[
["Le chien est petit.","الكلب صغير.","🐕"],
["La voiture est rouge.","السيارة حمراء.","🚗"],
["L'homme est grand.","الرجل طويل.","🧍"],
["Les enfants sont à la maison.","الأطفال في البيت.","🏠"],
["J'ai un ami et une amie.","عندي صديق وصديقة.","👫"],
["Il y a des images sur la table.","توجد صور على الطاولة.","🖼️"],
["Tu es gentil.","أنت لطيف.","😊"],
["Elle est égyptienne.","هي مصرية.","👩"],
["Nous sommes amis.","نحن أصدقاء.","🤝"],
["Vous êtes étudiants ?","هل أنتم طلاب؟","🧑‍🎓"],
["Ils ont une grande maison.","عندهم بيت كبير.","🏡"],
["Nous avons deux voitures.","عندنا سيارتان.","🚙"],
["En Égypte, on parle arabe.","في مصر نتكلم العربية.","🇪🇬"]],bank:[3],sp:"صرّف être وavoir بصوت عالي، وبعدين قول 4 جمل عن عيلتك بالاتنين."},

{t:"درس 1: طلب الأشياء — Demander des articles",p:[8,11],g:["كل اسم مذكر أو مؤنث: un croissant / une tarte — والجمع غالبًا + s: des fruits","السؤال 3 طرق: Avez-vous… ? (رسمي) / Est-ce que vous avez… ? (عادي) / Vous avez… ? (بالنغمة)","Je voudrais… = أريد… (مؤدبة) — Je vais prendre… = سآخذ…"],c:[
["Je voudrais un croissant, s'il vous plaît.","أريد كرواسون من فضلك.","🥐"],
["Et avec ceci ?","وماذا أيضًا؟","🤔"],
["Je vais prendre une tarte aux fraises.","سآخذ تورتة بالفراولة.","🍓"],
["Je voudrais envoyer ce paquet.","أريد أن أرسل هذا الطرد.","📦"],
["Est-ce que vous avez des timbres ?","هل عندكم طوابع؟","✉️"],
["Ce sera tout ?","هل هذا كل شيء؟","✅"],
["Donnez-moi un carnet de timbres.","أعطني دفتر طوابع.","📮"]],bank:[],sp:"اشترِ من مخبز: سلّم، واطلب 3 حاجات بـ Je voudrais وJe vais prendre، واسأل عن السعر."},

{t:"درس 2: الكميات — Parler des quantités",p:[12,15],g:["بعد الكمية نستخدم de: un kilo de tomates، beaucoup d'amis","كمية غير محددة: du (مذكر) — de la (مؤنث) — de l' (قبل حرف متحرك) — des (جمع)","Il me faut… = أحتاج إلى…"],c:[
["Je voudrais un kilo de tomates.","أريد كيلو طماطم.","🍅"],
["Une livre de fraises, s'il vous plaît.","نصف كيلو فراولة من فضلك.","🍓"],
["Je voudrais aussi un peu de persil.","أريد أيضًا قليلًا من البقدونس.","🌿"],
["Il me faut une douzaine d'œufs.","أحتاج إلى دستة بيض.","🥚"],
["Je vais prendre deux bouteilles d'eau.","سآخذ زجاجتين ماء.","💧"],
["Il me faut du jambon et de la crème.","أحتاج إلى لحم وقشطة.","🛒"],
["J'ai beaucoup d'amis.","عندي أصدقاء كثيرون.","👥"]],bank:[1],sp:"اعمل قائمة مشتريات بصوت عالي فيها 6 حاجات بكمياتها (un kilo de, une bouteille de…)."},

{t:"درس 3 و4: السعر والطلب — Le prix, passer une commande",p:[16,19],g:["فعل مصرّف + فعل في المصدر: Je voudrais voir… / Vous pouvez répéter ?","pour + مصدر = لكي: C'est pour offrir","pour مع الوقت والأشخاص: pour samedi، pour six personnes"],c:[
["Ce stylo fait combien ?","بكم هذا القلم؟","🖊️"],
["Ça fait combien ?","كم المجموع؟","💶"],
["Vous pouvez répéter ?","هل يمكنك أن تكرر؟","🔁"],
["C'est pour offrir.","إنه هدية.","🎁"],
["Je voudrais commander un plateau de fruits de mer.","أريد أن أطلب طبق مأكولات بحرية.","🦐"],
["Pour combien de personnes ?","لكم شخصًا؟","👥"],
["C'est à quel nom ?","باسم من؟","📝"]],bank:[7],sp:"اسأل عن سعر 3 حاجات بـ 3 طرق مختلفة (C'est combien ? / Ça fait combien ? / Quel est le prix de… ?)."},

{k:"review",t:"مراجعة الأسبوع 1",from:1,to:6},

{t:"درس 4 و5: المطعم والفندق — Au café, à l'hôtel",p:[20,23],g:["avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont","prendre: je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent","aller: je vais, tu vas, il va, nous allons, vous allez, ils vont","الصفة تتبع الاسم: un petit lit → deux petits lits، une grande chambre"],c:[
["Vous avez choisi ?","هل اخترت؟","🍽️"],
["Je vais prendre le menu à douze euros.","سآخذ قائمة الـ 12 يورو.","📋"],
["Et comme boisson ?","وماذا تشرب؟","🥤"],
["Une carafe d'eau, s'il vous plaît.","إبريق ماء من فضلك.","💧"],
["Est-ce que vous avez une chambre libre ?","هل عندكم غرفة فاضية؟","🏨"],
["Le petit-déjeuner est compris ?","هل الفطور مشمول؟","🍳"],
["Désolé, l'hôtel est complet.","آسف، الفندق ممتلئ.","🚫"]],bank:[4],sp:"اطلب وجبة كاملة في مطعم: طبق، مشروب، حلو، وفي الآخر الحساب."},

{t:"درس 5 و6: القطار والملابس — À la gare, les vêtements",p:[24,27],g:["quel / quels / quelle / quelles = أي (حسب المذكر والمؤنث والجمع)","trop + صفة = زيادة عن اللزوم: trop court — assez + صفة = كفاية: assez grand","trop de / assez de + اسم: trop de travail"],c:[
["Je voudrais un aller-retour Paris-Lille.","أريد تذكرة ذهاب وعودة باريس-ليل.","🎫"],
["Quels sont les horaires ?","ما هي المواعيد؟","🕐"],
["En première ou en seconde ?","درجة أولى أم ثانية؟","🚆"],
["Est-ce que je peux essayer cette jupe ?","هل يمكنني تجربة هذه التنورة؟","👗"],
["C'est trop court.","إنها قصيرة جدًا.","📏"],
["Quelle taille faites-vous ?","ما مقاسك؟","📐"],
["Cette couleur vous va très bien.","هذا اللون يليق بك جدًا.","🎨"]],bank:[9],sp:"احجز تذكرة قطار: الوجهة، اليوم، الساعة، والدرجة."},

{t:"درس 6 و7: الأحذية والتردد — Chaussures, hésiter",p:[28,31],g:["dans = جوّه: dans la vitrine — sur = على: sur la table","savoir: je sais, tu sais, il sait, nous savons, vous savez, ils savent","croire: je crois… nous croyons — vouloir: je veux… nous voulons, ils veulent"],c:[
["Quelle pointure faites-vous ?","ما مقاس حذائك؟","👟"],
["Vous avez ce modèle en trente-neuf ?","هل عندكم هذا الموديل مقاس 39؟","👞"],
["Je vais réfléchir.","سأفكر. (يعني: لن أشتري الآن)","🤔"],
["Je ne sais pas vraiment.","لا أعرف حقًا.","🤷"],
["Je crois que ce modèle est bien.","أعتقد أن هذا الموديل جيد.","💭"],
["J'hésite un peu.","أنا متردد قليلًا.","😕"],
["Vous croyez ?","هل تعتقد ذلك؟","🧐"]],bank:[],sp:"قول 4 جمل بتعبّر فيها إنك محتار بين حاجتين (J'hésite… Je ne sais pas… Je crois que…)."},

{t:"درس 8: المواعيد — Prendre rendez-vous",p:[32,35],g:["التفضيل: le plus tôt possible، le livre le plus intéressant","الماضي المستمر (imparfait) لـ avoir: j'avais، و être: j'étais","c'est → c'était / il y a → il y avait"],c:[
["Je voudrais prendre rendez-vous.","أريد أن آخذ موعدًا.","📅"],
["Le plus tôt possible, s'il vous plaît.","في أقرب وقت ممكن من فضلك.","⏩"],
["Lundi à dix-huit heures trente, ça vous convient ?","الاثنين الساعة 6:30 مساءً، هل يناسبك؟","🕡"],
["C'est la première fois que je viens.","هذه أول مرة آتي فيها.","1️⃣"],
["J'avais rendez-vous mercredi.","كان عندي موعد يوم الأربعاء.","📆"],
["J'ai un empêchement.","عندي ظرف طارئ.","⚠️"],
["Je voudrais reporter mon rendez-vous.","أريد تأجيل موعدي.","🔄"]],bank:[2],sp:"اتصل بعيادة: احجز موعد، وبعدين أجّله ليوم تاني."},

{t:"درس 9: الاستعلام — Demander des renseignements",p:[36,39],g:["devoir: je dois, tu dois, il doit, nous devons, vous devez, ils doivent","pouvoir: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent","تعبيرات وقت: à partir de lundi، pendant les vacances، en juillet"],c:[
["Où est-ce que je peux acheter des tickets ?","أين يمكنني شراء التذاكر؟","🎟️"],
["À quelle station est-ce que je dois descendre ?","في أي محطة يجب أن أنزل؟","🚇"],
["Vous devez changer à Palais-Royal.","يجب أن تغيّر في محطة باليه-رويال.","🔀"],
["C'est direct ?","هل هو مباشر؟","➡️"],
["Je voudrais des renseignements, s'il vous plaît.","أريد بعض المعلومات من فضلك.","ℹ️"],
["Est-ce que vous avez une brochure ?","هل عندكم كتيّب؟","📄"],
["Les inscriptions commencent à partir du premier juin.","التسجيل يبدأ من أول يونيو.","📝"]],bank:[],sp:"اسأل في محطة مترو: إزاي توصل لمكان، وتنزل فين، وتغيّر فين."},

{t:"درس 9 و10: الأسئلة والإلزام — Questions, obligation",p:[40,43],g:["السؤال الكامل: À quelle heure est-ce que ça commence ? / D'où est-ce que vous venez ?","Qu'est-ce qui se passe ? = ماذا يحدث؟","devoir + مصدر = إلزام شخصي — Il faut + اسم = إلزام عام (للكل)","à + مدينة / au + مذكر / à la + مؤنث: Je téléphone à ma femme"],c:[
["Qu'est-ce qui se passe ?","ماذا يحدث؟","❓"],
["À quelle heure est-ce que ça commence ?","في أي ساعة يبدأ؟","🕗"],
["D'où est-ce que vous venez ?","من أين أنت؟","🌍"],
["Qu'est-ce que je dois faire ?","ماذا يجب أن أفعل؟","🤔"],
["Vous devez aller à l'ambassade.","يجب أن تذهب إلى السفارة.","🏛️"],
["Il faut un visa.","يجب الحصول على تأشيرة.","🛂"],
["Je téléphone à ma femme.","أتصل بزوجتي.","📞"]],bank:[],sp:"اسأل موظف: محتاج إيه عشان تطلع فيزا؟ واستخدم Qu'est-ce que je dois faire ? وIl faut…"},

{k:"review",t:"مراجعة الأسبوع 2",from:8,to:13},

{t:"درس 11 و12: المسموح والتأكد — Autoriser, vérifier",p:[44,47],g:["C'est + صفة: C'est interdit / C'est dangereux","Il est + صفة + de + مصدر: Il est interdit de fumer","bien للتأكد: Vous êtes bien le moniteur ? = أنت فعلًا المدرب؟","de يربط اسمين: un cours de natation، un professeur de français"],c:[
["Est-ce que je peux prendre une photo ?","هل يمكنني أن آخذ صورة؟","📷"],
["Il est interdit de fumer.","ممنوع التدخين.","🚭"],
["C'est dangereux.","هذا خطير.","⚠️"],
["Ce n'est pas autorisé.","هذا غير مسموح.","🚫"],
["Vous êtes bien le moniteur ?","هل أنت المدرب فعلًا؟","🏊"],
["Il y a bien une piscine ?","هل هناك مسبح فعلًا؟","🏊‍♂️"],
["Tu es sûr ?","هل أنت متأكد؟","🧐"]],bank:[],sp:"قول 3 حاجات مسموحة و3 ممنوعة في صيدليتك (Il est interdit de… / On peut…)."},

{t:"درس 13 و14: الاعتراض والنية — Protester, intentions",p:[48,51],g:["المستقبل القريب: aller + مصدر = Je vais demander / Nous allons partir","ضمائر المفعول: me, te, nous, vous قبل الفعل: Vous me laissez un chèque","J'ai l'intention de + مصدر = أنوي أن…"],c:[
["Ce n'est pas normal !","هذا غير طبيعي!","😠"],
["Vous plaisantez !","أنت تمزح!","😤"],
["Je vais en parler au directeur.","سأتكلم مع المدير عن ذلك.","👔"],
["Nous allons partir en vacances.","سنسافر في إجازة.","🏖️"],
["Nous avons l'intention de louer des vélos.","ننوي استئجار دراجات.","🚲"],
["Je vous rends le chèque.","أعيد لك الشيك.","💳"],
["Tu ne me comprends pas !","أنت لا تفهمني!","😩"]],bank:[],sp:"اعترض على فندق مش زي الإعلان: 4 جمل (Ce n'est pas normal… Vous plaisantez…)."},

{t:"درس 14 و15: البنك والأماكن — La banque, localiser",p:[52,55],g:["المستقبل البسيط: parler → je parlerai، être → je serai، avoir → j'aurai، aller → j'irai","حروف المكان: devant / derrière، à gauche / à droite، au fond، en haut / en bas","Où est… ? / Où se trouve… ? / Je cherche…"],c:[
["Je voudrais ouvrir un compte.","أريد أن أفتح حسابًا.","🏦"],
["Un jour, j'achèterai une maison.","يومًا ما سأشتري بيتًا.","🏡"],
["Je dois d'abord faire des économies.","يجب أن أوفّر أولًا.","💰"],
["Je cherche le rayon papeterie.","أبحث عن قسم الأدوات المكتبية.","🔎"],
["C'est au fond du magasin.","إنه في آخر المحل.","🏬"],
["C'est au deuxième étage, à gauche.","إنه في الطابق الثاني على اليسار.","⬅️"],
["Ils sont derrière vous.","إنهم خلفك.","🔙"]],bank:[8],sp:"قول 3 خطط ليك السنة الجاية بالمستقبل البسيط (Un jour, je…)."},

{t:"درس 15: الطريق والأشياء المفقودة — Perdu !",p:[56,59],g:["qui يربط جملتين: la route qui va à Toulouse","الماضي (passé composé) + ضمير: J'ai vu le film → Je l'ai vu","Je ne trouve pas / Je ne trouve plus = لا أجده / لم أعد أجده"],c:[
["Nous sommes perdus.","نحن تائهون.","😕"],
["C'est loin d'ici ?","هل هو بعيد من هنا؟","📍"],
["Vous prenez la deuxième rue à droite.","خذ الشارع الثاني على اليمين.","➡️"],
["Je ne trouve plus mon portefeuille.","لم أعد أجد محفظتي.","👛"],
["Je l'ai perdu.","لقد فقدته.","😟"],
["On m'a volé mon sac.","سُرقت حقيبتي.","👜"],
["Je dois aller au commissariat.","يجب أن أذهب إلى قسم الشرطة.","👮"]],bank:[],sp:"وصف لحد الطريق من بيتك للصيدلية في 5 جمل."},

{t:"درس 16 و17: السكن والمقارنة — Logement, comparer",p:[60,63],g:["en بدل الكمية: Vous avez des enfants ? — Oui, j'en ai un / Non, je n'en ai pas","المقارنة: plus … que / moins … que / aussi … que","مع الأسماء: plus de / moins de / autant de … que — وانتبه: meilleur مش plus bon"],c:[
["Je vous téléphone à propos de l'annonce.","أتصل بك بخصوص الإعلان.","📞"],
["La cuisine est équipée ?","هل المطبخ مجهّز؟","🍳"],
["Il y a un garage ? — Oui, il y en a un.","هل يوجد جراج؟ — نعم، يوجد واحد.","🚗"],
["Vous avez des enfants ? — Oui, j'en ai un.","هل عندك أطفال؟ — نعم، عندي واحد.","👶"],
["La Bretagne est plus belle que la Normandie.","بريتاني أجمل من نورماندي.","🏞️"],
["C'est moins loin.","إنه أقل بعدًا.","📍"],
["Il y a autant de choses à voir.","يوجد نفس القدر من الأشياء للمشاهدة.","👀"]],bank:[5],sp:"قارن بين محلة كيل والرياض في 4 جمل (plus … que / moins … que / aussi … que)."},

{t:"درس 18 و19: الوصف والشرط — Caractériser, condition",p:[64,67],g:["ضمائر الإشارة: celui (مذكر) / celle (مؤنث) / ceux / celles + qui","الشرط: Si + مضارع → مستقبل بسيط: S'il fait beau, nous irons à la plage","الطقس: Il fait beau / froid / chaud — Il pleut — Il y a du vent"],c:[
["Je préfère celui-ci.","أفضّل هذا.","👆"],
["Celle qui est dans le placard.","تلك التي في الدولاب.","🗄️"],
["S'il fait beau, nous irons à la plage.","إذا كان الجو جميلًا، سنذهب إلى الشاطئ.","🏖️"],
["Si j'ai le temps, je téléphonerai à ma cousine.","إذا كان عندي وقت، سأتصل بابنة عمي.","📞"],
["Il fait gris.","الجو غائم.","☁️"],
["Même s'il pleut, ce sera agréable.","حتى لو أمطرت، سيكون لطيفًا.","🌧️"]],bank:[11],sp:"قول 4 جمل بـ Si: لو الجو حلو، لو عندي وقت، لو المبيعات زادت…"},

{k:"review",t:"مراجعة الأسبوع 3",from:15,to:20},

{t:"درس 20 و21: الاحتياج والتعارف — Besoin, présenter",p:[68,71],g:["Il faut que + subjonctif (مستوى A2): Il faut que je téléphone","الأفعال الانعكاسية: je m'appelle، vous vous connaissez، nous nous connaissons","avoir besoin de = يحتاج إلى"],c:[
["De quoi avons-nous besoin ?","ماذا نحتاج؟","🤔"],
["Il nous faut deux ordinateurs.","نحتاج إلى جهازي كمبيوتر.","💻"],
["J'ai besoin d'un téléphone mobile.","أحتاج إلى هاتف محمول.","📱"],
["Ça fait plaisir de te voir !","يسعدني أن أراك!","😄"],
["Vous vous connaissez ?","هل تعرفان بعضكما؟","🤝"],
["Voici Léo, mon voisin.","هذا ليو، جاري.","🏘️"],
["Dis bonjour à Renaud de ma part !","سلّم لي على رونو!","👋"]],bank:[6],sp:"عرّف شخصين على بعض (Voici… / Je vous présente…)، وقول جملة عن كل واحد."},

{t:"درس 22 و23: الاعتذار والتليفون — S'excuser, téléphoner",p:[72,75],g:["Plus-que-parfait (A2): j'avais oublié = كنت قد نسيت","ضمائر غير مباشرة: lui (له/لها)، leur (لهم): Je lui dirai","Est-ce que je pourrais parler à… ? = هل يمكنني أن أكلم…؟ (مؤدبة جدًا)"],c:[
["Je suis désolé d'être en retard.","آسف على التأخير.","⏰"],
["Ce n'est pas grave.","ليست مشكلة.","🙂"],
["Il n'y a pas de mal !","لا ضرر!","👌"],
["Est-ce que je pourrais parler à Guillaume ?","هل يمكنني أن أكلم جيوم؟","📞"],
["Il n'est pas là.","هو غير موجود.","🚪"],
["Je peux prendre un message ?","هل يمكنني أن آخذ رسالة؟","📝"],
["D'accord, je lui dirai !","حسنًا، سأقول له!","✅"]],bank:[],sp:"مثّل مكالمة: تطلب تكلّم حد، مش موجود، فتسيب له رسالة."},

{t:"درس 23 و24: المكتب والتعليمات — Au standard, impératif",p:[76,79],g:["ضميران مع بعض: Je vous le passe / Je le lui donne","الأمر بـ vous = مضارع vous من غير الضمير: Levez ! Prenez ! — être: soyez، avoir: ayez","النفي: Ne soufflez pas !"],c:[
["C'est de la part de qui ?","من المتصل؟","☎️"],
["Ne quittez pas, je vous le passe.","لا تقفل الخط، سأحوّلك له.","🔀"],
["Son poste est occupé.","خطه مشغول.","📵"],
["Je le rappellerai plus tard.","سأعاود الاتصال به لاحقًا.","🔁"],
["Levez la jambe droite.","ارفع رجلك اليمنى.","🦵"],
["N'oubliez pas de souffler !","لا تنسَ أن تتنفّس!","💨"],
["Allongez-vous par terre.","استلقِ على الأرض.","🧘"]],bank:[],sp:"ادّي 5 تعليمات لعميل في الصيدلية بالأمر (Prenez… N'oubliez pas…)."},

{t:"درس 24 و25: الأمر بـ tu والنفي — Impératif tu, nier",p:[80,83],g:["الأمر بـ tu: Viens ! Prends ! Fais ! — être: Sois، avoir: Aie","النفي في الماضي: Je n'ai pas pris — Je ne l'ai pas vu — Je n'ai rien mangé — Il n'a jamais vu"],c:[
["Viens avec moi !","تعالَ معي!","🚶"],
["Prends le ballon !","خذ الكرة!","⚽"],
["Ne le mets pas dans ta bouche !","لا تضعه في فمك!","🚫"],
["Je n'ai pas cassé le plat !","أنا لم أكسر الطبق!","🍽️"],
["Ce n'est pas moi !","ليس أنا!","🙅"],
["Je ne l'ai pas vu.","لم أره.","👀"],
["Je n'ai rien mangé.","لم آكل شيئًا.","🍪"]],bank:[],sp:"قول 4 حاجات ما عملتهاش النهارده (Je n'ai pas… / Je n'ai rien… / Je n'ai jamais…)."},

{t:"درس 26: الدعوة والقبول والرفض — Inviter",p:[84,87],g:["الملكية: mon / ma / mes — ton / ta / tes — son / sa / ses — notre / nos — votre / vos — leur / leurs","on بدل nous في الكلام: On va déjeuner ? = هل نذهب للغداء؟"],c:[
["Vous êtes libres vendredi soir ?","هل أنتم متفرغون مساء الجمعة؟","📅"],
["C'est gentil de nous inviter.","لطيف منك أن تدعونا.","😊"],
["Je viendrai avec plaisir.","سآتي بكل سرور.","😄"],
["Je suis vraiment désolé, je ne serai pas là.","أنا آسف جدًا، لن أكون موجودًا.","😔"],
["Une autre fois, j'espère !","مرة أخرى إن شاء الله!","🤞"],
["Tu es libre pour déjeuner ?","هل أنت متفرغ للغداء؟","🍽️"],
["On va déjeuner ?","هل نذهب للغداء؟","🥗"]],bank:[],sp:"اعزم حد على العشا، ومرة اقبل عزومة ومرة ارفضها بأدب."},

{t:"درس 27 و28: الطلب والاقتراح — Demander, proposer",p:[88,91],g:["الكلام المنقول: Il dit que… / Je ne sais pas si…","الشرطي (conditionnel): je pourrais, on pourrait, tu dirais — للاقتراح والأدب","Et si on + imparfait… ? = ما رأيك لو…؟"],c:[
["Vous pouvez lui dire que je serai en retard ?","هل يمكنك أن تقول له إنني سأتأخر؟","⏰"],
["Je m'en occupe tout de suite.","سأهتم بالأمر فورًا.","⚡"],
["Ça t'ennuierait de répondre au téléphone ?","هل يضايقك أن ترد على التليفون؟","📞"],
["Et si on faisait un pique-nique ?","ما رأيك لو عملنا نزهة؟","🧺"],
["On pourrait aller dans la forêt.","يمكننا الذهاب إلى الغابة.","🌲"],
["Bonne idée !","فكرة جيدة!","💡"],
["Qu'est-ce que tu dirais d'un café ?","ما رأيك في قهوة؟","☕"]],bank:[],sp:"اقترح 3 خطط للويك إند بـ On pourrait… وEt si on…"},

{k:"review",t:"مراجعة الأسبوع 4",from:22,to:27},

{t:"درس 29: الصحة 1 — À la pharmacie",p:[92,95],g:["quelque chose ≠ rien، quelqu'un ≠ personne، quelque part ≠ nulle part","الماضي مع être: aller, venir, tomber, partir… — الفاعل يتفق: je suis tombée","الأفعال الانعكاسية في الماضي: je me suis cassé la jambe"],c:[
["Je voudrais quelque chose pour la digestion.","أريد شيئًا للهضم.","💊"],
["Vous avez de la fièvre ?","هل عندك حرارة؟","🤒"],
["Prenez deux comprimés, deux fois par jour.","خذ قرصين مرتين في اليوم.","💊"],
["Il tousse et il a mal à la gorge.","هو يكحّ وحلقه يؤلمه.","😷"],
["Qu'est-ce qui vous est arrivé ?","ماذا حدث لك؟","❓"],
["Je me suis cassé la jambe.","كسرت رجلي.","🦵"],
["Je suis tombée dans l'escalier.","وقعت على السلم.","🪜"]],bank:[12],sp:"إنت الصيدلي: اسأل العميل عن الأعراض واشرح له إزاي ياخد الدوا (deux fois par jour…)."},

{t:"درس 29 و30: الدكتور والأذواق — Médecin, goûts",p:[96,99],g:["الجيروند (en + ـant): en courant = وهو يجري — يعبّر عن الطريقة أو التزامن","أفعال مع de: avoir envie de، avoir horreur de، décider de + مصدر","aimer / adorer / détester / préférer + مصدر أو اسم مباشرة"],c:[
["Qu'est-ce qui ne va pas ?","ما المشكلة؟","🩺"],
["Je me suis fait mal à la cheville.","آذيت كاحلي.","🦶"],
["Quand j'appuie là, ça fait mal ?","عندما أضغط هنا، هل يؤلمك؟","👆"],
["Je vais vous prescrire une radio.","سأكتب لك على أشعة.","🩻"],
["J'aime bien sortir.","أحب الخروج.","🚶"],
["Je déteste faire la queue.","أكره الوقوف في الطابور.","😤"],
["J'ai horreur du cirque.","أكره السيرك جدًا.","🎪"]],bank:[13],sp:"قول 5 جمل عن أذواقك: حاجتين بتحبهم، وحاجة بتكرهها، وحاجة نفسك تعملها (J'ai envie de…)."},

{t:"درس 31 و32: الخبرة والرأي — CV, opinion",p:[100,103],g:["savoir + مصدر = يعرف يعمل حاجة: Je sais conduire","connaître + اسم = يعرف شخص أو مكان: Je connais Paris","الماضي القريب: venir de + مصدر: Je viens d'arriver = وصلت للتو","الرأي: À mon avis… / Je trouve que… / Je pense que…"],c:[
["Je sais conduire.","أعرف أسوق.","🚗"],
["Je connais bien les enfants.","أعرف الأطفال جيدًا.","👶"],
["Je suis libre tous les soirs.","أنا متفرغ كل مساء.","🌙"],
["Qu'est-ce que tu penses de ce projet ?","ما رأيك في هذا المشروع؟","💭"],
["À mon avis, c'est trop cher.","في رأيي، هذا غالٍ جدًا.","💸"],
["Je trouve que c'est intéressant.","أجد أنه مثير للاهتمام.","👍"],
["Je viens d'arriver.","وصلت للتو.","🚪"]],bank:[10],sp:"احكِ عن خبرتك في 5 جمل (Je sais… Je connais… J'ai travaillé…) وقول رأيك في حاجة."},

{t:"درس 33 و34: المفاجأة واليقين — Surprise, certitude",p:[104,107],g:["تحويل الفعل لاسم: partir → le départ، décider → la décision، voyager → le voyage","ce qui / ce que = الشيء الذي: Ce qui est certain, c'est que…","التعبير عن المفاجأة: Ça alors ! / Quelle surprise ! / Ce n'est pas possible !"],c:[
["Quelle bonne surprise !","يا لها من مفاجأة حلوة!","🎉"],
["Ça alors !","يا سلام!","😲"],
["Je suis étonné.","أنا مندهش.","😮"],
["J'en suis sûr !","أنا متأكد من ذلك!","💯"],
["Il sait ce qu'il veut.","هو يعرف ما يريد.","🎯"],
["Ce qui est certain, c'est qu'il trouvera du travail.","المؤكد أنه سيجد عملًا.","✅"]],bank:[14],sp:"تخيّل إن حد عمل لك مفاجأة: ردّ بـ 4 تعبيرات مختلفة."},

{t:"درس 34 و35: الشك والوصف — Incertitude, décrire",p:[108,111],g:["تعبيرات غير شخصية: Il me semble que… / Il faut… / Il suffit de…","passé composé للحدث، imparfait للوصف والخلفية: Quand il est arrivé, il portait des lunettes","الوصف: grand / petit، mince، avoir les cheveux bruns، les yeux bleus"],c:[
["Je ne me rappelle pas bien.","لا أتذكر جيدًا.","🤔"],
["Il me semble que j'ai entendu du bruit.","يبدو لي أنني سمعت صوتًا.","👂"],
["Vous n'êtes pas sorti ?","ألم تخرج؟","🚪"],
["Il était assez grand et brun.","كان طويلًا نوعًا ما وأسمر.","🧍"],
["Il portait des lunettes de soleil.","كان يلبس نظارة شمسية.","🕶️"],
["Quand il est arrivé, il faisait beau.","عندما وصل، كان الجو جميلًا.","☀️"],
["Je n'ai rien remarqué de spécial.","لم ألاحظ شيئًا خاصًا.","🔍"]],bank:[],sp:"اوصف شخص تعرفه: طوله، شعره، لبسه، وكان بيعمل إيه آخر مرة شفته."},

{k:"review",t:"مراجعة الأسبوع 5",from:29,to:33},

{t:"درس 36 و37: المجاملة والتهنئة — Compliments, féliciter",p:[112,115],g:["الظرف: صفة مؤنثة + ment: lent → lentement، vrai → vraiment","المجاملة: Qu'il est beau ! / Que tu es élégante ! / Ça te va très bien","tout / toute / tous / toutes: Tout va bien، toutes mes félicitations"],c:[
["Qu'il est beau, ce collier !","ما أجمل هذا العقد!","📿"],
["Ça te va très bien.","يليق بك جدًا.","😍"],
["Que tu es élégante !","كم أنتِ أنيقة!","✨"],
["J'ai une bonne nouvelle !","عندي خبر حلو!","📣"],
["Bravo ! Je te félicite !","برافو! أهنئك!","👏"],
["Toutes mes félicitations !","ألف مبروك!","🎊"],
["Tout va bien.","كل شيء على ما يرام.","👍"]],bank:[],sp:"قول مجاملة لـ 3 أشخاص، وهنّي حد على خبر حلو."},

{t:"درس 38 و39: التشجيع والنقد — Encourager, critiquer",p:[116,119],g:["المبني للمجهول (A2): Le match a été gagné par l'équipe","السبب: parce que + جملة / à cause de + اسم (سلبي) / grâce à + اسم (إيجابي)"],c:[
["Courage ! Tu feras mieux la prochaine fois.","شجاعة! ستفعل أفضل المرة القادمة.","💪"],
["Ne t'inquiète pas.","لا تقلق.","🤗"],
["Ce n'est pas grave, c'est juste un match.","ليست مشكلة، إنها مجرد مباراة.","⚽"],
["Le match a été gagné par notre équipe.","فاز فريقنا بالمباراة.","🏆"],
["À cause de la pluie, le match est annulé.","بسبب المطر، أُلغيت المباراة.","🌧️"],
["Grâce à toi, nous avons gagné.","بفضلك فزنا.","🙌"],
["Je ne suis pas d'accord.","لست موافقًا.","🙅"]],bank:[],sp:"شجّع حد خسر، وانتقد حاجة مش عاجباك وقول السبب (parce que / à cause de)."},

{t:"درس 40 + أنشطة تواصل — Admiration",p:[120,130],g:["الإعجاب: C'est magnifique ! / Quel beau spectacle ! / J'ai adoré !","المعارضة: mais / pourtant / par contre"],c:[
["C'était magnifique !","كان رائعًا!","🤩"],
["Quel beau spectacle !","يا له من عرض جميل!","🎭"],
["J'ai adoré !","أحببته جدًا!","❤️"],
["Les acteurs sont extraordinaires.","الممثلون رائعون.","🎬"],
["C'est un peu long, mais c'est génial.","هو طويل قليلًا، لكنه رائع.","⏳"],
["Je suis impressionné.","أنا منبهر.","😮"]],bank:[],sp:"احكِ عن فيلم أو مسلسل شفته: عجبك إيه، وما عجبكش إيه، وليه."},

{k:"review",t:"مراجعة شاملة 1: دروس 1–19",from:4,to:20},
{k:"review",t:"مراجعة شاملة 2: دروس 20–40",from:22,to:37},
{k:"final",t:"الاختبار النهائي",p:[132,136],from:1,to:37}
];
