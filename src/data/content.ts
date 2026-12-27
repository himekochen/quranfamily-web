import type { Lang, PageKey } from '../lib/site';

export interface Section { h: string; p?: string[]; ul?: string[]; ol?: string[] }
export interface Faq { q: string; a: string }
export interface PageContent {
  title: string; description: string; h1: string; intro: string; nav: string;
  sections?: Section[]; faq?: Faq[]; faqTitle?: string;
}

export const ui = {
  en: {
    langName: 'English', otherLangLabel: 'العربية', otherLangAria: 'Read this page in Arabic',
    skip: 'Skip to content', home: 'Home', menu: 'Menu',
    footerTag: 'Practical Quran-reading routines for the whole family.',
    soon: 'Quran Family, our family Quran-reading app for iPhone, is coming soon.',
    privacy: 'Privacy', terms: 'Terms', support: 'Support',
    report: 'Report a mistake', reportSubject: 'Suggestion / correction',
    print: 'Print this page', related: 'More from Quran Family',
    scholar: 'Questions about rulings or religious practice are best put to your local scholar.',
    updated: 'Last updated',
    tanzilNote: '',
    adjust: 'Need a different schedule? Adjust it with the Khatmah calculator.',
    printPlan: 'Print your plan: ready-made 30-day family chart',
    share: 'Share on WhatsApp', shareText: 'Quran Family: {t}',
  },
  ar: {
    langName: 'العربية', otherLangLabel: 'English', otherLangAria: 'قراءة هذه الصفحة بالإنجليزية',
    skip: 'تخطَّ إلى المحتوى', home: 'الرئيسية', menu: 'القائمة',
    footerTag: 'خطط عملية لقراءة القرآن مع الأسرة كلها.',
    soon: 'تطبيق «Quran Family» لقراءة القرآن مع الأسرة على الآيفون — قريبًا بإذن الله.',
    privacy: 'الخصوصية', terms: 'الشروط', support: 'الدعم',
    report: 'اقتراح تعديل / الإبلاغ عن خطأ', reportSubject: 'اقتراح تعديل',
    print: 'طباعة هذه الصفحة', related: 'المزيد من Quran Family',
    scholar: 'وللأسئلة المتعلقة بالأحكام والعبادات، يُحسن الرجوع إلى أهل العلم في بلدكم.',
    updated: 'آخر تحديث',
    tanzilNote: '',
    adjust: 'تحتاجون جدولًا مختلفًا؟ عدّلوه بحاسبة الختمة.',
    printPlan: 'اطبعوا خطتكم: جدول ختمة الأسرة الجاهز في 30 يومًا',
    share: 'مشاركة عبر واتساب', shareText: 'Quran Family: {t}',
  },
} as const;

export const arabicBanner = {
  text: 'هذه الصفحة في تطوير مستمر، ونرحّب بمساعدتكم في تحسينها. إن لاحظتم صياغةً تحتاج إلى تعديل أو خطأً، يسعدنا أن تراسلونا.',
  cta: 'اقتراح تعديل / الإبلاغ عن خطأ',
};

export const home: Record<Lang, { title: string; description: string; h1: string; intro: string; cards: PageKey[]; whyTitle: string; why: string[] }> = {
  en: {
    title: 'Quran Family — Khatmah plans, calculator and printable charts for families',
    description: 'Free Khatmah calculator and printable 30-day plans so the whole family can read the Quran together this Ramadan. English and Arabic.',
    h1: 'Read the Quran together as a family',
    intro: 'Simple tools for families: work out your daily pages for a Khatmah, print a 30-day family chart, and follow a gentle Juz Amma plan for children. Free, no sign-up.',
    cards: ['calculator', 'family-plan', 'juz-amma-plan', 'guide'],
    whyTitle: 'Built around real family routines',
    why: [
      'Everything here is about method and habit: schedules, arithmetic and checklists you can stick on the fridge.',
      'All page counts use the standard 604-page Madinah Mushaf layout.',
      'The pages work in your browser, collect nothing from children, and print cleanly.',
    ],
  },
  ar: {
    title: 'Quran Family — خطط الختمة وحاسبة الورد وجداول للطباعة للأسرة',
    description: 'حاسبة ختمة مجانية وجداول جاهزة للطباعة لقراءة القرآن مع الأسرة في رمضان: ختمة الأسرة في 30 يومًا وخطة لحفظ جزء عمّ للأطفال.',
    h1: 'اقرؤوا القرآن معًا كأسرة واحدة',
    intro: 'أدوات بسيطة للأسرة: احسبوا عدد الصفحات اليومية لختمتكم، واطبعوا جدول ختمة الأسرة في 30 يومًا، واتبعوا خطة ميسّرة لحفظ جزء عمّ مع أطفالكم. مجانًا وبلا تسجيل.',
    cards: ['calculator', 'family-plan', 'juz-amma-plan', 'guide'],
    whyTitle: 'مبنية على روتين الأسرة الحقيقي',
    why: [
      'كل ما هنا يخص الطريقة والعادة: جداول وحسابات وقوائم متابعة يمكنكم تعليقها على باب الثلاجة.',
      'تعتمد جميع أعداد الصفحات على مصحف المدينة النبوية القياسي (604 صفحات).',
      'تعمل الصفحات في المتصفح، ولا تجمع أي بيانات من الأطفال، وتُطبع بشكل مرتب.',
    ],
  },
};

