// Complete, unabridged Group 7 (Units 31–35, Book pp. 100–111) from Communication Progressive du Français A1
(function () {
  if (!window.COMM_DATA || !Array.isArray(window.COMM_DATA.units)) return;

  const G7 = {
    31: {
      fullBook: true,
      bookPages: '100–101',
      dialogues: [
        {
          title: '1. Une baby-sitter (ص 100)',
          shortTitle: 'جليسة أطفال · ص 100',
          audio: './audio/u31_d1.mp3',
          image: './img/u31_d1.jpg',
          introEnd: 11.30,
          turns: [
            {
              speaker: "Constance",
              fr: "Voilà, je cherche une jeune fille pour garder mes enfants, un bébé de 5 mois et une petite fille de 4 ans. Vous vous êtes déjà occupée d'enfants ?",
              ar: "ها أنا أبحث عن شابة لرعاية أطفالي: رضيع عمره 5 أشهر وطفلة صغيرة عمرها 4 سنوات. هل سبق لكِ الاعتناء بأطفال؟",
              clip: [11.35, 17.05]
            },
            {
              speaker: "Alix",
              fr: "Oui, bien sûr, je me suis beaucoup occupée d'enfants. D'abord, j'ai deux petits frères et une petite sœur, donc j'ai l'habitude ! J'ai beaucoup aidé ma mère !",
              ar: "نعم، بالتأكيد، اعتنيتُ كثيرًا بالأطفال. أولاً، لديّ أخوان صغيران وأخت صغيرة، لذا فأنا معتادة على ذلك! لقد ساعدتُ أمي كثيرًا!",
              clip: [17.85, 28.45]
            },
            {
              speaker: "Constance",
              fr: "Vous avez aussi travaillé pour d'autres familles ?",
              ar: "هل عملتِ أيضًا لدى عائلات أخرى؟",
              clip: [31.35, 33.65]
            },
            {
              speaker: "Alix",
              fr: "Oui, j'ai fait du baby-sitting pour une famille allemande. Il y avait trois enfants de 9 mois, 3 ans et 5 ans et demi.",
              ar: "نعم، قمتُ برعاية أطفال لعائلة ألمانية. كان هناك ثلاثة أطفال أعمارهم 9 أشهر، و3 سنوات، و5 سنوات ونصف.",
              clip: [33.85, 41.40]
            },
            {
              speaker: "Constance",
              fr: "Vous avez donc l'habitude des bébés ?",
              ar: "إذن لديكِ خبرة (عادة) مع الرضع؟",
              clip: [42.05, 44.70]
            },
            {
              speaker: "Alix",
              fr: "Oui, bien sûr. Je sais changer les couches et donner un biberon ! Et puis, je connais bien les enfants.",
              ar: "نعم، بالتأكيد. أعرف كيف أغيّر الحفاضات وأعطي زجاجة الرضاعة! ثم إنني أعرف الأطفال جيدًا.",
              clip: [45.15, 49.15]
            },
            {
              speaker: "Constance",
              fr: "Vous êtes libre à quel moment ?",
              ar: "في أي وقت تكونين متفرغة؟",
              clip: [51.65, 53.45]
            },
            {
              speaker: "Alix",
              fr: "Je suis libre tous les soirs sauf le jeudi soir, parce que j'ai un cours. Je suis disponible aussi le week-end, si vous me prévenez quelques jours à l'avance.",
              ar: "أنا متفرغة كل مساء ما عدا مساء الخميس، لأن لديّ حصة دراسية. وأنا متاحة أيضًا في عطلة نهاية الأسبوع، إذا أبلغتِني قبلها ببضعة أيام.",
              clip: [53.75, 61.10]
            }
          ]
        }
      ],
      cards: [
        ["Vous vous êtes déjà occupée d'enfants ?", "هل سبق لكِ الاعتناء بأطفال؟"],
        ["J'ai l'habitude des enfants.", "أنا معتاد على الأطفال."],
        ["J'ai déjà fait du baby-sitting.", "سبق أن عملتُ في رعاية الأطفال."],
        ["Je sais changer les couches.", "أعرف كيف أغيّر الحفاضات."],
        ["Je sais donner un biberon.", "أعرف كيف أعطي زجاجة الرضاعة."],
        ["Je connais bien les enfants.", "أعرف الأطفال جيدًا."],
        ["Je suis libre tous les soirs.", "أنا متفرغ كل مساء."],
        ["Je suis disponible le week-end.", "أنا متاح في عطلة نهاية الأسبوع."],
        ["Vous avez déjà une expérience professionnelle ?", "هل لديك بالفعل خبرة مهنية؟"],
        ["Je sais conduire.", "أعرف القيادة."],
        ["Je connais un petit restaurant agréable.", "أعرف مطعمًا صغيرًا لطيفًا."],
        ["Il faut prévenir quelques jours à l'avance.", "يجب الإبلاغ قبلها ببضعة أيام."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Vous avez déjà une expérience professionnelle ? — Oui, j'ai de l'expérience...", ar: "هل لديك خبرة مهنية من قبل؟ — نعم، لديّ خبرة..." },
        { dlgIdx: 0, fr: "Vous savez... ? — Oui, je sais bien...", ar: "هل تعرف كيف...؟ — نعم، أعرف جيدًا..." },
        { dlgIdx: 0, fr: "Vous vous êtes déjà occupé(e) de... ? — Oui, je me suis occupé(e) de...", ar: "هل سبق لك أن تولّيت/اعتنيت بـ...؟ — نعم، لقد اعتنيت بـ..." },
        { dlgIdx: 0, fr: "Vous avez l'habitude de... ? — Oui, j'ai l'habitude de... / Non, je n'ai pas l'habitude de...", ar: "هل أنت معتاد على...؟ — نعم، أنا معتاد على... / لا، لست معتادًا على..." },
        { dlgIdx: 0, fr: "Vous connaissez... ? — Oui, je connais... / Non, je ne connais pas...", ar: "هل تعرف...؟ — نعم، أعرف... / لا، لا أعرف..." },
        { dlgIdx: 0, fr: "Vous êtes disponible ? — Oui, je suis libre = disponible.", ar: "هل أنت متاح؟ — نعم، أنا متفرغ = متاح." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "« savoir » / « connaître » (ص 100)",
          items: [
            { fr: "« savoir » + infinitif : Je sais conduire. / Il ne sait pas nager.", ar: "يُستخدم savoir + المصدر للتعبير عن معرفة مهارة أو كيفية فعل شيء: أعرف القيادة / لا يعرف السباحة." },
            { fr: "« savoir » + « qui/quand/comment... » : Je sais qui viendra à la fête. / Elle ne sait pas où il habite.", ar: "يُستخدم savoir قبل أدوات الاستفهام والربط لمعرفة معلومة أو حقيقة: أعرف مَن سيأتي / لا تعرف أين يسكن." },
            { fr: "« connaître » une personne, un lieu... : Je connais un petit restaurant agréable. / Il connaît François.", ar: "يُستخدم connaître + اسم فقط للدلالة على معرفة شخص أو مكان أو شيء: أعرف مطعمًا لطيفًا / يعرف فرانسوا." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "S'occuper d'un enfant (ص 100)",
          arTitle: "رعاية الأطفال",
          items: [
            { fr: "un bébé", ar: "طفل رضيع" },
            { fr: "s'occuper d'un enfant en bas âge", ar: "الاعتناء بطفل في سن صغيرة" },
            { fr: "changer les couches du bébé", ar: "تغيير حفاضات الرضيع" },
            { fr: "donner le biberon à un bébé", ar: "إعطاء زجاجة الرضاعة للرضيع" },
            { fr: "donner à manger à un enfant", ar: "إطعام طفل" },
            { fr: "donner un bain à un enfant", ar: "تحميم طفل" },
            { fr: "mettre un enfant au lit", ar: "وضع طفل في السرير (للنوم)" },
            { fr: "raconter une histoire à un enfant", ar: "حكي قصة لطفل" },
            { fr: "chanter une chanson", ar: "غناء أغنية" }
          ]
        }
      ],
      activities: [
        {
          id: "u31_p101_1",
          dlgIdx: 0,
          page: 101,
          num: "1 (ص 101)",
          title: "Compréhension — الحوار 1: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Constance n'est pas fille unique.", ar: "كونستانس ليست الابنة الوحيدة (لديها إخوة).", answer: false, exp: "خطأ: أليكس (المتقدمة للعمل) هي من لديها أخوان صغيران وأخت صغيرة، أما كونستانس فهي الأم التي تبحث عن جليسة أطفال." },
            { q: "2. Elle a de l'expérience avec les enfants.", ar: "لديها خبرة مع الأطفال.", answer: true, exp: "صحيح: أليكس اعتنت بإخوتها الصغار وعملت أيضًا جليسة أطفال لعائلة ألمانية." },
            { q: "3. Elle n'est pas libre le soir.", ar: "هي غير متفرغة في المساء.", answer: false, exp: "خطأ: هي متفرغة كل مساء ما عدا مساء الخميس." }
          ]
        },
        {
          id: "u31_p101_2",
          dlgIdx: 0,
          page: 101,
          num: "2 (ص 101)",
          title: "Grammaire — أكمل بـ « savoir » أو « connaître » في المضارع",
          type: "fill",
          items: [
            { prompt: "1. Tu ___ où habite Noëlle ?", ar: "هل تعرف أين تسكن نويل؟ (معرفة معلومة + où)", answers: ["sais"], display: "sais" },
            { prompt: "2. Oui, mais je ne ___ pas son adresse.", ar: "نعم، لكني لا أعرف عنوانها. (معرفة اسم/شيء)", answers: ["connais"], display: "connais" },
            { prompt: "3. Léon ___ utiliser cette machine ?", ar: "هل يعرف ليون استخدام هذه الآلة؟ (فعل في المصدر)", answers: ["sait"], display: "sait" },
            { prompt: "4. Je ne ___ pas faire cet exercice !", ar: "لا أعرف كيف أحل هذا التمرين! (فعل في المصدر)", answers: ["sais"], display: "sais" },
            { prompt: "5. Ils ___ bien l'Allemagne ?", ar: "هل يعرفون ألمانيا جيدًا؟ (معرفة مكان)", answers: ["connaissent"], display: "connaissent" },
            { prompt: "6. Je ne ___ pas si elle sera là.", ar: "لا أعرف إن كانت ستكون هناك. (معرفة معلومة + si)", answers: ["sais"], display: "sais" },
            { prompt: "7. Vous ___ le château de Chantilly ?", ar: "هل تعرفون قصر شانتيي؟ (معرفة مكان)", answers: ["connaissez"], display: "connaissez" }
          ]
        },
        {
          id: "u31_p101_3",
          dlgIdx: 0,
          page: 101,
          num: "3 (ص 101)",
          title: "Vocabulaire — اربط لتكوين جملة كاملة",
          type: "mcq_group",
          items: [
            { q: "1. Il faut que je change ___", ar: "يجب أن أغيّر ___", options: ["la couche du bébé.", "les enfants au lit.", "un biberon ?", "bien des enfants."], answer: "la couche du bébé.", exp: "changer la couche du bébé = تغيير حفاضة الرضيع." },
            { q: "2. C'est l'heure de mettre ___", ar: "حان وقت وضع ___", options: ["les enfants au lit.", "donner un bain à un bébé.", "je lui raconte une histoire.", "la couche du bébé."], answer: "les enfants au lit.", exp: "mettre les enfants au lit = وضع الأطفال في السرير." },
            { q: "3. Tu peux lui donner ___", ar: "هل يمكنك أن تعطيه ___", options: ["un biberon ?", "la couche du bébé.", "bien des enfants.", "les enfants au lit."], answer: "un biberon ?", exp: "donner un biberon = إعطاء زجاجة الرضاعة." },
            { q: "4. Elle s'occupe ___", ar: "هي تعتني ___", options: ["bien des enfants.", "un biberon ?", "je lui raconte une histoire.", "donner un bain à un bébé."], answer: "bien des enfants.", exp: "s'occuper bien des enfants = الاعتناء جيدًا بالأطفال." },
            { q: "5. Mon fils adore que ___", ar: "ابني يحب جدًا أن ___", options: ["je lui raconte une histoire.", "la couche du bébé.", "donner un bain à un bébé.", "les enfants au lit."], answer: "je lui raconte une histoire.", exp: "raconter une histoire = حكي قصة." },
            { q: "6. J'ai l'habitude de ___", ar: "أنا معتاد على ___", options: ["donner un bain à un bébé.", "je lui raconte une histoire.", "bien des enfants.", "la couche du bébé."], answer: "donner un bain à un bébé.", exp: "j'ai l'habitude de + infinitif = معتاد على تحميم رضيع." }
          ]
        },
        {
          id: "u31_p101_4",
          dlgIdx: 0,
          page: 101,
          num: "4 (ص 101)",
          title: "Communication — كوّن سؤالاً مناسبًا للإجابة",
          type: "fill",
          items: [
            { prompt: "1. ___ ? — Oui, je sais m'occuper d'un bébé.", ar: "اسأل: هل تعرفين كيف تعتنين برضيع؟", answers: ["Vous savez vous occuper d'un bébé", "Savez-vous vous occuper d'un bébé", "Est-ce que vous savez vous occuper d'un bébé", "Tu sais t'occuper d'un bébé"], display: "Vous savez vous occuper d'un bébé ?" },
            { prompt: "2. ___ ? — Oui, j'ai l'habitude des enfants en bas âge.", ar: "اسأل: هل لديكِ خبرة/عادة مع الأطفال الصغار؟", answers: ["Vous avez l'habitude des enfants en bas âge", "Avez-vous l'habitude des enfants en bas âge", "Est-ce que vous avez l'habitude des enfants en bas âge", "Tu as l'habitude des enfants en bas âge"], display: "Vous avez l'habitude des enfants en bas âge ?" },
            { prompt: "3. ___ ? — Oui, j'ai beaucoup d'expérience.", ar: "اسأل: هل لديكِ خبرة؟", answers: ["Vous avez de l'expérience", "Vous avez beaucoup d'expérience", "Avez-vous de l'expérience", "Est-ce que vous avez de l'expérience", "Vous avez déjà une expérience professionnelle"], display: "Vous avez de l'expérience ?" },
            { prompt: "4. ___ ? — Oui, je connais des chansons pour les enfants.", ar: "اسأل: هل تعرفين أغاني للأطفال؟", answers: ["Vous connaissez des chansons pour les enfants", "Connaissez-vous des chansons pour les enfants", "Est-ce que vous connaissez des chansons pour les enfants", "Tu connais des chansons pour les enfants"], display: "Vous connaissez des chansons pour les enfants ?" },
            { prompt: "5. ___ ? — Oui, je me suis déjà occupé de jeunes enfants.", ar: "اسأل: هل سبق لك أن اعتنيت بأطفال صغار؟", answers: ["Vous vous êtes déjà occupé de jeunes enfants", "Vous vous êtes déjà occupée de jeunes enfants", "Est-ce que vous vous êtes déjà occupé de jeunes enfants", "Tu t'es déjà occupé de jeunes enfants"], display: "Vous vous êtes déjà occupé(e) de jeunes enfants ?" }
          ]
        },
        {
          id: "u31_p101_5",
          dlgIdx: 0,
          page: 101,
          num: "5 (ص 101)",
          title: "À vous ! — تحدّث عن خبرتك المهنية وما تجيد فعله وما تعرفه جيدًا",
          type: "open"
        }
      ],
      mission: "تحدّث عن خبرتك في العمل أو رعاية الأطفال: اذكر شيئًا تجيد فعله بـ (Je sais...)، ومكانًا أو مجالاً تعرفه جيدًا بـ (Je connais...)، ومتى تكون متاحًا.",
      modelAnswer: "J'ai déjà de l'expérience : je me suis occupé de jeunes enfants et j'ai travaillé dans une école. Je sais raconter des histoires et organiser des activités. Je connais bien la ville et je suis disponible tous les soirs et le week-end."
    },

    32: {
      fullBook: true,
      bookPages: '102–103',
      dialogues: [
        {
          title: '1. Entre collègues (ص 102)',
          shortTitle: 'بين الزملاء · ص 102',
          audio: './audio/u32_d1.mp3',
          image: './img/u32_d1.jpg',
          introEnd: 11.30,
          turns: [
            {
              speaker: "Xavier",
              fr: "Qu'est-ce que tu penses de ce projet ?",
              ar: "ما رأيك في هذا المشروع؟",
              clip: [11.35, 12.85]
            },
            {
              speaker: "Jérémie",
              fr: "Moi, je trouve que c'est intéressant, et toi ?",
              ar: "أنا أجد أنه مثير للاهتمام، وأنت؟",
              clip: [13.45, 15.65]
            },
            {
              speaker: "Xavier",
              fr: "À mon avis, le projet va coûter trop cher ! Nous n'avons pas les moyens d'organiser cette conférence. En plus, je crois que nous venons de dépenser beaucoup d'argent, récemment... Tiens, Marie-Claude, j'aimerais avoir ton opinion sur la question.",
              ar: "في رأيي، المشروع سيكلف غاليًا جدًا! ليست لدينا الإمكانيات لتنظيم هذا المؤتمر. وبالإضافة إلى ذلك، أعتقد أننا أنفقنا للتو الكثير من المال مؤخرًا... على فكرة، ماري-كلود، أودّ أن أعرف رأيكِ في المسألة.",
              clip: [16.80, 32.05]
            },
            {
              speaker: "Marie-Claude",
              fr: "Je pense que le projet est intéressant, mais ce n'est pas le bon moment, en effet.",
              ar: "أظن أن المشروع مثير للاهتمام، لكنه ليس الوقت المناسب بالفعل.",
              clip: [35.35, 40.75]
            },
            {
              speaker: "Paul",
              fr: "Moi, je suis contre ce projet, c'est ridicule de le lancer maintenant !",
              ar: "أنا ضد هذا المشروع، من السخيف إطلاقه الآن!",
              clip: [41.20, 44.95]
            },
            {
              speaker: "Hélène",
              fr: "Tiens, je viens de recevoir un courriel de François qui me parle de ce projet. Il est pour, apparemment !",
              ar: "بالمناسبة، لقد استلمتُ للتو بريدًا إلكترونيًا من فرانسوا يحدثني فيه عن هذا المشروع. يبدو أنه مؤيد له!",
              clip: [47.95, 52.85]
            }
          ]
        }
      ],
      cards: [
        ["Qu'est-ce que tu penses de ce projet ?", "ما رأيك في هذا المشروع؟"],
        ["Que pensez-vous de ce projet ?", "ما رأي حضرتك في هذا المشروع؟"],
        ["J'aimerais avoir ton opinion sur la question.", "أودّ معرفة رأيك في هذه المسألة."],
        ["À mon avis, ça va coûter trop cher.", "في رأيي، سيكلف هذا غاليًا جدًا."],
        ["Je trouve que c'est intéressant.", "أجد أنه مثير للاهتمام."],
        ["Je pense que c'est une bonne idée.", "أظن أنها فكرة جيدة."],
        ["Je suis pour ce projet.", "أنا مؤيد لهذا المشروع."],
        ["Moi, je suis contre ce projet.", "أنا ضد هذا المشروع."],
        ["Ce n'est pas le bon moment, en effet.", "ليس هذا هو الوقت المناسب، بالفعل."],
        ["C'est ridicule de le lancer maintenant !", "من السخيف إطلاقه الآن!"],
        ["Je viens de recevoir un courriel.", "لقد استلمتُ للتو رسالة إلكترونية."],
        ["Nous n'avons pas les moyens d'organiser cette conférence.", "ليست لدينا الإمكانيات لتنظيم هذا المؤتمر."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Qu'est-ce que tu penses de... ? Que pensez-vous de... ?", ar: "ما رأيك في...؟ / ما رأيكم في...؟" },
        { dlgIdx: 0, fr: "J'aimerais connaître = avoir ton/votre opinion. Quelle est ton/votre opinion ?", ar: "أودّ معرفة رأيك/رأيكم. ما هو رأيك/رأيكم؟" },
        { dlgIdx: 0, fr: "Je suis pour ≠ je suis contre.", ar: "أنا مؤيد ≠ أنا معارض (ضد)." },
        { dlgIdx: 0, fr: "Je pense que... — Je crois que... — Je trouve que...", ar: "أظن أن... — أعتقد أن... — أجد أن..." },
        { dlgIdx: 0, fr: "À mon avis,...", ar: "في رأيي،..." },
        { dlgIdx: 0, fr: "C'est une bonne ≠ mauvaise idée.", ar: "إنها فكرة جيدة ≠ سيئة." },
        { dlgIdx: 0, fr: "C'est le bon ≠ mauvais moment pour...", ar: "هذا هو الوقت المناسب ≠ غير المناسب لـ..." },
        { dlgIdx: 0, fr: "En effet,... / C'est ridicule de...", ar: "بالفعل،... / من السخيف أن..." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le passé récent (ص 102)",
          items: [
            { fr: "Verbe « venir » au présent, suivi de « de » + infinitif", ar: "الماضي القريب يُصاغ بتصريف فعل venir في المضارع + حرف الجر de + الفعل في المصدر." },
            { fr: "Je viens d'arriver.", ar: "لقد وصلتُ للتو." },
            { fr: "Nous venons de téléphoner au client.", ar: "لقد اتصلنا للتو بالعميل." },
            { fr: "Ils viennent de recevoir un fax.", ar: "لقد استلموا للتو فاكسًا." },
            { fr: "Je viens de m'occuper de...", ar: "لقد اهتممتُ/تولّيتُ للتو..." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "L'entreprise et le budget (ص 102)",
          arTitle: "الشركة والميزانية",
          items: [
            { fr: "un budget", ar: "ميزانية" },
            { fr: "les finances d'une entreprise", ar: "الشؤون المالية لشركة" },
            { fr: "dépenser de l'argent", ar: "ينفق مالاً" },
            { fr: "économiser", ar: "يدّخر / يوفّر" },
            { fr: "avoir les moyens de...", ar: "يمتلك الإمكانيات المادية لـ..." },
            { fr: "le directeur financier", ar: "المدير المالي" },
            { fr: "lancer un projet", ar: "يُطلق مشروعًا" },
            { fr: "organiser un séminaire", ar: "ينظم ندوة" },
            { fr: "organiser une conférence", ar: "ينظم مؤتمرًا" },
            { fr: "organiser une réunion", ar: "ينظم اجتماعًا" }
          ]
        }
      ],
      activities: [
        {
          id: "u32_p103_1",
          dlgIdx: 0,
          page: 103,
          num: "1 (ص 103)",
          title: "Compréhension — الحوار 1: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Xavier est contre ce projet.", ar: "زافييه ضد هذا المشروع.", answer: true, exp: "صحيح: قال إنه سيكلف غاليًا جدًا وليست لديهم الإمكانيات لتنظيم المؤتمر." },
            { q: "2. Marie-Claude est d'accord pour faire ce projet, mais à un autre moment.", ar: "ماري-كلود موافقة على تنفيذ المشروع، لكن في وقت آخر.", answer: true, exp: "صحيح: قالت إن المشروع مثير للاهتمام لكنه ليس الوقت المناسب بالفعل." },
            { q: "3. Hélène vient de parler avec François.", ar: "إيلين تحدثت للتو مع فرانسوا.", answer: false, exp: "خطأ: استلمت للتو بريدًا إلكترونيًا (courriel) من فرانسوا، ولم تتحدث معه شفهيًا." }
          ]
        },
        {
          id: "u32_p103_2",
          dlgIdx: 0,
          page: 103,
          num: "2 (ص 103)",
          title: "Grammaire — حوّل الجمل التالية إلى الماضي القريب (passé récent)",
          type: "fill",
          items: [
            { prompt: "1. Il a réservé. → ___", ar: "لقد حجز للتو.", answers: ["Il vient de réserver.", "Il vient de réserver"], display: "Il vient de réserver." },
            { prompt: "2. Elle est partie. → ___", ar: "لقد رحلت للتو.", answers: ["Elle vient de partir.", "Elle vient de partir"], display: "Elle vient de partir." },
            { prompt: "3. J'ai reçu une lettre. → ___", ar: "لقد استلمتُ للتو خطابًا.", answers: ["Je viens de recevoir une lettre.", "Je viens de recevoir une lettre"], display: "Je viens de recevoir une lettre." },
            { prompt: "4. Il s'est occupé de cette question. → ___", ar: "لقد اهتم للتو بهذه المسألة.", answers: ["Il vient de s'occuper de cette question.", "Il vient de s'occuper de cette question"], display: "Il vient de s'occuper de cette question." },
            { prompt: "5. Ils sont arrivés. → ___", ar: "لقد وصلوا للتو.", answers: ["Ils viennent d'arriver.", "Ils viennent d'arriver"], display: "Ils viennent d'arriver." },
            { prompt: "6. Tu as dit le contraire ! → ___", ar: "لقد قلتَ العكس للتو!", answers: ["Tu viens de dire le contraire !", "Tu viens de dire le contraire!", "Tu viens de dire le contraire"], display: "Tu viens de dire le contraire !" },
            { prompt: "7. Ils ont eu une réunion. → ___", ar: "لقد عقدوا اجتماعًا للتو.", answers: ["Ils viennent d'avoir une réunion.", "Ils viennent d'avoir une réunion"], display: "Ils viennent d'avoir une réunion." },
            { prompt: "8. Nous avons acheté une maison. → ___", ar: "لقد اشترينا بيتًا للتو.", answers: ["Nous venons d'acheter une maison.", "Nous venons d'acheter une maison"], display: "Nous venons d'acheter une maison." },
            { prompt: "9. Vous avez payé ? → ___", ar: "هل دفعتم للتو؟", answers: ["Vous venez de payer ?", "Vous venez de payer?", "Vous venez de payer"], display: "Vous venez de payer ?" },
            { prompt: "10. Je me suis levé. → ___", ar: "لقد نهضتُ للتو.", answers: ["Je viens de me lever.", "Je viens de me lever"], display: "Je viens de me lever." }
          ]
        },
        {
          id: "u32_p103_3",
          dlgIdx: 0,
          page: 103,
          num: "3 (ص 103)",
          title: "Vocabulaire — اختر الكلمة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "1. Nous allons ___ une conférence.", ar: "سنقوم بتنظيم مؤتمر.", options: ["organiser", "dépenser"], answer: "organiser", exp: "organiser une conférence = تنظيم مؤتمر." },
            { q: "2. Je n'ai pas les ___ de partir.", ar: "ليست لديّ الإمكانيات للسفر.", options: ["moyens", "finances"], answer: "moyens", exp: "avoir les moyens de = يمتلك الإمكانيات لـ." },
            { q: "3. En ce moment, nous devons ___ de l'argent.", ar: "في الوقت الحالي، يجب أن ندّخر المال.", options: ["organiser", "économiser"], answer: "économiser", exp: "économiser de l'argent = ادّخار/توفير المال." },
            { q: "4. Il s'occupe des ___ de l'entreprise.", ar: "هو يتولى الشؤون المالية للشركة.", options: ["moyens", "finances"], answer: "finances", exp: "les finances de l'entreprise = مالية الشركة." },
            { q: "5. Ils doivent organiser une ___.", ar: "يجب عليهم تنظيم مؤتمر.", options: ["conférence", "entreprise"], answer: "conférence", exp: "organiser une conférence / réunion / séminaire." }
          ]
        },
        {
          id: "u32_p103_4",
          dlgIdx: 0,
          page: 103,
          num: "4 (ص 103)",
          title: "Communication — أكمل تعبيرات الرأي",
          type: "fill",
          items: [
            { prompt: "1. J'aimerais ___ votre opinion.", ar: "أودّ أن أعرف/أحصل على رأيكم.", answers: ["connaître", "avoir"], display: "avoir / connaître" },
            { prompt: "2. À mon ___, ce n'est pas possible.", ar: "في رأيي، هذا غير ممكن.", answers: ["avis"], display: "avis" },
            { prompt: "3. Qu'est-ce que tu ___ de ce film ?", ar: "ما رأيك في هذا الفيلم؟", answers: ["penses"], display: "penses" },
            { prompt: "4. Je ___ que c'est un bon film.", ar: "أعتقد / أظن / أجد أنه فيلم جيد.", answers: ["pense", "crois", "trouve"], display: "pense / crois / trouve" },
            { prompt: "5. C'est une mauvaise ___ de partir maintenant.", ar: "إنها فكرة سيئة أن نغادر الآن.", answers: ["idée"], display: "idée" },
            { prompt: "6. Quelle est l'___ de Xavier ?", ar: "ما هو رأي زافييه؟", answers: ["opinion"], display: "opinion" }
          ]
        },
        {
          id: "u32_p103_5",
          dlgIdx: 0,
          page: 103,
          num: "5 (ص 103)",
          title: "À vous ! — حوار مع أصدقاء لطلب وإبداء الرأي حول مشروع مشترك",
          type: "open"
        }
      ],
      mission: "اسأل زميلك عن رأيه في مشروع أو نشاط مشترك، ثم عبّر عن رأيك الشخصي (مؤيد أو معارض) مستخدمًا passé récent لذكر شيء حدث للتو.",
      modelAnswer: "Qu'est-ce que tu penses de ce projet ? À mon avis, c'est une bonne idée, mais nous venons de dépenser beaucoup d'argent. Je pense que ce n'est pas le bon moment."
    },

    33: {
      fullBook: true,
      bookPages: '104–105',
      dialogues: [
        {
          title: "1. Une fête d'anniversaire (ص 104)",
          shortTitle: 'حفل عيد ميلاد · ص 104',
          audio: './audio/u33_d1.mp3',
          image: './img/u33_d1.jpg',
          introEnd: 11.10,
          turns: [
            {
              speaker: "Alain",
              fr: "Jane ! Ça alors ! Ce n'est pas possible, tu es venue !",
              ar: "جين! يا للعجب! هذا غير معقول، لقد جئتِ!",
              clip: [11.15, 16.00]
            },
            {
              speaker: "Jane",
              fr: "Eh oui, c'est ton anniversaire aujourd'hui, non ?",
              ar: "إيه نعم، إنه عيد ميلادك اليوم، أليس كذلك؟",
              clip: [16.15, 19.35]
            },
            {
              speaker: "Alain",
              fr: "Oui, bien sûr ! Quelle bonne surprise ! Mais comment tu as su que j'organisais une fête ce soir ?",
              ar: "نعم، بالتأكيد! يا لها من مفاجأة سارة! لكن كيف عرفتِ أنني أنظم حفلاً هذا المساء؟",
              clip: [19.45, 26.10]
            },
            {
              speaker: "Jane",
              fr: "Ah... j'ai mes petits secrets... Non, en fait, j'ai téléphoné à Philippe, et nous avons tout décidé ensemble.",
              ar: "آه... لديّ أسراري الصغيرة... لا، في الحقيقة، اتصلتُ بفيليب، وقررنا كل شيء معًا.",
              clip: [26.45, 34.25]
            },
            {
              speaker: "Alain",
              fr: "C'est un magnifique cadeau de te voir. Je suis encore stupéfait. Tu m'avais dit que tu étais en voyage, en mai...",
              ar: "إنها هدية رائعة أن أراكِ. ما زلتُ مذهولاً. كنتِ قد قلتِ لي إنكِ في سفر في شهر مايو...",
              clip: [37.00, 43.05]
            },
            {
              speaker: "Jane",
              fr: "Eh oui, je voulais te faire la surprise...",
              ar: "إيه نعم، أردتُ أن أفعل لك المفاجأة...",
              clip: [43.40, 47.70]
            },
            {
              speaker: "Alain",
              fr: "Eh bien, champagne !",
              ar: "حسنًا إذن، فلنحتفل (شامبانيا)!",
              clip: [47.85, 48.60]
            }
          ]
        }
      ],
      cards: [
        ["Ça alors ! Tu es venue !", "يا للعجب! لقد جئتِ!"],
        ["Ce n'est pas possible !", "هذا غير معقول!"],
        ["Quelle bonne surprise !", "يا لها من مفاجأة سارة!"],
        ["Je suis encore stupéfait !", "ما زلتُ مذهولاً!"],
        ["Je suis surpris !", "أنا متفاجئ!"],
        ["Je suis étonné(e).", "أنا مندهش(ة)."],
        ["Cela m'étonne !", "هذا يدهشني!"],
        ["Ce n'est pas vrai !", "هذا غير حقيقي (لا أصدق)!"],
        ["Incroyable !", "لا يُصدق!"],
        ["Bon anniversaire !", "عيد ميلاد سعيد!"],
        ["C'est un magnifique cadeau de te voir.", "رؤيتكِ هدية رائعة."],
        ["Je voulais te faire la surprise.", "أردتُ أن أفعل لك المفاجأة."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je suis surpris ! Je suis étonné(e).", ar: "أنا متفاجئ! أنا مندهش(ة)." },
        { dlgIdx: 0, fr: "Cela m'étonne !", ar: "هذا يدهشني!" },
        { dlgIdx: 0, fr: "Je suis stupéfait(e) !", ar: "أنا مذهول(ة) تمامًا!" },
        { dlgIdx: 0, fr: "Quelle (bonne ≠ mauvaise) surprise !", ar: "يا لها من مفاجأة (سارة ≠ سيئة)!" },
        { dlgIdx: 0, fr: "Ça alors !", ar: "يا للعجب / معقولة!" },
        { dlgIdx: 0, fr: "Ce n'est pas vrai !", ar: "مستحيل / هذا غير حقيقي!" },
        { dlgIdx: 0, fr: "Ce n'est pas possible !", ar: "هذا غير معقول!" },
        { dlgIdx: 0, fr: "Incroyable !", ar: "لا يُصدق!" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "La nominalisation (ص 104)",
          items: [
            { fr: "venir → la venue / partir → le départ", ar: "التحويل من الفعل إلى الاسم: يأتي ← المجيء / يرحل ← الرحيل." },
            { fr: "sortir → la sortie / entrer → l'entrée", ar: "يخرج ← الخروج (المخرج) / يدخل ← الدخول (المدخل)." },
            { fr: "développer → le développement / décider → la décision", ar: "يطوّر ← التطور / يقرر ← القرار." },
            { fr: "fêter → la fête / exprimer → l'expression", ar: "يحتفل ← الحفلة (العيد) / يعبّر ← التعبير." },
            { fr: "surprendre → la surprise / voyager → le voyage", ar: "يفاجئ ← المفاجأة / يسافر ← السفر (الرحلة)." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Fêter un anniversaire (ص 104)",
          arTitle: "الاحتفال بعيد الميلاد",
          items: [
            { fr: "fêter son anniversaire", ar: "يحتفل بعيد ميلاده" },
            { fr: "C'est mon 30e anniversaire.", ar: "هذا عيد ميلادي الثلاثون." },
            { fr: "un gâteau d'anniversaire", ar: "كعكة عيد الميلاد" },
            { fr: "souffler les bougies", ar: "ينفخ الشموع" },
            { fr: "faire un cadeau à quelqu'un", ar: "يُهدي هدية لشخص" },
            { fr: "recevoir un cadeau", ar: "يتلقى هدية" },
            { fr: "ouvrir les paquets", ar: "يفتح علب الهدايا" },
            { fr: "ouvrir une bouteille de champagne", ar: "يفتح زجاجة شامبانيا" },
            { fr: "faire une surprise à quelqu'un", ar: "يفاجئ شخصًا" },
            { fr: "« Bon anniversaire ! »", ar: "«عيد ميلاد سعيد!»" }
          ]
        }
      ],
      activities: [
        {
          id: "u33_p105_1",
          dlgIdx: 0,
          page: 105,
          num: "1 (ص 105)",
          title: "Compréhension — الحوار 1: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Jane ne savait pas qu'il y avait une fête ce soir.", ar: "جين لم تكن تعلم بوجود حفلة هذا المساء.", answer: false, exp: "خطأ: هي اتصلت بفيليب وقررا كل شيء معًا." },
            { q: "2. Alain est très content de voir Jane.", ar: "ألان سعيد جدًا برؤية جين.", answer: true, exp: "صحيح: قال لها « C'est un magnifique cadeau de te voir »." },
            { q: "3. C'est une surprise pour Jane.", ar: "إنها مفاجأة بالنسبة لجين.", answer: false, exp: "خطأ: المفاجأة لألان، لأن جين هي من خططت للمجيء ومفاجأته." }
          ]
        },
        {
          id: "u33_p105_2",
          dlgIdx: 0,
          page: 105,
          num: "2 (ص 105)",
          title: "Grammaire — أكمل بالاسم المقابل للفعل المذكور",
          type: "fill",
          items: [
            { prompt: "1. Il arrive demain, mais il ne m'a pas dit l'heure de son ___.", ar: "سيصل غدًا، لكنه لم يخبرني بموعد وصوله (arriver ← ___).", answers: ["arrivée"], display: "arrivée" },
            { prompt: "2. Elle décide tout, elle prend toutes les ___.", ar: "هي تقرر كل شيء، تتخذ كل القرارات (décider ← ___، جمع).", answers: ["décisions"], display: "décisions" },
            { prompt: "3. Je voudrais sortir du magasin, je cherche la ___.", ar: "أريد الخروج من المتجر، أبحث عن المخرج (sortir ← ___).", answers: ["sortie"], display: "sortie" },
            { prompt: "4. Le train va partir bientôt. À quelle heure est le ___ ?", ar: "القطار سيغادر قريبًا. في أي ساعة المغادرة (partir ← ___)؟", answers: ["départ"], display: "départ" },
            { prompt: "5. Cette entreprise se développe. Son ___ est remarquable.", ar: "هذه الشركة تتطور. تطورها لافت للنظر (développer ← ___).", answers: ["développement"], display: "développement" }
          ]
        },
        {
          id: "u33_p105_3",
          dlgIdx: 0,
          page: 105,
          num: "3 (ص 105)",
          title: "Vocabulaire — ماذا يحدث في الصورتين؟ (ص 105)",
          type: "mcq_group",
          items: [
            {
              q: "1. Dessin 1 (ص 105) : Un garçon devant un gâteau d'anniversaire avec des bougies.",
              ar: "الرسم 1: فتى أمام كعكة عيد ميلاد بها شموع — ماذا يفعل؟",
              options: [
                "Il souffle les bougies de son gâteau d'anniversaire.",
                "Il ouvre une bouteille de champagne.",
                "Il téléphoné à Philippe."
              ],
              answer: "Il souffle les bougies de son gâteau d'anniversaire.",
              exp: "في الرسم الأول ينفخ الشموع على كعكة عيد الميلاد (souffler les bougies)."
            },
            {
              q: "2. Dessin 2 (ص 105) : Une femme avec des paquets et un homme avec une bouteille.",
              ar: "الرسم 2: امرأة مع علب هدايا ورجل مع زجاجة — ماذا يفعلان؟",
              options: [
                "Elle ouvre ses cadeaux et il ouvre une bouteille de champagne.",
                "Elle souffle les bougies et il prépare le repas.",
                "Elle cherche la sortie du magasin."
              ],
              answer: "Elle ouvre ses cadeaux et il ouvre une bouteille de champagne.",
              exp: "في الرسم الثاني تفتح المرأة الهدايا (ouvrir les paquets / cadeaux) ويفتح الرجل زجاجة شامبانيا."
            }
          ]
        },
        {
          id: "u33_p105_4",
          dlgIdx: 0,
          page: 105,
          num: "4 (ص 105)",
          title: "Communication — أكمل بتعبير عن المفاجأة (مع تنويع التعبيرات)",
          type: "fill",
          items: [
            { prompt: "1. Natacha vient à la fête ! ___ !", ar: "ناتاشا قادمة إلى الحفلة! (عبّر عن مفاجأة سارة)", answers: ["Quelle bonne surprise", "Ça alors", "Ce n'est pas vrai", "Ce n'est pas possible", "Incroyable", "Je suis surpris", "Je suis étonné"], display: "Quelle bonne surprise !" },
            { prompt: "2. Gaspard et Margot vont se marier, ___ !", ar: "غاسبار ومارغو سيتزوجان، (عبّر عن الدهشة)!", answers: ["ce n'est pas vrai", "quelle bonne surprise", "ça alors", "incroyable", "je suis surpris", "je suis étonné", "cela m'étonne"], display: "ce n'est pas vrai !" },
            { prompt: "3. Théo est parti vivre en Alaska, ___ !", ar: "ثيو ذهب للعيش في ألاسكا، (لا يُصدق / غير معقول)!", answers: ["incroyable", "ce n'est pas possible", "ça alors", "je suis stupéfait", "ce n'est pas vrai", "cela m'étonne"], display: "incroyable !" },
            { prompt: "4. Ma grand-mère commence à faire du ski, ___ !", ar: "جدتي تبدأ ممارسة التزلج، (هذا يدهشني / غير معقول)!", answers: ["cela m'étonne", "ce n'est pas possible", "ça alors", "incroyable", "je suis étonné", "je suis surpris", "je suis stupéfait"], display: "ce n'est pas possible !" },
            { prompt: "5. Kevin n'est pas encore arrivé, ___ !", ar: "كيفن لم يصل بعد، (هذا يدهشني / يا للعجب)!", answers: ["cela m'étonne", "ça alors", "ce n'est pas vrai", "je suis surpris", "je suis étonné"], display: "cela m'étonne !" },
            { prompt: "6. Mon voisin ne m'a pas dit bonjour ce matin, ___ !", ar: "جاري لم يقل لي صباح الخير هذا الصباح، (أنا مندهش / يا للعجب)!", answers: ["je suis étonné", "je suis surpris", "cela m'étonne", "ça alors", "quelle mauvaise surprise"], display: "je suis étonné !" }
          ]
        },
        {
          id: "u33_p105_5",
          dlgIdx: 0,
          page: 105,
          num: "5 (ص 105)",
          title: "À vous ! — هل حدثت لك من قبل مفاجأة كبيرة وسارة؟ ما هي؟",
          type: "open"
        }
      ],
      mission: "تخيّل أن صديقك فاجأك بحضوره في عيد ميلادك: عبّر عن دهشتك بثلاث تعبيرات مختلفة، ثم صف ما تفعلانه في الحفل.",
      modelAnswer: "Ça alors ! Ce n'est pas possible, tu es venu ! Quelle bonne surprise, je suis encore stupéfait ! Merci pour le cadeau, on va souffler les bougies du gâteau d'anniversaire !"
    },

    34: {
      fullBook: true,
      bookPages: '106–109',
      dialogues: [
        {
          title: '1. Entre deux mères (ص 106)',
          shortTitle: 'بين أمّين · ص 106',
          audio: './audio/u34_d1.mp3',
          image: './img/u34_d1.jpg',
          introEnd: 11.05,
          turns: [
            {
              speaker: "Madame Descamps",
              fr: "Alors, comment s'est passée la rentrée ?",
              ar: "إذن، كيف مرّت العودة إلى الدراسة؟",
              clip: [11.10, 13.05]
            },
            {
              speaker: "Madame Sabatier",
              fr: "Bien ! Ma fille est en 4e, mais mon fils a redoublé sa terminale. Et vous ?",
              ar: "بخير! ابنتي في الصف الرابع الإعدادي (4e)، لكن ابني أعاد السنة النهائية للثانوية. وأنتِ؟",
              clip: [13.25, 17.45]
            },
            {
              speaker: "Mme Descamps",
              fr: "Eh bien, ma fille a eu le bac en juin, et elle entre en fac en octobre. J'espère que tout ira bien !",
              ar: "حسنًا، ابنتي حصلت على البكالوريا (الثانوية العامة) في يونيو، وستدخل الجامعة في أكتوبر. أتمنى أن يسير كل شيء على ما يرام!",
              clip: [17.85, 24.40]
            },
            {
              speaker: "Mme Sabatier",
              fr: "J'en suis sûre ! Elle a toujours été une bonne élève, non ? Et votre fils ?",
              ar: "أنا متأكدة من ذلك! لطالما كانت طالبة مجتهدة، أليس كذلك؟ وماذا عن ابنكِ؟",
              clip: [26.15, 30.10]
            },
            {
              speaker: "Mme Descamps",
              fr: "Thibaut ? Oh, lui, il sait ce qu'il veut faire. Il veut travailler, il veut être pâtissier !",
              ar: "تيبو؟ أوه، هو يعرف ما يريد فعله. يريد أن يعمل، يريد أن يصبح حلوانيًا!",
              clip: [30.30, 35.45]
            },
            {
              speaker: "Mme Sabatier",
              fr: "C'est un très beau métier !",
              ar: "إنها مهنة جميلة جدًا!",
              clip: [38.40, 39.80]
            },
            {
              speaker: "Mme Descamps",
              fr: "C'est vrai, et ce qui est certain, c'est qu'il trouvera facilement du travail dans ce domaine.",
              ar: "هذا صحيح، والأمر المؤكد هو أنه سيجد عملاً بسهولة في هذا المجال.",
              clip: [39.90, 44.20]
            }
          ]
        },
        {
          title: '2. Enquête policière (ص 108)',
          shortTitle: 'تحقيق شرطة · ص 108',
          audio: './audio/u34_d2.mp3',
          image: './img/u34_d2.jpg',
          introEnd: 5.20,
          turns: [
            {
              speaker: "Le policier",
              fr: "Est-ce que vous pouvez me donner votre emploi du temps de lundi dernier ?",
              ar: "هل يمكنك أن تعطيني جدول مواعيدك (ما فعلته) يوم الاثنين الماضي؟",
              clip: [5.25, 8.20]
            },
            {
              speaker: "Thierry",
              fr: "Euh... je ne me rappelle pas bien. Je suis resté à la maison, je crois.",
              ar: "إم... لا أتذكر جيدًا. بقيتُ في المنزل، على ما أعتقد.",
              clip: [8.55, 13.00]
            },
            {
              speaker: "Le policier",
              fr: "Vous n'êtes pas sorti ?",
              ar: "ألم تخرج؟",
              clip: [13.85, 14.70]
            },
            {
              speaker: "Thierry",
              fr: "Ah si ! Je suis sorti quelques minutes, pour faire une course.",
              ar: "آه بلى! خرجتُ لبضع دقائق، لقضاء غرض (شراء شيء).",
              clip: [16.40, 19.50]
            },
            {
              speaker: "Le policier",
              fr: "À quelle heure, précisément ?",
              ar: "في أي ساعة بالتحديد؟",
              clip: [20.15, 21.05]
            },
            {
              speaker: "Thierry",
              fr: "Dans l'après-midi, probablement vers cinq heures et demie.",
              ar: "بعد الظهر، على الأرجح حوالي الساعة الخامسة والنصف.",
              clip: [21.65, 24.45]
            },
            {
              speaker: "Le policier",
              fr: "Vous avez parlé à quelqu'un ?",
              ar: "هل تحدثتَ مع أحد؟",
              clip: [25.25, 26.30]
            },
            {
              speaker: "Thierry",
              fr: "Euh... non, je ne crois pas...",
              ar: "إم... لا، لا أعتقد ذلك...",
              clip: [26.50, 28.65]
            },
            {
              speaker: "Le policier",
              fr: "Vous avez entendu du bruit, dans l'appartement d'à côté ?",
              ar: "هل سمعتَ ضوضاء في الشقة المجاورة؟",
              clip: [31.45, 34.25]
            },
            {
              speaker: "Thierry",
              fr: "Il me semble que j'ai entendu parler fort, peut-être même crier...",
              ar: "يبدو لي أنني سمعتُ كلامًا بصوت عالٍ، وربما حتى صراخًا...",
              clip: [34.75, 38.20]
            },
            {
              speaker: "Le policier",
              fr: "Vous n'avez pas bougé ? Vous n'avez pas téléphoné à la police ?",
              ar: "لم تتحرك؟ ولم تتصل بالشرطة؟",
              clip: [39.00, 41.65]
            },
            {
              speaker: "Thierry",
              fr: "Non, je croyais que c'était juste une dispute...",
              ar: "لا، كنتُ أظن أنه مجرد شجار عادي...",
              clip: [41.85, 43.60]
            }
          ]
        }
      ],
      cards: [
        ["J'en suis sûr(e) !", "أنا متأكد(ة) من ذلك!"],
        ["Je suis certain(e) qu'il va réussir.", "أنا متأكد(ة) أنه سينجح."],
        ["Ce qui est certain, c'est qu'il trouvera du travail.", "الأكيد هو أنه سيجد عملاً."],
        ["C'est confirmé.", "هذا مؤكد."],
        ["Il sait ce qu'il veut faire.", "هو يعرف ما يريد أن يفعله."],
        ["Ma fille a eu le bac et entre en fac.", "ابنتي حصلت على البكالوريا وتدخل الجامعة."],
        ["Je ne me rappelle pas bien.", "لا أتذكر جيدًا."],
        ["Je ne suis pas sûr(e).", "لستُ متأكدًا(ة)."],
        ["Il me semble que j'ai entendu parler fort.", "يبدو لي أنني سمعتُ حديثًا بصوت عالٍ."],
        ["Probablement vers cinq heures et demie.", "على الأرجح حوالي الخامسة والنصف."],
        ["Peut-être même crier...", "ربما حتى الصراخ..."],
        ["Je ne crois pas.", "لا أعتقد ذلك."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je suis sûr(e) que... / Je suis certain(e) que...", ar: "أنا متأكد(ة) أن... / أنا واثق(ة) أن..." },
        { dlgIdx: 0, fr: "Il va... / Bien sûr, il..., elle...", ar: "سوف... / بالتأكيد هو...، هي..." },
        { dlgIdx: 0, fr: "C'est vrai. / C'est sûr. / C'est certain. / C'est confirmé.", ar: "هذا صحيح. / هذا أكيد. / هذا مؤكد." },
        { dlgIdx: 0, fr: "Ce qui est certain, c'est que...", ar: "ما هو مؤكد هو أن..." },
        { dlgIdx: 1, fr: "Je ne sais pas trop... / Je ne suis pas sûr(e). / Je ne suis pas certain(e).", ar: "لا أعرف تحديدًا... / لستُ متأكدًا(ة)." },
        { dlgIdx: 1, fr: "Peut-être... / Peut-être même... / Probablement... / C'est probable.", ar: "ربما... / وربما حتى... / على الأرجح... / من المحتمل." },
        { dlgIdx: 1, fr: "Je crois que... / Je ne crois pas. / Il me semble que...", ar: "أعتقد أن... / لا أعتقد. / يبدو لي أن..." },
        { dlgIdx: 1, fr: "Ce n'est pas sûr. / Ce n'est pas certain.", ar: "هذا غير مؤكد." },
        { dlgIdx: 1, fr: "Je ne me rappelle pas bien = Je ne me souviens pas bien.", ar: "لا أتذكر جيدًا." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "« Ce qui », « ce que » (ص 106)",
          items: [
            { fr: "« Ce qui » (sujet) : Ce qui est vrai, c'est que Paul est gentil.", ar: "ce qui يأتي كفاعل (يليه فعل مباشرة): ما هو حقيقي هو أن بول لطيف." },
            { fr: "Nous pouvons partir, ce qui est difficile. / Ce qui est intéressant, c'est de visiter le musée.", ar: "نستطيع الرحيل، وهذا أمر صعب / ما هو مثير للاهتمام هو زيارة المتحف." },
            { fr: "« Ce que » (complément) : Il sait ce qu'il veut faire. / Je dis ce que je pense.", ar: "ce que يأتي كمفعول به (يليه فاعل + فعل): يعرف ما يريد فعله / أقول ما أفكر فيه." },
            { fr: "Elle fait ce qu'elle dit. / Ce que j'aime, c'est aller au cinéma.", ar: "تفعل ما تقوله / ما أحبه هو الذهاب إلى السينما." }
          ]
        },
        {
          dlgIdx: 1,
          title: "Les tournures impersonnelles (ص 108)",
          items: [
            { fr: "Il y a + nom / Il reste + nom / Il (me) manque + nom", ar: "تراكيب غير شخصية مع اسم: يوجد... / يتبقى... / ينقص(ني)..." },
            { fr: "Il faut + nom / + infinitif / + que + subjonctif", ar: "يلزم/يجب + اسم أو مصدر أو que + صيغة الشك (subjonctif)." },
            { fr: "Il est important, essentiel... que + subjonctif / Il arrive que + subjonctif", ar: "من المهم/الضروري أن... / يحدث أحيانًا أن... (+ subjonctif)." },
            { fr: "Il me semble que + indicatif / Il suffit de + infinitif ou + nom", ar: "يبدو لي أن... (+ المضارع/الماضي العادي) / يكفي أن... (+ مصدر أو اسم)." },
            { fr: "Il est l'heure de + infinitif (ou que + subjonctif) / Il fait beau, froid, chaud, 15°..., il pleut, il neige.", ar: "حان وقت... / الجو جميل، بارد، حار، 15 درجة...، إنها تمطر، تثلج." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Les études et les examens (ص 106)",
          arTitle: "الدراسة والامتحانات",
          items: [
            { fr: "aller à l'école maternelle", ar: "يذهب إلى الحضانة (رياض الأطفال)" },
            { fr: "aller à l'école primaire", ar: "يذهب إلى المدرسة الابتدائية" },
            { fr: "aller au collège", ar: "يذهب إلى المدرسة الإعدادية" },
            { fr: "aller au lycée", ar: "يذهب إلى المدرسة الثانوية" },
            { fr: "être en 6e / 5e / 4e", ar: "يكون في الصف السادس / الخامس / الرابع (الإعدادي)" },
            { fr: "être en terminale", ar: "يكون في السنة النهائية للثانوية" },
            { fr: "entrer en fac", ar: "يلتحق بالكلية (الجامعة)" },
            { fr: "redoubler une classe", ar: "يعيد سنة دراسية" },
            { fr: "être dans la même classe que...", ar: "يكون في نفس الفصل مع..." },
            { fr: "passer un examen", ar: "يؤدي امتحانًا" },
            { fr: "réussir un examen / l'avoir", ar: "ينجح في امتحان / يحصل عليه" },
            { fr: "rater / échouer à l'examen", ar: "يرسب في الامتحان" },
            { fr: "faire des études de mathématiques", ar: "يدرس الرياضيات" },
            { fr: "faire des études de philosophie", ar: "يدرس الفلسفة" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Le bruit et la parole (ص 108)",
          arTitle: "الضوضاء والكلام",
          items: [
            { fr: "faire du bruit", ar: "يُحدث ضوضاء" },
            { fr: "rester silencieux", ar: "يبقى صامتًا" },
            { fr: "parler fort", ar: "يتكلم بصوت عالٍ" },
            { fr: "parler à voix basse", ar: "يتكلم بصوت منخفض" },
            { fr: "être bavard", ar: "يكون ثرثارًا (يحب الكلام)" },
            { fr: "se taire", ar: "يسكت / يصمت" },
            { fr: "bavarder", ar: "يدردش / يثرثر" },
            { fr: "avoir une conversation (avec...)", ar: "يجري محادثة (مع...)" },
            { fr: "discuter / avoir une discussion", ar: "يناقش / يجري نقاشًا" },
            { fr: "se disputer / avoir une dispute", ar: "يتشاجر / يدخل في شجار" },
            { fr: "crier / pousser un cri", ar: "يصرخ / يطلق صرخة" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "1. كلمة « la fac » اختصار لكلمة « la faculté » وتُطلق في فرنسا على الجامعة (l'université)، و« le bac » اختصار « le baccalauréat » (شهادة الثانوية العامة)." },
        { dlgIdx: 0, text: "2. « La rentrée » هي أول يوم دراسي بعد الإجازة الصيفية، وتشمل مجمل فترة سبتمبر–أكتوبر التي تلي العطلة الصيفية الكبرى." }
      ],
      activities: [
        {
          id: "u34_p107_1",
          dlgIdx: 0,
          page: 107,
          num: "1 (ص 107)",
          title: "Compréhension — الحوار 1: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le fils de Madame Sabatier a eu le bac.", ar: "ابن مدام ساباتييه حصل على البكالوريا.", answer: false, exp: "خطأ: لقد أعاد السنة النهائية (« mon fils a redoublé sa terminale »)." },
            { q: "2. Thibaut veut faire des études universitaires.", ar: "تيبو يريد أن يدرس دراسات جامعية.", answer: false, exp: "خطأ: هو يريد العمل وأن يصبح حلوانيًا (pâtissier)، أما أختها (ابنة مدام ديكان) فهي التي تدخل الجامعة." },
            { q: "3. Thibaut trouvera du travail.", ar: "تيبو سيجد عملاً.", answer: true, exp: "صحيح: أمه متأكدة أنه سيجد عملاً بسهولة في هذا المجال." }
          ]
        },
        {
          id: "u34_p107_2",
          dlgIdx: 0,
          page: 107,
          num: "2 (ص 107)",
          title: "Grammaire — أكمل بـ « ce qui » أو « ce que »",
          type: "fill",
          items: [
            { prompt: "1. Il ne sait pas ___ il veut.", ar: "لا يعرف ما يريد. (بعدها فاعل il)", answers: ["ce qu'"], display: "ce qu'" },
            { prompt: "2. ___ est agréable, c'est de faire une promenade.", ar: "ما هو ممتع هو القيام بنزهة. (بعدها فعل est)", answers: ["Ce qui", "ce qui"], display: "Ce qui" },
            { prompt: "3. Elle va déménager, ___ va être intéressant.", ar: "ستنتقل للسكن، وهذا سيكون مثيرًا للاهتمام. (بعدها فعل va)", answers: ["ce qui"], display: "ce qui" },
            { prompt: "4. ___ nous voulons, c'est faire des études.", ar: "ما نريده هو متابعة الدراسة. (بعدها فاعل nous)", answers: ["Ce que", "ce que"], display: "Ce que" },
            { prompt: "5. Elle dit ___ elle pense.", ar: "هي تقول ما تفكر فيه. (بعدها فاعل elle)", answers: ["ce qu'"], display: "ce qu'" },
            { prompt: "6. ___ est certain, c'est qu'ils vont redoubler la seconde.", ar: "الأكيد هو أنهم سيعيدون الصف الأول الثانوي. (بعدها فعل est)", answers: ["Ce qui", "ce qui"], display: "Ce qui" },
            { prompt: "7. ___ il aime, c'est organiser des fêtes.", ar: "ما يحبه هو تنظيم الحفلات. (بعدها فاعل il)", answers: ["Ce qu'", "ce qu'"], display: "Ce qu'" },
            { prompt: "8. ___ est bien, c'est qu'elle a trouvé un travail intéressant.", ar: "الجيد هو أنها وجدت عملاً مثيرًا للاهتمام. (بعدها فعل est)", answers: ["Ce qui", "ce qui"], display: "Ce qui" }
          ]
        },
        {
          id: "u34_p107_3",
          dlgIdx: 0,
          page: 107,
          num: "3 (ص 107)",
          title: "Vocabulaire — اربط لتكوين جملة كاملة",
          type: "mcq_group",
          items: [
            { q: "1. Il a eu le bac, donc ___", ar: "حصل على البكالوريا، إذن ___", options: ["il peut entrer en fac.", "elle redouble sa terminale.", "elle entre en terminale.", "il a raté son bac."], answer: "il peut entrer en fac.", exp: "من يحصل على البكالوريا يمكنه دخول الجامعة (fac)." },
            { q: "2. Elle a fini sa première, donc ___", ar: "أنهت الصف الثاني الثانوي، إذن ___", options: ["elle entre en terminale.", "elle fait des études universitaires.", "il peut entrer en fac.", "elle redouble sa terminale."], answer: "elle entre en terminale.", exp: "بعد سنة première ينتقل الطالب إلى terminale." },
            { q: "3. Elle entre en fac, donc ___", ar: "ستدخل الجامعة، إذن ___", options: ["elle fait des études universitaires.", "elle entre en terminale.", "elle redouble sa terminale.", "il a raté son bac."], answer: "elle fait des études universitaires.", exp: "الجامعة (fac) تعني دراسات جامعية." },
            { q: "4. Il a fini sa terminale, mais ___", ar: "أنهى السنة النهائية، لكن ___", options: ["il a raté son bac.", "il peut entrer en fac.", "elle fait des études universitaires.", "elle entre en terminale."], answer: "il a raté son bac.", exp: "أنهى السنة النهائية لكنه رسب في البكالوريا." },
            { q: "5. Elle a raté son bac, donc ___", ar: "رسبت في البكالوريا، إذن ___", options: ["elle redouble sa terminale.", "il peut entrer en fac.", "elle fait des études universitaires.", "elle entre en terminale."], answer: "elle redouble sa terminale.", exp: "بما أنها رسبت في البكالوريا فستعيد السنة النهائية." }
          ]
        },
        {
          id: "u34_p107_4",
          dlgIdx: 0,
          page: 107,
          num: "4 (ص 107)",
          title: "Communication — أجب معبّرًا عن اليقين والتأكد",
          type: "fill",
          items: [
            { prompt: "1. Votre fils va réussir son bac ? — ___", ar: "أجب بالتأكيد (نعم، أنا متأكد / بالتأكيد سينجح).", answers: ["Oui, j'en suis sûr !", "Oui, j'en suis sûre !", "C'est sûr !", "C'est certain !", "Bien sûr, il va réussir !", "Je suis sûr qu'il va réussir."], display: "Oui, j'en suis sûr(e) !" },
            { prompt: "2. Elle voudrait faire des études ? — ___", ar: "أجب بالتأكيد (بالتأكيد / هذا مؤكد / أنا متأكد أنها تريد ذلك).", answers: ["Oui, c'est certain !", "C'est sûr !", "C'est confirmé !", "Bien sûr, elle veut faire des études.", "Oui, j'en suis sûr !", "C'est vrai."], display: "Oui, c'est certain !" },
            { prompt: "3. Il entre en fac ? — ___", ar: "أجب بالتأكيد (هذا مؤكد / نعم، هذا أكيد).", answers: ["Oui, c'est confirmé.", "Oui, c'est sûr.", "C'est certain.", "Bien sûr, il entre en fac.", "J'en suis sûr."], display: "Oui, c'est confirmé." },
            { prompt: "4. Tu penses qu'elle va venir ? — ___", ar: "أجب بالتأكيد (أنا متأكد أنها ستأتي / بالتأكيد).", answers: ["Oui, je suis sûr qu'elle va venir.", "Oui, j'en suis sûr !", "C'est certain, elle va venir.", "Bien sûr, elle va venir."], display: "Oui, je suis sûr qu'elle va venir." },
            { prompt: "5. La rentrée est le 5 septembre ? — ___", ar: "أجب بالتأكيد (نعم، هذا مؤكد / صحيح).", answers: ["Oui, c'est confirmé.", "Oui, c'est vrai.", "Oui, c'est sûr.", "Oui, c'est certain."], display: "Oui, c'est confirmé." }
          ]
        },
        {
          id: "u34_p107_5",
          dlgIdx: 0,
          page: 107,
          num: "5 (ص 107)",
          title: "À vous ! — ما الأشياء التي أنت متأكد منها؟ وهل لديك خطط واضحة؟",
          type: "open"
        },
        {
          id: "u34_p109_1",
          dlgIdx: 1,
          page: 109,
          num: "1 (ص 109)",
          title: "Compréhension — الحوار 2 (تحقيق الشرطة): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Thierry est allé acheter quelque chose, lundi dernier.", ar: "تييري ذهب لشراء شيء ما يوم الاثنين الماضي.", answer: true, exp: "صحيح: قال « Je suis sorti quelques minutes, pour faire une course »." },
            { q: "2. Thierry a entendu du bruit dans l'appartement.", ar: "تييري سمع ضوضاء في الشقة (المجاورة).", answer: true, exp: "صحيح: يبدو له أنه سمع كلامًا بصوت عالٍ وربما صراخًا." },
            { q: "3. Thierry a téléphoné à la police.", ar: "تييري اتصل بالشرطة.", answer: false, exp: "خطأ: لم يتصل بالشرطة لأنه ظن أنه مجرد شجار." }
          ]
        },
        {
          id: "u34_p109_2",
          dlgIdx: 1,
          page: 109,
          num: "2 (ص 109)",
          title: "Grammaire — أكمل بالفعل غير الشخصي المناسب",
          type: "fill",
          items: [
            { prompt: "1. Il ne ___ pas chaud, aujourd'hui !", ar: "الجو ليس حارًا اليوم!", answers: ["fait"], display: "fait" },
            { prompt: "2. Le groupe est de six personnes, et nous sommes cinq. Il ___ quelqu'un.", ar: "المجموعة من ستة أشخاص، ونحن خمسة. ينقص شخص واحد.", answers: ["manque"], display: "manque" },
            { prompt: "3. Il ___ un visa pour aller au Japon.", ar: "يلزم تأشيرة للذهاب إلى اليابان.", answers: ["faut"], display: "faut" },
            { prompt: "4. Nous avons acheté six gâteaux. Nous en avons mangé quatre, il en ___ deux.", ar: "اشترينا ست كعكات. أكلنا أربعًا، وتبقى اثنتان.", answers: ["reste"], display: "reste" },
            { prompt: "5. Il ___ d'une erreur pour provoquer une catastrophe !", ar: "يكفي خطأ واحد للتسبب في كارثة!", answers: ["suffit"], display: "suffit" },
            { prompt: "6. Parfois, je ne fais pas attention, et il ___ que j'oublie mes clés !", ar: "أحيانًا لا أنتبه، ويحدث أن أنسى مفاتيحي!", answers: ["arrive"], display: "arrive" }
          ]
        },
        {
          id: "u34_p109_3",
          dlgIdx: 1,
          page: 109,
          num: "3 (ص 109)",
          title: "Vocabulaire — اربط لتكوين جملة كاملة",
          type: "mcq_group",
          items: [
            { q: "1. Il aime beaucoup parler, ___", ar: "هو يحب الكلام كثيرًا، ___", options: ["il est bavard.", "faire de bruit.", "trop fort.", "ce sujet."], answer: "il est bavard.", exp: "aimer parler = être bavard (ثرثار)." },
            { q: "2. Le soir, il ne faut pas ___", ar: "في المساء، لا يجب ___", options: ["faire de bruit.", "il est bavard.", "se disputent tout le temps.", "agréable."], answer: "faire de bruit.", exp: "faire de bruit (في النفي: ne pas faire de bruit)." },
            { q: "3. Les enfants ___", ar: "الأطفال ___", options: ["se disputent tout le temps.", "trop fort.", "agréable.", "ce sujet."], answer: "se disputent tout le temps.", exp: "se disputer = يتشاجر." },
            { q: "4. La conversation était ___", ar: "كانت المحادثة ___", options: ["agréable.", "ce sujet.", "il est bavard.", "faire de bruit."], answer: "agréable.", exp: "une conversation agréable = محادثة لطيفة." },
            { q: "5. Il parle ___", ar: "هو يتكلم ___", options: ["trop fort.", "agréable.", "ce sujet.", "se disputent tout le temps."], answer: "trop fort.", exp: "parler trop fort = يتكلم بصوت عالٍ جدًا." },
            { q: "6. Nous avons longuement discuté de ___", ar: "تناقشنا طويلاً حول ___", options: ["ce sujet.", "trop fort.", "faire de bruit.", "il est bavard."], answer: "ce sujet.", exp: "discuter de ce sujet = مناقشة هذا الموضوع." }
          ]
        },
        {
          id: "u34_p109_4",
          dlgIdx: 1,
          page: 109,
          num: "4 (ص 109)",
          title: "Communication — أجب معبّرًا عن عدم اليقين والشك (مع تنويع التعبيرات)",
          type: "fill",
          items: [
            { prompt: "1. Il viendra au rendez-vous ? — ___", ar: "أجب بعدم اليقين (ربما / لست متأكدًا / لا أعتقد).", answers: ["Peut-être...", "Je ne suis pas sûr.", "Je ne suis pas sûre.", "Ce n'est pas sûr.", "Probablement.", "Je ne crois pas."], display: "Peut-être..." },
            { prompt: "2. Elle est d'accord avec vous ? — ___", ar: "أجب بعدم اليقين (لست متأكدًا / يبدو لي نعم / لا أعرف تمامًا).", answers: ["Je ne suis pas sûr.", "Je ne sais pas trop.", "Il me semble que oui.", "Ce n'est pas certain.", "Je crois que oui."], display: "Je ne suis pas sûr(e)." },
            { prompt: "3. Le match a lieu mardi soir ? — ___", ar: "أجب بعدم اليقين (هذا غير مؤكد / على الأرجح / لا أتذكر جيدًا).", answers: ["Ce n'est pas sûr.", "Ce n'est pas certain.", "Probablement.", "Je ne me rappelle pas bien.", "C'est probable."], display: "Ce n'est pas certain." },
            { prompt: "4. Qu'est-ce que tu préfères ? — ___", ar: "أجب بعدم اليقين (لا أعرف تحديدًا).", answers: ["Je ne sais pas trop.", "Je ne suis pas sûr.", "Je ne suis pas sûre."], display: "Je ne sais pas trop." },
            { prompt: "5. C'est une bonne idée ? — ___", ar: "أجب بعدم اليقين (لا أعتقد / ربما / لست متأكدًا).", answers: ["Je ne crois pas.", "Peut-être.", "Je ne suis pas sûr.", "Ce n'est pas sûr."], display: "Je ne crois pas." },
            { prompt: "6. Ils ont pris une décision ? — ___", ar: "أجب بعدم اليقين (يبدو لي ذلك / من المحتمل / لست متأكدًا).", answers: ["Il me semble que oui.", "C'est probable.", "Je crois que oui.", "Peut-être.", "Ce n'est pas sûr."], display: "Il me semble que oui." }
          ]
        },
        {
          id: "u34_p109_5",
          dlgIdx: 1,
          page: 109,
          num: "5 (ص 109)",
          title: "À vous ! — ما الأشياء التي لست متأكدًا منها؟",
          type: "open"
        }
      ],
      mission: "1) عبّر عن يقينك بشأن نجاح طالب أو مشروع مستخدمًا « Ce qui est certain, c'est que... » (ص 107). 2) صف موقفًا غامضًا معبّرًا عن الشك بـ « Il me semble que... » و« Peut-être » و« Je ne me rappelle pas bien » (ص 109).",
      modelAnswer: "J'en suis sûr, elle va réussir son bac ! Ce qui est certain, c'est qu'elle aime ses études. — Et pour lundi soir : je ne me rappelle pas bien, il me semble que j'ai entendu du bruit vers 20 heures, peut-être une dispute."
    },

    35: {
      fullBook: true,
      bookPages: '110–111',
      dialogues: [
        {
          title: '1. Au commissariat de police (ص 110)',
          shortTitle: 'في قسم الشرطة · ص 110',
          audio: './audio/u35_d1.mp3',
          image: './img/u35_d1.jpg',
          introEnd: 11.70,
          turns: [
            {
              speaker: "Le policier",
              fr: "Vous pouvez décrire l'individu ?",
              ar: "هل يمكنك وصف الشخص؟",
              clip: [11.75, 13.05]
            },
            {
              speaker: "Le gardien",
              fr: "Il était assez grand, brun, il portait un anorak bleu foncé, il marchait d'une manière un peu bizarre.",
              ar: "كان طويل القامة نوعًا ما، ذا شعر بني داكن، وكان يرتدي سترة شتوية زرقاء داكنة، وكان يمشي بطريقة غريبة قليلاً.",
              clip: [13.25, 19.85]
            },
            {
              speaker: "Le policier",
              fr: "Il portait des lunettes ?",
              ar: "هل كان يرتدي نظارة؟",
              clip: [20.00, 21.35]
            },
            {
              speaker: "Le gardien",
              fr: "Non, quand je l'ai vu entrer dans l'immeuble, il ne portait pas de lunettes. Mais quand il est sorti, il portait des lunettes de soleil, c'est bizarre.",
              ar: "لا، عندما رأيتُه يدخل المبنى، لم يكن يرتدي نظارة. لكن عندما خرج، كان يرتدي نظارة شمسية، هذا غريب.",
              clip: [24.95, 31.15]
            },
            {
              speaker: "Le policier",
              fr: "Vous lui avez parlé ?",
              ar: "هل تحدثتَ معه؟",
              clip: [31.95, 33.25]
            },
            {
              speaker: "Le gardien",
              fr: "Oui, un tout petit peu. Quand il est arrivé, il m'a demandé à quel étage habitait madame Rabeau. C'est tout.",
              ar: "نعم، قليلاً جدًا. عندما وصل، سألني في أي طابق تسكن مدام رابو. هذا كل شيء.",
              clip: [35.95, 41.20]
            },
            {
              speaker: "Le policier",
              fr: "Il avait un accent particulier ?",
              ar: "هل كانت لديه لهجة خاصة؟",
              clip: [42.25, 43.70]
            },
            {
              speaker: "Le gardien",
              fr: "Non, je n'ai rien remarqué de spécial.",
              ar: "لا، لم ألاحظ شيئًا خاصًا.",
              clip: [44.05, 46.30]
            }
          ]
        }
      ],
      cards: [
        ["Vous pouvez décrire l'individu ?", "هل يمكنك وصف الشخص؟"],
        ["Il était assez grand et brun.", "كان طويل القامة نوعًا ما وأسمر الشعر."],
        ["Il portait un anorak bleu foncé.", "كان يرتدي سترة زرقاء داكنة."],
        ["Il portait des lunettes de soleil.", "كان يرتدي نظارة شمسية."],
        ["Quand il est arrivé, il ne portait pas de lunettes.", "عندما وصل، لم يكن يرتدي نظارة."],
        ["Il avait un accent particulier ?", "هل كانت لديه لهجة مميزة؟"],
        ["Je n'ai rien remarqué de spécial.", "لم ألاحظ شيئًا خاصًا."],
        ["Elle a les yeux bleus.", "عيناها زرقاوان."],
        ["Il a les cheveux courts et blonds.", "شعره قصير وأشقر."],
        ["Elle est de taille moyenne et mince.", "هي متوسطة الطول ونحيفة."],
        ["Il porte une barbe et une moustache.", "هو يربي لحية وشاربًا."],
        ["Il a l'air gentil.", "يبدو لطيفًا."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Il/elle est... + adjectif (grand, petit, mince, gros, brun, blond...)", ar: "هو/هي... + صفة (طويل، قصير، نحيف، سمين، أسمر، أشقر...)." },
        { dlgIdx: 0, fr: "Il/elle est très... + adjectif / Il/elle est assez... + adjectif", ar: "هو/هي... جدًا / نوعًا ما + صفة." },
        { dlgIdx: 0, fr: "Il/elle a l'air... + adjectif", ar: "هو/هي يبدو/تبدو... + صفة." },
        { dlgIdx: 0, fr: "Il/elle porte... (des lunettes, un manteau, une barbe...)", ar: "هو/هي يرتدي/ترتدي (نظارة، معطفًا، لحية...)." },
        { dlgIdx: 0, fr: "Il/elle a... (les yeux bleus, les cheveux longs, un grand nez...)", ar: "هو/هي لديه/لديها (عيون زرقاء، شعر طويل، أنف كبير...)." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Imparfait – passé composé (ص 110)",
          items: [
            { fr: "Quand il est arrivé, il ne portait pas de lunettes.", ar: "الحدث الطارئ في الماضي المركب (passé composé: est arrivé) والوصف/الخلفية المستمرة في الماضي الناقص (imparfait: portait)." },
            { fr: "Quand je suis sorti, il faisait beau.", ar: "عندما خرجتُ (حدث)، كان الجو جميلاً (حالة الجو في الخلفية)." },
            { fr: "Quand Julie est arrivée, je travaillais.", ar: "عندما وصلت جولي (حدث مفاجئ)، كنتُ أعمل (فعل مستمر)." },
            { fr: "Il lisait tranquillement, quand, soudain, le téléphone a sonné.", ar: "كان يقرأ بهدوء (imparfait)، عندما رنّ الهاتف فجأة (passé composé)." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "La taille et la silhouette (ص 110)",
          arTitle: "الطول والبنية الجسدية",
          items: [
            { fr: "grand ≠ petit", ar: "طويل ≠ قصير" },
            { fr: "de taille moyenne", ar: "متوسط الطول" },
            { fr: "mince", ar: "نحيف" },
            { fr: "gros / corpulent", ar: "سمين / ضخم الجثة" },
            { fr: "souple ≠ raide", ar: "مرن ≠ متيبس (جامد)" }
          ]
        },
        {
          dlgIdx: 0,
          title: "Les cheveux, les yeux et l'apparence (ص 110)",
          arTitle: "الشعر والعيون والمظهر",
          items: [
            { fr: "avoir les cheveux bruns", ar: "شعره بني" },
            { fr: "avoir les cheveux gris", ar: "شعره رمادي" },
            { fr: "avoir les cheveux blonds", ar: "شعره أشقر" },
            { fr: "avoir les cheveux roux", ar: "شعره أصهب (أحمر)" },
            { fr: "avoir les cheveux blancs", ar: "شعره أبيض" },
            { fr: "avoir les cheveux longs", ar: "شعره طويل" },
            { fr: "avoir les cheveux courts", ar: "شعره قصير" },
            { fr: "avoir les yeux bleus", ar: "عيناه زرقاوان" },
            { fr: "avoir les yeux verts", ar: "عيناه خضراوان" },
            { fr: "avoir les yeux bruns / noirs", ar: "عيناه بنيتان / سوداوان" },
            { fr: "avoir un grand ≠ petit nez", ar: "لديه أنف كبير ≠ صغير" },
            { fr: "porter des lunettes", ar: "يرتدي نظارة" },
            { fr: "porter une barbe", ar: "يربي لحية" },
            { fr: "porter une moustache", ar: "يربي شاربًا" }
          ]
        }
      ],
      activities: [
        {
          id: "u35_p111_1",
          dlgIdx: 0,
          page: 111,
          num: "1 (ص 111)",
          title: "Compréhension — الحوار 1: صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le gardien porte des lunettes.", ar: "الحارس يرتدي نظارة.", answer: false, exp: "خطأ: الشخص المشتبه به (l'individu) هو من كان يرتدي نظارة شمسية عند خروجه." },
            { q: "2. Le gardien a parlé avec l'individu.", ar: "الحارس تحدث مع الشخص.", answer: true, exp: "صحيح: قال « Oui, un tout petit peu » عندما سأله الشخص عن طابق مدام رابو." },
            { q: "3. L'individu avait un accent bizarre.", ar: "الشخص كانت لديه لهجة غريبة.", answer: false, exp: "خطأ: الحارس لم يلاحظ أي لهجة خاصة، بل كانت طريقة مشيه هي الغريبة." }
          ]
        },
        {
          id: "u35_p111_2",
          dlgIdx: 0,
          page: 111,
          num: "2 (ص 111)",
          title: "Grammaire — أكمل بـ imparfait أو passé composé حسب السياق",
          type: "fill",
          items: [
            { prompt: "1a. Quand nous ___ du cinéma (sortir), ...", ar: "عندما خرجنا من السينما (حدث مكتمل: passé composé)", answers: ["sommes sortis", "sommes sorties"], display: "sommes sortis" },
            { prompt: "1b. ... il ___ (pleuvoir).", ar: "... كانت السماء تمطر (حالة الجو المستمرة: imparfait).", answers: ["pleuvait"], display: "pleuvait" },
            { prompt: "2a. Quand elle ___ au bureau (arriver), ...", ar: "عندما وصلت إلى المكتب (حدث: passé composé)", answers: ["est arrivée"], display: "est arrivée" },
            { prompt: "2b. ... elle ___ l'air contente (avoir).", ar: "... كانت تبدو سعيدة (وصف الحالة: imparfait).", answers: ["avait"], display: "avait" },
            { prompt: "3a. Il ___ le bus (attendre) ...", ar: "كان ينتظر الحافلة (فعل مستمر في الخلفية: imparfait)", answers: ["attendait"], display: "attendait" },
            { prompt: "3b. ... quand, soudain, il ___ un accident (voir).", ar: "... عندما رأى فجأة حادثًا (حدث مفاجئ: passé composé).", answers: ["a vu"], display: "a vu" },
            { prompt: "4a. Les enfants ___ la télévision (regarder) ...", ar: "كان الأطفال يشاهدون التلفاز (استمرار: imparfait)", answers: ["regardaient"], display: "regardaient" },
            { prompt: "4b. ... quand les parents ___ de leur soirée (revenir).", ar: "... عندما عاد الوالدان من سهرتهما (حدث: passé composé).", answers: ["sont revenus"], display: "sont revenus" },
            { prompt: "5a. Quand je ___ dans la salle (entrer), ...", ar: "عندما دخلتُ القاعة (حدث: passé composé)", answers: ["suis entré", "suis entrée"], display: "suis entré(e)" },
            { prompt: "5b. ... tout le monde ___ du champagne (boire).", ar: "... كان الجميع يشرب الشامبانيا (فعل مستمر: imparfait).", answers: ["buvait"], display: "buvait" },
            { prompt: "6a. Quand j'___ l'examen (passer), ...", ar: "عندما أدّيتُ الامتحان (حدث: passé composé)", answers: ["ai passé"], display: "ai passé" },
            { prompt: "6b. ... je ___ très bien mon sujet (connaître).", ar: "... كنتُ أعرف موضوعي جيدًا (حالة معرفية: imparfait).", answers: ["connaissais"], display: "connaissais" }
          ]
        },
        {
          id: "u35_p111_3",
          dlgIdx: 0,
          page: 111,
          num: "3 (ص 111)",
          title: "Vocabulaire — صف الشخصيات المرسومة في الكتاب (ص 111)",
          type: "mcq_group",
          items: [
            {
              q: "1. Personnage 1 (ص 111) : homme grand en chemise jaune.",
              ar: "الشخصية 1: رجل طويل بقميص أصفر — أي وصف يناسبه؟",
              options: [
                "Il est grand et mince, il a un grand nez et il porte une barbe.",
                "Il est petit et gros, il a les cheveux noirs.",
                "Elle est petite et porte des lunettes."
              ],
              answer: "Il est grand et mince, il a un grand nez et il porte une barbe.",
              exp: "الرسم 1 يُظهر رجلاً طويلاً ونحيفًا بأنف كبير ولحية."
            },
            {
              q: "2. Personnage 2 (ص 111) : femme en tee-shirt rouge.",
              ar: "الشخصية 2: امرأة بقميص أحمر — أي وصف يناسبها؟",
              options: [
                "Elle est mince, elle a les cheveux longs et bruns, et elle porte des lunettes.",
                "Elle est grande et porte une moustache.",
                "Elle a les cheveux blonds et courts."
              ],
              answer: "Elle est mince, elle a les cheveux longs et bruns, et elle porte des lunettes.",
              exp: "الرسم 2 يُظهر امرأة نحيفة بشعر طويل بني ونظارة."
            },
            {
              q: "3. Personnage 3 (ص 111) : homme en veste marron.",
              ar: "الشخصية 3: رجل بسترة بنية — أي وصف يناسبه؟",
              options: [
                "Il est grand et gros (corpulent), il a les cheveux courts et blonds.",
                "Il est mince et porte une barbe.",
                "Il a les cheveux longs et noirs."
              ],
              answer: "Il est grand et gros (corpulent), il a les cheveux courts et blonds.",
              exp: "الرسم 3 يُظهر رجلاً طويلاً وضخم الجسم (corpulent) بشعر قصير أشقر."
            }
          ]
        },
        {
          id: "u35_p111_4",
          dlgIdx: 0,
          page: 111,
          num: "4 (ص 111)",
          title: "À vous ! — صف نفسك وصف أفضل أصدقائك",
          type: "open"
        }
      ],
      mission: "صف شخصًا قابلته أو صديقًا لك: اذكر قامته وبنيته ولون شعره وعينيه وما يرتديه، مع جملة تجمع بين imparfait وpassé composé.",
      modelAnswer: "Mon meilleur ami est de taille moyenne et mince. Il a les cheveux bruns et courts, les yeux verts et il porte des lunettes. Hier, quand il est arrivé au café, il portait une veste noire."
    }
  };

  Object.keys(G7).forEach(function (k) {
    const idx = Number(k) - 1;
    if (window.COMM_DATA.units[idx]) {
      Object.assign(window.COMM_DATA.units[idx], G7[k]);
    }
  });
})();
