// Visual scenes, slide themes, memory hooks, and key flashcards for «الحصص»
window.COMM_SEANCE_MEMORY = (function () {
  function normKey(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[.,!?;:()«»"“”'’‿]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const seances = {
    1: {
      heroImg: './img/s1_greet.jpg',
      tagline: 'ابدأ تتكلم من أول يوم: تحيات، شكر، تعارف، وأهم فعلين في اللغة',
      clipCount: 366,
      slides: {
        1: {
          theme: 'coral',
          img: './img/s1_greet.jpg',
          hookTitle: 'خيط الذاكرة: سُلّم التحيات الـ 3',
          hookText: 'افصل التحية بموقفها: Bonjour (بونچور = رسمي وطول النهار)، Salut (سالو = للأصحاب بس)، Coucou (كوكو = للأقارب والأنتيم). وبالليل: Bonsoir للمقابلة، وBonne nuit قبل النوم!',
          keys: [
            { fr: 'Bonjour', ar: 'صباح الخير / أهلاً (نهاراً)', cue: 'رسمي وعادي في أي وقت' },
            { fr: 'Salut', ar: 'أهلاً (أصحاب)', cue: 'خفيفة غير رسمية' },
            { fr: 'Au revoir', ar: 'مع السلامة', cue: 'حرفياً: إلى اللقاء تاني' }
          ]
        },
        2: {
          theme: 'amber',
          img: './img/s1_greet.jpg',
          hookTitle: 'خيط الذاكرة: الشكر والرد الذهبي',
          hookText: 'تخيل نفسك في كافيه بباريس: لو شكر عادي قول Merci beaucoup. ولو حد ساعدك جداً قول Merci du fond du cœur (من قلبي). ولما حد يشكرك رد فوري بـ De rien (العفو = لا شيء) أو Je vous en prie!',
          keys: [
            { fr: 'Merci beaucoup', ar: 'شكراً جزيلاً', cue: 'أكتر شكر هتستخدمه' },
            { fr: 'De rien', ar: 'العفو (لا شكر على واجب)', cue: 'حرفياً: من لا شيء' },
            { fr: 'Je vous en prie', ar: 'تحت أمرك / بكل سرور', cue: 'رد مهذب وراقي جداً' }
          ]
        },
        3: {
          theme: 'sky',
          img: './img/s1_intro.jpg',
          hookTitle: 'خيط الذاكرة: وصفة التعارف في 4 خطوات',
          hookText: 'رتّب تقديم نفسك زي بطاقة الهوية: 1) اسمي (Je m’appelle…)، 2) عمري بـ avoir مش être! (J’ai … ans)، 3) أصلي (Je viens de…)، 4) سكني (J’habite à…). لما ترتبهم كقصة مش جمل منفصلة هيطلعوا أوتوماتيك!',
          keys: [
            { fr: "Je m'appelle", ar: 'أنا اسمي…', cue: 'كأنك بتقول «أنا أُسمّى»' },
            { fr: "J'ai vingt-cinq ans", ar: 'عندي 25 سنة', cue: 'بالفرنساوي بتملك العمر بـ avoir' },
            { fr: "J'habite à", ar: 'أنا ساكن في…', cue: 'دايماً بعدها حرف الجر à' }
          ]
        },
        4: {
          theme: 'emerald',
          img: './img/s1_intro.jpg',
          hookTitle: 'خيط الذاكرة: السر بين المدن والدول',
          hookText: 'احفظ القاعدة دي في كلمة واحدة: المدينة نقطة صغيرة تأخد à (à Paris / au Caire)، والدولة المؤنثة آخرها e بتحضنها بـ en (en France / en Égypte)! أما الدولة المذكر المبدوءة بساكن بتاخد au (au Maroc).',
          keys: [
            { fr: 'à Paris', ar: 'في باريس (المدن)', cue: 'كل المدن تاخد à' },
            { fr: 'en France', ar: 'في فرنسا (دولة مؤنثة)', cue: 'آخرها e ← en' },
            { fr: 'au Maroc', ar: 'في المغرب (دولة مذكرة)', cue: 'مذكر ← au' }
          ]
        },
        5: {
          theme: 'violet',
          img: './img/s1_words.jpg',
          hookTitle: 'خيط الذاكرة: ضمير الاحترام vs ضمير الشارع',
          hookText: 'افتكر دايماً: tu بين الأصحاب والعيال، وvous لشخص واحد باحترام أو لمجموعة أشخاص. والكنز الحقيقي في فرنسا: on بيتقال بدل nous في كلام الشارع بس يتصرف زي il!',
          keys: [
            { fr: 'je / tu / il / elle', ar: 'أنا / أنت / هو / هي', cue: 'ضمائر المفرد الأساسية' },
            { fr: 'vous', ar: 'حضرتك / أنتم', cue: 'للأدب وللجمع' },
            { fr: 'on', ar: 'إحنا (في الكلام الدارج)', cue: 'يتصرف زي il دايماً' }
          ]
        },
        6: {
          theme: 'rose',
          img: './img/s1_words.jpg',
          hookTitle: 'خيط الذاكرة: عمودين الفرنساوي être و avoir',
          hookText: 'فرّق بينهم بالمعنى اللحظي: être (إنت إيه؟ اسمك، جنسيتك، صفتك، مكانك) — Je suis، وavoir (معاك إيه؟ حاجة بتملكها، سنك، إحساسك بالجوع/الحر) — J’ai. تذكّر J’ai un chat و Je suis français!',
          keys: [
            { fr: 'Je suis', ar: 'أنا أكون (être)', cue: 'للصفة والجنسية والوظيفة' },
            { fr: "J'ai", ar: 'أنا أملك / عندي (avoir)', cue: 'للملكية والعمر' },
            { fr: 'nous sommes / nous avons', ar: 'نحن نكون / نحن نملك', cue: 'راجعهم مع بعض دايماً' }
          ]
        },
        7: {
          theme: 'sky',
          img: './img/s1_words.jpg',
          hookTitle: 'خيط الذاكرة: المحددات قبل كل اسم',
          hookText: 'مفيش اسم فرنسي بيمشي عريان! لازم يلبس بدلة: نكرة أول مرة تشوفه (un / une / des) أو معرفة محددة (le / la / les). وأول ما الاسم يبدأ بمتحرك (a, e, i, o, u, h) اشبكه بـ l’ فوراً.',
          keys: [
            { fr: 'un / une / des', ar: 'أدوات النكرة', cue: 'شيء غير محدد (كأنها a/an)' },
            { fr: 'le / la / les', ar: 'أدوات المعرفة (الـ)', cue: 'شيء معروف ومحدد' },
            { fr: "l'", ar: 'الـ قبل الحرف المتحرك', cue: "زي l'ami و l'école" }
          ]
        },
        8: {
          theme: 'amber',
          img: './img/s1_words.jpg',
          hookTitle: 'خيط الذاكرة: اربط الكلمة بصورة من يومك',
          hookText: 'ما تحفظش كلمات طايرة: ربطها بأكلك وشربك ومشوارك — الصبح بتفتح la fenêtre وتشرب café وpain، وفي الشارع تشوف rue وvoiture وmaison. كل ما تسمع الكلمة تخيل الصورة قدامك!',
          keys: [
            { fr: 'Comment ça va ?', ar: 'عامل إيه؟', cue: 'الرد: Ça va bien, merci' },
            { fr: "S'il vous plaît", ar: 'لو سمحت', cue: 'تُختم بيها أي طلب' },
            { fr: 'Excusez-moi', ar: 'عن إذنك / لو سمحت', cue: 'لجذب الانتباه بأدب' }
          ]
        },
        9: {
          theme: 'emerald',
          img: './img/s1_intro.jpg',
          hookTitle: 'خيط الذاكرة: سر التمارين (انطق الأول!)',
          hookText: 'عشان ما تنساش الكلام وقت الكلام الفعلي: اقرا السؤال بالعربي، استنى 3 ثواني وقول الجملة بصوتك قبل ما تكشف الإجابة أو تضغط «تسميع سريع» من الشريط فوق!',
          keys: [
            { fr: 'Oui, je suis prêt', ar: 'أيوه أنا جاهز', cue: 'ابدأ التسميع بثقة' }
          ]
        }
      }
    },
    2: {
      heroImg: './img/s2_lucas.jpg',
      tagline: 'قصة لوكاس، المجموعات الثلاث للأفعال، الملكية، النفي، والروابط',
      clipCount: 611,
      slides: {
        1: {
          theme: 'coral',
          img: './img/s2_lucas.jpg',
          hookTitle: 'خيط الذاكرة: تخيّل قصة لوكاس كفيلم قصير',
          hookText: 'اربط كل جملة بصورة واحدة: طالب اسمه Lucas عنده 23 سنة اتولد في Lyon وعايش في Toulouse عشان بيعمل ماستر اقتصاد، وأهله لسه في Lyon وأخته بتدرس طب! القصة بتجمّع كل أدوات الحصة في مشهد واحد.',
          keys: [
            { fr: "aujourd'hui", ar: 'اليوم / حالياً', cue: 'مقسمة: au-jour-d’hui' },
            { fr: 'parce que / car', ar: 'لأن (السبب)', cue: 'car رسمية أكتر وبتيجي وسط الجملة' },
            { fr: 'même si', ar: 'حتى لو / بالرغم من إن', cue: 'تذكر: حتى + لو' }
          ]
        },
        2: {
          theme: 'sky',
          img: './img/s2_verbs.jpg',
          hookTitle: 'خيط الذاكرة: خريطة الـ 3 عائلات للأفعال',
          hookText: 'بدل ما تتوه في آلاف الأفعال، كل مصدر بينتهي بواحدة من 3 نهايات فقط: er (أكبر وأسهل عائلة 90%!)، ir (نصفها منتظم زي finir)، re/oir (الشواذ الأشهر). تعرف النهاية ← تتوقع التصريف!',
          keys: [
            { fr: 'parler (-er)', ar: 'المجموعة الأولى', cue: 'منتظمة وبتشيل er بس' },
            { fr: 'finir (-ir)', ar: 'المجموعة الثانية', cue: 'علامتها: nous finissons' },
            { fr: 'prendre / voir', ar: 'المجموعة الثالثة', cue: 'أفعال شاذة بنحفظها عائلات' }
          ]
        },
        3: {
          theme: 'emerald',
          img: './img/s2_verbs.jpg',
          hookTitle: 'خيط الذاكرة: أغنية المجموعة الأولى e-es-e-ons-ez-ent',
          hookText: 'احفظ لحنها بصوت: e, es, e, ons, ez, ent — وخد بالك من الخدعة الأشهر: الـ e و الـ es و الـ ent في الآخر صامتين! يعني je parle / tu parles / il parle / ils parlent كلهم بيتنطقوا «بارل» بنفس الصوت!',
          keys: [
            { fr: 'je parle / ils parlent', ar: 'أنا أتكلم / هم يتكلمون', cue: 'نفس النطق رغم اختلاف الكتابة!' },
            { fr: 'nous mangeons', ar: 'نحن نأكل', cue: 'زودنا e عشان الـ g تفضل ج ناعمة' },
            { fr: 'nous commençons', ar: 'نحن نبدأ', cue: 'الـ ç عشان تتنطق س مع o' }
          ]
        },
        4: {
          theme: 'violet',
          img: './img/s2_verbs.jpg',
          hookTitle: 'خيط الذاكرة: مراية الفعل الانعكاسي (se)',
          hookText: 'أول ما تشوف se قبل الفعل اعرف إنه راجع عليك: أنا بجهّز *نفسي* (je me prépare)، بصحّي *نفسي* (je me réveille)، بلبس *نفسي* (je m’habille). الـ se تتحول حسب الضمير: me / te / se / nous / vous / se!',
          keys: [
            { fr: 'je me réveille', ar: 'أنا أصحو / أستيقظ', cue: 'بتصحّي نفسك من النوم' },
            { fr: "je m'habille", ar: 'أنا ألبس هدومي', cue: 'me اتشطبت لـ m’ قبل الـ h الصامتة' },
            { fr: 'nous nous souvenons', ar: 'نحن نتذكر', cue: 'اتنين nous ورا بعض!' }
          ]
        },
        5: {
          theme: 'amber',
          img: './img/s2_verbs.jpg',
          hookTitle: 'خيط الذاكرة: اختبار الـ «إيسون» للمجموعة التانية',
          hookText: 'لما فعل ينتهي بـ ir ومحتار هل هو مجموعة تانية ولا تالتة، اختبره مع nous: لو أخد صوت «إيسون» (finissons / choisissons / réussissons) يبقى مجموعة تانية منتظمة 100%!',
          keys: [
            { fr: 'je finis / nous finissons', ar: 'أُنهي / نُنهي', cue: 'النهايات: is, is, it, issons, issez, issent' },
            { fr: 'nous choisissons', ar: 'نحن نختار', cue: 'زي إنجليزي choice + إيسون' },
            { fr: 'je réussis', ar: 'أنا أنجح', cue: 'مجموعة تانية بـ iss' }
          ]
        },
        6: {
          theme: 'rose',
          img: './img/s2_verbs.jpg',
          hookTitle: 'خيط الذاكرة: قسّم الشواذ لـ 4 مجموعات صغيرة',
          hookText: 'أكبر غلطة حفظ الـ 18 فعل دفعة واحدة! اربط كل توأم سوا: (aller / venir = رايح / جاي)، (faire / dire = بيعمل / بيقول)، (prendre / comprendre = بياخد / بيفهم)، (pouvoir / vouloir / savoir = يقدر / عايز / يعرف).',
          keys: [
            { fr: 'je vais / je viens', ar: 'أنا رايح / أنا جاي', cue: 'عكس بعض — افتكرهم مع بعض' },
            { fr: 'je prends / je comprends', ar: 'آخذ / أفهم', cue: 'نفس النهاية ds, ds, d' },
            { fr: 'je peux / je veux', ar: 'أستطيع / أريد', cue: 'نفس الـ x مع je و tu!' }
          ]
        },
        7: {
          theme: 'sky',
          img: './img/s2_verbs.jpg',
          hookTitle: 'خيط الذاكرة: اربط كل فعل بجملة من يومك',
          hookText: 'الفعل لوحده بيتنسي، جملته لأ! لما تقول Il va au marché أو Vous dites la vérité مخك بيربط الفعل بمكانه أو مفعوله وبيطلعه في المحادثة أسرع بكتير.',
          keys: [
            { fr: 'Je connais Paris.', ar: 'أنا أعرف باريس', cue: 'connaître = معرفة شخص أو مكان' },
            { fr: 'Je sais nager.', ar: 'أعرف أسبح (مهارة)', cue: 'savoir = معرفة معلومة أو مهارة' },
            { fr: 'Elle ouvre la porte.', ar: 'هي تفتح الباب', cue: 'متشابهة مع إنجليزي open بالمعنى' }
          ]
        },
        8: {
          theme: 'amber',
          img: './img/s2_life.jpg',
          hookTitle: 'خيط الذاكرة: صفات الملكية بتبص لـ «الحاجة» مش ليك',
          hookText: 'عكس الإنجليزي! بالفرنساوي بنتفرج على الشيء المملوك: لو الحاجة مذكر ← mon/ton/son، لو مؤنث ← ma/ta/sa، لو جمع ← mes/tes/ses. والاستثناء اللطيف: مؤنث يبدأ بمتحرك ياخد mon (mon amie) عشان النطق ما يتكسرش!',
          keys: [
            { fr: 'mon père / ma mère / mes parents', ar: 'أبي / أمي / والديّ', cue: 'مذكر / مؤنث / جمع' },
            { fr: 'mon amie', ar: 'صديقتي (مؤنث بمتحرك)', cue: 'mon بدل ma لمنع التقاء حرفين متحركين' },
            { fr: 'leur / leurs', ar: 'بتاعهم / حاجاتهم (جمع)', cue: 'للمفرد leur وللجمع leurs' }
          ]
        },
        9: {
          theme: 'coral',
          img: './img/s2_life.jpg',
          hookTitle: 'خيط الذاكرة: ساندويتش النفي (ne ... pas)',
          hookText: 'النفي زي الساندويتش: الفعل هو البرجر، وبتحط قبله ne (أو n’ قبل المتحرك) وبعده pas. في الكلام السريع الفرنسيين ساعات يشيلوا ne بس في المذاكرة والكتابة احفظ الساندويتش كامل!',
          keys: [
            { fr: 'Je ne parle pas français.', ar: 'أنا لا أتكلم الفرنسية', cue: 'ne + الفعل + pas' },
            { fr: "Je n'ai pas de temps.", ar: 'ما عنديش وقت', cue: 'أدوات النكرة un/des بتتحول de في النفي!' }
          ]
        },
        10: {
          theme: 'emerald',
          img: './img/s2_life.jpg',
          hookTitle: 'خيط الذاكرة: ترمومتر التكرار من 100% إلى 0%',
          hookText: 'رتّبهم كدرجات حرارة في عقلك: 100% toujours (دايماً) ← 80% souvent (غالباً) ← 50% parfois / de temps en temps (أحياناً) ← 20% rarement (نادراً) ← 0% ne… jamais (أبداً، بتبدّل pas!).',
          keys: [
            { fr: 'toujours / souvent', ar: 'دائماً / غالباً', cue: 'أعلى درجات التكرار' },
            { fr: 'de temps en temps', ar: 'من وقت للتاني', cue: 'مقابل parfois' },
            { fr: 'ne ... jamais', ar: 'لا ... أبداً', cue: 'بتقعد مكان pas' }
          ]
        },
        11: {
          theme: 'violet',
          img: './img/s2_life.jpg',
          hookTitle: 'خيط الذاكرة: الانصهار التلقائي (au و du)',
          hookText: 'في الفرنساوي كلمة à + le ممنوعة وبتنصهر فوراً تبقى au، وà + les بتبقى aux. ونفس القصة مع de + le تبقى du، وde + les تبقى des! فدايماً Je vais au cinéma مش à le cinéma.',
          keys: [
            { fr: 'Je vais au cinéma.', ar: 'رايح السينما', cue: 'à + le = au' },
            { fr: 'Je parle aux étudiants.', ar: 'بكلم الطلبة', cue: 'à + les = aux' },
            { fr: "Je viens de l'université.", ar: 'أنا جاي من الجامعة', cue: 'à la و de l’ ما بيندمجوش' }
          ]
        },
        12: {
          theme: 'sky',
          img: './img/s2_lucas.jpg',
          hookTitle: 'خيط الذاكرة: 5 روابط بتحوّل كلامك لجمل محترفة',
          hookText: 'اربط جملتين بدل ما تقول كلمات متقطعة: parce que / car = لأن (+ جملة كاملة)، أما à cause de = بسبب (+ اسم سلبي غالباً)، و donc / alors = إذن / فـ!',
          keys: [
            { fr: 'parce que', ar: 'لأن (في الرد أو الشرح)', cue: 'بيجي بعدها فاعل وفعل' },
            { fr: 'à cause de', ar: 'بسبب (عادة حاجة سلبية)', cue: 'بيجي بعدها اسم زي la pluie' },
            { fr: 'donc', ar: 'لذلك / إذن', cue: 'عشان تقول النتيجة' }
          ]
        },
        13: {
          theme: 'rose',
          img: './img/s2_life.jpg',
          hookTitle: 'خيط الذاكرة: سفرة العيلة (الأكبر والأصغر)',
          hookText: 'تخيّل صورة العيلة حوالين الترابيزة: le père والـ mère، وإخواتك: l’aîné (الأكبر) والـ cadet/cadette (الأصغر زي أخت لوكاس)، وإذا العيلة قريبة روحياً من بعض: Nous sommes proches!',
          keys: [
            { fr: 'aîné / cadet', ar: 'الأكبر / الأصغر سناً', cue: 'المؤنث بإضافة e في الآخر' },
            { fr: 'Nous sommes proches.', ar: 'نحن قريبون من بعض', cue: 'زي إنجليزي approach في القُرب' }
          ]
        },
        14: {
          theme: 'amber',
          img: './img/s2_verbs.jpg',
          hookTitle: 'خيط الذاكرة: صيد عصفورين بحجر (الفعل + الاسم)',
          hookText: 'كل فعل مهم هات جنبه اسمه: décider → la décision (شبه الإنجليزي)، choisir → le choix، nager → la natation. ربطهم مع بعض بيضاعف ثروتك اللغوية بنص المجهود!',
          keys: [
            { fr: 'apprendre, l’apprentissage', ar: 'يتعلّم / التعلّم', cue: 'التمرين العملي في الحصة' },
            { fr: 'réussir, la réussite', ar: 'ينجح / النجاح', cue: 'لا تنس الـ double s' }
          ]
        },
        15: {
          theme: 'emerald',
          img: './img/s2_lucas.jpg',
          hookTitle: 'خيط الذاكرة: تثبيت سرعة التذكّر',
          hookText: 'اقلب الشريحة لوضع «تسميع سريع» من فوق عشان تتدرّب عربي ← فرنساوي بالعدّاد السريع، وأي جملة تقف قدامك احفظها بـ ★ وهتلاقيها مستنياك للمراجعة السريعة في المفضلة.',
          keys: [
            { fr: 'Je visite ma famille souvent.', ar: 'بزور عائلتي كثيراً', cue: 'اربطها بـ souvent من شريحة 10' }
          ]
        }
      }
    }
  };

  // Curated phrase-level Egyptian-Arabic memory hooks keyed by normKey(fr)
  const phraseHooks = {
    'bonjour': 'تخيل «بون» = كويس + «چور» = يوم ← نهارك سعيد (طول النهار لحد الغروب).',
    'salut': 'قريبة من «سلامو» ← سريعة وخفيفة مع الصحاب بس، مش للمدير أو الغريب.',
    'coucou': 'صوت خبطة الباب أو طائر الوقواق ← بين الصحاب الأنتيم والقرايب بس.',
    'bonsoir': '«سوار» = سهرة ← من بعد المغرب وطالع لما تقابل حد.',
    'bonne nuit': 'من «nuit» = ليل (شبه night) ← لما تودع حد ورايح ينام بس.',
    'au revoir': '«أو» + «رُڤوار» (تُرى تاني = re-voir) ← أشوفك تاني بخير.',
    'à bientôt': 'بِين-تو ← أشوفك قريب جداً.',
    'à demain': 'تذكر «دومان» = بكره ← أشوفك بكره.',
    'merci beaucoup': '«بوكو» (الـ p صامتة) = كتير أوي ← شكراً جزيلاً.',
    'merci du fond du cœur': 'du fond = من الأعماق، قلب = cœur ← شكراً من أعماق قلبي.',
    'de rien': '«من ولا حاجة» (زي You’re welcome / Nada) ← الرد البسيط على أي شكر.',
    'je vous en prie': 'الرد الشيك والرسمي على الشكر ← معناها «تحت أمرك / العفو».',
    'comment tu t appelles': 'لصاحبك: بتتنطق جملة واحدة متصلة «كومون تو تابل؟».',
    'comment vous vous appelez': 'للاحترام (شخص أكبر أو غريب): اتنين vous ورا بعض.',
    'je m appelle': 'تُلفظ «چو مابل» ← أنا اسمي (كأنها أنا أُنادى).',
    'j ai vingt ans': 'بالفرنساوي عمرك *معاك* بالفعل avoir (J’ai = عندي) مش être (أنا أكون)!',
    'j habite à': 'الـ h صامتة فبتشبك: «چابيت آ…» = أنا ساكن في (مدينة).',
    'je viens de': '«چو ڤيان دو» ← أنا أصلِي / جاي من… (دولة أو مدينة).',
    'enchante': '«أونشانتيه» ← تشرفت بمعرفتك (للبنت بتزيد e في الكتابة enchantée، نفس النطق).',
    'ça va': 'شغالة كسؤال «عامل إيه؟» وبنفس الكلمة رد «كله تمام!» حسب نبرة الصوت.',
    's il vous plaît': '«سيل ڤو بليه» ← لو سمحت (المفتاح السحري في أي مطعم أو محل).',
    'excusez moi': 'زي الإنجليزي Excuse me ← تستأذن بيها أو تعدي من وسط ناس.',
    'je suis': 'تُلفظ «چو سوي» ← أنا أكون (لاسمك، بلدك، مهنتك، صفتك).',
    'j ai': 'تُلفظ «چيه» ← أنا عندي / أملك (حاجة بتخصك أو عمرك).',
    'je voudrais': 'أشيك بكتير من je veux («أريد بشدة»): معناها «لو سمحت حابب / نفسي في…».',
    'je ne sais pas': 'بتُلفظ في السريع «چون سي با» ← ما أعرفش.',
    'je ne comprends pas': '«كومبران» تشبه comprehend ← أنا مش فاهم.',
    'répétez s il vous plaît': '«ريبيتيه» شبه repeat ← ممكن تعيد تاني لو سمحت.',
    'aujourd hui': 'أو-چور-دوي (فيها أربع كلمات تاريخية مدموجة!) = النهارده.',
    'toujours': '«توچور» = كل الأيام (100% دائماً) — والـ s في الآخر صامتة.',
    'souvent': '«سوڤون» (الـ t صامتة) = 80% غالباً.',
    'rarement': 'شبه الإنجليزي rarely ← نادراً (20%).',
    'je ne vais jamais au sport': 'jamais طردت pas بره الجملة ← أنا لا أذهب أبداً للرياضة.',
    'je me réveille': 'من réveil (المنبّه!) ← أنا بصحى.',
    'je m habille': 'بشيل e من me وأحط m’ عشان الـ h الصامتة ← أنا أرتدي ملابسي.',
    'je me souviens': 'تذكّر souvenir (تذكار بالإنجليزي) ← أنا بتذكّر!',
    'je finis': 'مجموعة تانية زي finish ← أنا أُنهي.',
    'nous finissons': 'صوت «إيسون» issons هو البصمة اللي بتثبت إن الفعل مجموعة تانية منتظمة.',
    'nous mangeons': 'زودنا e بعد g عشان تفضل ناعمة «مانچون» مش «مانجون»!',
    'nous commençons': 'حطينا ديل صغير للـ c (ç) عشان تتنطق س مع o.',
    'je vais': 'شاذ تماماً من aller! حفظ فوري: «چو ڤيه» = أنا رايح.',
    'nous allons': '«نوزالون» (بنوصل الـ s بالـ a كصوت z) = إحنا رايحين.',
    'ils vont': 'توأم ils sont (هم يكونوا) بس بالـ v = هم رايحين!',
    'je viens': 'من venir (يأتي) — عكس vais تماماً: رايح vais، جاي viens.',
    'je prends': 'من prendre (يأخذ/يركب) — الـ d و الـ s صامتين: «چو برون».',
    'je comprends': 'شبه الإنجليزي comprehend ← نفس تصريف prends.',
    'je fais': 'من faire (يفعل/يعمل) — مع vous بتبقى شاذة: vous faites (مش faisez!).',
    'vous dites': 'شاذة مع vous زى vous faites: بتقول vous dites (مش disez!).',
    'je peux': 'من pouvoir (يستطيع) — الـ x صامتة: «چو بو» = أقدر.',
    'je veux': 'من vouloir (يريد) — أخت peux بالظبط بس بـ v: «چو ڤو» = عايز.',
    'je sais': 'من savoir ← أعرف مهارة أو معلومة (Je sais nager).',
    'je connais paris': 'من connaître ← أعرف شخصاً أو مكاناً شخصياً.',
    'je dors': 'من dormir (ينام) — تشيل الـ m مع المفرد! وبتعود مع nous dormons.',
    'je bois': 'من boire (يشرب) — «چو بوا»، ومع nous تتحول buvons.',
    'il pleut': 'من pleuvoir (تمطر) — بتيجي دايماً مع il غير عاقل بس: الدنيا بتمطر.',
    'mon amie': 'ممنوع ma amie عشان التقاء متحركين ← بنستلف mon رغم إن الصديقة مؤنثة!',
    'ton histoire': 'نفس القاعدة! histoire بتبدأ بـ h صامتة فبتاخد ton بدل ta.',
    'son erreur': 'erreur مؤنث أوله متحرك ← ياخد son رغم إنها مؤنثة.',
    'leurs parents': 'أهلهم (جمع) ← نضيف s لكلمة leur.',
    'je ne parle pas français': 'ساندويتش النفي: ne قبل الفعل (parle) و pas بعده فوراً.',
    'je vais au cinéma': 'أوعى تقول à le! كلمة à + le تنصهر فوراً تبقى au.',
    'je parle aux étudiants': 'à + les تنصهر وتبقى aux (وتنطق «أو» وبتشبك z قبل المتحرك).',
    'le livre du professeur': 'de + le تنصهر وتبقى du (بتاع المدرس).',
    'les jouets des enfants': 'de + les تنصهر وتبقى des (لعب الأطفال).',
    'parce que': '«بارسكو» = لأن (تبدأ بيها السبب بجملة كاملة فيها فاعل وفعل).',
    'à cause de': 'دايماً بعدها اسم، وأغلب استخدامها لسبب مش لطيف زي الزحمة أو المطر!',
    'même si': '«ميم سي» = حتى لو (Je sors même s’il pleut).',
    'nous sommes proches': 'شبه approach (اقتراب) ← إحنا قريبين من بعض في المعاملة.',
    'je ne peux pas rentrer souvent à cause de mes études': 'الجملة الشاملة للوحدة 2: نفي (ne peux pas) + تكرار (souvent) + سبب (à cause de).'
  };

  return { normKey, seances, phraseHooks };
})();