export const pages: Record<Lang, Record<PageKey, PageContent>> = {
  en: {
    calculator: {
      title: 'Khatmah Calculator: Pages per Day for Ramadan | Quran Family',
      description: 'Enter your start and end dates and how many Khatmahs you want to finish. Get pages per day (604-page Madinah Mushaf) and pages per prayer.',
      h1: 'Khatmah calculator',
      nav: 'Calculator',
      intro: 'Choose when you start, when you want to finish and how many complete readings (Khatmahs) you are aiming for. The calculator uses the 604-page Madinah Mushaf.',
      sections: [
        { h: 'How the numbers work', p: ['Total pages = 604 × number of Khatmahs. Pages per day = total pages ÷ number of days, counting both the start and end date. We round up, so reading that many pages each day always finishes on time.'], },
        { h: 'Tips for using the result', ul: ['Spread the daily pages over the day, for example a few pages after each of the five prayers. The "per prayer" figure divides the daily pages by five.', 'Read together: the family can share the daily pages and take turns reading aloud.', 'Print the ready-made chart: see the 30-day family plan.'] },
      ],
      faqTitle: 'Common questions',
      faq: [
        { q: 'How many pages are in the Quran?', a: 'The standard Madinah Mushaf has 604 pages. Other printings can differ, so check the page count of the copy your family uses.' },
        { q: 'How many pages a day is one Khatmah in 30 days?', a: '604 ÷ 30 is about 20.1, so roughly 20 pages a day, which matches one Juz a day.' },
        { q: 'What if Ramadan is 29 days?', a: 'Enter the actual start and end dates and the calculator adjusts. For one Khatmah in 29 days you need about 21 pages a day.' },
      ],
    },
    'family-plan': {
      title: 'Family Khatmah 30-Day Plan: Free Printable Chart | Quran Family',
      description: 'A printable 30-day plan to complete one Khatmah as a family: one Juz per day with page ranges and tick boxes for each family member.',
      h1: 'Family Khatmah: 30-day plan',
      nav: 'Family plan',
      intro: 'One Juz a day for 30 days completes a full Khatmah. Print the chart, add each family member\'s name at the top of a column and tick off the day together.',
      sections: [
        { h: 'How to use this chart', ol: ['Print the page (the buttons and menus are hidden when printing).', 'Write the start date next to Day 1 and a name at the top of each tick column.', 'Each evening, tick the box for whoever has read their share. Reading the Juz together, each person taking a few pages, works well.'] },
        { h: 'Notes', ul: ['Page ranges follow the 604-page Madinah Mushaf; Juz 1 runs pages 1–21 and Juz 30 runs pages 582–604.', 'If your month has 29 days, combine two small days or use the calculator to re-plan.', 'This chart is a schedule only. For recitation rules, ask a qualified teacher.'] },
      ],
    },
    'juz-amma-plan': {
      title: 'Juz Amma 30-Day Plan for Children: Printable Chart | Quran Family',
      description: 'A gentle 30-day, printable Juz Amma plan for children: one short lesson a day from An-Nas upward, with revision days and tick boxes.',
      h1: 'Juz Amma: 30-day plan for children',
      nav: 'Juz Amma plan',
      intro: 'A realistic plan for little learners: begin with the short surahs at the end of the Quran and work upward, one small lesson a day, with a revision day each week.',
      sections: [
        { h: 'How the plan works', ul: ['Each day has one new lesson, listed by surah and verse numbers, plus a short revision of yesterday\'s lesson.', 'Days 7, 14, 21 and 28 are revision days for the past week.', 'The plan covers Surah 114 (An-Nas) up to Surah 93 (Ad-Duha). Continue from Surah 92 afterwards if your child is ready.'] },
        { h: 'Tips for parents', ul: ['Keep each session short, around ten minutes, at the same time every day.', 'Listen to a reciter first, then repeat a verse at a time with your child.', 'If a day is missed, pick up where you stopped rather than trying to catch up.', 'Learn the text from your own Mushaf with a qualified teacher. This chart lists only the order and the schedule.'] },
      ],
    },
    guide: {
      title: 'How to Read the Quran with Your Children in Ramadan | Quran Family',
      description: 'Practical, low-pressure ways to build a daily Quran habit with children in Ramadan: routines, session length by age, tracking and what to do on hard days.',
      h1: 'How to read the Quran with your children in Ramadan',
      nav: 'Guide',
      intro: 'A short, practical guide to building a family reading habit this Ramadan. It covers routines and methods only; for questions about rulings, please ask your local scholar.',
      sections: [
        { h: 'Pick one fixed slot', p: ['Children thrive on predictability. Choose one time that already exists in your day, for example right after iftar or after the evening prayer, and protect it. A short daily slot beats a long occasional one.'] },
        { h: 'Match the session to the age', ul: ['Ages 3–6: listen and repeat short verses, five minutes.', 'Ages 7–10: read a page or share a page between two people, ten minutes.', 'Ages 11 and up: give them their own portion and let them track it.'] },
        { h: 'Make it shared', p: ['Take turns: a parent, then a child, then the next child. Let children choose where to sit and who reads first. Reading is more enjoyable when everyone has a role.'] },
        { h: 'Track it where everyone can see', p: ['Print the 30-day family chart and stick it on the fridge. Seeing ticks accumulate is a gentle motivator. Use the calculator if your plan is different from 30 days.'] },
        { h: 'Plan for hard days', p: ['Some evenings everyone is tired. Have a "minimum day" in mind, such as one page together, so the habit continues. Revision of something familiar counts as a good day.'] },
        { h: 'Keep expectations kind', p: ['Praise effort rather than speed. Whether and how much children fast is a family decision; please consult your local scholar and your paediatrician. This guide does not give religious rulings.'] },
      ],
      faqTitle: 'Questions parents ask',
      faq: [
        { q: 'My child cannot read Arabic yet. Can they join?', a: 'Yes. Younger children can listen, repeat short verses after you, or follow along by pointing at the page.' },
        { q: 'What if we miss a day?', a: 'Resume the next day from where you stopped, or use the calculator to spread the remaining pages over the days left.' },
        { q: 'How long should a session last?', a: 'For young children five to ten minutes is plenty. Short and regular is easier to sustain.' },
      ],
    },
    about: {
      title: 'About Quran Family | Family Quran Reading Tools',
      description: 'Quran Family makes simple, free tools to help families build a shared Quran-reading routine, in English and Arabic.',
      h1: 'About Quran Family',
      nav: 'About',
      intro: 'Quran Family helps parents and children build a shared Quran-reading routine at home.',
      sections: [
        { h: 'What this site is', p: ['A small collection of practical tools and printable charts: a Khatmah calculator, a 30-day family plan, a Juz Amma plan for children and a short guide. They are free, need no sign-up and are available in English and Arabic.'] },
        { h: 'What it is not', p: ['We cover method and habit only. We do not issue religious rulings or explain religious meanings; for those, please ask your local scholar.'] },
        { h: 'The app', p: ['We are also building an iPhone app, Quran Family, for families to read and follow progress together. It is coming soon; this website stands on its own and works without it.'] },
        { h: 'Children and privacy', p: ['This site has no accounts, comments or forms, and does not collect personal data from children. We use cookie-free, anonymous analytics for a few events (see the Privacy page).'] },
        { h: 'Contact', p: ['Found a mistake or have a suggestion? Use the "Report a mistake" link at the bottom of any page, or visit the Support page.'] },
      ],
    },
  },
  ar: {
    calculator: {
      title: 'حاسبة الختمة: عدد الصفحات اليومية في رمضان | Quran Family',
      description: 'أدخلوا تاريخ البداية والنهاية وعدد الختمات المطلوبة لتعرفوا عدد الصفحات اليومية (مصحف المدينة 604 صفحات) وعدد الصفحات بعد كل صلاة.',
      h1: 'حاسبة الختمة',
      nav: 'حاسبة الختمة',
      intro: 'اختاروا تاريخ البداية وتاريخ الانتهاء وعدد الختمات التي تنوون إتمامها. تعتمد الحاسبة على مصحف المدينة النبوية (604 صفحات).',
      sections: [
        { h: 'كيف تُحسب الأرقام', p: ['إجمالي الصفحات = 604 × عدد الختمات. والورد اليومي = إجمالي الصفحات ÷ عدد الأيام، مع احتساب يومي البداية والنهاية. ونقرّب الناتج إلى الأعلى ليكتمل الورد في الموعد.'] },
        { h: 'اقتراحات للاستفادة من النتيجة', ul: ['وزّعوا الورد اليومي على اليوم، كبضع صفحات بعد كل صلاة من الصلوات الخمس. ويُقسم الورد اليومي على خمسة في خانة «بعد كل صلاة».', 'اقرؤوا معًا: تتقاسم الأسرة الورد اليومي ويتناوب أفرادها على القراءة بصوت مسموع.', 'اطبعوا الجدول الجاهز: انظروا خطة ختمة الأسرة في 30 يومًا.'] },
      ],
      faqTitle: 'أسئلة شائعة',
      faq: [
        { q: 'كم عدد صفحات المصحف؟', a: 'يبلغ عدد صفحات مصحف المدينة النبوية القياسي 604 صفحات. وقد يختلف العدد في طبعات أخرى، فتحقّقوا من عدد صفحات النسخة التي تقرؤون فيها.' },
        { q: 'كم صفحة يوميًا لختمة واحدة في 30 يومًا؟', a: '604 ÷ 30 يساوي نحو 20.1، أي نحو 20 صفحة يوميًا، وهو ما يوافق جزءًا واحدًا كل يوم.' },
        { q: 'وإن كان الشهر 29 يومًا؟', a: 'أدخلوا تاريخَي البداية والنهاية الفعليين وستتعدّل النتيجة. وللختمة الواحدة في 29 يومًا تحتاجون إلى نحو 21 صفحة يوميًا.' },
      ],
    },
    'family-plan': {
      title: 'خطة ختمة الأسرة في 30 يومًا: جدول للطباعة | Quran Family',
      description: 'جدول للطباعة لإتمام ختمة كاملة مع الأسرة في 30 يومًا: جزء واحد كل يوم مع أرقام الصفحات وخانات متابعة لكل فرد من أفراد الأسرة.',
      h1: 'ختمة الأسرة في 30 يومًا',
      nav: 'ختمة الأسرة',
      intro: 'جزء واحد كل يوم لمدة 30 يومًا يُتمّ ختمة كاملة. اطبعوا الجدول، واكتبوا اسم كل فرد من الأسرة أعلى عمود، وعلّموا اليوم معًا.',
      sections: [
        { h: 'طريقة استخدام الجدول', ol: ['اطبعوا الصفحة (تُخفى الأزرار والقوائم عند الطباعة).', 'اكتبوا تاريخ البداية بجانب اليوم الأول، واسم كل فرد أعلى عمود المتابعة.', 'في المساء، علّموا الخانة لمن أتمّ نصيبه. ويُستحسن قراءة الجزء معًا بحيث يقرأ كل فرد بضع صفحات.'] },
        { h: 'ملاحظات', ul: ['أرقام الصفحات وفق مصحف المدينة النبوية (604 صفحات)؛ الجزء الأول من صفحة 1 إلى 21، والجزء الثلاثون من صفحة 582 إلى 604.', 'إن كان الشهر 29 يومًا فادمجوا يومين خفيفين، أو أعيدوا التوزيع بالحاسبة.', 'هذا الجدول للتنظيم فقط. وللأحكام المتعلقة بالتلاوة يُرجع إلى معلّم مؤهَّل.'] },
      ],
    },
    'juz-amma-plan': {
      title: 'خطة جزء عمّ للأطفال في 30 يومًا: جدول للطباعة | Quran Family',
      description: 'خطة ميسّرة للطباعة لحفظ جزء عمّ مع الأطفال في 30 يومًا: درس قصير كل يوم من سورة الناس صعودًا، مع أيام للمراجعة وخانات متابعة.',
      h1: 'خطة جزء عمّ للأطفال في 30 يومًا',
      nav: 'جزء عمّ للأطفال',
      intro: 'خطة واقعية للصغار: نبدأ بالسور القصيرة في آخر المصحف ونصعد تدريجيًا، بدرس صغير كل يوم ويوم مراجعة كل أسبوع.',
      sections: [
        { h: 'كيف تعمل الخطة', ul: ['لكل يوم درس جديد واحد بحسب السورة وأرقام الآيات، ومراجعة قصيرة لدرس اليوم السابق.', 'الأيام 7 و14 و21 و28 أيام مراجعة لما سبق في الأسبوع.', 'تشمل الخطة من سورة 114 (الناس) إلى سورة 93 (الضحى). ويمكن المتابعة بعدها من سورة 92 إن كان الطفل مستعدًا.'] },
        { h: 'اقتراحات للوالدين', ul: ['اجعلوا الجلسة قصيرة، نحو عشر دقائق، وفي الوقت نفسه كل يوم.', 'استمعوا أولًا إلى قارئ، ثم كرّروا الآية تلو الآية مع طفلكم.', 'إذا فاتكم يوم فتابعوا من حيث توقفتم دون محاولة تعويض كل ما فات.', 'تُتلقّى الآيات من المصحف مع معلّم مؤهَّل؛ وهذا الجدول يبيّن الترتيب والجدولة فقط.'] },
      ],
    },
    guide: {
      title: 'كيف تقرؤون القرآن مع أطفالكم في رمضان | Quran Family',
      description: 'طرق عملية وهادئة لبناء عادة يومية لقراءة القرآن مع الأطفال في رمضان: وقت ثابت، ومدة الجلسة بحسب العمر، والمتابعة، وكيف تتعاملون مع الأيام المتعبة.',
      h1: 'كيف تقرؤون القرآن مع أطفالكم في رمضان',
      nav: 'دليل الأسرة',
      intro: 'دليل قصير وعملي لبناء عادة القراءة الأسرية في رمضان. يتناول الطريقة والروتين فقط؛ وللأسئلة المتعلقة بالأحكام يُرجى سؤال أهل العلم في بلدكم.',
      sections: [
        { h: 'اختاروا وقتًا ثابتًا', p: ['يرتاح الأطفال للأمور المتوقعة. اختاروا وقتًا موجودًا أصلًا في يومكم، كبعد الإفطار أو بعد صلاة العشاء، وحافظوا عليه. جلسة قصيرة كل يوم خير من جلسة طويلة بين حين وآخر.'] },
        { h: 'اضبطوا مدة الجلسة بحسب العمر', ul: ['من 3 إلى 6 سنوات: الاستماع وتكرار آيات قصيرة، نحو خمس دقائق.', 'من 7 إلى 10 سنوات: قراءة صفحة أو تقاسمها مع شخص آخر، نحو عشر دقائق.', 'من 11 سنة فما فوق: نصيب خاص بهم يتابعونه بأنفسهم.'] },
        { h: 'اجعلوها مشتركة', p: ['تناوبوا على القراءة: أحد الوالدين ثم طفل ثم الطفل الآخر. ودعوا الأطفال يختارون مكان الجلوس ومن يبدأ. القراءة أمتع حين يكون لكل فرد دور.'] },
        { h: 'تابعوا في مكان يراه الجميع', p: ['اطبعوا جدول ختمة الأسرة وعلّقوه على باب الثلاجة؛ فتراكم العلامات محفّز لطيف. واستعينوا بالحاسبة إن كانت خطتكم مختلفة عن 30 يومًا.'] },
        { h: 'خطّطوا للأيام المتعبة', p: ['في بعض الليالي يكون الجميع متعبًا. ضعوا «حدًّا أدنى» مسبقًا، كصفحة واحدة معًا، لتستمر العادة. ومراجعة شيء مألوف تُعدّ يومًا جيدًا.'] },
        { h: 'اجعلوا توقعاتكم رفيقة', p: ['امدحوا الاجتهاد لا السرعة. أما صيام الأطفال ومقداره فقرار أسري يُرجع فيه إلى أهل العلم في بلدكم وإلى طبيب الأطفال. وهذا الدليل لا يتضمن أحكامًا شرعية.'] },
      ],
      faqTitle: 'أسئلة يطرحها الآباء',
      faq: [
        { q: 'طفلي لا يقرأ العربية بعد، فهل يشاركنا؟', a: 'نعم. يستطيع الأصغر أن يستمع، ويردد بعدكم آيات قصيرة، أو يتابع بالإشارة إلى الصفحة.' },
        { q: 'وإذا فاتنا يوم؟', a: 'تابعوا في اليوم التالي من حيث توقفتم، أو استعينوا بالحاسبة لتوزيع الصفحات المتبقية على الأيام الباقية.' },
        { q: 'كم تستمر الجلسة؟', a: 'للصغار تكفي خمس إلى عشر دقائق. والقصير المنتظم أيسر استمرارًا.' },
      ],
    },
    about: {
      title: 'عن Quran Family | أدوات لقراءة القرآن مع الأسرة',
      description: 'Quran Family أدوات مجانية بسيطة تساعد الأسرة على بناء روتين مشترك لقراءة القرآن، بالعربية والإنجليزية.',
      h1: 'عن Quran Family',
      nav: 'من نحن',
      intro: 'تساعد Quran Family الآباء والأبناء على بناء روتين مشترك لقراءة القرآن في البيت.',
      sections: [
        { h: 'ما هذا الموقع', p: ['مجموعة صغيرة من الأدوات العملية والجداول القابلة للطباعة: حاسبة ختمة، وخطة ختمة الأسرة في 30 يومًا، وخطة جزء عمّ للأطفال، ودليل قصير. وهي مجانية، ولا تتطلب تسجيلًا، ومتاحة بالعربية والإنجليزية.'] },
        { h: 'وما ليس هو', p: ['نكتفي بالطريقة والعادة. ولا نُصدر أحكامًا شرعية ولا نشرح المعاني الدينية؛ وفي ذلك يُرجع إلى أهل العلم في بلدكم.'] },
        { h: 'التطبيق', p: ['نعمل كذلك على تطبيق Quran Family للآيفون ليقرأ أفراد الأسرة ويتابعوا تقدّمهم معًا. وهو قريب الإطلاق بإذن الله؛ والموقع قائم بذاته ولا يحتاج إليه.'] },
        { h: 'الأطفال والخصوصية', p: ['لا يوجد في الموقع حسابات ولا تعليقات ولا نماذج، ولا نجمع بيانات شخصية من الأطفال. ونستخدم إحصاءات مجهولة بلا ملفات تعريف ارتباط لعدد قليل من الأحداث (انظروا صفحة الخصوصية).'] },
        { h: 'للتواصل', p: ['وجدتم خطأً أو لديكم اقتراح؟ استخدموا رابط «اقتراح تعديل / الإبلاغ عن خطأ» أسفل أي صفحة، أو زوروا صفحة الدعم.'] },
      ],
    },
  },
};

