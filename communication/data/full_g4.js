// Complete, unabridged Group 4 (Units 16–20, Book pp. 60–69) from Communication Progressive du Français A1
(function () {
  if (!window.COMM_DATA || !Array.isArray(window.COMM_DATA.units)) return;

  const G4 = {
    16: {
      fullBook: true,
      bookPages: '60–61',
      dialogues: [
        {
          title: 'Une maison à louer (ص 60)',
          shortTitle: 'إعلان إيجار · ص 60',
          audio: './audio/u16_d1.mp3',
          image: './img/u16_d1.jpg',
          introEnd: 11.80,
          turns: [
            { speaker: "Judith", fr: "Bonjour, monsieur, je vous téléphone à propos d'une annonce que j'ai vue dans le journal. Vous pouvez me décrire un peu la maison que vous louez ?", ar: "صباح الخير يا سيدي، أتصل بك بخصوص إعلان رأيته في الجريدة. هل يمكنك أن تصف لي قليلًا المنزل الذي تؤجره؟", clip: [11.95, 18.40] },
            { speaker: "M. Allard", fr: "Oui, c'est une jolie maison ancienne, avec un petit jardin. Il y a trois chambres, une salle de séjour, deux salles de bains avec W.-C. et une cuisine.", ar: "نعم، إنه منزل قديم جميل، بحديقة صغيرة. فيه ثلاث غرف نوم، وغرفة معيشة، وحمامان مع مرحاض، ومطبخ.", clip: [18.60, 28.20] },
            { speaker: "Judith", fr: "La cuisine est équipée ?", ar: "هل المطبخ مجهز؟", clip: [31.65, 33.00] },
            { speaker: "M. Allard", fr: "Oui. Il y a une cuisinière électrique avec un four, un réfrigérateur naturellement, un four à micro-ondes...", ar: "نعم. يوجد موقد كهربائي بفرن، وثلاجة بالطبع، وميكروويف...", clip: [33.05, 39.30] },
            { speaker: "Judith", fr: "La maison fait combien de mètres carrés ?", ar: "كم مترًا مربعًا مساحة المنزل؟", clip: [39.40, 41.05] },
            { speaker: "M. Allard", fr: "Environ 90 m².", ar: "حوالي 90 مترًا مربعًا.", clip: [41.15, 42.90] },
            { speaker: "Judith", fr: "Et pour le linge de maison, est-ce qu'il y a des draps ?", ar: "وبالنسبة لمفروشات المنزل، هل توجد ملاءات سرير؟", clip: [45.25, 48.10] },
            { speaker: "M. Allard", fr: "Non, vous devez en apporter ou en louer.", ar: "لا، يجب أن تحضري معكِ أو تستأجري.", clip: [48.20, 51.40] },
            { speaker: "Judith", fr: "Il y a un lave-linge ?", ar: "هل توجد غسالة ملابس؟", clip: [52.50, 53.85] },
            { speaker: "M. Allard", fr: "Oui, il y en a un dans la cuisine.", ar: "نعم، توجد واحدة في المطبخ.", clip: [53.88, 55.60] }
          ]
        }
      ],
      cards: [
        ["Je vous téléphone à propos d'une annonce que j'ai vue dans le journal.", "أتصل بك بخصوص إعلان رأيته في الجريدة."],
        ["Vous pouvez me décrire un peu la maison que vous louez ?", "هل يمكنك أن تصف لي قليلًا المنزل الذي تؤجره؟"],
        ["C'est une jolie maison ancienne, avec un petit jardin.", "إنه منزل قديم جميل، بحديقة صغيرة."],
        ["La cuisine est équipée ?", "هل المطبخ مجهز؟"],
        ["La maison fait combien de mètres carrés ?", "كم مترًا مربعًا مساحة المنزل؟"],
        ["Elle fait quelle surface ?", "ما مساحتها؟"],
        ["Je voudrais quelques renseignements sur l'appartement.", "أريد بعض المعلومات عن الشقة."],
        ["Il y a un lave-linge ? — Oui, il y en a un dans la cuisine.", "هل توجد غسالة ملابس؟ — نعم، توجد واحدة في المطبخ."],
        ["Est-ce qu'il y a des draps ? — Non, il n'y en a pas.", "هل توجد ملاءات؟ — لا، لا يوجد."],
        ["Vous avez des enfants ? — Oui, j'en ai trois.", "هل لديك أطفال؟ — نعم، لدي ثلاثة."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je vous téléphone à propos de...", ar: "أتصل بك بخصوص..." },
        { dlgIdx: 0, fr: "J'ai lu une annonce dans le journal à propos de...", ar: "قرأت إعلانًا في الجريدة بخصوص..." },
        { dlgIdx: 0, fr: "Je voudrais quelques renseignements sur...", ar: "أريد بعض المعلومات عن..." },
        { dlgIdx: 0, fr: "Vous pouvez me décrire... ?", ar: "هل يمكنك أن تصف لي...؟" },
        { dlgIdx: 0, fr: "La maison fait combien de mètres carrés ?", ar: "كم مترًا مربعًا مساحة المنزل؟" },
        { dlgIdx: 0, fr: "Elle fait quelle surface ?", ar: "ما مساحتها؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le pronom personnel « en » (ص 60)",
          items: [
            { fr: "On ne précise pas combien : Il y a du papier ? — Oui, il y en a. · Tu as des crayons ? — Oui, j'en ai.", ar: "عند عدم تحديد العدد: يحل الضمير « en » محل الاسم المسبوق بـ du / de la / des." },
            { fr: "On précise la quantité : Il y a une terrasse ? — Oui, il y en a une. · Vous avez des enfants ? — Oui, j'en ai trois.", ar: "عند تحديد العدد أو الكمية: نُبقي العدد في نهاية الجملة بعد « en »." },
            { fr: "Forme négative : Tu as une voiture ? — Non, je n'en ai pas. · Il y a des draps ? — Non, il n'y en a pas.", ar: "في النفي: « n'en ... pas » دون ذكر العدد." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "La maison & le séjour (ص 60)",
          arTitle: "المنزل وغرفة المعيشة",
          items: [
            { fr: "une maison", ar: "منزل" },
            { fr: "un jardin", ar: "حديقة" },
            { fr: "un garage", ar: "جراج" },
            { fr: "une salle de séjour", ar: "غرفة معيشة" },
            { fr: "un canapé", ar: "كنبة (أريكة)" },
            { fr: "un fauteuil", ar: "كرسي بذراعين" }
          ]
        },
        {
          dlgIdx: 0,
          title: "La cuisine (ص 60)",
          arTitle: "المطبخ",
          items: [
            { fr: "une cuisine", ar: "مطبخ" },
            { fr: "une cuisinière", ar: "بوتاجاز" },
            { fr: "un four", ar: "فرن" },
            { fr: "un réfrigérateur", ar: "ثلاجة" },
            { fr: "un four à micro-ondes", ar: "فرن ميكروويف" },
            { fr: "un évier", ar: "حوض المطبخ" },
            { fr: "un lave-vaisselle", ar: "غسالة أطباق" }
          ]
        },
        {
          dlgIdx: 0,
          title: "La chambre & la salle de bains (ص 60)",
          arTitle: "غرفة النوم والحمام",
          items: [
            { fr: "une chambre", ar: "غرفة نوم" },
            { fr: "un lit", ar: "سرير" },
            { fr: "des draps", ar: "ملاءات سرير" },
            { fr: "le linge de maison", ar: "مفروشات المنزل" },
            { fr: "une salle de bains", ar: "حمام" },
            { fr: "une douche", ar: "دُش" },
            { fr: "un lavabo", ar: "حوض الحمام" },
            { fr: "une baignoire", ar: "بانيو" },
            { fr: "un lave-linge", ar: "غسالة ملابس" },
            { fr: "des toilettes = des W.-C.", ar: "مرحاض" }
          ]
        }
      ],
      activities: [
        {
          id: "u16_p61_1",
          dlgIdx: 0,
          page: 61,
          num: "1 (ص 61)",
          title: "Compréhension — الحوار (ص 61): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. La maison n'est pas moderne.", ar: "المنزل ليس حديثًا.", answer: true, exp: "صحيح: وصفه السيد ألارد بـ « une jolie maison ancienne » (منزل قديم جميل)." },
            { q: "2. Il y a des toilettes dans les salles de bains.", ar: "يوجد مرحاض في الحمامات.", answer: true, exp: "صحيح: قال « deux salles de bains avec W.-C. »." },
            { q: "3. Il y a un lave-vaisselle.", ar: "توجد غسالة أطباق.", answer: false, exp: "خطأ: يوجد « un lave-linge » (غسالة ملابس) في المطبخ، ولم تُذكر غسالة أطباق." }
          ]
        },
        {
          id: "u16_p61_2",
          dlgIdx: 0,
          page: 61,
          num: "2 (ص 61)",
          title: "Grammaire — أجب باستخدام الضمير « en » (مع تحديد الكمية عند الحاجة)",
          type: "fill",
          items: [
            { prompt: "1. Il y a un jardin ? — Oui, ___", ar: "نعم، يوجد واحد (مذكر).", answers: ["il y en a un", "il y en a un."], display: "il y en a un." },
            { prompt: "2. Il y a des touristes, dans la région ? — Oui, ___", ar: "نعم، يوجد (أو يوجد كثيرون).", answers: ["il y en a", "il y en a.", "il y en a beaucoup", "il y en a beaucoup."], display: "il y en a (beaucoup)." },
            { prompt: "3. Vous avez une voiture ? — Oui, ___", ar: "نعم، لدي واحدة (مؤنث).", answers: ["j'en ai une", "j'en ai une."], display: "j'en ai une." },
            { prompt: "4. Tu as un téléphone mobile ? — Non, ___", ar: "لا، ليس لدي.", answers: ["je n'en ai pas", "je n'en ai pas."], display: "je n'en ai pas." },
            { prompt: "5. Elle a des enfants ? — Oui, ___", ar: "نعم، لديها (أو لديها اثنان مثلًا).", answers: ["elle en a", "elle en a.", "elle en a deux", "elle en a trois", "elle en a un"], display: "elle en a (deux)." },
            { prompt: "6. Tu prends du thé ? — Oui, ___", ar: "نعم، آخذ (أشرب منه).", answers: ["j'en prends", "j'en prends.", "j'en prends un peu", "j'en prends souvent"], display: "j'en prends." },
            { prompt: "7. Vous avez des sandales ? — Non, ___", ar: "لا، ليس لدي.", answers: ["je n'en ai pas", "je n'en ai pas.", "nous n'en avons pas", "nous n'en avons pas."], display: "je n'en ai pas." },
            { prompt: "8. Tu mets des tomates dans la salade ? — Oui, ___", ar: "نعم، أضع منها (أو أضع اثنتين).", answers: ["j'en mets", "j'en mets.", "j'en mets deux", "j'en mets trois", "j'en mets un peu"], display: "j'en mets (deux)." }
          ]
        },
        {
          id: "u16_p61_3",
          dlgIdx: 0,
          page: 61,
          num: "3 (ص 61)",
          title: "Vocabulaire — اربط كل غرض بالغرفة المناسبة",
          type: "mcq_group",
          items: [
            { q: "1. un évier", ar: "حوض المطبخ", options: ["une salle de séjour", "une cuisine", "une chambre", "une salle de bains"], answer: "une cuisine", exp: "un évier هو حوض المطبخ (في cuisine)." },
            { q: "2. un lavabo", ar: "حوض غسيل الوجه واليدين", options: ["une salle de séjour", "une cuisine", "une chambre", "une salle de bains"], answer: "une salle de bains", exp: "un lavabo يوجد في الحمام (une salle de bains)." },
            { q: "3. un fauteuil", ar: "كرسي بذراعين", options: ["une salle de séjour", "une cuisine", "une chambre", "une salle de bains"], answer: "une salle de séjour", exp: "الكرسي بذراعين يكون في غرفة المعيشة (une salle de séjour)." },
            { q: "4. un lit", ar: "سرير", options: ["une salle de séjour", "une cuisine", "une chambre", "une salle de bains"], answer: "une chambre", exp: "السرير في غرفة النوم (une chambre)." },
            { q: "5. un canapé", ar: "كنبة (أريكة)", options: ["une salle de séjour", "une cuisine", "une chambre", "une salle de bains"], answer: "une salle de séjour", exp: "الكنبة تكون في غرفة المعيشة (une salle de séjour)." },
            { q: "6. une douche", ar: "دُش", options: ["une salle de séjour", "une cuisine", "une chambre", "une salle de bains"], answer: "une salle de bains", exp: "الدش في الحمام (une salle de bains)." },
            { q: "7. un four", ar: "فرن", options: ["une salle de séjour", "une cuisine", "une chambre", "une salle de bains"], answer: "une cuisine", exp: "الفرن في المطبخ (une cuisine)." }
          ]
        },
        {
          id: "u16_p61_4",
          dlgIdx: 0,
          page: 61,
          num: "4 (ص 61)",
          title: "Communication — ماذا تقول في المواقف التالية؟",
          type: "fill",
          items: [
            { prompt: "1. Vous demandez la description d'un appartement : ___", ar: "تطلب وصف شقة.", answers: ["Vous pouvez me décrire l'appartement ?", "Vous pouvez me décrire un peu l'appartement ?", "Pouvez-vous me décrire l'appartement ?"], display: "Vous pouvez me décrire l'appartement ?" },
            { prompt: "2. Vous voulez connaître la surface de l'appartement : ___", ar: "تريد معرفة مساحة الشقة.", answers: ["L'appartement fait combien de mètres carrés ?", "Il fait quelle surface ?", "Quelle est la surface de l'appartement ?"], display: "Il fait quelle surface ? / L'appartement fait combien de mètres carrés ?" },
            { prompt: "3. Vous téléphonez à un propriétaire : ___", ar: "تتصل بمالك العقار.", answers: ["Bonjour, monsieur, je vous téléphone à propos de...", "Bonjour, je vous téléphone à propos de l'annonce.", "Je vous téléphone à propos de..."], display: "Bonjour, je vous téléphone à propos de..." },
            { prompt: "4. Vous demandez des renseignements sur l'appartement : ___", ar: "تطلب معلومات عن الشقة.", answers: ["Je voudrais quelques renseignements sur l'appartement.", "Je voudrais quelques renseignements sur...", "Est-ce que je peux avoir des renseignements sur l'appartement ?"], display: "Je voudrais quelques renseignements sur l'appartement." },
            { prompt: "5. Vous parlez d'une annonce que vous avez vue dans le journal : ___", ar: "تتحدث عن إعلان رأيته في الجريدة.", answers: ["J'ai lu une annonce dans le journal à propos de...", "Je vous téléphone à propos d'une annonce que j'ai vue dans le journal.", "J'ai vu une annonce dans le journal."], display: "J'ai lu une annonce dans le journal à propos de..." }
          ]
        },
        {
          id: "u16_p61_5",
          dlgIdx: 0,
          page: 61,
          num: "5 (ص 61)",
          title: "À vous ! — اتصل بمالك شقة على الشاطئ للاستفسار",
          type: "open"
        }
      ],
      mission: "اتصل بمالك شقة للإيجار على الشاطئ (ص 61): اسأل عن المساحة وعدد الغرف وتجهيز المطبخ وتوفر الملاءات والغسالة.",
      modelAnswer: "Bonjour, monsieur, je vous téléphone à propos d'une annonce que j'ai vue dans le journal. Je voudrais quelques renseignements sur l'appartement à louer. Vous pouvez me le décrire ? Il fait quelle surface ? Il y a combien de chambres ? La cuisine est équipée ? Est-ce qu'il y a des draps et un lave-linge ?"
    },

    17: {
      fullBook: true,
      bookPages: '62–63',
      dialogues: [
        {
          title: 'À propos des vacances (ص 62)',
          shortTitle: 'المقارنة والعطلة · ص 62',
          audio: './audio/u17_d1.mp3',
          image: './img/u17_d1.jpg',
          introEnd: 11.40,
          turns: [
            { speaker: "Barbara", fr: "Alors, qu'est-ce que tu en penses ? On va en Bretagne ou en Normandie ?", ar: "إذن، ما رأيك؟ هل نذهب إلى بريتاني أم إلى نورماندي؟", clip: [11.60, 14.90] },
            { speaker: "Brigitte", fr: "Moi, je préfère la Bretagne, c'est plus beau.", ar: "أنا أفضل بريتاني، إنها أجمل.", clip: [14.95, 17.00] },
            { speaker: "Barbara", fr: "Oui, c'est vrai, c'est magnifique, mais la Normandie aussi, et c'est moins loin !", ar: "نعم، صحيح، إنها رائعة، ولكن نورماندي أيضًا رائعة، وهي أقل بعدًا!", clip: [17.05, 21.15] },
            { speaker: "Brigitte", fr: "Oui, mais en Bretagne, il y a plus de choses à voir !", ar: "نعم، ولكن في بريتاني يوجد أشياء أكثر للمشاهدة!", clip: [23.50, 26.20] },
            { speaker: "Barbara", fr: "En Normandie, il y a plus de grandes plages, et pour les enfants, c'est mieux !", ar: "في نورماندي يوجد شواطئ كبيرة أكثر، وبالنسبة للأطفال، هذا أفضل!", clip: [26.50, 31.00] },
            { speaker: "Brigitte", fr: "Je ne pense pas. Sur une plus petite plage, avec des rochers, les enfants jouent plus facilement.", ar: "لا أعتقد ذلك. على شاطئ أصغر، مع صخور، يلعب الأطفال بسهولة أكبر.", clip: [33.75, 39.60] },
            { speaker: "Barbara", fr: "Donc, la Bretagne est aussi jolie que la Normandie... Impossible de choisir ! Alors, si on allait en Provence ?", ar: "إذن، بريتاني جميلة بقدر جمال نورماندي... مستحيل الاختيار! إذن، ما رأيك لو ذهبنا إلى بروفانس؟", clip: [39.90, 47.45] },
            { speaker: "Brigitte", fr: "(rires)", ar: "(ضحك)", clip: [47.80, 49.30] }
          ]
        }
      ],
      cards: [
        ["Moi, je préfère la Bretagne, c'est plus beau.", "أنا أفضل بريتاني، إنها أجمل."],
        ["La Normandie aussi, et c'est moins loin !", "نورماندي أيضًا، وهي أقل بعدًا!"],
        ["En Bretagne, il y a plus de choses à voir !", "في بريتاني يوجد أشياء أكثر للمشاهدة!"],
        ["La Bretagne est aussi jolie que la Normandie.", "بريتاني جميلة بقدر نورماندي."],
        ["Pour les enfants, c'est mieux !", "بالنسبة للأطفال، هذا أفضل!"],
        ["Le restaurant est meilleur que l'autre.", "المطعم أفضل من الآخر."],
        ["Cette ville est moins loin que Paris.", "هذه المدينة أقل بعدًا من باريس."],
        ["C'est beaucoup plus beau !", "إنه أجمل بكثير!"],
        ["Il y a autant de musées que de parcs.", "يوجد نفس عدد المتاحف والحدائق."],
        ["C'est mieux de partir tôt.", "من الأفضل أن نغادر مبكرًا."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "C'est une plus belle région que...", ar: "إنها منطقة أجمل من..." },
        { dlgIdx: 0, fr: "Il y a plus de choses à voir que...", ar: "يوجد أشياء أكثر للمشاهدة من..." },
        { dlgIdx: 0, fr: "Le restaurant est meilleur que l'autre.", ar: "المطعم أفضل من الآخر." },
        { dlgIdx: 0, fr: "La plage est plus belle que l'autre.", ar: "الشاطئ أجمل من الآخر." },
        { dlgIdx: 0, fr: "Cette ville est moins loin que...", ar: "هذه المدينة أقل بعدًا من..." },
        { dlgIdx: 0, fr: "C'est mieux de... (+ infinitif)", ar: "من الأفضل أن..." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le comparatif — avec adjectif ou adverbe (ص 62)",
          items: [
            { fr: "plus grand, plus loin, plus lentement... que", ar: "أكثر ... من (للمقارنة بالصفة أو الظرف)." },
            { fr: "moins agréable, moins loin, moins facilement... que", ar: "أقل ... من." },
            { fr: "aussi grand, aussi loin, aussi lentement... que", ar: "بنفس درجة ... مثل (تساوي)." },
            { fr: "Ne dites pas « plus bon » → dites « meilleur » · Ne dites pas « plus bien » → dites « mieux ».", ar: "تحذير مهم: نقول meilleur (للاسم/الصفة) وmieux (للظرف/الفعل)، ولا نقول أبدًا plus bon أو plus bien." }
          ]
        },
        {
          dlgIdx: 0,
          title: "Le comparatif — avec un nom (ص 62)",
          items: [
            { fr: "plus de monuments, plus de possibilités, plus de touristes... que", ar: "عدد/كمية أكبر من ... مقارنة بـ (plus de + اسم)." },
            { fr: "moins de choses à voir, moins d'hôtels, moins de jardins... que", ar: "أقل من ... (moins de + اسم)." },
            { fr: "autant de choses à voir, autant d'amis... que", ar: "نفس القدر/العدد من ... (autant de + اسم)." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Le tourisme et la nature (ص 62)",
          arTitle: "السياحة والطبيعة",
          items: [
            { fr: "une région touristique", ar: "منطقة سياحية" },
            { fr: "pittoresque", ar: "خلابة / ساحرة" },
            { fr: "une plage", ar: "شاطئ" },
            { fr: "du sable", ar: "رمال" },
            { fr: "des rochers", ar: "صخور" },
            { fr: "des coquillages", ar: "أصداف" },
            { fr: "des choses à voir", ar: "أشياء تستحق المشاهدة" },
            { fr: "des choses à visiter", ar: "أماكن للزيارة" },
            { fr: "un monument historique", ar: "معلم تاريخي" },
            { fr: "une petite route de campagne", ar: "طريق ريفي صغير" },
            { fr: "un parc naturel", ar: "محمية / حديقة طبيعية" },
            { fr: "des activités pour les enfants", ar: "أنشطة للأطفال" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque (ص 62) : يمكن إضافة ظرف لتقوية المقارنة مثل « beaucoup » أو « encore »: « C'est beaucoup / encore plus beau ! » (إنه أجمل بكثير / أكثر جمالًا!)." }
      ],
      activities: [
        {
          id: "u17_p63_1",
          dlgIdx: 0,
          page: 63,
          num: "1 (ص 63)",
          title: "Compréhension — الحوار (ص 63): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Brigitte trouve la Bretagne plus belle que la Normandie.", ar: "ترى بريجيت أن بريتاني أجمل من نورماندي.", answer: true, exp: "صحيح: قالت « Moi, je préfère la Bretagne, c'est plus beau »." },
            { q: "2. Barbara préfère la Normandie.", ar: "باربرا تفضل نورماندي.", answer: false, exp: "خطأ: قالت إن الاثنتين جميلتان وإن الاختيار مستحيل (« Impossible de choisir ! ») واقترحت بروفانس." },
            { q: "3. Brigitte trouve la Provence encore plus belle que la Bretagne.", ar: "ترى بريجيت أن بروفانس أجمل من بريتاني.", answer: false, exp: "خطأ: لم تقل ذلك، بل ضحكت فقط عند سماع الاقتراح." }
          ]
        },
        {
          id: "u17_p63_2",
          dlgIdx: 0,
          page: 63,
          num: "2 (ص 63)",
          title: "Grammaire — قارن بين المدن والمعطيات التالية",
          type: "fill",
          items: [
            { prompt: "1. Narbonne (45 000 hab.) / Montpellier (210 000 hab.) → Montpellier a ___ Narbonne.", ar: "مونبلييه بها سكان أكثر من ناربون.", answers: ["plus d'habitants que", "plus d'habitants que "], display: "plus d'habitants que" },
            { prompt: "2. Beaune-Dijon (40 km) / Paris-Dijon (310 km) → Beaune est ___ de Dijon que Paris.", ar: "بون أقل بعدًا عن ديجون من باريس.", answers: ["moins loin", "plus près"], display: "moins loin" },
            { prompt: "3. Lille (1 musée) / Marseille (5 musées) → Marseille a ___ Lille.", ar: "مارسيليا بها متاحف أكثر من ليل.", answers: ["plus de musées que"], display: "plus de musées que" },
            { prompt: "4. Clermont-Ferrand (140 000 hab.) / Angers (140 000 hab.) → Clermont-Ferrand a ___ Angers.", ar: "كليرمون-فيران بها نفس عدد سكان أنجيه.", answers: ["autant d'habitants que"], display: "autant d'habitants que" }
          ]
        },
        {
          id: "u17_p63_3",
          dlgIdx: 0,
          page: 63,
          num: "3 (ص 63)",
          title: "Vocabulaire — أكمل الجمل بالكلمة المناسبة (ص 63)",
          type: "fill",
          items: [
            { prompt: "1. C'est une région jolie et intéressante, elle est ___.", ar: "إنها منطقة جميلة ومثيرة للاهتمام، إنها خلابة (أو سياحية).", answers: ["pittoresque", "touristique"], display: "pittoresque" },
            { prompt: "2a. Au bord de la mer, sur la ___...", ar: "على شاطئ البحر، على الشاطئ...", answers: ["plage"], display: "plage" },
            { prompt: "2b. ... les enfants ramassent des ___.", ar: "... يجمع الأطفال الأصداف (أو الرمال).", answers: ["coquillages"], display: "coquillages" },
            { prompt: "3. En France, il y a beaucoup de ___ historiques à visiter.", ar: "في فرنسا يوجد الكثير من المعالم التاريخية للزيارة.", answers: ["monuments"], display: "monuments" },
            { prompt: "4. Quand on aime la nature, les arbres, les chemins, il est agréable de se promener dans un ___.", ar: "عندما نحب الطبيعة والأشجار والممرات، من اللطيف التنزه في محمية طبيعية.", answers: ["parc naturel"], display: "parc naturel" },
            { prompt: "5. Le Mont-Saint-Michel est visité par beaucoup de touristes, c'est un lieu très ___.", ar: "جبل سان ميشيل يزوره الكثير من السياح، إنه مكان سياحي جدًا.", answers: ["touristique"], display: "touristique" }
          ]
        },
        {
          id: "u17_p63_4",
          dlgIdx: 0,
          page: 63,
          num: "4 (ص 63)",
          title: "À vous ! — قارن بين منطقتين، مدينتين، فريقين رياضيين، ومتحفين في بلدك",
          type: "open"
        }
      ],
      mission: "قارن بين مدينتين أو منطقتين تحبهما باستخدام plus... que وmoins... que وaussi... que وplus de / autant de وmeilleur / mieux (ص 63).",
      modelAnswer: "Alexandrie est moins grande que Le Caire, mais elle est plus calme. À Alexandrie, il y a plus de plages, et au Caire, il y a autant de monuments historiques à voir. En été, le climat au bord de la mer est meilleur !"
    },

    18: {
      fullBook: true,
      bookPages: '64–65',
      dialogues: [
        {
          title: "Avant une fête d'anniversaire (ص 64)",
          shortTitle: 'تمييز الأشياء · ص 64',
          audio: './audio/u18_d1.mp3',
          image: './img/u18_d1.jpg',
          introEnd: 11.10,
          turns: [
            { speaker: "Louise", fr: "Quelle nappe est-ce qu'on met ?", ar: "أي مفرش مائدة نضع؟", clip: [11.25, 12.50] },
            { speaker: "Julie", fr: "La blanche, c'est la plus jolie.", ar: "الأبيض، إنه الأجمل.", clip: [12.65, 14.35] },
            { speaker: "Louise", fr: "Celle-ci ?", ar: "هذا؟", clip: [14.55, 15.20] },
            { speaker: "Julie", fr: "Non, celle qui est dans le placard du bas !", ar: "لا، الذي في الدولاب السفلي!", clip: [15.25, 18.00] },
            { speaker: "Louise", fr: "Quels verres est-ce que tu préfères ?", ar: "أي أكواب تفضلين؟", clip: [21.25, 22.75] },
            { speaker: "Julie", fr: "Ceux qui sont dans le buffet, sur l'étagère du haut.", ar: "تلك الموجودة في البوفيه، على الرف العلوي.", clip: [23.15, 27.05] },
            { speaker: "Louise", fr: "Je prends les assiettes qui sont au-dessous ?", ar: "هل آخذ الأطباق الموجودة في الأسفل؟", clip: [31.15, 33.30] },
            { speaker: "Julie", fr: "Oui, celles qui ont un motif bleu.", ar: "نعم، تلك التي عليها زخرفة زرقاء.", clip: [33.38, 36.05] }
          ]
        }
      ],
      cards: [
        ["Quelle nappe est-ce qu'on met ? — La blanche.", "أي مفرش نضع؟ — الأبيض."],
        ["Celle qui est dans le placard du bas !", "الذي في الدولاب السفلي!"],
        ["Ceux qui sont dans le buffet, sur l'étagère du haut.", "تلك التي في البوفيه، على الرف العلوي."],
        ["Celles qui ont un motif bleu.", "تلك التي عليها زخرفة زرقاء."],
        ["L'étagère du haut, du bas, du milieu.", "الرف العلوي، السفلي، الأوسط."],
        ["Le placard de droite, de gauche.", "الدولاب الذي على اليمين، على اليسار."],
        ["Les assiettes qui sont au-dessus, au-dessous.", "الأطباق الموجودة في الأعلى، في الأسفل."],
        ["Celui qui a un motif noir et blanc.", "الذي عليه نقشة بالأبيض والأسود."],
        ["Celle qui a des rayures jaunes.", "التي عليها خطوط صفراء."],
        ["Je préfère les bleues et les petits verres.", "أفضل الزرقاء والأكواب الصغيرة."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "L'étagère du haut, du bas, du milieu.", ar: "الرف العلوي، السفلي، الأوسط." },
        { dlgIdx: 0, fr: "Le placard de droite, de gauche.", ar: "الدولاب الذي على اليمين، على اليسار." },
        { dlgIdx: 0, fr: "Les assiettes qui sont au-dessus, au-dessous.", ar: "الأطباق الموجودة في الأعلى، في الأسفل." },
        { dlgIdx: 0, fr: "Les bleues, les noires, la rouge, les grands, la petite.", ar: "الزرقاء، السوداء، الحمراء، الكبيرة (جمع مذكر)، الصغيرة (مؤنث)." },
        { dlgIdx: 0, fr: "Celui qui a un motif noir et blanc. Celle qui a des rayures jaunes.", ar: "الذي عليه نقشة أبيض وأسود. التي عليها خطوط صفراء." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Les pronoms démonstratifs (ص 64)",
          items: [
            { fr: "la nappe → celle qui est dans le placard · le vase → celui que je préfère", ar: "للمفرد المؤنث: celle — وللمفرد المذكر: celui (متبوعة بـ qui / que / de...)." },
            { fr: "les serviettes → celles qui sont devant · les verres → ceux qui sont bleus", ar: "لجمع المؤنث: celles — ولجمع المذكر: ceux." },
            { fr: "Pour une couleur ou une taille : la nappe bleue → la bleue · les serviettes blanches → les blanches · les petits verres → les petits", ar: "مع اللون أو الحجم نستخدم أداة التعريف + الصفة مباشرة (la bleue, les petits)." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "La nappe & la vaisselle (ص 64)",
          arTitle: "المفرش والأواني",
          items: [
            { fr: "la nappe", ar: "مفرش المائدة" },
            { fr: "les serviettes", ar: "فوط المائدة" },
            { fr: "la vaisselle", ar: "أطقم الأطباق والأواني" },
            { fr: "une assiette plate", ar: "طبق مسطح" },
            { fr: "une assiette à soupe", ar: "طبق شوربة" },
            { fr: "une assiette à dessert", ar: "طبق حلوى" },
            { fr: "un plat (pour servir)", ar: "طبق تقديم كبير (سرفيس)" },
            { fr: "un saladier", ar: "وعاء سلطة" }
          ]
        },
        {
          dlgIdx: 0,
          title: "Les couverts, verres & corbeilles (ص 64)",
          arTitle: "أدوات المائدة والأكواب",
          items: [
            { fr: "les couverts", ar: "أدوات المائدة" },
            { fr: "une fourchette", ar: "شوكة" },
            { fr: "un couteau", ar: "سكين" },
            { fr: "une cuiller", ar: "ملعقة" },
            { fr: "un couteau à fromage", ar: "سكين جبن" },
            { fr: "un verre", ar: "كوب" },
            { fr: "une carafe d'eau", ar: "إبريق ماء" },
            { fr: "une bouteille de vin", ar: "زجاجة نبيذ" },
            { fr: "un plateau", ar: "صينية تقديم" },
            { fr: "une corbeille à pain", ar: "سلة خبز" },
            { fr: "une corbeille de fruits", ar: "سلة فواكه" }
          ]
        }
      ],
      activities: [
        {
          id: "u18_p65_1",
          dlgIdx: 0,
          page: 65,
          num: "1 (ص 65)",
          title: "Compréhension — الحوار (ص 65): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. La nappe blanche est sur l'étagère du haut.", ar: "المفرش الأبيض على الرف العلوي.", answer: false, exp: "خطأ: المفرش الأبيض في الدولاب السفلي (« dans le placard du bas »)." },
            { q: "2. Louise va prendre les verres dans un placard.", ar: "ستأخذ لويز الأكواب من دولاب.", answer: false, exp: "خطأ: الأكواب في البوفيه على الرف العلوي (« dans le buffet, sur l'étagère du haut »)." },
            { q: "3. Les assiettes sont bleues.", ar: "الأطباق لونها أزرق بالكامل.", answer: false, exp: "خطأ: الأطباق عليها زخرفة زرقاء (« ont un motif bleu ») وليست زرقاء بالكامل." }
          ]
        },
        {
          id: "u18_p65_2",
          dlgIdx: 0,
          page: 65,
          num: "2 (ص 65)",
          title: "Grammaire — أكمل بـ « celui/celle/ceux/celles » أو « le/la/les »",
          type: "fill",
          items: [
            { prompt: "1. Je vais acheter ce pantalon. — Lequel ? — ___ noir.", ar: "الأسود (لون + مذكر مفرد).", answers: ["Le", "le"], display: "Le" },
            { prompt: "2. Où sont les assiettes ? — Lesquelles ? — ___ que j'ai lavées.", ar: "اللواتي غسلتها (جمع مؤنث + que).", answers: ["Celles", "celles"], display: "Celles" },
            { prompt: "3. Je cherche la boîte. — Laquelle ? — ___ verte.", ar: "الخضراء (لون + مؤنث مفرد).", answers: ["La", "la"], display: "La" },
            { prompt: "4. Tu as vu les verres ? — Lesquels ? — ___ que j'ai achetés hier.", ar: "التي اشتريتها أمس (جمع مذكر + que).", answers: ["Ceux", "ceux"], display: "Ceux" },
            { prompt: "5. Où est mon stylo ? — Lequel ? — ___ qui était là.", ar: "الذي كان هنا (مذكر مفرد + qui).", answers: ["Celui", "celui"], display: "Celui" },
            { prompt: "6. Quelle nappe veux-tu mettre ? — ___ qui a un motif vert et jaune.", ar: "التي عليها نقشة خضراء وصفراء (مؤنث مفرد + qui).", answers: ["Celle", "celle"], display: "Celle" }
          ]
        },
        {
          id: "u18_p65_3",
          dlgIdx: 0,
          page: 65,
          num: "3 (ص 65)",
          title: "Vocabulaire — سمِّ أدوات المائدة الـ 12 في رسم الكتاب (ص 65)",
          type: "fill",
          items: [
            { prompt: "1. ___ (المفرش الذي يغطي الطاولة)", ar: "مفرش المائدة (رقم 1)", answers: ["la nappe", "une nappe", "nappe"], display: "la nappe" },
            { prompt: "2. ___ (القماش البرتقالي المطوي فوق الطبق)", ar: "فوطة المائدة (رقم 2)", answers: ["la serviette", "une serviette", "serviette"], display: "la serviette" },
            { prompt: "3. ___ (الشرب منه)", ar: "الكوب (رقم 3)", answers: ["le verre", "un verre", "verre"], display: "le verre" },
            { prompt: "4. ___ (الطبق المسطح تحت الفوطة)", ar: "الطبق المسطح (رقم 4)", answers: ["l'assiette", "une assiette", "l'assiette plate", "une assiette plate", "assiette"], display: "l'assiette (plate)" },
            { prompt: "5. ___ (أداة لها أسنان للأكل)", ar: "الشوكة (رقم 5)", answers: ["la fourchette", "une fourchette", "fourchette"], display: "la fourchette" },
            { prompt: "6. ___ (أداة للقطع)", ar: "السكين (رقم 6)", answers: ["le couteau", "un couteau", "couteau"], display: "le couteau" },
            { prompt: "7. ___ (أداة للشوربة أو الحلوى)", ar: "الملعقة (رقم 7)", answers: ["la cuiller", "une cuiller", "la cuillère", "une cuillère", "cuiller", "cuillère"], display: "la cuiller" },
            { prompt: "8. ___ (الطبق البيضاوي الكبير للتقديم)", ar: "طبق التقديم / السرفيس (رقم 8)", answers: ["le plat", "un plat", "plat"], display: "le plat" },
            { prompt: "9. ___ (الصينية الحمراء التي تحمل الإبريق والزجاجة)", ar: "صينية التقديم (رقم 9)", answers: ["le plateau", "un plateau", "plateau"], display: "le plateau" },
            { prompt: "10. ___ (الوعاء العميق الكبير للسلطة)", ar: "وعاء السلطة (رقم 10)", answers: ["le saladier", "un saladier", "saladier"], display: "le saladier" },
            { prompt: "11. ___ (الإبريق الزجاجي للماء)", ar: "إبريق الماء (رقم 11)", answers: ["la carafe", "la carafe d'eau", "une carafe", "une carafe d'eau", "carafe"], display: "la carafe (d'eau)" },
            { prompt: "12. ___ (الزجاجة فوق الصينية)", ar: "زجاجة النبيذ (رقم 12)", answers: ["la bouteille", "la bouteille de vin", "une bouteille", "une bouteille de vin", "bouteille"], display: "la bouteille (de vin)" }
          ]
        },
        {
          id: "u18_p65_4",
          dlgIdx: 0,
          page: 65,
          num: "4 (ص 65)",
          title: "Communication — ميّز الأشياء التالية كما في المثال (ص 65)",
          type: "fill",
          items: [
            { prompt: "1. placard (gauche) → Je cherche ___", ar: "أبحث عن الدولاب الذي على اليسار.", answers: ["le placard, celui de gauche.", "le placard, celui de gauche", "le placard de gauche.", "le placard de gauche"], display: "le placard, celui de gauche." },
            { prompt: "2. fleurs (blanches) → Je cherche ___", ar: "أبحث عن الزهور البيضاء.", answers: ["les fleurs, les blanches.", "les fleurs, les blanches", "les fleurs blanches.", "les fleurs blanches"], display: "les fleurs, les blanches." },
            { prompt: "3. nappe (motif rouge) → Je cherche ___", ar: "أبحث عن المفرش الذي عليه نقشة حمراء.", answers: ["la nappe, celle qui a un motif rouge.", "la nappe, celle qui a un motif rouge", "la nappe qui a un motif rouge.", "la nappe qui a un motif rouge"], display: "la nappe, celle qui a un motif rouge." },
            { prompt: "4. couverts (dans le tiroir) → Je cherche ___", ar: "أبحث عن أدوات المائدة التي في الدرج.", answers: ["les couverts, ceux qui sont dans le tiroir.", "les couverts, ceux qui sont dans le tiroir", "les couverts qui sont dans le tiroir.", "les couverts qui sont dans le tiroir"], display: "les couverts, ceux qui sont dans le tiroir." },
            { prompt: "5. carafe (en cristal) → Je cherche ___", ar: "أبحث عن الإبريق المصنوع من الكريستال.", answers: ["la carafe, celle en cristal.", "la carafe, celle en cristal", "la carafe, celle qui est en cristal.", "la carafe en cristal"], display: "la carafe, celle qui est en cristal." },
            { prompt: "6. étagère (du bas) → Je cherche ___", ar: "أبحث عن الرف السفلي.", answers: ["l'étagère, celle du bas.", "l'étagère, celle du bas", "l'étagère du bas.", "l'étagère du bas"], display: "l'étagère, celle du bas." }
          ]
        }
      ],
      mission: "رتب مائدة العشاء مع صديقك وميّز بين الأدوات والأرفف مستخدمًا celui / celle / ceux / celles والألوان والأماكن (ص 64–65).",
      modelAnswer: "Quelle nappe est-ce qu'on met ? — La blanche, celle qui est dans le placard de gauche. Et quels verres ? — Ceux qui sont sur l'étagère du haut, avec les assiettes qui ont un motif bleu."
    },

    19: {
      fullBook: true,
      bookPages: '66–67',
      dialogues: [
        {
          title: "Le temps qu'il fait (ص 66)",
          shortTitle: 'الطقس والشرط · ص 66',
          audio: './audio/u19_d1.mp3',
          image: './img/u19_d1.jpg',
          introEnd: 10.10,
          turns: [
            { speaker: "Véronique", fr: "Qu'est-ce qu'on fait demain ? On va à la plage ?", ar: "ماذا سنفعل غدًا؟ هل نذهب إلى الشاطئ؟", clip: [10.25, 13.40] },
            { speaker: "Alain", fr: "Oui, s'il fait aussi beau qu'aujourd'hui, on pourra y aller. Tu te baigneras ?", ar: "نعم، إذا كان الجو جميلًا مثل اليوم، سنتمكن من الذهاب. هل ستنزلين للسباحة؟", clip: [14.15, 19.40] },
            { speaker: "Véronique", fr: "Si l'eau n'est pas trop froide, oui, bien sûr ! Sinon, je resterai au soleil.", ar: "إذا لم يكن الماء باردًا جدًا، نعم بالتأكيد! وإلا فسأبقى في الشمس.", clip: [19.70, 23.85] },
            { speaker: "Alain", fr: "Si je vois Grégoire, je lui proposerai de faire un peu de bateau.", ar: "إذا رأيت غريغوار، سأقترح عليه أن نركب القارب قليلًا.", clip: [27.00, 29.65] },
            { speaker: "Véronique", fr: "Et s'il ne fait pas beau demain ?", ar: "وإذا لم يكن الجو جميلًا غدًا؟", clip: [30.85, 32.10] },
            { speaker: "Alain", fr: "On ira en ville faire des courses, non ?", ar: "سنذهب إلى المدينة للتسوق، أليس كذلك؟", clip: [32.75, 34.70] },
            { speaker: "Véronique", fr: "Oui... Même s'il pleut, ce sera agréable...", ar: "نعم... حتى لو أمطرت، سيكون ذلك لطيفًا...", clip: [35.15, 38.70] }
          ]
        }
      ],
      cards: [
        ["S'il fait beau, nous irons à la plage.", "إذا كان الجو جميلًا، سنذهب إلى الشاطئ."],
        ["Si l'eau n'est pas trop froide, je me baignerai.", "إذا لم يكن الماء باردًا جدًا، سأسبح."],
        ["Sinon, je resterai au soleil.", "وإلا، سأبقى في الشمس."],
        ["Si j'ai le temps, je téléphonerai à ma cousine.", "إذا كان لدي وقت، سأتصل بابنة عمي."],
        ["Elle viendra si elle peut.", "ستأتي إذا استطاعت."],
        ["Je ferai du jogging, même s'il fait froid.", "سأمارس الجري، حتى لو كان الجو باردًا."],
        ["Même s'il pleut, ce sera agréable.", "حتى لو أمطرت، سيكون لطيفًا."],
        ["Il fait gris, il y a des nuages.", "الجو رمادي، توجد غيوم."],
        ["On ne voit rien, il y a du brouillard.", "لا نرى شيئًا، يوجد ضباب."],
        ["Il fait 24° aujourd'hui, et -3° en hiver.", "درجة الحرارة 24 اليوم، و3 تحت الصفر في الشتاء."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "S'il fait beau, je... (+ futur simple)", ar: "إذا كان الجو جميلًا، سأ..." },
        { dlgIdx: 0, fr: "Si j'ai le temps, je... (+ futur simple)", ar: "إذا كان لدي وقت، سأ..." },
        { dlgIdx: 0, fr: "Si nous pouvons, nous... (+ futur simple)", ar: "إذا استطعنا، سن..." },
        { dlgIdx: 0, fr: "Même si c'est difficile, nous... (+ futur simple)", ar: "حتى لو كان ذلك صعبًا، سن..." },
        { dlgIdx: 0, fr: "Sinon, (+ futur simple)", ar: "وإلا، فسن..." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Structure de l'hypothèse et de la condition (ص 66)",
          items: [
            { fr: "« Si » + présent – futur simple : S'il fait beau, nous irons à la plage.", ar: "قاعدة الشرط: بعد « si » يأتي الفعل في المضارع (présent)، وجواب الشرط في المستقبل البسيط (futur simple)." },
            { fr: "Si j'ai le temps, je téléphonerai à ma cousine. · Elle viendra si elle peut.", ar: "يمكن أن تأتي جملة الشرط في البداية أو في النهاية، مع بقاء المضارع بعد si." },
            { fr: "Je ferai du jogging, même s'il fait froid.", ar: "« même si » (حتى لو) تتبعها أيضًا صيغة المضارع ثم المستقبل في الجملة الرئيسية." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "La météo — الطقس ودرجات الحرارة (ص 66)",
          arTitle: "حالة الطقس",
          items: [
            { fr: "Il fait beau ≠ mauvais.", ar: "الجو جميل ≠ الجو سيئ" },
            { fr: "Il fait froid ≠ chaud.", ar: "الجو بارد ≠ الجو حار" },
            { fr: "L'eau de la mer est bonne ≠ froide.", ar: "ماء البحر دافئ ولطيف ≠ بارد" },
            { fr: "Il y a du soleil.", ar: "الجو مشمس (يوجد شمس)" },
            { fr: "Il y a du vent.", ar: "يوجد رياح" },
            { fr: "Il y a des nuages = il fait gris.", ar: "توجد غيوم = الجو غائم" },
            { fr: "Il pleut.", ar: "إنها تمطر" },
            { fr: "La pluie est forte.", ar: "المطر غزير" },
            { fr: "Il fait 24° (« Il fait vingt-quatre. »)", ar: "درجة الحرارة 24" },
            { fr: "Il fait -3° (« Il fait moins trois. »)", ar: "درجة الحرارة 3 تحت الصفر" },
            { fr: "On ne voit rien, il y a du brouillard.", ar: "لا نرى شيئًا، يوجد ضباب" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque grammaticale (ص 66) : في الحديث اليومي نستخدم « on » بدل « nous »: « Nous irons au cinéma. » ← « On ira au cinéma. »." },
        { dlgIdx: 0, text: "Remarque de vocabulaire (ص 66) : « Se baigner » يعني النزول إلى الماء (السباحة/الاستحمام في البحر): « Tu t'es baigné ? — Non, l'eau était trop froide. »." }
      ],
      activities: [
        {
          id: "u19_p67_1",
          dlgIdx: 0,
          page: 67,
          num: "1 (ص 67)",
          title: "Compréhension — الحوار (ص 67): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Véronique n'aime pas l'eau froide.", ar: "فيرونيك لا تحب الماء البارد.", answer: true, exp: "صحيح: قالت إنها ستسبح فقط إذا لم يكن الماء باردًا جدًا (« Si l'eau n'est pas trop froide »)." },
            { q: "2. Alain voudrait faire du bateau.", ar: "ألان يريد ركوب القارب.", answer: true, exp: "صحيح: قال « Si je vois Grégoire, je lui proposerai de faire un peu de bateau »." },
            { q: "3. Même s'il pleut, Véronique et Alain iront à la plage.", ar: "حتى لو أمطرت، سيذهب فيرونيك وألان إلى الشاطئ.", answer: false, exp: "خطأ: إذا لم يكن الجو جميلًا سيذهبان إلى المدينة للتسوق (« On ira en ville faire des courses »)." }
          ]
        },
        {
          id: "u19_p67_2",
          dlgIdx: 0,
          page: 67,
          num: "2 (ص 67)",
          title: "Grammaire — صرّف الأفعال في الأزمنة المناسبة (مضارع بعد si / مستقبل بسيط)",
          type: "fill",
          items: [
            { prompt: "1a. Si nous ___ à la plage (aller)...", ar: "فعل aller مع nous في المضارع (بعد si).", answers: ["allons"], display: "allons" },
            { prompt: "1b. ... les enfants ___ des coquillages (ramasser).", ar: "فعل ramasser في المستقبل البسيط (les enfants).", answers: ["ramasseront"], display: "ramasseront" },
            { prompt: "2a. Je ___ le train (prendre)...", ar: "فعل prendre في المستقبل البسيط (je).", answers: ["prendrai"], display: "prendrai" },
            { prompt: "2b. ... si ma voiture ne ___ pas (marcher).", ar: "فعل marcher مع ma voiture في المضارع (بعد si).", answers: ["marche"], display: "marche" },
            { prompt: "3a. S'il ___ beau (faire)...", ar: "فعل faire مع il في المضارع (بعد si).", answers: ["fait"], display: "fait" },
            { prompt: "3b. ... j'___ les enfants dans la forêt (emmener).", ar: "فعل emmener في المستقبل البسيط (j').", answers: ["emmènerai"], display: "emmènerai" },
            { prompt: "4a. Si nous ___ notre appartement (vendre)...", ar: "فعل vendre مع nous في المضارع (بعد si).", answers: ["vendons"], display: "vendons" },
            { prompt: "4b. ... nous ___ acheter une maison en Bretagne (pouvoir).", ar: "فعل pouvoir في المستقبل البسيط (nous).", answers: ["pourrons"], display: "pourrons" },
            { prompt: "5a. Si c'___ possible (être)...", ar: "فعل être مع c' في المضارع (بعد si).", answers: ["est"], display: "est" },
            { prompt: "5b. ... je ___ tôt (partir).", ar: "فعل partir في المستقبل البسيط (je).", answers: ["partirai"], display: "partirai" },
            { prompt: "6a. S'il y ___ assez de vent (avoir)...", ar: "فعل avoir مع il y في المضارع (بعد si).", answers: ["a"], display: "a" },
            { prompt: "6b. ... elle ___ du bateau (faire).", ar: "فعل faire في المستقبل البسيط (elle).", answers: ["fera"], display: "fera" }
          ]
        },
        {
          id: "u19_p67_3",
          dlgIdx: 0,
          page: 67,
          num: "3 (ص 67)",
          title: "Vocabulaire — ما حالة الطقس في كل رسم؟ (ص 67)",
          type: "fill",
          items: [
            { prompt: "1. ___ (رجل يحمل مظلة تحت المطر)", ar: "إنها تمطر.", answers: ["Il pleut.", "Il pleut", "La pluie est forte."], display: "Il pleut." },
            { prompt: "2. ___ (رجل بملابس صيفية تحت شمس ساطعة)", ar: "الجو جميل / مشمس / حار.", answers: ["Il fait beau.", "Il fait beau", "Il y a du soleil.", "Il y a du soleil", "Il fait chaud.", "Il fait chaud"], display: "Il fait beau. / Il y a du soleil." },
            { prompt: "3. ___ (شخص يلمس ماء البحر البارد بقدمه ويرتجف)", ar: "ماء البحر بارد.", answers: ["L'eau est froide.", "L'eau est froide", "L'eau de la mer est froide.", "L'eau de la mer est froide"], display: "L'eau est froide." },
            { prompt: "4. ___ (امرأة يتطاير شعرها ومعطفها بفعل الهواء)", ar: "يوجد رياح.", answers: ["Il y a du vent.", "Il y a du vent"], display: "Il y a du vent." },
            { prompt: "5. ___ (رجل يقف وسط ضباب رمادي لا يرى شيئًا)", ar: "يوجد ضباب.", answers: ["Il y a du brouillard.", "Il y a du brouillard", "Il fait gris.", "Il fait gris"], display: "Il y a du brouillard." },
            { prompt: "6. ___ (رجل يرتدي معطفًا شتويًا سميكًا وقبعة وسط البرد)", ar: "الجو بارد.", answers: ["Il fait froid.", "Il fait froid"], display: "Il fait froid." }
          ]
        },
        {
          id: "u19_p67_4",
          dlgIdx: 0,
          page: 67,
          num: "4 (ص 67)",
          title: "À vous ! — أضف جملة شرطية لكل نشاط (الجري، مباراة الرجبي، الاتصال بصديق، السينما...)",
          type: "open"
        }
      ],
      mission: "عبّر عن خططك لعطلة نهاية الأسبوع حسب حالة الطقس باستخدام « Si + مضارع ← مستقبل بسيط » و« Même si » و« Sinon » (ص 67).",
      modelAnswer: "S'il fait beau demain, je ferai du jogging dans le parc et j'irai au bord de la mer. Si j'ai le temps, je téléphonerai à un ami pour aller au cinéma. Même s'il pleut, nous regarderons le match à la maison !"
    },

    20: {
      fullBook: true,
      bookPages: '68–69',
      dialogues: [
        {
          title: "Dans un nouveau bureau (ص 68)",
          shortTitle: 'المكتب الجديد · ص 68',
          audio: './audio/u20_d1.mp3',
          image: './img/u20_d1.jpg',
          introEnd: 10.05,
          turns: [
            { speaker: "Joël", fr: "Alors, de quoi avons-nous besoin ?", ar: "إذن، إلى ماذا نحتاج؟", clip: [10.15, 12.30] },
            { speaker: "Vincent", fr: "Il nous faut deux ordinateurs portables, une photocopieuse et un fax. C'est le minimum.", ar: "نحتاج إلى جهازي كمبيوتر محمولين، وماكينة تصوير، وجهاز فاكس. هذا هو الحد الأدنى.", clip: [12.55, 17.85] },
            { speaker: "Joël", fr: "Tu as besoin d'un téléphone mobile ?", ar: "هل تحتاج إلى هاتف محمول؟", clip: [18.05, 19.48] },
            { speaker: "Vincent", fr: "Quelle question ! Bien sûr ! Tu me vois sans téléphone mobile ?!", ar: "أي سؤال هذا! بالطبع! هل تتخيلني بدون هاتف محمول؟!", clip: [19.52, 23.30] },
            { speaker: "Joël", fr: "Il faut aussi que nous demandions une connexion Internet à haut débit. Je passe mes journées à consulter le Net.", ar: "يجب أيضًا أن نطلب اتصال إنترنت عالي السرعة. أنا أقضي أيامي في تصفح الإنترنت.", clip: [26.55, 32.50] },
            { speaker: "Vincent", fr: "Oui, il faut aussi créer un site Internet.", ar: "نعم، يجب أيضًا إنشاء موقع إلكتروني.", clip: [32.68, 35.40] },
            { speaker: "Joël", fr: "Tu as raison. Il faut que je téléphone à Bruno. Il a promis de nous aider.", ar: "معك حق. يجب أن أتصل ببرونو. لقد وعد بمساعدتنا.", clip: [35.50, 38.45] }
          ]
        }
      ],
      cards: [
        ["Alors, de quoi avons-nous besoin ?", "إذن، إلى ماذا نحتاج؟"],
        ["Il nous faut deux ordinateurs portables et une photocopieuse.", "نحتاج إلى جهازي لابتوب وماكينة تصوير."],
        ["Tu as besoin d'un téléphone mobile ?", "هل تحتاج إلى هاتف محمول؟"],
        ["Il faut aussi que nous demandions une connexion Internet à haut débit.", "يجب أيضًا أن نطلب اتصال إنترنت عالي السرعة."],
        ["Je passe mes journées à consulter le Net.", "أقضي أيامي في تصفح الإنترنت."],
        ["Il faut aussi créer un site Internet.", "يجب أيضًا إنشاء موقع إلكتروني."],
        ["Il faut que je téléphone à Bruno.", "يجب أن أتصل ببرونو."],
        ["De quoi avez-vous besoin ?", "إلى ماذا تحتاجون؟"],
        ["Qu'est-ce qu'il vous faut ?", "ماذا ينقصكم / يلزمكم؟"],
        ["Je vais envoyer ce document par courriel.", "سأرسل هذا المستند بالبريد الإلكتروني."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "De quoi avons-nous besoin ?", ar: "إلى ماذا نحتاج؟" },
        { dlgIdx: 0, fr: "De quoi as-tu besoin ?", ar: "إلى ماذا تحتاج؟" },
        { dlgIdx: 0, fr: "De quoi avez-vous besoin ?", ar: "إلى ماذا تحتاجون / تحتاج حضرتك؟" },
        { dlgIdx: 0, fr: "J'ai besoin de... + nom", ar: "أنا بحاجة إلى... (+ اسم)" },
        { dlgIdx: 0, fr: "Tu as besoin de... + nom", ar: "أنت بحاجة إلى... (+ اسم)" },
        { dlgIdx: 0, fr: "Qu'est-ce qu'il te/nous/vous faut ?", ar: "ماذا يلزمك / يلزمنا / يلزمكم؟" },
        { dlgIdx: 0, fr: "Il me/nous faut... + nom", ar: "يلزمني / يلزمنا... (+ اسم)" },
        { dlgIdx: 0, fr: "Il faut que... + subjonctif", ar: "يجب أن... (+ صيغة الالتزام subjonctif)" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le subjonctif des verbes en « -er » (ص 68)",
          items: [
            { fr: "Même conjugaison que le présent de l'indicatif, sauf pour « nous » et « vous ».", ar: "تصريف أفعال المجموعة الأولى (-er) في صيغة الالتزام (subjonctif) هو نفسه المضارع، ما عدا « nous » (-ions) و« vous » (-iez)." },
            { fr: "Il faut que... je parle, tu parles, il parle, nous parlions, vous parliez, ils parlent", ar: "مثال مع parler بعد « Il faut que »." },
            { fr: "trouver : je trouve, nous trouvions · demander : je demande, nous demandions", ar: "أمثلة إضافية: nous trouvions / nous demandions." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Le bureau & l'informatique (ص 68)",
          arTitle: "المكتب والكمبيوتر والإنترنت",
          items: [
            { fr: "un téléphone mobile = portable", ar: "هاتف محمول (موبايل)" },
            { fr: "taper un document sur un ordinateur (portable)", ar: "كتابة مستند على كمبيوتر (محمول)" },
            { fr: "un logiciel de traitement de texte", ar: "برنامج معالجة نصوص" },
            { fr: "imprimer un document sur une imprimante", ar: "طباعة مستند على طابعة" },
            { fr: "photocopier grâce à une photocopieuse", ar: "التصوير الضوئي بماكينة التصوير" },
            { fr: "utiliser un fax = un télécopieur", ar: "استخدام جهاز الفاكس" },
            { fr: "un appareil photo digital", ar: "كاميرا رقمية" },
            { fr: "consulter la Toile = le Net", ar: "تصفح الإنترنت" },
            { fr: "surfer sur le Net = Internet", ar: "الإبحار في الإنترنت" },
            { fr: "se connecter = aller sur le site www...", ar: "الاتصال / الدخول إلى موقع إلكتروني" },
            { fr: "créer un site Internet", ar: "إنشاء موقع إلكتروني" },
            { fr: "envoyer par courriel (= par e-mail)", ar: "إرسال عبر البريد الإلكتروني" },
            { fr: "télécharger", ar: "تنزيل / تحميل ملفات" }
          ]
        }
      ],
      activities: [
        {
          id: "u20_p69_1",
          dlgIdx: 0,
          page: 69,
          num: "1 (ص 69)",
          title: "Compréhension — الحوار (ص 69): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Vincent n'a pas besoin d'un télécopieur.", ar: "فانسان لا يحتاج إلى جهاز فاكس.", answer: false, exp: "خطأ: قال « Il nous faut deux ordinateurs portables, une photocopieuse et un fax » وfax تعني télécopieur." },
            { q: "2. Joël utilise beaucoup l'Internet.", ar: "جويل يستخدم الإنترنت كثيرًا.", answer: true, exp: "صحيح: قال « Je passe mes journées à consulter le Net »." },
            { q: "3. Joël et Vincent n'ont pas encore de site Internet.", ar: "جويل وفانسان ليس لديهما موقع إنترنت بعد.", answer: true, exp: "صحيح: قال فانسان « il faut aussi créer un site Internet »." }
          ]
        },
        {
          id: "u20_p69_2",
          dlgIdx: 0,
          page: 69,
          num: "2 (ص 69)",
          title: "Grammaire — أكمل بصيغة الالتزام (subjonctif) (ص 69)",
          type: "fill",
          items: [
            { prompt: "1. Il faut que vous ___ à Charlotte. (demander)", ar: "يجب أن تسألوا شارلوت.", answers: ["demandiez"], display: "demandiez" },
            { prompt: "2. Je voudrais qu'il ___ sur ce projet. (travailler)", ar: "أود أن يعمل على هذا المشروع.", answers: ["travaille"], display: "travaille" },
            { prompt: "3. Il faut que nous ___ les clients. (inviter)", ar: "يجب أن ندعو العملاء.", answers: ["invitions"], display: "invitions" },
            { prompt: "4. Il faut que vous ___ notre site Internet. (consulter)", ar: "يجب أن تتصفحوا موقعنا الإلكتروني.", answers: ["consultiez"], display: "consultiez" },
            { prompt: "5. C'est bien que tu ___ Maxime. (contacter)", ar: "من الجيد أن تتواصل مع ماكسيم.", answers: ["contactes"], display: "contactes" },
            { prompt: "6. Il est important que nous ___ un ordinateur. (acheter)", ar: "من المهم أن نشتري جهاز كمبيوتر.", answers: ["achetions"], display: "achetions" },
            { prompt: "7. Il faut qu'elle ___ le document. (imprimer)", ar: "يجب أن تطبع المستند.", answers: ["imprime"], display: "imprime" }
          ]
        },
        {
          id: "u20_p69_3",
          dlgIdx: 0,
          page: 69,
          num: "3 (ص 69)",
          title: "Vocabulaire — اختر الإجابة الصحيحة (ص 69)",
          type: "mcq_group",
          items: [
            { q: "1. Je ___ sur le site de Clé International.", ar: "أدخل على موقع دار نشر كليه أنترناسيونال.", options: ["vais", "consulte"], answer: "vais", exp: "نقول aller sur un site (je vais sur le site)، أما consulter فتأتي مباشرة بدون sur (je consulte le site)." },
            { q: "2. Il ___ un document.", ar: "هو يطبع مستندًا.", options: ["connecte", "imprime"], answer: "imprime", exp: "imprimer un document = يطبع مستندًا." },
            { q: "3. Nous avons un ordinateur ___.", ar: "لدينا كمبيوتر محمول (لابتوب).", options: ["mobile", "portable"], answer: "portable", exp: "للكمبيوتر نقول ordinateur portable، وللهاتف نقول téléphone mobile أو portable." },
            { q: "4. Impossible d'envoyer d'un fax, ___ ne marche pas.", ar: "مستحيل إرسال فاكس، جهاز الفاكس لا يعمل.", options: ["le télécopieur", "la photocopieuse"], answer: "le télécopieur", exp: "le télécopieur = جهاز الفاكس (un fax)." },
            { q: "5. Vous avez un ___ de traitement de texte ?", ar: "هل لديكم برنامج معالجة نصوص؟", options: ["ordinateur", "logiciel"], answer: "logiciel", exp: "un logiciel de traitement de texte = برنامج معالجة نصوص." },
            { q: "6. Ils ont besoin d'un appareil de photo ___.", ar: "يحتاجون إلى كاميرا رقمية.", options: ["portable", "digital"], answer: "digital", exp: "un appareil photo digital = كاميرا رقمية." },
            { q: "7. Il est interdit de ___ de la musique.", ar: "ممنوع تنزيل الموسيقى.", options: ["télécharger", "consulter"], answer: "télécharger", exp: "télécharger de la musique = تحميل/تنزيل الموسيقى." }
          ]
        },
        {
          id: "u20_p69_4",
          dlgIdx: 0,
          page: 69,
          num: "4 (ص 69)",
          title: "Communication — أوجد السؤال المناسب لكل إجابة (ص 69)",
          type: "fill",
          items: [
            { prompt: "1. ___ ? — J'ai besoin d'un ordinateur.", ar: "اسأل: إلى ماذا تحتاج؟", answers: ["De quoi as-tu besoin", "De quoi avez-vous besoin"], display: "De quoi as-tu besoin ? / De quoi avez-vous besoin ?" },
            { prompt: "2. ___ ? — Il me faut un télécopieur.", ar: "اسأل: ماذا يلزمك؟", answers: ["Qu'est-ce qu'il te faut", "Qu'est-ce qu'il vous faut"], display: "Qu'est-ce qu'il te faut ? / Qu'est-ce qu'il vous faut ?" },
            { prompt: "3. ___ ? — Oui, il faut que je lui téléphone.", ar: "اسأل: هل يجب أن تتصل به؟", answers: ["Il faut que tu lui téléphones", "Est-ce qu'il faut que tu lui téléphones", "Il faut que vous lui téléphoniez", "Est-ce qu'il faut que vous lui téléphoniez"], display: "Est-ce qu'il faut que tu lui téléphones ?" },
            { prompt: "4. ___ ? — Nous avons besoin d'une ligne pour l'Internet.", ar: "اسأل: إلى ماذا تحتاجون؟", answers: ["De quoi avez-vous besoin", "De quoi avez-vous besoin ?"], display: "De quoi avez-vous besoin ?" }
          ]
        },
        {
          id: "u20_p69_5",
          dlgIdx: 0,
          page: 69,
          num: "5 (ص 69)",
          title: "À vous ! — أنت تجهز مكتب أحلامك. إلى ماذا تحتاج؟",
          type: "open"
        }
      ],
      mission: "جهّز مكتب أحلامك (ص 69) واذكر الأجهزة والبرامج التي تحتاجها مستخدمًا « J'ai besoin de... » و« Il me faut... » و« Il faut que + subjonctif ».",
      modelAnswer: "Pour le bureau de mes rêves, j'ai besoin d'un ordinateur portable rapide, d'une imprimante, d'un appareil photo digital et d'un téléphone mobile. Il me faut aussi une connexion Internet à haut débit. Il faut que j'installe un logiciel de traitement de texte et que je crée un site Internet !"
    }
  };

  Object.keys(G4).forEach(function (k) {
    const idx = Number(k) - 1;
    if (window.COMM_DATA.units[idx]) {
      Object.assign(window.COMM_DATA.units[idx], G4[k]);
    }
  });
})();
