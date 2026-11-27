// Complete, unabridged Group 3 (Units 11–15, Book pp. 44–59) from Communication Progressive du Français A1
(function () {
  if (!window.COMM_DATA || !Array.isArray(window.COMM_DATA.units)) return;

  const G3 = {
    11: {
      fullBook: true,
      bookPages: '44–45',
      dialogues: [
        {
          title: '1. Dans une station de ski (ص 44 · تسجيل 1)',
          shortTitle: 'محطة التزلج · ص 44',
          audio: './audio/u11_d1.mp3',
          image: './img/u11_d1.jpg',
          introEnd: 11.35,
          turns: [
            { speaker: "Virginie", fr: "Avec cette carte, est-ce que nous pouvons prendre ces remontées mécaniques ?", ar: "بهذه البطاقة، هل يمكننا ركوب هذه المصاعد الهوائية (التلفريك)؟", clip: [11.38, 14.75] },
            { speaker: "L'employé", fr: "Oui, bien sûr. Ce forfait vous permet de prendre toutes les remontées de la station.", ar: "نعم، بالتأكيد. هذه الباقة تسمح لكم بركوب جميع مصاعد المحطة.", clip: [14.78, 18.80] },
            { speaker: "Virginie", fr: "Est-ce qu'il y a des risques d'avalanche ?", ar: "هل هناك مخاطر انهيار جليدي؟", clip: [21.30, 23.25] },
            { speaker: "L'employé", fr: "Oui, et il est strictement interdit de faire du ski hors-piste. C'est dangereux.", ar: "نعم، وممنوع منعًا باتًا التزلج خارج المسارات المحددة. هذا خطير.", clip: [23.35, 27.95] },
            { speaker: "Bastien", fr: "Maman, est-ce que je peux prendre la piste noire ?", ar: "ماما، هل يمكنني أن أسلك المسار الأسود؟", clip: [28.35, 31.30] },
            { speaker: "Virginie", fr: "Non, mon chéri, pas question, elle est trop difficile pour toi. Tu peux prendre la rouge, si tu veux, avec nous.", ar: "لا يا حبيبي، مستحيل (غير وارد)، إنه صعب جدًا عليك. يمكنك أخذ المسار الأحمر، إذا أردت، معنا.", clip: [34.05, 39.85] },
            { speaker: "Bastien", fr: "Est-ce que c'est autorisé de faire de la luge sur la piste verte ?", ar: "هل مسموح التزحلق بالزلاجة على المسار الأخضر؟", clip: [40.15, 43.20] },
            { speaker: "L'employé", fr: "Oui, regarde, tu peux faire de la luge sur la piste, là !", ar: "نعم، انظر، يمكنك التزحلق بالزلاجة على المسار، هناك!", clip: [43.45, 46.60] }
          ]
        }
      ],
      cards: [
        ["Est-ce que je peux prendre la piste noire ?", "هل يمكنني أخذ المسار الأسود؟"],
        ["Est-ce que nous pouvons prendre ces remontées mécaniques ?", "هل يمكننا ركوب هذه المصاعد الهوائية؟"],
        ["Est-ce qu'il est autorisé de faire de la luge ici ?", "هل مسموح التزحلق بالزلاجة هنا؟"],
        ["Oui, cela vous permet de prendre toutes les remontées.", "نعم، هذا يتيح لكم ركوب جميع المصاعد."],
        ["Non, mon chéri, pas question !", "لا يا حبيبي، غير وارد إطلاقًا!"],
        ["Il est strictement interdit de faire du ski hors-piste.", "ممنوع منعًا باتًا التزلج خارج المسارات."],
        ["C'est interdit et c'est dangereux.", "هذا ممنوع وهذا خطير."],
        ["Ce n'est pas autorisé.", "هذا غير مسموح به."],
        ["Il est important d'avoir un équipement adapté.", "من المهم امتلاك معدات مناسبة."],
        ["Tu peux prendre la piste rouge avec nous.", "يمكنك أخذ المسار الأحمر معنا."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Est-ce que je peux... ? / Est-ce que nous pouvons... ?", ar: "هل يمكنني...؟ / هل يمكننا...؟ (طلب إذن)" },
        { dlgIdx: 0, fr: "Est-ce que c'est* autorisé de... ? / Est-ce qu'il est autorisé de... ?", ar: "هل هذا مسموح به أن...؟ (التركيب الدقيق: il est autorisé de)" },
        { dlgIdx: 0, fr: "Oui, tu peux... / Oui, vous pouvez...", ar: "نعم، يمكنك... / يمكنكم... (منح إذن)" },
        { dlgIdx: 0, fr: "Oui, cela vous permet de...", ar: "نعم، هذا يسمح/يتيح لكم أن..." },
        { dlgIdx: 0, fr: "Non, tu ne peux pas. / Non, vous ne pouvez pas.", ar: "لا، لا يمكنك. / لا، لا يمكنكم." },
        { dlgIdx: 0, fr: "Non, c'est interdit. / Non, il est (strictement) interdit de...", ar: "لا، هذا ممنوع. / لا، ممنوع (منعًا باتًا) أن..." },
        { dlgIdx: 0, fr: "Non, pas question.", ar: "لا، غير وارد (مستحيل)." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "« C'est », « il est » (ص 44)",
          items: [
            { fr: "« C'est » + adjectif : C'est interdit. C'est possible. Ce n'est pas facile. Ce n'est pas autorisé.", ar: "نستخدم C'est + صفة بدون تكملة بعدها (عند التقييم العام أو الإشارة لشيء معروف)." },
            { fr: "« Il est » + adjectif + infinitif : Il est interdit de photographier. Il est important d'avoir un équipement adapté.", ar: "عندما يأتي بعد الصفة de + مصدر الفعل نستخدم الفاعل غير الشخصي Il est." },
            { fr: "Remarque orale : « C'est* interdit de stationner ici. » (Forme incorrecte, mais très courante !)", ar: "ملاحظة: استخدام C'est مع de + مصدر شائع جدًا في الحديث اليومي لكنه غير سليم نحويًا؛ الصواب Il est interdit de..." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Les sports d'hiver & la station (ص 44)",
          arTitle: "رياضات الشتاء ومحطة التزلج",
          items: [
            { fr: "les sports d'hiver", ar: "الرياضات الشتوية" },
            { fr: "une station de ski", ar: "منتجع / محطة تزلج" },
            { fr: "faire du ski = skier", ar: "يتزلج على الجليد" },
            { fr: "faire du ski de fond", ar: "يمارس التزلج الريفي (على المسارات الأفقية)" },
            { fr: "faire de la luge", ar: "يتزحلق بالزلاجة" },
            { fr: "prendre les remontées mécaniques", ar: "يركب المصاعد الهوائية (التلفريك)" },
            { fr: "la neige est bonne", ar: "الثلج جيد (مناسب للتزلج)" },
            { fr: "un risque d'avalanche", ar: "خطر انهيار جليدي" },
            { fr: "une avalanche", ar: "انهيار جليدي" },
            { fr: "une piste verte", ar: "مسار أخضر (للمبتدئين)" },
            { fr: "une piste bleue", ar: "مسار أزرق (سهل)" },
            { fr: "une piste rouge", ar: "مسار أحمر (متوسط الصعوبة)" },
            { fr: "une piste noire", ar: "مسار أسود (صعب جدًا)" },
            { fr: "hors-piste (à l'extérieur des pistes)", ar: "خارج المسارات المحددة" },
            { fr: "un forfait", ar: "تذكرة باقة شاملة" },
            { fr: "une carte", ar: "بطاقة" },
            { fr: "un abonnement", ar: "اشتراك" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque (ص 44) : في محطات التزلج الفرنسية تُصنَّف المسارات حسب الصعوبة بالألوان: أخضر (verte - سهل جدًا) ثم أزرق (bleue) ثم أحمر (rouge) ثم أسود (noire - صعب جدًا). وكلمة C'est interdit de... شائعة شفهيًا لكن القاعدة السليمة هي Il est interdit de..." }
      ],
      activities: [
        {
          id: "u11_p45_1",
          dlgIdx: 0,
          page: 45,
          num: "1 (ص 45)",
          title: "Compréhension — الحوار (محطة التزلج): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. La carte autorise le client à prendre toutes les remontées mécaniques.", ar: "البطاقة تتيح للزبون ركوب جميع المصاعد الهوائية.", answer: true, exp: "صحيح: الموظف قال « Ce forfait vous permet de prendre toutes les remontées de la station »." },
            { q: "2. Il n'y a pas de risque d'avalanche aujourd'hui.", ar: "لا يوجد خطر انهيار جليدي اليوم.", answer: false, exp: "خطأ: الموظف أكد وجود مخاطر (« Oui, et il est strictement interdit... »)." },
            { q: "3. La piste noire est plus difficile que la rouge.", ar: "المسار الأسود أصعب من المسار الأحمر.", answer: true, exp: "صحيح: الأم منعته من المسار الأسود لأنه صعب جدًا واقترحت الأحمر." },
            { q: "4. Bastien ne fait pas de ski.", ar: "باستيان لا يتزلج.", answer: false, exp: "خطأ: باستيان يريد أخذ مسار للتزلج وسأل أيضًا عن التزحلق بالزلاجة." }
          ]
        },
        {
          id: "u11_p45_2",
          dlgIdx: 0,
          page: 45,
          num: "2 (ص 45)",
          title: "Grammaire — أكمل بـ « c'est » أو « il est »",
          type: "fill",
          items: [
            { prompt: "1. ___ difficile !", ar: "هذا صعب! (بدون de + مصدر)", answers: ["C'est", "c'est"], display: "C'est" },
            { prompt: "2. ___ important.", ar: "هذا مهم. (بدون de + مصدر)", answers: ["C'est", "c'est"], display: "C'est" },
            { prompt: "3. ___ interdit de prendre cette piste aujourd'hui.", ar: "ممنوع أخذ هذا المسار اليوم. (قبل de + مصدر)", answers: ["Il est", "il est"], display: "Il est" },
            { prompt: "4. ___ important de comprendre la question.", ar: "من المهم فهم السؤال. (قبل de + مصدر)", answers: ["Il est", "il est"], display: "Il est" },
            { prompt: "5. ___ autorisé.", ar: "هذا مسموح به.", answers: ["C'est", "c'est"], display: "C'est" },
            { prompt: "6. ___ agréable de faire du ski de fond.", ar: "من الممتع ممارسة التزلج الريفي. (قبل de + مصدر)", answers: ["Il est", "il est"], display: "Il est" },
            { prompt: "7. ___ interdit.", ar: "هذا ممنوع.", answers: ["C'est", "c'est"], display: "C'est" },
            { prompt: "8. ___ possible de prendre un abonnement.", ar: "من الممكن عمل اشتراك. (قبل de + مصدر)", answers: ["Il est", "il est"], display: "Il est" }
          ]
        },
        {
          id: "u11_p45_3",
          dlgIdx: 0,
          page: 45,
          num: "3 (ص 45)",
          title: "Vocabulaire — لغز: عمّا نتحدث؟ (De quoi parle-t-on ?)",
          type: "fill",
          items: [
            { prompt: "1. Ce sont les équipements qui permettent de monter en haut des pistes. → ___", ar: "المعدات التي تتيح الصعود لأعلى المسارات.", answers: ["les remontées mécaniques", "des remontées mécaniques", "remontées mécaniques"], display: "les remontées mécaniques" },
            { prompt: "2. C'est une énorme quantité de neige qui descend le long de la montagne. → ___", ar: "كمية هائلة من الثلج تنزل على طول الجبل.", answers: ["une avalanche", "l'avalanche"], display: "une avalanche" },
            { prompt: "3. C'est l'endroit où l'on peut faire du ski quand on est un excellent skieur. → ___", ar: "المكان المخصص للمتزلجين المهرة جدًا.", answers: ["la piste noire", "une piste noire"], display: "la piste noire" },
            { prompt: "4. Cette activité est interdite parce qu'elle peut être dangereuse. → ___", ar: "نشاط ممنوع لأنه قد يكون خطيرًا.", answers: ["le ski hors-piste", "faire du ski hors-piste", "hors-piste"], display: "le ski hors-piste" },
            { prompt: "5. Les enfants aiment beaucoup cet objet qui permet de glisser sur la neige. → ___", ar: "أداة يحبها الأطفال للتزحلق على الثلج.", answers: ["la luge", "une luge"], display: "la luge" },
            { prompt: "6. C'est le nom des sports tels que luge, ski, ski de fond... → ___", ar: "اسم الرياضات مثل الزلاجة والتزلج والتزلج الريفي.", answers: ["les sports d'hiver", "sports d'hiver"], display: "les sports d'hiver" },
            { prompt: "7. C'est le document nécessaire pour pouvoir prendre les remontées mécaniques. → ___", ar: "الوثيقة اللازمة لركوب المصاعد الهوائية.", answers: ["un forfait", "une carte", "un abonnement", "le forfait"], display: "un forfait / une carte / un abonnement" }
          ]
        },
        {
          id: "u11_p45_4",
          dlgIdx: 0,
          page: 45,
          num: "4 (ص 45)",
          title: "Communication — أجب بالمنع أو السماح مع تنويع التراكيب",
          type: "fill",
          items: [
            { prompt: "1. Maman, est-ce que je peux faire de la luge ? — Oui, ___", ar: "نعم، يمكنك ذلك.", answers: ["tu peux", "tu peux faire de la luge", "c'est autorisé"], display: "tu peux faire de la luge !" },
            { prompt: "2. Nous pouvons faire du ski hors-piste ? — Non monsieur, ___", ar: "لا يا سيدي، ممنوع منعًا باتًا.", answers: ["il est strictement interdit de faire du ski hors-piste", "c'est interdit", "vous ne pouvez pas", "il est interdit de faire du ski hors-piste"], display: "il est strictement interdit de faire du ski hors-piste." },
            { prompt: "3. Nous pouvons prendre ces remontées mécaniques ? — Oui madame, ___", ar: "نعم يا مدام، هذا يتيح لكم ركوبها.", answers: ["cela vous permet de les prendre", "vous pouvez", "vous pouvez prendre ces remontées"], display: "cela vous permet de prendre toutes les remontées." },
            { prompt: "4. Papa, je peux faire de la luge sur la piste noire ? — Non, ___", ar: "لا، مستحيل (غير وارد)!", answers: ["pas question", "ce n'est pas autorisé", "tu ne peux pas", "c'est interdit"], display: "pas question !" },
            { prompt: "5. Il est autorisé de prendre cette piste ? — Oui, ___", ar: "نعم، هذا مسموح به.", answers: ["c'est autorisé", "il est autorisé de la prendre", "vous pouvez"], display: "c'est autorisé." }
          ]
        }
      ],
      mission: "اسأل موظف محطة التزلج هل يمكن ركوب التلفريك بهذه البطاقة وهل مسموح بالتزلج خارج المسار، ثم ارفض طلب طفلك للتزلج على المسار الأسود.",
      modelAnswer: "Avec cette carte, est-ce que nous pouvons prendre les remontées mécaniques ? Est-ce qu'il est autorisé de faire du ski hors-piste ? — Non, il est strictement interdit de faire du ski hors-piste. Et non, mon chéri, pas question de prendre la piste noire !"
    },

    12: {
      fullBook: true,
      bookPages: '46–47',
      dialogues: [
        {
          title: '1. Dans une station balnéaire (ص 46 · تسجيل 2)',
          shortTitle: 'المنتجع الشاطئي · ص 46',
          audio: './audio/u12_d1.mp3',
          image: './img/u12_d1.jpg',
          introEnd: 11.25,
          turns: [
            { speaker: "Valérie", fr: "Sophie, tu as pris ton maillot de bain ?", ar: "صوفي، هل أخذتِ ملابس السباحة (المايوه)؟", clip: [11.30, 13.10] },
            { speaker: "Sophie", fr: "Oui, maman !", ar: "نعم يا ماما!", clip: [13.15, 13.95] },
            { speaker: "Valérie", fr: "Il y a bien une piscine pour les enfants ?", ar: "يوجد حمام سباحة للأطفال فعلًا، أليس كذلك؟", clip: [14.75, 16.40] },
            { speaker: "Bertrand", fr: "Oui, regarde, elle est là-bas.", ar: "نعم، انظري، إنه هناك.", clip: [16.45, 18.25] },
            { speaker: "Valérie", fr: "Le club organise bien des cours de natation, non ?", ar: "النادي ينظم دروس سباحة فعلًا، أليس كذلك؟", clip: [20.40, 23.85] },
            { speaker: "Bertrand", fr: "Mais oui, j'ai vu l'annonce dans l'hôtel !", ar: "بلى، لقد رأيت الإعلان في الفندق!", clip: [23.95, 26.50] },
            { speaker: "Valérie", fr: "Tu es sûr que Sophie veut apprendre à nager ?", ar: "هل أنت متأكد أن صوفي تريد أن تتعلم السباحة؟", clip: [26.85, 28.85] },
            { speaker: "Sophie", fr: "Maman, mais oui ! Je veux apprendre à nager !", ar: "ماما، طبعًا! أريد أن أتعلم السباحة!", clip: [28.90, 31.45] }
          ]
        }
      ],
      cards: [
        ["Vous êtes bien le moniteur de natation ?", "هل أنت مدرب السباحة فعلًا؟"],
        ["Vous êtes bien Micheline Moreau ?", "هل أنتِ ميشلين مورو فعلًا؟"],
        ["Il y a bien une piscine pour les enfants ?", "يوجد حمام سباحة للأطفال فعلًا؟"],
        ["Paul travaille bien ici ?", "هل يعمل بول هنا فعلًا؟"],
        ["Vous êtes sûr que la piscine est ouverte ?", "هل أنت متأكد أن المسبح مفتوح؟"],
        ["Tu as pris ton maillot de bain ?", "هل أخذتَ ملابس السباحة؟"],
        ["Vous avez votre téléphone mobile ?", "هل معك هاتفك المحمول؟"],
        ["Oui, je suis bien le professeur de français.", "نعم، أنا بالفعل معلم اللغة الفرنسية."],
        ["Vous êtes bien chez François et Mireille...", "أنتم بالفعل على خط فرانسوا وميراي... (رد آلي)"],
        ["Le club organise bien des cours de natation, non ?", "النادي ينظم دروس سباحة فعلًا، أليس كذلك؟"]
      ],
      manieres: [
        { dlgIdx: 0, fr: "L'adverbe « bien » est l'expression-clé pour vérifier : Vous êtes bien le moniteur de natation ? / Il y a bien une piscine ? / Paul travaille bien ici ?", ar: "الظرف « bien » هو التعبير الأساسي للتأكد من المعلومة (بمعنى: فعلًا / أليس كذلك)." },
        { dlgIdx: 0, fr: "Autres structures : Vous êtes sûr que... ? / Tu es sûr que... ?", ar: "تراكيب أخرى للتأكد: هل أنت متأكد أن...؟" },
        { dlgIdx: 0, fr: "Question avec intonation de vérification : Tu as pris ton maillot ? / Vous avez votre téléphone mobile ?", ar: "أو سؤال مباشر بنبرة تأكد وتحقق." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le complément de nom (ص 46)",
          items: [
            { fr: "un cours de natation, un professeur de mathématiques, des chaussures de sport", ar: "نربط اسمين بحرف الجر de لتوضيح النوع أو التخصص (بدون أداة)." },
            { fr: "une cuiller à café, un bateau à moteur", ar: "نستخدم à للدلالة على الغرض أو الآلية التي يعمل بها الشيء." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "À la station balnéaire (ص 46)",
          arTitle: "في المنتجع الشاطئي والسباحة",
          items: [
            { fr: "une station balnéaire", ar: "منتجع شاطئي" },
            { fr: "nager → la natation", ar: "يسبح ← السباحة" },
            { fr: "aller à la plage", ar: "يذهب إلى الشاطئ" },
            { fr: "aller à la piscine", ar: "يذهب إلى حمام السباحة" },
            { fr: "un moniteur de natation", ar: "مدرب سباحة" },
            { fr: "un maillot de bain", ar: "مايوه (ملابس سباحة)" },
            { fr: "une bouée", ar: "عوامة سباحة" },
            { fr: "une planche à voile", ar: "لوح ركوب الأمواج الشراعي" },
            { fr: "les vagues sur la mer", ar: "الأمواج في البحر" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque de vocabulaire (ص 46) : في الإجابة، يعني الظرف « bien » التأكيد: « Oui, je suis bien le professeur de français. » ومثال على رسالة المجيب الآلي الهاتفية المعتادة: « Vous êtes bien chez François et Mireille... »." }
      ],
      activities: [
        {
          id: "u12_p47_1",
          dlgIdx: 0,
          page: 47,
          num: "1 (ص 47)",
          title: "Compréhension — الحوار (المنتجع الشاطئي): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Sophie a pris son maillot de bain.", ar: "صوفي أخذت ملابس السباحة.", answer: true, exp: "صحيح: عندما سألتها أمها أجابت « Oui, maman ! »." },
            { q: "2. On peut apprendre à nager dans ce club.", ar: "يمكن تعلم السباحة في هذا النادي.", answer: true, exp: "صحيح: النادي ينظم دروس سباحة (des cours de natation)." },
            { q: "3. Sophie ne veut pas prendre de cours de natation.", ar: "صوفي لا تريد أخذ دروس سباحة.", answer: false, exp: "خطأ: صوفي أكدت بحماس « Maman, mais oui ! Je veux apprendre à nager ! »." }
          ]
        },
        {
          id: "u12_p47_2",
          dlgIdx: 0,
          page: 47,
          num: "2 (ص 47)",
          title: "Grammaire — كيف نسمّي...؟ (Comment appelle-t-on... ?)",
          type: "fill",
          items: [
            { prompt: "1. un moniteur qui apprend à faire du ski ? → ___", ar: "مدرب يعلم التزلج.", answers: ["un moniteur de ski"], display: "un moniteur de ski" },
            { prompt: "2. un bateau qui a une voile ? → ___", ar: "قارب له شراع.", answers: ["un bateau à voile"], display: "un bateau à voile" },
            { prompt: "3. un cours qui permet d'apprendre le français ? → ___", ar: "درس لتعلم الفرنسية.", answers: ["un cours de français"], display: "un cours de français" },
            { prompt: "4. une cuiller qui permet de manger de la soupe ? → ___", ar: "ملعقة لتناول الحساء.", answers: ["une cuiller à soupe", "une cuillère à soupe"], display: "une cuiller à soupe" },
            { prompt: "5. un couteau qui permet de couper le pain ? → ___", ar: "سكين لتقطيع الخبز.", answers: ["un couteau à pain"], display: "un couteau à pain" },
            { prompt: "6. une station où l'on peut faire du ski ? → ___", ar: "محطة للتزلج.", answers: ["une station de ski"], display: "une station de ski" },
            { prompt: "7. un professeur qui enseigne l'histoire ? → ___", ar: "أستاذ يدرّس التاريخ.", answers: ["un professeur d'histoire"], display: "un professeur d'histoire" }
          ]
        },
        {
          id: "u12_p47_3",
          dlgIdx: 0,
          page: 47,
          num: "3 (ص 47)",
          title: "Vocabulaire — أكمل بالكلمة المناسبة",
          type: "fill",
          items: [
            { prompt: "1. Raphaël apprend à nager à ma fille, c'est le ___.", ar: "رافاييل يعلّم ابنتي السباحة، إنه ___.", answers: ["moniteur de natation", "moniteur"], display: "moniteur de natation" },
            { prompt: "2. Il met son ___ pour aller nager.", ar: "يرتدي ___ للذهاب للسباحة.", answers: ["maillot de bain", "maillot"], display: "maillot de bain" },
            { prompt: "3. Pour être en sécurité dans l'eau, le petit garçon doit mettre une ___.", ar: "ليكون بأمان في الماء، يجب أن يرتدي الطفل ___.", answers: ["bouée"], display: "bouée" },
            { prompt: "4. Chantal habite en ville et adore nager, elle va à la ___ trois fois par semaine.", ar: "شانتال تسكن في المدينة وتحب السباحة، تذهب إلى ___ ثلاث مرات أسبوعيًا.", answers: ["piscine"], display: "piscine" },
            { prompt: "5. Elle aime nager, elle fait de la ___.", ar: "تحب السباحة، فهي تمارس ___.", answers: ["natation"], display: "natation" },
            { prompt: "6. Quand il y a du vent, il est agréable de faire de la ___.", ar: "عندما تهب الرياح، من الممتع ممارسة ___.", answers: ["planche à voile"], display: "planche à voile" },
            { prompt: "7. En été, nous allons à la ___, près de Perpignan.", ar: "في الصيف نذهب إلى ___ قرب بربينيان.", answers: ["plage", "station balnéaire"], display: "plage" }
          ]
        },
        {
          id: "u12_p47_4",
          dlgIdx: 0,
          page: 47,
          num: "4 (ص 47)",
          title: "Communication — اطرح سؤالًا للتأكد من المعلومة",
          type: "fill",
          items: [
            { prompt: "1. ___ ? — Oui, il y a bien une piscine.", ar: "تأكد هل يوجد مسبح فعلًا.", answers: ["Il y a bien une piscine", "Est-ce qu'il y a bien une piscine"], display: "Il y a bien une piscine ?" },
            { prompt: "2. ___ ? — Oui, je suis le moniteur.", ar: "تأكد هل هو المدرب فعلًا.", answers: ["Vous êtes bien le moniteur", "Tu es bien le moniteur"], display: "Vous êtes bien le moniteur ?" },
            { prompt: "3. ___ ? — Oui, maman, j'ai mon maillot !", ar: "تأكد هل أخذت المايوه.", answers: ["Tu as pris ton maillot", "Tu as bien pris ton maillot"], display: "Tu as pris ton maillot ?" },
            { prompt: "4. ___ ? — Oui, Étienne travaille ici.", ar: "تأكد هل يعمل إتيان هنا فعلًا.", answers: ["Étienne travaille bien ici", "Est-ce qu'Étienne travaille bien ici"], display: "Étienne travaille bien ici ?" },
            { prompt: "5. ___ ? — Oui, je suis sûr que la piscine est ouverte !", ar: "تأكد هل هو متأكد أن المسبح مفتوح.", answers: ["Tu es sûr que la piscine est ouverte", "Vous êtes sûr que la piscine est ouverte"], display: "Vous êtes sûr que la piscine est ouverte ?" }
          ]
        },
        {
          id: "u12_p47_5",
          dlgIdx: 0,
          page: 47,
          num: "5 (ص 47)",
          title: "À vous ! — تأكد من خدمات نادي العطلات (نادي الأطفال، اليوجا، المسرح...)",
          type: "open"
        }
      ],
      mission: "أنت في نادي عطلات وتريد التأكد من وجود نادي للأطفال ودروس يوجا وعرض مسائي؛ اطرح 3 أسئلة تأكيد باستخدام bien وêtre sûr que.",
      modelAnswer: "Il y a bien un club pour les petits ? Vous organisez bien des cours de yoga ? Vous êtes sûr qu'il y a une animation le soir ?"
    },

    13: {
      fullBook: true,
      bookPages: '48–49',
      dialogues: [
        {
          title: '1. Au camping (ص 48 · تسجيل 3)',
          shortTitle: 'في المخيم · ص 48',
          audio: './audio/u13_d1.mp3',
          image: './img/u13_d1.jpg',
          introEnd: 10.45,
          turns: [
            { speaker: "Madame Jourdain", fr: "Excusez-moi, mais vous annoncez dans votre publicité « camping ombragé ». Où est l'ombre ?", ar: "عفوًا، لكنكم تعلنون في إعلانكم عن «مخيم مظلّل». أين الظل؟", clip: [10.48, 13.98] },
            { speaker: "L'employé", fr: "Euh, oui, nous avons eu un problème avec les arbres...", ar: "آه، نعم، واجهتنا مشكلة مع الأشجار...", clip: [14.20, 19.22] },
            { speaker: "Monsieur Vignon", fr: "Ce n'est pas normal : vous dites « camping avec vue sur la mer ». On ne voit pas la mer, qui est à 10 minutes en voiture, c'est scandaleux !", ar: "هذا غير طبيعي: تقولون «مخيم بإطلالة على البحر». لا نرى البحر، وهو على بُعد 10 دقائق بالسيارة، هذا أمر فاضح!", clip: [21.58, 28.45] },
            { speaker: "L'employé", fr: "Je vais en parler au directeur...", ar: "سأتحدث مع المدير في هذا الأمر...", clip: [28.60, 31.05] },
            { speaker: "Mme Moreau", fr: "Où est-ce qu'on peut prendre une douche ?", ar: "أين يمكننا الاستحمام؟", clip: [34.00, 35.75] },
            { speaker: "L'employé", fr: "Les douches sont là-bas, madame !", ar: "الحمامات (الدُش) هناك يا مدام!", clip: [35.85, 36.70] },
            { speaker: "Mme Moreau", fr: "Vous plaisantez ! La moitié des douches sont fermées, je ne vais pas faire la queue pendant une demi-heure en plein soleil !", ar: "أنت تمزح! نصف الحمامات مغلقة، لن أقف في الطابور نصف ساعة تحت الشمس الحارقة!", clip: [36.98, 40.75] },
            { speaker: "L'employé", fr: "Je vais demander à un technicien de venir...", ar: "سأطلب من فني أن يأتي...", clip: [41.30, 43.20] }
          ]
        }
      ],
      cards: [
        ["Pardon ?!", "عفوًا؟! (دهشة واعتراض)"],
        ["Quoi ?!", "ماذا؟! (أسلوب غير رسمي)"],
        ["Excusez-moi, mais où est l'ombre ?", "عفوًا، ولكن أين الظل؟ (بنبرة ساخرة)"],
        ["Ce n'est pas normal !", "هذا غير طبيعي!"],
        ["Ce n'est pas possible !", "هذا غير معقول!"],
        ["Vous plaisantez !", "أنت تمزح!"],
        ["C'est scandaleux !", "هذا أمر فاضح!"],
        ["Je vais en parler au directeur.", "سأتكلم مع المدير في ذلك."],
        ["Je vais demander à un technicien de venir.", "سأطلب من فني الحضور."],
        ["Nous allons partir en vacances.", "سنسافر في عطلة (تم القرار)."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Dans la protestation, l'intonation est fondamentale.", ar: "في الاعتراض والاحتجاج، نبرة الصوت أساسية جدًا." },
        { dlgIdx: 0, fr: "Pardon ?! / Quoi ?!* / Excusez-moi (ironique), mais...", ar: "عفوًا؟! / ماذا؟! (يومي) / عفوًا (ساخرة)، ولكن..." },
        { dlgIdx: 0, fr: "Ce n'est pas normal ! / Ce n'est pas possible !", ar: "هذا غير طبيعي! / هذا مستحيل (غير معقول)!" },
        { dlgIdx: 0, fr: "Vous plaisantez ! / C'est scandaleux !", ar: "أنت تمزح! / هذا أمر فاضح!" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le futur proche — « Aller » + infinitif (ص 48)",
          items: [
            { fr: "Je vais demander à mon chef. / Nous allons téléphoner à nos amis.", ar: "تصريف aller في المضارع + الفعل في المصدر." },
            { fr: "Vous n'allez pas partir. / Il ne va rien comprendre !", ar: "في النفي يحيط ne ... pas (أو ne ... rien) بالفعل المصرف aller." },
            { fr: "Nous allons partir en vacances. (c'est décidé) ≠ Nous partirons en vacances. (peut-être, si c'est possible)", ar: "المستقبل القريب يعبر عن نية أو قرار مؤكد نسبيًا، بخلاف المستقبل البسيط المحتمل." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Au camping (ص 48)",
          arTitle: "في المخيم",
          items: [
            { fr: "faire du camping", ar: "يُخيّم (يمارس التخييم)" },
            { fr: "une tente", ar: "خيمة" },
            { fr: "une caravane", ar: "كرفان (عربة تخييم)" },
            { fr: "planter la tente = monter la tente", ar: "ينصب الخيمة" },
            { fr: "un camping *** (« trois étoiles »)", ar: "مخيم ثلاث نجوم" },
            { fr: "dormir dans un sac de couchage", ar: "ينام في كيس نوم" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque d'intonation (ص 48) : عبارات مثل « Excusez-moi, mais... » أو « Pardon ?! » تتغير دلالتها تمامًا حسب نبرة الصوت لتعبر عن السخرية أو الغضب والاحتجاج. أما « Quoi ?! » فأسلوب عائلي غير رسمي." }
      ],
      activities: [
        {
          id: "u13_p49_1",
          dlgIdx: 0,
          page: 49,
          num: "1 (ص 49)",
          title: "Compréhension — الحوار (في المخيم): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le camping est en plein soleil.", ar: "المخيم تحت الشمس مباشرة (بلا ظل).", answer: true, exp: "صحيح: الموظف اعترف بوجود مشكلة في الأشجار ولا يوجد ظل." },
            { q: "2. Le camping donne sur la mer.", ar: "المخيم يطل على البحر مباشرة.", answer: false, exp: "خطأ: البحر يبعد 10 دقائق بالسيارة ولا يُرى من المخيم." },
            { q: "3. Aucune douche ne marche.", ar: "لا يعمل أي دُش على الإطلاق.", answer: false, exp: "خطأ: مدام مورو قالت إن نصف الحمامات مغلقة (« La moitié des douches sont fermées »)، أي النصف الآخر يعمل." }
          ]
        },
        {
          id: "u13_p49_2",
          dlgIdx: 0,
          page: 49,
          num: "2 (ص 49)",
          title: "Grammaire — حوّل الجمل إلى المستقبل القريب (futur proche)",
          type: "fill",
          items: [
            { prompt: "1. J'ai demandé à l'employé. → ___", ar: "سأطلب من الموظف.", answers: ["Je vais demander à l'employé.", "Je vais demander à l'employé"], display: "Je vais demander à l'employé." },
            { prompt: "2. Ils ont pris une décision. → ___", ar: "سيتخذون قرارًا.", answers: ["Ils vont prendre une décision.", "Ils vont prendre une décision"], display: "Ils vont prendre une décision." },
            { prompt: "3. Tu es allé à la plage ? → ___", ar: "هل ستذهب إلى الشاطئ؟", answers: ["Tu vas aller à la plage ?", "Vas-tu aller à la plage ?", "Tu vas aller à la plage"], display: "Tu vas aller à la plage ?" },
            { prompt: "4. Elle est venue avec vous ? → ___", ar: "هل ستأتي معكم؟", answers: ["Elle va venir avec vous ?", "Va-t-elle venir avec vous ?", "Elle va venir avec vous"], display: "Elle va venir avec vous ?" },
            { prompt: "5. Nous ne sommes pas partis tôt. → ___", ar: "لن نغادر مبكرًا.", answers: ["Nous n'allons pas partir tôt.", "Nous n'allons pas partir tôt"], display: "Nous n'allons pas partir tôt." },
            { prompt: "6. Vous avez fait du camping ? → ___", ar: "هل ستخيمون؟", answers: ["Vous allez faire du camping ?", "Allez-vous faire du camping ?", "Vous allez faire du camping"], display: "Vous allez faire du camping ?" },
            { prompt: "7. Je n'ai pas vu ce film. → ___", ar: "لن أشاهد هذا الفيلم.", answers: ["Je ne vais pas voir ce film.", "Je ne vais pas voir ce film"], display: "Je ne vais pas voir ce film." },
            { prompt: "8. Il n'a pas fait les courses. → ___", ar: "لن يتسوق.", answers: ["Il ne va pas faire les courses.", "Il ne va pas faire les courses"], display: "Il ne va pas faire les courses." }
          ]
        },
        {
          id: "u13_p49_3",
          dlgIdx: 0,
          page: 49,
          num: "3 (ص 49)",
          title: "Vocabulaire — عمّا نتحدث؟ (De quoi parle-t-on ?)",
          type: "fill",
          items: [
            { prompt: "1. C'est l'endroit où on peut mettre tentes et caravanes. → ___", ar: "المكان الذي نضع فيه الخيام والكرفانات.", answers: ["un camping", "le camping"], display: "un camping" },
            { prompt: "2. C'est le « lit » dans lequel on dort sous la tente. → ___", ar: "«السرير» الذي ننام فيه داخل الخيمة.", answers: ["un sac de couchage", "le sac de couchage"], display: "un sac de couchage" },
            { prompt: "3. Ce camping est luxueux, il en a quatre. → ___", ar: "هذا المخيم فاخر، لديه أربع منها.", answers: ["des étoiles", "quatre étoiles", "étoiles"], display: "des étoiles" },
            { prompt: "4. On peut la planter ou la monter. → ___", ar: "يمكننا غرسها أو نصبها.", answers: ["la tente", "une tente"], display: "la tente" },
            { prompt: "5. Ça se place derrière la voiture, et cela permet de faire du camping. → ___", ar: "تُربط خلف السيارة وتتيح التخييم.", answers: ["une caravane", "la caravane"], display: "une caravane" }
          ]
        },
        {
          id: "u13_p49_4",
          dlgIdx: 0,
          page: 49,
          num: "4 (ص 49)",
          title: "Communication — اعترض على كل موقف باستخدام تعبير مختلف",
          type: "fill",
          items: [
            { prompt: "1. « L'hôtel n'a pas de connexion Internet. » — ___", ar: "الفندق ليس به إنترنت — اعترض!", answers: ["Ce n'est pas normal !", "C'est scandaleux !", "Vous plaisantez !", "Ce n'est pas possible !", "Pardon ?!"], display: "Ce n'est pas normal !" },
            { prompt: "2. « Vous ne pouvez pas monter votre tente ici ! » — ___", ar: "لا يمكنكم نصب خيمتكم هنا — اعترض!", answers: ["Pardon ?!", "Vous plaisantez !", "Quoi ?!", "Ce n'est pas normal !", "Ce n'est pas possible !"], display: "Pardon ?!" },
            { prompt: "3. « Le restaurant ne sert pas de vin blanc. » — ___", ar: "المطعم لا يقدم مشروبًا معينًا — اعترض!", answers: ["Vous plaisantez !", "Ce n'est pas possible !", "C'est scandaleux !", "Excusez-moi, mais..."], display: "Vous plaisantez !" },
            { prompt: "4. « Nous n'avons pas de réservation à votre nom. » — ___", ar: "ليس لدينا حجز باسمك — اعترض!", answers: ["Ce n'est pas possible !", "Vous plaisantez !", "Quoi ?!", "Ce n'est pas normal !"], display: "Ce n'est pas possible !" },
            { prompt: "5. « Les douches sont en panne. » — ___", ar: "الحمامات معطلة — اعترض!", answers: ["C'est scandaleux !", "Ce n'est pas normal !", "Vous plaisantez !"], display: "C'est scandaleux !" },
            { prompt: "6. « Le camping est fermé au mois d'août. » — ___", ar: "المخيم مغلق في شهر أغسطس — اعترض!", answers: ["Quoi ?!", "Vous plaisantez !", "Ce n'est pas possible !", "C'est scandaleux !"], display: "Quoi ?!" }
          ]
        },
        {
          id: "u13_p49_5",
          dlgIdx: 0,
          page: 49,
          num: "5 (ص 49)",
          title: "À vous ! — اعترض لدى مسؤول الفندق (بلا إطلالة ولا بانيو ولا تليفزيون)",
          type: "open"
        }
      ],
      mission: "وصلت إلى الفندق فوجدت الغرفة بلا إطلالة على الحديقة وبلا بانيو ولا تليفزيون. اعترض لدى المسؤول مستخدمًا 3 عبارات احتجاج ومستقبل قريب.",
      modelAnswer: "Excusez-moi, mais vous annoncez une chambre avec vue sur le jardin, ce n'est pas normal ! Il n'y a pas de baignoire et pas de télévision, vous plaisantez ! C'est scandaleux, je vais parler au directeur !"
    },

    14: {
      fullBook: true,
      bookPages: '50–53',
      dialogues: [
        {
          title: '1. Louer des vélos (ص 50 · تسجيل 4)',
          shortTitle: 'استئجار دراجات · ص 50',
          audio: './audio/u14_d1.mp3',
          image: './img/u14_d1.jpg',
          introEnd: 11.15,
          turns: [
            { speaker: "Brice", fr: "Bonjour, monsieur. Nous avons l'intention de louer des vélos, s'il vous plaît.", ar: "صباح الخير يا سيدي. ننوي استئجار دراجات، من فضلك.", clip: [11.20, 14.85] },
            { speaker: "L'employé", fr: "Oui. Vous voulez des vélos classiques ou des VTT ?", ar: "نعم. هل تريدان دراجات عادية أم دراجات جبلية؟", clip: [15.25, 18.35] },
            { speaker: "Aude", fr: "Des VTT, c'est pour faire une promenade dans la forêt.", ar: "دراجات جبلية، هذا للقيام بنزهة في الغابة.", clip: [18.75, 21.55] },
            { speaker: "L'employé", fr: "Oui, vous pouvez essayer les VTT qui sont là. Vous désirez garder les vélos combien de temps ? Il existe la location à l'heure, à la demi-journée ou à la journée.", ar: "نعم، يمكنكما تجربة الدراجات الجبلية الموجودة هناك. كم من الوقت تريدان الاحتفاظ بالدراجات؟ يوجد إيجار بالساعة، أو بنصف اليوم، أو باليوم الكامل.", clip: [23.95, 34.70] },
            { speaker: "Brice", fr: "Pour la journée, si c'est possible.", ar: "لليوم الكامل، إذا كان ذلك ممكنًا.", clip: [35.15, 37.35] },
            { speaker: "L'employé", fr: "Oui, bien sûr. Vous me laissez un chèque de caution de 150 € par vélo. Je vous rends le chèque quand vous revenez. Pour la location, c'est 13 € par vélo pour la journée.", ar: "نعم، بالتأكيد. تتركان لي شيك تأمين بقيمة 150 يورو لكل دراجة. أرد لكما الشيك عندما تعودان. أما الإيجار، فهو 13 يورو للدراجة في اليوم.", clip: [39.60, 51.05] },
            { speaker: "Aude", fr: "Est-ce que vous avez des antivols ?", ar: "هل لديكم أقفال أمان (ضد السرقة)؟", clip: [51.85, 53.40] },
            { speaker: "L'employé", fr: "Oui, en voilà deux. Bonne promenade !", ar: "نعم، تفضلا اثنين. نزهة سعيدة!", clip: [53.65, 58.90] }
          ]
        },
        {
          title: '2. À la banque (ص 52 · تسجيل 5)',
          shortTitle: 'في البنك · ص 52',
          audio: './audio/u14_d2.mp3',
          image: './img/u14_d2.jpg',
          introEnd: 4.70,
          turns: [
            { speaker: "Félix", fr: "Bonjour, madame, je pense ouvrir un compte d'épargne, s'il vous plaît.", ar: "صباح الخير يا مدام، أفكر في فتح حساب توفير، من فضلك.", clip: [4.75, 8.20] },
            { speaker: "L'employée", fr: "Oui, monsieur. Dites-moi, vous avez des projets particuliers ?", ar: "نعم يا سيدي. قل لي، هل لديك خطط ومشاريع خاصة؟", clip: [8.85, 13.40] },
            { speaker: "Félix", fr: "Euh... Oui, un jour, j'achèterai une maison ou un appartement.", ar: "آه... نعم، يومًا ما سأشتري منزلًا أو شقة.", clip: [13.65, 17.70] },
            { speaker: "L'employée", fr: "Quand est-ce que vous pensez réaliser ce projet ?", ar: "متى تفكر في تحقيق هذا المشروع؟", clip: [19.80, 23.45] },
            { speaker: "Félix", fr: "Pas tout de suite. Je dois d'abord faire des économies !", ar: "ليس فورًا. يجب عليّ أولًا أن أوفّر بعض المال!", clip: [23.80, 25.45] },
            { speaker: "L'employée", fr: "Sur ce compte d'épargne, quelle somme est-ce que vous pouvez mettre, tous les mois ?", ar: "في حساب التوفير هذا، ما المبلغ الذي يمكنك إيداعه كل شهر؟", clip: [26.20, 30.65] },
            { speaker: "Félix", fr: "80 ou 100 € maximum.", ar: "80 أو 100 يورو كحد أقصى.", clip: [33.10, 36.10] },
            { speaker: "L'employée", fr: "D'accord. Mais vous savez, si vous souhaitez changer le montant, il n'y a pas de problème !", ar: "حسنًا. لكن كما تعلم، إذا رغبت في تغيير المبلغ، فلا توجد أي مشكلة!", clip: [36.45, 41.80] }
          ]
        }
      ],
      cards: [
        ["Nous avons l'intention de louer des vélos.", "ننوي استئجار دراجات."],
        ["C'est pour faire une promenade dans la forêt.", "هذا للقيام بنزهة في الغابة."],
        ["Vous désirez garder les vélos combien de temps ?", "كم من الوقت تريد الاحتفاظ بالدراجات؟"],
        ["Vous me laissez un chèque de caution de 150 €.", "تترك لي شيك تأمين بقيمة 150 يورو."],
        ["Je vous rends le chèque quand vous revenez.", "أرد لك الشيك عندما تعود."],
        ["Est-ce que vous avez des antivols ?", "هل لديكم أقفال ضد السرقة؟"],
        ["Je pense ouvrir un compte d'épargne.", "أفكر في فتح حساب توفير."],
        ["Vous avez des projets particuliers ?", "هل لديك مشاريع خاصة؟"],
        ["Un jour, j'achèterai une maison.", "يومًا ما سأشتري منزلًا."],
        ["Je dois d'abord faire des économies.", "يجب أن أدّخر المال أولًا."],
        ["Quelle somme est-ce que vous pouvez mettre tous les mois ?", "ما المبلغ الذي يمكنك إيداعه شهريًا؟"],
        ["Si vous souhaitez changer le montant, il n'y a pas de problème.", "إذا رغبت في تغيير المبلغ، فلا مشكلة."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Vous voulez... / Vous désirez... / Vous souhaitez... + infinitif ou + nom ?", ar: "هل تريد... / ترغب... / تتمنى... + مصدر أو اسم؟" },
        { dlgIdx: 0, fr: "Tu veux... + infinitif ou + nom ?", ar: "هل تريد...؟ (صيغة غير رسمية)" },
        { dlgIdx: 0, fr: "J'ai l'intention de... / Nous avons l'intention de... + infinitif", ar: "أنوي أن... / ننوي أن... + مصدر" },
        { dlgIdx: 0, fr: "C'est pour faire... / C'est pour aller...", ar: "هذا لعمل... / هذا للذهاب إلى..." },
        { dlgIdx: 1, fr: "Vous avez des projets ?", ar: "هل لديك خطط/مشاريع؟" },
        { dlgIdx: 1, fr: "J'aimerais... / Je voudrais... / J'ai l'intention de... / Je souhaite... / Je pense... + infinitif", ar: "أود / أريد / أنوي / أتمنى / أفكر في... + مصدر" },
        { dlgIdx: 1, fr: "Peut-être, ... / Probablement, ... / Un jour, ... + futur simple", ar: "ربما... / على الأرجح... / يومًا ما... + المستقبل البسيط" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Pronoms personnels compléments « me », « te », « nous », « vous » (ص 50)",
          items: [
            { fr: "Vous me laissez un chèque. / Je vous rends la caution.", ar: "ضمائر المفعول المباشر وغير المباشر للمتكلم والمخاطب توضع قبل الفعل المصرف." },
            { fr: "Elle t'explique la situation. / Ils nous invitent à dîner.", ar: "te تتحول إلى t' قبل حرف متحرك أو h صامتة." },
            { fr: "Tu ne me comprends pas !", ar: "في النفي يحيط ne ... pas بالضمير والفعل معًا." }
          ]
        },
        {
          dlgIdx: 1,
          title: "Le futur simple (ص 52)",
          items: [
            { fr: "parler : je parlerai, tu parleras, il parlera, nous parlerons, vous parlerez, ils parleront", ar: "المستقبل البسيط للأفعال المنتظمة: المصدر + النهايات ai, as, a, ons, ez, ont." },
            { fr: "aller : j'irai... / être : je serai... / avoir : j'aurai...", ar: "جذور شاذة مهمة في المستقبل البسيط." },
            { fr: "pouvoir : je pourrai... / faire : je ferai... / voir : je verrai... / venir : je viendrai...", ar: "أفعال شائعة شاذة الجذر في المستقبل البسيط." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "La location de vélos (ص 50)",
          arTitle: "تأجير الدراجات",
          items: [
            { fr: "louer → la location", ar: "يستأجر ← الإيجار" },
            { fr: "à la journée", ar: "باليوم" },
            { fr: "à l'heure", ar: "بالساعة" },
            { fr: "à la semaine", ar: "بالأسبوع" },
            { fr: "laisser une caution", ar: "يترك مبلغ تأمين (ضمان)" },
            { fr: "un chèque de caution", ar: "شيك تأمين" },
            { fr: "rendre la caution", ar: "يرد مبلغ التأمين" },
            { fr: "un vélo", ar: "دراجة" },
            { fr: "un vélo de course", ar: "دراجة سباق" },
            { fr: "un VTT (un vélo tout-terrain)", ar: "دراجة جبلية (للطرق الوعرة)" },
            { fr: "un antivol", ar: "قفل أمان ضد السرقة" }
          ]
        },
        {
          dlgIdx: 1,
          title: "À la banque (ص 52)",
          arTitle: "في البنك",
          items: [
            { fr: "la banque", ar: "البنك" },
            { fr: "le compte courant", ar: "الحساب الجاري" },
            { fr: "le compte d'épargne", ar: "حساب التوفير" },
            { fr: "le montant = la somme", ar: "المبلغ" },
            { fr: "le chèque", ar: "الشيك" },
            { fr: "le chéquier", ar: "دفتر الشيكات" },
            { fr: "la carte bancaire (la « carte bleue »)", ar: "البطاقة البنكية" },
            { fr: "payer en espèces = en liquide", ar: "يدفع نقدًا (كاش)" },
            { fr: "un prélèvement automatique", ar: "خصم تلقائي" },
            { fr: "un virement", ar: "تحويل بنكي" },
            { fr: "alimenter un compte", ar: "يودع مالًا في حساب" },
            { fr: "faire des économies", ar: "يدّخر المال" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque de vocabulaire (ص 50) : الـ « caution » مبلغ مالي أو شيك يُترك كضمان عند استئجار دراجات أو معدات تزلج أو قارب... ويُرد للعميل عند إرجاع المعدات سليمة." }
      ],
      activities: [
        {
          id: "u14_p51_1",
          dlgIdx: 0,
          page: 51,
          num: "1 (ص 51)",
          title: "Compréhension — الحوار 1 (تأجير الدراجات): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Brice et Aude voudraient acheter des vélos.", ar: "بريس وأود يريدان شراء دراجات.", answer: false, exp: "خطأ: ينويان استئجار دراجات (« louer des vélos »)." },
            { q: "2. Ils vont se promener en ville.", ar: "سيتنزهان في المدينة.", answer: false, exp: "خطأ: سيقومان بنزهة في الغابة (« dans la forêt »)." },
            { q: "3. Ils voudraient avoir un vélo pour une journée.", ar: "يريدان دراجة ليوم كامل.", answer: true, exp: "صحيح: بريس طلب « Pour la journée, si c'est possible »." },
            { q: "4. La caution est de 300 € pour les deux vélos.", ar: "التأمين هو 300 يورو للدراجتين معًا.", answer: true, exp: "صحيح: التأمين 150 يورو لكل دراجة، أي 300 يورو لاثنتين." }
          ]
        },
        {
          id: "u14_p51_2",
          dlgIdx: 0,
          page: 51,
          num: "2 (ص 51)",
          title: "Grammaire — أجب باستخدام الضمير المناسب",
          type: "fill",
          items: [
            { prompt: "1. Tu me comprends ? — Oui, je ___ !", ar: "نعم، أفهمك!", answers: ["te comprends"], display: "te comprends" },
            { prompt: "2. Ils vous écoutent ? — Non, ils ___.", ar: "لا، لا يستمعون إليّ / إلينا.", answers: ["ne m'écoutent pas", "ne nous écoutent pas"], display: "ne m'écoutent pas / ne nous écoutent pas" },
            { prompt: "3. Elle te voit ? — Oui, elle ___.", ar: "نعم، تراني.", answers: ["me voit"], display: "me voit" },
            { prompt: "4. Tu m'accompagnes ? — Oui, je ___.", ar: "نعم، أرافقك.", answers: ["t'accompagne"], display: "t'accompagne" },
            { prompt: "5. Vous me laissez un chèque ? — Non, nous ___.", ar: "لا، لن نترك لك شيكًا.", answers: ["ne vous laissons pas de chèque", "ne vous en laissons pas"], display: "ne vous laissons pas de chèque" },
            { prompt: "6. Il vous téléphone souvent ? — Non, il ___.", ar: "لا، لا يتصل بي / بنا كثيرًا.", answers: ["ne me téléphone pas souvent", "ne nous téléphone pas souvent"], display: "ne me téléphone pas souvent" }
          ]
        },
        {
          id: "u14_p51_3",
          dlgIdx: 0,
          page: 51,
          num: "3 (ص 51)",
          title: "Vocabulaire — اختر الكلمة الصحيحة (ص 51)",
          type: "mcq_group",
          items: [
            { q: "1. Vous nous rendez la ___ ?", ar: "هل ترد لنا التأمين؟", options: ["location", "caution"], answer: "caution", exp: "rendre la caution = رد مبلغ الضمان/التأمين." },
            { q: "2. Elle a acheté un vélo tout ___.", ar: "اشترت دراجة لجميع التضاريس (جبلية).", options: ["-terrain", "style"], answer: "-terrain", exp: "VTT = vélo tout-terrain." },
            { q: "3. Est-ce que nous pouvons ___ des vélos à l'heure ?", ar: "هل يمكننا استئجار دراجات بالساعة؟", options: ["louer", "acheter"], answer: "louer", exp: "louer à l'heure = استئجار بالساعة." },
            { q: "4. Il voudrait un vélo de ___.", ar: "يريد دراجة سباق.", options: ["cours", "course"], answer: "course", exp: "un vélo de course = دراجة سباق." },
            { q: "5. Il est plus prudent d'utiliser un ___.", ar: "من الأحوط استخدام قفل ضد السرقة.", options: ["antivol", "vol"], answer: "antivol", exp: "un antivol = قفل أمان للدراجة." },
            { q: "6. La ___ de vélo est une bonne solution.", ar: "تأجير الدراجات حل جيد.", options: ["location", "journée"], answer: "location", exp: "la location de vélo = استئجار الدراجة." }
          ]
        },
        {
          id: "u14_p51_4",
          dlgIdx: 0,
          page: 51,
          num: "4 (ص 51)",
          title: "Communication — أكمل بتعبير نية أو رغبة مناسب",
          type: "fill",
          items: [
            { prompt: "1. Vous ___ louer des skis ?", ar: "هل تريدون استئجار زلاجات؟", answers: ["voulez", "désirez", "souhaitez"], display: "voulez / désirez / souhaitez" },
            { prompt: "2. Nous ___ l'___ de partir dans les Alpes.", ar: "ننوي السفر إلى جبال الألب.", answers: ["avons l'intention", "avons ... intention"], display: "avons (l') intention" },
            { prompt: "3. Tu ___ un vélo de course ?", ar: "هل تريد دراجة سباق؟", answers: ["veux"], display: "veux" },
            { prompt: "4. ___ pour faire des promenades dans la campagne.", ar: "هذا للقيام بنزهات في الريف.", answers: ["C'est", "c'est"], display: "C'est" },
            { prompt: "5. Vous ___ prendre des vélos pour toute la journée ?", ar: "هل ترغبون في أخذ دراجات لليوم كله؟", answers: ["voulez", "désirez", "souhaitez"], display: "souhaitez / désirez / voulez" },
            { prompt: "6. Vous ___ garder le vélo tout le week-end ?", ar: "هل تريدون الاحتفاظ بالدراجة طوال عطلة نهاية الأسبوع؟", answers: ["voulez", "désirez", "souhaitez"], display: "désirez / voulez / souhaitez" }
          ]
        },
        {
          id: "u14_p51_5",
          dlgIdx: 0,
          page: 51,
          num: "5 (ص 51)",
          title: "À vous ! — استأجر قاربًا صغيرًا لساعتين بتأمين 200 يورو",
          type: "open"
        },
        {
          id: "u14_p53_1",
          dlgIdx: 1,
          page: 53,
          num: "1 (ص 53)",
          title: "Compréhension — الحوار 2 (البنك): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Félix voudrait ouvrir un compte courant.", ar: "فيليكس يريد فتح حساب جاري.", answer: false, exp: "خطأ: يريد فتح حساب توفير (« un compte d'épargne »)." },
            { q: "2. Il a suffisamment d'argent pour acheter une maison.", ar: "لديه ما يكفي من المال لشراء منزل.", answer: false, exp: "خطأ: قال « Pas tout de suite. Je dois d'abord faire des économies ! »." },
            { q: "3. Il va mettre de l'argent tous les mois sur un compte d'épargne.", ar: "سيودع مالًا كل شهر في حساب التوفير.", answer: true, exp: "صحيح: سيضع 80 أو 100 يورو شهريًا بحد أقصى." }
          ]
        },
        {
          id: "u14_p53_2",
          dlgIdx: 1,
          page: 53,
          num: "2 (ص 53)",
          title: "Grammaire — أجب بنفس الفعل في المستقبل البسيط (futur simple)",
          type: "fill",
          items: [
            { prompt: "1. Tu parles polonais ? — Non, mais un jour, je ___ une autre langue.", ar: "سأتحدث لغة أخرى.", answers: ["parlerai"], display: "parlerai" },
            { prompt: "2. Vous allez à la mer ? — Non, mais probablement, nous ___ cet été.", ar: "سنذهب هذا الصيف.", answers: ["irons", "y irons"], display: "irons / y irons" },
            { prompt: "3. Elle peut venir maintenant ? — Non, mais elle ___ venir la semaine prochaine.", ar: "ستتمكن من المجيء الأسبوع القادم.", answers: ["pourra"], display: "pourra" },
            { prompt: "4. Tu fais du sport ? — Non, mais un jour je ___ du tennis.", ar: "سألعب التنس.", answers: ["ferai"], display: "ferai" },
            { prompt: "5. Ils voient leurs cousins ? — Non, mais ils ___ leur oncle bientôt.", ar: "سيرون عمهم قريبًا.", answers: ["verront"], display: "verront" },
            { prompt: "6. Il a une voiture ? — Non, mais il ___ une moto après son bac.", ar: "سيكون لديه دراجة نارية بعد البكالوريا.", answers: ["aura"], display: "aura" }
          ]
        },
        {
          id: "u14_p53_3",
          dlgIdx: 1,
          page: 53,
          num: "3 (ص 53)",
          title: "Vocabulaire — اختر الكلمة الصحيحة (ص 53)",
          type: "mcq_group",
          items: [
            { q: "1. Amandine veut faire des ___.", ar: "أماندين تريد الادخار (عمل مدخرات).", options: ["économies", "espèces"], answer: "économies", exp: "faire des économies = يدّخر المال." },
            { q: "2. On peut payer par ___.", ar: "يمكن الدفع عن طريق شيك.", options: ["chéquier", "chèque"], answer: "chèque", exp: "نقول payer par chèque (الوسيلة هي الشيك)." },
            { q: "3. Quel est le ___ que vous souhaitez mettre sur ce compte ?", ar: "ما المبلغ الذي ترغب في إيداعه؟", options: ["montant", "prélèvement"], answer: "montant", exp: "le montant = المبلغ." },
            { q: "4. Il a ouvert un compte d'___ à la banque.", ar: "فتح حساب توفير في البنك.", options: ["épargne", "économies"], answer: "épargne", exp: "un compte d'épargne = حساب توفير." },
            { q: "5. Il est important d'alimenter régulièrement ___.", ar: "من المهم تغذية الحساب بانتظام.", options: ["la banque", "le compte"], answer: "le compte", exp: "alimenter un compte = إيداع مال في الحساب." },
            { q: "6. J'ai une carte ___.", ar: "لدي بطاقة بنكية.", options: ["automatique", "bancaire"], answer: "bancaire", exp: "une carte bancaire = بطاقة بنكية." }
          ]
        },
        {
          id: "u14_p53_4",
          dlgIdx: 1,
          page: 53,
          num: "4 & 5 (ص 53)",
          title: "À vous ! — عبّر عن مشاريعك المستقبلية (السفر، العمل، التوفير...)",
          type: "open"
        }
      ],
      mission: "1) استأجر قاربًا صغيرًا لساعتين وتفاهم على التأمين (ص 51). 2) في البنك، اطلب فتح حساب توفير لشراء منزل يومًا ما وحدد مبلغًا شهريًا (ص 52).",
      modelAnswer: "Bonjour, nous avons l'intention de louer un petit bateau pour deux heures. Je vous laisse un chèque de caution de 200 €. — Et à la banque : Bonjour, je pense ouvrir un compte d'épargne. Un jour, j'achèterai une maison. Je peux mettre 100 € tous les mois."
    },

    15: {
      fullBook: true,
      bookPages: '54–59',
      dialogues: [
        {
          title: '1. Aux Galeries Lafayette (ص 54 · تسجيل 6)',
          shortTitle: 'المتجر الكبير · ص 54',
          audio: './audio/u15_d1.mp3',
          image: './img/u15_d1.jpg',
          introEnd: 10.40,
          turns: [
            { speaker: "Marius", fr: "Pardon, madame, je cherche le rayon papeterie, s'il vous plaît.", ar: "عفوًا يا مدام، أبحث عن قسم الأدوات المكتبية، من فضلك.", clip: [10.45, 13.35] },
            { speaker: "Une vendeuse", fr: "C'est au fond du magasin, après les parapluies.", ar: "إنه في آخر المتجر، بعد قسم المظلات.", clip: [13.75, 16.55] },
            { speaker: "Marius", fr: "Où est-ce que je peux trouver un rasoir électrique ?", ar: "أين يمكنني أن أجد ماكينة حلاقة كهربائية؟", clip: [16.65, 19.20] },
            { speaker: "Une vendeuse", fr: "Au rayon électro-ménager, monsieur. C'est au deuxième étage, à gauche en sortant de l'escalator.", ar: "في قسم الأجهزة المنزلية الكهربائية يا سيدي. إنه في الطابق الثاني، على اليسار عند الخروج من السلم الكهربائي.", clip: [21.80, 26.00] },
            { speaker: "Marius", fr: "Je ne vois pas les rasoirs.", ar: "لا أرى ماكينات الحلاقة.", clip: [27.35, 28.85] },
            { speaker: "Un vendeur", fr: "Ils sont derrière vous, monsieur, en bas du rayon.", ar: "إنها خلفك يا سيدي، في أسفل الرف.", clip: [28.95, 31.45] }
          ]
        },
        {
          title: '2. À la campagne (ص 56 · تسجيل 7)',
          shortTitle: 'في الريف · ص 56',
          audio: './audio/u15_d2.mp3',
          image: './img/u15_d2.jpg',
          introEnd: 4.60,
          turns: [
            { speaker: "Gaspard", fr: "Pardon, monsieur, nous sommes perdus, nous cherchons le château de Bazoches. C'est loin d'ici ?", ar: "عفوًا يا سيدي، نحن تائهون، نبحث عن قصر بازوش. هل هو بعيد من هنا؟", clip: [4.65, 9.10] },
            { speaker: "Le passant", fr: "Non, pas du tout. Vous prenez cette route, là, devant vous, vous faites trois ou quatre kilomètres et vous allez arriver à un village qui s'appelle Villeneuve.", ar: "لا، على الإطلاق. تسلكون هذا الطريق، هنا، أمامكم، وتقطعون ثلاثة أو أربعة كيلومترات وستصلون إلى قرية اسمها فيلنوف.", clip: [9.35, 19.05] },
            { speaker: "Margot", fr: "Ah oui, je vois sur la carte !", ar: "آه نعم، أراها على الخريطة!", clip: [20.70, 21.95] },
            { speaker: "Le passant", fr: "Vous passez devant l'église et vous prenez la deuxième rue à droite. Vous continuez quelques kilomètres et vous allez voir un panneau « Château de Bazoches ».", ar: "تمرون أمام الكنيسة وتأخذون ثاني شارع على اليمين. تواصلون بضعة كيلومترات وسترون لافتة «قصر بازوش».", clip: [22.60, 31.50] },
            { speaker: "Gaspard", fr: "Ce sera à droite ou à gauche ?", ar: "هل سيكون على اليمين أم على اليسار؟", clip: [33.35, 34.60] },
            { speaker: "Le passant", fr: "Euh, à gauche. Vous devez tourner à gauche. C'est un petit chemin qui mène au château.", ar: "آه، على اليسار. يجب أن تنعطفوا يسارًا. إنه درب صغير يؤدي إلى القصر.", clip: [35.25, 42.70] },
            { speaker: "Margot", fr: "Merci beaucoup, monsieur !", ar: "شكرًا جزيلًا يا سيدي!", clip: [43.05, 44.50] }
          ]
        },
        {
          title: '3. Un objet perdu (ص 58 · تسجيل 8)',
          shortTitle: 'شيء مفقود · ص 58',
          audio: './audio/u15_d3.mp3',
          image: './img/u15_d3.jpg',
          introEnd: 3.60,
          turns: [
            { speaker: "Quentin", fr: "Où est mon portefeuille ? Je ne le trouve plus !", ar: "أين محفظتي؟ لم أعد أجدها!", clip: [3.65, 5.75] },
            { speaker: "Adèle", fr: "Il n'est pas dans ta poche ?", ar: "أليست في جيبك؟", clip: [6.00, 7.80] },
            { speaker: "Quentin", fr: "Non, je ne le trouve pas, j'espère que je ne l'ai pas perdu !", ar: "لا، لا أجدها، أتمنى ألا أكون قد فقدتها!", clip: [8.25, 10.45] },
            { speaker: "Adèle", fr: "Voyons, qu'est-ce que tu as fait ? Quand est-ce que tu l'as sorti de ta poche, la dernière fois ?", ar: "دعنا نرى، ماذا فعلت؟ متى أخرجتها من جيبك آخر مرة؟", clip: [10.60, 15.90] },
            { speaker: "Quentin", fr: "Chez le fromager.", ar: "عند بائع الجبن.", clip: [18.35, 20.00] },
            { speaker: "Adèle", fr: "Tu es sûr que tu ne l'as pas laissé chez le fromager ?", ar: "هل أنت متأكد أنك لم تتركها عند بائع الجبن؟", clip: [20.20, 22.05] },
            { speaker: "Quentin", fr: "Non, non... j'ai payé, puis j'ai mis mon portefeuille dans ma poche.", ar: "لا، لا... دفعتُ، ثم وضعتُ محفظتي في جيبي.", clip: [22.10, 25.10] },
            { speaker: "Adèle", fr: "Il a dû tomber dans la rue, ou alors on te l'a volé.", ar: "لا بد أنها سقطت في الشارع، أو أن أحدهم سرقها منك.", clip: [25.30, 28.65] },
            { speaker: "Quentin", fr: "Je pense qu'il est tombé parce que j'ai entendu un bruit, mais je n'ai pas fait attention. Zut, qu'est-ce que je dois faire, maintenant ?", ar: "أعتقد أنها سقطت لأنني سمعت صوتًا، لكنني لم أنتبه. يا للأسف، ماذا يجب أن أفعل الآن؟", clip: [31.60, 38.55] },
            { speaker: "Adèle", fr: "Tu dois aller au commissariat de police, pour faire une déclaration de perte.", ar: "يجب أن تذهب إلى قسم الشرطة، لتحرير محضر فقدان.", clip: [39.15, 42.90] }
          ]
        }
      ],
      cards: [
        ["Je cherche le rayon papeterie, s'il vous plaît.", "أبحث عن قسم الأدوات المكتبية من فضلك."],
        ["C'est au fond du magasin, après les parapluies.", "إنه في آخر المتجر، بعد المظلات."],
        ["C'est au deuxième étage, à gauche en sortant de l'escalator.", "إنه في الطابق الثاني، على اليسار عند الخروج من السلم الكهربائي."],
        ["Ils sont derrière vous, en bas du rayon.", "إنها خلفك، في أسفل القسم."],
        ["Nous sommes perdus, nous cherchons le château de Bazoches.", "نحن تائهون، نبحث عن قصر بازوش."],
        ["C'est loin d'ici ? — Non, c'est tout près.", "هل هو بعيد من هنا؟ — لا، إنه قريب جدًا."],
        ["Vous passez devant l'église et vous prenez la deuxième rue à droite.", "تمرون أمام الكنيسة وتأخذون ثاني شارع على اليمين."],
        ["Vous devez tourner à gauche.", "يجب أن تنعطف يسارًا."],
        ["Où est mon portefeuille ? Je ne le trouve plus !", "أين محفظتي؟ لم أعد أجدها!"],
        ["Je ne sais plus où j'ai mis mes clés.", "لم أعد أذكر أين وضعت مفاتيحي."],
        ["On m'a volé mon sac !", "لقد سُرقت حقيبتي!"],
        ["Tu dois aller au commissariat pour faire une déclaration de perte.", "يجب أن تذهب إلى قسم الشرطة لتحرير محضر فقدان."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je cherche... / Je ne vois pas...", ar: "أبحث عن... / لا أرى..." },
        { dlgIdx: 0, fr: "Où se trouve... ? / Où se trouvent... ?", ar: "أين يقع...؟ / أين تقع...؟" },
        { dlgIdx: 0, fr: "Où est... ? Où sont... ? / Où est-ce que je peux trouver... ?", ar: "أين...؟ / أين يمكنني أن أجد...؟" },
        { dlgIdx: 1, fr: "Je suis perdu(e). / Nous sommes perdus.", ar: "أنا تائه(ـة). / نحن تائهون." },
        { dlgIdx: 1, fr: "Vous prenez... Vous continuez... Vous tournez... Vous passez devant... Vous faites* 5 kilomètres... Vous allez voir... Vous allez arriver à...", ar: "تأخذون... تواصلون... تنعطفون... تمرون أمام... تقطعون 5 كم... سترون... ستصلون إلى..." },
        { dlgIdx: 1, fr: "C'est loin d'ici ? — Non, c'est tout près. / Non, ce n'est pas loin. / Oui, c'est à dix kilomètres d'ici.", ar: "هل هو بعيد من هنا؟ — لا، قريب جدًا / ليس بعيدًا / نعم، على بُعد 10 كيلومترات." },
        { dlgIdx: 2, fr: "Je ne trouve pas... / Je ne trouve plus...", ar: "لا أجد... / لم أعد أجد..." },
        { dlgIdx: 2, fr: "Qu'est-ce que j'ai fait de... ? / Où est-ce que j'ai mis... ?", ar: "ماذا فعلت بـ...؟ / أين وضعت...؟" },
        { dlgIdx: 2, fr: "Je ne sais plus où j'ai mis... / J'ai perdu...", ar: "لم أعد أذكر أين وضعت... / لقد فقدت..." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Prépositions et adverbes de lieu (ص 54)",
          items: [
            { fr: "devant ≠ derrière / avant ≠ après", ar: "أمام ≠ خلف (للمكان) / قبل ≠ بعد (للموضع والترتيب)" },
            { fr: "au fond (de) / au milieu (de)", ar: "في آخر (الـ) / في وسط (الـ)" },
            { fr: "au premier étage ≠ au dernier étage", ar: "في الطابق الأول ≠ في الطابق الأخير" },
            { fr: "à gauche (de) ≠ à droite (de) / tout droit", ar: "على يسار ≠ على يمين / للأمام مباشرة" },
            { fr: "en haut (de) ≠ en bas (de)", ar: "في أعلى ≠ في أسفل" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Le pronom relatif « qui » (ص 56)",
          items: [
            { fr: "Vous prenez la route qui va à Toulouse. / Je connais un monsieur qui s'appelle Noël.", ar: "الاسم الموصول qui يحل محل الفاعل (للعاقل وغير العاقل) ويربط الجملتين." },
            { fr: "Elle a acheté une table qui sera livrée demain. / C'est une église qui a été construite au XIIe siècle.", ar: "يمكن استخدام qui مع المستقبل أو المبني للمجهول في الماضي." },
            { fr: "J'ai pris le stylo qui était sur la table.", ar: "qui يسبق الفعل مباشرة دون حذف حرف i أبدًا." }
          ]
        },
        {
          dlgIdx: 2,
          title: "Passé composé + pronoms personnels directs (ص 58)",
          items: [
            { fr: "J'ai vu le film, mon mari, la voiture, Virginie... → Je l'ai vu(e). ≠ Je ne l'ai pas vu(e).", ar: "عندما يسبق المفعول به المباشر (le, la, l', les) الفعل في الماضي المركب، يتبع اسم المفعول المفعولَ به في التأنيث والجمع." },
            { fr: "Il a perdu ses clés, ses papiers... → Il les a perdu(e)s. ≠ Il ne les a pas perdu(e)s.", ar: "مع les للجمع المؤنث نضيف es (perdues)، وللمذكر الجمع نضيف s (perdus)." },
            { fr: "Vous avez mis votre stylo, votre clé... → Vous l'avez mis(e) dans votre poche. ≠ Vous ne l'avez pas mis(e)...", ar: "مثال مع mettre: mis للمذكر وmise للمؤنث عند سبق الضمير." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Dans un grand magasin (ص 54)",
          arTitle: "في المتجر الكبير",
          items: [
            { fr: "un grand magasin", ar: "متجر كبير متعدد الأقسام" },
            { fr: "un rayon", ar: "قسم (في المتجر)" },
            { fr: "l'électro-ménager", ar: "قسم الأجهزة المنزلية" },
            { fr: "la parfumerie", ar: "قسم العطور ومستحضرات التجميل" },
            { fr: "les vêtements", ar: "قسم الملابس" },
            { fr: "un escalator = un escalier mécanique", ar: "سلم كهربائي متحرك" },
            { fr: "un ascenseur", ar: "مصعد (أسانسير)" },
            { fr: "un article", ar: "سلعة / منتج" },
            { fr: "la caisse", ar: "الكاشير / الخزينة" },
            { fr: "le caissier", ar: "أمين الصندوق" },
            { fr: "la caissière", ar: "أمينة الصندوق" },
            { fr: "un vendeur", ar: "بائع" },
            { fr: "une vendeuse", ar: "بائعة" }
          ]
        },
        {
          dlgIdx: 1,
          title: "À la campagne et au village (ص 56)",
          arTitle: "في الريف والقرية",
          items: [
            { fr: "un village", ar: "قرية" },
            { fr: "une route de campagne", ar: "طريق ريفي" },
            { fr: "un chemin", ar: "درب / ممر ضيق" },
            { fr: "la mairie", ar: "مبنى البلدية" },
            { fr: "une école communale", ar: "مدرسة بلدية" },
            { fr: "une église", ar: "كنيسة" },
            { fr: "un château", ar: "قصر / قلعة" },
            { fr: "le cimetière", ar: "المقبرة" },
            { fr: "une épicerie", ar: "محل بقالة" },
            { fr: "la place du village", ar: "ساحة القرية" }
          ]
        },
        {
          dlgIdx: 2,
          title: "Vol et perte (ص 58)",
          arTitle: "السرقة والفقدان",
          items: [
            { fr: "un voleur vole un objet à quelqu'un", ar: "اللص يسرق شيئًا من شخص ما" },
            { fr: "perdre un portefeuille", ar: "يفقد محفظة نقود" },
            { fr: "un porte-monnaie", ar: "محفظة عملات صغيرة" },
            { fr: "un sac à main", ar: "حقيبة يد" },
            { fr: "faire tomber un objet", ar: "يُسقط شيئًا" },
            { fr: "aller au commissariat de police", ar: "يذهب إلى قسم الشرطة" },
            { fr: "faire une déclaration de vol", ar: "يحرر محضر سرقة" },
            { fr: "faire une déclaration de perte", ar: "يحرر محضر فقدان" },
            { fr: "On m'a volé...", ar: "سُرق مني..." },
            { fr: "J'ai perdu...", ar: "لقد فقدتُ..." }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque pratique (ص 54) : الـ « grand magasin » (مثل Galeries Lafayette أو Printemps أو Bon Marché) يقع داخل المدينة ويبيع الملابس والعطور والأثاث والقرطاسية؛ أما الـ « grande surface » (مثل Carrefour أو Auchan) فتقع خارج المدن وتبيع المواد الغذائية والرياضة والأجهزة المنزلية." },
        { dlgIdx: 1, text: "Remarque de vocabulaire (ص 56) : كلمة « chemin » تعني طريقًا صغيرًا جدًا في الريف تمر فيه السيارات بصعوبة. وتعبير « Demander son chemin » يعني طلب وصف الطريق/الاتجاهات." },
        { dlgIdx: 2, text: "Remarque grammaticale & vocabulaire (ص 58) : نقول « Je suis sorti avec des amis » (مع être) ولكن « J'ai sorti le portefeuille » (مع avoir لوجود مفعول به مباشر). وبالمثل monter/descendre. وعبارة « Je ne sais plus » تعني « نسيتُ / لم أعد أذكر » (« J'ai oublié »)." }
      ],
      activities: [
        {
          id: "u15_p55_1",
          dlgIdx: 0,
          page: 55,
          num: "1 (ص 55)",
          title: "Compréhension — الحوار 1 (المتجر الكبير): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Marius se trouve dans un grand magasin.", ar: "ماريوس موجود في متجر كبير.", answer: true, exp: "صحيح: إنه في Galeries Lafayette." },
            { q: "2. Il voudrait acheter un parapluie.", ar: "يريد شراء مظلة.", answer: false, exp: "خطأ: يبحث عن قسم القرطاسية (papeterie) وماكينة حلاقة كهربائية (rasoir électrique)." },
            { q: "3. Les rasoirs sont au deuxième étage.", ar: "ماكينات الحلاقة في الطابق الثاني.", answer: true, exp: "صحيح: البائعة قالت « C'est au deuxième étage, à gauche en sortant de l'escalator »." }
          ]
        },
        {
          id: "u15_p55_2",
          dlgIdx: 0,
          page: 55,
          num: "2 (ص 55)",
          title: "Grammaire — أجب بعكس الاتجاه أو المكان (par le contraire)",
          type: "fill",
          items: [
            { prompt: "1. Le rayon parfumerie est avant le rayon vêtements ? — Non, ___", ar: "عكس avant: بعد (après).", answers: ["il est après le rayon vêtements", "après le rayon vêtements", "c'est après le rayon vêtements"], display: "il est après le rayon vêtements." },
            { prompt: "2. Les meubles sont en bas du magasin ? — Non, ___", ar: "عكس en bas: في الأعلى (en haut).", answers: ["ils sont en haut du magasin", "en haut du magasin", "c'est en haut du magasin"], display: "ils sont en haut du magasin." },
            { prompt: "3. La parfumerie est à gauche de la place ? — Non, ___", ar: "عكس à gauche: على اليمين (à droite).", answers: ["elle est à droite de la place", "à droite de la place", "c'est à droite de la place"], display: "elle est à droite de la place." },
            { prompt: "4. L'électro-ménager est au premier étage ? — Non, ___", ar: "عكس au premier étage: في الطابق الأخير (au dernier étage).", answers: ["c'est au dernier étage", "il est au dernier étage", "au dernier étage"], display: "c'est au dernier étage." },
            { prompt: "5. La cafétéria est devant le magasin ? — Non, ___", ar: "عكس devant: خلف (derrière).", answers: ["elle est derrière le magasin", "derrière le magasin", "c'est derrière le magasin"], display: "elle est derrière le magasin." }
          ]
        },
        {
          id: "u15_p55_3",
          dlgIdx: 0,
          page: 55,
          num: "3 (ص 55)",
          title: "Vocabulaire — صح أم خطأ حول المتجر الكبير؟",
          type: "tf",
          items: [
            { q: "1. La caisse est une personne.", ar: "الـ caisse (الخزينة) هي شخص.", answer: false, exp: "خطأ: la caisse هي مكان الدفع، أما الشخص فهو le caissier / la caissière." },
            { q: "2. Un escalator n'est pas un ascenseur.", ar: "السلم الكهربائي ليس مصعدًا.", answer: true, exp: "صحيح: escalator = سلم متحرك، أما ascenseur = مصعد." },
            { q: "3. On peut acheter plusieurs articles dans un grand magasin.", ar: "يمكن شراء عدة سلع في متجر كبير.", answer: true, exp: "صحيح: به أقسام متعددة." },
            { q: "4. Il y a un seul rayon dans un grand magasin.", ar: "يوجد قسم واحد فقط في المتجر الكبير.", answer: false, exp: "خطأ: يوجد الكثير من الأقسام (ملابس، عطور، قرطاسية، أجهزة...)." },
            { q: "5. Un grand magasin se situe généralement en ville.", ar: "يقع المتجر الكبير عادةً داخل المدينة.", answer: true, exp: "صحيح: بخلاف الـ grande surface التي تقع خارج المدن." },
            { q: "6. On peut acheter des vêtements dans une grande surface.", ar: "يمكن شراء ملابس في الـ grande surface.", answer: false, exp: "خطأ حسب الكتاب (ص 54): فيها مواد غذائية ومعدات رياضية وأجهزة منزلية." },
            { q: "7. On peut demander un renseignement à un vendeur.", ar: "يمكن طلب معلومة من بائع.", answer: true, exp: "صحيح: كما فعل ماريوس." }
          ]
        },
        {
          id: "u15_p55_4",
          dlgIdx: 0,
          page: 55,
          num: "4 (ص 55)",
          title: "À vous ! — اسأل عن أقسام هذه السلع (صابون، ملابس أطفال، ماكينة قهوة، أكواب، أظرف، كيس نوم، مايوه، حذاء رياضي)",
          type: "open"
        },
        {
          id: "u15_p57_1",
          dlgIdx: 1,
          page: 57,
          num: "1 (ص 57)",
          title: "Compréhension — الحوار 2 (في الريف): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le château est tout près.", ar: "القصر قريب جدًا من هنا.", answer: false, exp: "خطأ: يجب قطع 3 أو 4 كم للوصول إلى فيلنوف ثم بضعة كيلومترات أخرى." },
            { q: "2. Le château se trouve avant Villeneuve.", ar: "القصر يقع قبل قرية فيلنوف.", answer: false, exp: "خطأ: يصلون أولًا إلى فيلنوف، ثم يمرون أمام الكنيسة ويواصلون بضعة كيلومترات." },
            { q: "3. Une grande route mène au château.", ar: "طريق رئيسي كبير يؤدي إلى القصر.", answer: false, exp: "خطأ: المارّ قال « C'est un petit chemin qui mène au château »." }
          ]
        },
        {
          id: "u15_p57_2",
          dlgIdx: 1,
          page: 57,
          num: "2 (ص 57)",
          title: "Grammaire — حوّل الجمل باستخدام « qui » مثل المثال",
          type: "fill",
          items: [
            { prompt: "1. Cette dame s'appelle Marguerite. → C'est ___", ar: "هذه سيدة اسمها مارغريت.", answers: ["une dame qui s'appelle Marguerite", "une dame qui s'appelle Marguerite."], display: "une dame qui s'appelle Marguerite." },
            { prompt: "2. Cette maison a été construite au XVIIe siècle. → C'est ___", ar: "هذا منزل بُني في القرن السابع عشر.", answers: ["une maison qui a été construite au XVIIe siècle", "une maison qui a été construite au XVIIe siècle."], display: "une maison qui a été construite au XVIIe siècle." },
            { prompt: "3. Cette route mène à la mer. → C'est ___", ar: "هذا طريق يؤدي إلى البحر.", answers: ["une route qui mène à la mer", "une route qui mène à la mer."], display: "une route qui mène à la mer." },
            { prompt: "4. Ce château reçoit beaucoup de touristes. → C'est ___", ar: "هذا قصر يستقبل الكثير من السياح.", answers: ["un château qui reçoit beaucoup de touristes", "un château qui reçoit beaucoup de touristes."], display: "un château qui reçoit beaucoup de touristes." },
            { prompt: "5. Cet homme fait beaucoup de choses. → C'est ___", ar: "هذا رجل يفعل الكثير من الأشياء.", answers: ["un homme qui fait beaucoup de choses", "un homme qui fait beaucoup de choses."], display: "un homme qui fait beaucoup de choses." },
            { prompt: "6. Cette école va ouvrir le mois prochain. → C'est ___", ar: "هذه مدرسة ستفتتح الشهر القادم.", answers: ["une école qui va ouvrir le mois prochain", "une école qui va ouvrir le mois prochain."], display: "une école qui va ouvrir le mois prochain." }
          ]
        },
        {
          id: "u15_p57_3",
          dlgIdx: 1,
          page: 57,
          num: "3 (ص 57)",
          title: "Communication — اربط لتكوين جملة كاملة (ص 57)",
          type: "mcq_group",
          items: [
            { q: "1. Vous tournez ___", ar: "تنعطفون...", options: ["à gauche.", "perdu ?", "loin."], answer: "à gauche.", exp: "tourner à gauche = ينعطف يسارًا." },
            { q: "2. Ce n'est pas ___", ar: "إنه ليس...", options: ["loin.", "dix kilomètres.", "la mairie."], answer: "loin.", exp: "Ce n'est pas loin = ليس بعيدًا." },
            { q: "3. Vous continuez ___", ar: "تواصلون السير...", options: ["tout droit.", "à un petit village.", "perdu ?"], answer: "tout droit.", exp: "continuer tout droit = يواصل للأمام مباشرة." },
            { q: "4. Vous faites ___", ar: "تقطعون مسافة...", options: ["dix kilomètres.", "la mairie.", "à gauche."], answer: "dix kilomètres.", exp: "faire dix kilomètres = يقطع 10 كم." },
            { q: "5. Vous arrivez ___", ar: "تصلون...", options: ["à un petit village.", "tout droit.", "loin."], answer: "à un petit village.", exp: "arriver à un village = يصل إلى قرية." },
            { q: "6. Vous êtes ___", ar: "هل أنتم...", options: ["perdu ?", "dix kilomètres.", "tout droit."], answer: "perdu ?", exp: "Vous êtes perdu ? = هل أنت تائه؟" },
            { q: "7. Vous passez devant ___", ar: "تمرون أمام...", options: ["la mairie.", "à gauche.", "perdu ?"], answer: "la mairie.", exp: "passer devant la mairie = يمر أمام البلدية." }
          ]
        },
        {
          id: "u15_p57_4",
          dlgIdx: 1,
          page: 57,
          num: "4 (ص 57)",
          title: "À vous ! — اشرح خط السير من Boulevard Saint-Germain إلى Musée Delacroix (Place Furstenberg)",
          type: "open"
        },
        {
          id: "u15_p59_1",
          dlgIdx: 2,
          page: 59,
          num: "1 (ص 59)",
          title: "Compréhension — الحوار 3 (الشيء المفقود): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Quentin cherche son porte-monnaie.", ar: "كونتان يبحث عن محفظة العملات المعدنية (porte-monnaie).", answer: false, exp: "خطأ: يبحث عن محفظته (son portefeuille)." },
            { q: "2. Quentin a laissé l'objet chez le fromager.", ar: "كونتان ترك المحفظة عند بائع الجبن.", answer: false, exp: "خطأ: أكد أنه دفع ثم وضعها في جيبه." },
            { q: "3. L'objet est probablement tombé par terre.", ar: "من المحتمل أن الشيء سقط على الأرض.", answer: true, exp: "صحيح: قال إنه سمع صوتًا ويظن أنها سقطت في الشارع." },
            { q: "4. Quentin doit contacter la police.", ar: "يجب على كونتان التواصل مع الشرطة.", answer: true, exp: "صحيح: أشارت عليه أديل بالذهاب لقسم الشرطة لتحرير محضر فقدان." }
          ]
        },
        {
          id: "u15_p59_2",
          dlgIdx: 2,
          page: 59,
          num: "2 (ص 59)",
          title: "Grammaire — أجب باستخدام ضمير مفعول مباشر (le, la, l', les) مع مطابقة اسم المفعول",
          type: "fill",
          items: [
            { prompt: "1. Vous avez trouvé le portefeuille ? — Oui, ___", ar: "نعم، وجدتُه.", answers: ["je l'ai trouvé", "nous l'avons trouvé"], display: "je l'ai trouvé." },
            { prompt: "2. Il a perdu son porte-monnaie ? — Non, ___", ar: "لا، لم يفقده.", answers: ["il ne l'a pas perdu"], display: "il ne l'a pas perdu." },
            { prompt: "3. Vous avez pris les papiers ? — Oui, ___", ar: "نعم، أخذتُها.", answers: ["je les ai pris", "nous les avons pris"], display: "je les ai pris." },
            { prompt: "4. Elle a contacté le commissariat ? — Oui, ___", ar: "نعم، تواصلت معه.", answers: ["elle l'a contacté"], display: "elle l'a contacté." },
            { prompt: "5. Tu as vu le sac ? — Non, ___", ar: "لا، لم أره.", answers: ["je ne l'ai pas vu"], display: "je ne l'ai pas vu." },
            { prompt: "6. Tu as trouvé mes clés ? — Oui, ___", ar: "نعم، وجدتُها (clés مؤنث جمع ← trouvées).", answers: ["je les ai trouvées"], display: "je les ai trouvées." }
          ]
        },
        {
          id: "u15_p59_3",
          dlgIdx: 2,
          page: 59,
          num: "3 (ص 59)",
          title: "Vocabulaire — اختر الكلمة الصحيحة (ص 59)",
          type: "mcq_group",
          items: [
            { q: "1. J'ai ___ mon portefeuille.", ar: "لقد فقدتُ محفظتي.", options: ["volé", "perdu"], answer: "perdu", exp: "perdre = يفقد؛ أما voler فيُقال على السارق." },
            { q: "2. Je dois faire une ___ au commissariat.", ar: "يجب أن أحرر محضرًا في قسم الشرطة.", options: ["annonce", "déclaration"], answer: "déclaration", exp: "faire une déclaration (de perte / de vol)." },
            { q: "3. Mon passeport était dans mon ___.", ar: "جواز سفري كان في حقيبتي.", options: ["porte-monnaie", "sac"], answer: "sac", exp: "الجواز يوضع في الحقيبة (sac)، وليس محفظة النقود المعدنية." },
            { q: "4. On m'a volé mon sac, je dois déclarer le ___.", ar: "سُرقت حقيبتي، يجب أن أُبلغ عن السرقة.", options: ["vol", "sac"], answer: "vol", exp: "déclarer le vol = الإبلاغ عن السرقة." },
            { q: "5. Vous avez fait ___ votre passeport.", ar: "لقد أسقطتَ جواز سفرك.", options: ["tomber", "perdre"], answer: "tomber", exp: "faire tomber = يُسقط." }
          ]
        },
        {
          id: "u15_p59_4",
          dlgIdx: 2,
          page: 59,
          num: "4 (ص 59)",
          title: "À vous ! — عبّر عن بحثك أو فقدانك لهذه الأشياء (مفاتيح، خريطة مطعم، جواز سفر، هاتف محمول، نظارة)",
          type: "open"
        }
      ],
      mission: "1) اسأل في متجر كبير عن قسم القرطاسية (ص 54). 2) اشرح لمارة كيف يصل إلى قصر بازوش في الريف (ص 56). 3) أبلغ صديقك بأنك فقدت محفظتك أو جواز سفرك (ص 58).",
      modelAnswer: "Pardon madame, je cherche le rayon papeterie, s'il vous plaît. — Nous sommes perdus : vous prenez cette route tout droit, vous passez devant l'église et vous tournez à gauche. — Où est mon portefeuille ? Je ne le trouve plus, je vais au commissariat pour faire une déclaration de perte."
    }
  };

  Object.keys(G3).forEach(function (k) {
    const idx = Number(k) - 1;
    if (window.COMM_DATA.units[idx]) {
      Object.assign(window.COMM_DATA.units[idx], G3[k]);
    }
  });
})();