export const calc = {
  en: {
    start: 'Start date', end: 'End date', khatmahs: 'Number of Khatmahs', calc: 'Calculate',
    pagesPerDay: 'pages per day', perPrayer: 'about {n} pages after each of the five prayers',
    summary: '{total} pages in {days} days.', errOrder: 'The end date must be on or after the start date.',
    errDates: 'Please choose both dates.', errCount: 'Enter a whole number of Khatmahs from 1 to 30.',
    exact: 'Exactly {n} pages per day on average.',
    ramadan: 'Ramadan: 30 days, one Khatmah', read: 'Pages already read (optional)', readHint: 'Leave at 0 if you are starting now.',
    remaining: '{left} pages left in {days} days (already read: {read}).',
    errRead: 'Enter a whole number of pages already read, 0 or more.',
    errDone: 'Pages already read must be less than the total ({total}). That Khatmah is already complete.',
    errStart: 'Choose a start date first, then use the 30-day preset.',
  },
  ar: {
    start: 'تاريخ البداية', end: 'تاريخ النهاية', khatmahs: 'عدد الختمات', calc: 'احسب',
    pagesPerDay: 'صفحة في اليوم', perPrayer: 'نحو {n} صفحة بعد كل صلاة من الصلوات الخمس',
    summary: '{total} صفحة في {days} يومًا.', errOrder: 'يجب أن يكون تاريخ النهاية بعد تاريخ البداية أو مساويًا له.',
    errDates: 'يُرجى اختيار التاريخين.', errCount: 'أدخلوا عددًا صحيحًا للختمات من 1 إلى 30.',
    exact: 'المتوسط بالضبط {n} صفحة في اليوم.',
    ramadan: 'رمضان: 30 يومًا، ختمة واحدة', read: 'عدد الصفحات المقروءة (اختياري)', readHint: 'اتركوه 0 إن كنتم تبدؤون الآن.',
    remaining: 'بقي {left} صفحة في {days} يومًا (المقروء: {read}).',
    errRead: 'أدخلوا عددًا صحيحًا للصفحات المقروءة، صفرًا أو أكثر.',
    errDone: 'يجب أن يكون عدد الصفحات المقروءة أقل من المجموع ({total}). هذه الختمة مكتملة بالفعل.',
    errStart: 'اختاروا تاريخ البداية أولًا ثم استخدموا خيار الثلاثين يومًا.',
  },
};

