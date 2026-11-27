// Complete, unabridged Group 6 (Units 26–30, Book pp. 84–99) from Communication Progressive du Français A1
(function () {
  if (!window.COMM_DATA || !Array.isArray(window.COMM_DATA.units)) return;

  const G6 = {
    26: {
      fullBook: true,
      bookPages: '84–87',
      dialogues: [
        {
          title: '1. Entre voisins (ص 84 · تسجيل 45)',
          shortTitle: 'بين الجيران · ص 84',
          audio: './audio/u26_d1.mp3',
          image: './img/u26_d1.jpg',
          introEnd: 10.50,
          turns: [
            { speaker: "Mathilde", fr: "Bonjour ! Nous sommes les nouveaux locataires du cinquième étage, et nous organisons un apéritif vendredi soir, pour connaître nos voisins. Vous êtes libres ?", ar: "صباح الخير! نحن المستأجرون الجدد في الطابق الخامس، وننظم حفل استقبال خفيف (أبيريتيف) مساء الجمعة لنتعرف على جيراننا. هل أنتم متفرغون؟", clip: [10.55, 17.65] },
            { speaker: "Madame Lefèvre", fr: "Oui, c'est une bonne idée de faire ça ! C'est gentil de nous inviter, je viendrai avec plaisir. Est-ce que je peux apporter quelque chose ?", ar: "نعم، إنها فكرة جيدة أن تفعلوا ذلك! لطيف منكم أن تدعونا، سآتي بكل سرور. هل يمكنني أن أحضر معي شيئًا؟", clip: [19.95, 26.95] },
            { speaker: "Mathilde", fr: "Non merci, ce sera très simple, vous savez. Et vous, monsieur, vous pourrez venir ?", ar: "لا شكرًا، سيكون الأمر بسيطًا جدًا، كما تعلمين. وحضرتك يا سيدي، هل ستتمكن من الحضور؟", clip: [28.70, 32.68] },
            { speaker: "Monsieur Saunier", fr: "Je suis vraiment désolé, je ne serai pas là vendredi. C'est dommage, parce que votre invitation est très gentille. Une autre fois, j'espère !", ar: "أنا آسف جدًا، لن أكون موجودًا يوم الجمعة. للأسف، لأن دعوتكم لطيفة جدًا. مرة أخرى إن شاء الله!", clip: [32.70, 39.55] }
          ]
        },
        {
          title: '2. Au travail (ص 86 · تسجيل 46)',
          shortTitle: 'في العمل · ص 86',
          audio: './audio/u26_d2.mp3',
          image: './img/u26_d2.jpg',
          introEnd: 4.00,
          turns: [
            { speaker: "Charlotte", fr: "Tu es libre pour déjeuner, aujourd'hui ?", ar: "هل أنتِ متفرغة للغداء اليوم؟", clip: [4.05, 6.10] },
            { speaker: "Aude", fr: "Oui, avec plaisir ! Je t'appelle vers midi, ça te va ?", ar: "نعم، بكل سرور! سأتصل بكِ نحو الظهر، هل يناسبكِ ذلك؟", clip: [6.45, 8.75] },
            { speaker: "Charlotte", fr: "Très bien, à tout à l'heure !", ar: "ممتاز، أراكِ بعد قليل!", clip: [9.20, 11.05] },
            { speaker: "Aude", fr: "On va déjeuner ?", ar: "هل نذهب للغداء؟", clip: [13.00, 14.70] },
            { speaker: "Charlotte", fr: "Oui, d'accord, je finis juste un rapport et j'arrive.", ar: "نعم، موافقة، سأنهي تقريرًا فقط وآتي حالًا.", clip: [16.30, 20.20] },
            { speaker: "Aude", fr: "Tu veux prendre un café ?", ar: "هل تريدين أن تشربي قهوة؟", clip: [24.55, 25.55] },
            { speaker: "Charlotte", fr: "Non, désolée, je ne peux pas, je dois retourner à mon bureau, j'ai une réunion.", ar: "لا، آسفة، لا أستطيع، يجب أن أعود إلى مكتبي، لديّ اجتماع.", clip: [26.55, 31.50] }
          ]
        }
      ],
      cards: [
        ["Nous organisons un apéritif vendredi soir.", "نحن ننظم حفل استقبال مساء الجمعة."],
        ["Vous êtes libres vendredi soir ?", "هل أنتم متفرغون مساء الجمعة؟"],
        ["C'est gentil de nous inviter, je viendrai avec plaisir.", "لطيف منك أن تدعونا، سآتي بكل سرور."],
        ["Est-ce que je peux apporter quelque chose ?", "هل يمكنني أن أحضر شيئًا؟"],
        ["Je suis vraiment désolé, je ne serai pas là vendredi.", "أنا آسف جدًا، لن أكون موجودًا يوم الجمعة."],
        ["C'est dommage ! Une autre fois, j'espère !", "يا للخسارة! مرة أخرى إن شاء الله!"],
        ["Tu es libre pour déjeuner, aujourd'hui ?", "هل أنتِ متفرغة للغداء اليوم؟"],
        ["Je t'appelle vers midi, ça te va ?", "سأتصل بك نحو الظهر، هل يناسبك؟"],
        ["On va déjeuner ?", "هل نذهب للغداء؟"],
        ["Je dois retourner à mon bureau, j'ai une réunion.", "يجب أن أعود إلى مكتبي، لديّ اجتماع."],
        ["Tu veux prendre un café ? — Oui, volontiers !", "هل تريدين قهوة؟ — نعم، بكل سرور!"],
        ["Mercredi, à 10 heures, ça vous convient ?", "الأربعاء الساعة العاشرة، هل يناسبكم؟"]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Vous voulez venir dîner ?", ar: "هل تريدون المجيء لتناول العشاء؟" },
        { dlgIdx: 0, fr: "Oui, avec plaisir, c'est très gentil !", ar: "نعم، بكل سرور، هذا لطيف جدًا! (قبول الدعوة)" },
        { dlgIdx: 0, fr: "Oui, ça me ferait très/vraiment plaisir.", ar: "نعم، سيسعدني ذلك كثيرًا/حقًا." },
        { dlgIdx: 0, fr: "Oui, c'est une bonne idée.", ar: "نعم، إنها فكرة جيدة." },
        { dlgIdx: 0, fr: "Non, c'est dommage, nous sommes absents, ce jour-là.", ar: "لا، للأسف، سنكون غائبين في ذلك اليوم. (رفض مهذب)" },
        { dlgIdx: 0, fr: "Non, je suis désolé(e), nous sommes pris, ce soir-là.", ar: "لا، أنا آسف(ة)، نحن مرتبطون في ذلك المساء." },
        { dlgIdx: 0, fr: "Hélas, nous ne sommes pas libres, nous ne serons pas là.", ar: "للأسف، لسنا متفرغين، لن نكون موجودين." },
        { dlgIdx: 0, fr: "Nous organisons... / J'aimerais vous inviter à...", ar: "نحن ننظم... / أود أن أدعوكم إلى..." },
        { dlgIdx: 0, fr: "Vous êtes libres ? / Vous pouvez venir ? / Vous pourrez venir ? / Vous serez là ?", ar: "هل أنتم متفرغون؟ / هل تستطيعون الحضور؟ / هل ستتمكنون من الحضور؟ / هل ستكونون هناك؟" },
        { dlgIdx: 1, fr: "Tu es libre, mardi soir ? — Oui, je suis libre. / Oui, mardi, c'est bien. / Oui, ça me va.", ar: "هل أنتِ متفرغة مساء الثلاثاء؟ — نعم، أنا متفرغة / الثلاثاء مناسب / هذا يناسبني." },
        { dlgIdx: 1, fr: "Non, je suis pris(e). / Non, désolé(e), je ne peux pas ! / Non, je suis vraiment désolé(e).", ar: "لا، أنا مشغول(ة) / لا، آسف(ة)، لا أستطيع! / لا، أنا آسف(ة) جدًا." },
        { dlgIdx: 1, fr: "Mercredi, à 10 heures, ça te/vous convient ? Ça te/vous va ?", ar: "الأربعاء الساعة 10، هل يناسبك / يناسبكم؟" },
        { dlgIdx: 1, fr: "Oui, ça me convient. Ça me va. / Non, désolé(e), ça va être difficile. J'ai déjà une réunion.", ar: "نعم، يناسبني. / لا، آسف(ة)، سيكون ذلك صعبًا، لديّ اجتماع بالفعل." },
        { dlgIdx: 1, fr: "Tu veux un café ? — Oui, volontiers ! / Oui, avec plaisir. / Oui, je veux bien. / Non, merci.", ar: "هل تريد قهوة؟ — نعم، بكل سرور / طوعًا / أوافق بكل ترحيب / لا، شكرًا." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Les adjectifs possessifs — صفات الملكية (ص 84)",
          items: [
            { fr: "mon père, ma mère, mes parents", ar: "أبي (مذكر مفرد)، أمي (مؤنث مفرد)، والداي (جمع) — للمتكلم المفرد (je)." },
            { fr: "ton père, ta mère, tes parents", ar: "أبوك، أمك، والداك — للمخاطب المفرد (tu)." },
            { fr: "son père, sa mère, ses parents", ar: "أبوه/أبوها، أمه/أمها، والداه/والداها — للغائب المفرد (il/elle)." },
            { fr: "notre père, notre mère, nos parents", ar: "أبونا، أمنا، والدانا — للمتكلم الجمع (nous)." },
            { fr: "votre père, votre mère, vos parents", ar: "أبوكم/أبو حضرتك، أمكم، والداكم — للمخاطب الجمع أو للاحترام (vous)." },
            { fr: "leur père, leur mère, leurs parents", ar: "أبوهم، أمهم، والدوهم — للغائب الجمع (ils/elles)." }
          ]
        },
        {
          dlgIdx: 1,
          title: "« On » — استخدام الضمير العائلي (ص 86)",
          items: [
            { fr: "La langue familière utilise « on » à la place de « nous » : Nous allons au cinéma. → On va au cinéma.", ar: "تستخدم اللغة العامية/اليومية الضمير « on » بدلًا من « nous » مع تصريف الفعل في المفرد (مثل il/elle)." },
            { fr: "Nous sommes partis à 4 h. → On est partis à 4 h.", ar: "في الماضي المركب مع être يظل الفعل المساعد في المفرد (est) مع مطابقة اسم المفعول للجمع (partis)." },
            { fr: "Nous nous sommes levés tôt. → On s'est levés tôt.", ar: "مع الأفعال الانعكاسية: nous nous → on s'، مثل « on s'est levés tôt »." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Voisins & logement (ص 84)",
          arTitle: "الجيران والسكن",
          items: [
            { fr: "un(e) locataire", ar: "مستأجر(ة)" },
            { fr: "louer un appartement", ar: "يستأجر شقة" },
            { fr: "payer un loyer tous les mois", ar: "يدفع إيجارًا كل شهر" },
            { fr: "un propriétaire", ar: "مالك العقار" },
            { fr: "posséder une maison", ar: "يمتلك منزلًا" },
            { fr: "les voisins", ar: "الجيران" },
            { fr: "habiter dans le même immeuble", ar: "يسكن في نفس العمارة" },
            { fr: "habiter dans la maison d'à côté", ar: "يسكن في المنزل المجاور" },
            { fr: "rencontrer les voisins dans l'immeuble ou dans la rue", ar: "يقابل الجيران في العمارة أو في الشارع" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Au travail (ص 86)",
          arTitle: "في العمل والمكتب",
          items: [
            { fr: "le bureau", ar: "المكتب / مقر العمل" },
            { fr: "la cantine (= le restaurant d'entreprise)", ar: "كافيتريا / مطعم الشركة" },
            { fr: "organiser une réunion (de travail)", ar: "ينظم اجتماع عمل" },
            { fr: "être en réunion", ar: "في اجتماع" },
            { fr: "être en rendez-vous", ar: "في موعد" },
            { fr: "faire = écrire un rapport", ar: "يكتب / يُعد تقريرًا" },
            { fr: "réserver une salle de réunion", ar: "يحجز قاعة اجتماعات" },
            { fr: "la photocopieuse (ne) marche (pas)", ar: "ماكينة التصوير (لا) تعمل" },
            { fr: "envoyer / recevoir un fax", ar: "يرسل / يستلم فاكس" },
            { fr: "un courrier électronique (un courriel)", ar: "بريد إلكتروني (إيميل)" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 1, text: "Remarque (ص 86) : لكلمة « bureau » عدة معانٍ حسب حرف الجر: « Je suis au bureau » (= في مقر الشركة/العمل)، « Je suis dans mon bureau » (= داخل غرفتي المكتبية الخاصة)، « Je pose le papier sur mon bureau » (= على طاولة مكتبي)." }
      ],
      activities: [
        {
          id: "u26_p85_1",
          dlgIdx: 0,
          page: 85,
          num: "1 (ص 85)",
          title: "Compréhension — الحوار 1 (بين الجيران): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Mathilde a acheté un appartement au cinquième étage.", ar: "ماتيلد اشترت شقة في الطابق الخامس.", answer: false, exp: "خطأ: قالت « Nous sommes les nouveaux locataires » فهي مستأجرة وليست مالكة." },
            { q: "2. Madame Lefèvre est libre vendredi soir.", ar: "السيدة لوفيفر متفرغة مساء الجمعة.", answer: true, exp: "صحيح: قبلت الدعوة وقالت « je viendrai avec plaisir »." },
            { q: "3. Monsieur Saunier est pris vendredi soir.", ar: "السيد سونييه مشغول/غير متاح مساء الجمعة.", answer: true, exp: "صحيح: اعتذر وقال « je ne serai pas là vendredi »." }
          ]
        },
        {
          id: "u26_p85_2",
          dlgIdx: 0,
          page: 85,
          num: "2 (ص 85)",
          title: "Grammaire — أكمل بصفة الملكية المناسبة",
          type: "fill",
          items: [
            { prompt: "1a. Je pars en vacances avec ___ mari...", ar: "أسافر في إجازة مع زوجي (مذكر مفرد).", answers: ["mon"], display: "mon" },
            { prompt: "1b. ... et ___ enfants.", ar: "... وأطفالي (جمع).", answers: ["mes"], display: "mes" },
            { prompt: "2. Vous avez ___ passeport ?", ar: "هل معكم جواز سفركم؟", answers: ["votre"], display: "votre" },
            { prompt: "3. Pierre téléphone à ___ mère.", ar: "بيير يتصل بأمه (مؤنث مفرد).", answers: ["sa"], display: "sa" },
            { prompt: "4. Anne envoie un courrier à ___ père.", ar: "آن ترسل بريدًا إلى أبيها (مذكر مفرد).", answers: ["son"], display: "son" },
            { prompt: "5. — Tu as vu ___ cousins, récemment ?", ar: "هل رأيت أبناء عمك مؤخرًا (جمع)؟", answers: ["tes"], display: "tes" },
            { prompt: "6a. — Non, mais j'ai vu ___ oncle...", ar: "لا، لكنني رأيت عمي/خالي (مذكر مفرد).", answers: ["mon"], display: "mon" },
            { prompt: "6b. ... et ___ tante.", ar: "... وعمتي/خالتي (مؤنث مفرد).", answers: ["ma"], display: "ma" },
            { prompt: "7. Mes amis ont décidé de vendre ___ maison.", ar: "أصدقائي قرروا بيع منزلهم (مفرد مملوك لجمع).", answers: ["leur"], display: "leur" },
            { prompt: "8a. Les parents ont envoyé ___ enfants...", ar: "الوالدان أرسلا أطفالهما (جمع مملوك لجمع)...", answers: ["leurs"], display: "leurs" },
            { prompt: "8b. ... chez ___ grands-parents.", ar: "... عند أجدادهم (جمع مملوك لجمع).", answers: ["leurs"], display: "leurs" },
            { prompt: "9. Nous allons chez ___ amis.", ar: "نحن ذاهبون عند أصدقائنا (جمع).", answers: ["nos"], display: "nos" },
            { prompt: "10. Il va vendre ___ voiture.", ar: "هو سيبيع سيارته (مؤنث مفرد).", answers: ["sa"], display: "sa" }
          ]
        },
        {
          id: "u26_p85_3",
          dlgIdx: 0,
          page: 85,
          num: "3 (ص 85)",
          title: "Vocabulaire — اختر الكلمة الصحيحة",
          type: "mcq_group",
          items: [
            { q: "1. Le ___ possède un appartement.", ar: "المالك يمتلك شقة.", options: ["propriétaire", "locataire"], answer: "propriétaire", exp: "le propriétaire هو المالك الذي يمتلك العقار، أما locataire فهو المستأجر." },
            { q: "2. On peut ___ les voisins.", ar: "يمكن أن نقابل الجيران.", options: ["louer", "rencontrer"], answer: "rencontrer", exp: "rencontrer les voisins = مقابلة الجيران." },
            { q: "3. Je paye un ___ tous les mois.", ar: "أدفع إيجارًا كل شهر.", options: ["loyer", "immeuble"], answer: "loyer", exp: "payer un loyer = يدفع الإيجار." },
            { q: "4. Elle ___ un appartement à Lyon.", ar: "هي تستأجر شقة في ليون.", options: ["loue", "paye"], answer: "loue", exp: "louer un appartement = يستأجر شقة." },
            { q: "5. Mon propriétaire ___ tous les appartements de l'immeuble.", ar: "مالكي يمتلك كل شقق العمارة.", options: ["possède", "habite"], answer: "possède", exp: "posséder = يمتلك." },
            { q: "6. Mes voisins habitent dans le même ___.", ar: "جيراني يسكنون في نفس العمارة.", options: ["appartement", "immeuble"], answer: "immeuble", exp: "le même immeuble = نفس العمارة/المبنى." }
          ]
        },
        {
          id: "u26_p85_4",
          dlgIdx: 0,
          page: 85,
          num: "4 (ص 85)",
          title: "Communication — أجب عن الدعوات بتعبيرات متنوعة",
          type: "fill",
          items: [
            { prompt: "1. Vous êtes libre, samedi soir ? — Non, ___.", ar: "اعتذر: للأسف، لست متفرغًا / أنا مشغول.", answers: ["je suis désolé, je suis pris", "c'est dommage, je ne suis pas libre", "hélas, je ne suis pas libre", "je suis pris"], display: "je suis désolé, je suis pris" },
            { prompt: "2. Vous pouvez venir, dimanche ? — Oui, ___.", ar: "اقبل الدعوة بكل سرور.", answers: ["avec plaisir", "avec plaisir, c'est très gentil", "ça me ferait très plaisir", "c'est une bonne idée"], display: "avec plaisir, c'est très gentil !" },
            { prompt: "3. Vous pouvez venir dîner, vendredi ? — Non, ___.", ar: "ارفض بأدب: للأسف سنكون غائبين / لن نكون هنا.", answers: ["c'est dommage, nous sommes absents", "je suis désolé, je ne serai pas là", "hélas, nous ne serons pas là", "nous sommes pris"], display: "c'est dommage, nous sommes absents ce jour-là" },
            { prompt: "4. Vous serez là, jeudi, pour notre fête ? — Oui, ___.", ar: "اقبل الدعوة: هذا سيسعدني حقًا.", answers: ["ça me ferait vraiment plaisir", "avec plaisir", "je serai là avec plaisir", "c'est une bonne idée"], display: "ça me ferait vraiment plaisir" },
            { prompt: "5. Vous voulez déjeuner avec nous ? — Oui, ___.", ar: "اقبل الدعوة: إنها فكرة جيدة / بكل سرور.", answers: ["c'est une bonne idée", "avec plaisir", "volontiers", "ça me ferait très plaisir"], display: "c'est une bonne idée" }
          ]
        },
        {
          id: "u26_p85_5",
          dlgIdx: 0,
          page: 85,
          num: "5 (ص 85)",
          title: "À vous ! — ادعُ جيرانك لعشاء بسيط وتفقوا على موعد مناسب",
          type: "open"
        },
        {
          id: "u26_p87_1",
          dlgIdx: 1,
          page: 87,
          num: "1 (ص 87)",
          title: "Compréhension — الحوار 2 (في العمل): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Aude accepte de déjeuner avec Charlotte.", ar: "أود توافق على تناول الغداء مع شارلوت.", answer: true, exp: "صحيح: قالت « Oui, avec plaisir ! »." },
            { q: "2. Charlotte prendra un café avec Aude plus tard.", ar: "شارلوت ستشرب قهوة مع أود لاحقًا.", answer: false, exp: "خطأ: رفضت لأنها يجب أن تعود لمكتبها لحضور اجتماع (« Non, désolée, je ne peux pas... j'ai une réunion »)." }
          ]
        },
        {
          id: "u26_p87_2",
          dlgIdx: 1,
          page: 87,
          num: "2 (ص 87)",
          title: "Grammaire — استبدل « nous » بـ « on » مع التعديلات اللازمة",
          type: "fill",
          items: [
            { prompt: "1. Nous venons avec vous. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On vient avec vous.", "On vient avec vous"], display: "On vient avec vous." },
            { prompt: "2. Nous sommes arrivés en avance. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On est arrivés en avance.", "On est arrivés en avance"], display: "On est arrivés en avance." },
            { prompt: "3. Nous avons déjeuné ensemble. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On a déjeuné ensemble.", "On a déjeuné ensemble"], display: "On a déjeuné ensemble." },
            { prompt: "4. Nous nous sommes occupés de ce projet. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On s'est occupés de ce projet.", "On s'est occupés de ce projet"], display: "On s'est occupés de ce projet." },
            { prompt: "5. Nous ne nous couchons pas tôt. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On ne se couche pas tôt.", "On ne se couche pas tôt"], display: "On ne se couche pas tôt." },
            { prompt: "6. Nous partirons vendredi. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On partira vendredi.", "On partira vendredi"], display: "On partira vendredi." },
            { prompt: "7. Nous faisons du sport. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On fait du sport.", "On fait du sport"], display: "On fait du sport." },
            { prompt: "8. Nous allons prendre une décision. → ___", ar: "حوّل إلى صيغة « on ».", answers: ["On va prendre une décision.", "On va prendre une décision"], display: "On va prendre une décision." }
          ]
        },
        {
          id: "u26_p87_3",
          dlgIdx: 1,
          page: 87,
          num: "3 (ص 87)",
          title: "Vocabulaire — أكمل الجمل بمفردات العمل",
          type: "fill",
          items: [
            { prompt: "1. Les collègues déjeunent à la ___.", ar: "الزملاء يتغدون في كافيتريا الشركة.", answers: ["cantine"], display: "cantine" },
            { prompt: "2. Je dois ___ un rapport.", ar: "يجب أن أكتب/أعد تقريرًا (إجابتان ممكنتان).", answers: ["faire", "écrire"], display: "faire / écrire" },
            { prompt: "3. Ils ont reçu une vingtaine de ___ électroniques.", ar: "استلموا نحو عشرين بريدًا إلكترونيًا.", answers: ["courriers"], display: "courriers" },
            { prompt: "4. Ils vont organiser une ___ pour discuter de ce projet.", ar: "سينظمون اجتماعًا لمناقشة هذا المشروع.", answers: ["réunion"], display: "réunion" },
            { prompt: "5. Zut, le fax ne ___ pas !", ar: "تبا، الفاكس لا يعمل!", answers: ["marche"], display: "marche" },
            { prompt: "6. Je vais réserver une ___ pour la réunion de demain.", ar: "سأحجز قاعة اجتماعات لاجتماع الغد.", answers: ["salle de réunion", "salle"], display: "salle de réunion" }
          ]
        },
        {
          id: "u26_p87_4",
          dlgIdx: 1,
          page: 87,
          num: "4 (ص 87)",
          title: "Communication — أجب بتعبيرات متنوعة",
          type: "fill",
          items: [
            { prompt: "1. Tu viens déjeuner ? — Non, ___.", ar: "ارفض بأدب: آسف، لا أستطيع / أنا مشغول.", answers: ["désolé, je ne peux pas", "je suis pris", "je suis vraiment désolé"], display: "désolé, je ne peux pas !" },
            { prompt: "2. Tu veux un café ? — Oui, ___.", ar: "اقبل: بكل سرور / طوعًا.", answers: ["volontiers", "avec plaisir", "je veux bien"], display: "volontiers !" },
            { prompt: "3. Tu es libre, à 14 heures ? — Non, ___.", ar: "ارفض: أنا مشغول / لدي اجتماع.", answers: ["je suis pris", "désolé, je ne peux pas", "j'ai déjà une réunion"], display: "je suis pris" },
            { prompt: "4. Jeudi soir, ça te convient ? — Non, ___.", ar: "ارفض: للأسف، سيكون ذلك صعبًا.", answers: ["désolé, ça va être difficile", "désolée, ça va être difficile", "je ne suis pas libre"], display: "désolé, ça va être difficile" },
            { prompt: "5. La réunion est à 15 h 30, ça te va ? — Oui, ___.", ar: "وافق: هذا يناسبني.", answers: ["ça me va", "ça me convient", "c'est bien"], display: "ça me va" }
          ]
        },
        {
          id: "u26_p87_5",
          dlgIdx: 1,
          page: 87,
          num: "5 (ص 87)",
          title: "À vous ! — اقترح على أصدقائك غداءً أو فيلمًا أو قهوة وتخيل الردود",
          type: "open"
        }
      ],
      mission: "1) ادعُ جيرانك لحفل استقبال بسيط أو عشاء وتفقوا على يوم مناسب (ص 85). 2) ادعُ زميلك للغداء أو لشرب قهوة في العمل واقبل أو اعتذر بلباقة (ص 87).",
      modelAnswer: "Bonjour ! Nous organisons un dîner samedi soir, vous êtes libres ? — Oui, avec plaisir ! Et au bureau : Tu es libre pour déjeuner aujourd'hui ? — Oui, ça me va ! Tu veux prendre un café ? — Non, désolé, je dois retourner à mon bureau, j'ai une réunion."
    },

    27: {
      fullBook: true,
      bookPages: '88–89',
      dialogues: [
        {
          title: '1. Au bureau (ص 88 · تسجيل 47)',
          shortTitle: 'في المكتب · ص 88',
          audio: './audio/u27_d1.mp3',
          image: './img/u27_d1.jpg',
          introEnd: 9.75,
          turns: [
            { speaker: "Denis", fr: "Isabelle, s'il vous plaît, est-ce que vous pouvez prévenir Alain Sabatier que je serai un peu en retard ? Ah ! Autre chose : il faudrait envoyer ce fax aujourd'hui, parce que j'ai besoin d'une réponse rapide.", ar: "إيزابيل، من فضلكِ، هل يمكنكِ إبلاغ آلان ساباتيه أنني سأتأخر قليلًا؟ آه! شيء آخر: ينبغي إرسال هذا الفاكس اليوم، لأنني بحاجة إلى رد سريع.", clip: [9.90, 19.50] },
            { speaker: "Isabelle", fr: "D'accord, je m'en occupe tout de suite. Zut, je ne sais pas si le fax marche bien... Odile, tu peux me donner le numéro de fax de la société BNH ?", ar: "حسنًا، سأتولى الأمر فورًا. تبا، لا أعرف إن كان الفاكس يعمل جيدًا... أوديل، هل يمكنكِ إعطائي رقم فاكس شركة BNH؟", clip: [21.35, 29.15] },
            { speaker: "Odile", fr: "Oui, tiens, le voilà. Dis-moi, ça t'ennuierait de répondre à mon téléphone pendant quelques minutes ?", ar: "نعم، تفضلي، ها هو. قولي لي، هل يضايقكِ أن تردي على هاتفي لبضع دقائق؟", clip: [31.55, 37.30] },
            { speaker: "Isabelle", fr: "Non, pas du tout, je fais passer ce fax et je m'installe à ton bureau dans un instant.", ar: "لا، على الإطلاق، سأرسل هذا الفاكس وأجلس في مكتبكِ بعد لحظة.", clip: [37.45, 41.45] }
          ]
        }
      ],
      cards: [
        ["Est-ce que vous pouvez prévenir Alain que je serai un peu en retard ?", "هل يمكنك إبلاغ آلان أنني سأتأخر قليلًا؟"],
        ["Il faudrait envoyer ce fax aujourd'hui.", "ينبغي إرسال هذا الفاكس اليوم."],
        ["D'accord, je m'en occupe tout de suite.", "حسنًا، سأتولى الأمر فورًا."],
        ["Je ne sais pas si le fax marche bien.", "لا أعرف إن كان الفاكس يعمل جيدًا."],
        ["Tu peux me donner le numéro de fax ?", "هل يمكنك إعطائي رقم الفاكس؟"],
        ["Ça t'ennuierait de répondre à mon téléphone pendant quelques minutes ?", "هل يضايقك أن تردي على هاتفي لبضع دقائق؟"],
        ["Non, pas du tout, je m'installe à ton bureau dans un instant.", "لا، أبدًا، سأجلس في مكتبك بعد لحظة."],
        ["Vous pourriez téléphoner à ce client ?", "هل يمكنك الاتصال بهذا العميل؟ (طلب مهذب)"],
        ["Tu pourrais m'aider un moment ?", "هل يمكنك مساعدتي قليلًا؟"],
        ["Je reviens dans huit jours.", "سأعود بعد أسبوع (8 أيام)."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Est-ce que vous pouvez... + infinitif ? / Est-ce que tu peux... + infinitif ?", ar: "هل تستطيع أن...؟ / هل يمكنك أن...؟" },
        { dlgIdx: 0, fr: "Vous pourriez... + infinitif ? / Tu pourrais... + infinitif ?", ar: "هل بمقدورك أن...؟ (صيغة طلب أكثر تهذيبًا)" },
        { dlgIdx: 0, fr: "Il faudrait... + infinitif", ar: "ينبغي / يلزم أن..." },
        { dlgIdx: 0, fr: "Ça vous ennuierait de... + infinitif ? / Ça t'ennuierait de... + infinitif ?", ar: "هل يزعجك / يضايقك أن...؟" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le discours indirect — الكلام المنقول (ص 88)",
          items: [
            { fr: "Dites-lui : « Je serai en retard ». → Vous pouvez lui dire que je serai en retard ?", ar: "الجملة الخبرية المنقولة تبدأ بـ que (أنّ)." },
            { fr: "Je dois demander : « Est-ce que c'est important ? » → Je dois demander si c'est important.", ar: "السؤال بـ (هل / Est-ce que) يتحول في الكلام المنقول إلى si (ما إذا / إن)." },
            { fr: "« Luc est là ? » → Je ne sais pas si Luc est là.", ar: "السؤال المباشر بدون أداة استفهام يأخذ si أيضًا." },
            { fr: "Demandez-lui : « Où est-ce que vous travaillez ? » → Demandez-lui où il travaille.", ar: "الأسئلة بأدوات استفهام (où, quand, comment...) تحتفظ بالأداة بدون est-ce que." },
            { fr: "Demandez-leur : « Quand est-ce que vous partez ? » → Demandez-leur quand ils partent.", ar: "مثال مع quand: « اسألهم متى يغادرون »." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Le temps et les délais (ص 88)",
          arTitle: "الوقت والمواعيد",
          items: [
            { fr: "quelques minutes", ar: "بضع دقائق" },
            { fr: "un instant", ar: "لحظة وجيزة" },
            { fr: "un moment", ar: "برهة / قليل من الوقت" },
            { fr: "un certain temps", ar: "فترة معينة من الوقت" },
            { fr: "un quart d'heure (= 15 minutes)", ar: "ربع ساعة (15 دقيقة)" },
            { fr: "tout de suite = immédiatement", ar: "فورًا / في الحال" },
            { fr: "huit jours = une semaine", ar: "أسبوع واحد" },
            { fr: "quinze jours = deux semaines", ar: "أسبوعان" },
            { fr: "hier", ar: "أمس" },
            { fr: "aujourd'hui", ar: "اليوم" },
            { fr: "demain", ar: "غدًا" },
            { fr: "la semaine dernière", ar: "الأسبوع الماضي" },
            { fr: "la semaine prochaine", ar: "الأسبوع القادم" },
            { fr: "être en avance", ar: "يصل مبكرًا (قبل الموعد)" },
            { fr: "être en retard", ar: "يتأخر عن الموعد" },
            { fr: "être à l'heure = être ponctuel", ar: "في الموعد بالضبط (منضبط)" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarques de vocabulaire (ص 88) : 1. يقول الفرنسيون « huit jours » بمعنى أسبوع واحد، و« quinze jours » بمعنى أسبوعين (مثل: « Je reviens dans huit jours » = سأعود بعد أسبوع). 2. عبارة « Je m'en occupe » معناها: « سأتولى الأمر / سأفعله فورًا »." }
      ],
      activities: [
        {
          id: "u27_p89_1",
          dlgIdx: 0,
          page: 89,
          num: "1 (ص 89)",
          title: "Compréhension — الحوار (في المكتب): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Denis ne sera pas à l'heure à son rendez-vous.", ar: "دوني لن يكون في الموعد المحدد لاجتماعه.", answer: true, exp: "صحيح: طلب إبلاغ آلان ساباتيه بأنه سيتأخر قليلًا (« je serai un peu en retard »)." },
            { q: "2. Le fax ne marche pas.", ar: "جهاز الفاكس لا يعمل.", answer: false, exp: "خطأ: إيزابيل قالت فقط « je ne sais pas si le fax marche bien »، ثم أرسلت الفاكس بالفعل في النهاية." },
            { q: "3. Isabelle va prendre les appels d'Odile.", ar: "إيزابيل سترد على مكالمات أوديل.", answer: true, exp: "صحيح: وافقت على الجلوس في مكتب أوديل والرد على هاتفها لبضع دقائق." }
          ]
        },
        {
          id: "u27_p89_2",
          dlgIdx: 0,
          page: 89,
          num: "2 (ص 89)",
          title: "Grammaire — حوّل الجمل إلى الكلام المنقول",
          type: "fill",
          items: [
            { prompt: "1. Est-ce qu'elle est libre ? → Je ne sais pas ___.", ar: "لا أعرف إن كانت متفرغة.", answers: ["si elle est libre", "s'elle est libre"], display: "si elle est libre" },
            { prompt: "2. Nous serons absents. → Dis-lui ___.", ar: "قل له إننا سنكون غائبين.", answers: ["que nous serons absents", "qu'on sera absents"], display: "que nous serons absents" },
            { prompt: "3. Est-ce que la salle est réservée ? → Il faut que je demande ___.", ar: "يجب أن أسأل إن كانت القاعة محجوزة.", answers: ["si la salle est réservée"], display: "si la salle est réservée" },
            { prompt: "4. Où est-ce qu'ils habitent ? → Demandez-leur ___.", ar: "اسألهم أين يسكنون.", answers: ["où ils habitent"], display: "où ils habitent" },
            { prompt: "5. Est-ce qu'il est invité ? → Demande-lui ___.", ar: "اسأله إن كان مدعوًا.", answers: ["s'il est invité"], display: "s'il est invité" }
          ]
        },
        {
          id: "u27_p89_3",
          dlgIdx: 0,
          page: 89,
          num: "3 (ص 89)",
          title: "Vocabulaire — أكمل بتعبيرات الوقت",
          type: "fill",
          items: [
            { prompt: "1a. La réunion est à 16 heures. Si Paul arrive à 15 h 50, il est ___...", ar: "وصل قبل الموعد بـ 10 دقائق.", answers: ["en avance"], display: "en avance" },
            { prompt: "1b. ... à 16 h 10, il est ___...", ar: "وصل بعد الموعد بـ 10 دقائق.", answers: ["en retard"], display: "en retard" },
            { prompt: "1c. ... à 16 heures, il est ___.", ar: "وصل في الموعد بالضبط.", answers: ["à l'heure", "ponctuel"], display: "à l'heure" },
            { prompt: "2a. ___, nous sommes le 26 novembre.", ar: "اليوم هو 26 نوفمبر.", answers: ["Aujourd'hui", "aujourd'hui"], display: "Aujourd'hui" },
            { prompt: "2b. ___, c'était le 25.", ar: "أمس كان 25.", answers: ["Hier", "hier"], display: "Hier" },
            { prompt: "2c. ___, nous serons le 27.", ar: "غدًا سيكون 27.", answers: ["Demain", "demain"], display: "Demain" },
            { prompt: "3. J'arrive ___ !", ar: "سآتي فورًا / حالًا!", answers: ["tout de suite", "immédiatement"], display: "tout de suite" },
            { prompt: "4. Il revient dans 15 minutes = dans un ___.", ar: "سيعود خلال ربع ساعة.", answers: ["quart d'heure"], display: "quart d'heure" },
            { prompt: "5. Elle est en vacances pour une semaine, elle revient dans ___ jours.", ar: "ستعود بعد أسبوع (8 أيام بالفرنسية).", answers: ["huit", "8"], display: "huit" }
          ]
        },
        {
          id: "u27_p89_4",
          dlgIdx: 0,
          page: 89,
          num: "4 (ص 89)",
          title: "Communication — أكمل بالفعل المناسب لطلب خدمة",
          type: "fill",
          items: [
            { prompt: "1. Ça vous ___ de changer l'heure de la réunion ?", ar: "هل يضايقكم تغيير موعد الاجتماع؟", answers: ["ennuierait"], display: "ennuierait" },
            { prompt: "2. Est-ce que tu ___ me donner l'adresse électronique de Ludovic ?", ar: "هل يمكنك إعطائي البريد الإلكتروني للودوفيك؟", answers: ["peux", "pourrais"], display: "peux" },
            { prompt: "3. Est-ce que ça t'___ de déjeuner à 13 heures au lieu de 12 heures ?", ar: "هل يضايقك أن نتغدى الساعة 13 بدلًا من 12؟", answers: ["ennuierait"], display: "ennuierait" },
            { prompt: "4. Est-ce que vous ___ téléphoner à Benjamin Rousseau ?", ar: "هل يمكنكم الاتصال ببنجامين روسو؟", answers: ["pouvez", "pourriez"], display: "pouvez" },
            { prompt: "5. Il ___ envoyer ce courrier avant midi, s'il vous plaît.", ar: "ينبغي إرسال هذا البريد قبل الظهر من فضلك.", answers: ["faudrait", "faut"], display: "faudrait" }
          ]
        },
        {
          id: "u27_p89_5",
          dlgIdx: 0,
          page: 89,
          num: "5 (ص 89)",
          title: "À vous ! — اطلب من زميلك إرسال فاكس، الاتصال بعميل، تعديل موعد الاجتماع، وإيجاد عنوان",
          type: "open"
        }
      ],
      mission: "اطلب من زميلك في العمل 3 خدمات بأدب وتنويع في الصيغ: إبلاغ شخص أنك ستتأخر، إرسال فاكس عاجل، والرد على الهاتف لبضع دقائق.",
      modelAnswer: "Est-ce que tu peux prévenir Alain que je serai un peu en retard ? Il faudrait aussi envoyer ce fax tout de suite. Et ça t'ennuierait de répondre à mon téléphone pendant quelques minutes ?"
    },

    28: {
      fullBook: true,
      bookPages: '90–91',
      dialogues: [
        {
          title: "1. La préparation d'un pique-nique (ص 90 · تسجيل 48)",
          shortTitle: 'نزهة في الغابة · ص 90',
          audio: './audio/u28_d1.mp3',
          image: './img/u28_d1.jpg',
          introEnd: 10.50,
          turns: [
            { speaker: "Hélène", fr: "Et si on faisait un pique-nique ?", ar: "ما رأيك لو قمنا بنزهة خلوية (بيكنيك)؟", clip: [10.50, 12.40] },
            { speaker: "Jérôme", fr: "Ah oui, bonne idée ! On pourrait aller dans la forêt, c'est magnifique à cette saison.", ar: "آه نعم، فكرة جيدة! يمكننا الذهاب إلى الغابة، إنها رائعة في هذا الفصل.", clip: [12.55, 17.25] },
            { speaker: "Hélène", fr: "Oui, pourquoi pas ? Qu'est-ce qu'on emporte ?", ar: "نعم، ولمَ لا؟ ماذا سنأخذ معنا؟", clip: [17.35, 20.00] },
            { speaker: "Jérôme", fr: "On pourrait prendre du jambon, du pain, des tomates...", ar: "يمكننا أن نأخذ جامبون، وخبزًا، وطماطم...", clip: [22.05, 26.15] },
            { speaker: "Hélène", fr: "Et si on achetait des gâteaux, pour le dessert ?", ar: "وما رأيك لو اشترينا حلويات للتحلية؟", clip: [26.20, 30.35] },
            { speaker: "Jérôme", fr: "Oui, je propose qu'on s'arrête à la pâtisserie. Et qu'est-ce que tu dirais d'une petite bouteille de rosé, pour accompagner tout ça ?", ar: "نعم، أقترح أن نتوقف عند محل الحلويات. وما رأيكِ في زجاجة صغيرة من مشروب الروزيه لمرافقة كل ذلك؟", clip: [30.45, 35.15] },
            { speaker: "Hélène", fr: "Bonne idée... n'oublions pas les verres et les assiettes en carton. On va mettre tout ça dans le sac à dos ?", ar: "فكرة جيدة... لننتبه ألّا ننسى الأكواب والأطباق الورقية. هل سنضع كل هذا في حقيبة الظهر؟", clip: [37.00, 43.38] }
          ]
        }
      ],
      cards: [
        ["Et si on faisait un pique-nique ?", "ما رأيك لو قمنا بنزهة خلوية؟"],
        ["On pourrait aller dans la forêt.", "يمكننا الذهاب إلى الغابة."],
        ["Oui, pourquoi pas ? Qu'est-ce qu'on emporte ?", "نعم، ولمَ لا؟ ماذا سنأخذ معنا؟"],
        ["Et si on achetait des gâteaux, pour le dessert ?", "وما رأيك لو اشترينا حلويات للتحلية؟"],
        ["Je propose qu'on s'arrête à la pâtisserie.", "أقترح أن نتوقف عند محل الحلويات."],
        ["Qu'est-ce que tu dirais d'une promenade ?", "ما رأيك في جولة مشيًا على الأقدام؟"],
        ["N'oublions pas les verres et les assiettes en carton.", "لا ننسَ الأكواب والأطباق الورقية."],
        ["On va mettre tout ça dans le sac à dos ?", "هل سنضع كل هذا في حقيبة الظهر؟"],
        ["Je propose d'organiser une fête.", "أقترح أن ننظم حفلة."],
        ["Nous pourrions partir à la montagne.", "يمكننا أن نسافر إلى الجبل."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je propose que... + subjonctif", ar: "أقترح أن... (يتبعها صيغة المنصوب subjonctif)" },
        { dlgIdx: 0, fr: "Je propose de... + infinitif", ar: "أقترح أن... (يتبعها الفعل في المصدر)" },
        { dlgIdx: 0, fr: "Qu'est-ce que tu dirais de... + infinitif ? / Qu'est-ce que vous diriez de... + infinitif ?", ar: "ما رأيك / ما رأيكم في...؟" },
        { dlgIdx: 0, fr: "On pourrait (familier)... + infinitif ? / Nous pourrions... + infinitif", ar: "يمكننا أن... (للاقتراح المهذب)" },
        { dlgIdx: 0, fr: "Et si... + imparfait ?", ar: "وما رأيك لو...؟ (صيغة اقتراح شائعة جدًا)" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Le conditionnel présent — صيغة الشرط/الاقتراح المهذب (ص 90)",
          items: [
            { fr: "Radical du futur + terminaisons de l'imparfait (-ais, -ais, -ait, -ions, -iez, -aient)", ar: "يتكون من جذر المستقبل البسيط + نهايات الماضي المستمر." },
            { fr: "partir : je partirais, tu partirais, il partirait, nous partirions, vous partiriez, ils partiraient", ar: "مثال فعل قياسي (partir)." },
            { fr: "venir : je viendrais, tu viendrais...", ar: "جذر غير منتظم: viendr-" },
            { fr: "aller : j'irais, tu irais...", ar: "جذر غير منتظم: ir-" },
            { fr: "pouvoir : je pourrais, tu pourrais...", ar: "جذر غير منتظم: pourr- (مهم جدًا في الاقتراح والطلب المهذب)" }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Le pique-nique & la nature (ص 90)",
          arTitle: "النزهة والطبيعة",
          items: [
            { fr: "faire un pique-nique", ar: "يقوم بنزهة خلوية" },
            { fr: "pique-niquer", ar: "يتنزه في الطبيعة" },
            { fr: "des assiettes en carton", ar: "أطباق ورقية (كرتون)" },
            { fr: "des serviettes en papier", ar: "مناديل ورقية" },
            { fr: "des verres en plastique", ar: "أكواب بلاستيكية" },
            { fr: "une thermos", ar: "ترمس (حافظة مشروبات)" },
            { fr: "un sac à dos", ar: "حقيبة ظهر" },
            { fr: "faire une promenade", ar: "يتمشى / يقوم بنزهة مشيًا" },
            { fr: "trouver un endroit pour pique-niquer", ar: "يجد مكانًا للنزهة" },
            { fr: "à l'ombre", ar: "في الظل" },
            { fr: "au soleil", ar: "في الشمس" },
            { fr: "la forêt = les bois", ar: "الغابة / الأحراش" },
            { fr: "la campagne", ar: "الريف" },
            { fr: "la mer", ar: "البحر" },
            { fr: "la montagne", ar: "الجبل" }
          ]
        }
      ],
      activities: [
        {
          id: "u28_p91_1",
          dlgIdx: 0,
          page: 91,
          num: "1 (ص 91)",
          title: "Compréhension — الحوار (النزهة): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Jérôme aimerait aller dans les bois.", ar: "جيروم يود الذهاب إلى الغابة/الأحراش.", answer: true, exp: "صحيح: قال « On pourrait aller dans la forêt » (وla forêt = les bois)." },
            { q: "2. Hélène n'aime pas les gâteaux.", ar: "إيلين لا تحب الحلويات/الكيك.", answer: false, exp: "خطأ: هي التي اقترحت شراء الحلويات (« Et si on achetait des gâteaux, pour le dessert ? »)." },
            { q: "3. Hélène et Jérôme vont boire du vin.", ar: "إيلين وجيروم سيشربان نبيذًا.", answer: true, exp: "صحيح: اتفقا على أخذ « une petite bouteille de rosé »." }
          ]
        },
        {
          id: "u28_p91_2",
          dlgIdx: 0,
          page: 91,
          num: "2 (ص 91)",
          title: "Grammaire — أكمل بصيغة الشرط (Conditionnel présent)",
          type: "fill",
          items: [
            { prompt: "1. Je ___ volontiers un thé. (prendre)", ar: "سآخذ شايًا بكل سرور.", answers: ["prendrais"], display: "prendrais" },
            { prompt: "2. On ___ aller à la mer. (pouvoir)", ar: "يمكننا الذهاب إلى البحر.", answers: ["pourrait"], display: "pourrait" },
            { prompt: "3. Si elle pouvait, elle ___ du ski. (faire)", ar: "لو استطاعت، لَتزلّجت على الجليد.", answers: ["ferait"], display: "ferait" },
            { prompt: "4. Si tu avais un travail, tu ___ content, non ? (être)", ar: "لو كان لديك عمل، لكنت سعيدًا، أليس كذلك؟", answers: ["serais"], display: "serais" },
            { prompt: "5. Qu'est-ce que tu ___ de faire une promenade ? (dire)", ar: "ما رأيك في أن نتمشى قليلًا؟", answers: ["dirais"], display: "dirais" },
            { prompt: "6. Vous ___ réserver une chambre. (devoir)", ar: "ينبغي عليكم حجز غرفة.", answers: ["devriez"], display: "devriez" }
          ]
        },
        {
          id: "u28_p91_3",
          dlgIdx: 0,
          page: 91,
          num: "3 (ص 91)",
          title: "Vocabulaire — أكمل بمفردات النزهة والطبيعة",
          type: "fill",
          items: [
            { prompt: "1. Nous aimons bien manger dans la nature, faire des ___.", ar: "نحب الأكل في الطبيعة والقيام بنزهات خلوية.", answers: ["pique-niques", "pique-nique"], display: "pique-niques" },
            { prompt: "2. Tu peux mettre le café dans une ___, pour qu'il reste chaud ?", ar: "هل يمكنك وضع القهوة في ترمس لتبقى ساخنة؟", answers: ["thermos"], display: "thermos" },
            { prompt: "3. Tu veux t'installer au soleil ? — Non, je préfère m'asseoir à ___.", ar: "لا، أفضل الجلوس في الظل.", answers: ["l'ombre"], display: "l'ombre" },
            { prompt: "4a. Ils aiment la nature, les arbres, ils font des ___...", ar: "يحبون الطبيعة والأشجار، يقومون بنزهات مشيًا (promenades)...", answers: ["promenades"], display: "promenades" },
            { prompt: "4b. ... en ___.", ar: "... في الغابة.", answers: ["forêt"], display: "forêt" },
            { prompt: "5a. Pour pique-niquer, j'emporte des assiettes en ___...", ar: "آخذ معي أطباقًا من الكرتون...", answers: ["carton"], display: "carton" },
            { prompt: "5b. ... et des serviettes en ___.", ar: "... ومناديل من الورق.", answers: ["papier"], display: "papier" }
          ]
        },
        {
          id: "u28_p91_4",
          dlgIdx: 0,
          page: 91,
          num: "4 (ص 91)",
          title: "Communication — اختر « de » أو « que » أو « rien (بدون أداة) »",
          type: "mcq_group",
          items: [
            { q: "1. Je propose ___ organiser une fête.", ar: "أقترح تنظيم حفلة.", options: ["de / d'", "que", "rien (بدون أداة)"], answer: "de / d'", exp: "Je propose de + infinitif (تُكتب d' قبل حرف متحرك: d'organiser)." },
            { q: "2. Qu'est-ce que tu dirais ___ inviter Anne et Christian ?", ar: "ما رأيك في دعوة آن وكريستيان؟", options: ["de / d'", "que", "rien (بدون أداة)"], answer: "de / d'", exp: "Qu'est-ce que tu dirais de + infinitif (هنا d'inviter)." },
            { q: "3. On pourrait ___ faire une promenade.", ar: "يمكننا أن نتمشى.", options: ["de / d'", "que", "rien (بدون أداة)"], answer: "rien (بدون أداة)", exp: "pouvoir يتبعه المصدر مباشرة بدون حرف جر." },
            { q: "4. Je propose ___ tu téléphones à Adèle.", ar: "أقترح أن تتصل بأديل.", options: ["de / d'", "que", "rien (بدون أداة)"], answer: "que", exp: "Je propose que + فاعل + فعل (هنا: que tu téléphones)." },
            { q: "5. Il propose ___ faire un pique-nique avec les enfants.", ar: "هو يقترح القيام بنزهة مع الأطفال.", options: ["de / d'", "que", "rien (بدون أداة)"], answer: "de / d'", exp: "proposer de + infinitif." },
            { q: "6. Nous pourrions ___ mettre la thermos dans le sac à dos.", ar: "يمكننا وضع الترمس في حقيبة الظهر.", options: ["de / d'", "que", "rien (بدون أداة)"], answer: "rien (بدون أداة)", exp: "Nous pourrions + مصدر مباشرة بدون حرف جر." }
          ]
        },
        {
          id: "u28_p91_5",
          dlgIdx: 0,
          page: 91,
          num: "5 (ص 91)",
          title: "À vous ! — اقترح على أصدقائك أنشطة لعطلة نهاية الأسبوع بتعبيرات متنوعة",
          type: "open"
        }
      ],
      mission: "اقترح على صديقك الخروج في نزهة إلى الغابة أو الريف باستخدام 3 صيغ اقتراح مختلفة (Et si..., On pourrait..., Je propose que...).",
      modelAnswer: "Et si on faisait un pique-nique dimanche ? On pourrait aller à la campagne. Je propose qu'on emporte des gâteaux et une thermos de café !"
    },

    29: {
      fullBook: true,
      bookPages: '92–97',
      dialogues: [
        {
          title: '1. À la pharmacie (ص 92 · تسجيل 49)',
          shortTitle: 'في الصيدلية · ص 92',
          audio: './audio/u29_d1.mp3',
          image: './img/u29_d1.jpg',
          introEnd: 9.80,
          turns: [
            { speaker: "Simon", fr: "Bonjour, madame, je voudrais quelque chose pour la digestion, s'il vous plaît.", ar: "صباح الخير يا مدام، أريد شيئًا للهضم، من فضلكِ.", clip: [9.90, 13.20] },
            { speaker: "La pharmacienne", fr: "Oui, monsieur. C'est pour vous ou pour un enfant ?", ar: "نعم يا سيدي. هل هو لك أم لطفل؟", clip: [13.55, 16.80] },
            { speaker: "Simon", fr: "C'est pour moi. J'ai mangé quelque chose que je n'ai pas digéré.", ar: "إنه لي. أكلت شيئًا لم أهضمه.", clip: [16.95, 19.90] },
            { speaker: "La pharmacienne", fr: "Vous avez de la fièvre ?", ar: "هل لديك حرارة (حمّى)؟", clip: [22.65, 23.65] },
            { speaker: "Simon", fr: "Non, je ne crois pas.", ar: "لا، لا أعتقد ذلك.", clip: [24.00, 25.15] },
            { speaker: "La pharmacienne", fr: "Voilà, je vais vous donner ceci. Vous prenez deux comprimés, deux fois par jour.", ar: "تفضل، سأعطيك هذا. تأخذ قرصين، مرتين في اليوم.", clip: [25.40, 30.20] },
            { speaker: "Simon", fr: "Je voudrais aussi quelque chose pour le rhume, pour un enfant de 6 ans.", ar: "أريد أيضًا شيئًا لنزلة البرد، لطفل عمره 6 سنوات.", clip: [30.40, 34.80] },
            { speaker: "La pharmacienne", fr: "Il tousse ?", ar: "هل يكحّ (يسعل)؟", clip: [37.50, 38.35] },
            { speaker: "Simon", fr: "Oui, et il a mal à la gorge.", ar: "نعم، وحلقه يؤلمه.", clip: [38.45, 40.70] },
            { speaker: "La pharmacienne", fr: "Alors, je vais vous donner un sirop qui est très efficace. Vous lui donnerez une cuillerée à soupe de sirop, quatre fois par jour.", ar: "إذن، سأعطيك شرابًا فعالًا جدًا. ستعطيه ملعقة كبيرة من الشراب، أربع مرات في اليوم.", clip: [40.85, 47.05] }
          ]
        },
        {
          title: '2. Une jambe cassée (ص 94 · تسجيل 50)',
          shortTitle: 'ساق مكسورة · ص 94',
          audio: './audio/u29_d2.mp3',
          image: './img/u29_d2.jpg',
          introEnd: 4.40,
          turns: [
            { speaker: "Madame Mercier", fr: "Oh là là ! Qu'est-ce qui vous est arrivé ?", ar: "يا إلهي! ماذا حدث لكِ؟", clip: [4.70, 6.98] },
            { speaker: "Madame Fleury", fr: "Je me suis cassé la jambe !", ar: "لقد كُسرت ساقي!", clip: [7.05, 8.62] },
            { speaker: "Mme Mercier", fr: "Je vois ! Comment vous avez fait ça ?", ar: "أرى ذلك! كيف فعلتِ هذا؟", clip: [8.68, 10.85] },
            { speaker: "Mme Fleury", fr: "C'est vraiment bête, je suis tombée dans l'escalier...", ar: "الأمر سخيف حقًا، لقد سقطت على السلم...", clip: [10.88, 13.90] },
            { speaker: "Mme Mercier", fr: "Dans l'escalier ?!", ar: "على السلم؟!", clip: [15.65, 16.65] },
            { speaker: "Mme Fleury", fr: "Mais oui, samedi dernier, je suis descendue pour faire mes courses, j'étais assez pressée. J'ai raté une marche et je me suis retrouvée un étage plus bas. Maintenant, j'ai la jambe dans le plâtre pour quatre semaines...", ar: "نعم بالتأكيد، يوم السبت الماضي، نزلت لأتسوق، وكنت مستعجلة جدًا. أخطأتُ درجةً فوجدت نفسي في الطابق الأسفل. والآن ساقي في الجبس لمدة أربعة أسابيع...", clip: [16.70, 31.55] },
            { speaker: "Mme Mercier", fr: "Oh ma pauvre ! Si vous avez besoin de quelque chose, n'hésitez pas à m'appeler, je suis là toute la journée.", ar: "يا مسكينة! إذا احتجتِ أي شيء، لا تترددي في الاتصال بي، أنا هنا طوال اليوم.", clip: [31.90, 37.02] },
            { speaker: "Mme Fleury", fr: "Merci, je ne dis pas non...", ar: "شكرًا، لن أرفض بكل تأكيد...", clip: [37.08, 38.60] }
          ]
        },
        {
          title: '3. Chez le médecin (ص 96 · تسجيل 51)',
          shortTitle: 'عند الطبيب · ص 96',
          audio: './audio/u29_d3.mp3',
          image: './img/u29_d3.jpg',
          introEnd: 3.85,
          turns: [
            { speaker: "Le médecin", fr: "Bonjour, monsieur. Alors, qu'est-ce qui ne va pas ? Vous boitez ?", ar: "صباح الخير يا سيدي. إذن، ما المشكلة؟ هل تعرج؟", clip: [3.85, 7.65] },
            { speaker: "Le patient", fr: "Je me suis fait mal à la cheville. En fait, je me suis tordu la cheville en courant dans la rue.", ar: "آذيتُ كاحلي. في الحقيقة، التوى كاحلي أثناء الجري في الشارع.", clip: [7.95, 12.75] },
            { speaker: "Le médecin", fr: "Montrez-moi votre cheville, s'il vous plaît. (...) Ah oui, elle est enflée. Tournez la cheville vers moi.", ar: "أرني كاحلك من فضلك. (...) آه نعم، إنه متورم. أدر الكاحل نحوي.", clip: [12.85, 19.30] },
            { speaker: "Le patient", fr: "Aïe !", ar: "آه (مؤلم)!", clip: [19.32, 22.40] },
            { speaker: "Le médecin", fr: "Posez le pied par terre. Quand j'appuie là, ça fait mal ?", ar: "ضع قدمك على الأرض. عندما أضغط هنا، هل يؤلمك؟", clip: [22.48, 25.62] },
            { speaker: "Le patient", fr: "Aïe ! Oui, ça fait mal !", ar: "آه! نعم، يؤلمني!", clip: [25.68, 27.40] },
            { speaker: "Le médecin", fr: "Eh bien, je pense que vous avez une grosse entorse ! Je vais vous prescrire une radio, pour vérifier que ce n'est pas cassé.", ar: "حسنًا، أعتقد أن لديك التواءً شديدًا! سأصف لك أشعة للتأكد من أنه غير مكسور.", clip: [28.15, 33.25] }
          ]
        }
      ],
      cards: [
        ["Je voudrais quelque chose pour la digestion.", "أريد شيئًا للهضم."],
        ["Vous avez de la fièvre ?", "هل لديك حرارة؟"],
        ["Vous prenez deux comprimés, deux fois par jour.", "تأخذ قرصين مرتين في اليوم."],
        ["Il tousse et il a mal à la gorge.", "هو يكحّ وحلقه يؤلمه."],
        ["Qu'est-ce qui vous est arrivé ?", "ماذا حدث لك؟"],
        ["Je me suis cassé la jambe.", "كُسرت ساقي."],
        ["Je suis tombée dans l'escalier.", "سقطت على السلم."],
        ["J'ai la jambe dans le plâtre pour quatre semaines.", "ساقي في الجبس لمدة أربعة أسابيع."],
        ["Qu'est-ce qui ne va pas ? Vous boitez ?", "ما المشكلة؟ هل تعرج؟"],
        ["Je me suis tordu la cheville en courant.", "التوى كاحلي أثناء الجري."],
        ["Quand j'appuie là, ça fait mal ?", "عندما أضغط هنا، هل يؤلمك؟"],
        ["Je vais vous prescrire une radio.", "سأصف لك أشعة."]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Je voudrais quelque chose pour.../contre...", ar: "أريد شيئًا لـ... / ضد..." },
        { dlgIdx: 0, fr: "J'ai de la fièvre. J'ai 38°5 de fièvre. (« trente-huit cinq »)", ar: "لديّ حمّى. حرارتي 38.5." },
        { dlgIdx: 0, fr: "Je tousse.", ar: "أنا أكحّ (أسعل)." },
        { dlgIdx: 0, fr: "J'ai mal à la gorge.", ar: "حلقي يؤلمني." },
        { dlgIdx: 0, fr: "J'ai un rhume. = Je suis enrhumé.", ar: "عندي نزلة برد = أنا مزكوم." },
        { dlgIdx: 0, fr: "J'ai une indigestion.", ar: "عندي عسر هضم." },
        { dlgIdx: 1, fr: "Qu'est-ce qui vous est arrivé ? Qu'est-ce qui s'est passé ?", ar: "ماذا حدث لك؟ ما الذي جرى؟" },
        { dlgIdx: 1, fr: "Comment vous avez fait ça ? (familier)", ar: "كيف حدث هذا؟" },
        { dlgIdx: 1, fr: "Je suis tombé(e)... / Je n'ai pas vu... / J'ai raté une marche...", ar: "سقطتُ... / لم أرَ... / أخطأتُ درجة سلم..." },
        { dlgIdx: 2, fr: "Qu'est-ce qui ne va pas ?", ar: "ما الذي يؤلمك / ما المشكلة؟" },
        { dlgIdx: 2, fr: "Je me suis fait mal à... la main, la jambe. / Je me suis fait mal au... dos, pied.", ar: "آذيتُ يدي، ساقي / آذيتُ ظهري، قدمي." },
        { dlgIdx: 2, fr: "Ça fait mal ? — Oui, ça fait (très) mal !", ar: "هل هذا يؤلم؟ — نعم، يؤلم (جدًا)!" },
        { dlgIdx: 2, fr: "Où est-ce que vous avez mal ? — J'ai mal... à la tête, au bras, aux dents... J'ai très mal !", ar: "أين تشعر بالألم؟ — رأسي / ذراعي / أسناني تؤلمني... أشعر بألم شديد!" }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "Les pronoms indéfinis — الضمائر المبهمة (ص 92)",
          items: [
            { fr: "quelque chose ≠ rien", ar: "شيء ما ≠ لا شيء" },
            { fr: "quelqu'un ≠ personne", ar: "شخص ما ≠ لا أحد" },
            { fr: "quelque part ≠ nulle part", ar: "مكان ما ≠ في أي مكان (لا مكان)" },
            { fr: "n'importe où, n'importe qui, n'importe quand, n'importe quel...", ar: "في أي مكان، أي شخص، في أي وقت، أيّ..." },
            { fr: "tout ≠ rien", ar: "كل شيء ≠ لا شيء" },
            { fr: "chacun(e) ≠ aucun(e)", ar: "كل واحد(ة) ≠ ولا واحد(ة)" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Passé composé avec auxiliaire « être » — الماضي مع être (ص 94)",
          items: [
            { fr: "aller, venir, entrer, sortir, monter, descendre, partir, arriver, passer, rester, retourner, tomber, naître, mourir", ar: "الأفعال الـ 14 (الحركة والتحول) التي تُصرف في الماضي المركب مع être ويتطابق اسم المفعول مع الفاعل." },
            { fr: "Verbes pronominaux (s'occuper) : je me suis occupé(e), tu t'es occupé(e), il/elle s'est occupé(e)", ar: "جميع الأفعال الانعكاسية تأخذ المساعد être في الماضي المركب." },
            { fr: "nous nous sommes occupé(e)s, vous vous êtes occupé(e)(s), ils se sont occupés, elles se sont occupées", ar: "تطابق اسم المفعول في الجمع والمؤنث مع الضمير الانعكاسي." }
          ]
        },
        {
          dlgIdx: 2,
          title: "Le gérondif — الحال / التزامن (ص 96)",
          items: [
            { fr: "Exprime la manière : Comment vous avez fait ça ? — En courant. — En faisant du sport. — En coupant des légumes.", ar: "يعبر عن الكيفية (كيف؟): en + اسم الفاعل (-ant)، مثل: أثناء الجري، بممارسة الرياضة، أثناء تقطيع الخضار." },
            { fr: "Exprime la simultanéité : Quand est-ce que tu as vu Paul ? — En allant au bureau. — En attendant le bus.", ar: "يعبر عن التزامن (متى؟): أثناء الذهاب للمكتب، أثناء انتظار الحافلة." },
            { fr: "Arrête de parler en mangeant !", ar: "توقف عن الكلام أثناء الأكل!" }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "À la pharmacie (ص 92)",
          arTitle: "في الصيدلية",
          items: [
            { fr: "le pharmacien", ar: "الصيدلي" },
            { fr: "la pharmacienne", ar: "الصيدلانية" },
            { fr: "une ordonnance (= la prescription du médecin)", ar: "روشتة (وصفة الطبيب)" },
            { fr: "quelque chose pour le rhume", ar: "دواء لنزلة البرد" },
            { fr: "la fièvre", ar: "الحمّى / السخونة" },
            { fr: "prendre un médicament", ar: "يتناول دواءً" },
            { fr: "des vitamines", ar: "فيتامينات" },
            { fr: "un sirop contre la toux", ar: "شراب ضد السعال (الكحّة)" },
            { fr: "un comprimé d'aspirine", ar: "قرص أسبرين" },
            { fr: "un antibiotique", ar: "مضاد حيوي" },
            { fr: "des gouttes pour les yeux", ar: "قطرة للعين" }
          ]
        },
        {
          dlgIdx: 1,
          title: "Accidents & blessures (ص 94)",
          arTitle: "الحوادث والإصابات",
          items: [
            { fr: "se cogner contre quelque chose", ar: "يصطدم بشيء ما" },
            { fr: "se tordre la cheville", ar: "يلوي كاحله" },
            { fr: "avoir une entorse", ar: "يُصاب بالتواء في المفصل" },
            { fr: "tomber (dans l'escalier, dans la rue...)", ar: "يسقط / يقع (على السلم، في الشارع...)" },
            { fr: "se casser la jambe", ar: "تنكسر ساقه" },
            { fr: "avoir une fracture de la jambe", ar: "يُصاب بكسر في الساق" },
            { fr: "avoir le bras dans le plâtre", ar: "ذراعه في الجبس" },
            { fr: "enlever le plâtre", ar: "يفكّ الجبس" },
            { fr: "le bandage", ar: "الرباط / الضمادة" },
            { fr: "faire de la rééducation", ar: "يقوم بعلاج طبيعي (تأهيل)" }
          ]
        },
        {
          dlgIdx: 2,
          title: "Chez le médecin (ص 96)",
          arTitle: "عند الطبيب والفحص",
          items: [
            { fr: "être enflé", ar: "متورم / منتفخ" },
            { fr: "appuyer (sur...)", ar: "يضغط (على...)" },
            { fr: "tourner la cheville", ar: "يدير الكاحل" },
            { fr: "remuer le bras", ar: "يحرّك الذراع" },
            { fr: "remuer la main", ar: "يحرّك اليد" },
            { fr: "marcher avec des béquilles", ar: "يمشي بعكازين" },
            { fr: "boiter", ar: "يعرج" },
            { fr: "faire une radio", ar: "يعمل أشعة" },
            { fr: "faire un scanner", ar: "يعمل أشعة مقطعية" },
            { fr: "faire une prise de sang", ar: "يعمل تحليل دم" }
          ]
        }
      ],
      culturalNotes: [
        { dlgIdx: 0, text: "Remarque (ص 92) : يمكن للصيادلة في فرنسا تقديم نصائح طبية ووصف أدوية للمشكلات الصحية البسيطة بدون روشتة طبية." },
        { dlgIdx: 1, text: "Remarques (ص 94) : 1. يحب الفرنسيون صيغة النفي المزدوج للتعبير عن القبول بلطف: « Je ne dis pas non. » = « Je ne refuse pas. » = « أوافق ». 2. انتبه للتركيب مع أجزاء الجسم: نقول « Je me suis cassé la jambe » و« je me suis lavé les dents » (بأداة المعرفة وليس ma jambe)." }
      ],
      activities: [
        {
          id: "u29_p93_1",
          dlgIdx: 0,
          page: 93,
          num: "1 (ص 93)",
          title: "Compréhension — الحوار 1 (في الصيدلية): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Simon est très malade.", ar: "سيمون مريض جدًا.", answer: false, exp: "خطأ: لديه مشكلة هضم بسيطة فقط وليس لديه حرارة." },
            { q: "2. Il est enrhumé.", ar: "هو مصاب بنزلة برد.", answer: false, exp: "خطأ: الطفل البالغ من العمر 6 سنوات هو المصاب بنزلة البرد وليس سيمون." },
            { q: "3. Simon achète quelque chose contre la toux.", ar: "سيمون يشتري دواءً ضد السعال.", answer: true, exp: "صحيح: اشترى شرابًا فعّالًا للطفل الذي يكحّ." }
          ]
        },
        {
          id: "u29_p93_2",
          dlgIdx: 0,
          page: 93,
          num: "2 (ص 93)",
          title: "Grammaire — أجب بالنفي باستخدام الضمائر المبهمة",
          type: "fill",
          items: [
            { prompt: "1. Tu as tout vu ? — Non, ___.", ar: "لا، لم أرَ شيئًا.", answers: ["je n'ai rien vu"], display: "je n'ai rien vu" },
            { prompt: "2. Il connaît quelqu'un ? — Non, ___.", ar: "لا، لا يعرف أحدًا.", answers: ["il ne connaît personne"], display: "il ne connaît personne" },
            { prompt: "3. Vous avez mangé quelque chose ? — Non, ___.", ar: "لا، لم نأكل / لم آكل شيئًا.", answers: ["nous n'avons rien mangé", "je n'ai rien mangé"], display: "nous n'avons rien mangé" },
            { prompt: "4. On peut acheter de l'aspirine seulement dans quelques pharmacies particulières ? — Non, ___.", ar: "لا، في أي صيدلية (في كل مكان).", answers: ["dans n'importe quelle pharmacie", "n'importe où"], display: "dans n'importe quelle pharmacie" },
            { prompt: "5. Elle a trouvé ce livre quelque part ? — Non, ___.", ar: "لا، لم تجده في أي مكان.", answers: ["elle ne l'a trouvé nulle part", "nulle part"], display: "elle ne l'a trouvé nulle part" },
            { prompt: "6. Il est difficile de trouver une boulangerie, en France ? — Non, ___.", ar: "لا، في كل مكان (أو لا شيء صعب).", answers: ["on en trouve partout", "il y en a partout", "ce n'est pas difficile du tout"], display: "il y en a partout" },
            { prompt: "7. Chacun a fait un exercice ? — Non, ___.", ar: "لا، لم يفعله أحد.", answers: ["personne n'a fait d'exercice", "aucun n'a fait d'exercice"], display: "personne n'a fait d'exercice" }
          ]
        },
        {
          id: "u29_p93_3",
          dlgIdx: 0,
          page: 93,
          num: "3 (ص 93)",
          title: "Vocabulaire — عمَّ نتحدث؟ (ص 93)",
          type: "fill",
          items: [
            { prompt: "1. C'est la boutique où l'on va pour acheter des médicaments. → ___", ar: "المكان الذي نشتري منه الأدوية.", answers: ["la pharmacie", "une pharmacie"], display: "la pharmacie" },
            { prompt: "2. C'est le médicament que l'on prend si on a mal à la tête. → ___", ar: "الدواء الذي نأخذه عند الصداع.", answers: ["l'aspirine", "un comprimé d'aspirine"], display: "un comprimé d'aspirine" },
            { prompt: "3. C'est ce qu'on donne généralement à quelqu'un qui tousse. → ___", ar: "ما نعطيه عادة لمن يكحّ.", answers: ["un sirop", "un sirop contre la toux"], display: "un sirop contre la toux" },
            { prompt: "4. Si on a une grave infection, on doit prendre ce médicament. → ___", ar: "دواء للعدوى الشديدة.", answers: ["un antibiotique"], display: "un antibiotique" },
            { prompt: "5. C'est le nom de la prescription du médecin. → ___", ar: "اسم وصفة الطبيب.", answers: ["une ordonnance", "l'ordonnance"], display: "une ordonnance" },
            { prompt: "6. Elles s'appellent « B 12 », « C », « D ». → ___", ar: "تسمى B12 وC وD.", answers: ["des vitamines", "les vitamines"], display: "des vitamines" },
            { prompt: "7. On les met dans les yeux. → ___", ar: "نضعها في العيون.", answers: ["des gouttes", "des gouttes pour les yeux"], display: "des gouttes (pour les yeux)" },
            { prompt: "8. Elle est de 38° 5. → ___", ar: "تبلغ 38.5 درجة.", answers: ["la fièvre"], display: "la fièvre" }
          ]
        },
        {
          id: "u29_p93_4",
          dlgIdx: 0,
          page: 93,
          num: "4 (ص 93)",
          title: "Communication — صِل الجملة بتكملتها المناسبة",
          type: "mcq_group",
          items: [
            { q: "1. J'ai 39° ___", ar: "لديّ 39 درجة من...", options: ["à la gorge.", "la toux.", "une indigestion.", "de fièvre.", "enrhumé."], answer: "de fièvre.", exp: "J'ai 39° de fièvre = حرارتي 39 درجة." },
            { q: "2. Il est ___", ar: "هو مصاب بـ...", options: ["à la gorge.", "la toux.", "une indigestion.", "de fièvre.", "enrhumé."], answer: "enrhumé.", exp: "Il est enrhumé = هو مزكوم." },
            { q: "3. Elle a mal ___", ar: "هي تشعر بألم في...", options: ["à la gorge.", "la toux.", "une indigestion.", "de fièvre.", "enrhumé."], answer: "à la gorge.", exp: "Elle a mal à la gorge = حلقها يؤلمها." },
            { q: "4. J'ai ___", ar: "لديّ...", options: ["à la gorge.", "la toux.", "une indigestion.", "de fièvre.", "enrhumé."], answer: "une indigestion.", exp: "J'ai une indigestion = لديّ عسر هضم." },
            { q: "5. Je voudrais quelque chose pour ___", ar: "أريد شيئًا لـ...", options: ["à la gorge.", "la toux.", "une indigestion.", "de fièvre.", "enrhumé."], answer: "la toux.", exp: "Je voudrais quelque chose pour la toux = أريد دواءً للسعال." }
          ]
        },
        {
          id: "u29_p93_5",
          dlgIdx: 0,
          page: 93,
          num: "5 (ص 93)",
          title: "À vous ! — اذهب للصيدلية لمشكلة صحية بسيطة ومثّل الحوار مع الصيدلي",
          type: "open"
        },
        {
          id: "u29_p95_1",
          dlgIdx: 1,
          page: 95,
          num: "1 (ص 95)",
          title: "Compréhension — الحوار 2 (ساق مكسورة): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Madame Fleury a eu un accident de voiture.", ar: "السيدة فلوري تعرضت لحادث سيارة.", answer: false, exp: "خطأ: سقطت على السلم (« je suis tombée dans l'escalier »)." },
            { q: "2. Elle a le bras dans le plâtre.", ar: "ذراعها في الجبس.", answer: false, exp: "خطأ: ساقها هي التي في الجبس (« j'ai la jambe dans le plâtre »)." },
            { q: "3. Madame Mercier propose son aide.", ar: "السيدة ميرسييه تعرض مساعدتها.", answer: true, exp: "صحيح: قالت « Si vous avez besoin de quelque chose, n'hésitez pas à m'appeler »." }
          ]
        },
        {
          id: "u29_p95_2",
          dlgIdx: 1,
          page: 95,
          num: "2 (ص 95)",
          title: "Grammaire — ضع الجمل في الماضي المركب (Passé composé)",
          type: "fill",
          items: [
            { prompt: "1. Nous arrivons à l'heure. → ___", ar: "وصلنا في الموعد.", answers: ["Nous sommes arrivés à l'heure.", "Nous sommes arrivés à l'heure"], display: "Nous sommes arrivés à l'heure." },
            { prompt: "2. Je me casse le bras. → ___", ar: "كُسرت ذراعي.", answers: ["Je me suis cassé le bras.", "Je me suis cassé le bras"], display: "Je me suis cassé le bras." },
            { prompt: "3. Il part à 18 heures. → ___", ar: "غادر الساعة 18.", answers: ["Il est parti à 18 heures.", "Il est parti à 18 heures"], display: "Il est parti à 18 heures." },
            { prompt: "4. Je me fais mal. → ___", ar: "تأذيتُ.", answers: ["Je me suis fait mal.", "Je me suis fait mal"], display: "Je me suis fait mal." },
            { prompt: "5. Elle tombe dans la rue. → ___", ar: "سقطت في الشارع.", answers: ["Elle est tombée dans la rue.", "Elle est tombée dans la rue"], display: "Elle est tombée dans la rue." },
            { prompt: "6. Nous restons là. → ___", ar: "بقينا هنا.", answers: ["Nous sommes restés là.", "Nous sommes restés là"], display: "Nous sommes restés là." },
            { prompt: "7. Il se tord la cheville. → ___", ar: "التوى كاحله.", answers: ["Il s'est tordu la cheville.", "Il s'est tordu la cheville"], display: "Il s'est tordu la cheville." },
            { prompt: "8. Tu te brosses les dents. → ___", ar: "فرّشتَ أسنانك.", answers: ["Tu t'es brossé les dents.", "Tu t'es brossé les dents"], display: "Tu t'es brossé les dents." }
          ]
        },
        {
          id: "u29_p95_3",
          dlgIdx: 1,
          page: 95,
          num: "3 (ص 95)",
          title: "Vocabulaire — أكمل بمفردات الإصابات والكسور",
          type: "fill",
          items: [
            { prompt: "1a. Caroline a une ___...", ar: "كارولين لديها التواء...", answers: ["entorse"], display: "entorse" },
            { prompt: "1b. ... elle s'est ___ la cheville.", ar: "... لقد التوى كاحلها.", answers: ["tordu"], display: "tordu" },
            { prompt: "2a. Éric s'est ___ la jambe...", ar: "إيريك انكسرت ساقه...", answers: ["cassé"], display: "cassé" },
            { prompt: "2b. ... il a la jambe dans le ___.", ar: "... ساقه في الجبس.", answers: ["plâtre"], display: "plâtre" },
            { prompt: "3a. Après quelques semaines, on va ___ le plâtre...", ar: "بعد بضعة أسابيع، سنفك الجبس...", answers: ["enlever"], display: "enlever" },
            { prompt: "3b. ... puis Éric va faire de la ___.", ar: "... ثم سيقوم إيريك بالعلاج الطبيعي.", answers: ["rééducation"], display: "rééducation" },
            { prompt: "4a. Il est ___ en faisant du ski...", ar: "سقط أثناء التزلج...", answers: ["tombé"], display: "tombé" },
            { prompt: "4b. ... il a une ___ de la jambe.", ar: "... لديه كسر في الساق.", answers: ["fracture"], display: "fracture" }
          ]
        },
        {
          id: "u29_p95_4",
          dlgIdx: 1,
          page: 95,
          num: "4 (ص 95)",
          title: "Communication — صف الموقف في الصور الأربع (ص 95)",
          type: "mcq_group",
          items: [
            { q: "1. الصورة 1 (رجل يعلق ذراعه الملفوف بالجبس):", ar: "اختر الوصف الصحيح للصورة الأولى:", options: ["Il a le bras dans le plâtre.", "Il s'est tordu la cheville.", "Elle tombe dans l'escalier."], answer: "Il a le bras dans le plâtre.", exp: "الرجل في الصورة 1 ذراعه في الجبس." },
            { q: "2. الصورة 2 (امرأة تحمل أطباقًا وتصطدم بطاولة):", ar: "اختر الوصف الصحيح للصورة الثانية:", options: ["Elle se cogne contre une table.", "Elle a le bras dans le plâtre.", "Il fait de la rééducation."], answer: "Elle se cogne contre une table.", exp: "المرأة في الصورة 2 تصطدم بالطاولة أثناء حمل الأطباق." },
            { q: "3. الصورة 3 (رجل يمشي في الشارع وتلتوي قدمه):", ar: "اختر الوصف الصحيح للصورة الثالثة:", options: ["Il se tord la cheville dans la rue.", "Il enlève son plâtre.", "Elle prend un sirop."], answer: "Il se tord la cheville dans la rue.", exp: "الرجل في الصورة 3 التوى كاحله في الشارع." },
            { q: "4. الصورة 4 (امرأة تسقط على درجات السلم):", ar: "اختر الوصف الصحيح للصورة الرابعة:", options: ["Elle tombe dans l'escalier.", "Elle fait une radio.", "Il marche avec des béquilles."], answer: "Elle tombe dans l'escalier.", exp: "المرأة في الصورة 4 تسقط على السلم." }
          ]
        },
        {
          id: "u29_p97_1",
          dlgIdx: 2,
          page: 97,
          num: "1 (ص 97)",
          title: "Compréhension — الحوار 3 (عند الطبيب): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Le patient s'est cassé la jambe.", ar: "المريض كُسرت ساقه.", answer: false, exp: "خطأ: التوى كاحله، والطبيب يظن أنها التواء شديد (entorse)." },
            { q: "2. Il ne peut pas remuer la cheville.", ar: "لا يستطيع تحريك كاحله.", answer: false, exp: "خطأ: الطبيب طلب منه تدوير الكاحل ووضع قدمه على الأرض وقد فعل ذلك مع شعوره بالألم." },
            { q: "3. On doit vérifier que ce n'est pas cassé.", ar: "يجب التأكد من أنه غير مكسور.", answer: true, exp: "صحيح: الطبيب كتب له أشعة « pour vérifier que ce n'est pas cassé »." }
          ]
        },
        {
          id: "u29_p97_2",
          dlgIdx: 2,
          page: 97,
          num: "2 (ص 97)",
          title: "Grammaire — أجب باستخدام صيغة الحال (Le gérondif : en + -ant)",
          type: "fill",
          items: [
            { prompt: "1. Comment est-ce que vous vous êtes fait mal ? — (jouer au football) ___", ar: "أثناء لعب كرة القدم.", answers: ["En jouant au football", "en jouant au football"], display: "En jouant au football" },
            { prompt: "2. Quand est-ce que tu as acheté ces fleurs ? — (sortir du métro) ___", ar: "عند الخروج من المترو.", answers: ["En sortant du métro", "en sortant du métro"], display: "En sortant du métro" },
            { prompt: "3. Comment tu as attrapé ce rhume ? — (attendre le bus) ___", ar: "أثناء انتظار الحافلة.", answers: ["En attendant le bus", "en attendant le bus"], display: "En attendant le bus" },
            { prompt: "4. Quand est-ce qu'elle a rencontré son amie ? — (aller chercher les enfants à l'école) ___", ar: "أثناء الذهاب لإحضار الأطفال من المدرسة.", answers: ["En allant chercher les enfants à l'école", "en allant chercher les enfants à l'école"], display: "En allant chercher les enfants à l'école" },
            { prompt: "5. Quand est-ce que vous êtes tombé ? — (partir au bureau) ___", ar: "أثناء الذهاب إلى المكتب.", answers: ["En partant au bureau", "en partant au bureau"], display: "En partant au bureau" },
            { prompt: "6. Quand est-ce que tu as vu Lise ? — (faire des courses) ___", ar: "أثناء التسوق.", answers: ["En faisant des courses", "en faisant des courses"], display: "En faisant des courses" }
          ]
        },
        {
          id: "u29_p97_3",
          dlgIdx: 2,
          page: 97,
          num: "3 (ص 97)",
          title: "Vocabulaire — أكمل بمفردات الكشف والإصابات",
          type: "fill",
          items: [
            { prompt: "1. Il s'est cassé la jambe, il marche avec des ___.", ar: "يمشي بعكازين.", answers: ["béquilles"], display: "béquilles" },
            { prompt: "2. On ne sait pas si le bras est cassé, on va faire une ___, pour vérifier.", ar: "سنعمل أشعة للتأكد.", answers: ["radio"], display: "radio" },
            { prompt: "3. Elle marche avec difficulté, elle ___.", ar: "تمشي بصعوبة، إنها تعرج.", answers: ["boite"], display: "boite" },
            { prompt: "4. La cheville est toute ___, elle a doublé de volume !", ar: "الكاحل متورم تمامًا.", answers: ["enflée"], display: "enflée" },
            { prompt: "5. Si j'___ là, sur le bras, est-ce que ça fait mal ?", ar: "إذا ضغطت هنا، هل يؤلم؟", answers: ["appuie"], display: "appuie" }
          ]
        },
        {
          id: "u29_p97_4",
          dlgIdx: 2,
          page: 97,
          num: "4 (ص 97)",
          title: "Communication — أكمل بالفعل المناسب",
          type: "fill",
          items: [
            { prompt: "1. Je me ___ mal au bras.", ar: "أذيتُ ذراعي.", answers: ["fais", "suis fait"], display: "fais / suis fait" },
            { prompt: "2. Est-ce que ça ___ mal ?", ar: "هل هذا يؤلم؟", answers: ["fait"], display: "fait" },
            { prompt: "3. Où est-ce que vous ___ mal ?", ar: "أين تشعر بالألم؟", answers: ["avez"], display: "avez" },
            { prompt: "4. Qu'est-ce qui ne ___ pas ?", ar: "ما المشكلة؟", answers: ["va"], display: "va" },
            { prompt: "5. Vous vous ___ mal ?", ar: "هل تأذيتَ؟", answers: ["êtes fait", "faites"], display: "êtes fait / faites" }
          ]
        },
        {
          id: "u29_p97_5",
          dlgIdx: 2,
          page: 97,
          num: "5 (ص 97)",
          title: "À vous ! — احكِ عن حادث بسيط تعرضت له وكيف حدث وماذا جرى",
          type: "open"
        }
      ],
      mission: "1) اطلب من الصيدلي دواءً للهضم وآخر للسعال (ص 93). 2) اشرح للطبيب كيف أُصبت بالتواء في كاحلك أثناء الجري (ص 97).",
      modelAnswer: "Bonjour, je voudrais quelque chose pour la digestion et un sirop contre la toux. — Chez le médecin : Je me suis fait mal à la cheville en courant dans la rue. Quand vous appuyez là, ça fait mal !"
    },

    30: {
      fullBook: true,
      bookPages: '98–99',
      dialogues: [
        {
          title: '1. Entre amis (ص 98 · تسجيل 52)',
          shortTitle: 'بين الأصدقاء · ص 98',
          audio: './audio/u30_d1.mp3',
          image: './img/u30_d1.jpg',
          introEnd: 10.25,
          turns: [
            { speaker: "Ludovic", fr: "Je vais voir un spectacle de cabaret, ce soir. Ça t'intéresse ?", ar: "سأذهب لمشاهدة عرض كباريه الليلة. هل يهمكِ ذلك؟", clip: [10.90, 13.52] },
            { speaker: "Émilie", fr: "Oui, j'aime bien sortir, aller au spectacle...", ar: "نعم، أحب كثيرًا الخروج والذهاب إلى العروض...", clip: [13.58, 15.55] },
            { speaker: "Ludovic", fr: "Moi aussi, mais je n'aime pas beaucoup aller au cinéma. Je déteste faire la queue devant le cinéma. Je préfère le théâtre.", ar: "وأنا أيضًا، لكنني لا أحب كثيرًا الذهاب إلى السينما. أكره الوقوف في الطابور أمام السينما. أفضل المسرح.", clip: [15.75, 21.70] },
            { speaker: "Émilie", fr: "Moi aussi, j'adore le théâtre. En fait, je suis passionnée de théâtre, tu sais ?", ar: "وأنا أيضًا، أعشق المسرح. في الواقع، أنا شغوفة بالمسرح، أتعلم؟", clip: [23.85, 28.70] },
            { speaker: "Ludovic", fr: "Tu aimes la littérature, alors ?", ar: "هل تحبين الأدب إذن؟", clip: [29.20, 30.50] },
            { speaker: "Émilie", fr: "Oui, j'aime beaucoup la littérature.", ar: "نعم، أحب الأدب كثيرًا.", clip: [30.65, 32.80] },
            { speaker: "Ludovic", fr: "Et tu aimes le cirque ?", ar: "وهل تحبين السيرك؟", clip: [32.90, 33.90] },
            { speaker: "Émilie", fr: "Ah non, j'ai horreur du cirque !", ar: "آه لا، أشمئز/أكره السيرك بشدة!", clip: [33.92, 36.50] }
          ]
        }
      ],
      cards: [
        ["Ça t'intéresse ?", "هل يهمك ذلك؟"],
        ["Oui, j'aime bien sortir, aller au spectacle.", "نعم، أحب الخروج والذهاب إلى العروض."],
        ["Je n'aime pas beaucoup aller au cinéma.", "لا أحب كثيرًا الذهاب إلى السينما."],
        ["Je déteste faire la queue devant le cinéma.", "أكره الوقوف في الطابور أمام السينما."],
        ["Je préfère le théâtre.", "أفضل المسرح."],
        ["J'adore le théâtre, je suis passionnée de théâtre !", "أعشق المسرح، أنا شغوفة بالمسرح!"],
        ["J'aime beaucoup la littérature.", "أحب الأدب كثيرًا."],
        ["Ah non, j'ai horreur du cirque !", "آه لا، أكره السيرك بشدة!"],
        ["Vous vous intéressez au cinéma ?", "هل تهتم بالسينما؟"],
        ["Oui, je m'y intéresse beaucoup !", "نعم، أهتم بها كثيرًا!"]
      ],
      manieres: [
        { dlgIdx: 0, fr: "Vous aimez la musique ? — Oui, j'aime bien la musique. < Oui, j'aime beaucoup la musique. < Oui, j'adore la musique. < Oui, je suis passionné(e) de musique.", ar: "تدرّج الإعجاب: أحب قليلًا < أحب كثيرًا < أعشق < أنا شغوف بـ..." },
        { dlgIdx: 0, fr: "Non, je n'aime pas beaucoup la musique. < Non, je n'aime pas la musique. < Non, je déteste la musique. < Non, j'ai horreur de la musique.", ar: "تدرّج عدم الإعجاب: لا أحب كثيرًا < لا أحب < أكره < أمقت/أشعر بنفور شديد من..." },
        { dlgIdx: 0, fr: "Ça vous intéresse ? Ça t'intéresse ? — Oui, ça m'intéresse (beaucoup). / Non, ça ne m'intéresse pas (beaucoup).", ar: "هل يهمك؟ — نعم، يهمني (كثيرًا) / لا، لا يهمني." },
        { dlgIdx: 0, fr: "Vous vous intéressez au cinéma ? Tu t'intéresses au cinéma ? — Oui, je m'y intéresse ! / Non, je ne m'y intéresse pas.", ar: "هل تهتم بالسينما؟ — نعم، أهتم بها! / لا، لا أهتم بها." }
      ],
      grammarBoxes: [
        {
          dlgIdx: 0,
          title: "L'usage de l'infinitif — استخدام المصدر مع حرف الجر أو بدونه (ص 98)",
          items: [
            { fr: "Verbes construits avec « de » + infinitif : décider de, finir de, avoir envie de, avoir horreur de, avoir besoin de", ar: "أفعال وتعبيرات تأخذ حرف الجر « de » قبل الفعل في المصدر (أو الاسم: avoir horreur du cirque)." },
            { fr: "Mais (sans préposition) : préférer, aimer, détester, adorer", ar: "أفعال المشاعر والذوق (يفضّل، يحب، يكره، يعشق) يأتي بعدها المصدر مباشرة بدون « de »، مثل: j'aime lire, je déteste faire la queue." }
          ]
        }
      ],
      vocabBoxes: [
        {
          dlgIdx: 0,
          title: "Les loisirs et les goûts (ص 98)",
          arTitle: "الهوايات والأذواق",
          items: [
            { fr: "un passe-temps", ar: "هواية / تسلية في وقت الفراغ" },
            { fr: "une activité", ar: "نشاط" },
            { fr: "faire de la musique", ar: "يعزف موسيقى" },
            { fr: "faire du chant", ar: "يمارس الغناء" },
            { fr: "faire de la danse", ar: "يمارس الرقص" },
            { fr: "faire du sport", ar: "يمارس الرياضة" },
            { fr: "faire du tennis", ar: "يلعب التنس" },
            { fr: "faire du football", ar: "يلعب كرة القدم" },
            { fr: "être passionné de cinéma", ar: "شغوف بالسينما" },
            { fr: "être passionné de sport", ar: "شغوف بالرياضة" },
            { fr: "aller à la pêche", ar: "يذهب لصيد السمك" },
            { fr: "lire des romans policiers", ar: "يقرأ روايات بوليسية" },
            { fr: "aimer la littérature", ar: "يحب الأدب" },
            { fr: "la poésie", ar: "الشعر" },
            { fr: "le théâtre", ar: "المسرح" },
            { fr: "aller au concert", ar: "يذهب إلى حفلة موسيقية" }
          ]
        }
      ],
      activities: [
        {
          id: "u30_p99_1",
          dlgIdx: 0,
          page: 99,
          num: "1 (ص 99)",
          title: "Compréhension — الحوار (بين الأصدقاء): صح أم خطأ؟",
          type: "tf",
          items: [
            { q: "1. Émilie accepte d'aller au cabaret.", ar: "إيميلي توافق على الذهاب إلى عرض الكباريه.", answer: true, exp: "صحيح: أجابت « Oui, j'aime bien sortir, aller au spectacle... »." },
            { q: "2. Ludovic et Émilie détestent le théâtre.", ar: "لودوفيك وإيميلي يكرهان المسرح.", answer: false, exp: "خطأ: بل يفضلان ويعشقان المسرح (« Je préfère le théâtre » / « j'adore le théâtre »)." },
            { q: "3. Émilie déteste le cirque.", ar: "إيميلي تكره السيرك.", answer: true, exp: "صحيح: قالت « j'ai horreur du cirque ! »." }
          ]
        },
        {
          id: "u30_p99_2",
          dlgIdx: 0,
          page: 99,
          num: "2 (ص 99)",
          title: "Grammaire — أكمل بحرف جر أو أداة، إذا لزم الأمر",
          type: "mcq_group",
          items: [
            { q: "1. Elle déteste ___ bruit.", ar: "هي تكره الضوضاء.", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "le", exp: "détester + أداة معرفة: le bruit." },
            { q: "2. Ils ont horreur ___ romans policiers.", ar: "هم يمقتون الروايات البوليسية.", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "des", exp: "avoir horreur de + les = des." },
            { q: "3. Tu as envie ___ sortir ?", ar: "هل ترغب في الخروج؟", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "de", exp: "avoir envie de + مصدر." },
            { q: "4. Il a besoin ___ billets pour le spectacle.", ar: "هو يحتاج تذاكر للعرض.", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "de", exp: "avoir besoin de + اسم (هنا de billets)." },
            { q: "5. Elle préfère ___ cinéma.", ar: "هي تفضّل السينما.", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "le", exp: "préférer + أداة معرفة: le cinéma." },
            { q: "6. J'adore ___ musique.", ar: "أنا أعشق الموسيقى.", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "la", exp: "adorer + أداة معرفة: la musique." },
            { q: "7. Nous avons décidé ___ voir ce spectacle.", ar: "قررنا مشاهدة هذا العرض.", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "de", exp: "décider de + مصدر." },
            { q: "8. J'aime beaucoup ___ faire du sport.", ar: "أحب كثيرًا ممارسة الرياضة.", options: ["le", "la", "de", "des", "rien (بدون)"], answer: "rien (بدون)", exp: "فعل aimer يتبعه المصدر مباشرة بدون حرف جر." }
          ]
        },
        {
          id: "u30_p99_3",
          dlgIdx: 0,
          page: 99,
          num: "3 (ص 99)",
          title: "Vocabulaire — ماذا يحبون أن يفعلوا؟ (صور ص 99)",
          type: "mcq_group",
          items: [
            { q: "1. الصورة 1 (امرأة تعزف على الكمان):", ar: "ماذا تحب أن تفعل؟", options: ["Elle aime faire de la musique / jouer du violon.", "Elle aime jouer au tennis.", "Elle aime lire des romans."], answer: "Elle aime faire de la musique / jouer du violon.", exp: "تعزف الكمان = faire de la musique." },
            { q: "2. الصورة 2 (شاب يمسك مضرب تنس):", ar: "ماذا يحب أن يفعل؟", options: ["Il aime faire du tennis.", "Il aime aller à la pêche.", "Il aime aller au concert."], answer: "Il aime faire du tennis.", exp: "يلعب التنس = faire du tennis." },
            { q: "3. الصورة 3 (جمهور يشاهد عازف بيانو):", ar: "ماذا يحبون أن يفعلوا؟", options: ["Ils aiment aller au concert.", "Ils aiment faire du sport.", "Ils aiment faire la queue."], answer: "Ils aiment aller au concert.", exp: "الذهاب إلى الحفلة الموسيقية = aller au concert." },
            { q: "4. الصورة 4 (رجل يقرأ كتابًا لبلزاك):", ar: "ماذا يحب أن يفعل؟", options: ["Il aime lire / la littérature.", "Il aime faire de la danse.", "Il aime aller au cirque."], answer: "Il aime lire / la littérature.", exp: "يقرأ رواية = aimer lire / la littérature." }
          ]
        },
        {
          id: "u30_p99_4",
          dlgIdx: 0,
          page: 99,
          num: "4 (ص 99)",
          title: "À vous ! — أجب عن أسئلة الذوق والهوايات بتعبيرات متنوعة (الموسيقى، الرياضة، الريف، التاريخ، القراءة)",
          type: "open"
        }
      ],
      mission: "عبّر عن أذواقك وهواياتك بدرجات مختلفة (ما تحبه قليلًا، ما تعشقه، وما تكرهه بشدة) وأجب عن سؤال: « Ça t'intéresse d'aller au théâtre ? ».",
      modelAnswer: "Oui, ça m'intéresse beaucoup ! J'adore le théâtre et je suis passionné de littérature. Par contre, je n'aime pas beaucoup le cinéma et j'ai horreur du cirque !"
    }
  };

  Object.keys(G6).forEach(function (k) {
    const idx = Number(k) - 1;
    if (window.COMM_DATA.units[idx]) {
      Object.assign(window.COMM_DATA.units[idx], G6[k]);
    }
  });
})();
