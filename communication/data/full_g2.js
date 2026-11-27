// Complete, unabridged Group 2 (Units 6–10, Book pp. 26–43) from Communication Progressive du Français A1
(function () {
  if (!window.COMM_DATA || !Array.isArray(window.COMM_DATA.units)) return;

  const G2 = {
    6: {
      fullBook: true,
      bookPages: '26–29',
      dialogues: [
        {
          title: '1. Dans une boutique de vêtements (ص 26 · تسجيل 11)',
          shortTitle: 'محل الملابس · ص 26',
          audio: './audio/u6_d1.mp3',
          image: './img/u6_d1.jpg',
          introEnd: 11.15,
          turns: [
            { speaker: "La vendeuse", fr: "Bonjour, madame, je peux vous aider ?", ar: "صباح الخير يا مدام، هل يمكنني مساعدتك؟", clip: [11.15, 12.90] },
            { speaker: "Patricia", fr: "Non merci, je regarde. (Un peu plus tard.) Est-ce que je peux essayer cette jupe, s'il vous plaît ?", ar: "لا شكرًا، أنا أتفرج فقط. (بعد قليل.) هل يمكنني قياس هذه التنورة، من فضلك؟", clip: [13.05, 18.25] },
            { speaker: "La vendeuse", fr: "Oui, madame, les cabines sont au fond.", ar: "نعم يا مدام، غرف القياس في آخر المحل.", clip: [18.40, 20.75] },
            { speaker: "La vendeuse", fr: "(Quelques minutes après.) Alors, ça va ?", ar: "(بعد بضع دقائق.) إذن، هل هي مناسبة؟", clip: [26.65, 28.15] },
            { speaker: "Patricia", fr: "Non, pas vraiment, c'est trop court.", ar: "لا، ليس حقًا، إنها قصيرة جدًا.", clip: [31.30, 33.60] },
            { speaker: "La vendeuse", fr: "Vous voulez essayer une taille au-dessus ?", ar: "هل تريدين تجربة مقاس أكبر؟", clip: [33.85, 36.00] },
            { speaker: "Patricia", fr: "Oui, peut-être. Normalement, je fais du 38, mais apparemment ce n'est pas assez grand.", ar: "نعم، ربما. في العادة أرتدي مقاس 38، لكن يبدو أنها ليست كبيرة بما يكفي.", clip: [36.20, 42.05] },
            { speaker: "La vendeuse", fr: "Je vous apporte un 40. (Quelques minutes plus tard.) Alors, c'est mieux ?", ar: "سأحضر لكِ مقاس 40. (بعد بضع دقائق.) إذن، هل هذا أفضل؟", clip: [42.60, 49.65] },
            { speaker: "Patricia", fr: "Oui, je pense que ça va.", ar: "نعم، أعتقد أنها مناسبة.", clip: [52.10, 54.85] },
            { speaker: "La vendeuse", fr: "Oui, ça va bien, c'est assez long comme ça. La couleur vous va très bien. Est-ce que vous voulez essayer un haut pour aller avec ?", ar: "نعم، إنها مناسبة جدًا، طولها كافٍ هكذا. اللون يليق بكِ جدًا. هل تريدين تجربة بلوزة/قطعة علوية تليق معها؟", clip: [55.40, 62.70] },
            { speaker: "Patricia", fr: "Euh... non merci, ça suffit pour aujourd'hui !", ar: "إم... لا شكرًا، هذا يكفي لليوم!", clip: [62.90, 65.20] }
          ]
        },
        {
          title: '2. Dans un magasin de chaussures (ص 28 · تسجيل 12)',
          shortTitle: 'محل الأحذية · ص 28',
          audio: './audio/u6_d2.mp3',
          image: './img/u6_d2.jpg',
          introEnd: 6.20,
          turns: [
            { speaker: "La cliente", fr: "Est-ce que je peux essayer les sandales qui sont dans la vitrine ?", ar: "هل يمكنني قياس الصنادل الموجودة في فاترينة العرض؟", clip: [6.25, 8.50] },
            { speaker: "La vendeuse", fr: "Oui, madame, quelle pointure faites-vous ?", ar: "نعم يا مدام، ما مقاس حذائك؟", clip: [9.25, 11.00] },
            { speaker: "La cliente", fr: "Je fais du 38.", ar: "مقاسي 38.", clip: [11.45, 12.50] },
            { speaker: "La vendeuse", fr: "Voilà. (Quelques minutes plus tard.) Alors, ça va ?", ar: "تفضلي. (بعد بضع دقائق.) إذن، هل هو مناسب؟", clip: [14.25, 18.05] },
            { speaker: "La cliente", fr: "Non, c'est trop petit. Est-ce que vous avez le même modèle en 39 ?", ar: "لا، إنه صغير جدًا. هل لديكم نفس الموديل بمقاس 39؟", clip: [19.30, 23.80] },
            { speaker: "La vendeuse", fr: "Non, désolée, mais j'ai un autre modèle dans le même style. Vous voulez l'essayer ?", ar: "لا، آسفة، لكن لدي موديل آخر في نفس الطراز. هل تريدين تجربته؟", clip: [23.85, 29.45] },
            { speaker: "La cliente", fr: "Oui, pourquoi pas ? (Quelques minutes plus tard.)", ar: "نعم، لمَ لا؟ (بعد بضع دقائق.)", clip: [33.10, 35.60] },
            { speaker: "La vendeuse", fr: "Alors, ça vous plaît ?", ar: "إذن، هل أعجبك؟", clip: [36.60, 37.65] },
            { speaker: "La cliente", fr: "Non, pas vraiment. Je vous remercie, je vais réfléchir...", ar: "لا، ليس حقًا. أشكركِ، سأفكر...", clip: [38.40, 43.60] }
          ]
        }
      ],
      cards: [
        ["Est-ce que je peux essayer cette jupe ?", "هل يمكنني تجربة هذه التنورة؟"],
        ["C'est trop court.", "إنها قصيرة جدًا."],
        ["Quelle taille faites-vous ?", "ما مقاسك (للملابس)؟"],
        ["Normalement, je fais du 38.", "في العادة أرتدي مقاس 38."],
        ["Cette couleur vous va très bien.", "هذا اللون يليق بكِ جدًا."],
        ["Est-ce que je peux essayer les sandales qui sont dans la vitrine ?", "هل يمكنني قياس الصنادل التي في الفاترينة؟"],
        ["Quelle pointure faites-vous ?", "ما مقاس حذائك؟"],
        ["Est-ce que vous avez le même modèle en 39 ?", "هل عندكم نفس الموديل مقاس 39؟"],
        ["J'ai un autre modèle dans le même style.", "لدي موديل آخر بنفس الطراز."],
        ["Je vous remercie, je vais réfléchir.", "شكرًا لكِ، سأفكر."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Ça va ? — Oui, je pense que ça va.", ar: "هل هو مناسب؟ — نعم، أعتقد أنه مناسب." },
        { dlgIdx: 0, fr: "Cette couleur vous va bien. — Non, ça ne me va pas !", ar: "هذا اللون يليق بك. — لا، لا يليق بي!" },
        { dlgIdx: 0, fr: "Je cherche une chemise pour aller avec ce pantalon.", ar: "أبحث عن قميص يليق مع هذا البنطلون." },
        { dlgIdx: 0, fr: "Quelle taille faites-vous ? — Je fais du 38.", ar: "ما مقاسك؟ — مقاسي 38." },
        { dlgIdx: 1, fr: "Est-ce que je peux essayer... ? · Je voudrais essayer...", ar: "هل يمكنني قياس...؟ · أريد تجربة..." },
        { dlgIdx: 1, fr: "Est-ce que vous avez ce modèle en... ?", ar: "هل لديكم هذا الموديل بمقاس...؟" },
        { dlgIdx: 1, fr: "Quelle pointure faites-vous ? — Je fais du...", ar: "ما مقاس حذائك؟ — مقاسي..." },
        { dlgIdx: 1, fr: "Est-ce que ce modèle existe dans ma pointure ?", ar: "هل هذا الموديل متوفر بمقاسي؟" },
        { dlgIdx: 1, fr: "Est-ce que vous avez un autre modèle dans le même style ?", ar: "هل لديكم موديل آخر في نفس الطراز؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "« Trop », « assez » (ص 26)",
          items: [
            { fr: "« Trop » + adjectif : trop petit, trop grand, trop cher", ar: "trop + صفة = أكثر من اللازم (سلبي): صغير جدًا، كبير جدًا، غالٍ جدًا." },
            { fr: "« Trop de » + nom : trop de travail, trop de voitures", ar: "trop de + اسم = كثير جدًا من..." },
            { fr: "« Assez » + adjectif : assez petit, assez grand, assez joli", ar: "assez + صفة = كافٍ / بما يكفي (أو نوعًا ما)." },
            { fr: "« Assez de » + nom : assez de travail, assez de papiers", ar: "assez de + اسم = ما يكفي من..." }
          ]
        },
        {
          dlgIdx: 1,
          title: "« Dans, sur » (ص 28)",
          items: [
            { fr: "dans la boutique, dans le sac, dans la vitrine", ar: "حرف الجر dans = داخل / في (المتجر، الحقيبة، الفاترينة)." },
            { fr: "dans ma taille, dans ma pointure, dans le même style, dans la rue", ar: "ونستخدم dans مع المقاس والطراز والشارع." },
            { fr: "sur la table, sur la chaise, sur la route, sur l'autoroute, sur le boulevard, sur le plan, sur la photo", ar: "حرف الجر sur = على / فوق (الطاولة، الطريق، الخريطة، الصورة)." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "les vêtements (ص 26)",
          arTitle: "الملابس",
          items: [
            { fr: "une jupe", ar: "تنورة (جيبة)" },
            { fr: "un pantalon", ar: "بنطلون" },
            { fr: "une chemise", ar: "قميص" },
            { fr: "un « haut »", ar: "قطعة علوية (توب / بلوزة)" },
            { fr: "une robe", ar: "فستان" },
            { fr: "une veste", ar: "جاكيت" },
            { fr: "un manteau", ar: "معطف (بالطو)" },
            { fr: "un pull", ar: "بلوفر" },
            { fr: "un costume (pour hommes)", ar: "بدلة (للرجال)" },
            { fr: "un tailleur", ar: "تايير (بدلة نسائية)" },
            { fr: "un ensemble (pour femmes)", ar: "طقم (للنساء)" }
          ]
        },
        {
          dlgIdx: 0,
          title: "la boutique (ص 26)",
          arTitle: "المتجر",
          items: [
            { fr: "une boutique de vêtements", ar: "متجر ملابس" },
            { fr: "une vendeuse", ar: "بائعة" },
            { fr: "un vendeur", ar: "بائع" },
            { fr: "une cabine d'essayage", ar: "غرفة قياس الملابس" },
            { fr: "essayer un vêtement", ar: "يجرب قطعة ملابس" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Dans un magasin de chaussures (ص 28)",
          arTitle: "في متجر الأحذية",
          items: [
            { fr: "un magasin de chaussures", ar: "متجر أحذية" },
            { fr: "une paire de chaussures", ar: "زوج أحذية" },
            { fr: "à talons hauts", ar: "بكعب عالٍ" },
            { fr: "à talons plats", ar: "بكعب مسطح" },
            { fr: "des sandales", ar: "صنادل" },
            { fr: "des bottes", ar: "أحذية طويلة (بوت)" },
            { fr: "des mocassins", ar: "أحذية موكاسان" },
            { fr: "des chaussures de sport", ar: "أحذية رياضية" },
            { fr: "des tennis", ar: "أحذية تنس رياضية" },
            { fr: "des baskets", ar: "أحذية سنيكرز / كوتشي" },
            { fr: "un modèle", ar: "موديل / تصميم" },
            { fr: "la pointure", ar: "مقاس الحذاء" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque de vocabulaire (ص 26) : لكلمة « assez » معنيان رئيسيان: « la maison est assez grande pour nous » (بمعنى: كافية / suffisamment)، و« la maison est assez jolie » (بمعنى: جميلة نوعًا ما / ليست جميلة جدًا)." },
        { dlgIdx: 1, text: "Remarque de vocabulaire (ص 28) : عبارة « Je vais réfléchir. » تعني بأدب أن الشخص لا يريد الشراء الآن." }
      ],
      activities: [
        {
          id: "u6_p27_1",
          dlgIdx: 0,
          page: 27,
          num: "1 (ص 27)",
          title: "Compréhension — الحوار 1 (محل الملابس): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Patricia veut essayer un ensemble.", ar: "باتريسيا تريد تجربة طقم كامل.", answer: false, exp: "خطأ: أرادت تجربة تنورة فقط (cette jupe)." },
            { q: "2. La première jupe est trop petite.", ar: "التنورة الأولى صغيرة جدًا.", answer: true, exp: "صحيح: قالت « c'est trop court » و« ce n'est pas assez grand »." },
            { q: "3. La vendeuse ne trouve pas la jupe en taille 40.", ar: "البائعة لم تجد التنورة بمقاس 40.", answer: false, exp: "خطأ: أحضرت لها مقاس 40 (Je vous apporte un 40) وجرّبته باتريسيا." },
            { q: "4. Patricia achète seulement une jupe.", ar: "باتريسيا تشتري تنورة فقط.", answer: true, exp: "صحيح: رفضت تجربة بلوزة معها وقالت « ça suffit pour aujourd'hui »." }
          ]
        },
        {
          id: "u6_p27_2",
          dlgIdx: 0,
          page: 27,
          num: "2 (ص 27)",
          title: "Grammaire — أكمل بـ « assez (de) » أو « trop (de) »",
          type: "fill",
          items: [
            { prompt: "1. Tu as du travail ? — Oh oui, j'ai vraiment ___ travail, c'est fatigant !", ar: "هل لديك عمل؟ — نعم، لديّ عمل كثير جدًا (متعب)!", answers: ["trop de"], display: "trop de" },
            { prompt: "2. Le pantalon te va ? — Non, il est ___ petit.", ar: "هل البنطلون يناسبك؟ — لا، إنه صغير جدًا.", answers: ["trop"], display: "trop" },
            { prompt: "3. La veste vous va ? — Oui, elle est ___ longue.", ar: "هل الجاكيت يناسبك؟ — نعم، طوله كافٍ.", answers: ["assez"], display: "assez" },
            { prompt: "4. Tu vas acheter des vêtements à ta fille ? — Non, elle a ___ vêtements pour la saison.", ar: "هل ستشترين ملابس لابنتك؟ — لا، لديها ما يكفي من الملابس للموسم.", answers: ["assez de"], display: "assez de" },
            { prompt: "5. Il va acheter ce costume ? — Non, c'est vraiment ___ cher.", ar: "هل سيشتري هذه البدلة؟ — لا، إنها غالية جدًا حقًا.", answers: ["trop"], display: "trop" }
          ]
        },
        {
          id: "u6_p27_3",
          dlgIdx: 0,
          page: 27,
          num: "3 (ص 27)",
          title: "Vocabulaire — اختر الكلمة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "1. Barbara achète un ___.", ar: "باربرا تشتري بنطلونًا.", options: ["pantalon", "costume"], answer: "pantalon", exp: "costume للرجال (pour hommes)، أما باربرا فتشتري un pantalon." },
            { q: "2. Je voudrais un haut pour ___ avec ce pantalon.", ar: "أريد قطعة علوية تليق مع هذا البنطلون.", options: ["faire", "aller"], answer: "aller", exp: "aller avec = يليق مع." },
            { q: "3. Où sont les ___ d'essayage ?", ar: "أين غرف القياس؟", options: ["cabines", "cabinets"], answer: "cabines", exp: "les cabines d'essayage = غرف القياس." },
            { q: "4. Quelle taille ___-vous ?", ar: "ما مقاسك؟", options: ["avez", "faites"], answer: "faites", exp: "نستخدم فعل faire مع المقاس: Quelle taille faites-vous ?" },
            { q: "5. Il fait froid, Agathe met son ___.", ar: "الجو بارد، أجات ترتدي معطفها.", options: ["manteau", "vêtement"], answer: "manteau", exp: "un manteau = معطف للبرد." }
          ]
        },
        {
          id: "u6_p27_4",
          dlgIdx: 0,
          page: 27,
          num: "4 (ص 27)",
          title: "Vocabulaire — سمِّ الملابس المرسومة بالأداة (ص 27)",
          type: "fill",
          items: [
            { prompt: "1. ___ (رسم رقم 1)", ar: "قميص بأزرار وأكمام طويلة", answers: ["une chemise", "chemise"], display: "une chemise" },
            { prompt: "2. ___ (رسم رقم 2)", ar: "بدلة رجالي كاملة", answers: ["un costume", "costume"], display: "un costume" },
            { prompt: "3. ___ (رسم رقم 3)", ar: "فستان بنفسجي", answers: ["une robe", "robe"], display: "une robe" },
            { prompt: "4. ___ (رسم رقم 4)", ar: "جاكيت أحمر", answers: ["une veste", "veste"], display: "une veste" },
            { prompt: "5. ___ (رسم رقم 5)", ar: "بلوفر أزرق", answers: ["un pull", "pull"], display: "un pull" },
            { prompt: "6. ___ (رسم رقم 6)", ar: "معطف طويل (بالطو)", answers: ["un manteau", "manteau"], display: "un manteau" },
            { prompt: "7. ___ (رسم رقم 7)", ar: "تايير / طقم نسائي وردي", answers: ["un tailleur", "un ensemble", "tailleur", "ensemble"], display: "un tailleur / un ensemble" },
            { prompt: "8. ___ (رسم رقم 8)", ar: "تنورة (جيبة) برتقالية", answers: ["une jupe", "jupe"], display: "une jupe" }
          ]
        },
        {
          id: "u6_p27_5",
          dlgIdx: 0,
          page: 27,
          num: "5 (ص 27)",
          title: "À vous ! — أنت في متجر ملابس تريد قياس بنطلون (كبير جدًا، تطلب مقاسًا أصغر)",
          type: "open"
        },
        {
          id: "u6_p29_1",
          dlgIdx: 1,
          page: 29,
          num: "1 (ص 29)",
          title: "Compréhension — الحوار 2 (الأحذية): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. La cliente achète des chaussures d'été.", ar: "الزبونة تشتري أحذية صيفية.", answer: false, exp: "خطأ: لم تشترِ شيئًا وقالت « je vais réfléchir... »." },
            { q: "2. La première paire ne va pas.", ar: "الزوج الأول غير مناسب.", answer: true, exp: "صحيح: كان صغيرًا جدًا (c'est trop petit)." },
            { q: "3. La cliente achète une paire de sandales.", ar: "الزبونة تشتري زوج صنادل.", answer: false, exp: "خطأ: شكرت البائعة وانصرفت للتفكير." }
          ]
        },
        {
          id: "u6_p29_2",
          dlgIdx: 1,
          page: 29,
          num: "2 (ص 29)",
          title: "Grammaire — أكمل بـ « dans » أو « sur »",
          type: "fill",
          items: [
            { prompt: "1. Les chaussures sont ___ la vitrine.", ar: "الأحذية داخل فاترينة العرض.", answers: ["dans"], display: "dans" },
            { prompt: "2. Il a posé le livre ___ la table.", ar: "وضع الكتاب على الطاولة.", answers: ["sur"], display: "sur" },
            { prompt: "3. Est-ce que vous avez ce modèle ___ ma pointure ?", ar: "هل عندكم هذا الموديل بمقاسي؟", answers: ["dans"], display: "dans" },
            { prompt: "4. J'ai mis un manteau ___ ma veste, parce qu'il fait froid.", ar: "ارتديت معطفًا فوق الجاكيت لأن الجو بارد.", answers: ["sur"], display: "sur" },
            { prompt: "5. J'ai trouvé ce pull ___ une petite boutique à côté de chez moi.", ar: "وجدت هذا البلوفر في محل صغير بجانب بيتي.", answers: ["dans"], display: "dans" },
            { prompt: "6. Il a mis les stylos ___ son sac.", ar: "وضع الأقلام داخل حقيبته.", answers: ["dans"], display: "dans" },
            { prompt: "7. Est-ce que vous avez des sandales ___ le même style ?", ar: "هل عندكم صنادل في نفس الطراز؟", answers: ["dans"], display: "dans" },
            { prompt: "8. Elle aime bien les chaussures qui sont ___ la photo.", ar: "هي تحب الأحذية التي على الصورة.", answers: ["sur"], display: "sur" },
            { prompt: "9. Nous sommes ___ l'autoroute A4.", ar: "نحن على الطريق السريع A4.", answers: ["sur"], display: "sur" },
            { prompt: "10. Le restaurant est ___ la rue Mermoz.", ar: "المطعم في شارع ميرموز.", answers: ["dans"], display: "dans" }
          ]
        },
        {
          id: "u6_p29_3",
          dlgIdx: 1,
          page: 29,
          num: "3 (ص 29)",
          title: "Vocabulaire — أكمل بالاسم المناسب",
          type: "fill",
          items: [
            { prompt: "1. Guillaume va courir, il met des ___.", ar: "غيوم سيخرج للجري، يرتدي أحذية رياضية.", answers: ["baskets", "tennis", "chaussures de sport"], display: "baskets / tennis" },
            { prompt: "2. À la plage, Valérie porte des ___.", ar: "على الشاطئ، فاليري ترتدي صنادل.", answers: ["sandales"], display: "sandales" },
            { prompt: "3. Il pleut, il fait froid, Colette met des ___.", ar: "إنها تمطر والجو بارد، كوليت ترتدي بوت.", answers: ["bottes"], display: "bottes" },
            { prompt: "4. Comme Claire est très grande, elle porte des chaussures à ___ plats.", ar: "لأن كلير طويلة جدًا، ترتدي أحذية بكعب مسطح.", answers: ["talons"], display: "talons" },
            { prompt: "5. Renaud porte des ___ quand il est au travail.", ar: "رونو يرتدي موكاسان عند ذهابه للعمل.", answers: ["mocassins", "chaussures"], display: "mocassins" },
            { prompt: "6. Marion achète une ___ de chaussures.", ar: "ماريون تشتري زوجًا من الأحذية.", answers: ["paire"], display: "paire" }
          ]
        },
        {
          id: "u6_p29_4",
          dlgIdx: 1,
          page: 29,
          num: "4 (ص 29)",
          title: "Communication — أكمل الحوار في محل الأحذية",
          type: "fill",
          items: [
            { prompt: "1a. Est-ce que je peux ___ les chaussures marron...", ar: "هل يمكنني قياس الأحذية البنية...", answers: ["essayer"], display: "essayer" },
            { prompt: "1b. ... qui sont dans la ___ ?", ar: "... الموجودة في فاترينة العرض؟", answers: ["vitrine"], display: "vitrine" },
            { prompt: "2. — Oui, monsieur. Quelle ___ faites-vous ?", ar: "نعم يا سيدي. ما مقاس حذائك؟", answers: ["pointure"], display: "pointure" },
            { prompt: "3. — Je ___ du 41.", ar: "مقاسي 41.", answers: ["fais"], display: "fais" },
            { prompt: "4a. — Désolé, je n'ai pas ce ___ dans votre pointure...", ar: "آسف، ليس لدي هذا الموديل بمقاسك...", answers: ["modèle"], display: "modèle" },
            { prompt: "4b. ... mais j'ai un autre modèle dans le même ___. Vous voulez l'essayer ?", ar: "... لكن لدي موديل آخر في نفس الطراز. هل تريد تجربته؟", answers: ["style"], display: "style" }
          ]
        },
        {
          id: "u6_p29_5",
          dlgIdx: 1,
          page: 29,
          num: "5 (ص 29)",
          title: "À vous ! — اطلب قياس حذاء وأعطِ مقاسك ثم لا تشترِ (ص 29)",
          type: "open"
        }
      ],
      mission: "1) في محل الملابس (ص 27): اطلب قياس بنطلون، قل إنه كبير جدًا واطلب مقاسًا أصغر. 2) في محل الأحذية (ص 29): اطلب قياس حذاء من الفاترينة وأخبره بمقاسك ثم اعتذر بأدب (Je vais réfléchir).",
      modelAnswer: "Bonjour, je peux essayer ce pantalon ? Normalement je fais du 40, mais il est trop grand. Vous avez la taille au-dessous ? — Et au magasin de chaussures : Est-ce que je peux essayer les chaussures dans la vitrine ? Je fais du 41. Merci, je vais réfléchir."
    },

    7: {
      fullBook: true,
      fr: "Au magasin d'informatique",
      ar: "التردد والاختيار",
      bookPages: '30–31',
      dialogues: [
        {
          title: "Au magasin d'informatique (ص 30 · تسجيل 13)",
          shortTitle: 'متجر الحاسوب · ص 30',
          audio: './audio/u7_d1.mp3',
          image: './img/u7_d1.jpg',
          introEnd: 11.30,
          turns: [
            { speaker: "L'employé", fr: "Bonjour, monsieur, je peux vous aider ?", ar: "صباح الخير يا سيدي، هل يمكنني مساعدتك؟", clip: [11.30, 14.68] },
            { speaker: "Antoine", fr: "Oui, il me faut un ordinateur portable, mais je ne sais pas vraiment lequel choisir...", ar: "نعم، أحتاج حاسوبًا محمولاً، لكني لا أعرف حقًا أيّها أختار...", clip: [15.15, 19.00] },
            { speaker: "L'employé", fr: "D'abord, ça dépend du prix que vous voulez mettre.", ar: "أولاً، هذا يتوقف على السعر الذي تريد دفعه.", clip: [19.75, 21.60] },
            { speaker: "Antoine", fr: "Je ne sais pas trop...", ar: "لا أدري تحديدًا...", clip: [23.85, 25.45] },
            { speaker: "L'employé", fr: "C'est pour quel usage ? Professionnel ? Personnel ?", ar: "لأي استخدام؟ مهني؟ أم شخصي؟", clip: [26.00, 29.35] },
            { speaker: "Antoine", fr: "Un peu les deux, mais plutôt personnel. Je me sers beaucoup d'Internet, je stocke aussi des photos, je crée des documents sur Powerpoint ou sur Excel...", ar: "الاثنين معًا قليلاً، لكن شخصي أكثر. أستخدم الإنترنت كثيرًا، وأخزّن صورًا أيضًا، وأنشئ مستندات على باوربوينت أو إكسل...", clip: [29.75, 38.90] },
            { speaker: "L'employé", fr: "Je crois que ces deux modèles peuvent convenir... Vous voyez, ils sont tout nouveaux, avec une mémoire énorme. Celui-ci est un peu plus cher, parce qu'il a plus de fonctionnalités que l'autre.", ar: "أعتقد أن هذين الموديلين قد يناسبانك... كما ترى، هما جديدان تمامًا وبذاكرة ضخمة. هذا أغلى قليلاً لأن فيه مميزات أكثر من الآخر.", clip: [41.90, 52.75] },
            { speaker: "Antoine", fr: "J'hésite un peu...", ar: "أنا متردد قليلاً...", clip: [53.45, 54.55] },
            { speaker: "L'employé", fr: "Je vous conseille celui-là, c'est un modèle qui marche très bien ! Je sais que tous nos clients en sont satisfaits.", ar: "أنصحك بذاك، إنه موديل يعمل بشكل ممتاز جدًا! وأعرف أن كل عملائنا راضون عنه.", clip: [57.00, 62.15] },
            { speaker: "Antoine", fr: "Vous croyez ? Je ne suis pas sûr... Bon, je vais réfléchir.", ar: "هل تعتقد ذلك؟ لست متأكدًا... حسنًا، سأفكر.", clip: [63.05, 70.35] },
            { speaker: "L'employé", fr: "Comme vous voulez. Vous pouvez retrouver tous les détails sur notre site Internet.", ar: "كما تشاء. يمكنك إيجاد كل التفاصيل على موقعنا الإلكتروني.", clip: [70.50, 74.85] }
          ]
        }
      ],
      cards: [
        ["Je ne sais pas vraiment lequel choisir.", "لا أعرف حقًا أيّهما أختار."],
        ["Je ne sais pas trop.", "لا أدري تحديدًا."],
        ["J'hésite un peu.", "أنا متردد قليلاً."],
        ["Vous croyez ?", "هل تعتقد ذلك؟"],
        ["Je ne suis pas sûr.", "لست متأكدًا."],
        ["Bon, je vais réfléchir.", "حسنًا، سأفكر."],
        ["Je me sers beaucoup d'Internet.", "أستخدم الإنترنت كثيرًا."],
        ["Je crée des documents sur Excel.", "أنشئ مستندات على إكسل."],
        ["Je vous conseille celui-là.", "أنصحك بذاك."],
        ["Comme vous voulez.", "كما تشاء."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je ne sais pas (vraiment)...", ar: "لا أعرف (حقًا)..." },
        { dlgIdx: 0, fr: "Je ne sais pas trop...", ar: "لا أدري تحديدًا..." },
        { dlgIdx: 0, fr: "Je ne suis pas sûr(e) / certain(e)...", ar: "لست متأكدًا / متأكدة..." },
        { dlgIdx: 0, fr: "Peut-être... Probablement...", ar: "ربما... على الأرجح..." },
        { dlgIdx: 0, fr: "J'hésite un peu...", ar: "أنا متردد قليلاً..." },
        { dlgIdx: 0, fr: "Vous croyez (vraiment) ? Tu crois ?", ar: "هل تعتقد (حقًا)؟ هل تظن؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "savoir · croire · vouloir (ص 30)",
          items: [
            { fr: "savoir : je sais, tu sais, il sait, nous savons, vous savez, ils savent", ar: "فعل يعرف / يجيد: je sais / vous savez / ils savent." },
            { fr: "croire : je crois, tu crois, il croit, nous croyons, vous croyez, ils croient", ar: "فعل يعتقد / يظن: je crois / vous croyez / ils croient." },
            { fr: "vouloir : je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent", ar: "فعل يريد: je veux / vous voulez / ils veulent." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Au magasin d'informatique (ص 30)",
          arTitle: "في متجر الحاسوب",
          items: [
            { fr: "un ordinateur (portable ou non)", ar: "حاسوب (محمول أو مكتبي)" },
            { fr: "une clé USB", ar: "فلاشة USB" },
            { fr: "des données", ar: "بيانات" },
            { fr: "un dossier", ar: "مجلد (فولدر)" },
            { fr: "des fichiers Word", ar: "ملفات وورد" },
            { fr: "un écran", ar: "شاشة" },
            { fr: "un clavier avec des touches", ar: "لوحة مفاتيح بأزرار" },
            { fr: "une souris (sans fil)", ar: "فأرة (لاسلكية)" },
            { fr: "les fonctionnalités d'un ordinateur", ar: "مميزات / وظائف الحاسوب" },
            { fr: "consulter un site Internet", ar: "يتصفح موقعًا إلكترونيًا" },
            { fr: "être sur Internet", ar: "يتصل بالإنترنت" },
            { fr: "utiliser un logiciel (Powerpoint, Excel...)", ar: "يستخدم برنامجًا (باوربوينت، إكسل...)" }
          ]
        }
      ],
      activities: [
        {
          id: "u7_p31_1",
          dlgIdx: 0,
          page: 31,
          num: "1 (ص 31)",
          title: "Compréhension — الحوار: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Antoine n'est pas un grand spécialiste d'informatique.", ar: "أنطوان ليس متخصصًا كبيرًا في الحاسوب.", answer: true, exp: "صحيح: لا يعرف أي جهاز يختار ولا يحدد الميزانية ويحتاج نصيحة البائع." },
            { q: "2. Il ne sait pas exactement quel prix il veut mettre.", ar: "لا يعرف بالضبط السعر الذي يريد دفعه.", answer: true, exp: "صحيح: أجاب بـ « Je ne sais pas trop... »." },
            { q: "3. Il n'utilise jamais son ordinateur pour le travail.", ar: "لا يستخدم حاسوبه للعمل أبدًا.", answer: false, exp: "خطأ: قال « Un peu les deux, mais plutôt personnel »." },
            { q: "4. Il consulte beaucoup Internet.", ar: "هو يتصفح الإنترنت كثيرًا.", answer: true, exp: "صحيح: قال « Je me sers beaucoup d'Internet »." },
            { q: "5. Antoine n'achète pas d'ordinateur aujourd'hui.", ar: "أنطوان لا يشتري حاسوبًا اليوم.", answer: true, exp: "صحيح: قال « Bon, je vais réfléchir. »." }
          ]
        },
        {
          id: "u7_p31_2",
          dlgIdx: 0,
          page: 31,
          num: "2 (ص 31)",
          title: "Grammaire — أكمل بـ « savoir », « croire » أو « vouloir » في المضارع",
          type: "fill",
          items: [
            { prompt: "1. Je ne ___ pas quoi choisir.", ar: "لا أعرف ماذا أختار.", answers: ["sais"], display: "sais" },
            { prompt: "2. Fanny va adorer ce nouvel ordinateur. — Tu ___ ?", ar: "فاني ستعشق هذا الحاسوب الجديد. — هل تظن ذلك؟", answers: ["crois"], display: "crois" },
            { prompt: "3. Qu'est-ce que tu ___ acheter ?", ar: "ماذا تريد أن تشتري؟", answers: ["veux"], display: "veux" },
            { prompt: "4a. Vous ___ utiliser ce logiciel ?", ar: "هل تجيدون استخدام هذا البرنامج؟", answers: ["savez"], display: "savez" },
            { prompt: "4b. — Non, je ne ___ pas encore, mais je vais apprendre bientôt.", ar: "— لا، لا أعرف بعد، لكني سأتعلم قريبًا.", answers: ["sais"], display: "sais" },
            { prompt: "5. Vous ___ que je peux utiliser cette clé ?", ar: "هل تعتقد أني أستطيع استخدام هذه الفلاشة؟", answers: ["croyez"], display: "croyez" },
            { prompt: "6. — Oui, je ne suis pas sûr, mais je ___ que c'est possible.", ar: "— نعم، لست متأكدًا، لكني أعتقد أن هذا ممكن.", answers: ["crois"], display: "crois" },
            { prompt: "7. Elle ne ___ pas acheter d'ordinateur aujourd'hui.", ar: "هي لا تريد شراء حاسوب اليوم.", answers: ["veut"], display: "veut" },
            { prompt: "8. Il ne ___ pas combien il veut mettre, pour cet ordinateur.", ar: "هو لا يعرف كم يريد أن يدفع في هذا الحاسوب.", answers: ["sait"], display: "sait" }
          ]
        },
        {
          id: "u7_p31_3",
          dlgIdx: 0,
          page: 31,
          num: "3 (ص 31)",
          title: "Vocabulaire — أكمل بكلمات الحاسوب",
          type: "fill",
          items: [
            { prompt: "1. Word est un ___ qui permet d'écrire des documents.", ar: "وورد برنامج يتيح كتابة المستندات.", answers: ["logiciel"], display: "logiciel" },
            { prompt: "2a. Je mets mes ___...", ar: "أضع بياناتي / ملفاتي...", answers: ["données", "fichiers", "documents"], display: "données" },
            { prompt: "2b. ... sur une ___ USB.", ar: "... على فلاشة USB.", answers: ["clé"], display: "clé" },
            { prompt: "3. Pour notre travail, nous consultons beaucoup de ___ Internet.", ar: "لعملنا، نتصفح الكثير من مواقع الإنترنت.", answers: ["sites"], display: "sites" },
            { prompt: "4. Tous mes ___ « Word » sont dans des dossiers.", ar: "كل ملفات الوورد الخاصة بي داخل مجلدات.", answers: ["fichiers", "documents"], display: "fichiers" },
            { prompt: "5a. L'ordinateur (et le piano !) ont un ___...", ar: "للحاسوب (والبيانو!) لوحة مفاتيح...", answers: ["clavier"], display: "clavier" },
            { prompt: "5b. ... avec des ___.", ar: "... بها أزرار.", answers: ["touches"], display: "touches" }
          ]
        },
        {
          id: "u7_p31_4",
          dlgIdx: 0,
          page: 31,
          num: "4 (ص 31)",
          title: "Communication — أجب بتعبير عن التردد",
          type: "fill",
          items: [
            { prompt: "1. De quel(s) logiciel(s) est-ce que vous avez besoin ? → ___", ar: "عبر عن عدم التأكد (مثلاً: Je ne sais pas vraiment.)", answers: ["Je ne sais pas vraiment.", "Je ne sais pas trop.", "Je ne sais pas.", "Je ne suis pas sûr."], display: "Je ne sais pas vraiment." },
            { prompt: "2. Est-ce que vous allez stocker beaucoup de photos ? → ___", ar: "عبر عن التردد أو الاحتمال (مثلاً: Peut-être.)", answers: ["Peut-être.", "Probablement.", "Je ne sais pas trop.", "J'hésite un peu."], display: "Peut-être." },
            { prompt: "3. Est-ce que Bérengère sait utiliser ce logiciel ? → ___", ar: "عبر عن الشك (مثلاً: Je ne suis pas sûr.)", answers: ["Je ne suis pas sûr.", "Je ne suis pas certain.", "Je ne sais pas.", "Peut-être."], display: "Je ne suis pas sûr." },
            { prompt: "4. Où est-ce que je peux acheter un nouveau clavier de cette marque ? → ___", ar: "أجب بعدم المعرفة (مثلاً: Je ne sais pas trop.)", answers: ["Je ne sais pas trop.", "Je ne sais pas vraiment.", "Je ne sais pas."], display: "Je ne sais pas trop." },
            { prompt: "5. Vous croyez que je peux trouver ces renseignements sur Internet ? → ___", ar: "أجب باحتمال أو تردد (مثلاً: Probablement.)", answers: ["Probablement.", "Peut-être.", "Je ne suis pas sûr.", "Vous croyez ?"], display: "Probablement." }
          ]
        },
        {
          id: "u7_p31_5",
          dlgIdx: 0,
          page: 31,
          num: "5 (ص 31)",
          title: "À vous ! — تريد شراء كاميرا وتتردد أمام عدة موديلات ثم تؤجل الشراء (ص 31)",
          type: "open"
        }
      ],
      mission: "تخيّل أنك تشتري كاميرا (un appareil photo) وتعبّر للبائع عن ترددك أمام عدة موديلات ثم تقرر التفكير قبل الشراء (ص 31).",
      modelAnswer: "Bonjour, je voudrais acheter un appareil photo, mais je ne sais pas vraiment lequel choisir. J'hésite un peu entre ces deux modèles. Celui-ci est plus cher... Vous croyez ? Je ne suis pas sûr, je vais réfléchir."
    },

    8: {
      fullBook: true,
      bookPages: '32–35',
      dialogues: [
        {
          title: '1. Chez le dentiste (ص 32 · تسجيل 14)',
          shortTitle: 'طبيب الأسنان · ص 32',
          audio: './audio/u8_d1.mp3',
          image: './img/u8_d1.jpg',
          introEnd: 12.20,
          turns: [
            { speaker: "La secrétaire", fr: "Cabinet dentaire, bonjour.", ar: "عيادة الأسنان، صباح الخير.", clip: [12.30, 13.52] },
            { speaker: "Monsieur Collet", fr: "Bonjour, madame, je voudrais prendre rendez-vous avec le docteur Fournier, s'il vous plaît.", ar: "صباح الخير يا مدام، أريد تحديد موعد مع الدكتور فورنييه، من فضلك.", clip: [13.85, 18.50] },
            { speaker: "La secrétaire", fr: "Oui, monsieur, quand voulez-vous venir ?", ar: "نعم يا سيدي، متى تريد أن تأتي؟", clip: [19.00, 23.10] },
            { speaker: "M. Collet", fr: "Le plus tôt possible.", ar: "في أقرب وقت ممكن.", clip: [25.90, 26.65] },
            { speaker: "La secrétaire", fr: "Alors... aujourd'hui, à 15 h 45, cela vous convient ?", ar: "إذن... اليوم، الساعة 15:45، هل يناسبك هذا؟", clip: [28.00, 31.35] },
            { speaker: "M. Collet", fr: "Ce n'est pas possible un peu plus tard ?", ar: "ألا يمكن متأخرًا قليلاً؟", clip: [31.85, 33.75] },
            { speaker: "La secrétaire", fr: "Pas aujourd'hui, c'est complet. Sinon, lundi, à 18 h 30.", ar: "ليس اليوم، المواعيد مكتملة. وإلا فالاثنين الساعة 18:30.", clip: [34.75, 40.90] },
            { speaker: "M. Collet", fr: "Oui, c'est mieux lundi soir.", ar: "نعم، مساء الاثنين أفضل.", clip: [41.45, 43.40] },
            { speaker: "La secrétaire", fr: "Vous êtes monsieur ?", ar: "حضرتك الأستاذ...؟", clip: [43.90, 44.95] },
            { speaker: "M. Collet", fr: "Collet, C-O-L-L-E-T.", ar: "كوليه، C-O-L-L-E-T.", clip: [47.85, 51.55] },
            { speaker: "La secrétaire", fr: "Vous avez un dossier chez nous ?", ar: "هل لديك ملف لدينا؟", clip: [52.00, 53.15] },
            { speaker: "M. Collet", fr: "Non, c'est la première fois que je viens.", ar: "لا، هذه أول مرة آتي فيها.", clip: [53.40, 55.00] }
          ]
        },
        {
          title: '2. Au cabinet médical (ص 34 · تسجيل 15)',
          shortTitle: 'العيادة الطبية · ص 34',
          audio: './audio/u8_d2.mp3',
          image: './img/u8_d2.jpg',
          introEnd: 6.45,
          turns: [
            { speaker: "La secrétaire", fr: "Cabinet du docteur Vignon, bonjour.", ar: "عيادة الدكتور فينيون، صباح الخير.", clip: [6.55, 9.15] },
            { speaker: "Madame Gibert", fr: "Bonjour, madame, je voudrais changer l'heure de mon rendez-vous avec le docteur Vignon, s'il vous plaît.", ar: "صباح الخير يا مدام، أريد تغيير موعدي مع الدكتور فينيون، من فضلك.", clip: [9.45, 12.50] },
            { speaker: "La secrétaire", fr: "Oui, vous êtes madame ?", ar: "نعم، حضرتكِ المدام...؟", clip: [12.90, 14.30] },
            { speaker: "Mme Gibert", fr: "Gibert. J'avais rendez-vous mercredi 12 à 16 h 45, mais j'ai un empêchement, je ne peux pas venir à cette heure-là.", ar: "جيبير. كان لدي موعد الأربعاء 12 الساعة 16:45، لكن طرأ لي ظرف، لا أستطيع المجيء في تلك الساعة.", clip: [17.00, 22.35] },
            { speaker: "La secrétaire", fr: "Vous voulez décommander le rendez-vous ?", ar: "هل تريدين إلغاء الموعد؟", clip: [23.00, 24.15] },
            { speaker: "Mme Gibert", fr: "Mais non ! Je voudrais juste le repousser.", ar: "بالطبع لا! أريد فقط تأجيله.", clip: [24.65, 26.75] },
            { speaker: "La secrétaire", fr: "Pour quand ?", ar: "لأي وقت؟", clip: [27.30, 28.60] },
            { speaker: "Mme Gibert", fr: "Le même jour, si c'est possible, mais plus tard. À partir de 18 heures.", ar: "في نفس اليوم إن أمكن، لكن متأخرًا. ابتداءً من الساعة السادسة مساءً.", clip: [31.75, 35.75] },
            { speaker: "La secrétaire", fr: "19 heures, ça vous convient ?", ar: "السابعة مساءً، هل يناسبكِ؟", clip: [36.35, 37.65] },
            { speaker: "Mme Gibert", fr: "19 heures, c'est parfait ! Je vous remercie !", ar: "السابعة مساءً ممتاز! شكرًا لكِ!", clip: [38.10, 40.40] }
          ]
        }
      ],
      cards: [
        ["Je voudrais prendre rendez-vous.", "أريد أن آخذ موعدًا."],
        ["Le plus tôt possible, s'il vous plaît.", "في أقرب وقت ممكن، من فضلك."],
        ["Lundi à dix-huit heures trente, ça vous convient ?", "الاثنين الساعة 18:30، هل يناسبك؟"],
        ["C'est la première fois que je viens.", "هذه أول مرة آتي فيها."],
        ["Vous avez un dossier chez nous ?", "هل لديك ملف لدينا؟"],
        ["Je voudrais changer l'heure de mon rendez-vous.", "أريد تغيير وقت موعدي."],
        ["J'avais rendez-vous mercredi à 16 h 45.", "كان عندي موعد الأربعاء الساعة 16:45."],
        ["J'ai un empêchement, je ne peux pas venir.", "لدي ظرف طارئ، لا أستطيع الحضور."],
        ["Vous voulez décommander le rendez-vous ?", "هل تريد إلغاء الموعد؟"],
        ["Je voudrais juste le repousser.", "أريد فقط تأجيله."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je voudrais prendre rendez-vous avec...", ar: "أريد حجز موعد مع..." },
        { dlgIdx: 0, fr: "Vous avez un dossier ? — Oui, je suis un patient du Docteur Blanche. / Non, c'est la première fois que je viens.", ar: "هل لديك ملف؟ — نعم، أنا مريض عند دكتور بلانش. / لا، هذه أول مرة آتي." },
        { dlgIdx: 0, fr: "Mardi, ça vous convient ? — Oui, ça me convient. / Non, ça ne me convient pas.", ar: "الثلاثاء، هل يناسبك؟ — نعم، يناسبني. / لا، لا يناسبني." },
        { dlgIdx: 0, fr: "Le plus tôt possible, s'il vous plaît.", ar: "في أقرب وقت ممكن، من فضلك." },
        { dlgIdx: 1, fr: "Je voudrais changer l'heure de mon rendez-vous, de ma réservation.", ar: "أريد تغيير وقت موعدي أو حجزي." },
        { dlgIdx: 1, fr: "J'avais un rendez-vous à... j'avais une réservation pour vendredi...", ar: "كان لدي موعد في... / حجز ليوم الجمعة..." },
        { dlgIdx: 1, fr: "Je voudrais reporter = repousser = remettre mon rendez-vous...", ar: "أريد تأجيل موعدي..." },
        { dlgIdx: 1, fr: "Je voudrais décommander = annuler mon rendez-vous...", ar: "أريد إلغاء موعدي..." },
        { dlgIdx: 1, fr: "J'ai un empêchement, je ne peux pas venir, je suis désolé(e).", ar: "لدي ظرف مانع، لا أستطيع المجيء، أنا آسف." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le superlatif (ص 32)",
          items: [
            { fr: "Avec un adverbe : le plus tôt possible, le plus vite possible", ar: "مع الظرف: في أقرب وقت ممكن، بأسرع ما يمكن." },
            { fr: "Avec un adjectif masculin : C'est le livre le plus intéressant. Il est le moins connu. Ce sont les moins grands.", ar: "مع الصفة المذكرة: le plus / le moins، وفي الجمع: les moins." },
            { fr: "Avec un adjectif féminin : C'est la pièce la moins grande. les moins grandes, les plus intéressantes", ar: "مع الصفة المؤنثة: la plus / la moins، وفي الجمع: les plus / les moins." }
          ]
        },
        {
          dlgIdx: 1,
          title: "L'imparfait — avoir & être (ص 34)",
          items: [
            { fr: "avoir : j'avais, tu avais, il avait, nous avions, vous aviez, ils avaient", ar: "الماضي الناقص لفعل يملك: كان لدي (j'avais)، لم يكن لدي (je n'avais pas)." },
            { fr: "il y a → il y avait · il n'y a pas → il n'y avait pas", ar: "كان يوجد / لم يكن يوجد." },
            { fr: "être : j'étais, tu étais, il était, nous étions, vous étiez, ils étaient", ar: "الماضي الناقص لفعل يكون: كنتُ (j'étais)." },
            { fr: "c'est → c'était · ce n'est pas → ce n'était pas", ar: "كان ذلك / لم يكن ذلك." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Chez le dentiste (ص 32)",
          arTitle: "عند طبيب الأسنان",
          items: [
            { fr: "le dentiste soigne les dents du patient", ar: "طبيب الأسنان يعالج أسنان المريض" },
            { fr: "il arrache une dent", ar: "يخلع سنًا" },
            { fr: "il met / pose une couronne", ar: "يركّب طربوشًا (تاجًا)" },
            { fr: "le patient a mal aux dents", ar: "المريض يعاني من ألم الأسنان" },
            { fr: "avoir mal à une dent", ar: "يشعر بألم في سن" },
            { fr: "il a une carie", ar: "لديه تسوس" },
            { fr: "on se brosse / lave les dents", ar: "نغسل أسناننا بالفرشاة" },
            { fr: "une brosse à dents", ar: "فرشاة أسنان" },
            { fr: "du dentifrice", ar: "معجون أسنان" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Au cabinet médical (ص 34)",
          arTitle: "في العيادة الطبية",
          items: [
            { fr: "j'ai un empêchement", ar: "لدي ظرف طارئ / مانع" },
            { fr: "même jour, même heure", ar: "نفس اليوم، نفس الساعة" },
            { fr: "un autre jour", ar: "يوم آخر" },
            { fr: "être à l'heure", ar: "يحضر في الموعد" },
            { fr: "être en retard ≠ être en avance", ar: "يتأخر ≠ يبكر" },
            { fr: "changer = modifier", ar: "يغيّر = يعدّل" },
            { fr: "repousser = reporter = remettre", ar: "يؤجّل = يؤخّر الموعد" },
            { fr: "annuler = décommander", ar: "يلغي الموعد" }
          ]
        }
      ],
      activities: [
        {
          id: "u8_p33_1",
          dlgIdx: 0,
          page: 33,
          num: "1 (ص 33)",
          title: "Compréhension — الحوار 1 (طبيب الأسنان): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. M. Collet a la grippe.", ar: "السيد كوليه مصاب بالإنفلونزا.", answer: false, exp: "خطأ: هو يتصل بعيادة أسنان (Cabinet dentaire)." },
            { q: "2. Le rendez-vous est urgent.", ar: "الموعد عاجل.", answer: true, exp: "صحيح: طلب أقرب وقت ممكن (Le plus tôt possible)." },
            { q: "3. Le docteur n'est pas libre ce soir.", ar: "الطبيب غير متاح هذا المساء.", answer: true, exp: "صحيح: قالت السكرتيرة « Pas aujourd'hui, c'est complet »." },
            { q: "4. M. Collet est un patient du docteur Fournier.", ar: "السيد كوليه مريض قديم عند دكتور فورنييه.", answer: false, exp: "خطأ: قال « Non, c'est la première fois que je viens »." }
          ]
        },
        {
          id: "u8_p33_2",
          dlgIdx: 0,
          page: 33,
          num: "2 (ص 33)",
          title: "Grammaire — أكمل بـ « le/la/les plus » أو « le/la/les moins »",
          type: "fill",
          items: [
            { prompt: "1. J'arrive ___ tôt possible.", ar: "أصل في أقرب وقت ممكن.", answers: ["le plus"], display: "le plus" },
            { prompt: "2. Tu es ___ belle !", ar: "أنتِ الأجمل!", answers: ["la plus"], display: "la plus" },
            { prompt: "3. J'ai trouvé un billet d'avion vraiment pas cher. En fait, c'était ___ cher possible.", ar: "وجدت تذكرة طيران رخيصة جدًا. في الواقع كانت الأقل سعرًا.", answers: ["le moins"], display: "le moins" },
            { prompt: "4a. Quelle chambre est-ce que vous prenez ? ___ petite...", ar: "أي غرفة ستأخذ؟ الأصغر (مؤنث)...", answers: ["La plus", "la plus"], display: "La plus" },
            { prompt: "4b. ... est aussi ___ chère...", ar: "... هي أيضًا الأقل سعرًا...", answers: ["la moins"], display: "la moins" },
            { prompt: "4c. ... et ___ grande...", ar: "... والأكبر...", answers: ["la plus"], display: "la plus" },
            { prompt: "4d. ... est bien sûr ___ chère.", ar: "... هي بالتأكيد الأغلى.", answers: ["la plus"], display: "la plus" }
          ]
        },
        {
          id: "u8_p33_3",
          dlgIdx: 0,
          page: 33,
          num: "3 (ص 33)",
          title: "Vocabulaire — أكمل بمفردات طبيب الأسنان",
          type: "fill",
          items: [
            { prompt: "1. — Ouïe... J'ai ___ aux dents !", ar: "آه... أسناني تؤلمني!", answers: ["mal"], display: "mal" },
            { prompt: "2. — Alors, tu dois aller chez le ___.", ar: "إذن، يجب أن تذهب إلى طبيب الأسنان.", answers: ["dentiste"], display: "dentiste" },
            { prompt: "3. Va te ___ les dents !", ar: "اذهب واغسل أسنانك بالفرشاة!", answers: ["brosser", "laver"], display: "brosser" },
            { prompt: "4a. J'ai une belle ___ neuve...", ar: "لديّ فرشاة أسنان جديدة جميلة...", answers: ["brosse à dents", "brosse"], display: "brosse à dents" },
            { prompt: "4b. ... mais je n'ai plus de ___ !", ar: "... لكن لم يعد لديّ معجون أسنان!", answers: ["dentifrice"], display: "dentifrice" },
            { prompt: "5a. Le dentiste va ___ la dent malade...", ar: "سيخلع الطبيب السن المريض...", answers: ["arracher", "soigner"], display: "arracher" },
            { prompt: "5b. ... puis mettre une ___.", ar: "... ثم يضع طربوشًا (تاجًا).", answers: ["couronne"], display: "couronne" }
          ]
        },
        {
          id: "u8_p33_4",
          dlgIdx: 0,
          page: 33,
          num: "4 (ص 33)",
          title: "Communication — اختر الإجابة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "1. — Je voudrais ___ un rendez-vous, s'il vous plaît.", ar: "أريد حجز موعد من فضلك.", options: ["faire", "prendre"], answer: "prendre", exp: "prendre un rendez-vous = يأخذ موعدًا." },
            { q: "2. — Oui, quand voulez-vous ___ ?", ar: "نعم، متى تريد المجيء؟", options: ["venir", "arriver"], answer: "venir", exp: "quand voulez-vous venir ? = متى تريد أن تأتي؟" },
            { q: "3. — Le plus ___ possible !", ar: "في أقرب وقت ممكن!", options: ["avant", "tôt"], answer: "tôt", exp: "le plus tôt possible = في أقرب وقت ممكن." },
            { q: "4. — Demain, à 10 h 30, cela vous ___ ?", ar: "غدًا الساعة 10:30، هل يناسبك؟", options: ["vient", "convient"], answer: "convient", exp: "cela vous convient ? = هل يناسبك؟" },
            { q: "5. — Vous avez un ___ chez nous ?", ar: "هل لديك ملف لدينا؟", options: ["dossier", "patient"], answer: "dossier", exp: "un dossier = ملف طبي." },
            { q: "6. — Non, c'est la première fois que je ___.", ar: "لا، هذه أول مرة آتي فيها.", options: ["mets", "viens"], answer: "viens", exp: "c'est la première fois que je viens." }
          ]
        },
        {
          id: "u8_p33_5",
          dlgIdx: 0,
          page: 33,
          num: "5 (ص 33)",
          title: "À vous ! — احجز موعدًا مع طبيبك المعتاد (الخميس مساءً) ومع طبيب جديد (غير عاجل)",
          type: "open"
        },
        {
          id: "u8_p35_1",
          dlgIdx: 1,
          page: 35,
          num: "1 (ص 35)",
          title: "Compréhension — الحوار 2 (العيادة الطبية): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Mme Gibert ne peut pas venir mercredi à 16 h 45.", ar: "السيدة جيبير لا تستطيع الحضور الأربعاء الساعة 16:45.", answer: true, exp: "صحيح: لديها ظرف طارئ في هذا الوقت." },
            { q: "2. Elle voudrait annuler le rendez-vous.", ar: "هي تريد إلغاء الموعد.", answer: false, exp: "خطأ: قالت « Mais non ! Je voudrais juste le repousser. »." },
            { q: "3. Le prochain rendez-vous est mercredi à sept heures du soir.", ar: "الموعد الجديد يوم الأربعاء السابعة مساءً.", answer: true, exp: "صحيح: في نفس اليوم (الأربعاء) الساعة 19:00." }
          ]
        },
        {
          id: "u8_p35_2",
          dlgIdx: 1,
          page: 35,
          num: "2 (ص 35)",
          title: "Grammaire — أكمل بـ « avoir » أو « être » في الماضي الناقص (imparfait)",
          type: "fill",
          items: [
            { prompt: "1. Je n'___ pas le temps.", ar: "لم يكن لديّ وقت.", answers: ["avais"], display: "avais" },
            { prompt: "2. C'___ difficile.", ar: "كان ذلك صعبًا.", answers: ["était"], display: "était" },
            { prompt: "3. Perrine ___ en retard.", ar: "كانت بيرين متأخرة.", answers: ["était"], display: "était" },
            { prompt: "4. Nous n'___ pas de réservation.", ar: "لم يكن لدينا حجز.", answers: ["avions"], display: "avions" },
            { prompt: "5. Quel jour est-ce que vous ___ un rendez-vous ?", ar: "في أي يوم كان لديكم موعد؟", answers: ["aviez"], display: "aviez" }
          ]
        },
        {
          id: "u8_p35_3",
          dlgIdx: 1,
          page: 35,
          num: "3 (ص 35)",
          title: "Vocabulaire — عبّر عن الجملة بطريقة أخرى (مرادفات ص 34)",
          type: "fill",
          items: [
            { prompt: "1. Je voudrais changer l'heure de mon rendez-vous. → Je voudrais ___ l'heure de mon rendez-vous.", ar: "مرادف changer = تعديل", answers: ["modifier"], display: "modifier" },
            { prompt: "2. Denis doit reporter le rendez-vous. → Denis doit ___ le rendez-vous.", ar: "مرادف reporter = تأجيل", answers: ["repousser", "remettre"], display: "repousser / remettre" },
            { prompt: "3. Nous devons annuler la réunion. → Nous devons ___ la réunion.", ar: "مرادف annuler = إلغاء", answers: ["décommander"], display: "décommander" },
            { prompt: "4. J'ai un problème, je ne peux pas venir. → J'ai ___, je ne peux pas venir.", ar: "لديّ ظرف مانع...", answers: ["un empêchement"], display: "un empêchement" },
            { prompt: "5. Je ne suis pas du tout en avance, au contraire. → Je suis ___.", ar: "عكس في وقت مبكر = متأخر", answers: ["en retard", "très en retard"], display: "en retard" }
          ]
        },
        {
          id: "u8_p35_4",
          dlgIdx: 1,
          page: 35,
          num: "4 (ص 35)",
          title: "Communication — صِل البداية بالنهاية المناسبة",
          type: "mcq_group",
          items: [
            { q: "1. Je voudrais remettre ___", ar: "أريد تأجيل موعدي إلى وقت لاحق.", options: ["venir.", "mon rendez-vous à plus tard.", "un empêchement."], answer: "mon rendez-vous à plus tard.", exp: "remettre mon rendez-vous à plus tard." },
            { q: "2. Vous aviez ___", ar: "في أي ساعة كان موعدك؟", options: ["rendez-vous à quelle heure ?", "l'heure de mon rendez-vous.", "venir."], answer: "rendez-vous à quelle heure ?", exp: "Vous aviez rendez-vous à quelle heure ?" },
            { q: "3. Je suis désolé, j'ai ___", ar: "آسف، لديّ ظرف مانع.", options: ["un empêchement.", "venir.", "rendez-vous à quelle heure ?"], answer: "un empêchement.", exp: "j'ai un empêchement." },
            { q: "4. Je ne peux pas ___", ar: "لا أستطيع الحضور.", options: ["venir.", "mon rendez-vous à plus tard.", "un empêchement."], answer: "venir.", exp: "Je ne peux pas venir." },
            { q: "5. Je voudrais changer ___", ar: "أريد تغيير وقت موعدي.", options: ["l'heure de mon rendez-vous.", "venir.", "un empêchement."], answer: "l'heure de mon rendez-vous.", exp: "changer l'heure de mon rendez-vous." }
          ]
        },
        {
          id: "u8_p35_5",
          dlgIdx: 1,
          page: 35,
          num: "5 (ص 35)",
          title: "À vous ! — عدّل موعدًا من الاثنين إلى الجمعة، وألغِ موعد الخميس (ص 35)",
          type: "open"
        }
      ],
      mission: "1) احجز موعدًا عند طبيب الأسنان في أقرب وقت (ص 33). 2) اتصل لتأجيل موعدك من الاثنين الساعة 17 إلى الجمعة الساعة 17 لأن لديك ظرفًا طارئًا (ص 35).",
      modelAnswer: "Bonjour, je voudrais prendre rendez-vous avec le docteur Fournier, le plus tôt possible, s'il vous plaît. — Et pour modifier : Bonjour, j'avais rendez-vous lundi à 17 heures, mais j'ai un empêchement. Je voudrais le repousser à vendredi, à 17 heures."
    },

    9: {
      fullBook: true,
      bookPages: '36–41',
      dialogues: [
        {
          title: '1. Dans une station de métro (ص 36 · تسجيل 16)',
          shortTitle: 'محطة المترو · ص 36',
          audio: './audio/u9_d1.mp3',
          image: './img/u9_d1.jpg',
          introEnd: 11.65,
          turns: [
            { speaker: "Stéphanie", fr: "Monsieur, est-ce que je peux acheter des tickets ici ?", ar: "سيدي، هل يمكنني شراء تذاكر هنا؟", clip: [11.70, 15.10] },
            { speaker: "L'employé", fr: "Bien sûr, madame. Vous voulez un carnet ?", ar: "بالتأكيد يا مدام. هل تريدين دفتر تذاكر (carnet)؟", clip: [15.70, 17.30] },
            { speaker: "Stéphanie", fr: "Qu'est-ce que c'est, « un carnet » ?", ar: "ما معنى « un carnet »؟", clip: [18.10, 19.60] },
            { speaker: "L'employé", fr: "10 tickets de métro.", ar: "10 تذاكر مترو.", clip: [20.85, 21.65] },
            { speaker: "Stéphanie", fr: "D'accord. Un carnet, alors. Pour aller à l'Opéra-Bastille, à quelle station est-ce que je dois descendre ?", ar: "حسنًا. دفتر تذاكر إذن. للذهاب إلى أوبرا الباستيل، في أي محطة يجب أن أنزل؟", clip: [25.50, 32.00] },
            { speaker: "L'employé", fr: "Eh bien, vous devez descendre à la station « Bastille ».", ar: "حسنًا، يجب أن تنزلي في محطة « Bastille ».", clip: [32.50, 34.45] },
            { speaker: "Stéphanie", fr: "C'est direct ?", ar: "هل هو مباشر؟", clip: [34.75, 37.15] },
            { speaker: "L'employé", fr: "Non, vous devez changer à « Palais-Royal ».", ar: "لا، يجب أن تغيّري في محطة « Palais-Royal ».", clip: [38.20, 42.10] },
            { speaker: "Stéphanie", fr: "Il n'y a pas de bus direct ?", ar: "أليس هناك حافلة مباشرة؟", clip: [46.05, 48.10] },
            { speaker: "L'employé", fr: "Si, vous avez le 69.", ar: "بلى، لديكِ الحافلة رقم 69.", clip: [49.30, 51.15] },
            { speaker: "Stéphanie", fr: "Est-ce que je peux utiliser ce ticket ?", ar: "هل يمكنني استخدام هذه التذكرة؟", clip: [52.35, 54.05] },
            { speaker: "L'employé", fr: "Oui madame, ce sont les mêmes tickets pour le bus et pour le métro.", ar: "نعم يا مدام، هي نفس التذاكر للحافلة وللمترو.", clip: [54.25, 57.65] }
          ]
        },
        {
          title: '2. Dans une association sportive (ص 38 · تسجيل 17)',
          shortTitle: 'الجمعية الرياضية · ص 38',
          audio: './audio/u9_d2.mp3',
          image: './img/u9_d2.jpg',
          introEnd: 5.75,
          turns: [
            { speaker: "L'employé", fr: "Madame, je peux vous renseigner ?", ar: "سيدتي، هل يمكنني إفادتك؟", clip: [5.75, 7.00] },
            { speaker: "Françoise", fr: "Bonjour, je voudrais des renseignements sur votre association sportive, s'il vous plaît. Est-ce que vous avez une brochure ?", ar: "صباح الخير، أريد معلومات عن جمعيتكم الرياضية، من فضلك. هل لديكم كتيّب؟", clip: [7.30, 14.55] },
            { speaker: "L'employé", fr: "Bien sûr, madame. Voici une brochure avec toutes nos activités.", ar: "بالتأكيد يا مدام. تفضلي كتيّبًا بكل أنشطتنا.", clip: [14.95, 17.08] },
            { speaker: "Françoise", fr: "Est-ce que vous avez un site Internet ?", ar: "هل لديكم موقع على الإنترنت؟", clip: [19.95, 21.70] },
            { speaker: "L'employé", fr: "Non, pas encore !", ar: "لا، ليس بعد! (ملاحظة: في التسجيل الحديث يرد بوجود موقع إلكتروني)", clip: [22.00, 30.35] },
            { speaker: "Françoise", fr: "Est-ce que vous organisez des stages de tennis pendant les vacances ?", ar: "هل تنظمون دورات/معسكرات تنس خلال العطلات؟", clip: [31.15, 34.15] },
            { speaker: "L'employé", fr: "Oui, il y a des stages d'une semaine pendant les vacances scolaires.", ar: "نعم، هناك دورات مدتها أسبوع خلال العطلات المدرسية.", clip: [37.10, 39.65] },
            { speaker: "Françoise", fr: "Est-ce que je peux inscrire maintenant mes enfants au stage du mois de juillet ?", ar: "هل يمكنني تسجيل أطفالي الآن في دورة شهر يوليو؟", clip: [40.55, 43.20] },
            { speaker: "L'employé", fr: "Non, en fait, les inscriptions ne sont pas encore ouvertes. Vous pouvez faire l'inscription à partir du 1er juin.", ar: "لا، في الحقيقة التسجيل لم يُفتح بعد. يمكنكِ التسجيل ابتداءً من 1 يونيو.", clip: [44.25, 54.50] }
          ]
        },
        {
          title: "3. À l'office du tourisme (ص 40 · تسجيل 18)",
          shortTitle: 'مكتب السياحة · ص 40',
          audio: './audio/u9_d3.mp3',
          image: './img/u9_d3.jpg',
          introEnd: 5.15,
          turns: [
            { speaker: "Madame Collet", fr: "C'est le 14 juillet, demain. Qu'est-ce qui se passe, dans la ville ?", ar: "غدًا 14 يوليو. ماذا يحدث في المدينة؟", clip: [5.15, 8.15] },
            { speaker: "Renaud", fr: "Il y a un défilé qui commence vers 18 heures.", ar: "هناك عرض عسكري يبدأ حوالي الساعة السادسة مساءً.", clip: [8.35, 10.65] },
            { speaker: "Mme Collet", fr: "Le défilé part d'où ? Par où est-ce qu'il passe ?", ar: "من أين ينطلق العرض؟ ومن أين يمر؟", clip: [10.90, 14.25] },
            { speaker: "Renaud", fr: "Il passe par les grandes avenues de la ville. Le point de départ est place Colbert et le point d'arrivée est devant le château. Ensuite, il y a un feu d'artifice, bien sûr.", ar: "يمر عبر الشوارع الرئيسية في المدينة. نقطة الانطلاق هي ساحة كولبير ونقطة الوصول أمام القصر. وبعد ذلك هناك ألعاب نارية بالتأكيد.", clip: [16.20, 25.10] },
            { speaker: "Mme Collet", fr: "À quelle heure est-ce que le feu d'artifice commence ?", ar: "في أي ساعة تبدأ الألعاب النارية؟", clip: [25.50, 28.00] },
            { speaker: "Renaud", fr: "Quand la nuit tombe, vers 23 heures.", ar: "عندما يحل الليل، حوالي الحادية عشرة مساءً.", clip: [30.05, 32.05] },
            { speaker: "Mme Collet", fr: "D'où est-ce qu'on le voit le mieux ?", ar: "من أين نراها بشكل أفضل؟", clip: [32.30, 33.75] },
            { speaker: "Renaud", fr: "Je vous conseille d'aller devant le château, je pense que vous aurez une bonne vue.", ar: "أنصحك بالذهاب أمام القصر، أعتقد أنك ستحظين برؤية جيدة.", clip: [34.00, 37.35] },
            { speaker: "Mme Collet", fr: "Il n'y a pas de bal ?", ar: "ألا يوجد حفل رقص؟", clip: [40.20, 41.05] },
            { speaker: "Renaud", fr: "Mais si, bien sûr, il y a un grand bal sur la place de la Mairie.", ar: "بلى بالتأكيد، هناك حفل راقص كبير في ساحة البلدية.", clip: [41.20, 44.55] }
          ]
        }
      ],
      cards: [
        ["Où est-ce que je peux acheter des tickets ?", "أين يمكنني شراء التذاكر؟"],
        ["À quelle station est-ce que je dois descendre ?", "في أي محطة يجب أن أنزل؟"],
        ["Vous devez changer à Palais-Royal.", "يجب أن تغيّر في باليه-رويال."],
        ["C'est direct ?", "هل هو مباشر؟"],
        ["Je voudrais des renseignements, s'il vous plaît.", "أريد بعض المعلومات، من فضلك."],
        ["Est-ce que vous avez une brochure ?", "هل لديكم كتيّب؟"],
        ["Les inscriptions commencent à partir du 1er juin.", "يبدأ التسجيل ابتداءً من 1 يونيو."],
        ["Qu'est-ce qui se passe, dans la ville ?", "ماذا يحدث في المدينة؟"],
        ["À quelle heure est-ce que le feu d'artifice commence ?", "في أي ساعة تبدأ الألعاب النارية؟"],
        ["D'où est-ce qu'on le voit le mieux ?", "من أين نراه بشكل أفضل؟"]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Qu'est-ce que c'est ?", ar: "ما هذا؟" },
        { dlgIdx: 0, fr: "Il y a un bus ? Un métro ?", ar: "هل هناك حافلة؟ مترو؟" },
        { dlgIdx: 0, fr: "C'est direct ?", ar: "هل هو مباشر؟" },
        { dlgIdx: 0, fr: "Est-ce que je peux... ?", ar: "هل يمكنني...؟" },
        { dlgIdx: 0, fr: "À quelle station est-ce que je dois descendre ?", ar: "في أي محطة يجب أن أنزل؟" },
        { dlgIdx: 0, fr: "Est-ce que je dois changer ?", ar: "هل يجب أن أغيّر المواصلة؟" },
        { dlgIdx: 1, fr: "Je voudrais des renseignements sur...", ar: "أريد معلومات عن..." },
        { dlgIdx: 1, fr: "Est-ce que je peux avoir des renseignements sur... ?", ar: "هل يمكنني الحصول على معلومات عن...؟" },
        { dlgIdx: 1, fr: "Est-ce que vous avez une brochure, un dépliant... ?", ar: "هل لديكم كتيّب أو مطوية...؟" },
        { dlgIdx: 1, fr: "Est-ce qu'il y a... ?", ar: "هل يوجد...؟" },
        { dlgIdx: 1, fr: "Est-ce que je peux inscrire... mes enfants à... ?", ar: "هل يمكنني تسجيل أطفالي في...؟" },
        { dlgIdx: 1, fr: "Est-ce que je peux m'inscrire (moi-même) à... ?", ar: "هل يمكنني تسجيل نفسي في...؟" },
        { dlgIdx: 2, fr: "Qu'est-ce qui se passe ?", ar: "ماذا يحدث؟" },
        { dlgIdx: 2, fr: "À quelle heure est-ce que ça commence ?", ar: "في أي ساعة يبدأ؟" },
        { dlgIdx: 2, fr: "Par où est-ce qu'il passe ?", ar: "من أين يمر؟" },
        { dlgIdx: 2, fr: "D'où est-ce que on le voit le mieux ?", ar: "من أين نراه بشكل أفضل؟" },
        { dlgIdx: 2, fr: "Il n'y a pas de... ?", ar: "ألا يوجد...؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "devoir & pouvoir (ص 36)",
          items: [
            { fr: "devoir : je dois, tu dois, il doit, nous devons, vous devez, ils doivent", ar: "فعل يجب أن: Où est-ce que je dois descendre ? Qu'est-ce que je dois faire ?" },
            { fr: "pouvoir : je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent", ar: "فعل يستطيع / يمكن: Où est-ce que je peux acheter des tickets ? Est-ce que vous pouvez m'expliquer ?" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Quelques expressions de temps (ص 38)",
          items: [
            { fr: "maintenant · hier, aujourd'hui, demain", ar: "الآن · أمس، اليوم، غدًا." },
            { fr: "à partir de lundi, du 1er septembre, du mois de mai...", ar: "ابتداءً من (يوم الاثنين / أول سبتمبر / شهر مايو...)." },
            { fr: "pendant les vacances, l'été · en juillet, au mois de juillet", ar: "خلال العطلات/الصيف · في يوليو/في شهر يوليو." },
            { fr: "le stage du mois de juillet · un stage d'une semaine, de trois jours, d'été...", ar: "دورة شهر يوليو · دورة مدتها أسبوع / ثلاثة أيام / صيفية." }
          ]
        },
        {
          dlgIdx: 2,
          title: "La question complexe (ص 40)",
          items: [
            { fr: "Avec « est-ce que/qui » : Par où est-ce qu'on doit passer ? À quelle heure est-ce que ça commence ? D'où est-ce que vous venez ? À partir de quel âge est-ce qu'on peut participer ? Avec qui est-ce que tu vas au bal ? Qu'est-ce qui se passe ?", ar: "السؤال المركب باستخدام أداة استفهام + est-ce que/qui." },
            { fr: "Sous une forme familière : Le défilé part d'où ? Ça finit à quelle heure ? C'est ouvert jusqu'à quelle heure ?", ar: "الصيغة اليومية (العفوية): تأتي أداة الاستفهام في نهاية الجملة." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Dans les transports (ص 36)",
          arTitle: "في المواصلات",
          items: [
            { fr: "prendre le bus", ar: "يركب الحافلة" },
            { fr: "prendre le métro", ar: "يركب المترو" },
            { fr: "prendre le tramway", ar: "يركب الترام" },
            { fr: "prendre le 21, le 8, la ligne 6 (métro)", ar: "يركب خط 21 / 8 / خط المترو 6" },
            { fr: "un carnet (= 10 tickets)", ar: "دفتر تذاكر (= 10 تذاكر)" },
            { fr: "une station de métro", ar: "محطة مترو" },
            { fr: "un arrêt de bus", ar: "موقف حافلات" },
            { fr: "composter un ticket, un billet", ar: "يختم/يثقب التذكرة" },
            { fr: "changer de bus, de métro, de train", ar: "يغيّر الحافلة / المترو / القطار" },
            { fr: "changer à « Concorde »", ar: "يبدّل المواصلة في محطة « كونكورد »" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Dans une association sportive (ص 38)",
          arTitle: "في جمعية رياضية",
          items: [
            { fr: "une inscription", ar: "تسجيل / اشتراك" },
            { fr: "inscrire quelqu'un", ar: "يسجّل شخصًا ما" },
            { fr: "s'inscrire à un stage, à un cours", ar: "يسجّل نفسه في دورة" },
            { fr: "un dépliant / une brochure", ar: "مطوية / كتيّب تعريفي" },
            { fr: "un renseignement", ar: "معلومة / استعلام" },
            { fr: "une association sportive", ar: "جمعية رياضية" }
          ]
        },
        {
          dlgIdx: 2,
          title: "À l'office du tourisme (ص 40)",
          arTitle: "في مكتب السياحة",
          items: [
            { fr: "le 14 juillet", ar: "العيد الوطني الفرنسي (14 يوليو)" },
            { fr: "le défilé militaire", ar: "العرض العسكري" },
            { fr: "les drapeaux", ar: "الأعلام" },
            { fr: "voir le feu d'artifice", ar: "يشاهد الألعاب النارية" },
            { fr: "le bal", ar: "الحفل الراقص" },
            { fr: "s'amuser", ar: "يستمتع / يمرح" },
            { fr: "aller danser", ar: "يذهب للرقص" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque grammaticale (ص 36) : كلمة « Si ! » تعني « نعم / بلى » بعد سؤال منفي: — Vous n'aimez pas la musique ? — Si, j'aime la musique !" },
        { dlgIdx: 1, text: "Remarque de vocabulaire (ص 38) : عند سؤال الموظف « Je peux vous renseigner ? » يمكن الرد بـ « Oui, s'il vous plaît, je voudrais des renseignements sur... » أو « Non merci, je regarde, simplement. »." }
      ],
      activities: [
        {
          id: "u9_p37_1",
          dlgIdx: 0,
          page: 37,
          num: "1 (ص 37)",
          title: "Compréhension — الحوار 1 (المترو): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Stéphanie voudrait acheter dix tickets de métro.", ar: "ستيفاني تريد شراء عشر تذاكر مترو.", answer: true, exp: "صحيح: طلبت دفتر تذاكر (un carnet) وهو يساوي 10 تذاكر." },
            { q: "2. Le trajet est direct en métro.", ar: "المسار مباشر بالمترو.", answer: false, exp: "خطأ: يجب أن تغيّر في محطة Palais-Royal." },
            { q: "3. Le trajet est direct en bus.", ar: "المسار مباشر بالحافلة.", answer: true, exp: "صحيح: يوجد خط الحافلة المباشر رقم 69." },
            { q: "4. Les tickets de métro et de bus sont les mêmes.", ar: "تذاكر المترو والحافلة هي نفسها.", answer: true, exp: "صحيح: « ce sont les mêmes tickets pour le bus et pour le métro »." }
          ]
        },
        {
          id: "u9_p37_2",
          dlgIdx: 0,
          page: 37,
          num: "2 (ص 37)",
          title: "Grammaire — أكمل بـ « devoir » أو « pouvoir » حسب المعنى",
          type: "fill",
          items: [
            { prompt: "1. Est-ce que je ___ changer, pour aller à « Étoile » ?", ar: "هل يجب أن أغيّر المترو للذهاب إلى إتوال؟", answers: ["dois"], display: "dois" },
            { prompt: "2. Où est-ce que nous ___ acheter des tickets de bus ?", ar: "أين يمكننا شراء تذاكر الحافلة؟", answers: ["pouvons"], display: "pouvons" },
            { prompt: "3. Vous ___ m'expliquer comment ça marche ?", ar: "هل يمكنك أن تشرح لي كيف يعمل هذا؟", answers: ["pouvez"], display: "pouvez" },
            { prompt: "4. Où est-ce que nous ___ descendre, pour aller au musée d'Orsay ?", ar: "أين يجب أن ننزل للذهاب إلى متحف أورسيه؟", answers: ["devons"], display: "devons" },
            { prompt: "5. Est-ce que je ___ avoir un renseignement, s'il vous plaît ?", ar: "هل يمكنني الحصول على معلومة، من فضلك؟", answers: ["peux"], display: "peux" },
            { prompt: "6. Vous ___ changer à la station « Saint-Michel ».", ar: "يجب أن تغيّروا في محطة سان ميشيل.", answers: ["devez"], display: "devez" }
          ]
        },
        {
          id: "u9_p37_3",
          dlgIdx: 0,
          page: 37,
          num: "3 (ص 37)",
          title: "Vocabulaire — أكمل بمفردات المواصلات",
          type: "fill",
          items: [
            { prompt: "1. On prend le métro dans une ___.", ar: "نركب المترو من محطة مترو.", answers: ["station", "station de métro"], display: "station" },
            { prompt: "2. Ce n'est pas direct, vous devez ___ à « Châtelet ».", ar: "ليس مباشرًا، يجب أن تبدّل في شاتليه.", answers: ["changer"], display: "changer" },
            { prompt: "3. J'attends le bus à l'___.", ar: "أنتظر الحافلة في موقف الحافلات.", answers: ["arrêt", "arrêt de bus"], display: "arrêt" },
            { prompt: "4a. Nous devons acheter dix ___ de métro...", ar: "يجب أن نشتري عشر تذاكر مترو...", answers: ["tickets"], display: "tickets" },
            { prompt: "4b. ... c'est-à-dire un ___.", ar: "... أي دفتر تذاكر.", answers: ["carnet"], display: "carnet" },
            { prompt: "5. Je dois ___ le bus pour aller à mon bureau.", ar: "يجب أن أركب الحافلة للذهاب إلى مكتبي.", answers: ["prendre"], display: "prendre" },
            { prompt: "6. Quand on prend le bus, on doit ___ son billet.", ar: "عند ركوب الحافلة، يجب ختم التذكرة.", answers: ["composter"], display: "composter" }
          ]
        },
        {
          id: "u9_p37_4",
          dlgIdx: 0,
          page: 37,
          num: "4 (ص 37)",
          title: "Communication — اكتب السؤال المناسب للإجابة",
          type: "fill",
          items: [
            { prompt: "1. ___ ? — Non, vous devez changer à « République ».", ar: "اسأل: هل هو مباشر؟", answers: ["C'est direct", "Est-ce que c'est direct"], display: "C'est direct ?" },
            { prompt: "2. ___ ? — Ce sont 10 tickets de métro.", ar: "اسأل: ما هو « carnet »؟", answers: ["Qu'est-ce que c'est, un carnet", "Qu'est-ce que c'est, « un carnet »", "Qu'est-ce que c'est"], display: "Qu'est-ce que c'est, « un carnet » ?" },
            { prompt: "3. ___ ? — Vous devez descendre à la station « Louvre ».", ar: "اسأل: في أي محطة يجب أن أنزل؟", answers: ["À quelle station est-ce que je dois descendre", "À quelle station dois-je descendre", "Où est-ce que je dois descendre"], display: "À quelle station est-ce que je dois descendre ?" },
            { prompt: "4. ___ ? — Si, vous avez un bus direct, le 21.", ar: "اسأل بنفي: أليس هناك حافلة مباشرة؟", answers: ["Il n'y a pas de bus direct", "Est-ce qu'il n'y a pas de bus direct"], display: "Il n'y a pas de bus direct ?" },
            { prompt: "5. ___ ? — Oui, vous pouvez utiliser le même ticket.", ar: "اسأل: هل يمكنني استخدام نفس التذكرة؟", answers: ["Est-ce que je peux utiliser ce ticket", "Est-ce que je peux utiliser le même ticket", "Je peux utiliser le même ticket"], display: "Est-ce que je peux utiliser ce ticket ?" }
          ]
        },
        {
          id: "u9_p37_5",
          dlgIdx: 0,
          page: 37,
          num: "5 (ص 37)",
          title: "À vous ! — اسأل في الشارع عن حافلة أو ترام مباشر للوصول إلى الملعب (ص 37)",
          type: "open"
        },
        {
          id: "u9_p39_1",
          dlgIdx: 1,
          page: 39,
          num: "1 (ص 39)",
          title: "Compréhension — الحوار 2 (الجمعية الرياضية): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. L'employé ne donne pas de brochure.", ar: "الموظف لا يعطي كتيّبًا.", answer: false, exp: "خطأ: قال « Voici une brochure avec toutes nos activités »." },
            { q: "2. Il y a des cours de tennis pendant les vacances scolaires.", ar: "توجد دروس تنس خلال العطلات المدرسية.", answer: true, exp: "صحيح: توجد دورات مدتها أسبوع خلال العطلات المدرسية." },
            { q: "3. Françoise est arrivée trop tard pour inscrire ses enfants.", ar: "فرانسواز وصلت متأخرة جدًا لتسجيل أطفالها.", answer: false, exp: "خطأ: بل وصلت مبكرًا، لأن التسجيل لم يفتح بعد (يبدأ 1 يونيو)." }
          ]
        },
        {
          id: "u9_p39_2",
          dlgIdx: 1,
          page: 39,
          num: "2 (ص 39)",
          title: "Grammaire — أكمل بتعبير زمني مناسب (ص 39)",
          type: "fill",
          items: [
            { prompt: "1a. ___, nous sommes le 15 juin.", ar: "اليوم نحن في 15 يونيو.", answers: ["Aujourd'hui", "aujourd'hui"], display: "Aujourd'hui" },
            { prompt: "1b. ___, c'était le 14...", ar: "أمس كان 14...", answers: ["Hier", "hier"], display: "Hier" },
            { prompt: "1c. ... et ___, ce sera le 16 juin.", ar: "... وغدًا سيكون 16 يونيو.", answers: ["demain"], display: "demain" },
            { prompt: "2. Mes enfants vont suivre un stage de ski ___ les vacances de Noël.", ar: "أطفالي سيحضرون دورة تزلج خلال عطلة عيد الميلاد.", answers: ["pendant"], display: "pendant" },
            { prompt: "3. Je fais un stage de yoga ___ trois jours.", ar: "أقوم بدورة يوجا مدتها ثلاثة أيام.", answers: ["de"], display: "de" },
            { prompt: "4. Les inscriptions sont ouvertes ___ du 3 janvier.", ar: "التسجيل مفتوح ابتداءً من 3 يناير.", answers: ["à partir"], display: "à partir" },
            { prompt: "5a. Mon ami travaille ___ mois d'août...", ar: "صديقي يعمل في شهر أغسطس...", answers: ["au"], display: "au" },
            { prompt: "5b. ... mais il part en vacances ___ septembre.", ar: "... لكنه يسافر في إجازة في سبتمبر.", answers: ["en"], display: "en" }
          ]
        },
        {
          id: "u9_p39_3",
          dlgIdx: 1,
          page: 39,
          num: "3 (ص 39)",
          title: "Vocabulaire — اختر الكلمة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "1. Il lit un ___ à propos du club de gym.", ar: "يقرأ مطوية عن نادي الجيم.", options: ["dépliant", "renseignement"], answer: "dépliant", exp: "un dépliant = مطوية تعريفية." },
            { q: "2. Je voudrais ___ mon fils à un cours de judo.", ar: "أريد تسجيل ابني في درس جودو.", options: ["écrire", "inscrire"], answer: "inscrire", exp: "inscrire quelqu'un à = يسجّل شخصًا في." },
            { q: "3. Quand commencent les ___ ?", ar: "متى يبدأ التسجيل؟", options: ["inscriptions", "renseignements"], answer: "inscriptions", exp: "les inscriptions = مواعيد التسجيل." },
            { q: "4. Est-ce qu'il y a des ___ pendant les vacances ?", ar: "هل توجد دورات/معسكرات خلال العطلات؟", options: ["stages", "brochures"], answer: "stages", exp: "des stages = دورات تدريبية." },
            { q: "5. Il y a deux ___ sportives dans ma ville.", ar: "توجد جمعيتان رياضيتان في مدينتي.", options: ["inscriptions", "associations"], answer: "associations", exp: "associations sportives = جمعيات رياضية." }
          ]
        },
        {
          id: "u9_p39_4",
          dlgIdx: 1,
          page: 39,
          num: "4 (ص 39)",
          title: "Communication — من يتحدث: الموظف أم العميل؟",
          type: "mcq_group",
          items: [
            { q: "1. « Est-ce que je peux m'inscrire ? »", ar: "هل يمكنني تسجيل نفسي؟", options: ["L'employé", "Un client"], answer: "Un client", exp: "العميل هو من يطلب التسجيل." },
            { q: "2. « Je peux vous renseigner ? »", ar: "هل يمكنني إفادتك؟", options: ["L'employé", "Un client"], answer: "L'employé", exp: "الموظف يعرض تقديم المعلومات." },
            { q: "3. « Voici une brochure. »", ar: "تفضل كتيّبًا.", options: ["L'employé", "Un client"], answer: "L'employé", exp: "الموظف يقدم الكتيّب." },
            { q: "4. « Est-ce que je peux avoir des renseignements ? »", ar: "هل يمكنني الحصول على معلومات؟", options: ["L'employé", "Un client"], answer: "Un client", exp: "العميل يطلب معلومات." },
            { q: "5. « Est-ce que vous avez un site Internet ? »", ar: "هل لديكم موقع إلكتروني؟", options: ["L'employé", "Un client"], answer: "Un client", exp: "العميل يسأل عن الموقع." },
            { q: "6. « Les inscriptions ne sont pas ouvertes. »", ar: "التسجيل غير مفتوح بعد.", options: ["L'employé", "Un client"], answer: "L'employé", exp: "الموظف يوضح حالة التسجيل." },
            { q: "7. « Est-ce que vous avez une brochure ? »", ar: "هل لديكم كتيّب؟", options: ["L'employé", "Un client"], answer: "Un client", exp: "العميل يطلب الكتيّب." }
          ]
        },
        {
          id: "u9_p39_5",
          dlgIdx: 1,
          page: 39,
          num: "5 (ص 39)",
          title: "À vous ! — استعلم عن دورة مسرح للكبار وعن معسكر تزلج لمدة أسبوع (ص 39)",
          type: "open"
        },
        {
          id: "u9_p41_1",
          dlgIdx: 2,
          page: 41,
          num: "1 (ص 41)",
          title: "Compréhension — الحوار 3 (مكتب السياحة): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. La conversation se passe le 14 juillet.", ar: "المحادثة تدور يوم 14 يوليو.", answer: false, exp: "خطأ: قالت « C'est le 14 juillet, demain » أي أن المحادثة يوم 13 يوليو." },
            { q: "2. Le défilé commence quand la nuit tombe.", ar: "العرض يبدأ عند حلول الليل.", answer: false, exp: "خطأ: العرض يبدأ الساعة 18، أما الألعاب النارية فتبدأ عند حلول الليل (23:00)." },
            { q: "3. On voit bien le feu d'artifice devant le château.", ar: "نرى الألعاب النارية جيدًا أمام القصر.", answer: true, exp: "صحيح: نصحها بالذهاب أمام القصر للحصول على رؤية جيدة." }
          ]
        },
        {
          id: "u9_p41_2",
          dlgIdx: 2,
          page: 41,
          num: "2 (ص 41)",
          title: "Grammaire — حوّل الأسئلة إلى الصيغة اليومية (familier)",
          type: "fill",
          items: [
            { prompt: "1. À quelle heure est-ce que le bal commence ? → ___", ar: "في أي ساعة يبدأ الحفل الراقص؟ (بالصيغة اليومية)", answers: ["Le bal commence à quelle heure ?", "Le bal commence à quelle heure"], display: "Le bal commence à quelle heure ?" },
            { prompt: "2. Par où est-ce qu'on doit passer ? → ___", ar: "من أين يجب أن نمر؟", answers: ["On doit passer par où ?", "On doit passer par où"], display: "On doit passer par où ?" },
            { prompt: "3. Jusqu'à quelle heure est-ce que le musée est ouvert ? → ___", ar: "حتى أي ساعة المتحف مفتوح؟", answers: ["Le musée est ouvert jusqu'à quelle heure ?", "Le musée est ouvert jusqu'à quelle heure"], display: "Le musée est ouvert jusqu'à quelle heure ?" },
            { prompt: "4. D'où est-ce que vous venez ? → ___", ar: "من أين أنتم؟", answers: ["Vous venez d'où ?", "Vous venez d'où"], display: "Vous venez d'où ?" },
            { prompt: "5. Dans quelle région est-ce que tu habites ? → ___", ar: "في أي منطقة تسكن؟", answers: ["Tu habites dans quelle région ?", "Tu habites dans quelle région"], display: "Tu habites dans quelle région ?" },
            { prompt: "6. À partir de quel âge est-ce qu'on doit aller à l'école ? → ___", ar: "من أي سن يجب الذهاب للمدرسة؟", answers: ["On doit aller à l'école à partir de quel âge ?", "On doit aller à l'école à partir de quel âge"], display: "On doit aller à l'école à partir de quel âge ?" }
          ]
        },
        {
          id: "u9_p41_3",
          dlgIdx: 2,
          page: 41,
          num: "3 (ص 41)",
          title: "Grammaire — اكتب السؤال المناسب للإجابة (بصيغة عادية أو يومية)",
          type: "fill",
          items: [
            { prompt: "1. ___ ? — Ça finit à 22 heures.", ar: "في أي ساعة ينتهي؟", answers: ["À quelle heure est-ce que ça finit", "Ça finit à quelle heure"], display: "À quelle heure est-ce que ça finit ?" },
            { prompt: "2. ___ ? — Elle vient de Biarritz.", ar: "من أين تأتي؟", answers: ["D'où est-ce qu'elle vient", "Elle vient d'où"], display: "D'où est-ce qu'elle vient ?" },
            { prompt: "3. ___ ? — Tu dois passer par la rue Molière.", ar: "من أين يجب أن أمر؟", answers: ["Par où est-ce que je dois passer", "Je dois passer par où"], display: "Par où est-ce que je dois passer ?" },
            { prompt: "4. ___ ? — Le musée est ouvert jusqu'à 18 heures.", ar: "حتى أي ساعة المتحف مفتوح؟", answers: ["Jusqu'à quelle heure est-ce que le musée est ouvert", "Le musée est ouvert jusqu'à quelle heure"], display: "Jusqu'à quelle heure est-ce que le musée est ouvert ?" },
            { prompt: "5. ___ ? — Nous partons avec des amis.", ar: "مع من تسافرون؟", answers: ["Avec qui est-ce que vous partez", "Vous partez avec qui"], display: "Avec qui est-ce que vous partez ?" }
          ]
        },
        {
          id: "u9_p41_4",
          dlgIdx: 2,
          page: 41,
          num: "4 (ص 41)",
          title: "Vocabulaire — سمِّ مشاهد احتفال 14 يوليو (ص 41)",
          type: "fill",
          items: [
            { prompt: "1. ___ (رسم رقم 1)", ar: "الألعاب النارية في السماء", answers: ["le feu d'artifice", "un feu d'artifice", "feu d'artifice"], display: "le feu d'artifice" },
            { prompt: "2. ___ (رسم رقم 2)", ar: "العرض العسكري بالأعلام", answers: ["le défilé militaire", "un défilé militaire", "le défilé", "défilé"], display: "le défilé militaire" },
            { prompt: "3. ___ (رسم رقم 3)", ar: "الحفل الراقص الشعبي", answers: ["le bal", "un bal", "bal"], display: "le bal" }
          ]
        },
        {
          id: "u9_p41_5",
          dlgIdx: 2,
          page: 41,
          num: "5 (ص 41)",
          title: "À vous ! — جهز أسئلتك للاستعلام عن الكرنفال: العرض، الرؤية، الحفل الراقص (ص 41)",
          type: "open"
        }
      ],
      mission: "1) في المترو (ص 37): اسأل عن حافلة أو ترام مباشر للملعب وأين تنزل. 2) في الجمعية الرياضية (ص 39): استعلم عن دورة مسرح أو تزلج. 3) في مكتب السياحة (ص 41): اسأل عن موعد ومكان العرض والحفل في الكرنفال.",
      modelAnswer: "Excusez-moi, il y a un bus direct pour aller au stade ? Et à quel arrêt est-ce que je dois descendre ? — Bonjour, je voudrais des renseignements sur les cours de théâtre pour adultes. — Qu'est-ce qui se passe pour le carnaval ? Le défilé part d'où et à quelle heure ?"
    },

    10: {
      fullBook: true,
      bookPages: '42–43',
      dialogues: [
        {
          title: 'Dans une administration (ص 42 · تسجيل 19)',
          shortTitle: 'الإدارة الحكومية · ص 42',
          audio: './audio/u10_d1.mp3',
          image: './img/u10_d1.jpg',
          introEnd: 10.40,
          turns: [
            { speaker: "Nicolas", fr: "Bonjour, madame, je voudrais un renseignement, s'il vous plaît. Qu'est-ce que je dois faire pour obtenir un visa pour le Canada ?", ar: "صباح الخير يا مدام، أريد استعلامًا، من فضلك. ماذا يجب أن أفعل للحصول على تأشيرة لكندا؟", clip: [10.45, 15.55] },
            { speaker: "L'employée", fr: "Vous devez aller à l'ambassade du Canada avec les papiers nécessaires.", ar: "يجب أن تذهب إلى سفارة كندا ومعك الأوراق اللازمة.", clip: [16.25, 19.45] },
            { speaker: "Nicolas", fr: "Et quels papiers est-ce que je dois apporter ?", ar: "وما هي الأوراق التي يجب أن أحضرها؟", clip: [21.45, 23.15] },
            { speaker: "L'employée", fr: "Je ne sais pas, vous devez téléphoner à l'ambassade.", ar: "لا أعرف، يجب أن تتصل بالسفارة.", clip: [23.55, 27.18] },
            { speaker: "Nicolas", fr: "Est-ce qu'il faut un visa pour aller du Canada aux États-Unis ?", ar: "هل يلزم وجود تأشيرة للانتقال من كندا إلى الولايات المتحدة؟", clip: [27.45, 30.20] },
            { speaker: "L'employée", fr: "Je ne crois pas, mais vous devez demander à l'ambassade.", ar: "لا أعتقد، لكن يجب أن تسأل في السفارة.", clip: [30.55, 34.18] }
          ]
        }
      ],
      cards: [
        ["Qu'est-ce que je dois faire ?", "ماذا يجب أن أفعل؟"],
        ["Vous devez aller à l'ambassade du Canada.", "يجب أن تذهب إلى سفارة كندا."],
        ["Quels papiers est-ce que je dois apporter ?", "ما الأوراق التي يجب أن أحضرها؟"],
        ["Vous devez téléphoner à l'ambassade.", "يجب أن تتصل بالسفارة."],
        ["Est-ce qu'il faut un visa ?", "هل يلزم تأشيرة؟"],
        ["Il faut un passeport.", "يلزم جواز سفر."],
        ["Il faut une carte de séjour.", "تلزم بطاقة إقامة."],
        ["Vous devez faire la queue devant le guichet.", "يجب أن تقف في الطابور أمام الشباك."],
        ["Il faut bien parler français.", "يجب إجادة التحدث بالفرنسية."],
        ["Il faut prendre une assurance pour la voiture.", "يجب عمل تأمين للسيارة."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Le verbe « devoir » + infinitif : Qu'est-ce que je dois faire ? Vous devez aller à la mairie. Tu dois préparer tes valises.", ar: "فعل devoir + المصدر للتعبير عن إلزام شخصي." },
        { dlgIdx: 0, fr: "Il faut + nom : Il faut un visa. Il faut une carte de séjour.", ar: "Il faut + اسم للتعبير عن إلزام عام (ينطبق على الجميع)." },
        { dlgIdx: 0, fr: "Il faut + infinitif : Il faut bien parler français. Il faut prendre une assurance pour la voiture.", ar: "Il faut + مصدر للتعبير عن قاعدة أو ضرورة عامة للجميع." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "La préposition « à » (ص 42)",
          items: [
            { fr: "aller à Paris, à Naples (à + ville)", ar: "مع المدن نستخدم à مباشرةً: à Paris." },
            { fr: "arriver à l'ambassade (à l' + voyelle ou « h »)", ar: "مع المفرد المبدوء بمتحرك أو h صامتة نستخدم à l'." },
            { fr: "dîner au restaurant (au + nom masculin)", ar: "مع الاسم المفرد المذكر نستخدم au." },
            { fr: "venir à la poste (à la + nom féminin)", ar: "مع الاسم المفرد المؤنث نستخدم à la." },
            { fr: "commencer à... + infinitif · arriver à... + infinitif", ar: "بعض الأفعال يلحقها à + مصدر." },
            { fr: "demander à quelqu'un · téléphoner à quelqu'un · parler à quelqu'un", ar: "مع الأشخاص: Je demande à mon ami. Il téléphone à sa femme. Elle parle à ses voisins." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Dans une administration (ص 42)",
          arTitle: "في الإدارة الحكومية",
          items: [
            { fr: "une ambassade", ar: "سفارة" },
            { fr: "un consulat", ar: "قنصلية" },
            { fr: "une administration", ar: "مصلحة حكومية / إدارة" },
            { fr: "un bureau", ar: "مكتب" },
            { fr: "un passeport", ar: "جواز سفر" },
            { fr: "un visa", ar: "تأشيرة (فيزا)" },
            { fr: "un papier (administratif)", ar: "ورقة رسمية (مستند)" },
            { fr: "un document", ar: "وثيقة / مستند" },
            { fr: "faire la queue devant un guichet", ar: "يقف في الطابور أمام الشباك" },
            { fr: "la bureaucratie", ar: "البيروقراطية (الروتين الإداري)" }
          ]
        }
      ],
      activities: [
        {
          id: "u10_p43_1",
          dlgIdx: 0,
          page: 43,
          num: "1 (ص 43)",
          title: "Compréhension — الحوار: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Nicolas voudrait un nouveau passeport.", ar: "نيكولا يريد جواز سفر جديدًا.", answer: false, exp: "خطأ: يريد الحصول على تأشيرة لكندا (un visa pour le Canada)." },
            { q: "2. L'employée travaille à l'ambassade du Canada.", ar: "الموظفة تعمل في سفارة كندا.", answer: false, exp: "خطأ: أخبرته أن يذهب ويتصل بسفارة كندا، فهي لا تعمل هناك." },
            { q: "3. Un visa est obligatoire pour aller du Canada aux États-Unis.", ar: "التأشيرة إجبارية للذهاب من كندا إلى الولايات المتحدة.", answer: false, exp: "خطأ: قالت « Je ne crois pas, mais vous devez demander à l'ambassade »." }
          ]
        },
        {
          id: "u10_p43_2",
          dlgIdx: 0,
          page: 43,
          num: "2 (ص 43)",
          title: "Grammaire — أكمل بـ « à » (« à la / à l' / au / aux »)",
          type: "fill",
          items: [
            { prompt: "1. Nous dînons ___ maison.", ar: "نتناول العشاء في المنزل.", answers: ["à la"], display: "à la" },
            { prompt: "2. Il arrive ___ Lyon.", ar: "هو يصل إلى مدينة ليون.", answers: ["à"], display: "à" },
            { prompt: "3. Elle commence ___ comprendre.", ar: "هي تبدأ في الفهم.", answers: ["à"], display: "à" },
            { prompt: "4. Je vais ___ cinéma.", ar: "أنا ذاهب إلى السينما.", answers: ["au"], display: "au" },
            { prompt: "5. Ils partent ___ États-Unis.", ar: "هم مسافرون إلى الولايات المتحدة.", answers: ["aux"], display: "aux" },
            { prompt: "6. Elle va ___ aéroport.", ar: "هي ذاهبة إلى المطار.", answers: ["à l'"], display: "à l'" },
            { prompt: "7. Nous téléphonons ___ banque.", ar: "نتصل بالبنك.", answers: ["à la"], display: "à la" },
            { prompt: "8. Tu parles ___ employés.", ar: "أنت تتحدث إلى الموظفين.", answers: ["aux"], display: "aux" }
          ]
        },
        {
          id: "u10_p43_3",
          dlgIdx: 0,
          page: 43,
          num: "3 (ص 43)",
          title: "Vocabulaire — صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Un guichet est un document.", ar: "الشباك الإداري (guichet) هو مستند.", answer: false, exp: "خطأ: الشباك هو المكان الذي يقف أمامه المراجع لتقديم أوراقه." },
            { q: "2. Un visa est nécessaire pour aller dans certains pays.", ar: "التأشيرة ضرورية للسفر إلى بعض البلدان.", answer: true, exp: "صحيح." },
            { q: "3. On peut obtenir un visa dans une ambassade.", ar: "يمكن الحصول على تأشيرة من السفارة.", answer: true, exp: "صحيح." },
            { q: "4. Un consulat est un bureau.", ar: "القنصلية هي مكتب رسمي (دبلوماسي).", answer: true, exp: "صحيح." },
            { q: "5. Le passeport est une administration.", ar: "جواز السفر هو مصلحة حكومية.", answer: false, exp: "خطأ: جواز السفر وثيقة رسمية (un document) وليس مصلحة حكومية." }
          ]
        },
        {
          id: "u10_p43_4",
          dlgIdx: 0,
          page: 43,
          num: "4 (ص 43)",
          title: "Communication — أكمل بصيغة إلزام (« devoir » أو « il faut »)",
          type: "fill",
          items: [
            { prompt: "1. Je ___ aller au consulat de France pour obtenir mon visa.", ar: "يجب أن أذهب إلى قنصلية فرنسا...", answers: ["dois"], display: "dois" },
            { prompt: "2. ___ un passeport pour aller en Grèce ?", ar: "هل يلزم جواز سفر للذهاب إلى اليونان؟", answers: ["Il faut", "Faut-il", "Est-ce qu'il faut"], display: "Il faut" },
            { prompt: "3. Nous ___ demander un visa.", ar: "يجب أن نطلب تأشيرة.", answers: ["devons"], display: "devons" },
            { prompt: "4. ___ une assurance pour pouvoir conduire une voiture.", ar: "يلزم تأمين لتتمكن من قيادة سيارة.", answers: ["Il faut"], display: "Il faut" },
            { prompt: "5. ___ payer ses impôts.", ar: "يجب على المرء دفع ضرائبه (قاعدة عامة).", answers: ["Il faut"], display: "Il faut" },
            { prompt: "6. Je ___ apporter tous les documents nécessaires.", ar: "يجب أن أحضر كل المستندات اللازمة.", answers: ["dois"], display: "dois" },
            { prompt: "7. ___ aller à l'école à partir de 6 ans.", ar: "يجب الذهاب إلى المدرسة ابتداءً من سن 6 سنوات.", answers: ["Il faut"], display: "Il faut" },
            { prompt: "8. Vous ___ faire la queue.", ar: "يجب أن تقفوا في الطابور.", answers: ["devez"], display: "devez" }
          ]
        },
        {
          id: "u10_p43_5",
          dlgIdx: 0,
          page: 43,
          num: "5 (ص 43)",
          title: "À vous ! — أنت في إدارة حكومية وتسأل عن الأوراق اللازمة للسفر إلى اليابان (ص 43)",
          type: "open"
        }
      ],
      mission: "اسأل الموظف في الإدارة عن الأوراق المطلوبة للحصول على تأشيرة للسفر إلى اليابان باستخدام devoir و il faut (ص 43).",
      modelAnswer: "Bonjour, je voudrais un renseignement, s'il vous plaît. Qu'est-ce que je dois faire pour obtenir un visa pour le Japon ? Quels papiers est-ce que je dois apporter ? Est-ce qu'il faut un passeport et une photo ?"
    }
  };

  Object.keys(G2).forEach(function (k) {
    const idx = Number(k) - 1;
    if (window.COMM_DATA.units[idx]) {
      Object.assign(window.COMM_DATA.units[idx], G2[k]);
    }
  });
})();