export const planUi = {
  en: { day: 'Day', date: 'Date', juz: 'Juz', pages: 'Pages', tick: 'Name', lesson: 'New lesson', revise: 'Revise', child: 'Child ✓', parent: 'Parent ✓', review: 'Review week', yesterday: 'Yesterday\'s lesson', surah: 'Surah', verses: 'verses', full: 'full', juzWord: 'Juz', print: 'Print' },
  ar: { day: 'اليوم', date: 'التاريخ', juz: 'الجزء', pages: 'الصفحات', tick: 'الاسم', lesson: 'الدرس الجديد', revise: 'المراجعة', child: 'الطفل ✓', parent: 'الوالد ✓', review: 'مراجعة الأسبوع', yesterday: 'درس الأمس', surah: 'سورة', verses: 'الآيات', full: 'كاملة', juzWord: 'الجزء', print: 'طباعة' },
};

// Madinah Mushaf (604 pages): first page of each Juz 1..30
export const juzStart = [1,22,42,62,82,102,122,142,162,182,202,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];

export const surahNames: Record<number, { en: string; ar: string; n: number }> = {
  114: { en: 'An-Nas', ar: 'الناس', n: 6 }, 113: { en: 'Al-Falaq', ar: 'الفلق', n: 5 }, 112: { en: 'Al-Ikhlas', ar: 'الإخلاص', n: 4 },
  111: { en: 'Al-Masad', ar: 'المسد', n: 5 }, 110: { en: 'An-Nasr', ar: 'النصر', n: 3 }, 109: { en: 'Al-Kafirun', ar: 'الكافرون', n: 6 },
  108: { en: 'Al-Kawthar', ar: 'الكوثر', n: 3 }, 107: { en: 'Al-Ma\'un', ar: 'الماعون', n: 7 }, 106: { en: 'Quraysh', ar: 'قريش', n: 4 },
  105: { en: 'Al-Fil', ar: 'الفيل', n: 5 }, 104: { en: 'Al-Humazah', ar: 'الهمزة', n: 9 }, 103: { en: 'Al-Asr', ar: 'العصر', n: 3 },
  102: { en: 'At-Takathur', ar: 'التكاثر', n: 8 }, 101: { en: 'Al-Qari\'ah', ar: 'القارعة', n: 11 }, 100: { en: 'Al-Adiyat', ar: 'العاديات', n: 11 },
  99: { en: 'Az-Zalzalah', ar: 'الزلزلة', n: 8 }, 98: { en: 'Al-Bayyinah', ar: 'البينة', n: 8 }, 97: { en: 'Al-Qadr', ar: 'القدر', n: 5 },
  96: { en: 'Al-Alaq', ar: 'العلق', n: 19 }, 95: { en: 'At-Tin', ar: 'التين', n: 8 }, 94: { en: 'Ash-Sharh', ar: 'الشرح', n: 8 },
  93: { en: 'Ad-Duha', ar: 'الضحى', n: 11 },
};

// 26 new-lesson units, in order (surah, from verse, to verse)
export const lessonUnits: [number, number, number][] = [
  [114,1,6],[113,1,5],[112,1,4],[111,1,5],[110,1,3],[109,1,6],[108,1,3],[107,1,7],[106,1,4],[105,1,5],[104,1,9],[103,1,3],[102,1,8],
  [101,1,6],[101,7,11],[100,1,6],[100,7,11],[99,1,8],[98,1,8],[97,1,5],[96,1,10],[96,11,19],[95,1,8],[94,1,8],[93,1,5],[93,6,11],
];
