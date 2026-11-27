// Complete, unabridged Group 1 (Units 1–5, Book pp. 8–25) from Communication Progressive du Français A1
(function () {
  if (!window.COMM_DATA || !Array.isArray(window.COMM_DATA.units)) return;

  const G1 = {
    1: {
      fullBook: true,
      bookPages: '8–11',
      dialogues: [
        {
          title: '1. À la boulangerie-pâtisserie (ص 8 · تسجيل 2)',
          shortTitle: 'المخبز · ص 8',
          audio: './audio/u1_d1.mp3',
          image: './img/u1_d1.jpg',
          introEnd: 10.40,
          turns: [
            { speaker: "L'employée", fr: "Madame ?", ar: "تفضلي يا مدام؟ (ماذا تريدين؟)", clip: [10.45, 11.20] },
            { speaker: "La cliente", fr: "Bonjour, madame, je voudrais un croissant au beurre, deux pains au chocolat et une brioche au sucre, s'il vous plaît.", ar: "صباح الخير يا مدام، أريد كرواسون بالزبدة، واثنين بان أو شوكولا، وبريوش بالسكر، من فضلك.", clip: [11.25, 18.30] },
            { speaker: "L'employée", fr: "Oui, madame, et avec ceci ?", ar: "نعم يا مدام، وماذا مع هذا؟", clip: [20.30, 22.90] },
            { speaker: "La cliente", fr: "Je vais prendre aussi une tarte pour six personnes.", ar: "سآخذ أيضًا تارت لستة أشخاص.", clip: [23.05, 25.60] },
            { speaker: "L'employée", fr: "Qu'est-ce que vous préférez, comme tarte ? Nous avons des tartes aux pommes, aux fraises, au citron...", ar: "ماذا تفضلين من التارت؟ لدينا تارت بالتفاح، بالفراولة، بالليمون...", clip: [28.40, 32.60] },
            { speaker: "La cliente", fr: "Une belle tarte aux fraises, c'est très bien.", ar: "تارت فراولة جميلة، هذا ممتاز جدًا.", clip: [32.65, 35.40] }
          ]
        },
        {
          title: '2. À la poste (ص 10 · تسجيل 3)',
          shortTitle: 'البريد · ص 10',
          audio: './audio/u1_d2.mp3',
          image: './img/u1_d2.jpg',
          introEnd: 4.30,
          turns: [
            { speaker: "Susan", fr: "Bonjour, monsieur, je voudrais envoyer ce paquet aux États-Unis, s'il vous plaît.", ar: "صباح الخير يا سيدي، أريد إرسال هذا الطرد إلى الولايات المتحدة، من فضلك.", clip: [4.35, 8.65] },
            { speaker: "Le postier", fr: "Oui, en tarif normal ou en prioritaire ?", ar: "نعم، بالتعريفة العادية أم السريعة (الأولوية)؟", clip: [9.15, 12.20] },
            { speaker: "Susan", fr: "En prioritaire, s'il vous plaît.", ar: "بالبريد السريع، من فضلك.", clip: [12.35, 15.95] },
            { speaker: "Le postier", fr: "D'abord, vous devez remplir cette fiche de douane.", ar: "أولاً، يجب أن تملئي استمارة الجمارك هذه.", clip: [18.15, 21.45] },
            { speaker: "Susan", fr: "Ah oui, « contenu du paquet » : un livre de cuisine.", ar: "آه نعم، «محتوى الطرد»: كتاب طبخ.", clip: [22.40, 30.15] },
            { speaker: "Le postier", fr: "Merci. Voilà, mademoiselle, ça fait 8,50 €. Il vous faut autre chose ?", ar: "شكرًا. تفضلي يا آنسة، المجموع 8.50 يورو. هل تحتاجين شيئًا آخر؟", clip: [30.75, 37.05] },
            { speaker: "Susan", fr: "Oui, je voudrais aussi un carnet de timbres pour l'Europe, s'il vous plaît.", ar: "نعم، أريد أيضًا دفتر طوابع لأوروبا، من فضلك.", clip: [40.15, 45.05] },
            { speaker: "Le postier", fr: "Voilà, dix timbres à 0,50 €. Ce sera tout ?", ar: "تفضلي، عشرة طوابع بسعر 0.50 يورو للواحد. هل هذا كل شيء؟", clip: [45.55, 49.50] },
            { speaker: "Susan", fr: "Non. Est-ce que vous avez aussi des jolis timbres ?", ar: "لا. هل لديكم أيضًا طوابع جميلة؟", clip: [49.90, 53.55] },
            { speaker: "Le postier", fr: "Oui, bien sûr. Voilà, nous avons des timbres qui représentent les principaux monuments de France.", ar: "نعم، بالتأكيد. تفضلي، لدينا طوابع تمثل أهم معالم فرنسا.", clip: [56.05, 62.10] },
            { speaker: "Susan", fr: "C'est parfait ! Alors, donnez-moi cinq jolis timbres, s'il vous plaît.", ar: "هذا ممتاز! إذن، أعطني خمسة طوابع جميلة، من فضلك.", clip: [62.25, 66.05] },
            { speaker: "Le postier", fr: "Voilà. Au total, cela fera 16 €.", ar: "تفضلي. بالإجمالي، سيكون الحساب 16 يورو.", clip: [66.55, 69.65] }
          ]
        }
      ],
      cards: [
        ["Je voudrais un croissant au beurre.", "أريد كرواسون بالزبدة."],
        ["Et avec ceci ?", "وماذا أيضًا؟"],
        ["Je vais prendre aussi une tarte aux fraises.", "سآخذ أيضًا تورتة بالفراولة."],
        ["Un croissant, s'il vous plaît !", "كرواسون من فضلك!"],
        ["Je voudrais envoyer ce paquet aux États-Unis.", "أريد إرسال هذا الطرد إلى الولايات المتحدة."],
        ["En tarif normal ou en prioritaire ?", "بالتعريفة العادية أم السريعة؟"],
        ["Vous devez remplir cette fiche de douane.", "يجب أن تملأ استمارة الجمارك هذه."],
        ["Je voudrais un carnet de timbres pour l'Europe.", "أريد دفتر طوابع لأوروبا."],
        ["Est-ce que vous avez des jolis timbres ?", "هل عندكم طوابع جميلة؟"],
        ["Donnez-moi cinq jolis timbres, s'il vous plaît.", "أعطني خمسة طوابع جميلة من فضلك."],
        ["Ce sera tout ?", "هل هذا كل شيء؟"],
        ["Au total, cela fera 16 €.", "بالإجمالي، سيكون المبلغ 16 يورو."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je voudrais...", ar: "أريد... (صيغة طلب مهذبة)" },
        { dlgIdx: 0, fr: "Je vais prendre...", ar: "سآخذ..." },
        { dlgIdx: 0, fr: "Un croissant, s'il vous plaît !", ar: "كرواسون من فضلك! (طلب مباشر مختصر)" },
        { dlgIdx: 1, fr: "Je voudrais envoyer... un paquet, une lettre, une carte postale...", ar: "أريد إرسال... طرد، خطاب، بطاقة بريدية..." },
        { dlgIdx: 1, fr: "Je voudrais... des timbres pour le Canada.", ar: "أريد... طوابع لكندا." },
        { dlgIdx: 1, fr: "Est-ce que vous avez... des timbres... ?", ar: "هل لديكم... طوابع...؟" },
        { dlgIdx: 1, fr: "Donnez-moi... un carnet de timbres.", ar: "أعطني... دفتر طوابع." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le masculin, le féminin et le pluriel des noms (ص 8)",
          items: [
            { fr: "Nom masculin : un croissant, un bonbon, un gâteau au chocolat, une brioche au sucre", ar: "الاسم المذكر يأخذ un، وللنكهة المذكرة نستخدم au (au chocolat, au sucre)." },
            { fr: "Nom féminin : une tarte, une brioche, une glace à la fraise, à la framboise...", ar: "الاسم المؤنث يأخذ une، وللنكهة المؤنثة نستخدم à la." },
            { fr: "Nom pluriel : des fruits, des gâteaux, une tarte aux pommes, aux abricots...", ar: "الجمع يأخذ des، وللنكهة الجمع نستخدم aux." }
          ]
        },
        {
          dlgIdx: 1,
          title: "Structure de la question simple (ص 10)",
          items: [
            { fr: "Registre élevé (style écrit) : Avez-vous des timbres ? Habitez-vous à Lyon ?", ar: "أسلوب رسمي/مكتوب: بتقديم الفعل على الفاعل." },
            { fr: "Registre normal : Est-ce que vous avez des timbres ? Est-ce que vous habitez à Lyon ?", ar: "أسلوب عادي شائع: باستخدام Est-ce que." },
            { fr: "Registre familier (intonation) : Vous avez des timbres ? Vous habitez à Lyon ?", ar: "أسلوب يومي عفوي: جملة خبرية مع رفع نبرة الصوت في النهاية." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "du pain (ص 8)",
          arTitle: "الخبز",
          items: [
            { fr: "une baguette", ar: "باجيت" },
            { fr: "un pain complet", ar: "خبز أسمر كامل" },
            { fr: "un pain de mie", ar: "خبز توست" }
          ]
        },
        {
          dlgIdx: 0,
          title: "des viennoiseries (ص 8)",
          arTitle: "المخبوزات الصباحية",
          items: [
            { fr: "un croissant", ar: "كرواسون" },
            { fr: "une brioche", ar: "بريوش" },
            { fr: "un pain au chocolat", ar: "بان أو شوكولا" },
            { fr: "un chausson aux pommes", ar: "فطيرة تفاح" }
          ]
        },
        {
          dlgIdx: 0,
          title: "des gâteaux (ص 8)",
          arTitle: "الحلويات",
          items: [
            { fr: "un éclair au café", ar: "إكلير بالقهوة" },
            { fr: "un millefeuille", ar: "ميل فوي" },
            { fr: "un chou à la crème", ar: "شو بالكريمة" }
          ]
        },
        {
          dlgIdx: 0,
          title: "des tartes & douceurs (ص 8)",
          arTitle: "التارت والحلويات",
          items: [
            { fr: "une tarte au citron", ar: "تارت بالليمون" },
            { fr: "une tarte aux fraises", ar: "تارت بالفراولة" },
            { fr: "une tarte aux pommes", ar: "تارت بالتفاح" },
            { fr: "une tarte aux abricots", ar: "تارت بالمشمش" },
            { fr: "des bonbons", ar: "بونبون" },
            { fr: "du chocolat", ar: "شوكولاتة" },
            { fr: "des glaces", ar: "آيس كريم" }
          ]
        },
        {
          dlgIdx: 1,
          title: "À la poste (ص 10)",
          arTitle: "في مكتب البريد",
          items: [
            { fr: "le tarif = le prix", ar: "التعريفة = السعر" },
            { fr: "tarif normal ≠ prioritaire", ar: "تعريفة عادية ≠ بريد سريع" },
            { fr: "un paquet = un colis", ar: "طرد بريدي" },
            { fr: "un timbre à 0,60 €", ar: "طابع بـ 0.60 يورو" },
            { fr: "un carnet de timbres", ar: "دفتر طوابع (10 طوابع)" },
            { fr: "envoyer ≠ recevoir", ar: "يرسل ≠ يستلم" },
            { fr: "une lettre", ar: "خطاب" },
            { fr: "une carte postale", ar: "بطاقة بريدية" },
            { fr: "l'expéditeur ≠ le destinataire", ar: "المُرسِل ≠ المُرسَل إليه" },
            { fr: "le code postal", ar: "الرمز البريدي" },
            { fr: "une fiche de douane", ar: "استمارة الجمارك" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque culturelle (ص 8) : استخدام « madame » و« monsieur » طبيعي ومهذب جدًا. وبصيغة سؤال (« monsieur ? / madame ? ») تعني: « تحت أمرك / ماذا تريد؟ »." }
      ],
      activities: [
        {
          id: "u1_p9_1",
          dlgIdx: 0,
          page: 9,
          num: "1 (ص 9)",
          title: "Compréhension — الحوار 1: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. La cliente achète du pain.", ar: "الزبونة تشتري خبزًا.", answer: false, exp: "خطأ: اشترت كرواسون وبان أو شوكولا وبريوش وتارت ولم تشترِ خبزًا." },
            { q: "2. La cliente voudrait aussi une tarte.", ar: "الزبونة تريد أيضًا تارت.", answer: true, exp: "صحيح: طلبت « une tarte pour six personnes »." },
            { q: "3. L'employée propose deux sortes de tarte.", ar: "الموظفة تقترح نوعين فقط من التارت.", answer: false, exp: "خطأ: اقترحت ثلاث نكهات (بالتفاح، بالفراولة، بالليمون...)." },
            { q: "4. La cliente choisit la tarte aux pommes.", ar: "الزبونة تختار تارت التفاح.", answer: false, exp: "خطأ: اختارت تارت الفراولة (aux fraises)." }
          ]
        },
        {
          id: "u1_p9_2",
          dlgIdx: 0,
          page: 9,
          num: "2 (ص 9)",
          title: "Grammaire — أكمل بـ « un », « une », « des »",
          type: "fill",
          items: [
            { prompt: "1. Elle achète ___ baguette.", ar: "هي تشتري ___ باجيت (مؤنث).", answers: ["une"], display: "une" },
            { prompt: "2. Il voudrait ___ glace.", ar: "هو يريد ___ آيس كريم (مؤنث).", answers: ["une"], display: "une" },
            { prompt: "3. Vous avez ___ bonbons ?", ar: "هل عندكم ___ بونبون (جمع)؟", answers: ["des"], display: "des" },
            { prompt: "4. Ils achètent ___ pain de campagne.", ar: "هم يشترون ___ خبز ريفي (مذكر).", answers: ["un"], display: "un" },
            { prompt: "5. Nous mangeons ___ brioche.", ar: "نحن نأكل ___ بريوش (مؤنث).", answers: ["une"], display: "une" },
            { prompt: "6. Elle prend ___ gâteaux.", ar: "هي تأخذ ___ كعكات (جمع).", answers: ["des"], display: "des" },
            { prompt: "7. Il va prendre ___ tarte.", ar: "هو سيأخذ ___ تارت (مؤنث).", answers: ["une"], display: "une" },
            { prompt: "8. Il mange ___ gâteau.", ar: "هو يأكل ___ كعكة (مذكر).", answers: ["un"], display: "un" },
            { prompt: "9. Elle voudrait ___ croissant.", ar: "هي تريد ___ كرواسون (مذكر).", answers: ["un"], display: "un" },
            { prompt: "10. Ils ont ___ pains au chocolat.", ar: "هم لديهم ___ بان أو شوكولا (جمع).", answers: ["des"], display: "des" }
          ]
        },
        {
          id: "u1_p9_3",
          dlgIdx: 0,
          page: 9,
          num: "3 (ص 9)",
          title: "Grammaire — أكمل بـ « au », « à la » أو « aux »",
          type: "fill",
          items: [
            { prompt: "1. une tarte ___ pommes", ar: "تارت بالتفاح (جمع)", answers: ["aux"], display: "aux" },
            { prompt: "2. un éclair ___ chocolat", ar: "إكلير بالشوكولاتة (مذكر)", answers: ["au"], display: "au" },
            { prompt: "3. un chou ___ crème", ar: "شو بالكريمة (مؤنث)", answers: ["à la"], display: "à la" },
            { prompt: "4. une glace ___ vanille", ar: "آيس كريم بالفانيليا (مؤنث)", answers: ["à la"], display: "à la" },
            { prompt: "5. un sorbet ___ citron", ar: "سوربيه بالليمون (مذكر)", answers: ["au"], display: "au" },
            { prompt: "6. un bonbon ___ menthe", ar: "بونبون بالنعناع (مؤنث)", answers: ["à la"], display: "à la" }
          ]
        },
        {
          id: "u1_p9_4",
          dlgIdx: 0,
          page: 9,
          num: "4 (ص 9)",
          title: "Vocabulaire — أيّ هذه الأشياء تشتريها من المخبز والحلويات؟",
          ar: "اختر جميع المنتجات التي تُباع في المخبز والحلواني (boulangerie-pâtisserie).",
          type: "multi",
          options: [
            "un croissant", "une fleur", "des bonbons", "une baguette",
            "un chausson aux pommes", "des pommes", "une tarte aux poires",
            "du lait", "une brioche", "du papier", "un éclair au chocolat",
            "un pain au chocolat", "un client"
          ],
          answers: [
            "un croissant", "des bonbons", "une baguette", "un chausson aux pommes",
            "une tarte aux poires", "une brioche", "un éclair au chocolat", "un pain au chocolat"
          ],
          exp: "من المخبز نشتري المخبوزات والخبز والحلويات؛ أما الزهور والتفاح الطازج والحليب والورق فمن محلات أخرى."
        },
        {
          id: "u1_p9_5",
          dlgIdx: 0,
          page: 9,
          num: "5 (ص 9)",
          title: "Communication — أكمل الحوار في المخبز",
          type: "fill",
          items: [
            { prompt: "1. — Monsieur ? → ___", ar: "اطلب اثنين كرواسون من فضلك.", answers: ["Bonjour, je voudrais deux croissants, s'il vous plaît.", "Je voudrais deux croissants, s'il vous plaît.", "Bonjour madame, je voudrais deux croissants.", "Je voudrais deux croissants"], display: "Bonjour, je voudrais deux croissants, s'il vous plaît." },
            { prompt: "2. — Oui, monsieur. Voilà deux croissants. Et avec ceci ? → ___", ar: "اسأل عن أنواع التارت الموجودة.", answers: ["Je voudrais aussi une petite tarte.", "Qu'est-ce que vous avez comme tartes ?", "Je vais prendre aussi une tarte.", "Qu'avez-vous comme tartes ?"], display: "Qu'est-ce que vous avez comme tartes ?" },
            { prompt: "3. — Nous avons des petites tartes aux pommes, aux framboises, au citron... → ___", ar: "اطلب اثنتين صغيرتين بالليمون من فضلك.", answers: ["Alors, deux petites tartes au citron, s'il vous plaît.", "Je vais prendre deux petites tartes au citron, s'il vous plaît.", "Deux petites tartes au citron, s'il vous plaît.", "Deux petites tartes au citron."], display: "Je vais prendre deux petites tartes au citron, s'il vous plaît." }
          ]
        },
        {
          id: "u1_p11_1",
          dlgIdx: 1,
          page: 11,
          num: "1 (ص 11)",
          title: "Compréhension — الحوار 2 (البريد): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Susan envoie une lettre aux États-Unis.", ar: "سوزان ترسل خطابًا إلى الولايات المتحدة.", answer: false, exp: "خطأ: ترسل طردًا (un paquet) فيه كتاب طبخ، وليس خطابًا." },
            { q: "2. Susan achète dix timbres pour l'Europe.", ar: "سوزان تشتري عشرة طوابع لأوروبا.", answer: true, exp: "صحيح: طلبت دفتر طوابع لأوروبا وهو 10 طوابع." },
            { q: "3. Susan n'aime pas les timbres.", ar: "سوزان لا تحب الطوابع.", answer: false, exp: "خطأ: طلبت طوابع جميلة وأُعجبت بها (C'est parfait !)." },
            { q: "4. Elle achète un carnet de beaux timbres.", ar: "هي تشتري دفترًا من الطوابع الجميلة.", answer: false, exp: "خطأ: اشترت 5 طوابع جميلة فقط (« cinq jolis timbres »)." }
          ]
        },
        {
          id: "u1_p11_2",
          dlgIdx: 1,
          page: 11,
          num: "2 (ص 11)",
          title: "Grammaire — كوّن سؤالاً مناسبًا للإجابة",
          type: "fill",
          items: [
            { prompt: "1. ___ ? — Non, je n'ai pas l'adresse du restaurant.", ar: "اسأل: هل لديك عنوان المطعم؟", answers: ["Avez-vous l'adresse du restaurant", "Est-ce que vous avez l'adresse du restaurant", "Vous avez l'adresse du restaurant", "Tu as l'adresse du restaurant"], display: "Est-ce que vous avez l'adresse du restaurant ?" },
            { prompt: "2. ___ ? — Oui, je travaille à la Poste.", ar: "اسأل: هل تعمل في البريد؟", answers: ["Travaillez-vous à la Poste", "Est-ce que vous travaillez à la Poste", "Vous travaillez à la Poste", "Tu travailles à la Poste"], display: "Est-ce que vous travaillez à la Poste ?" },
            { prompt: "3. ___ ? — Non, je préfère envoyer le paquet en tarif normal.", ar: "اسأل: هل ترسل الطرد بالبريد السريع (الأولوية)؟", answers: ["Préférez-vous envoyer le paquet en prioritaire", "Est-ce que vous envoyez le paquet en prioritaire", "Vous l'envoyez en prioritaire", "En tarif prioritaire"], display: "Est-ce que vous envoyez le paquet en prioritaire ?" },
            { prompt: "4. ___ ? — Oui, je reçois souvent des lettres.", ar: "اسأل: هل تستلم خطابات كثيرًا؟", answers: ["Recevez-vous souvent des lettres", "Est-ce que vous recevez souvent des lettres", "Vous recevez souvent des lettres"], display: "Recevez-vous souvent des lettres ?" },
            { prompt: "5. ___ ? — Oui, je connais le code postal de cette ville.", ar: "اسأل: هل تعرف الرمز البريدي لهذه المدينة؟", answers: ["Connaissez-vous le code postal de cette ville", "Est-ce que vous connaissez le code postal de cette ville", "Vous connaissez le code postal de cette ville"], display: "Connaissez-vous le code postal de cette ville ?" }
          ]
        },
        {
          id: "u1_p11_3",
          dlgIdx: 1,
          page: 11,
          num: "3 (ص 11)",
          title: "Vocabulaire — اختر الكلمة الصحيحة (ص 11)",
          type: "mcq_group",
          items: [
            { q: "1. Vous envoyez cette lettre en ___ normal ?", ar: "هل ترسل هذا الخطاب بالتعريفة العادية؟", options: ["tarif", "prix"], answer: "tarif", exp: "في البريد نستخدم تعبير en tarif normal / prioritaire." },
            { q: "2. J'ai reçu un ___ de Grèce.", ar: "استلمت طردًا من اليونان.", options: ["carnet", "colis"], answer: "colis", exp: "colis = طرد بريدي." },
            { q: "3. Je voudrais ___ cette lettre en Pologne.", ar: "أريد إرسال هذا الخطاب إلى بولندا.", options: ["recevoir", "envoyer"], answer: "envoyer", exp: "envoyer = يُرسل (عكس recevoir)." },
            { q: "4. Vous devez remplir une fiche de ___.", ar: "يجب أن تملأ استمارة جمارك.", options: ["douane", "timbre"], answer: "douane", exp: "fiche de douane = استمارة الجمارك." },
            { q: "5. Vous connaissez le code ___ de ce village ?", ar: "هل تعرف الرمز البريدي لهذه القرية؟", options: ["prioritaire", "postal"], answer: "postal", exp: "le code postal = الرمز البريدي." }
          ]
        },
        {
          id: "u1_p11_4",
          dlgIdx: 1,
          page: 11,
          num: "4 & 5 (ص 11)",
          title: "Communication — أكمل حوار البريد",
          type: "fill",
          items: [
            { prompt: "1. — Je ___ envoyer ce colis en Angleterre, s'il vous plaît.", ar: "أريد إرسال هذا الطرد إلى إنجلترا من فضلك.", answers: ["voudrais"], display: "voudrais" },
            { prompt: "2a. — Oui, monsieur. En ___ normal...", ar: "نعم يا سيدي. بالتعريفة العادية...", answers: ["tarif"], display: "tarif" },
            { prompt: "2b. ... ou ___ ?", ar: "... أم بالبريد السريع (الأولوية)؟", answers: ["en prioritaire", "prioritaire"], display: "en prioritaire" }
          ]
        },
        {
          id: "u1_p9_6",
          dlgIdx: 0,
          page: 9,
          num: "6 (ص 9)",
          title: "À vous ! — اطلب من المخبز",
          type: "open"
        },
        {
          id: "u1_p11_5",
          dlgIdx: 1,
          page: 11,
          num: "4 (ص 11)",
          title: "À vous ! — اطلب طوابع وأرسل طردًا في البريد",
          type: "open"
        }
      ],
      mission: "1) في المخبز (ص 9): اطلب باجيت واثنين بان أو شوكولا وكرواسون. 2) في البريد (ص 11): اطلب 10 طوابع وطابعين للسنغال وإرسال طرد لألمانيا.",
      modelAnswer: "Bonjour, je voudrais une baguette, deux pains au chocolat et un croissant, s'il vous plaît. — Et à la poste : Bonjour, je voudrais dix timbres, deux timbres pour le Sénégal et envoyer ce paquet en Allemagne."
    },

    2: {
      fullBook: true,
      bookPages: '12–15',
      dialogues: [
        {
          title: '1. Au marché (ص 12 · تسجيل 4)',
          shortTitle: 'السوق · ص 12',
          audio: './audio/u2_d1.mp3',
          image: './img/u2_d1.jpg',
          introEnd: 10.00,
          turns: [
            { speaker: "Le marchand", fr: "Bonjour, madame, vous désirez ?", ar: "صباح الخير يا مدام، ماذا تريدين؟", clip: [10.10, 11.60] },
            { speaker: "La cliente", fr: "Je voudrais un kilo de tomates, deux courgettes et un poivron vert, s'il vous plaît.", ar: "أريد كيلو طماطم، وكوستين، وفلفلة خضراء، من فضلك.", clip: [11.70, 16.30] },
            { speaker: "Le marchand", fr: "Voilà, madame. Et avec ceci ?", ar: "تفضلي يا مدام. وماذا مع هذا؟", clip: [16.75, 18.30] },
            { speaker: "La cliente", fr: "Je vais prendre aussi quatre pommes et une livre de fraises.", ar: "سآخذ أيضًا أربع تفاحات ونصف كيلو فراولة.", clip: [20.20, 23.70] },
            { speaker: "Le marchand", fr: "Voilà. Ce sera tout ?", ar: "تفضلي. هل هذا كل شيء؟", clip: [23.90, 25.25] },
            { speaker: "La cliente", fr: "Non, je voudrais aussi un peu de persil.", ar: "لا، أريد أيضًا قليلاً من البقدونس.", clip: [25.30, 27.00] }
          ]
        },
        {
          title: '2. À l’épicerie (ص 14 · تسجيل 5)',
          shortTitle: 'البقالة · ص 14',
          audio: './audio/u2_d2.mp3',
          image: './img/u2_d2.jpg',
          introEnd: 4.30,
          turns: [
            { speaker: "Le client", fr: "Alors, il me faut... du jambon, du comté, de la crème fraîche, des œufs, de l'eau... Bonjour monsieur, je voudrais un morceau de comté, s'il vous plaît.", ar: "إذن، أحتاج... لحم جامبون، وجبن كونتيه، وقشطة طازجة، وبيضًا، وماءً... صباح الخير يا سيدي، أريد قطعة من جبن الكونتيه، من فضلك.", clip: [4.40, 16.20] },
            { speaker: "L'épicier", fr: "Voilà, monsieur, et avec ceci ?", ar: "تفضل يا سيدي، وماذا أيضًا؟", clip: [18.65, 20.90] },
            { speaker: "Le client", fr: "Donnez-moi aussi un petit pot de crème fraîche et une douzaine d'œufs.", ar: "أعطني أيضًا علبة صغيرة من القشطة الطازجة ودستة بيض.", clip: [20.95, 24.20] },
            { speaker: "L'épicier", fr: "Voilà. Ce sera tout ?", ar: "تفضل. هل هذا كل شيء؟", clip: [26.90, 28.60] },
            { speaker: "Le client", fr: "Non, il me faut aussi quatre tranches de jambon, s'il vous plaît. Et je vais prendre deux bouteilles d'eau plate.", ar: "لا، أحتاج أيضًا أربع شرائح جامبون، من فضلك. وسآخذ زجاجتين من الماء العادي (بدون غاز).", clip: [28.70, 33.40] }
          ]
        }
      ],
      cards: [
        ["Je voudrais un kilo de tomates, s'il vous plaît.", "أريد كيلو طماطم، من فضلك."],
        ["Je vais prendre aussi une livre de fraises.", "سآخذ أيضًا نصف كيلو فراولة."],
        ["Je voudrais aussi un peu de persil.", "أريد أيضًا قليلاً من البقدونس."],
        ["Il me faut une douzaine d'œufs.", "أحتاج دستة بيض."],
        ["Je voudrais un morceau de comté.", "أريد قطعة من جبن الكونتيه."],
        ["Donnez-moi un petit pot de crème fraîche.", "أعطني علبة صغيرة من القشطة الطازجة."],
        ["Il me faut quatre tranches de jambon.", "أحتاج أربع شرائح جامبون."],
        ["Je vais prendre deux bouteilles d'eau plate.", "سآخذ زجاجتين ماء عادي (غير فوار)."],
        ["Un litre d'huile, s'il vous plaît.", "لتر زيت، من فضلك."],
        ["Il me faut du fromage et de la confiture.", "أحتاج جبنًا ومربى."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "un kilo de...", ar: "كيلو من..." },
        { dlgIdx: 0, fr: "une livre de = 500 grammes de...", ar: "رطل / نصف كيلو = 500 جرام من..." },
        { dlgIdx: 0, fr: "quatre citrons...", ar: "أربع ليمونات... (العدد مباشرة)" },
        { dlgIdx: 0, fr: "une douzaine de...", ar: "دستة (12) من..." },
        { dlgIdx: 0, fr: "un litre de... / un demi-litre de...", ar: "لتر من... / نصف لتر من..." },
        { dlgIdx: 1, fr: "Je voudrais... un paquet de biscuits, un pot de crème...", ar: "أريد... باكو بسكويت، علبة قشطة..." },
        { dlgIdx: 1, fr: "Il me faut... un morceau de fromage, une tranche de jambon...", ar: "أحتاج... قطعة جبن، شريحة لحم..." },
        { dlgIdx: 1, fr: "Donnez-moi... un tube de mayonnaise... / Je vais prendre... une bouteille d'huile...", ar: "أعطني... أنبوبة مايونيز / سآخذ... زجاجة زيت..." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Expression de la quantité (ص 12)",
          items: [
            { fr: "un kilo de tomates, un litre d'huile (pas : des tomates)", ar: "بعد الكميات المحددة نستخدم de أو d' بدون أداة." },
            { fr: "beaucoup d'amis, un grand nombre de gens", ar: "كذلك مع الكميات غير المحددة مثل beaucoup وun peu نستخدم de / d'." },
            { fr: "un peu de persil (pas : du persil)", ar: "تُحذف أداة التجزئة بعد un peu de." }
          ]
        },
        {
          dlgIdx: 1,
          title: "Quantité indéfinie — أدوات التجزئة (ص 14)",
          items: [
            { fr: "Nom masculin : du jambon, du fromage", ar: "مذكر مفرد غير محدد ← du" },
            { fr: "Nom féminin : de la confiture, de la crème", ar: "مؤنث مفرد غير محدد ← de la" },
            { fr: "Devant h muet ou voyelle : de l'eau, de l'huile", ar: "مفرد يبدأ بمتحرك أو h صامتة ← de l'" },
            { fr: "Nom pluriel : des épinards", ar: "جمع غير محدد ← des" }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Quelques légumes (ص 12)",
          arTitle: "خضروات",
          items: [
            { fr: "une pomme de terre", ar: "بطاطس" },
            { fr: "une courgette", ar: "كوسة" },
            { fr: "un oignon", ar: "بصل" },
            { fr: "une aubergine", ar: "باذنجان" },
            { fr: "une tomate", ar: "طماطم" },
            { fr: "un chou-fleur", ar: "قرنبيط" },
            { fr: "une carotte", ar: "جزر" },
            { fr: "un poivron rouge / vert", ar: "فلفل أحمر / أخضر" },
            { fr: "un poireau", ar: "كرات" },
            { fr: "un brocoli", ar: "بروكلي" },
            { fr: "une salade", ar: "خس / سلطة" },
            { fr: "des haricots verts", ar: "فاصوليا خضراء" },
            { fr: "des champignons", ar: "مشروم" }
          ]
        },
        {
          dlgIdx: 0,
          title: "Quelques fruits (ص 12)",
          arTitle: "فواكه",
          items: [
            { fr: "une pomme", ar: "تفاحة" },
            { fr: "une orange", ar: "برتقالة" },
            { fr: "un citron", ar: "ليمونة" },
            { fr: "un pamplemousse", ar: "جريب فروت" },
            { fr: "une poire", ar: "كمثرى" },
            { fr: "une pêche", ar: "خوخ" },
            { fr: "des cerises", ar: "كرز" },
            { fr: "des fraises", ar: "فراولة" },
            { fr: "un abricot", ar: "مشمش" },
            { fr: "une banane", ar: "موزة" },
            { fr: "du raisin", ar: "عنب" }
          ]
        },
        {
          dlgIdx: 0,
          title: "Quelques herbes (ص 12)",
          arTitle: "أعشاب عطرية",
          items: [
            { fr: "le persil", ar: "بقدونس" },
            { fr: "la menthe", ar: "نعناع" },
            { fr: "le basilic", ar: "ريحان" },
            { fr: "le thym", ar: "زعتر" },
            { fr: "le romarin", ar: "روزماري (إكليل الجبل)" },
            { fr: "le laurier", ar: "ورق لورا" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Produits de base (ص 14)",
          arTitle: "سلع أساسية",
          items: [
            { fr: "le riz", ar: "أرز" },
            { fr: "les pâtes", ar: "مكرونة" },
            { fr: "le sucre", ar: "سكر" },
            { fr: "la farine", ar: "دقيق" },
            { fr: "la confiture", ar: "مربى" },
            { fr: "le miel", ar: "عسل" },
            { fr: "les conserves", ar: "معلبات" },
            { fr: "la sauce tomate", ar: "صلصة طماطم" },
            { fr: "la mayonnaise", ar: "مايونيز" },
            { fr: "l'huile", ar: "زيت" },
            { fr: "le vinaigre", ar: "خل" },
            { fr: "le sel", ar: "ملح" },
            { fr: "le poivre", ar: "فلفل أسود" },
            { fr: "l'eau minérale", ar: "مياه معدنية" },
            { fr: "le vin", ar: "نبيذ" },
            { fr: "la bière", ar: "بيرة" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Produits frais (ص 14)",
          arTitle: "منتجات طازجة",
          items: [
            { fr: "le jambon", ar: "جامبون" },
            { fr: "le fromage", ar: "جبن" },
            { fr: "le lait", ar: "حليب" },
            { fr: "le beurre", ar: "زبدة" },
            { fr: "les yaourts", ar: "زبادي" },
            { fr: "la crème fraîche", ar: "قشطة طازجة" },
            { fr: "les œufs", ar: "بيض" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Viande & poisson (ص 14)",
          arTitle: "اللحوم والأسماك",
          items: [
            { fr: "le porc", ar: "لحم خنزير" },
            { fr: "le bœuf", ar: "لحم بقري" },
            { fr: "l'agneau", ar: "لحم ضأن" },
            { fr: "le veau", ar: "لحم بتلو" },
            { fr: "le poulet", ar: "دجاج" },
            { fr: "le saumon", ar: "سلمون" },
            { fr: "la truite", ar: "سلمون مرقط" },
            { fr: "le thon", ar: "تونة" },
            { fr: "la sole", ar: "سمك موسى" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque linguistique (ص 12) : عبارة « un demi-kilo » نادرة جدًا، والفرنسيون يقولون « une livre » أو « 500 grammes »." },
        { dlgIdx: 1, text: "Remarque de vocabulaire (ص 14) : نميّز بين الماء المعدني « plate » (بدون غاز مثل Évian/Volvic) و« gazeuse » (فوار مثل Perrier/Badoit)." }
      ],
      activities: [
        {
          id: "u2_p13_1",
          dlgIdx: 0,
          page: 13,
          num: "1 (ص 13)",
          title: "Compréhension — الحوار 1 (السوق): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. La cliente achète seulement des légumes.", ar: "الزبونة تشتري خضروات فقط.", answer: false, exp: "خطأ: اشترت فواكه أيضًا (أربع تفاحات ونصف كيلو فراولة) وبقدونس." },
            { q: "2. Les pommes sont des légumes.", ar: "التفاح من الخضروات.", answer: false, exp: "خطأ: التفاح من الفواكه (des fruits)." },
            { q: "3. La cliente achète 500 grammes de fraises.", ar: "الزبونة تشتري 500 جرام من الفراولة.", answer: true, exp: "صحيح: طلبت « une livre de fraises » وune livre تساوي 500 جرام." },
            { q: "4. La cliente achète une herbe.", ar: "الزبونة تشتري عشبًا عطريًا.", answer: true, exp: "صحيح: طلبت البقدونس (un peu de persil)." }
          ]
        },
        {
          id: "u2_p13_2",
          dlgIdx: 0,
          page: 13,
          num: "2 (ص 13)",
          title: "Grammaire — أكمل بـ « de » أو « d' »",
          type: "fill",
          items: [
            { prompt: "1. un litre ___ eau", ar: "لتر ماء", answers: ["d'"], display: "d'" },
            { prompt: "2. un kilo ___ carottes", ar: "كيلو جزر", answers: ["de"], display: "de" },
            { prompt: "3. une bouteille ___ huile", ar: "زجاجة زيت", answers: ["d'"], display: "d'" },
            { prompt: "4. beaucoup ___ oignons", ar: "الكثير من البصل", answers: ["d'"], display: "d'" },
            { prompt: "5. une livre ___ abricots", ar: "نصف كيلو مشمش", answers: ["d'"], display: "d'" },
            { prompt: "6. un paquet ___ sucre", ar: "باكو سكر", answers: ["de"], display: "de" }
          ]
        },
        {
          id: "u2_p13_3",
          dlgIdx: 0,
          page: 13,
          num: "3 (ص 13)",
          title: "Grammaire & Vocabulaire — ضع « un », « une » أو « des »",
          type: "fill",
          items: [
            { prompt: "1. ___ fraises", ar: "فراولة (جمع · فاكهة)", answers: ["des"], display: "des (fruit)" },
            { prompt: "2. ___ carotte", ar: "جزرة (مؤنث · خضار)", answers: ["une"], display: "une (légume)" },
            { prompt: "3. ___ poireau", ar: "كرات (مذكر · خضار)", answers: ["un"], display: "un (légume)" },
            { prompt: "4. ___ citron", ar: "ليمونة (مذكر · فاكهة)", answers: ["un"], display: "un (fruit)" },
            { prompt: "5. ___ poivron", ar: "فلفلة (مذكر · خضار)", answers: ["un"], display: "un (légume)" },
            { prompt: "6. ___ cerises", ar: "كرز (جمع · فاكهة)", answers: ["des"], display: "des (fruit)" },
            { prompt: "7. ___ oignon", ar: "بصلة (مذكر · خضار)", answers: ["un"], display: "un (légume)" },
            { prompt: "8. ___ poire", ar: "كمثرى (مؤنث · فاكهة)", answers: ["une"], display: "une (fruit)" },
            { prompt: "9. ___ chou-fleur", ar: "قرنبيطة (مذكر · خضار)", answers: ["un"], display: "un (légume)" },
            { prompt: "10. ___ aubergines", ar: "باذنجان (جمع · خضار)", answers: ["des"], display: "des (légume)" }
          ]
        },
        {
          id: "u2_p13_5",
          dlgIdx: 0,
          page: 13,
          num: "5 (ص 13)",
          title: "Communication — رتّب جمل الحوار بالترتيب الصحيح",
          type: "order",
          q: "رتّب جمل الحوار الأربعة (من 1 إلى 4):",
          ar: "اضغط الجمل بالترتيب الطبيعي للمحادثة عند بائع الفاكهة.",
          tokens: [
            "d. — Ce sera tout, merci.",
            "a. — Voilà, monsieur. Et avec ceci ?",
            "b. — Je voudrais six pêches et une livre de cerises, s'il vous plaît.",
            "c. — Bonjour, monsieur, vous désirez ?"
          ],
          answer: [
            "c. — Bonjour, monsieur, vous désirez ?",
            "b. — Je voudrais six pêches et une livre de cerises, s'il vous plaît.",
            "a. — Voilà, monsieur. Et avec ceci ?",
            "d. — Ce sera tout, merci."
          ],
          full: "c → b → a → d",
          exp: "الترتيب الصحيح: c (ترحيب البائع) ← b (طلب الزبون) ← a (هل من شيء آخر؟) ← d (هذا كل شيء)."
        },
        {
          id: "u2_p15_1",
          dlgIdx: 1,
          page: 15,
          num: "1 (ص 15)",
          title: "Compréhension — الحوار 2 (البقالة): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le client achète un morceau de fromage.", ar: "الزبون يشتري قطعة جبن.", answer: true, exp: "صحيح: طلب « un morceau de comté » (الكونتيه نوع جبن)." },
            { q: "2. Il achète aussi douze œufs.", ar: "هو يشتري أيضًا اثنتي عشرة بيضة.", answer: true, exp: "صحيح: طلب « une douzaine d'œufs » أي 12 بيضة." },
            { q: "3. L'épicier n'a pas d'eau minérale.", ar: "البقال ليس لديه مياه معدنية.", answer: false, exp: "خطأ: الزبون يطلب زجاجتي ماء عادي ولا يوجد ما يمنع توفره." }
          ]
        },
        {
          id: "u2_p15_2",
          dlgIdx: 1,
          page: 15,
          num: "2 (ص 15)",
          title: "Grammaire — أكمل بـ « du », « de la », « de l' », « des », « de » أو « d' »",
          type: "fill",
          items: [
            { prompt: "1. ___ jambon", ar: "لحم جامبون (كمية غير محددة · مذكر)", answers: ["du"], display: "du" },
            { prompt: "2. deux tranches ___ jambon", ar: "شريحتان من الجامبون (كمية محددة)", answers: ["de"], display: "de" },
            { prompt: "3. une bouteille ___ huile", ar: "زجاجة زيت (كمية محددة + متحرك)", answers: ["d'"], display: "d'" },
            { prompt: "4. ___ huile", ar: "زيت (كمية غير محددة + h صامتة)", answers: ["de l'"], display: "de l'" },
            { prompt: "5. un kilo ___ farine", ar: "كيلو دقيق (كمية محددة)", answers: ["de"], display: "de" },
            { prompt: "6. ___ farine", ar: "دقيق (كمية غير محددة · مؤنث)", answers: ["de la"], display: "de la" },
            { prompt: "7. ___ œufs", ar: "بيض (كمية غير محددة · جمع)", answers: ["des"], display: "des" },
            { prompt: "8. une douzaine ___ œufs", ar: "دستة بيض (كمية محددة + متحرك)", answers: ["d'"], display: "d'" },
            { prompt: "9. ___ biscuits", ar: "بسكويت (كمية غير محددة · جمع)", answers: ["des"], display: "des" },
            { prompt: "10. un paquet ___ biscuits", ar: "علبة بسكويت (كمية محددة)", answers: ["de"], display: "de" }
          ]
        },
        {
          id: "u2_p15_3",
          dlgIdx: 1,
          page: 15,
          num: "3 (ص 15)",
          title: "Vocabulaire — سمِّ المنتجات المرسومة في الكتاب (ص 15)",
          image: "./img/u2_ex3.jpg",
          type: "fill",
          items: [
            { prompt: "1. ___ (رسم رقم 1)", ar: "مكرونة (من رسوم ص 15)", answers: ["des pâtes", "les pâtes", "pâtes"], display: "des pâtes" },
            { prompt: "2. ___ (رسم رقم 2)", ar: "دجاجة / لحم دجاج", answers: ["un poulet", "du poulet", "le poulet", "poulet"], display: "un poulet / du poulet" },
            { prompt: "3. ___ (رسم رقم 3)", ar: "زبادي", answers: ["un yaourt", "du yaourt", "des yaourts", "yaourt"], display: "un yaourt" },
            { prompt: "4. ___ (رسم رقم 4)", ar: "مربى", answers: ["de la confiture", "la confiture", "un pot de confiture", "confiture"], display: "de la confiture" },
            { prompt: "5. ___ (رسم رقم 5)", ar: "بيض", answers: ["des œufs", "les œufs", "œufs"], display: "des œufs" },
            { prompt: "6. ___ (رسم رقم 6)", ar: "زيت", answers: ["de l'huile", "l'huile", "une bouteille d'huile", "huile"], display: "de l'huile" }
          ]
        },
        {
          id: "u2_p15_4",
          dlgIdx: 1,
          page: 15,
          num: "4 (ص 15)",
          title: "Communication — اختر الإجابة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "1. — Bonjour, madame, vous ___ ?", ar: "صباح الخير يا مدام، ماذا تريدين؟", options: ["désirez", "donnez"], answer: "désirez", exp: "vous désirez ? = ماذا تريدين؟" },
            { q: "2. — Je ___ une bouteille d'huile d'olive, s'il vous plaît.", ar: "أريد زجاجة زيت زيتون، من فضلك.", options: ["vais", "voudrais"], answer: "voudrais", exp: "Je voudrais + اسم، أما vais فتأتي قبل prendre." },
            { q: "4. — ___ aussi six œufs et un pot de crème fraîche.", ar: "أعطني أيضًا ست بيضات وعلبة قشطة طازجة.", options: ["Dites", "Donnez-moi"], answer: "Donnez-moi", exp: "Donnez-moi = أعطني." },
            { q: "5. — Voilà. Ce ___ tout ?", ar: "تفضلي. هل هذا كل شيء؟", options: ["sera", "faut"], answer: "sera", exp: "Ce sera tout ? = هل هذا كل شيء؟" }
          ]
        },
        {
          id: "u2_p13_4",
          dlgIdx: 0,
          page: 13,
          num: "4 (ص 13)",
          title: "À vous ! — اكتب قائمة مشترياتك من السوق",
          type: "open"
        },
        {
          id: "u2_p15_5",
          dlgIdx: 1,
          page: 15,
          num: "5 & 6 (ص 15)",
          title: "À vous ! — اكتب قائمة مشتريات البقالة ومكونات وصفتك المفضلة",
          type: "open"
        }
      ],
      mission: "1) في السوق (ص 13): اطلب 2 فلفل، 6 تفاحات، كيلو كرز، 500 جم فاصوليا خضراء، و12 طماطم. 2) في البقالة (ص 15): اطلب روكفور وزبدة وعسل وخل ودقيق.",
      modelAnswer: "Bonjour, je voudrais deux poivrons, six pommes, un kilo de cerises, une livre de haricots verts et douze tomates. Je voudrais aussi du roquefort, un paquet de beurre, un pot de miel, une bouteille de vinaigre et un kilo de farine."
    },

    3: {
      fullBook: true,
      bookPages: '16–17',
      dialogues: [
        {
          title: 'Dans une papeterie (ص 16 · تسجيل 6)',
          shortTitle: 'المكتبة · ص 16',
          audio: './audio/u3_d1.mp3',
          image: './img/u3_d1.jpg',
          introEnd: 10.40,
          turns: [
            { speaker: "La vendeuse", fr: "Bonjour, monsieur, je peux vous renseigner ?", ar: "صباح الخير يا سيدي، هل يمكنني مساعدتك (إفادتك)؟", clip: [10.45, 13.50] },
            { speaker: "Le client", fr: "Oui, je voudrais voir les stylos à plume, s'il vous plaît.", ar: "نعم، أريد رؤية أقلام الحبر السائل (الريشة)، من فضلك.", clip: [13.60, 15.85] },
            { speaker: "La vendeuse", fr: "Oui, vous voulez mettre combien ?", ar: "نعم، في حدود كم تريد أن تدفع؟", clip: [16.10, 18.05] },
            { speaker: "Le client", fr: "Je ne sais pas, 40, 50 €, ça dépend.", ar: "لا أدري، 40 أو 50 يورو، حسب القلم.", clip: [18.85, 21.95] },
            { speaker: "La vendeuse", fr: "Alors, regardez ici.", ar: "إذن، انظر هنا.", clip: [24.75, 26.20] },
            { speaker: "Le client", fr: "Ah, ce stylo est très joli, il fait combien ?", ar: "آه، هذا القلم جميل جدًا، بكم هو؟", clip: [27.05, 32.40] },
            { speaker: "La vendeuse", fr: "75 €, monsieur.", ar: "بـ 75 يورو يا سيدي.", clip: [33.15, 34.10] },
            { speaker: "Le client", fr: "Euh... Et vous pouvez me dire le prix de ce stylo noir ?", ar: "إم... وهل يمكنكِ أن تقولي لي سعر هذا القلم الأسود؟", clip: [34.60, 37.65] },
            { speaker: "La vendeuse", fr: "Bien sûr, il fait 32 €.", ar: "بالتأكيد، سعره 32 يورو.", clip: [38.05, 39.50] },
            { speaker: "Le client", fr: "Et ce stylo bleu, là ?", ar: "وهذا القلم الأزرق هناك؟", clip: [42.80, 44.00] },
            { speaker: "La vendeuse", fr: "Tous ces stylos sont à 47 €.", ar: "كل هذه الأقلام بـ 47 يورو.", clip: [44.60, 46.90] },
            { speaker: "Le client", fr: "Alors, je vais prendre le bleu.", ar: "إذن، سآخذ الأزرق.", clip: [47.60, 48.70] },
            { speaker: "La vendeuse", fr: "C'est pour offrir ?", ar: "هل هو هدية؟", clip: [49.40, 50.25] },
            { speaker: "Le client", fr: "Oui, s'il vous plaît.", ar: "نعم، من فضلك.", clip: [50.45, 51.30] }
          ]
        }
      ],
      cards: [
        ["Bonjour, je peux vous renseigner ?", "مرحبًا، هل يمكنني مساعدتك؟"],
        ["Je voudrais voir les stylos à plume.", "أريد رؤية أقلام الحبر."],
        ["Vous voulez mettre combien ?", "في حدود كم تريد أن تدفع؟"],
        ["Ce stylo fait combien ?", "بكم هذا القلم؟"],
        ["Vous pouvez me dire le prix de ce stylo noir ?", "هل يمكنك أن تقولي لي سعر هذا القلم الأسود؟"],
        ["Tous ces stylos sont à 47 €.", "كل هذه الأقلام بسعر 47 يورو."],
        ["Je vais prendre le bleu.", "سآخذ الأزرق."],
        ["C'est pour offrir ?", "هل هو لتقديمه كهدية؟"],
        ["Vous pouvez répéter ?", "هل يمكنك التكرار؟"],
        ["Quel est le prix de ce classeur ?", "ما سعر هذا الملف (الكلاسور)؟"]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Vous pouvez me dire le prix de... ?", ar: "هل يمكنك أن تقول لي سعر...؟" },
        { dlgIdx: 0, fr: "C'est combien ? / Ça fait combien ? (au total)", ar: "بكم هذا؟ / كم المجموع (بالكامل)؟" },
        { dlgIdx: 0, fr: "Les cerises sont à combien ?", ar: "بكم الكرز؟ (للجمع: sont à)" },
        { dlgIdx: 0, fr: "Ce pantalon fait combien ?", ar: "بكم هذا البنطلون؟" },
        { dlgIdx: 0, fr: "Quel est le prix de... ?", ar: "ما هو سعر...؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "L'utilisation de l'infinitif (ص 16)",
          items: [
            { fr: "Si le premier verbe est conjugué, le deuxième est à l'infinitif :", ar: "إذا صُرّف الفعل الأول، يأتي الفعل الثاني في المصدر (بدون تصريف):" },
            { fr: "Je voudrais voir. · Je peux vous renseigner ? · Vous voulez mettre combien ?", ar: "أمثلة: أريد أن أرى · هل يمكنني إفادتك · كم تريد أن تدفع" },
            { fr: "Vous pouvez me dire... ? · Je vais prendre... · Vous pouvez répéter ?", ar: "هل يمكنك أن تقول لي... · سآخذ... · هل يمكنك أن تكرر..." },
            { fr: "« Pour » + infinitif : C'est pour offrir. Pour faire un cadeau. C'est pour savoir...", ar: "بعد حرف الجر pour يأتي الفعل في المصدر: إنه هدية / لأعرف..." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Dans une papeterie (ص 16)",
          arTitle: "في المكتبة",
          items: [
            { fr: "un stylo à plume", ar: "قلم حبر (ريشة)" },
            { fr: "des cartouches", ar: "عبوات حبر" },
            { fr: "un stylo-bille / un Bic", ar: "قلم جاف" },
            { fr: "un porte-mine", ar: "قلم سنون" },
            { fr: "un crayon", ar: "قلم رصاص" },
            { fr: "un crayon de couleur", ar: "قلم تلوين" },
            { fr: "une gomme", ar: "ممحاة (أستيكة)" },
            { fr: "du papier à lettres", ar: "ورق رسائل" },
            { fr: "des enveloppes", ar: "أظرف" },
            { fr: "un classeur", ar: "ملف حلقات (كلاسور)" },
            { fr: "un dossier", ar: "حافظة أوراق" },
            { fr: "des chemises cartonnées", ar: "ملفات كرتونية" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "1. البائع يسأل عادةً « Vous voulez mettre combien ? » ولا يقول أبدًا « Vous voulez dépenser combien ? »." },
        { dlgIdx: 0, text: "2. « C'est pour offrir » = لتقديمه كهدية (Pour faire un cadeau)." },
        { dlgIdx: 0, text: "3. « Je peux vous renseigner ? » = هل يمكنني تقديم معلومات / مساعدتك؟" }
      ],
      activities: [
        {
          id: "u3_p17_1",
          dlgIdx: 0,
          page: 17,
          num: "1 (ص 17)",
          title: "Compréhension — الحوار: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le client sait exactement combien il veut dépenser.", ar: "الزبون يعرف بالضبط المبلغ الذي يريد إنفاقه.", answer: false, exp: "خطأ: قال « Je ne sais pas, 40, 50 €, ça dépend »." },
            { q: "2. Le client n'aime pas le stylo à 75 €.", ar: "الزبون لا يعجبه القلم أبو 75 يورو.", answer: false, exp: "خطأ: أعجبه جدًا (ce stylo est très joli) لكنه غالي الثمن عليه." },
            { q: "3. Il décide d'acheter un stylo bleu.", ar: "هو يقرر شراء قلم أزرق.", answer: true, exp: "صحيح: قال « Alors, je vais prendre le bleu »." },
            { q: "4. Le client veut faire un cadeau.", ar: "الزبون يريد تقديم هدية.", answer: true, exp: "صحيح: سألته البائعة « C'est pour offrir ? » فأجاب « Oui, s'il vous plaît »." }
          ]
        },
        {
          id: "u3_p17_2",
          dlgIdx: 0,
          page: 17,
          num: "2 (ص 17)",
          title: "Grammaire & Vocabulaire — أكمل بالفعل في المصدر من الحوار",
          type: "fill",
          items: [
            { prompt: "1. Vous voulez ___ combien ?", ar: "كم تريد أن تدفع (تضع من مبلغ)؟", answers: ["mettre"], display: "mettre" },
            { prompt: "2. Je vais ___ le classeur rouge.", ar: "سآخذ الملف الأحمر.", answers: ["prendre"], display: "prendre" },
            { prompt: "3. Je peux vous ___ ?", ar: "هل يمكنني إفادتك / مساعدتك؟", answers: ["renseigner"], display: "renseigner" },
            { prompt: "4. Je voudrais ___ les stylos à plume.", ar: "أريد أن أرى أقلام الحبر.", answers: ["voir"], display: "voir" },
            { prompt: "5. Vous pouvez me ___ le prix de ce porte-mine ?", ar: "هل يمكنك أن تقولي لي سعر هذا القلم السنون؟", answers: ["dire"], display: "dire" }
          ]
        },
        {
          id: "u3_p17_3",
          dlgIdx: 0,
          page: 17,
          num: "3 (ص 17)",
          title: "Vocabulaire — اختر الكلمة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "1. Je voudrais du papier à ___.", ar: "أريد ورق رسائل.", options: ["lettres", "plume"], answer: "lettres", exp: "du papier à lettres = ورق رسائل." },
            { q: "2. L'enfant dessine avec un ___ de couleur.", ar: "الطفل يرسم بقلم تلوين.", options: ["stylo", "crayon"], answer: "crayon", exp: "un crayon de couleur = قلم تلوين." },
            { q: "3. J'efface avec une ___.", ar: "أمسح بممحاة (أستيكة).", options: ["gomme", "cartouche"], answer: "gomme", exp: "une gomme = ممحاة." },
            { q: "4. Il me faut un porte-___.", ar: "أحتاج قلم سنون.", options: ["mine", "bille"], answer: "mine", exp: "un porte-mine = قلم سنون (أما الجاف فهو stylo-bille)." },
            { q: "5. Je mets les documents dans un ___.", ar: "أضع المستندات في حافظة/ملف.", options: ["papier", "dossier"], answer: "dossier", exp: "un dossier = حافظة/ملف مستندات." }
          ]
        },
        {
          id: "u3_p17_4",
          dlgIdx: 0,
          page: 17,
          num: "4 (ص 17)",
          title: "Communication — صِل البداية بالنهاية المناسبة",
          type: "mcq_group",
          items: [
            { q: "1. Vous pouvez me dire ___", ar: "هل يمكنك أن تقول لي سعر هذا القلم؟", options: ["à combien ?", "combien ?", "le prix de ce stylo ?"], answer: "le prix de ce stylo ?", exp: "Vous pouvez me dire le prix de ce stylo ?" },
            { q: "2. Le stylo fait ___", ar: "القلم بكم؟", options: ["à combien ?", "combien ?", "le prix de ce stylo ?"], answer: "combien ?", exp: "Le stylo fait combien ?" },
            { q: "3. C'est ___", ar: "بكم هذا؟", options: ["à combien ?", "combien ?", "le prix de ce stylo ?"], answer: "combien ?", exp: "C'est combien ?" },
            { q: "4. Les enveloppes sont ___", ar: "الأظرف بكم؟ (للجمع)", options: ["à combien ?", "combien ?", "le prix de ce stylo ?"], answer: "à combien ?", exp: "Les enveloppes sont à combien ?" },
            { q: "5. Ça fait ___", ar: "كم المجموع؟", options: ["à combien ?", "combien ?", "le prix de ce stylo ?"], answer: "combien ?", exp: "Ça fait combien ?" },
            { q: "6. Quel est ___", ar: "ما هو سعر هذا القلم؟", options: ["à combien ?", "combien ?", "le prix de ce stylo ?"], answer: "le prix de ce stylo ?", exp: "Quel est le prix de ce stylo ?" }
          ]
        },
        {
          id: "u3_p17_5",
          dlgIdx: 0,
          page: 17,
          num: "5 & 6 (ص 17)",
          title: "À vous ! — اسأل عن سعر 5 أدوات مكتبية وأجرِ حوارًا لشراء هدية",
          type: "open"
        }
      ],
      mission: "اسأل البائعة عن سعر: un porte-mine، un stylo à plume، des crayons de couleur، des chemises cartonnées، du papier à lettres بصيغ مختلفة.",
      modelAnswer: "Bonjour, ce porte-mine fait combien ? Vous pouvez me dire le prix de ce stylo à plume ? Les crayons de couleur sont à combien ? Quel est le prix des chemises cartonnées ? Et le papier à lettres, c'est combien ?"
    },

    4: {
      fullBook: true,
      bookPages: '18–21',
      dialogues: [
        {
          title: '1. Chez le poissonnier (ص 18 · تسجيل 7)',
          shortTitle: 'السمّاك · ص 18',
          audio: './audio/u4_d1.mp3',
          image: './img/u4_d1.jpg',
          introEnd: 10.20,
          turns: [
            { speaker: "Madame Vignon", fr: "Je voudrais commander un plateau de fruits de mer, s'il vous plaît.", ar: "أريد أن أطلب طبق مأكولات بحرية، من فضلك.", clip: [10.30, 13.00] },
            { speaker: "Le poissonnier", fr: "Oui, madame. Pour combien de personnes ?", ar: "نعم يا مدام. لكم شخصًا؟", clip: [13.05, 15.10] },
            { speaker: "Mme Vignon", fr: "Pour six personnes.", ar: "لستة أشخاص.", clip: [15.20, 16.20] },
            { speaker: "Le poissonnier", fr: "Pour quel jour ?", ar: "لأي يوم؟", clip: [18.35, 19.15] },
            { speaker: "Mme Vignon", fr: "Samedi, en fin d'après-midi. C'est pour le dîner.", ar: "السبت، في آخر الظهيرة. إنه للعشاء.", clip: [19.40, 23.15] },
            { speaker: "Le poissonnier", fr: "C'est à quel nom ?", ar: "باسم من؟", clip: [23.55, 24.15] },
            { speaker: "Mme Vignon", fr: "Vignon, V-I-G-N-O-N.", ar: "فينيون، V-I-G-N-O-N.", clip: [24.75, 27.45] },
            { speaker: "Le poissonnier", fr: "Qu'est-ce que vous préférez ? Un plateau classique à 20 € ou un plateau mélangé à 30 € ?", ar: "ماذا تفضلين؟ الطبق الكلاسيكي بـ 20 يورو أم الطبق المشكّل بـ 30 يورو؟", clip: [30.50, 35.70] },
            { speaker: "Mme Vignon", fr: "Quelle est la différence ?", ar: "ما الفرق؟", clip: [36.45, 37.55] },
            { speaker: "Le poissonnier", fr: "Dans le plateau classique, vous avez seulement des coquillages : des huîtres, des moules... Dans le plateau mélangé, vous avez aussi des crustacés : des langoustines, du crabe, des crevettes...", ar: "في الطبق الكلاسيكي لديكِ محاريات فقط: محار، بلح البحر... وفي المشكّل لديكِ أيضًا قشريات: لانجوستين، سلطعون، جمبري...", clip: [39.25, 50.55] },
            { speaker: "Mme Vignon", fr: "Un plateau classique me semble très bien.", ar: "الطبق الكلاسيكي يبدو لي مناسبًا جدًا.", clip: [50.80, 52.65] }
          ]
        },
        {
          title: '2. Au café (ص 20 · تسجيل 8)',
          shortTitle: 'الكافيه · ص 20',
          audio: './audio/u4_d2.mp3',
          image: './img/u4_d2.jpg',
          introEnd: 4.10,
          turns: [
            { speaker: "Le serveur", fr: "Monsieur, vous avez choisi ?", ar: "سيدي، هل اخترت؟", clip: [4.15, 5.75] },
            { speaker: "Thomas", fr: "Oui, je vais prendre un menu à 12 € avec une soupe à l'oignon en entrée et une entrecôte au roquefort.", ar: "نعم، سآخذ قائمة الـ 12 يورو مع حساء البصل كمقبلات وشريحة لحم بالروكفور.", clip: [5.85, 10.05] },
            { speaker: "Le serveur", fr: "Votre entrecôte, vous la voulez comment ?", ar: "شريحة اللحم، كيف تريد تسويتها؟", clip: [10.25, 11.75] },
            { speaker: "Thomas", fr: "À point, s'il vous plaît.", ar: "متوسطة التسوية (à point)، من فضلك.", clip: [12.05, 12.95] },
            { speaker: "Le serveur", fr: "Et comme boisson ?", ar: "وماذا تشرب؟", clip: [15.20, 16.05] },
            { speaker: "Thomas", fr: "Un demi, s'il vous plaît, et une carafe d'eau.", ar: "نصف كوب، من فضلك، وإبريق ماء.", clip: [16.35, 17.90] },
            { speaker: "Le serveur", fr: "(Plus tard.) Ça a été ?", ar: "(لاحقًا) هل كان الطعام لذيذًا؟", clip: [19.25, 20.00] },
            { speaker: "Thomas", fr: "Oui, très bien.", ar: "نعم، ممتاز جدًا.", clip: [20.15, 20.90] },
            { speaker: "Le serveur", fr: "Vous prenez un dessert ? Une tarte ? Une glace ?", ar: "هل ستأخذ حلوى؟ تارت؟ آيس كريم؟", clip: [21.25, 22.85] },
            { speaker: "Thomas", fr: "Qu'est-ce que vous avez comme glace ?", ar: "ماذا لديكم من نكهات الآيس كريم؟", clip: [25.65, 26.60] },
            { speaker: "Le serveur", fr: "Vanille, fraise, café, chocolat, praliné...", ar: "فانيليا، فراولة، قهوة، شوكولاتة، برالينيه...", clip: [26.70, 28.60] },
            { speaker: "Thomas", fr: "Alors, vanille-chocolat, s'il vous plaît.", ar: "إذن، فانيليا وشوكولاتة، من فضلك.", clip: [28.70, 30.70] },
            { speaker: "Le serveur", fr: "Un café ?", ar: "قهوة؟", clip: [31.05, 31.75] },
            { speaker: "Thomas", fr: "Oui, un café, et l'addition.", ar: "نعم، قهوة، والفاتورة.", clip: [31.80, 33.20] }
          ]
        }
      ],
      cards: [
        ["Je voudrais commander un plateau de fruits de mer.", "أريد طلب طبق مأكولات بحرية."],
        ["Pour combien de personnes ?", "لكم شخصًا؟"],
        ["C'est à quel nom ?", "باسم من؟"],
        ["Pour quel jour ?", "لأي يوم؟"],
        ["Monsieur, vous avez choisi ?", "سيدي، هل اخترت؟"],
        ["Je vais prendre un menu à 12 €.", "سآخذ قائمة الـ 12 يورو."],
        ["Et comme boisson ?", "وماذا تشرب؟"],
        ["Une carafe d'eau, s'il vous plaît.", "إبريق ماء، من فضلك."],
        ["Ça a été ?", "هل كان كل شيء على ما يرام؟"],
        ["Oui, un café, et l'addition.", "نعم، قهوة، والحساب من فضلك."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je voudrais commander... / Est-ce que je peux commander... ?", ar: "أريد أن أطلب... / هل يمكنني طلب...؟" },
        { dlgIdx: 0, fr: "C'est à quel nom ? — Au nom de...", ar: "باسم من؟ — باسم..." },
        { dlgIdx: 0, fr: "Pour quel jour ? Quelle heure ? Pour combien de personnes ?", ar: "لأي يوم؟ أي ساعة؟ لكم شخصًا؟" },
        { dlgIdx: 1, fr: "Vous avez choisi ? — Oui, je vais prendre... / Oui, je voudrais...", ar: "هل اخترت؟ — نعم، سآخذ... / أريد..." },
        { dlgIdx: 1, fr: "Et comme boisson ? — Une carafe d'eau, s'il vous plaît.", ar: "وماذا كمشروب؟ — إبريق ماء من فضلك." },
        { dlgIdx: 1, fr: "Ça a été ? — Oui, c'était très bon.", ar: "هل أعجبك الطعام؟ — نعم، كان لذيذًا جدًا." },
        { dlgIdx: 1, fr: "Vous prenez une entrée ? — Oui, qu'est-ce que vous avez, comme entrées ?", ar: "هل تأخذ مقبلات؟ — نعم، ماذا لديكم من مقبلات؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Utilisation de la préposition « pour » (ص 18)",
          items: [
            { fr: "C'est pour qui ? — Pour moi, pour Michel.", ar: "لمن هذا؟ — لي، لميشيل." },
            { fr: "Pour quand ? Pour quel jour ? — Pour la semaine prochaine, pour jeudi.", ar: "لمتى؟ لأي يوم؟ — للأسبوع القادم، ليوم الخميس." },
            { fr: "Pour combien de personnes ? — Pour six personnes.", ar: "لكم شخصًا؟ — لستة أشخاص." },
            { fr: "Pour combien de temps ? — Pour quatre jours.", ar: "لكم من الوقت؟ — لأربعة أيام." },
            { fr: "C'est pour quoi faire ? — C'est pour jouer. · Vous êtes pour ce projet ? — Non, je suis contre.", ar: "لأي غرض؟ — للعب. · هل أنت مؤيد لهذا المشروع؟ — لا، أنا معارض." }
          ]
        },
        {
          dlgIdx: 1,
          title: "Verbes au présent : avoir · prendre · aller (ص 20)",
          items: [
            { fr: "avoir : j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont", ar: "يمتلك / لديه" },
            { fr: "prendre : je prends, tu prends, il/elle prend, nous prenons, vous prenez, ils/elles prennent", ar: "يأخذ / يتناول" },
            { fr: "aller : je vais, tu vas, il/elle va, nous allons, vous allez, ils/elles vont", ar: "يذهب (أو للمستقبل القريب: je vais prendre)" }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Du poisson (ص 18)",
          arTitle: "الأسماك",
          items: [
            { fr: "la sole", ar: "سمك موسى" },
            { fr: "la truite", ar: "سمك تروت" },
            { fr: "le saumon", ar: "سلمون" },
            { fr: "le thon", ar: "تونة" },
            { fr: "la sardine", ar: "سردين" },
            { fr: "un filet", ar: "شريحة فيليه" }
          ]
        },
        {
          dlgIdx: 0,
          title: "Coquillages & crustacés (ص 18)",
          arTitle: "المحاريات والقشريات",
          items: [
            { fr: "les huîtres", ar: "المحار" },
            { fr: "les moules", ar: "بلح البحر" },
            { fr: "les crevettes", ar: "الجمبري" },
            { fr: "les langoustines", ar: "لانجوستين" },
            { fr: "le crabe", ar: "السلطعون (كابوريا)" },
            { fr: "le homard", ar: "إستاكوزا" },
            { fr: "un plateau de fruits de mer", ar: "طبق مأكولات بحرية" },
            { fr: "préparer le poisson", ar: "تنظيف السمك وإزالة الشوك" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Les boissons (ص 20)",
          arTitle: "المشروبات",
          items: [
            { fr: "une limonade", ar: "ليمونادة" },
            { fr: "une carafe d'eau", ar: "إبريق ماء" },
            { fr: "un jus de fruit", ar: "عصير فواكه" },
            { fr: "un café", ar: "قهوة" },
            { fr: "un déca", ar: "قهوة منزوعة الكافيين" },
            { fr: "un café-crème", ar: "قهوة بالكريمة" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Les plats & le menu (ص 20)",
          arTitle: "الأطباق والقائمة",
          items: [
            { fr: "un croque-monsieur", ar: "توست محمص بالجبن والجامبون" },
            { fr: "un croque-madame", ar: "توست بالجبن مع بيضة" },
            { fr: "une omelette", ar: "أومليت" },
            { fr: "une assiette de crudités", ar: "طبق خضروات نيئة" },
            { fr: "une entrecôte", ar: "شريحة لحم بقري" },
            { fr: "la carte", ar: "قائمة الطعام" },
            { fr: "le menu", ar: "القائمة المجمّعة" },
            { fr: "une entrée", ar: "مقبلات" },
            { fr: "un plat du jour", ar: "طبق اليوم" },
            { fr: "un dessert", ar: "حلوى" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 1, text: "Remarque gastronomique (ص 20) : عند السؤال عن تسوية اللحم (« Quelle cuisson ? ») يجيب الفرنسيون عادةً « saignant » (نصف ناضج) أو « à point » (متوسط)، ونادرًا « bien cuite » (كامل النضج)." }
      ],
      activities: [
        {
          id: "u4_p19_1",
          dlgIdx: 0,
          page: 19,
          num: "1 (ص 19)",
          title: "Compréhension — الحوار 1 (السمّاك): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Madame Vignon achète du poisson.", ar: "مدام فينيون تشتري سمكًا.", answer: false, exp: "خطأ: تطلب طبق مأكولات بحرية (محاريات فقط)، وليس سمكًا." },
            { q: "2. La commande est pour samedi matin.", ar: "الطلب ليوم السبت صباحًا.", answer: false, exp: "خطأ: ليوم السبت في آخر الظهيرة (en fin d'après-midi) للعشاء." },
            { q: "3. Madame Vignon choisit le plateau le moins cher.", ar: "مدام فينيون تختار الطبق الأرخص سعرًا.", answer: true, exp: "صحيح: اختارت الطبق الكلاسيكي بـ 20 يورو بدلاً من 30 يورو." }
          ]
        },
        {
          id: "u4_p19_2",
          dlgIdx: 0,
          page: 19,
          num: "2 (ص 19)",
          title: "Grammaire — اكتب السؤال بـ « pour » المناسب لكل إجابة",
          type: "fill",
          items: [
            { prompt: "1. ___ ? — Pour deux personnes.", ar: "اسأل: لكم شخصًا؟", answers: ["Pour combien de personnes"], display: "Pour combien de personnes" },
            { prompt: "2. ___ ? — Pour la semaine prochaine.", ar: "اسأل: لمتى؟", answers: ["Pour quand"], display: "Pour quand" },
            { prompt: "3. ___ ? — Pour dimanche.", ar: "اسأل: لأي يوم؟", answers: ["Pour quel jour", "Pour quand"], display: "Pour quel jour" },
            { prompt: "4. ___ ? — Pour Manon.", ar: "اسأل: لمن؟", answers: ["Pour qui", "C'est pour qui"], display: "Pour qui / C'est pour qui" },
            { prompt: "5. ___ ? — Pour ouvrir les huîtres.", ar: "اسأل: لأي غرض / لفعل ماذا؟", answers: ["C'est pour quoi faire", "Pour quoi faire"], display: "C'est pour quoi faire" },
            { prompt: "6. ___ ? — Pour trois semaines.", ar: "اسأل: لكم من الوقت؟", answers: ["Pour combien de temps"], display: "Pour combien de temps" }
          ]
        },
        {
          id: "u4_p19_3",
          dlgIdx: 0,
          page: 19,
          num: "3 (ص 19)",
          title: "Vocabulaire — صنّف كل مأكول بحري",
          type: "mcq_group",
          items: [
            { q: "a. des moules", ar: "بلح البحر", options: ["un poisson", "des coquillages", "des crustacés"], answer: "des coquillages", exp: "بلح البحر من المحاريات (coquillages)." },
            { q: "b. une sole", ar: "سمك موسى", options: ["un poisson", "des coquillages", "des crustacés"], answer: "un poisson", exp: "من الأسماك." },
            { q: "c. du crabe", ar: "سلطعون / كابوريا", options: ["un poisson", "des coquillages", "des crustacés"], answer: "des crustacés", exp: "من القشريات." },
            { q: "f. des huîtres", ar: "محار", options: ["un poisson", "des coquillages", "des crustacés"], answer: "des coquillages", exp: "من المحاريات." },
            { q: "g. des crevettes", ar: "جمبري", options: ["un poisson", "des coquillages", "des crustacés"], answer: "des crustacés", exp: "من القشريات." },
            { q: "h. du saumon", ar: "سلمون", options: ["un poisson", "des coquillages", "des crustacés"], answer: "un poisson", exp: "من الأسماك." }
          ]
        },
        {
          id: "u4_p19_4",
          dlgIdx: 0,
          page: 19,
          num: "4 (ص 19)",
          title: "Communication — أكمل حوار طلب تورتة بالشوكولاتة",
          type: "fill",
          items: [
            { prompt: "1. — Bonjour, je voudrais ___ un gâteau au chocolat, s'il vous plaît.", ar: "مرحبًا، أريد أن أطلب كعكة بالشوكولاتة من فضلك.", answers: ["commander"], display: "commander" },
            { prompt: "2. — Oui, madame, ___ ? (— Pour dix personnes.)", ar: "نعم يا مدام، لكم شخصًا؟", answers: ["pour combien de personnes"], display: "pour combien de personnes" },
            { prompt: "4. — ___ ? (— Pour vendredi soir.)", ar: "لأي يوم؟", answers: ["Pour quel jour", "Pour quand"], display: "Pour quel jour" },
            { prompt: "6. — ___ ? (— Au nom de Perrier.)", ar: "باسم من؟", answers: ["C'est à quel nom"], display: "C'est à quel nom" }
          ]
        },
        {
          id: "u4_p21_1",
          dlgIdx: 1,
          page: 21,
          num: "1 (ص 21)",
          title: "Compréhension — الحوار 2 (الكافيه): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Thomas ne prend pas d'entrée.", ar: "توما لا يأخذ مقبلات.", answer: false, exp: "خطأ: أخذ حساء البصل كمقبلات (« une soupe à l'oignon en entrée »)." },
            { q: "2. Il prend un morceau de bœuf.", ar: "هو يأخذ قطعة لحم بقري.", answer: true, exp: "صحيح: طلب entrecôte (شريحة لحم بقري)." },
            { q: "3. Il ne prend pas de vin.", ar: "هو لا يطلب نبيذًا.", answer: true, exp: "صحيح: طلب مشروبًا آخر مع إبريق ماء." },
            { q: "4. Il boit de l'eau minérale.", ar: "هو يشرب مياهًا معدنية معبأة.", answer: false, exp: "خطأ: طلب « une carafe d'eau » (إبريق ماء عادي)، وليس مياهًا معدنية." }
          ]
        },
        {
          id: "u4_p21_2",
          dlgIdx: 1,
          page: 21,
          num: "2 (ص 21)",
          title: "Grammaire — صرّف الأفعال في المضارع",
          type: "fill",
          items: [
            { prompt: "1. Qu'est-ce que vous ___ comme tartes ? (avoir)", ar: "ماذا لديكم من التارت؟", answers: ["avez"], display: "avez" },
            { prompt: "2. Nous ___ un dessert. (prendre)", ar: "نحن سنأخذ حلوى.", answers: ["prenons"], display: "prenons" },
            { prompt: "3. Je ___ prendre du vin. (aller)", ar: "سآخذ (أنا ذاهب لأخذ)...", answers: ["vais"], display: "vais" },
            { prompt: "4. Vous ___ une entrée ? (prendre)", ar: "هل تأخذون مقبلات؟", answers: ["prenez"], display: "prenez" },
            { prompt: "5. Nous ___ des glaces, des sorbets, des tartes... (avoir)", ar: "لدينا آيس كريم وسوربيه وتارت...", answers: ["avons"], display: "avons" },
            { prompt: "6. Vous ___ au restaurant ? (aller)", ar: "هل تذهبون إلى المطعم؟", answers: ["allez"], display: "allez" }
          ]
        },
        {
          id: "u4_p21_3",
          dlgIdx: 1,
          page: 21,
          num: "3 (ص 21)",
          title: "Vocabulaire — اختر الإجابة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "2. Louise prend une assiette de ___.", ar: "لويز تأخذ طبق خضروات نيئة مقبّلة.", options: ["vins", "crudités"], answer: "crudités", exp: "une assiette de crudités = طبق خضروات طازجة." },
            { q: "3. Raphaël prend ___ à 10 €.", ar: "رافائيل يأخذ قائمة طعام بـ 10 يورو.", options: ["un menu", "une carte"], answer: "un menu", exp: "un menu = قائمة بسعر ثابت." },
            { q: "4. Je prends le ___ du jour, le saumon aux herbes.", ar: "سآخذ طبق اليوم، السلمون بالأعشاب.", options: ["plat", "dessert"], answer: "plat", exp: "le plat du jour = طبق اليوم الرئيسي." },
            { q: "5. Félix mange son steak à ___.", ar: "فيليكس يأكل شريحة اللحم متوسطة التسوية.", options: ["point", "cuit"], answer: "point", exp: "à point = تسوية متوسطة." }
          ]
        },
        {
          id: "u4_p21_4",
          dlgIdx: 1,
          page: 21,
          num: "4 & 5 (ص 21)",
          title: "Communication — من يتكلم: النادل (a) أم الزبون (b)؟",
          type: "mcq_group",
          items: [
            { q: "1. « Ça a été ? »", ar: "هل كان الطعام جيدًا؟", options: ["Le serveur (a)", "Le client (b)"], answer: "Le serveur (a)", exp: "النادل يسأل الزبون بعد الأكل." },
            { q: "2. « Non merci. L'addition, simplement. »", ar: "لا شكرًا، الحساب فقط.", options: ["Le serveur (a)", "Le client (b)"], answer: "Le client (b)", exp: "الزبون يطلب الفاتورة." },
            { q: "3. « Vous avez choisi ? »", ar: "هل اخترتم؟", options: ["Le serveur (a)", "Le client (b)"], answer: "Le serveur (a)", exp: "النادل يسأل عند أخذ الطلب." },
            { q: "4. « Et comme boisson ? »", ar: "وماذا كمشروب؟", options: ["Le serveur (a)", "Le client (b)"], answer: "Le serveur (a)", exp: "النادل يسأل عن المشروب." },
            { q: "5. « Oui, je vais prendre un steak au poivre. »", ar: "نعم، سآخذ ستيك بالفلفل.", options: ["Le serveur (a)", "Le client (b)"], answer: "Le client (b)", exp: "الزبون يحدد طلبه." },
            { q: "6. « Vous prenez un café ? »", ar: "هل تأخذ قهوة؟", options: ["Le serveur (a)", "Le client (b)"], answer: "Le serveur (a)", exp: "النادل يعرض القهوة." },
            { q: "7. « Oui, très bien. »", ar: "نعم، ممتاز جدًا.", options: ["Le serveur (a)", "Le client (b)"], answer: "Le client (b)", exp: "الزبون يرد على Ça a été." },
            { q: "8. « Une carafe d'eau. »", ar: "إبريق ماء.", options: ["Le serveur (a)", "Le client (b)"], answer: "Le client (b)", exp: "الزبون يرد على Et comme boisson." }
          ]
        },
        {
          id: "u4_p19_5",
          dlgIdx: 0,
          page: 19,
          num: "5 (ص 19)",
          title: "À vous ! — اطلب تورتة عيد ميلاد لـ 6 أشخاص ليوم الأحد صباحًا",
          type: "open"
        },
        {
          id: "u4_p21_5",
          dlgIdx: 1,
          page: 21,
          num: "6 (ص 21)",
          title: "À vous ! — اطلب وجبتك كاملة في كافيه",
          type: "open"
        }
      ],
      mission: "تخيّل أنك تطلب تورتة عيد ميلاد لـ 6 أشخاص ليوم الأحد صباحًا (ص 19)، أو تطلب وجبتك كاملة في كافيه (ص 21).",
      modelAnswer: "Bonjour, je voudrais commander un gâteau d'anniversaire, s'il vous plaît. C'est pour six personnes, pour dimanche matin, au nom de Ahmed."
    },

    5: {
      fullBook: true,
      bookPages: '22–25',
      dialogues: [
        {
          title: '1. À l’hôtel (ص 22 · تسجيل 9)',
          shortTitle: 'الفندق · ص 22',
          audio: './audio/u5_d1.mp3',
          image: './img/u5_d1.jpg',
          introEnd: 9.70,
          turns: [
            { speaker: "Le réceptionniste", fr: "Hôtel du Moulin, bonjour !", ar: "فندق دو مولان، صباح الخير!", clip: [9.75, 10.95] },
            { speaker: "Le client", fr: "Bonjour, monsieur, est-ce que vous avez une chambre libre pour demain soir, s'il vous plaît ? Une chambre pour deux personnes.", ar: "صباح الخير يا سيدي، هل لديكم غرفة متاحة لغدٍ مساءً، من فضلك؟ غرفة لشخصين.", clip: [11.35, 18.40] },
            { speaker: "Le réceptionniste", fr: "Vous préférez une chambre avec un grand lit ou deux petits lits ?", ar: "هل تفضل غرفة بسرير كبير أم بسريرين صغيرين؟", clip: [20.40, 23.45] },
            { speaker: "Le client", fr: "Avec un grand lit, s'il vous plaît.", ar: "بسرير كبير، من فضلك.", clip: [23.85, 25.15] },
            { speaker: "Le réceptionniste", fr: "Alors, nous avons une chambre avec salle de bains et W.-C. à 62 €.", ar: "إذن، لدينا غرفة بحمام ومرحاض بسعر 62 يورو.", clip: [25.55, 29.45] },
            { speaker: "Le client", fr: "Le petit-déjeuner est compris ?", ar: "هل الإفطار مشمول؟", clip: [32.35, 34.45] },
            { speaker: "Le réceptionniste", fr: "Non, monsieur, le petit-déjeuner est à 8 € par personne.", ar: "لا يا سيدي، الإفطار بـ 8 يورو للشخص.", clip: [34.70, 38.20] },
            { speaker: "Le client", fr: "Très bien. Je prends la chambre.", ar: "ممتاز. سآخذ الغرفة.", clip: [38.70, 41.45] },
            { speaker: "Le réceptionniste", fr: "C'est à quel nom ?", ar: "باسم من؟", clip: [44.05, 45.10] },
            { speaker: "Le client", fr: "Au nom de Mercier. M-E-R-C-I-E-R.", ar: "باسم ميرسييه. M-E-R-C-I-E-R.", clip: [45.45, 48.50] },
            { speaker: "Le réceptionniste", fr: "Vous pouvez m'envoyer un fax ou un courriel de confirmation, s'il vous plaît ?", ar: "هل يمكنك إرسال فاكس أو بريد إلكتروني للتأكيد، من فضلك؟", clip: [49.20, 52.85] },
            { speaker: "Le client", fr: "Bien sûr, je le fais tout de suite.", ar: "بالتأكيد، سأفعل ذلك حالاً.", clip: [53.15, 54.70] }
          ]
        },
        {
          title: '2. À la gare (ص 24 · تسجيل 10)',
          shortTitle: 'المحطة · ص 24',
          audio: './audio/u5_d2.mp3',
          image: './img/u5_d2.jpg',
          introEnd: 4.00,
          turns: [
            { speaker: "Le client", fr: "Bonjour, madame, je voudrais réserver des billets de train, s'il vous plaît.", ar: "صباح الخير يا مدام، أريد حجز تذاكر قطار، من فضلك.", clip: [4.05, 8.40] },
            { speaker: "L'employée", fr: "Oui, monsieur. Pour quelle destination ?", ar: "نعم يا سيدي. لأي وجهة؟", clip: [8.60, 9.80] },
            { speaker: "Le client", fr: "Eh bien, il me faudrait un aller-retour Paris-Lille, avec un départ le mercredi 15 au matin, et un retour le vendredi 17 au soir. Je ne connais pas les horaires.", ar: "حسنًا، أحتاج تذكرة ذهاب وعودة باريس–ليل، الذهاب صباح الأربعاء 15، والعودة مساء الجمعة 17. لا أعرف المواعيد.", clip: [12.65, 23.40] },
            { speaker: "L'employée", fr: "Vous avez un TGV toutes les demi-heures, entre 6 heures et 9 heures, au départ de Paris.", ar: "لديكم قطار سريع TGV كل نصف ساعة، بين السادسة والتاسعة صباحًا، من باريس.", clip: [26.40, 30.80] },
            { speaker: "Le client", fr: "Un départ entre 7h30 et 8 heures, c'est parfait.", ar: "الذهاب بين 7:30 و8 صباحًا ممتاز.", clip: [32.55, 34.90] },
            { speaker: "L'employée", fr: "7h41, alors. Arrivée à Lille à 8h45. Attention, vous arrivez à Lille-Europe, pas à Lille-Flandres.", ar: "السابعة و41 دقيقة إذن. الوصول إلى ليل الساعة 8:45. انتبه، تصل إلى محطة Lille-Europe وليس Lille-Flandres.", clip: [37.95, 45.40] },
            { speaker: "Le client", fr: "D'accord, Lille-Europe, ça me va très bien.", ar: "حسنًا، محطة Lille-Europe تناسبني تمامًا.", clip: [46.30, 48.45] },
            { speaker: "L'employée", fr: "Pour le retour, à partir de 15 heures, vous avez un TGV toutes les heures.", ar: "للعودة، ابتداءً من الساعة 15، هناك قطار سريع كل ساعة.", clip: [49.15, 52.70] },
            { speaker: "Le client", fr: "Vers 18 heures, dans ce cas.", ar: "حوالي السادسة مساءً في هذه الحالة.", clip: [56.45, 57.70] },
            { speaker: "L'employée", fr: "18h11, arrivée à Paris-Nord à 19h47. Première ou seconde ?", ar: "18:11، الوصول إلى باريس الشمال الساعة 19:47. درجة أولى أم ثانية؟", clip: [58.40, 64.05] },
            { speaker: "Le client", fr: "Seconde.", ar: "ثانية.", clip: [64.45, 64.95] },
            { speaker: "L'employée", fr: "Vous avez une réduction ? « Étudiant », par exemple ?", ar: "هل لديك تخفيض؟ «طالب» مثلاً؟", clip: [67.50, 70.15] },
            { speaker: "Le client", fr: "Malheureusement non !", ar: "للأسف لا!", clip: [70.70, 71.60] },
            { speaker: "L'employée", fr: "Alors, ça fait 92 €. Vos billets sont échangeables et remboursables jusqu'au départ.", ar: "إذن الحساب 92 يورو. تذاكرك قابلة للتبديل والاسترداد حتى موعد المغادرة.", clip: [71.70, 77.80] }
          ]
        }
      ],
      cards: [
        ["Est-ce que vous avez une chambre libre ?", "هل عندكم غرفة متاحة؟"],
        ["Le petit-déjeuner est compris ?", "هل الإفطار مشمول؟"],
        ["Désolé, l'hôtel est complet.", "آسف، الفندق ممتلئ بالكامل."],
        ["Je prends la chambre.", "سآخذ الغرفة."],
        ["Je voudrais réserver des billets de train.", "أريد حجز تذاكر قطار."],
        ["Pour quelle destination ?", "لأي وجهة؟"],
        ["Il me faudrait un aller-retour Paris-Lille.", "أحتاج تذكرة ذهاب وعودة باريس–ليل."],
        ["Quels sont les horaires ?", "ما هي المواعيد؟"],
        ["Je ne connais pas les horaires.", "لا أعرف المواعيد."],
        ["Vos billets sont échangeables et remboursables.", "تذاكرك قابلة للتبديل والاسترداد."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Est-ce que vous avez une chambre libre ? — Non, je suis désolé, l'hôtel est complet.", ar: "هل لديكم غرفة خالية؟ — لا، آسف، الفندق ممتلئ." },
        { dlgIdx: 0, fr: "Je voudrais réserver... · Je vais prendre la chambre.", ar: "أريد أن أحجز... · سآخذ الغرفة." },
        { dlgIdx: 0, fr: "C'est à quel nom ? — Au nom de...", ar: "باسم من؟ — باسم..." },
        { dlgIdx: 1, fr: "Quels sont les horaires ? · Je ne connais pas les horaires.", ar: "ما هي المواعيد؟ · لا أعرف المواعيد." },
        { dlgIdx: 1, fr: "Il me faudrait...", ar: "سأحتاج إلى..." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Adjectif qualificatif — تطابق الصفة (ص 22)",
          items: [
            { fr: "un petit lit → deux petits lits (masculin singulier / pluriel + s)", ar: "المذكر المفرد وجمعه (+ s)." },
            { fr: "une grande chambre → deux grandes chambres (féminin singulier + e / pluriel + es)", ar: "المؤنث (+ e) وجمعه (+ es)." },
            { fr: "un beau vase → une belle voiture · un nouveau gouvernement → une nouvelle idée", ar: "صفات مؤنثة شاذة: beau → belle، nouveau → nouvelle." },
            { fr: "de beaux vases → de belles voitures", ar: "جمع beau هو beaux." }
          ]
        },
        {
          dlgIdx: 1,
          title: "Adjectif interrogatif « quel » (ص 24)",
          items: [
            { fr: "Quel jour ? (masculin singulier) · Dans quels trains ? (masculin pluriel)", ar: "مذكر مفرد quel / مذكر جمع quels." },
            { fr: "Pour quelle destination ? (féminin singulier) · Avec quelles personnes ? (féminin pluriel)", ar: "مؤنث مفرد quelle / مؤنث جمع quelles." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "À l'hôtel (ص 22)",
          arTitle: "في الفندق",
          items: [
            { fr: "un hôtel 3 étoiles", ar: "فندق 3 نجوم" },
            { fr: "une chambre simple", ar: "غرفة فردية" },
            { fr: "une chambre double", ar: "غرفة مزدوجة" },
            { fr: "une chambre à deux lits", ar: "غرفة بسريرين" },
            { fr: "avec un grand lit", ar: "بسرير كبير" },
            { fr: "une salle de bains", ar: "حمام" },
            { fr: "une douche", ar: "دش" },
            { fr: "des W.-C. séparés", ar: "مرحاض منفصل" },
            { fr: "vue sur la mer", ar: "إطلالة على البحر" },
            { fr: "vue sur la montagne", ar: "إطلالة على الجبل" },
            { fr: "un fax / un courriel de confirmation", ar: "فاكس / إيميل تأكيد" },
            { fr: "le petit-déjeuner est compris", ar: "الإفطار مشمول" },
            { fr: "il y a de la place", ar: "توجد غرف متاحة" },
            { fr: "l'hôtel est complet", ar: "الفندق ممتلئ" }
          ]
        },
        {
          dlgIdx: 1,
          title: "À la gare (ص 24)",
          arTitle: "في المحطة",
          items: [
            { fr: "le TGV", ar: "القطار السريع" },
            { fr: "sur le quai", ar: "على الرصيف" },
            { fr: "composter le billet", ar: "ختم التذكرة" },
            { fr: "le départ ≠ l'arrivée", ar: "المغادرة ≠ الوصول" },
            { fr: "les horaires de train", ar: "مواعيد القطار" },
            { fr: "un aller simple", ar: "ذهاب فقط" },
            { fr: "un aller-retour", ar: "ذهاب وعودة" },
            { fr: "une réduction (-20 %)", ar: "تخفيض (خصم 20٪)" },
            { fr: "en première classe", ar: "درجة أولى" },
            { fr: "en seconde classe", ar: "درجة ثانية" },
            { fr: "remboursable ≠ non-remboursable", ar: "قابل للاسترداد ≠ غير قابل" },
            { fr: "échangeable ≠ non-échangeable", ar: "قابل للتبديل ≠ غير قابل" }
          ]
        }
      ],
      culturalNotes: [],
      activities: [
        {
          id: "u5_p23_1",
          dlgIdx: 0,
          page: 23,
          num: "1 (ص 23)",
          title: "Compréhension — الحوار 1 (الفندق): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le client voudrait une chambre pour deux jours.", ar: "الزبون يريد غرفة لمدة يومين.", answer: false, exp: "خطأ: طلب غرفة لغدٍ مساءً فقط (« pour demain soir ») أي لليلة واحدة." },
            { q: "2. Il voudrait une chambre double avec un grand lit.", ar: "هو يريد غرفة مزدوجة بسرير كبير.", answer: true, exp: "صحيح: لشخصين وبسرير كبير (« avec un grand lit »)." },
            { q: "3. Le prix du petit-déjeuner n'est pas inclus.", ar: "سعر الإفطار غير مشمول.", answer: true, exp: "صحيح: الإفطار غير مشمول وتكلفته 8 يورو للشخص." },
            { q: "4. Le client doit confirmer la réservation par écrit.", ar: "يجب على الزبون تأكيد الحجز كتابيًا.", answer: true, exp: "صحيح: طُلب منه إرسال فاكس أو بريد إلكتروني للتأكيد." }
          ]
        },
        {
          id: "u5_p23_2",
          dlgIdx: 0,
          page: 23,
          num: "2 (ص 23)",
          title: "Grammaire — ضع الصفة في شكلها الصحيح (ص 23)",
          type: "fill",
          items: [
            { prompt: "1. un ___ hôtel (grand)", ar: "فندق كبير (مذكر مفرد)", answers: ["grand"], display: "grand" },
            { prompt: "2. une ___ femme (joli)", ar: "امرأة جميلة (مؤنث مفرد)", answers: ["jolie"], display: "jolie" },
            { prompt: "3. des lits ___ (séparé)", ar: "أسرّة منفصلة (مذكر جمع)", answers: ["séparés"], display: "séparés" },
            { prompt: "4. des ___ restaurants (bon)", ar: "مطاعم جيدة (مذكر جمع)", answers: ["bons"], display: "bons" },
            { prompt: "5. une ___ chambre (beau)", ar: "غرفة جميلة (مؤنث شاذ من beau)", answers: ["belle"], display: "belle" },
            { prompt: "6. des personnes ___ (nouveau)", ar: "أشخاص جدد (مؤنث جمع من nouveau)", answers: ["nouvelles"], display: "nouvelles" }
          ]
        },
        {
          id: "u5_p23_3",
          dlgIdx: 0,
          page: 23,
          num: "3 (ص 23)",
          title: "Vocabulaire — أكمل الإجابة (ص 23)",
          type: "fill",
          items: [
            { prompt: "1. — C'est une chambre double ? — Non, c'est une chambre ___.", ar: "هل هي غرفة مزدوجة؟ — لا، إنها غرفة فردية.", answers: ["simple"], display: "simple" },
            { prompt: "2. — C'est un bon hôtel ? — Oui, c'est un hôtel trois ___.", ar: "هل هو فندق جيد؟ — نعم، فندق ثلاث نجوم.", answers: ["étoiles"], display: "étoiles" },
            { prompt: "3. — Il y a de la place dans l'hôtel ? — Non, l'hôtel est ___.", ar: "هل يوجد مكان في الفندق؟ — لا، الفندق ممتلئ.", answers: ["complet"], display: "complet" },
            { prompt: "4. — Les W.-C. sont dans la salle de bains ? — Non, ils sont ___.", ar: "هل المرحاض داخل الحمام؟ — لا، منفصلان.", answers: ["séparés"], display: "séparés" },
            { prompt: "5. — C'est une chambre à deux lits ? — Oui, c'est une chambre ___.", ar: "هل هي غرفة بسريرين؟ — نعم، مزدوجة.", answers: ["à deux lits", "double"], display: "double / à deux lits" }
          ]
        },
        {
          id: "u5_p23_4",
          dlgIdx: 0,
          page: 23,
          num: "4 (ص 23)",
          title: "Communication — أكمل حوار الحجز الفندقي (ص 23)",
          type: "fill",
          items: [
            { prompt: "1a. Est-ce que vous avez une ___ libre...", ar: "هل لديكم غرفة خالية...", answers: ["chambre"], display: "chambre" },
            { prompt: "1b. ... pour 5 ___ du 10 au 15 mars, s'il vous plaît ?", ar: "... لمدة 5 ليالٍ من 10 إلى 15 مارس من فضلك؟", answers: ["nuits", "jours"], display: "nuits" },
            { prompt: "2a. — Oui, monsieur. Vous voulez une ___ simple...", ar: "هل تريد غرفة فردية...", answers: ["chambre"], display: "chambre" },
            { prompt: "2b. ... ou ___ ?", ar: "... أم مزدوجة؟", answers: ["double"], display: "double" },
            { prompt: "3. — ___, s'il vous plaît, avec salle de bains et toilettes.", ar: "مزدوجة من فضلك، بحمام ومرحاض.", answers: ["Double", "Une chambre double"], display: "Double / Une chambre double" },
            { prompt: "4. — Très bien. J'ai une ___ avec un grand lit à 85 €.", ar: "ممتاز. لديّ غرفة بسرير كبير بـ 85 يورو.", answers: ["chambre"], display: "chambre" },
            { prompt: "5. — Est-ce que le ___ est inclus ?", ar: "هل الإفطار مشمول؟", answers: ["petit-déjeuner", "petit déjeuner"], display: "petit-déjeuner" }
          ]
        },
        {
          id: "u5_p25_1",
          dlgIdx: 1,
          page: 25,
          num: "1 (ص 25)",
          title: "Compréhension — الحوار 2 (المحطة): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le client va à Lille pour une journée.", ar: "الزبون يذهب إلى ليل ليوم واحد.", answer: false, exp: "خطأ: يسافر من الأربعاء 15 صباحًا حتى الجمعة 17 مساءً (3 أيام)." },
            { q: "2. Il n'y a pas de train le matin.", ar: "لا يوجد قطار في الصباح.", answer: false, exp: "خطأ: يوجد قطار كل نصف ساعة بين 6 و9 صباحًا." },
            { q: "3. Le client ne voyage pas en première.", ar: "الزبون لا يسافر في الدرجة الأولى.", answer: true, exp: "صحيح: اختار الدرجة الثانية (« Seconde »)." }
          ]
        },
        {
          id: "u5_p25_2",
          dlgIdx: 1,
          page: 25,
          num: "2 (ص 25)",
          title: "Grammaire — اسأل باستخدام « quel », « quelle », « quels » أو « quelles »",
          type: "fill",
          items: [
            { prompt: "1. Je prends le train. — ___ train ?", ar: "سآخذ القطار. — أيّ قطار؟ (مذكر مفرد)", answers: ["Quel"], display: "Quel" },
            { prompt: "2. Tu prends les billets ? — ___ billets ?", ar: "هل تأخذ التذاكر؟ — أيّ تذاكر؟ (مذكر جمع)", answers: ["Quels"], display: "Quels" },
            { prompt: "3. Je pars demain soir. — À ___ heure ?", ar: "سأسافر غدًا مساءً. — في أي ساعة؟ (مؤنث مفرد)", answers: ["quelle"], display: "quelle" },
            { prompt: "4. Il rentre bientôt. — ___ jour ?", ar: "سيعود قريبًا. — في أي يوم؟ (مذكر مفرد)", answers: ["Quel"], display: "Quel" },
            { prompt: "5. Je pars avec des amies. — ___ amies ?", ar: "أسافر مع صديقات. — أيّ صديقات؟ (مؤنث جمع)", answers: ["Quelles"], display: "Quelles" },
            { prompt: "6. Nous allons à la gare. — ___ gare ?", ar: "نذهب إلى المحطة. — أيّ محطة؟ (مؤنث مفرد)", answers: ["Quelle"], display: "Quelle" },
            { prompt: "7. Le train est entré en gare. — Sur ___ quai ?", ar: "دخل القطار المحطة. — على أي رصيف؟ (مذكر مفرد)", answers: ["quel"], display: "quel" },
            { prompt: "8. Je voudrais du fromage. — ___ fromage ?", ar: "أريد جبنًا. — أيّ جبن؟ (مذكر مفرد)", answers: ["Quel"], display: "Quel" },
            { prompt: "9. Il parle avec les clients. — ___ clients ?", ar: "يتحدث مع العملاء. — أيّ عملاء؟ (مذكر جمع)", answers: ["Quels"], display: "Quels" },
            { prompt: "10. Elle achète des croissants dans une boulangerie. — Dans ___ boulangerie ?", ar: "تشتري كرواسون من مخبز. — في أي مخبز؟ (مؤنث مفرد)", answers: ["quelle"], display: "quelle" }
          ]
        },
        {
          id: "u5_p25_3",
          dlgIdx: 1,
          page: 25,
          num: "3 (ص 25)",
          title: "Vocabulaire — أكمل بالكلمة المناسبة (ص 25)",
          type: "fill",
          items: [
            { prompt: "1. Pour ses voyages en train, le vieux monsieur a une ___ de 25 %.", ar: "للسفر بالقطار، لدى الرجل المسن تخفيض 25٪.", answers: ["réduction"], display: "réduction" },
            { prompt: "2. Le train part à 14 h 02. Le ___ est à 14 h 02.", ar: "القطار يغادر 14:02. المغادرة الساعة 14:02.", answers: ["départ"], display: "départ" },
            { prompt: "3. Le TGV arrive à 19 h 24. L'___ est à 19 h 24.", ar: "القطار يصل 19:24. الوصول الساعة 19:24.", answers: ["arrivée"], display: "arrivée" },
            { prompt: "4. Avant de monter dans le train, on doit ___ le billet qu'on a acheté.", ar: "قبل ركوب القطار، يجب ختم التذكرة التي اشتريناها.", answers: ["composter"], display: "composter" },
            { prompt: "5. On attend le train sur le ___.", ar: "ننتظر القطار على الرصيف.", answers: ["quai"], display: "quai" },
            { prompt: "6a. Le billet en ___ classe...", ar: "تذكرة الدرجة الثانية...", answers: ["seconde", "2e"], display: "seconde" },
            { prompt: "6b. ... est moins cher qu'en ___.", ar: "... أرخص من الدرجة الأولى.", answers: ["première", "1re"], display: "première" },
            { prompt: "7. Sami est étudiant, il a une ___ sur le prix du billet.", ar: "سامي طالب، لديه تخفيض على سعر التذكرة.", answers: ["réduction"], display: "réduction" }
          ]
        },
        {
          id: "u5_p23_5",
          dlgIdx: 0,
          page: 23,
          num: "5 (ص 23)",
          title: "À vous ! — احجز غرفة فندقية لشخصين 3 ليالٍ",
          type: "open"
        },
        {
          id: "u5_p25_4",
          dlgIdx: 1,
          page: 25,
          num: "4 (ص 25)",
          title: "À vous ! — احجز تذكرتي قطار ذهاب وعودة ليون–ديجون",
          type: "open"
        }
      ],
      mission: "1) احجز غرفة لشخصين لمدة 3 ليالٍ بحمام ومرحاض واسأل عن السعر والإفطار (ص 23). 2) احجز تذكرتي ذهاب وعودة ليون–ديجون درجة ثانية بتخفيض طالب (ص 25).",
      modelAnswer: "Bonjour, je voudrais réserver une chambre pour deux personnes avec salle de bains et W.-C. pour trois nuits. Quel est le prix ? Le petit-déjeuner est compris ? — Et à la gare : Bonjour, il me faudrait deux allers-retours Lyon-Dijon en seconde classe avec une réduction étudiant."
    }
  };

  Object.keys(G1).forEach(function (k) {
    const idx = Number(k) - 1;
    if (window.COMM_DATA.units[idx]) {
      Object.assign(window.COMM_DATA.units[idx], G1[k]);
    }
  });
})();
