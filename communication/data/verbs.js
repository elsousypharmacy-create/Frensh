// Essential A1 Verb Conjugation Lab (Present, -er groups, Futur proche, Passe compose)
(function () {
  window.COMM_VERBS = {
    categories: [
      { id: 'all', label: 'الكل' },
      { id: 'er', label: 'أفعال -er' },
      { id: 'core', label: 'الأهم (16)' },
      { id: 'futur', label: 'المستقبل' },
      { id: 'passe', label: 'الماضي' }
    ],
    verbs: [
      {
        id: 'parler',
        cat: 'er',
        inf: 'parler',
        ar: 'يتكلم (نموذج -er المنتظم)',
        tip: 'النطق واحد لـ je / tu / il / ils؛ فقط nous (-ons) و vous (-ez) يختلفان.',
        forms: [
          ['je', 'parle'],
          ['tu', 'parles'],
          ['il / elle', 'parle'],
          ['nous', 'parlons'],
          ['vous', 'parlez'],
          ['ils / elles', 'parlent']
        ],
        example: { fr: 'Je parle un peu français.', ar: 'أتكلم الفرنسية قليلاً.' }
      },
      {
        id: 'acheter',
        cat: 'er',
        inf: 'acheter',
        ar: 'يشتري (يتغير e إلى è في المفرد)',
        tip: 'في je / tu / il / ils تتحول e إلى è، أما nous و vous فتبقى e عادية.',
        forms: [
          ["j'", 'achète'],
          ['tu', 'achètes'],
          ['il / elle', 'achète'],
          ['nous', 'achetons'],
          ['vous', 'achetez'],
          ['ils / elles', 'achètent']
        ],
        example: { fr: 'Elle achète une baguette.', ar: 'هي تشتري باجيت.' }
      },
      {
        id: 'manger',
        cat: 'er',
        inf: 'manger',
        ar: 'يأكل (نضيف e بعد g مع nous)',
        tip: 'نحتفظ بصوت «ج» مع nous بإضافة e: nous mangeons.',
        forms: [
          ['je', 'mange'],
          ['tu', 'manges'],
          ['il / elle', 'mange'],
          ['nous', 'mangeons'],
          ['vous', 'mangez'],
          ['ils / elles', 'mangent']
        ],
        example: { fr: 'Nous mangeons du pain et du fromage.', ar: 'نحن نأكل خبزًا وجبنًا.' }
      },
      {
        id: 'preferer',
        cat: 'er',
        inf: 'préférer',
        ar: 'يفضّل (é تصبح è عند التشديد)',
        tip: 'تتحول é الثانية إلى è مع je / tu / il / ils لتسهيل النطق.',
        forms: [
          ['je', 'préfère'],
          ['tu', 'préfères'],
          ['il / elle', 'préfère'],
          ['nous', 'préférons'],
          ['vous', 'préférez'],
          ['ils / elles', 'préfèrent']
        ],
        example: { fr: "Qu'est-ce que vous préférez comme tarte ?", ar: 'ماذا تفضلين من التارت؟' }
      },
      {
        id: 'etre',
        cat: 'core',
        inf: 'être',
        ar: 'يكون (أهم فعل في الفرنسية)',
        tip: 'يُستخدم للتعريف والصفة والجنسية والوظيفة، ومع الماضي لبعض أفعال الحركة.',
        forms: [
          ['je', 'suis'],
          ['tu', 'es'],
          ['il / elle', 'est'],
          ['nous', 'sommes'],
          ['vous', 'êtes'],
          ['ils / elles', 'sont']
        ],
        example: { fr: 'Les stylos sont à 47 €.', ar: 'الأقلام بسعر 47 يورو.' }
      },
      {
        id: 'avoir',
        cat: 'core',
        inf: 'avoir',
        ar: 'يمتلك / عنده',
        tip: 'يُستخدم للملكية والعمر والمشاعر الجسدية (faim / soif) والماضي المركب.',
        forms: [
          ["j'", 'ai'],
          ['tu', 'as'],
          ['il / elle', 'a'],
          ['nous', 'avons'],
          ['vous', 'avez'],
          ['ils / elles', 'ont']
        ],
        example: { fr: 'Est-ce que vous avez une chambre libre ?', ar: 'هل لديكم غرفة متاحة؟' }
      },
      {
        id: 'aller',
        cat: 'core',
        inf: 'aller',
        ar: 'يذهب / يكون (للحال والمستقبل)',
        tip: 'أساس المستقبل القريب: aller + الفعل في المصدر (Je vais prendre...).',
        forms: [
          ['je', 'vais'],
          ['tu', 'vas'],
          ['il / elle', 'va'],
          ['nous', 'allons'],
          ['vous', 'allez'],
          ['ils / elles', 'vont']
        ],
        example: { fr: 'Je vais prendre aussi une tarte aux fraises.', ar: 'سآخذ أيضًا تارت بالفراولة.' }
      },
      {
        id: 'faire',
        cat: 'core',
        inf: 'faire',
        ar: 'يفعل / يصنع / يساوي (في السعر)',
        tip: 'لاحظ vous faites (ليس faisez) و ils font.',
        forms: [
          ['je', 'fais'],
          ['tu', 'fais'],
          ['il / elle', 'fait'],
          ['nous', 'faisons'],
          ['vous', 'faites'],
          ['ils / elles', 'font']
        ],
        example: { fr: 'Ce stylo noir fait combien ?', ar: 'بكم هذا القلم الأسود؟' }
      },
      {
        id: 'vouloir',
        cat: 'core',
        inf: 'vouloir',
        ar: 'يريد (وصيغة الطلب Je voudrais)',
        tip: 'لطلب شيء بأدب نستخدم je voudrais، والفعل بعدها يأتي دائمًا في المصدر.',
        forms: [
          ['je', 'veux'],
          ['tu', 'veux'],
          ['il / elle', 'veut'],
          ['nous', 'voulons'],
          ['vous', 'voulez'],
          ['ils / elles', 'veulent']
        ],
        example: { fr: 'Vous voulez mettre combien ?', ar: 'في حدود كم تريد أن تدفع؟' }
      },
      {
        id: 'pouvoir',
        cat: 'core',
        inf: 'pouvoir',
        ar: 'يستطيع / يقدر',
        tip: 'نفس نمط vouloir في النهايات (-x, -x, -t)، ويتبعه الفعل في المصدر.',
        forms: [
          ['je', 'peux'],
          ['tu', 'peux'],
          ['il / elle', 'peut'],
          ['nous', 'pouvons'],
          ['vous', 'pouvez'],
          ['ils / elles', 'peuvent']
        ],
        example: { fr: 'Vous pouvez me dire le prix ?', ar: 'هل يمكنك أن تقولي لي السعر؟' }
      },
      {
        id: 'devoir',
        cat: 'core',
        inf: 'devoir',
        ar: 'يجب أن',
        tip: 'يعبّر عن الإلزام أو النصيحة قبل الفعل في المصدر.',
        forms: [
          ['je', 'dois'],
          ['tu', 'dois'],
          ['il / elle', 'doit'],
          ['nous', 'devons'],
          ['vous', 'devez'],
          ['ils / elles', 'doivent']
        ],
        example: { fr: 'Vous devez remplir cette fiche de douane.', ar: 'يجب أن تملئي استمارة الجمارك.' }
      },
      {
        id: 'prendre',
        cat: 'core',
        inf: 'prendre',
        ar: 'يأخذ / يتناول (طعامًا أو شرابًا)',
        tip: 'تُحذف d في nous prenons / vous prenez، وتُضاعف n مع ils prennent.',
        forms: [
          ['je', 'prends'],
          ['tu', 'prends'],
          ['il / elle', 'prend'],
          ['nous', 'prenons'],
          ['vous', 'prenez'],
          ['ils / elles', 'prennent']
        ],
        example: { fr: 'Je prends la chambre.', ar: 'سآخذ الغرفة.' }
      },
      {
        id: 'venir',
        cat: 'core',
        inf: 'venir',
        ar: 'يأتي',
        tip: 'صوت الأنفي ien في المفرد، وnn في الجمع: ils viennent.',
        forms: [
          ['je', 'viens'],
          ['tu', 'viens'],
          ['il / elle', 'vient'],
          ['nous', 'venons'],
          ['vous', 'venez'],
          ['ils / elles', 'viennent']
        ],
        example: { fr: "D'où est-ce que vous venez ?", ar: 'من أين تأتي؟' }
      },
      {
        id: 'voir',
        cat: 'core',
        inf: 'voir',
        ar: 'يرى / يشاهد',
        tip: 'يتغير الجذر oi إلى oy مع nous / vous (voyons / voyez).',
        forms: [
          ['je', 'vois'],
          ['tu', 'vois'],
          ['il / elle', 'voit'],
          ['nous', 'voyons'],
          ['vous', 'voyez'],
          ['ils / elles', 'voient']
        ],
        example: { fr: 'Je voudrais voir les stylos à plume.', ar: 'أريد أن أرى أقلام الحبر.' }
      },
      {
        id: 'dire',
        cat: 'core',
        inf: 'dire',
        ar: 'يقول',
        tip: 'انتبه للشاذ مع vous: vous dites (وليس disez).',
        forms: [
          ['je', 'dis'],
          ['tu', 'dis'],
          ['il / elle', 'dit'],
          ['nous', 'disons'],
          ['vous', 'dites'],
          ['ils / elles', 'disent']
        ],
        example: { fr: 'Vous pouvez me dire les horaires ?', ar: 'هل يمكنك أن تقول لي المواعيد؟' }
      },
      {
        id: 'savoir',
        cat: 'core',
        inf: 'savoir',
        ar: 'يعرف (معلومة أو مهارة)',
        tip: 'شائع جدًا في النفي: Je ne sais pas = لا أعرف.',
        forms: [
          ['je', 'sais'],
          ['tu', 'sais'],
          ['il / elle', 'sait'],
          ['nous', 'savons'],
          ['vous', 'savez'],
          ['ils / elles', 'savent']
        ],
        example: { fr: 'Je ne sais pas, 40 ou 50 €.', ar: 'لا أدري، 40 أو 50 يورو.' }
      },
      {
        id: 'mettre',
        cat: 'core',
        inf: 'mettre',
        ar: 'يضع / يرتدي / يدفع مبلغًا',
        tip: 'حرف t واحد في المضارع المفرد (je mets)، واثنان في الجمع (nous mettons).',
        forms: [
          ['je', 'mets'],
          ['tu', 'mets'],
          ['il / elle', 'met'],
          ['nous', 'mettons'],
          ['vous', 'mettez'],
          ['ils / elles', 'mettent']
        ],
        example: { fr: 'Vous voulez mettre combien ?', ar: 'كم تريد أن تضع (تدفع)؟' }
      },
      {
        id: 'boire',
        cat: 'core',
        inf: 'boire',
        ar: 'يشرب',
        tip: 'جذر المفرد boiv-/bois، ومع nous/vous يصبح buvons / buvez.',
        forms: [
          ['je', 'bois'],
          ['tu', 'bois'],
          ['il / elle', 'boit'],
          ['nous', 'buvons'],
          ['vous', 'buvez'],
          ['ils / elles', 'boivent']
        ],
        example: { fr: "Il boit de l'eau minérale.", ar: 'هو يشرب مياهًا معدنية.' }
      },
      {
        id: 'partir',
        cat: 'core',
        inf: 'partir',
        ar: 'يرحل / يغادر / يسافر',
        tip: 'تُحذف t في المفرد (je pars)، وتظهر في الجمع (nous partons).',
        forms: [
          ['je', 'pars'],
          ['tu', 'pars'],
          ['il / elle', 'part'],
          ['nous', 'partons'],
          ['vous', 'partez'],
          ['ils / elles', 'partent']
        ],
        example: { fr: 'Le train part à huit heures.', ar: 'القطار يغادر الساعة الثامنة.' }
      },
      {
        id: 'connaitre',
        cat: 'core',
        inf: 'connaître',
        ar: 'يعرف (مكانًا أو شخصًا)',
        tip: 'علامة ^ فوق î تأتي قبل t فقط، وتضاعف s في الجمع.',
        forms: [
          ['je', 'connais'],
          ['tu', 'connais'],
          ['il / elle', 'connaît'],
          ['nous', 'connaissons'],
          ['vous', 'connaissez'],
          ['ils / elles', 'connaissent']
        ],
        example: { fr: 'Je ne connais pas les horaires.', ar: 'لا أعرف مواعيد القطار.' }
      },
      {
        id: 'futur_proche',
        cat: 'futur',
        inf: 'aller + infinitif',
        ar: 'المستقبل القريب (سأفعل...)',
        tip: 'نصرّف aller في المضارع + المصدر مباشرة بدون أي تغيير للمصدر.',
        forms: [
          ['je', 'vais prendre'],
          ['tu', 'vas voir'],
          ['il / elle', 'va acheter'],
          ['nous', 'allons partir'],
          ['vous', 'allez manger'],
          ['ils / elles', 'vont venir']
        ],
        example: { fr: 'Je vais prendre le stylo bleu.', ar: 'سآخذ القلم الأزرق.' }
      },
      {
        id: 'passe_avoir',
        cat: 'passe',
        inf: 'Passé composé (avec avoir)',
        ar: 'الماضي المركب مع avoir',
        tip: 'أغلب الأفعال تأخذ avoir في المضارع + اسم المفعول (participe passé).',
        forms: [
          ['manger', "j'ai mangé"],
          ['prendre', "j'ai pris"],
          ['faire', "j'ai fait"],
          ['voir', "j'ai vu"],
          ['boire', "j'ai bu"],
          ['dire', "j'ai dit"]
        ],
        example: { fr: 'Monsieur, vous avez choisi ?', ar: 'سيدي، هل اخترت؟' }
      },
      {
        id: 'passe_etre',
        cat: 'passe',
        inf: 'Passé composé (avec être)',
        ar: 'الماضي المركب مع être (أفعال الحركة)',
        tip: 'مع être يتطابق اسم المفعول مع الفاعل في التذكير والتأنيث والجمع (+e / +s).',
        forms: [
          ['aller', 'je suis allé(e)'],
          ['venir', 'je suis venu(e)'],
          ['partir', 'je suis parti(e)'],
          ['arriver', 'il est arrivé'],
          ['entrer', 'elle est entrée'],
          ['rester', 'nous sommes restés']
        ],
        example: { fr: 'Elle est arrivée à Lille à 8h45.', ar: 'وصلت إلى ليل الساعة 8:45.' }
      }
    ],
    dailySchedule: [
      'vouloir', 'prendre', 'pouvoir', 'avoir', 'etre',
      'aller', 'parler', 'faire', 'devoir', 'acheter',
      'venir', 'voir', 'dire', 'savoir', 'mettre',
      'manger', 'boire', 'partir', 'connaitre', 'preferer',
      'futur_proche', 'passe_avoir', 'passe_etre',
      'etre', 'avoir', 'aller', 'faire', 'vouloir', 'pouvoir',
      'devoir', 'prendre', 'venir', 'voir', 'dire', 'savoir',
      'mettre', 'boire', 'partir', 'futur_proche', 'passe_avoir'
    ]
  };

  const VERB_MAP = new Map(window.COMM_VERBS.verbs.map((v) => [v.id, v]));
  window.COMM_VERBS.forDay = function (day) {
    const d = Math.min(40, Math.max(1, Number(day) || 1));
    const vid = window.COMM_VERBS.dailySchedule[d - 1] || 'etre';
    return { day: d, isReview: d > 23, verb: VERB_MAP.get(vid) || window.COMM_VERBS.verbs[0] };
  };
  window.COMM_VERBS.daysForVerb = function (verbId) {
    const out = [];
    window.COMM_VERBS.dailySchedule.forEach((id, idx) => { if (id === verbId) out.push(idx + 1); });
    return out;
  };
})();
