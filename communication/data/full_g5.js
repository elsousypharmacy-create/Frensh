// Complete, unabridged Group 5 (Units 21–25, Book pp. 70–83) from Communication Progressive du Français A1
(function () {
  if (!window.COMM_DATA || !Array.isArray(window.COMM_DATA.units)) return;

  const G5 = {
    21: {
      fullBook: true,
      bookPages: '70–71',
      dialogues: [
        {
          title: 'Dans la rue (ص 70)',
          shortTitle: 'في الشارع · ص 70',
          audio: './audio/u21_d1.mp3',
          image: './img/u21_d1.jpg',
          introEnd: 4.35,
          turns: [
            { speaker: "Barbara", fr: "Tiens, bonjour, Noémie, ça fait* plaisir de te voir ! Ça va ?", ar: "يا للصدفة، صباح الخير يا نوييمي، يسعدني جدًا رؤيتك! كيف حالك؟", clip: [4.40, 7.25] },
            { speaker: "Noémie", fr: "Oui, bien, merci, et toi ?", ar: "نعم، بخير، شكرًا، وأنتِ؟", clip: [7.45, 9.40] },
            { speaker: "Barbara", fr: "Pas mal, merci. Tu vas au travail ?", ar: "ليس سيئًا، شكرًا. هل أنتِ ذاهبة إلى العمل؟", clip: [9.80, 11.80] },
            { speaker: "Noémie", fr: "Oui, je vais prendre le bus.", ar: "نعم، سأستقل الحافلة.", clip: [12.45, 15.00] },
            { speaker: "Barbara", fr: "Au fait, vous vous connaissez ?", ar: "بالمناسبة، هل تعرفان بعضكما؟", clip: [15.65, 17.30] },
            { speaker: "Noémie et Léo", fr: "Non...", ar: "لا...", clip: [17.35, 18.40] },
            { speaker: "Barbara", fr: "Alors, voici Léo, mon voisin. Noémie, une ancienne collègue.", ar: "إذن، هذا ليو، جاري. ونوييمي، زميلة عمل سابقة.", clip: [20.45, 24.35] },
            { speaker: "Noémie et Léo", fr: "Bonjour !", ar: "مرحبًا!", clip: [25.10, 25.65] },
            { speaker: "Noémie", fr: "Eh bien, mon bus arrive, je vous laisse. Bonne journée et à bientôt !", ar: "حسنًا، حافلتي قادمة، أستأذنكما. يومًا سعيدًا وإلى اللقاء قريبًا!", clip: [27.70, 32.15] },
            { speaker: "Barbara", fr: "Au revoir, à la prochaine*. Dis bonjour à Renaud de ma part !", ar: "إلى اللقاء، في المرة القادمة. بلّغي تحياتي لرونو!", clip: [32.20, 36.75] }
          ]
        }
      ],
      cards: [
        ["Tiens, bonjour, Noémie, ça fait plaisir de te voir !", "يا للصدفة، صباح الخير يا نوييمي، يسعدني رؤيتك!"],
        ["Vous vous connaissez ?", "هل تعرفان بعضكما؟"],
        ["Alors, voici Léo, mon voisin.", "إذن، هذا ليو، جاري."],
        ["Je te présente Alain, mon cousin.", "أعرّفك بآلان، ابن عمي."],
        ["Tu connais mon cousin ?", "هل تعرف ابن عمي؟"],
        ["Eh bien, mon bus arrive, je vous laisse.", "حسنًا، حافلتي قادمة، أستأذنكما."],
        ["Bonne journée et à bientôt !", "يومًا سعيدًا وإلى اللقاء قريبًا!"],
        ["Au revoir, à la prochaine !", "إلى اللقاء، أراكِ لاحقًا!"],
        ["Dis bonjour à Renaud de ma part !", "سلّمي لي على رونو!"],
        ["Oui, nous nous connaissons bien.", "نعم، نحن نعرف بعضنا جيدًا."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Bonjour...", ar: "صباح الخير / مرحبًا..." },
        { dlgIdx: 0, fr: "Ça fait* plaisir de te/vous voir !", ar: "يسعدني جدًا رؤيتك! (صيغة مألوفة)" },
        { dlgIdx: 0, fr: "Je te/vous laisse !", ar: "أستأذنك / أتركك الآن!" },
        { dlgIdx: 0, fr: "Au revoir, à bientôt !", ar: "إلى اللقاء، أراك قريبًا!" },
        { dlgIdx: 0, fr: "À la prochaine* !", ar: "إلى المرة القادمة! (أراك لاحقًا)" },
        { dlgIdx: 0, fr: "Dis bonjour à X. de ma part !", ar: "سلّم لي على فلان / بلّغه تحياتي!" },
        { dlgIdx: 0, fr: "Vous vous connaissez ?", ar: "هل تعرفان بعضكما؟" },
        { dlgIdx: 0, fr: "Vous connaissez... Alain ?", ar: "هل تعرف... آلان؟" },
        { dlgIdx: 0, fr: "Tu connais mon cousin ?", ar: "هل تعرف ابن عمي؟" },
        { dlgIdx: 0, fr: "— Alors, voici... Alain.", ar: "— إذن، ها هو... آلان." },
        { dlgIdx: 0, fr: "— Alain, mon cousin.", ar: "— آلان، ابن عمي." },
        { dlgIdx: 0, fr: "— Je te/vous présente Alain, mon cousin.", ar: "— أعرّفك بآلان، ابن عمي." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Les verbes pronominaux au présent (ص 70)",
          items: [
            { fr: "s'appeler : je (ne) m'appelle (pas), tu (ne) t'appelles (pas), il (ne) s'appelle (pas)", ar: "الأفعال الانعكاسية مع الضمائر المفردة: نضع الضمير الانعكاسي قبل الفعل، وفي النفي يحيط ne ... pas بالضمير والفعل معًا." },
            { fr: "s'appeler : nous (ne) nous appelons (pas), vous (ne) vous appelez (pas), ils (ne) s'appellent (pas)", ar: "مع ضمائر الجمع: nous nous / vous vous / ils se، لاحظ مضاعفة حرف l ما عدا مع nous وvous." },
            { fr: "se connaître : — Vous vous connaissez ? — Oui, nous nous connaissons bien.", ar: "فعل التبادل « يعرف بعضهما »: هل تعرفان بعضكما؟ — نعم، نعرف بعضنا جيدًا." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Les relations (ص 70)",
          arTitle: "العلاقات والمعارف",
          items: [
            { fr: "le voisin", ar: "الجار" },
            { fr: "la voisine", ar: "الجارة" },
            { fr: "les voisins", ar: "الجيران" },
            { fr: "le collègue", ar: "زميل العمل" },
            { fr: "la collègue (de travail)", ar: "زميلة العمل" },
            { fr: "une connaissance", ar: "معرفة (شخص نعرفه معرفة سطحية)" },
            { fr: "un ami < un grand ami", ar: "صديق < صديق مقرّب جدًا" },
            { fr: "une amie < une grande amie", ar: "صديقة < صديقة مقرّبة جدًا" }
          ]
        },
        {
          dlgIdx: 0,
          title: "La famille (ص 70)",
          arTitle: "الأسرة والأقارب",
          items: [
            { fr: "le père", ar: "الأب" },
            { fr: "la mère", ar: "الأم" },
            { fr: "les parents", ar: "الوالدان" },
            { fr: "le fils", ar: "الابن" },
            { fr: "la fille", ar: "الابنة" },
            { fr: "le frère", ar: "الأخ" },
            { fr: "la sœur", ar: "الأخت" },
            { fr: "l'oncle", ar: "العم / الخال" },
            { fr: "la tante", ar: "العمة / الخالة" },
            { fr: "le cousin", ar: "ابن العم / الخال" },
            { fr: "la cousine", ar: "ابنة العم / الخال" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarques de vocabulaire (ص 70) : 1. « Un grand(e) ami(e) » = un(e) très cher(chère) ami(e). — 2. Le mot « une connaissance » est toujours féminin (حتى لو كان المقصود رجلاً)." }
      ],
      activities: [
        {
          id: "u21_p71_1",
          dlgIdx: 0,
          page: 71,
          num: "1 (ص 71)",
          title: "Compréhension — الحوار (ص 71): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Noémie et Barbara sont de grandes amies.", ar: "نوييمي وبربارا صديقتان مقرّبتان جدًا.", answer: false, exp: "خطأ: نوييمي زميلة عمل سابقة (une ancienne collègue)، وليست من الأصدقاء المقربين جدًا." },
            { q: "2. Léo habite près de chez Barbara.", ar: "ليو يسكن بالقرب من منزل بربارا.", answer: true, exp: "صحيح: قدّمته بربارا قائلة « voici Léo, mon voisin » (جاري)." },
            { q: "3. Renaud vit probablement avec Noémie.", ar: "رونو يعيش على الأرجح مع نوييمي.", answer: true, exp: "صحيح: قالت لها بربارا في الوداع « Dis bonjour à Renaud de ma part ! »." }
          ]
        },
        {
          id: "u21_p71_2",
          dlgIdx: 0,
          page: 71,
          num: "2 (ص 71)",
          title: "Grammaire — أكمل الأفعال الانعكاسية في المضارع (ص 71)",
          type: "fill",
          items: [
            { prompt: "1a. Vous ___ ? (se connaître)", ar: "هل تعرفان بعضكما؟", answers: ["vous connaissez"], display: "vous connaissez" },
            { prompt: "1b. — Oui, nous ___ . (se connaître)", ar: "— نعم، نعرف بعضنا.", answers: ["nous connaissons"], display: "nous connaissons" },
            { prompt: "2a. Elle ___ de ses parents ? (s'occuper)", ar: "هل تعتني بوالديها؟", answers: ["s'occupe"], display: "s'occupe" },
            { prompt: "2b. — Non, elle ___ de ses enfants.", ar: "— لا، هي تعتني بأطفالها.", answers: ["s'occupe"], display: "s'occupe" },
            { prompt: "3a. Les enfants ___ bien ? (s'entendre)", ar: "هل يتفاهم الأطفال جيدًا؟", answers: ["s'entendent"], display: "s'entendent" },
            { prompt: "3b. — Non, ils ne ___ pas bien.", ar: "— لا، هم لا يتفاهمون جيدًا.", answers: ["s'entendent"], display: "s'entendent" },
            { prompt: "4a. Il ___ Fabrice ? (s'appeler)", ar: "هل اسمه فابريس؟", answers: ["s'appelle"], display: "s'appelle" },
            { prompt: "4b. — Non, il ___ Fabien.", ar: "— لا، اسمه فابيان.", answers: ["s'appelle"], display: "s'appelle" },
            { prompt: "5a. Tu ___ avec ta sœur ? (se disputer)", ar: "هل تتشاجر مع أختك؟", answers: ["te disputes"], display: "te disputes" },
            { prompt: "5b. — Oui, quelquefois je ___ avec elle.", ar: "— نعم، أحيانًا أتشاجر معها.", answers: ["me dispute"], display: "me dispute" },
            { prompt: "6a. Tu ___ au club de gym ? (s'inscrire)", ar: "هل تسجل في نادي الرياضة؟", answers: ["t'inscris"], display: "t'inscris" },
            { prompt: "6b. — Oui, je ___ maintenant.", ar: "— نعم، أسجل الآن.", answers: ["m'inscris"], display: "m'inscris" }
          ]
        },
        {
          id: "u21_p71_3",
          dlgIdx: 0,
          page: 71,
          num: "3 (ص 71)",
          title: "Vocabulaire — أكمل بالكلمة المناسبة (ص 71)",
          type: "fill",
          items: [
            { prompt: "1. Ils travaillent ensemble, ils sont ___ .", ar: "يعملان معًا، إذن هما زملاء عمل.", answers: ["collègues", "collègues de travail"], display: "collègues" },
            { prompt: "2. Rose habite à côté de chez moi, c'est ma ___ .", ar: "روز تسكن بجانبي، إنها جارتي.", answers: ["voisine"], display: "voisine" },
            { prompt: "3. Je connais un peu Léon, c'est une ___ .", ar: "أعرف ليون قليلاً، إنه مجرد معرفة.", answers: ["connaissance"], display: "connaissance" },
            { prompt: "4. Michel et François sont des ___ d'enfance.", ar: "ميشيل وفرانسوا أصدقاء طفولة.", answers: ["amis"], display: "amis" },
            { prompt: "5. Philippe est un ___ de Bruno, ils sont très proches.", ar: "فيليب صديق مقرّب من برونو، هما قريبان جدًا.", answers: ["grand ami", "ami"], display: "grand ami" }
          ]
        },
        {
          id: "u21_p71_4",
          dlgIdx: 0,
          page: 71,
          num: "4 (ص 71)",
          title: "Communication — ضع التعبيرات في مكانها بالحوار (ص 71)",
          type: "fill",
          items: [
            { prompt: "1a. Estelle ! ___ !", ar: "إيستيل! صباح الخير!", answers: ["Bonjour"], display: "Bonjour" },
            { prompt: "1b. — ___ ! ___ ! Ça va ?", ar: "— صباح الخير! يسعدني رؤيتك! كيف حالك؟", answers: ["Bonjour ! Ça fait plaisir de te voir", "Bonjour, ça fait plaisir de te voir", "Bonjour ! ça fait plaisir de te voir"], display: "Bonjour ! Ça fait plaisir de te voir" },
            { prompt: "1c. — Oui, ___ , merci, et toi ?", ar: "— نعم، بخير، شكرًا، وأنتِ؟", answers: ["bien", "très bien"], display: "bien" },
            { prompt: "2a. Vous vous ___ ?", ar: "هل تعرفان بعضكما؟", answers: ["connaissez"], display: "connaissez" },
            { prompt: "2b. — Non... — Alors, je te ___ Jules, mon frère. Vincent, mon cousin.", ar: "— لا... — إذن، أعرّفك بجول، أخي. وفانسان، ابن عمي.", answers: ["présente"], display: "présente" }
          ]
        }
      ],
      mission: "قابل صديقًا في الشارع وعرّفه على جارك أو ابن عمك، ثم استأذن للرحيل مبلّغًا سلامك لصديق مشترك (ص 70–71).",
      modelAnswer: "Tiens, bonjour Karim, ça fait plaisir de te voir ! Ça va ? Vous vous connaissez ? Voici Sami, mon voisin. Eh bien, mon bus arrive, je vous laisse. Bonne journée et à la prochaine ! Dis bonjour à Omar de ma part !"
    },

    22: {
      fullBook: true,
      bookPages: '72–73',
      dialogues: [
        {
          title: 'Monsieur « Catastrophe » (ص 72)',
          shortTitle: 'مسيو كارثة · ص 72',
          audio: './audio/u22_d1.mp3',
          image: './img/u22_d1.jpg',
          introEnd: 4.50,
          turns: [
            { speaker: "Louis", fr: "Oh pardon, madame ! Excusez-moi ! Je ne vous avais pas vue !", ar: "آه عفوًا يا مدام! معذرةً! لم أكن قد رأيتكِ!", clip: [4.55, 9.55] },
            { speaker: "Madame Rousseau", fr: "Ce n'est rien, monsieur. Il n'y a pas de mal !", ar: "لا بأس يا سيدي. لم يحدث شيء!", clip: [9.75, 14.80] },
            { speaker: "Louis (plus tard)", fr: "Je suis désolé d'être en retard ! J'avais oublié la réunion !", ar: "أنا آسف على التأخير! كنت قد نسيت الاجتماع!", clip: [18.95, 21.75] },
            { speaker: "Laurent", fr: "Ce n'est pas grave, nous n'avons pas encore commencé !", ar: "ليست مشكلة، لم نبدأ بعد!", clip: [23.50, 26.20] },
            { speaker: "Isabelle (en sortant du bureau)", fr: "Louis ! Louis !", ar: "لوي! لوي!", clip: [28.40, 29.95] },
            { speaker: "Louis", fr: "Isabelle ! Oh, pardon, excuse-moi, je ne t'avais pas entendue !", ar: "إيزابيل! آه، عفوًا، سامحيني، لم أكن قد سمعتكِ!", clip: [30.15, 32.50] }
          ]
        }
      ],
      cards: [
        ["Oh pardon, madame ! Excusez-moi !", "آه عفوًا يا مدام! معذرةً!"],
        ["Je ne vous avais pas vue !", "لم أكن قد رأيتكِ!"],
        ["Ce n'est rien, monsieur. Il n'y a pas de mal !", "لا بأس يا سيدي. لم يحدث شيء!"],
        ["Je suis désolé d'être en retard !", "أنا آسف على التأخير!"],
        ["J'avais oublié la réunion !", "كنت قد نسيت الاجتماع!"],
        ["Ce n'est pas grave, nous n'avons pas encore commencé !", "ليست مشكلة، لم نبدأ بعد!"],
        ["Excuse-moi, je ne t'avais pas entendue !", "سامحني، لم أكن قد سمعتك!"],
        ["Je suis vraiment désolé(e).", "أنا آسف جدًا حقًا."],
        ["Je vous en prie ! / Je t'en prie !", "العفو / لا عليك!"],
        ["Tu avais déjà lu ce livre ?", "هل كنت قد قرأت هذا الكتاب من قبل؟"]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Excusez-moi ! / Excuse-moi !", ar: "اعذرني! (للاحترام / بين الأصدقاء)" },
        { dlgIdx: 0, fr: "Pardon !", ar: "عفوًا / آسف!" },
        { dlgIdx: 0, fr: "Je ne vous avais pas vu(e)/vu(e)s. / Je ne t'avais pas vu(e).", ar: "لم أكن قد رأيتك(م)!" },
        { dlgIdx: 0, fr: "Je suis désolé(e) !", ar: "أنا آسف(ة)!" },
        { dlgIdx: 0, fr: "Je suis vraiment désolé(e).", ar: "أنا آسف(ة) جدًا." },
        { dlgIdx: 0, fr: "— Ce n'est rien !", ar: "— لا بأس / لا شيء!" },
        { dlgIdx: 0, fr: "— Il n'y a pas de mal !", ar: "— لم يحدث ضرر / لا عليك!" },
        { dlgIdx: 0, fr: "— Je vous en prie ! / Je t'en prie !", ar: "— العفو / تفضل لا بأس!" },
        { dlgIdx: 0, fr: "— Ce n'est pas grave !", ar: "— ليست مشكلة / الأمر بسيط!" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le plus-que-parfait (ص 72)",
          items: [
            { fr: "Même structure que le passé composé, mais l'auxiliaire « être » ou « avoir » est à l'imparfait.", ar: "يتكون الماضي التام (plus-que-parfait) مثل الماضي المركب، لكن الفعل المساعد être أو avoir يكون في زمن الماضي الناقص (imparfait)." },
            { fr: "prendre : j'avais pris, tu avais pris, il avait pris, nous avions pris, vous aviez pris, ils avaient pris", ar: "مع avoir: نضع j'avais / tu avais... ثم اسم المفعول (pris)." },
            { fr: "aller : j'étais allé, tu étais allé, il était allé, nous étions allés, vous étiez allés, ils étaient allés", ar: "مع être: نضع j'étais / tu étais... ويتبع اسم المفعول الفاعل في النوع والعدد." },
            { fr: "On peut ajouter un adverbe : Tu avais déjà lu ce livre ? Nous avions toujours imaginé... Ce jour-là, j'avais mal dormi.", ar: "يمكن إضافة ظرف بين المساعد واسم المفعول: déjà، toujours، mal..." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Quelques actions quotidiennes (ص 72)",
          arTitle: "أفعال يومية",
          items: [
            { fr: "se lever", ar: "يستيقظ / ينهض" },
            { fr: "se préparer", ar: "يستعد / يجهز نفسه" },
            { fr: "partir de la maison", ar: "يغادر المنزل" },
            { fr: "emmener les enfants à l'école", ar: "يوصل الأطفال إلى المدرسة" },
            { fr: "prendre le train", ar: "يركب القطار" },
            { fr: "prendre le bus", ar: "يركب الحافلة" },
            { fr: "prendre la voiture", ar: "يأخذ السيارة" },
            { fr: "aller au bureau, le matin", ar: "يذهب إلى المكتب صباحًا" },
            { fr: "avoir une réunion", ar: "لديه اجتماع" },
            { fr: "quitter le bureau, le soir", ar: "يغادر المكتب مساءً" },
            { fr: "heurter quelqu'un dans la rue", ar: "يصطدم بشخص في الشارع" },
            { fr: "attendre le bus", ar: "ينتظر الحافلة" },
            { fr: "attendre le train", ar: "ينتظر القطار" },
            { fr: "rentrer à la maison", ar: "يعود إلى البيت" },
            { fr: "rentrer chez soi", ar: "يعود إلى بيته" },
            { fr: "regarder la télévision", ar: "يشاهد التلفاز" },
            { fr: "lire le journal", ar: "يقرأ الجريدة" }
          ]
        }
      ],
      activities: [
        {
          id: "u22_p73_1",
          dlgIdx: 0,
          page: 73,
          num: "1 (ص 73)",
          title: "Compréhension — الحوار (ص 73): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Louis a heurté une dame dans la rue.", ar: "لوي اصطدم بسيدة في الشارع.", answer: true, exp: "صحيح: اصطدم بمدام روسو واعتذر لها « Je ne vous avais pas vue ! »." },
            { q: "2. La réunion est déjà finie.", ar: "الاجتماع قد انتهى بالفعل.", answer: false, exp: "خطأ: قال لوران « nous n'avons pas encore commencé ! » (لم نبدأ بعد)." },
            { q: "3. Louis ne voit pas Isabelle.", ar: "لوي لا يرى إيزابيل.", answer: false, exp: "خطأ: هو لم يسمعها في البداية (« je ne t'avais pas entendue ») ثم التفت ورآها واعتذر." }
          ]
        },
        {
          id: "u22_p73_2",
          dlgIdx: 0,
          page: 73,
          num: "2 (ص 73)",
          title: "Grammaire — أكمل الجمل بزمن الماضي التام (plus-que-parfait) (ص 73)",
          type: "fill",
          items: [
            { prompt: "1a. Vous ___ déjà... (voir)", ar: "هل كنتم قد رأيتم (المساعد)...", answers: ["aviez"], display: "aviez" },
            { prompt: "1b. ... ___ ce film ? (voir)", ar: "... هذا الفيلم من قبل؟ (اسم المفعول)", answers: ["vu"], display: "vu" },
            { prompt: "2. Ils ___ leur maison. (vendre)", ar: "كانوا قد باعوا منزلهم.", answers: ["avaient vendu"], display: "avaient vendu" },
            { prompt: "3. Il ___ en Grèce. (aller)", ar: "كان قد ذهب إلى اليونان.", answers: ["était allé"], display: "était allé" },
            { prompt: "4. Tu ___ le train. (prendre)", ar: "كنت قد ركبت القطار.", answers: ["avais pris"], display: "avais pris" },
            { prompt: "5. Ils ___ avant moi. (rentrer)", ar: "كانوا قد عادوا قبلي.", answers: ["étaient rentrés"], display: "étaient rentrés" },
            { prompt: "6. J' ___ avant mon collègue. (arriver)", ar: "كنت قد وصلت قبل زميلي.", answers: ["étais arrivé", "étais arrivée"], display: "étais arrivé(e)" },
            { prompt: "7a. Elle ___ déjà... (lire)", ar: "كانت قد قرأت (المساعد)...", answers: ["avait"], display: "avait" },
            { prompt: "7b. ... ___ le journal. (lire)", ar: "... الجريدة بالفعل. (اسم المفعول)", answers: ["lu"], display: "lu" }
          ]
        },
        {
          id: "u22_p73_3",
          dlgIdx: 0,
          page: 73,
          num: "3 (ص 73)",
          title: "Vocabulaire — اختر الإجابة الصحيحة (ص 73)",
          type: "mcq_group",
          items: [
            { q: "1. Il ___ de la maison à 7 heures et demie.", ar: "يغادر المنزل الساعة 7:30.", options: ["part", "prend"], answer: "part", exp: "نقول partir de la maison (يغادر المنزل)." },
            { q: "2. Il ___ le bus.", ar: "يركب الحافلة.", options: ["prend", "va"], answer: "prend", exp: "نقول prendre le bus (يركب الحافلة)." },
            { q: "3. Il ___ au bureau vers 8 heures et demie.", ar: "يصل إلى المكتب حوالي الساعة 8:30.", options: ["part", "arrive"], answer: "arrive", exp: "arriver au bureau = يصل إلى المكتب." },
            { q: "4. Il ___ une réunion à 10 heures.", ar: "لديه اجتماع الساعة 10.", options: ["a", "prend"], answer: "a", exp: "avoir une réunion = لديه اجتماع." },
            { q: "5. Il ___ le bureau vers 18 heures.", ar: "يغادر المكتب حوالي الساعة 18.", options: ["quitte", "attend"], answer: "quitte", exp: "quitter le bureau = يغادر المكتب." },
            { q: "6. Il ___ à la maison vers 19 heures.", ar: "يعود إلى البيت حوالي الساعة 19.", options: ["part", "rentre"], answer: "rentre", exp: "rentrer à la maison = يعود إلى البيت." },
            { q: "7. Il ___ la télévision.", ar: "يشاهد التلفاز.", options: ["regarde", "lit"], answer: "regarde", exp: "regarder la télévision = يشاهد التلفاز." }
          ]
        },
        {
          id: "u22_p73_4",
          dlgIdx: 0,
          page: 73,
          num: "4 (ص 73)",
          title: "Communication — ماذا يقولون في المواقف المصورة؟ (ص 73)",
          type: "fill",
          items: [
            { prompt: "1a. (رجلان يصطدمان عند الباب) — ___ !", ar: "اعتذر عن الاصطدام: آسف! لم أكن قد رأيتك!", answers: ["Oh pardon, excusez-moi ! Je ne vous avais pas vu !", "Pardon ! Je ne vous avais pas vu !", "Excusez-moi ! Je ne vous avais pas vu !", "Pardon, excuse-moi !"], display: "Oh pardon ! Excusez-moi, je ne vous avais pas vu !" },
            { prompt: "1b. (الرد المهذب على الاعتذار) — ___ !", ar: "رد مطمئن: لا بأس! لم يحدث شيء!", answers: ["Ce n'est rien !", "Il n'y a pas de mal !", "Ce n'est pas grave !", "Je vous en prie !"], display: "Ce n'est rien, il n'y a pas de mal !" },
            { prompt: "2a. (سيدة تصل متأخرة إلى المطعم) — ___ !", ar: "اعتذر عن التأخير: أنا آسفة جدًا على التأخير!", answers: ["Je suis désolée d'être en retard !", "Je suis vraiment désolée d'être en retard !", "Excusez-moi d'être en retard !", "Je suis désolée !"], display: "Je suis vraiment désolée d'être en retard !" },
            { prompt: "2b. (رد الأصدقاء على الطاولة) — ___ !", ar: "رد مطمئن: ليست مشكلة!", answers: ["Ce n'est pas grave !", "Ce n'est rien !", "Je t'en prie !", "Nous n'avons pas encore commencé !"], display: "Ce n'est pas grave !" }
          ]
        }
      ],
      mission: "اعتذر في موقفين مختلفين: عند الاصطدام بشخص بالخطأ، وعند التأخر عن اجتماع، ثم رد على اعتذار بصيغ مهذبة (ص 72–73).",
      modelAnswer: "Oh pardon, madame ! Excusez-moi, je ne vous avais pas vue ! — Ce n'est rien, il n'y a pas de mal ! — Et pour la réunion : Je suis vraiment désolé d'être en retard, j'avais oublié le rendez-vous. — Ce n'est pas grave !"
    },

    23: {
      fullBook: true,
      bookPages: '74–77',
      dialogues: [
        {
          title: '1. Un ami téléphone (ص 74)',
          shortTitle: 'صديق يتصل · ص 74',
          audio: './audio/u23_d1.mp3',
          image: './img/u23_d1.jpg',
          introEnd: 5.35,
          turns: [
            { speaker: "Madame Vérot", fr: "Oui, allô ?", ar: "نعم، ألو؟", clip: [5.40, 6.05] },
            { speaker: "Vincent", fr: "Bonjour, madame, est-ce que je pourrais parler à Guillaume, s'il vous plaît ?", ar: "صباح الخير يا مدام، هل يمكنني التحدث إلى جيوم، من فضلك؟", clip: [6.50, 9.55] },
            { speaker: "Mme Vérot", fr: "Ah, je suis désolée, Guillaume n'est pas là. Je peux prendre un message ?", ar: "آه، أنا آسفة، جيوم ليس هنا. هل يمكنني أخذ رسالة؟", clip: [9.75, 12.10] },
            { speaker: "Vincent", fr: "Oui, je suis Vincent, un copain* de fac*. Est-ce que Guillaume peut me rappeler sur mon mobile ?", ar: "نعم، أنا فانسان، زميل من الجامعة. هل يمكن لجيوم أن يعاود الاتصال بي على هاتفي المحمول؟", clip: [14.35, 19.80] },
            { speaker: "Mme Vérot", fr: "Il a votre numéro ?", ar: "هل لديه رقمك؟", clip: [19.85, 20.50] },
            { speaker: "Vincent", fr: "Oui, oui !", ar: "نعم، نعم!", clip: [20.75, 21.35] },
            { speaker: "Mme Vérot", fr: "D'accord, je lui dirai !", ar: "حسنًا، سأخبره!", clip: [21.50, 22.90] },
            { speaker: "Vincent", fr: "Merci madame, au revoir !", ar: "شكرًا يا مدام، إلى اللقاء!", clip: [23.15, 24.50] }
          ]
        },
        {
          title: '2. Dans une entreprise (ص 76)',
          shortTitle: 'في شركة · ص 76',
          audio: './audio/u23_d2.mp3',
          image: './img/u23_d2.jpg',
          introEnd: 5.50,
          turns: [
            { speaker: "La standardiste", fr: "Société Reflex, bonjour !", ar: "شركة ريفليكس، صباح الخير!", clip: [5.55, 7.10] },
            { speaker: "Lucien", fr: "Bonjour, madame, je voudrais parler à Daniel Rodin, s'il vous plaît.", ar: "صباح الخير يا مدام، أريد التحدث إلى دانييل رودان، من فضلك.", clip: [7.25, 9.50] },
            { speaker: "La standardiste", fr: "Oui, monsieur, c'est de la part de qui ?", ar: "نعم يا سيدي، من المتحدث (من طرف من)؟", clip: [9.60, 12.35] },
            { speaker: "Lucien", fr: "De la part de Frédéric Lemaître.", ar: "من طرف فريديريك لومتر.", clip: [14.50, 15.95] },
            { speaker: "La standardiste", fr: "Ne quittez pas, je vous le passe. (...) Je suis désolée, son poste est occupé. Vous patientez ? Vous voulez laisser un message ?", ar: "لا تغلق الخط، سأحوّلك إليه. (...) أنا آسفة، خطه الداخلي مشغول. هل تنتظر؟ هل تريد ترك رسالة؟", clip: [16.50, 24.90] },
            { speaker: "Lucien", fr: "Non merci, je le rappellerai plus tard.", ar: "لا شكرًا، سأعاود الاتصال به لاحقًا.", clip: [25.05, 27.85] }
          ]
        }
      ],
      cards: [
        ["Est-ce que je pourrais parler à Guillaume, s'il vous plaît ?", "هل يمكنني التحدث إلى جيوم، من فضلك؟"],
        ["Guillaume n'est pas là. Je peux prendre un message ?", "جيوم ليس هنا. هل يمكنني أخذ رسالة؟"],
        ["Est-ce que Guillaume peut me rappeler sur mon mobile ?", "هل يمكن لجيوم أن يعاود الاتصال بي على الموبايل؟"],
        ["D'accord, je lui dirai !", "حسنًا، سأخبره!"],
        ["Société Reflex, bonjour !", "شركة ريفليكس، صباح الخير!"],
        ["C'est de la part de qui ?", "من المتصل؟ (من طرف من؟)"],
        ["Ne quittez pas, je vous le passe.", "لا تغلق الخط، سأحوّلك إليه."],
        ["Je suis désolée, son poste est occupé.", "آسفة، خطه مشغول."],
        ["Vous patientez ? Vous voulez laisser un message ?", "هل تنتظر؟ هل تريد ترك رسالة؟"],
        ["Non merci, je le rappellerai plus tard.", "لا شكرًا، سأعاود الاتصال به لاحقًا."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Est-ce que je pourrais parler à... ?", ar: "هل يمكنني التحدث إلى...؟ (طلب مهذب جدًا)" },
        { dlgIdx: 0, fr: "Est-ce que je peux parler à... ?", ar: "هل أستطيع التحدث إلى...؟" },
        { dlgIdx: 0, fr: "Est-ce que... Daniel est là ?", ar: "هل... دانييل موجود؟" },
        { dlgIdx: 0, fr: "Il/Elle peut me rappeler au... 01 45 44 87 00.", ar: "هل يمكنه/ها معاودة الاتصال بي على رقم..." },
        { dlgIdx: 0, fr: "— Non, il n'est pas là. Je peux prendre un message ?", ar: "— لا، ليس هنا. هل يمكنني أخذ رسالة؟" },
        { dlgIdx: 1, fr: "Je voudrais parler à...", ar: "أريد التحدث إلى..." },
        { dlgIdx: 1, fr: "C'est de la part de qui ?", ar: "من طرف من؟ (من المتصل؟)" },
        { dlgIdx: 1, fr: "Ne quittez pas !", ar: "لا تغلق الخط! (ابق على الخط)" },
        { dlgIdx: 1, fr: "Je vous le/la passe !", ar: "سأحوّلك إليه/إليها!" },
        { dlgIdx: 1, fr: "Son poste est occupé.", ar: "خطه الداخلي مشغول." },
        { dlgIdx: 1, fr: "Vous patientez ?", ar: "هل تنتظر على الخط؟" },
        { dlgIdx: 1, fr: "Vous voulez laisser un message ?", ar: "هل تريد ترك رسالة؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Les pronoms personnels indirects (ص 74)",
          items: [
            { fr: "Je dirai à Alain de vous rappeler. → Je lui dirai.", ar: "للمفرد العاقل المسبوق بـ à نستخدم الضمير غير المباشر lui (له / لها)." },
            { fr: "Vous laissez un message à Léa. → Vous lui laissez un message.", ar: "يوضع الضمير lui قبل الفعل المصرّف." },
            { fr: "Nous parlerons à nos amis. → Nous leur parlerons.", ar: "للجمع العاقل المسبوق بـ à نستخدم leur (لهم / لهن)." },
            { fr: "Je peux lui envoyer une lettre. Vous voulez lui parler ?", ar: "إذا كان في الجملة فعلان (مصرّف + مصدر) يوضع الضمير قبل المصدر." }
          ]
        },
        {
          dlgIdx: 1,
          title: "Les doubles pronoms personnels (ص 76)",
          items: [
            { fr: "Je vous le passe. / Elle me le donne. / Je te l'apporte. / Ils nous la prêtent.", ar: "مع الضمائر me / te / nous / vous يأتي الضمير غير المباشر أولاً ثم le / la / l' / les." },
            { fr: "Mais : Je le lui donne. / Il la lui offre. / Nous le leur expliquons.", ar: "لكن مع lui وleur ينعكس الترتيب: يأتي المفعول المباشر (le / la / les) أولاً ثم lui / leur." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Téléphoner — الهاتف والرسائل (ص 74)",
          arTitle: "الهاتف المحمول والرسائل",
          items: [
            { fr: "le mobile = le portable", ar: "الهاتف المحمول (الموبايل)" },
            { fr: "appeler quelqu'un sur son mobile = son portable", ar: "الاتصال بشخص على هاتفه المحمول" },
            { fr: "le numéro de téléphone", ar: "رقم الهاتف" },
            { fr: "le numéro de mobile = de portable", ar: "رقم الهاتف المحمول" },
            { fr: "consulter le répondeur", ar: "فحص البريد الصوتي (الرد الآلي)" },
            { fr: "prendre un message", ar: "أخذ رسالة" },
            { fr: "laisser un message sur le répondeur", ar: "ترك رسالة على البريد الصوتي" },
            { fr: "envoyer un SMS", ar: "إرسال رسالة نصية" },
            { fr: "recevoir un SMS", ar: "استلام رسالة نصية" },
            { fr: "répondre au téléphone", ar: "الرد على الهاتف" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Dans une entreprise (ص 76)",
          arTitle: "في الشركة (السنترال)",
          items: [
            { fr: "le standard (= l'accueil, la réception)", ar: "السنترال (الاستقبال)" },
            { fr: "le/la standardiste répond aux appels", ar: "موظف/موظفة السنترال يرد على المكالمات" },
            { fr: "le poste", ar: "التحويلة / الخط الداخلي" },
            { fr: "la ligne", ar: "خط الهاتف" },
            { fr: "être occupé = être en ligne", ar: "مشغول (في مكالمة)" },
            { fr: "appeler quelqu'un", ar: "يتصل بشخص" },
            { fr: "téléphoner à quelqu'un", ar: "يهاتف شخصًا" },
            { fr: "rappeler quelqu'un plus tard", ar: "يعاود الاتصال بشخص لاحقًا" },
            { fr: "patienter (= attendre)", ar: "ينتظر / يصبر" },
            { fr: "prendre un message", ar: "يأخذ رسالة" },
            { fr: "laisser un message", ar: "يترك رسالة" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarques de vocabulaire (ص 74) : 1. « Un copain », « une copine » sont des termes familiers pour « ami(e) ». — 2. « La fac » = la faculté = l'université." },
        { dlgIdx: 1, text: "Remarque de grammaire (ص 76) : Attention à la construction des verbes : « téléphoner à quelqu'un » (« je lui/leur téléphone ») et « appeler quelqu'un » (« je l'/les appelle »)." }
      ],
      activities: [
        {
          id: "u23_p75_1",
          dlgIdx: 0,
          page: 75,
          num: "1 (ص 75)",
          title: "Compréhension — الحوار 1 (ص 75): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Guillaume est absent.", ar: "جيوم غائب (غير موجود).", answer: true, exp: "صحيح: قالت مدام فيرو « Guillaume n'est pas là »." },
            { q: "2. Vincent a un portable.", ar: "فانسان لديه هاتف محمول.", answer: true, exp: "صحيح: طلب أن يعاود الاتصال به « sur mon mobile » (mobile = portable)." },
            { q: "3. Guillaume n'a pas le numéro de portable de Vincent.", ar: "جيوم لا يملك رقم هاتف فانسان المحمول.", answer: false, exp: "خطأ: سألته « Il a votre numéro ? » فأجاب فانسان « Oui, oui ! »." }
          ]
        },
        {
          id: "u23_p75_2",
          dlgIdx: 0,
          page: 75,
          num: "2 (ص 75)",
          title: "Grammaire — أجب باستخدام « lui » أو « leur » مع الانتباه للأزمنة (ص 75)",
          type: "fill",
          items: [
            { prompt: "1. Vous téléphonez à Bertrand ? — Oui, je ___ .", ar: "نعم، أتصل به.", answers: ["lui téléphone"], display: "lui téléphone" },
            { prompt: "2. Tu diras à ton fils que Pierre a téléphoné ? — Oui, je ___ que Pierre a téléphoné.", ar: "نعم، سأقول له إن بيير اتصل.", answers: ["lui dirai"], display: "lui dirai" },
            { prompt: "3. Tu voudrais parler à Véronique ? — Oui, je ___ .", ar: "نعم، أريد أن أكلمها.", answers: ["voudrais lui parler"], display: "voudrais lui parler" },
            { prompt: "4. Tu demanderas l'adresse à tes parents ? — Oui, je ___ .", ar: "نعم، سأسألهم العنوان.", answers: ["leur demanderai l'adresse", "la leur demanderai"], display: "leur demanderai l'adresse" },
            { prompt: "5. Vous donnerez le message à Colette ? — Oui, je ___ .", ar: "نعم، سأعطيها الرسالة.", answers: ["lui donnerai le message", "le lui donnerai"], display: "lui donnerai le message" },
            { prompt: "6. Vous devez écrire à Brice et Juliette ? — Oui, je ___ .", ar: "نعم، يجب أن أكتب لهما.", answers: ["dois leur écrire"], display: "dois leur écrire" }
          ]
        },
        {
          id: "u23_p75_3",
          dlgIdx: 0,
          page: 75,
          num: "3 (ص 75)",
          title: "Vocabulaire — اختر الإجابة الصحيحة (ص 75)",
          type: "mcq_group",
          items: [
            { q: "1. Vous avez un mobile ?", ar: "هل لديك موبايل؟", options: ["a. Oui, j'ai un portable.", "b. Oui, j'ai un répondeur."], answer: "a. Oui, j'ai un portable.", exp: "le mobile = le portable." },
            { q: "2. Tu as laissé un message ?", ar: "هل تركت رسالة؟", options: ["a. Oui, sur son SMS.", "b. Oui, sur son répondeur."], answer: "b. Oui, sur son répondeur.", exp: "نترك رسالة صوتية sur le répondeur." },
            { q: "3. Vous avez son numéro de portable ?", ar: "هل لديك رقم موبايله؟", options: ["a. Oui, il a un mobile.", "b. Oui, c'est le 06 08 07 09 00."], answer: "b. Oui, c'est le 06 08 07 09 00.", exp: "في فرنسا تبدأ أرقام الهواتف المحمولة بـ 06 أو 07." },
            { q: "4. Tu as consulté ton répondeur ?", ar: "هل تفقدت بريدك الصوتي؟", options: ["a. Oui, et je n'ai pas de message.", "b. Oui, j'ai envoyé un message."], answer: "a. Oui, et je n'ai pas de message.", exp: "consulter le répondeur = تفقد الرسائل الواردة." }
          ]
        },
        {
          id: "u23_p75_4",
          dlgIdx: 0,
          page: 75,
          num: "4 (ص 75)",
          title: "Communication — أكمل بفعل مناسب (ص 75)",
          type: "fill",
          items: [
            { prompt: "1. Est-ce que je ___ parler à Bérengère, s'il vous plaît ?", ar: "هل يمكنني التحدث إلى بيرانجير؟", answers: ["pourrais", "peux"], display: "pourrais / peux" },
            { prompt: "2. Est-ce que Paul ___ là ?", ar: "هل بول موجود؟", answers: ["est"], display: "est" },
            { prompt: "3. Je peux ___ un message ?", ar: "هل يمكنني أخذ رسالة؟", answers: ["prendre"], display: "prendre" },
            { prompt: "4. Lucie peut me ___ sur mon mobile ?", ar: "هل يمكن للوسي معاودة الاتصال بي على موبايلي؟", answers: ["rappeler"], display: "rappeler" },
            { prompt: "5. Est-ce que je peux ___ à Simon, s'il vous plaît ?", ar: "هل يمكنني التحدث إلى سيمون؟", answers: ["parler"], display: "parler" }
          ]
        },
        {
          id: "u23_p75_5",
          dlgIdx: 0,
          page: 75,
          num: "5 (ص 75)",
          title: "À vous ! — تتصل بمنزل صديقك وهو غير موجود، وتطلب أن يعاود الاتصال بك",
          type: "open"
        },
        {
          id: "u23_p77_1",
          dlgIdx: 1,
          page: 77,
          num: "1 (ص 77)",
          title: "Compréhension — الحوار 2 (ص 77): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Daniel Rodin n'est pas disponible.", ar: "دانييل رودان غير متاح.", answer: true, exp: "صحيح: قالت الموظفة « son poste est occupé » (خطه مشغول)." },
            { q: "2. Lucien ne laisse pas de message.", ar: "لوسيان لا يترك رسالة.", answer: true, exp: "صحيح: قال « Non merci, je le rappellerai plus tard. »." },
            { q: "3. Lucien téléphonera plus tard à Daniel Rodin.", ar: "سيتصل لوسيان بدانييل رودان لاحقًا.", answer: true, exp: "صحيح: « je le rappellerai plus tard »." }
          ]
        },
        {
          id: "u23_p77_2",
          dlgIdx: 1,
          page: 77,
          num: "2 (ص 77)",
          title: "Grammaire — حوّل باستخدام الضمائر المزدوجة (ص 77)",
          type: "fill",
          items: [
            { prompt: "1. Je vous passe Gilles. → Je ___ .", ar: "أحوّله إليكم.", answers: ["vous le passe"], display: "vous le passe" },
            { prompt: "2. Je vous passe Catherine. → Je ___ .", ar: "أحوّلها إليكم.", answers: ["vous la passe"], display: "vous la passe" },
            { prompt: "3. Il m'apporte le livre. → Il ___ .", ar: "يحضره لي.", answers: ["me l'apporte"], display: "me l'apporte" },
            { prompt: "4. Nous te donnons l'adresse. → Nous ___ .", ar: "نعطيها لك.", answers: ["te la donnons"], display: "te la donnons" },
            { prompt: "5. Tu me rends les stylos. → Tu ___ .", ar: "تعيدها لي.", answers: ["me les rends"], display: "me les rends" },
            { prompt: "6. Je lui donne le renseignement. → Je ___ .", ar: "أعطيه له/لها.", answers: ["le lui donne"], display: "le lui donne" },
            { prompt: "7. Il leur demande le numéro. → Il ___ .", ar: "يطلبها منهم.", answers: ["le leur demande"], display: "le leur demande" },
            { prompt: "8. Elle lui explique le projet. → Elle ___ .", ar: "تشرحه له/لها.", answers: ["le lui explique"], display: "le lui explique" }
          ]
        },
        {
          id: "u23_p77_3",
          dlgIdx: 1,
          page: 77,
          num: "3 (ص 77)",
          title: "Vocabulaire — عبّر عن نفس المعنى بطريقة أخرى (ص 77)",
          type: "fill",
          items: [
            { prompt: "1. Vous attendez quelques instants ? → ___", ar: "استخدم فعل patienter.", answers: ["Vous patientez ?", "Vous patientez"], display: "Vous patientez ?" },
            { prompt: "2. Je téléphone à mon collègue. → ___", ar: "استخدم فعل appeler.", answers: ["J'appelle mon collègue.", "J'appelle mon collègue"], display: "J'appelle mon collègue." },
            { prompt: "3. Le poste est occupé. → ___", ar: "استخدم كلمة ligne.", answers: ["La ligne est occupée.", "Il est en ligne.", "La ligne est occupée"], display: "La ligne est occupée." },
            { prompt: "4. Monsieur Martin est en ligne. → ___", ar: "استخدم كلمة occupé.", answers: ["Monsieur Martin est occupé.", "Son poste est occupé.", "Monsieur Martin est occupé"], display: "Monsieur Martin est occupé." },
            { prompt: "5. J'attends Madame Mureau à la réception. → ___", ar: "استخدم standard أو accueil.", answers: ["J'attends Madame Mureau au standard.", "J'attends Madame Mureau à l'accueil.", "Je patiente au standard."], display: "J'attends Madame Mureau au standard." }
          ]
        },
        {
          id: "u23_p77_4",
          dlgIdx: 1,
          page: 77,
          num: "4 (ص 77)",
          title: "Communication — رتب جمل المكالمة بالترتيب الصحيح (ص 77)",
          type: "order",
          q: "رتّب جمل الحوار الهاتفي في الشركة بالترتيب الصحيح:",
          ar: "اضغط الجمل من البداية حتى نهاية المكالمة.",
          tokens: [
            "De la part de Clément Guéraud.",
            "Oui, monsieur, c'est de la part de qui ?",
            "Non merci, je le rappellerai plus tard.",
            "Bonjour, je voudrais parler à Philippe Dubreuil, s'il vous plaît.",
            "Ne quittez pas, je vous le passe. (...) Son poste est occupé, vous patientez ?"
          ],
          answer: [
            "Bonjour, je voudrais parler à Philippe Dubreuil, s'il vous plaît.",
            "Oui, monsieur, c'est de la part de qui ?",
            "De la part de Clément Guéraud.",
            "Ne quittez pas, je vous le passe. (...) Son poste est occupé, vous patientez ?",
            "Non merci, je le rappellerai plus tard."
          ],
          full: "d → b → e → a → c",
          exp: "الترتيب المنطقي للمكالمة: طلب الشخص ← السؤال عن المتصل ← ذكر الاسم ← محاولة التحويل والاعتذار ← قرار المعاودة لاحقًا."
        },
        {
          id: "u23_p77_5",
          dlgIdx: 1,
          page: 77,
          num: "5 (ص 77)",
          title: "À vous ! — ما الجملة التي تستخدمها في هذه المواقف الهاتفية؟ (ص 77)",
          type: "open"
        }
      ],
      mission: "1) اتصل بمنزل صديقك واطلب التحدث إليه واترك رقمك لمعاودة الاتصال (ص 75). 2) اتصل بشركة لطلب مدير، واسأل الموظفة ثم تقرر الاتصال لاحقًا (ص 77).",
      modelAnswer: "Bonjour madame, est-ce que je pourrais parler à Guillaume, s'il vous plaît ? Il n'est pas là ? Est-ce qu'il peut me rappeler au 06 12 34 56 78 ? — Et en entreprise : Bonjour madame, je voudrais parler à M. Rodin, c'est de la part de Karim. Son poste est occupé ? Non merci, je le rappellerai plus tard."
    },

    24: {
      fullBook: true,
      bookPages: '78–81',
      dialogues: [
        {
          title: '1. Au club de gym (ص 78)',
          shortTitle: 'نادي الرياضة · ص 78',
          audio: './audio/u24_d1.mp3',
          image: './img/u24_d1.jpg',
          introEnd: 4.40,
          turns: [
            { speaker: "Maxime", fr: "Tendez les bras... relâchez !", ar: "مدّوا ذراعيكم... استرخوا!", clip: [4.45, 7.40] },
            { speaker: "Corinne", fr: "Ouh, c'est fatigant !", ar: "أوه، هذا متعب!", clip: [7.50, 9.65] },
            { speaker: "Maxime", fr: "Soufflez ! Levez la jambe droite, baissez-la ! Vous allez faire le même mouvement dix fois de suite.", ar: "أخرجوا الزفير! ارفعوا الساق اليمنى، أنزلوها! ستفعلون نفس الحركة عشر مرات متتالية.", clip: [9.95, 17.70] },
            { speaker: "Corinne", fr: "Dix fois !", ar: "عشر مرات!", clip: [19.40, 20.40] },
            { speaker: "Maxime", fr: "N'oubliez pas de souffler ! Voilà. Ça suffit. Maintenant, allongez-vous par terre, les pieds au sol.", ar: "لا تنسَوا الزفير! هكذا. يكفي هذا. الآن، استلقوا على الأرض والقدمان ملامستان للأرض.", clip: [20.70, 28.45] },
            { speaker: "Corinne", fr: "Ça fait du bien de s'allonger ! Je suis crevée* !", ar: "الاستلقاء مريح جدًا! أنا منهكة تمامًا!", clip: [28.70, 31.65] },
            { speaker: "Maxime", fr: "Nous allons faire quelques abdominaux.", ar: "سنقوم ببعض تمارين البطن.", clip: [34.25, 36.20] },
            { speaker: "Corinne", fr: "Oh non !... Je vais avoir des courbatures !", ar: "يا إلهي لا!... سأصاب بآلام عضلية!", clip: [36.35, 39.35] },
            { speaker: "Maxime", fr: "Mais pourquoi est-ce que vous prenez des cours de gym, alors ?!", ar: "ولكن لماذا تأخذين دروس رياضة إذن؟!", clip: [39.60, 41.80] }
          ]
        },
        {
          title: '2. Dans un jardin public (ص 80)',
          shortTitle: 'في الحديقة · ص 80',
          audio: './audio/u24_d2.mp3',
          image: './img/u24_d2.jpg',
          introEnd: 4.15,
          turns: [
            { speaker: "La mère", fr: "Jules, viens avec moi, nous allons au parc.", ar: "جول، تعالَ معي، نحن ذاهبون إلى الحديقة.", clip: [4.20, 7.00] },
            { speaker: "La mère (un peu plus tard)", fr: "Allez, va jouer ! Regarde, il y a Anaïs, qui veut certainement jouer avec toi.", ar: "هيا، اذهب للعب! انظر، هناك أناييس، التي تريد بالتأكيد اللعب معك.", clip: [9.75, 14.50] },
            { speaker: "Anaïs", fr: "Jules ! Viens jouer avec moi ! Mets-toi là et puis je vais te lancer le ballon et tu vas l'attraper.", ar: "جول! تعالَ العب معي! قف هناك وسأرمي لك الكرة وأنت ستلتقطها.", clip: [15.20, 21.60] },
            { speaker: "Jules", fr: "Vas-y, lance-moi le ballon !", ar: "هيا، ارمِ لي الكرة!", clip: [23.35, 25.40] },
            { speaker: "La mère (encore un peu plus tard)", fr: "Qu'est-ce que tu as trouvé dans le sable ? Un vieux papier ? Ne le mets pas dans ta bouche, c'est sale !", ar: "ماذا وجدت في الرمل؟ ورقة قديمة؟ لا تضعها في فمك، إنها متسخة!", clip: [27.10, 32.95] }
          ]
        }
      ],
      cards: [
        ["Tendez les bras... relâchez !", "مدّوا ذراعيكم... استرخوا!"],
        ["Levez la jambe droite, baissez-la !", "ارفعوا الساق اليمنى، أنزلوها!"],
        ["N'oubliez pas de souffler !", "لا تنسَوا الزفير!"],
        ["Maintenant, allongez-vous par terre.", "الآن، استلقوا على الأرض."],
        ["Nous allons faire quelques abdominaux.", "سنقوم ببعض تمارين البطن."],
        ["Je vais avoir des courbatures !", "سأصاب بآلام عضلية!"],
        ["Jules, viens avec moi, nous allons au parc.", "جول، تعالَ معي، نحن ذاهبون إلى الحديقة."],
        ["Mets-toi là et attrape le ballon !", "قف هنا والتقط الكرة!"],
        ["Vas-y, lance-moi le ballon !", "هيا، ارمِ لي الكرة!"],
        ["Ne le mets pas dans ta bouche, c'est sale !", "لا تضعها في فمك، إنها متسخة!"]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Faites...", ar: "افعلوا... (صيغة الأمر)" },
        { dlgIdx: 0, fr: "Vous allez faire...", ar: "ستفعلون... (تعليمات بالمستقبل القريب)" },
        { dlgIdx: 0, fr: "Nous allons maintenant...", ar: "سنقوم الآن بـ..." },
        { dlgIdx: 0, fr: "Prenez...", ar: "خذوا..." },
        { dlgIdx: 0, fr: "Vous allez prendre...", ar: "ستأخذون..." },
        { dlgIdx: 1, fr: "Prends le ballon ! Ne le prends pas ! Attrape-le !", ar: "خذ الكرة! لا تأخذها! التقطها!" },
        { dlgIdx: 1, fr: "Lance-moi le ballon !", ar: "ارمِ لي الكرة!" },
        { dlgIdx: 1, fr: "Tu vas te mettre ici et tu vas attraper le ballon.", ar: "ستقف هنا وستلتقط الكرة." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "L'impératif à la forme « vous » (ص 78)",
          items: [
            { fr: "souffler → Soufflez ! / Ne soufflez pas ! · prendre → Prenez ! / Ne prenez pas ! · faire → Faites ! / Ne faites pas !", ar: "للمجموعة أو للاحترام نستخدم تصريف المضارع مع vous بدون كتابة الضمير." },
            { fr: "Mais : avoir → ayez..., n'ayez pas... · être → soyez..., ne soyez pas...", ar: "أفعال شاذة في الأمر: avoir (ayez) وêtre (soyez)." },
            { fr: "Verbes pronominaux : s'occuper → Occupez-vous ! / Ne vous occupez pas de moi ! · s'asseoir → Asseyez-vous ! / Ne vous asseyez pas !", ar: "في الأمر المثبت يوضع الضمير بعد الفعل بشرطة (-vous)، وفي النفي يعود قبل الفعل." }
          ]
        },
        {
          dlgIdx: 1,
          title: "L'impératif à la forme « tu » (ص 80)",
          items: [
            { fr: "venir → Viens ! / Ne viens pas ! · prendre → Prends ! / Ne prends pas ! · faire → Fais ! / Ne fais pas !", ar: "أمر المفرد المألوف يتطابق مع تصريف tu في المضارع، وتُحذف s من أفعال المجموعة الأولى (-er) مثل Regarde ! Va !." },
            { fr: "Mais : être → Sois... / Ne sois pas... · avoir → Aie... / N'aie pas...", ar: "الأفعال الشاذة مع tu: sois وaie." },
            { fr: "Verbes pronominaux : s'occuper → Occupe-toi (de)... ! / Ne t'occupe pas (de)... ! · se mettre → Mets-toi là ! / Ne te mets pas là !", ar: "يتحول الضمير te إلى toi بعد الفعل في الأمر المثبت (Mets-toi)، ويعود te قبل الفعل في النفي." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Au club de gym (ص 78)",
          arTitle: "في نادي الرياضة",
          items: [
            { fr: "s'allonger", ar: "يستلقي" },
            { fr: "se lever", ar: "يقف / ينهض" },
            { fr: "tendre le bras", ar: "يمد الذراع" },
            { fr: "relâcher", ar: "يرخي العضلات" },
            { fr: "plier le bras", ar: "يثني الذراع" },
            { fr: "allonger le bras", ar: "يفرد الذراع" },
            { fr: "lever la jambe", ar: "يرفع الساق" },
            { fr: "baisser la jambe", ar: "يخفض الساق" },
            { fr: "inspirer", ar: "يستنشق (شهيق)" },
            { fr: "souffler", ar: "يزفر (زفير)" },
            { fr: "faire de la gym[nastique]", ar: "يمارس الجمباز / الرياضة" },
            { fr: "faire de la musculation", ar: "يمارس تمارين القوة (كمال الأجسام)" },
            { fr: "faire des abdominaux", ar: "يمارس تمارين البطن" },
            { fr: "avoir des courbatures", ar: "يشعر بآلام عضلية بعد المجهود" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Dans un jardin public (ص 80)",
          arTitle: "في الحديقة العامة",
          items: [
            { fr: "un jardin public", ar: "حديقة عامة" },
            { fr: "jouer dans le bac à sable", ar: "يلعب في صندوق الرمل" },
            { fr: "un seau", ar: "دلو (جردل)" },
            { fr: "une pelle", ar: "جاروف لعب" },
            { fr: "un toboggan", ar: "زحليقة" },
            { fr: "une balançoire", ar: "أرجوحة" },
            { fr: "un manège", ar: "لعبة دوارة (كاروسيل)" },
            { fr: "jouer au ballon", ar: "يلعب بالكرة" },
            { fr: "lancer le ballon", ar: "يرمي الكرة" },
            { fr: "attraper le ballon", ar: "يلتقط الكرة" },
            { fr: "courir", ar: "يجري" },
            { fr: "sauter", ar: "يقفز" },
            { fr: "s'amuser", ar: "يستمتع / يمرح" },
            { fr: "jouer à... un jeu", ar: "يلعب لعبةً ما" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque de vocabulaire (ص 78) : « Avoir des courbatures » = avoir des douleurs musculaires, après un gros effort : « J'ai fait du ski pendant 8 heures, j'ai des courbatures dans les jambes. »" },
        { dlgIdx: 1, text: "Remarque (ص 80) : On écrit « Va à la poste ! », mais « Vas-y ! » (pour des raisons phonétiques)." }
      ],
      activities: [
        {
          id: "u24_p79_1",
          dlgIdx: 0,
          page: 79,
          num: "1 (ص 79)",
          title: "Compréhension — الحوار 1 (ص 79): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Corinne n'est pas très sportive.", ar: "كورين ليست رياضية جدًا.", answer: true, exp: "صحيح: تشتكي باستمرار من التعب (« c'est fatigant », « je suis crevée », « courbatures »)." },
            { q: "2. Maxime fait des abdominaux.", ar: "ماكسيم يقوم بتمارين البطن.", answer: false, exp: "خطأ: ماكسيم هو المدرب الذي يوجه التعليمات لكورين والمجموعة." },
            { q: "3. Corinne adore la gym.", ar: "كورين تعشق التمارين الرياضية.", answer: false, exp: "خطأ: لا تحب التعب وسألها المدرب متعجبًا « pourquoi est-ce que vous prenez des cours de gym, alors ?! »." }
          ]
        },
        {
          id: "u24_p79_2",
          dlgIdx: 0,
          page: 79,
          num: "2 (ص 79)",
          title: "Grammaire — كوّن جملاً في صيغة الأمر بـ « vous » (ص 79)",
          type: "fill",
          items: [
            { prompt: "1. faire des abdominaux : ___", ar: "مارسوا تمارين البطن!", answers: ["Faites des abdominaux !", "Faites des abdominaux."], display: "Faites des abdominaux !" },
            { prompt: "2. aller au théâtre : ___", ar: "اذهبوا إلى المسرح!", answers: ["Allez au théâtre !", "Allez au théâtre."], display: "Allez au théâtre !" },
            { prompt: "3. être patient : ___", ar: "كونوا صبورين!", answers: ["Soyez patients !", "Soyez patient !", "Soyez patientes !"], display: "Soyez patient(s) !" },
            { prompt: "4. ne pas prendre le métro : ___", ar: "لا تركبوا المترو!", answers: ["Ne prenez pas le métro !", "Ne prenez pas le métro."], display: "Ne prenez pas le métro !" },
            { prompt: "5. s'allonger : ___", ar: "استلقوا!", answers: ["Allongez-vous !", "Allongez-vous."], display: "Allongez-vous !" },
            { prompt: "6. ne pas faire de bruit : ___", ar: "لا تُحدثوا ضوضاء!", answers: ["Ne faites pas de bruit !", "Ne faites pas de bruit."], display: "Ne faites pas de bruit !" },
            { prompt: "7. venir tôt : ___", ar: "تعالوا مبكرًا!", answers: ["Venez tôt !", "Venez tôt."], display: "Venez tôt !" },
            { prompt: "8. s'asseoir : ___", ar: "اجلسوا!", answers: ["Asseyez-vous !", "Asseyez-vous."], display: "Asseyez-vous !" }
          ]
        },
        {
          id: "u24_p79_3",
          dlgIdx: 0,
          page: 79,
          num: "3 (ص 79)",
          title: "Vocabulaire — أجب بالعكس (ص 79)",
          type: "fill",
          items: [
            { prompt: "1. Elle inspire ? — Non, elle ___ .", ar: "لا، هي تزفر.", answers: ["souffle"], display: "souffle" },
            { prompt: "2. Tu baisses les bras ? — Non, je les ___ .", ar: "لا، أنا أرفعهما.", answers: ["lève"], display: "lève" },
            { prompt: "3. Elle se lève ? — Non, elle ___ .", ar: "لا، هي تستلقي.", answers: ["s'allonge"], display: "s'allonge" },
            { prompt: "4. Il relâche le bras ? — Non, il le ___ .", ar: "لا، هو يمدّه.", answers: ["tend"], display: "tend" },
            { prompt: "5. Tu allonges la jambe ? — Non, je la ___ .", ar: "لا، أنا أثنيها.", answers: ["plie"], display: "plie" }
          ]
        },
        {
          id: "u24_p79_4",
          dlgIdx: 0,
          page: 79,
          num: "4 (ص 79)",
          title: "Vocabulaire — ماذا يفعلون في الرسوم؟ (ص 79)",
          type: "fill",
          items: [
            { prompt: "1. (رجل مستلقٍ يرفع جذعه) — Il ___ .", ar: "يمارس تمارين البطن.", answers: ["fait des abdominaux", "fait des abdominaux."], display: "fait des abdominaux" },
            { prompt: "2. (امرأة تمد ذراعيها للأمام) — Elle ___ .", ar: "تمد ذراعيها.", answers: ["tend les bras", "allonge les bras"], display: "tend les bras" },
            { prompt: "3. (رجل مستلقٍ يرفع ساقه) — Il ___ .", ar: "يرفع ساقه.", answers: ["lève la jambe", "plie la jambe"], display: "lève la jambe" },
            { prompt: "4. (رجل يمسك فخذيه متألمًا) — Il ___ .", ar: "يشعر بآلام عضلية.", answers: ["a des courbatures", "a mal aux jambes"], display: "a des courbatures" }
          ]
        },
        {
          id: "u24_p79_5",
          dlgIdx: 0,
          page: 79,
          num: "5 (ص 79)",
          title: "À vous ! — اشرح حركة رياضية لمجموعة من الأشخاص باستخدام مفردات الدرس",
          type: "open"
        },
        {
          id: "u24_p81_1",
          dlgIdx: 1,
          page: 81,
          num: "1 (ص 81)",
          title: "Compréhension — الحوار 2 (ص 81): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Jules et sa mère vont jouer dans le jardin.", ar: "جول وأمه سيلعبان معًا في الحديقة.", answer: false, exp: "خطأ: الأم أحضرته إلى الحديقة ليلعب مع أناييس (« va jouer ! Regarde, il y a Anaïs... »)." },
            { q: "2. Anaïs veut jouer au ballon avec Jules.", ar: "أناييس تريد اللعب بالكرة مع جول.", answer: true, exp: "صحيح: قالت له « Viens jouer avec moi ! je vais te lancer le ballon... »." },
            { q: "3. Jules ne doit pas jouer au ballon.", ar: "يجب ألا يلعب جول بالكرة.", answer: false, exp: "خطأ: أمه شجعته على اللعب، لكنها منعته فقط من وضع الورقة في فمه." }
          ]
        },
        {
          id: "u24_p81_2",
          dlgIdx: 1,
          page: 81,
          num: "2 (ص 81)",
          title: "Grammaire — حوّل صيغة الأمر من « vous » إلى « tu » (ص 81)",
          type: "fill",
          items: [
            { prompt: "1. Venez avec moi ! → ___", ar: "تعالَ معي!", answers: ["Viens avec moi !", "Viens avec moi"], display: "Viens avec moi !" },
            { prompt: "2. Ne prenez pas ce ballon ! → ___", ar: "لا تأخذ هذه الكرة!", answers: ["Ne prends pas ce ballon !", "Ne prends pas ce ballon"], display: "Ne prends pas ce ballon !" },
            { prompt: "3. N'allez pas au parc ! → ___", ar: "لا تذهب إلى الحديقة!", answers: ["Ne va pas au parc !", "Ne va pas au parc"], display: "Ne va pas au parc !" },
            { prompt: "4. Occupez-vous de Léo ! → ___", ar: "اعتنِ بليو!", answers: ["Occupe-toi de Léo !", "Occupe-toi de Léo"], display: "Occupe-toi de Léo !" },
            { prompt: "5. Mettez-vous ici ! → ___", ar: "قف هنا!", answers: ["Mets-toi ici !", "Mets-toi ici"], display: "Mets-toi ici !" },
            { prompt: "6. Allez-y ! → ___", ar: "هيا / انطلق!", answers: ["Vas-y !", "Vas-y"], display: "Vas-y !" },
            { prompt: "7. Ne vous mettez pas ici ! → ___", ar: "لا تقف هنا!", answers: ["Ne te mets pas ici !", "Ne te mets pas ici"], display: "Ne te mets pas ici !" },
            { prompt: "8. Allez faire du jogging ! → ___", ar: "اذهب لممارسة الجري!", answers: ["Va faire du jogging !", "Va faire du jogging"], display: "Va faire du jogging !" }
          ]
        },
        {
          id: "u24_p81_3",
          dlgIdx: 1,
          page: 81,
          num: "3 (ص 81)",
          title: "Vocabulaire — سمِّ الألعاب في الحديقة (ص 81)",
          type: "fill",
          items: [
            { prompt: "1. (صورة أرجوحة) — ___", ar: "أرجوحة", answers: ["une balançoire", "la balançoire"], display: "une balançoire" },
            { prompt: "2. (صورة زحليقة) — ___", ar: "زحليقة", answers: ["un toboggan", "le toboggan"], display: "un toboggan" },
            { prompt: "3. (صورة لعبة دوارة) — ___", ar: "لعبة دوارة (كاروسيل)", answers: ["un manège", "le manège"], display: "un manège" },
            { prompt: "4. (صورة صندوق رمل بدلو وجاروف) — ___", ar: "صندوق رمل (بدلو وجاروف)", answers: ["un bac à sable", "le bac à sable", "un bac à sable avec un seau et une pelle"], display: "un bac à sable (avec un seau et une pelle)" }
          ]
        },
        {
          id: "u24_p81_4",
          dlgIdx: 1,
          page: 81,
          num: "4 (ص 81)",
          title: "Vocabulaire — أكمل الجمل (ص 81)",
          type: "fill",
          items: [
            { prompt: "1. Les enfants jouent dans le bac ___ .", ar: "يلعب الأطفال في صندوق الرمل.", answers: ["à sable"], display: "à sable" },
            { prompt: "2. Louise aime bien glisser sur le ___ .", ar: "تحب لويز التزحلق على الزحليقة.", answers: ["toboggan"], display: "toboggan" },
            { prompt: "3. Les garçons ___ au ballon.", ar: "الأولاد يلعبون بالكرة.", answers: ["jouent"], display: "jouent" },
            { prompt: "4a. Le père ___ le ballon à son fils...", ar: "الأب يرمي الكرة لابنه...", answers: ["lance"], display: "lance" },
            { prompt: "4b. ... qui l' ___ .", ar: "... الذي يلتقطها.", answers: ["attrape"], display: "attrape" },
            { prompt: "5. En ville, les enfants jouent dans les ___ .", ar: "في المدينة، يلعب الأطفال في الحدائق العامة.", answers: ["jardins publics", "parcs"], display: "jardins publics" }
          ]
        },
        {
          id: "u24_p81_5",
          dlgIdx: 1,
          page: 81,
          num: "6 (ص 81)",
          title: "À vous ! — أنت تلعب مع طفل. اشرح له ماذا يجب أن يفعل",
          type: "open"
        }
      ],
      mission: "1) وجّه تعليمات رياضية لمجموعة بصيغة « vous » (ص 79). 2) وجّه تعليمات لطفل في الحديقة بصيغة « tu » في الإثبات والنفي (ص 81).",
      modelAnswer: "Au club de gym : Tendez les bras, soufflez et levez la jambe droite ! Maintenant, allongez-vous par terre et faites dix abdominaux ! — Au parc : Viens jouer avec moi ! Mets-toi là, attrape le ballon et ne mets rien dans ta bouche !"
    },

    25: {
      fullBook: true,
      bookPages: '82–83',
      dialogues: [
        {
          title: 'Une mère et son fils (ص 82)',
          shortTitle: 'أم وابنها · ص 82',
          audio: './audio/u25_d1.mp3',
          image: './img/u25_d1.jpg',
          introEnd: 4.65,
          turns: [
            { speaker: "Madame Moreau", fr: "Mon chéri, c'est toi qui a cassé le plat noir ?", ar: "حبيبي، هل أنت من كسر الطبق الأسود؟", clip: [4.70, 7.30] },
            { speaker: "Damien", fr: "Mais non, je n'ai pas cassé le plat !", ar: "لا أبدًا، أنا لم أكسر الطبق!", clip: [8.00, 9.95] },
            { speaker: "Mme Moreau", fr: "Et où est-ce que tu as rangé le paquet de bonbons ?", ar: "وأين وضعت (رتبت) كيس الحلوى؟", clip: [10.20, 11.80] },
            { speaker: "Damien", fr: "Je n'ai pas pris le paquet de bonbons ! Quels bonbons ? Il y a des bonbons ?", ar: "لم آخذ كيس الحلوى! أي حلوى؟ هل توجد حلوى؟", clip: [12.10, 16.90] },
            { speaker: "Mme Moreau", fr: "C'est bizarre, je ne trouve pas mon porte-monnaie... Où est-ce que tu as mis mon porte-monnaie ?", ar: "غريب، لا أجد محفظة نقودي... أين وضعت محفظتي؟", clip: [19.10, 22.40] },
            { speaker: "Damien", fr: "Je n'ai pas vu ton porte-monnaie ! Ce n'est pas juste, tu m'accuses toujours !", ar: "لم أرَ محفظتكِ! هذا ليس عادلاً، أنتِ تتهمينني دائمًا!", clip: [23.05, 27.20] },
            { speaker: "Mme Moreau", fr: "Mais non, je ne t'accuse pas, je te demande, tout simplement...", ar: "لا يا حبيبي، أنا لا أتهمك، أنا أسألك فقط بكل بساطة...", clip: [27.45, 31.95] }
          ]
        }
      ],
      cards: [
        ["Mais non, je n'ai pas cassé le plat !", "لا أبدًا، أنا لم أكسر الطبق!"],
        ["Je n'ai pas pris le paquet de bonbons !", "لم آخذ كيس الحلوى!"],
        ["Je n'ai pas vu ton porte-monnaie !", "لم أرَ محفظتك!"],
        ["Ce n'est pas juste, tu m'accuses toujours !", "هذا ليس عادلاً، أنتِ تتهمينني دائمًا!"],
        ["Je n'ai pas fait ça !", "أنا لم أفعل ذلك!"],
        ["Je n'ai jamais vu ce film !", "لم أشاهد هذا الفيلم أبدًا!"],
        ["Je n'ai rien fait !", "لم أفعل شيئًا!"],
        ["Absolument pas ! / Non, pas du tout !", "قطعًا لا! / لا، على الإطلاق!"],
        ["Ce n'est pas moi ! / Ce n'est pas vrai !", "ليس أنا! / هذا غير صحيح!"],
        ["Non, je ne suis pas encore allé à Amsterdam.", "لا، لم أذهب بعد إلى أمستردام."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je n'ai pas fait ça !", ar: "لم أفعل ذلك!" },
        { dlgIdx: 0, fr: "Je n'ai jamais vu ce film !", ar: "لم أرَ هذا الفيلم أبدًا!" },
        { dlgIdx: 0, fr: "Je n'ai rien fait !", ar: "لم أفعل شيئًا!" },
        { dlgIdx: 0, fr: "Mais non !", ar: "كلا أبدًا!" },
        { dlgIdx: 0, fr: "Absolument pas !", ar: "قطعًا لا!" },
        { dlgIdx: 0, fr: "Non, pas du tout !", ar: "لا، على الإطلاق!" },
        { dlgIdx: 0, fr: "Ce n'est pas moi !", ar: "ليس أنا!" },
        { dlgIdx: 0, fr: "Ce n'est pas vrai !", ar: "هذا غير صحيح!" },
        { dlgIdx: 0, fr: "Ce n'est pas juste !", ar: "هذا ليس عادلاً!" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le passé composé négatif (ص 82)",
          items: [
            { fr: "Je n'ai pas pris ton sac ! — Je ne l'ai pas pris !", ar: "في الماضي المركب المنفي، نحيط الفعل المساعد بـ ne ... pas (أو الضمير + المساعد معًا)." },
            { fr: "Tu n'as pas vu mes clés ? — Je ne les ai pas vues.", ar: "عند وجود ضمير مفعول مباشر (le / la / les) قبل avoir يتطابق اسم المفعول معه." },
            { fr: "Ils ne sont pas venus. · Je n'ai rien mangé. · Il n'a jamais vu ce film.", ar: "أدوات النفي (pas / rien / jamais) تأتي بين المساعد واسم المفعول." },
            { fr: "Je ne me suis pas reposé.", ar: "مع الفعل الانعكاسي في الماضي المنفي: ne + الضمير الانعكاسي + être + pas + اسم المفعول." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Les objets & actions (ص 82)",
          arTitle: "الأشياء والأفعال اليومية",
          items: [
            { fr: "chercher un objet", ar: "يبحث عن شيء" },
            { fr: "trouver l'objet", ar: "يجد الشيء" },
            { fr: "ranger (= mettre un objet dans un placard, un sac...)", ar: "يرتّب / يضع الشيء في مكانه (دولاب، حقيبة...)" },
            { fr: "casser un verre, un vase, une assiette", ar: "يكسر كوبًا أو مزهرية أو طبقًا" },
            { fr: "recoller un objet cassé (avec de la colle)", ar: "يلصق شيئًا مكسورًا (بالصمغ)" },
            { fr: "jeter un objet à la poubelle", ar: "يرمي شيئًا في سلة المهملات" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque (ص 82) : هناك إجابتان مختلفتان لسؤال « Vous êtes déjà allé à Amsterdam ? »: 1) « Non, je ne suis pas encore allé à Amsterdam » (لم أذهب بعد، وربما أذهب). 2) « Non, je ne suis jamais allé à Amsterdam » (لم أذهب أبدًا، وعلى الأرجح لن أذهب)." }
      ],
      activities: [
        {
          id: "u25_p83_1",
          dlgIdx: 0,
          page: 83,
          num: "1 (ص 83)",
          title: "Compréhension — الحوار (ص 83): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Mme Moreau a jeté le plat noir.", ar: "مدام مورو رمت الطبق الأسود.", answer: false, exp: "خطأ: الطبق الأسود مكسور (« qui a cassé le plat noir ? ») ولم تقل إنها رمته." },
            { q: "2. Damien aime probablement les bonbons.", ar: "داميان يحب الحلوى على الأرجح.", answer: true, exp: "صحيح: تحمّس فورًا عندما سمع عن وجود حلوى وقال « Quels bonbons ? Il y a des bonbons ? »." },
            { q: "3. Mme Moreau cherche son porte-monnaie.", ar: "مدام مورو تبحث عن محفظة نقودها.", answer: true, exp: "صحيح: قالت « je ne trouve pas mon porte-monnaie... »." }
          ]
        },
        {
          id: "u25_p83_2",
          dlgIdx: 0,
          page: 83,
          num: "2 (ص 83)",
          title: "Grammaire — أجب بالنفي في الماضي المركب (ص 83)",
          type: "fill",
          items: [
            { prompt: "1. Tu as vu mon dictionnaire ? — Non, je ___ .", ar: "لا، لم أره.", answers: ["ne l'ai pas vu"], display: "ne l'ai pas vu" },
            { prompt: "2. Tu as pris le bus ? — Non, je ___ .", ar: "لا، لم آخذه / لم آخذ الحافلة.", answers: ["ne l'ai pas pris", "n'ai pas pris le bus"], display: "ne l'ai pas pris" },
            { prompt: "3. Elle est déjà arrivée ? — Non, elle ___ .", ar: "لا، لم تصل بعد.", answers: ["n'est pas encore arrivée"], display: "n'est pas encore arrivée" },
            { prompt: "4. Tu t'es levé tôt ? — Non, je ___ .", ar: "لا، لم أستيقظ مبكرًا.", answers: ["ne me suis pas levé tôt", "ne me suis pas levée tôt", "ne me suis pas levé", "ne me suis pas levée"], display: "ne me suis pas levé(e) tôt" },
            { prompt: "5. Ils ont déjà visité Budapest ? — Non, ils ___ . (2 possibilités)", ar: "لا، لم يزوروها بعد / أبدًا.", answers: ["ne l'ont pas encore visitée", "ne l'ont jamais visitée", "n'ont pas encore visité Budapest", "n'ont jamais visité Budapest"], display: "ne l'ont pas encore visitée / ne l'ont jamais visitée" },
            { prompt: "6. Vous avez compris ? — Non, je ___ .", ar: "لا، لم أفهم.", answers: ["n'ai pas compris", "ne l'ai pas compris"], display: "n'ai pas compris" },
            { prompt: "7. Vous avez fait quelque chose ? — Non, nous ___ .", ar: "لا، لم نفعل شيئًا.", answers: ["n'avons rien fait"], display: "n'avons rien fait" },
            { prompt: "8. Il s'est reposé ? — Non, il ___ .", ar: "لا، لم يسترح.", answers: ["ne s'est pas reposé"], display: "ne s'est pas reposé" }
          ]
        },
        {
          id: "u25_p83_3",
          dlgIdx: 0,
          page: 83,
          num: "3 (ص 83)",
          title: "Vocabulaire — أكمل الجمل بالفعل المناسب (ص 83)",
          type: "fill",
          items: [
            { prompt: "1a. Quand on a ___ un objet...", ar: "عندما نكسر شيئًا...", answers: ["cassé"], display: "cassé" },
            { prompt: "1b. ... on peut le ___ avec de la colle.", ar: "... يمكننا لصقه بالصمغ.", answers: ["recoller"], display: "recoller" },
            { prompt: "2. J'ai ___ ces vieux magazines à la poubelle.", ar: "رميت هذه المجلات القديمة في سلة المهملات.", answers: ["jeté"], display: "jeté" },
            { prompt: "3. Il a ___ ses vêtements dans le placard.", ar: "رتب ملابسه في الدولاب.", answers: ["rangé"], display: "rangé" },
            { prompt: "4. Qu'est-ce que tu ___ ? — Mon stylo.", ar: "عمَّ تبحث؟ — عن قلمي.", answers: ["cherches"], display: "cherches" },
            { prompt: "5. Zut ! Je ne ___ pas mon portefeuille !", ar: "تباً! لا أجد محفظتي!", answers: ["trouve"], display: "trouve" }
          ]
        },
        {
          id: "u25_p83_4",
          dlgIdx: 0,
          page: 83,
          num: "4 (ص 83)",
          title: "Communication — أجب بالنفي ونوّع التعبيرات (ص 83)",
          type: "fill",
          items: [
            { prompt: "1. C'est toi qui as fait ça ? — ___", ar: "ليس أنا! / لم أفعل ذلك!", answers: ["Ce n'est pas moi !", "Mais non !", "Je n'ai pas fait ça !", "Absolument pas !"], display: "Ce n'est pas moi !" },
            { prompt: "2. Vous avez déjà vu ce film ? — ___", ar: "لا، لم أشاهده أبدًا / بعد.", answers: ["Non, je ne l'ai jamais vu.", "Non, je n'ai jamais vu ce film.", "Non, je ne l'ai pas encore vu."], display: "Non, je ne l'ai jamais vu." },
            { prompt: "3. Il est déjà allé à Prague ? — ___", ar: "لا، لم يذهب بعد / أبدًا.", answers: ["Non, il n'y est jamais allé.", "Non, il n'y est pas encore allé.", "Non, il n'est jamais allé à Prague.", "Non, il n'est pas encore allé à Prague."], display: "Non, il n'y est jamais allé." },
            { prompt: "4. Elle a déjà travaillé à l'étranger ? — ___", ar: "لا، لم تعمل أبدًا / بعد في الخارج.", answers: ["Non, elle n'a jamais travaillé à l'étranger.", "Non, elle n'a pas encore travaillé à l'étranger.", "Non, elle n'y a jamais travaillé."], display: "Non, elle n'a jamais travaillé à l'étranger." },
            { prompt: "5. Vous aimez cette musique ? — ___", ar: "لا، على الإطلاق!", answers: ["Non, pas du tout !", "Absolument pas !", "Mais non !"], display: "Non, pas du tout !" },
            { prompt: "6. Tu as acheté quelque chose ? — ___", ar: "لا، لم أشترِ شيئًا.", answers: ["Non, je n'ai rien acheté.", "Je n'ai rien acheté."], display: "Non, je n'ai rien acheté." },
            { prompt: "7. Ils ont perdu le match ? — ___", ar: "لا، على الإطلاق / هذا غير صحيح!", answers: ["Mais non !", "Non, pas du tout !", "Ce n'est pas vrai !", "Absolument pas !"], display: "Mais non ! Ce n'est pas vrai !" }
          ]
        },
        {
          id: "u25_p83_5",
          dlgIdx: 0,
          page: 83,
          num: "5 (ص 83)",
          title: "À vous ! — يتشاجر صديقان: الأول يتهم الآخر برمي خطاب مهم، والثاني ينكر",
          type: "open"
        }
      ],
      mission: "دافع عن نفسك أمام اتهام برمي خطاب مهم أو كسر طبق مستخدمًا تعبيرات النفي المختلفة (ص 82–83).",
      modelAnswer: "Mais non, ce n'est pas moi ! Je n'ai pas jeté ta lettre ! Je ne l'ai même pas vue ! Ce n'est pas juste, je n'ai rien fait !"
    }
  };

  Object.keys(G5).forEach(function (k) {
    const idx = Number(k) - 1;
    if (window.COMM_DATA.units[idx]) {
      Object.assign(window.COMM_DATA.units[idx], G5[k]);
    }
  });
})();
