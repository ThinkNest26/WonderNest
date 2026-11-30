var TOOLKIT = window.TOOLKIT = window.TOOLKIT || {};
/* ---------- 1. Research skills guides ---------- */
TOOLKIT.research = [
{ id: "questions", icon: "❓", title: { en: "How to ask good questions", ar: "كيف تطرح أسئلة جيدة" },
  intro: { en: "Good questions guide your whole inquiry. Mix questions that find facts with questions that make you think.", ar: "الأسئلة الجيدة توجّه بحثك كله. امزج بين أسئلة تبحث عن الحقائق وأسئلة تجعلك تفكر." },
  steps: [
    { en: "Start with what you already know and what you wonder about your issue.", ar: "ابدأ بما تعرفه عن قضيتك وما تتساءل عنه." },
    { en: "Write factual questions: who, what, where, when, how many?", ar: "اكتب أسئلة واقعية: من، ماذا، أين، متى، كم؟" },
    { en: "Write conceptual questions about big ideas: why, how is it connected, what would happen if…?", ar: "اكتب أسئلة مفاهيمية عن الأفكار الكبيرة: لماذا، كيف يرتبط، ماذا سيحدث لو…؟" },
    { en: "Write a debatable question that people could disagree about: should…?", ar: "اكتب سؤالًا جدليًا قد يختلف الناس حوله: هل يجب…؟" },
    { en: "Choose your best 3 to 5 questions. Check they cannot be answered with just yes or no.", ar: "اختر أفضل 3 إلى 5 أسئلة، وتأكد أنه لا يمكن الإجابة عنها بنعم أو لا فقط." } ],
  example: { en: "Weak: Is plastic bad? Better: How does plastic reach the sea, and what happens to sea animals when it does?", ar: "ضعيف: هل البلاستيك سيئ؟ أفضل: كيف يصل البلاستيك إلى البحر، وماذا يحدث لحيوانات البحر عندما يصل؟" },
  check: [
    { en: "My question is about my issue.", ar: "سؤالي عن قضيتي." },
    { en: "It needs research to answer.", ar: "يحتاج إلى بحث للإجابة عنه." },
    { en: "It is not a yes/no question.", ar: "ليس سؤالًا جوابه نعم أو لا." },
    { en: "I have factual, conceptual and debatable questions.", ar: "لدي أسئلة واقعية ومفاهيمية وجدلية." } ] },
{ id: "notes", icon: "📝", title: { en: "How to take notes in your own words", ar: "كيف تدوّن الملاحظات بكلماتك" },
  intro: { en: "Copying sentences does not help you learn. Notes in your own words show you understand.", ar: "نسخ الجمل لا يساعدك على التعلم. الملاحظات بكلماتك تثبت أنك فهمت." },
  steps: [
    { en: "Read a short part (a paragraph) all the way through.", ar: "اقرأ جزءًا قصيرًا (فقرة) حتى نهايته." },
    { en: "Cover the text or look away.", ar: "غطِّ النص أو انظر بعيدًا عنه." },
    { en: "Write the main idea in a few key words or a short sentence.", ar: "اكتب الفكرة الرئيسية في كلمات قليلة أو جملة قصيرة." },
    { en: "Add one important fact or number, and check it against the text.", ar: "أضف حقيقة أو رقمًا مهمًا، وتحقق منه في النص." },
    { en: "Write where you found it (the source) straight away.", ar: "اكتب مصدر المعلومة فورًا." } ],
  example: { en: "Text: 'Every year, about 11 million tonnes of plastic enter the ocean.' My note: Lots of plastic goes into the sea each year: about 11 million tonnes (UNEP).", ar: "النص: «يدخل المحيطَ نحو 11 مليون طن من البلاستيك كل عام.» ملاحظتي: كمية كبيرة من البلاستيك تصل إلى البحر سنويًا: نحو 11 مليون طن (برنامج الأمم المتحدة للبيئة)." },
  check: [
    { en: "I used key words, not whole copied sentences.", ar: "استخدمت كلمات مفتاحية، لا جملًا منسوخة كاملة." },
    { en: "I checked my facts and numbers.", ar: "تحققت من الحقائق والأرقام." },
    { en: "I wrote down the source.", ar: "كتبت المصدر." },
    { en: "I can explain my note to a friend.", ar: "أستطيع شرح ملاحظتي لصديق." } ] },
{ id: "trust", icon: "🔍", title: { en: "How to check if a website is trustworthy", ar: "كيف تتأكد أن الموقع موثوق" },
  intro: { en: "Anyone can put things on the internet. Be a detective before you believe or use what you read.", ar: "يستطيع أي شخص أن ينشر على الإنترنت. كن محققًا قبل أن تصدّق ما تقرأ أو تستخدمه." },
  steps: [
    { en: "WHO wrote it? Look for a real organisation, expert or newspaper (for example UN, UNICEF, a government or a museum).", ar: "مَن كتبه؟ ابحث عن منظمة حقيقية أو خبير أو صحيفة (مثل الأمم المتحدة أو اليونيسف أو جهة حكومية أو متحف)." },
    { en: "WHEN was it written? Is the information recent?", ar: "متى كُتب؟ هل المعلومات حديثة؟" },
    { en: "WHY was it written? To inform, or to sell you something?", ar: "لماذا كُتب؟ ليعطي معلومات أم ليبيع لك شيئًا؟" },
    { en: "CHECK it: can you find the same fact on two other good websites?", ar: "تحقّق: هل تجد الحقيقة نفسها في موقعين جيدين آخرين؟" },
    { en: "ASK an adult if you are not sure, and never share personal information.", ar: "اسأل شخصًا بالغًا إن لم تكن متأكدًا، ولا تشارك معلوماتك الشخصية أبدًا." } ],
  example: { en: "A UNICEF report says 2.1 billion people lack safe water, and WHO says the same: trustworthy. A random post with no author and no date: check carefully!", ar: "تقرير لليونيسف يقول إن 2.1 مليار شخص لا يحصلون على مياه آمنة، ومنظمة الصحة العالمية تقول الشيء نفسه: موثوق. منشور عشوائي بلا كاتب ولا تاريخ: تحقق جيدًا!" },
  check: [
    { en: "I know who wrote it.", ar: "أعرف من كتبه." },
    { en: "I know when it was written.", ar: "أعرف متى كُتب." },
    { en: "It is not trying to sell me something.", ar: "لا يحاول أن يبيعني شيئًا." },
    { en: "I found the same fact in another good source.", ar: "وجدت الحقيقة نفسها في مصدر جيد آخر." } ] },
{ id: "cite", icon: "📎", title: { en: "How to cite a source", ar: "كيف تذكر المصدر" },
  intro: { en: "Citing means saying where your information came from. It is honest, and it lets others check your facts.", ar: "ذكر المصدر يعني أن تقول من أين جاءت معلوماتك. هذا أمانة، ويسمح للآخرين بالتحقق من الحقائق." },
  steps: [
    { en: "For a website: who wrote it, the title of the page, the website address, and the date you looked.", ar: "للموقع: الكاتب أو الجهة، وعنوان الصفحة، ورابط الموقع، وتاريخ زيارتك." },
    { en: "For a book: the author, the title, and the year it was published.", ar: "للكتاب: المؤلف، والعنوان، وسنة النشر." },
    { en: "For a person you interviewed: their name, their job, and the date.", ar: "لشخص قابلته: اسمه، وعمله، والتاريخ." },
    { en: "Put your sources in a list at the end of your work or on your booth.", ar: "ضع مصادرك في قائمة في نهاية عملك أو في ركن المعرض." } ],
  example: { en: "UNEP. 'Beat Plastic Pollution'. unep.org/beatplasticpollution. Visited 3 March 2027.", ar: "برنامج الأمم المتحدة للبيئة. «تغلّب على التلوث البلاستيكي». unep.org/beatplasticpollution. تاريخ الزيارة 3 مارس 2027." },
  check: [
    { en: "Every fact I used has a source.", ar: "لكل حقيقة استخدمتها مصدر." },
    { en: "My list has the who, what, where and when.", ar: "قائمتي فيها: مَن، وماذا، وأين، ومتى." },
    { en: "I put quotation marks around any words I copied exactly.", ar: "وضعت علامات تنصيص حول أي كلمات نسختها كما هي." } ] }
];

/* ---------- 2. Interview and survey kit ---------- */
TOOLKIT.interview = {
  starters: [
    { en: "Can you tell me about your job and how it connects to…?", ar: "هل يمكنك أن تخبرني عن عملك وكيف يرتبط بـ…؟" },
    { en: "What is the biggest problem you see with…?", ar: "ما أكبر مشكلة تراها في…؟" },
    { en: "Why do you think this problem happens?", ar: "لماذا تعتقد أن هذه المشكلة تحدث؟" },
    { en: "Who is most affected, and how?", ar: "من الأكثر تأثرًا، وكيف؟" },
    { en: "What is being done to help? Is it working?", ar: "ماذا يُفعل للمساعدة؟ هل ينجح ذلك؟" },
    { en: "What could children like us do to make a difference?", ar: "ماذا يستطيع أطفال مثلنا أن يفعلوا لإحداث فرق؟" },
    { en: "Can you give me an example or a story?", ar: "هل يمكنك أن تعطيني مثالًا أو قصة؟" },
    { en: "Is there anything else you think we should know?", ar: "هل هناك شيء آخر تعتقد أننا يجب أن نعرفه؟" } ],
  tips: [
    { en: "Ask an adult to help you arrange the interview, and do it with your group.", ar: "اطلب من شخص بالغ مساعدتك في ترتيب المقابلة، وأجرها مع مجموعتك." },
    { en: "Prepare 5 to 8 open questions before you start.", ar: "جهّز 5 إلى 8 أسئلة مفتوحة قبل أن تبدأ." },
    { en: "Introduce yourself and say thank you at the start and the end.", ar: "عرّف بنفسك وقل شكرًا في البداية والنهاية." },
    { en: "Listen carefully and ask 'Can you tell me more?'", ar: "استمع جيدًا واسأل: «هل يمكنك أن تخبرني المزيد؟»" },
    { en: "Write key words, then write up your notes the same day.", ar: "اكتب كلمات مفتاحية، ثم اكتب ملاحظاتك كاملة في اليوم نفسه." } ],
  surveyTips: [
    { en: "Decide what you want to find out and who you will ask.", ar: "حدد ما تريد معرفته ومن ستسأل." },
    { en: "Keep it short: 5 to 8 questions.", ar: "اجعله قصيرًا: من 5 إلى 8 أسئلة." },
    { en: "Use clear choices (Yes / No, or 1 to 5) so you can count the answers.", ar: "استخدم خيارات واضحة (نعم / لا، أو من 1 إلى 5) لتتمكن من عدّ الإجابات." },
    { en: "Add one open question where people can explain.", ar: "أضف سؤالًا مفتوحًا يشرح فيه الناس رأيهم." },
    { en: "Never ask for names or personal information.", ar: "لا تطلب الأسماء أو المعلومات الشخصية أبدًا." },
    { en: "Show your results in a tally chart or bar graph.", ar: "اعرض نتائجك في جدول إحصاء أو رسم بياني بالأعمدة." } ],
  templates: [
    { id: "email", title: { en: "Email to an expert", ar: "بريد إلكتروني إلى خبير" },
      body: { en: "Dear [name],\n\nMy name is [your first name] and I am a Grade 5 student at [school]. My group is researching [issue] for our PYP Exhibition.\n\nWe read about your work on [topic], and we would love to learn from you. Could you answer a few short questions, or meet us for 15 minutes in person or online?\n\nOur questions are:\n1. [question]\n2. [question]\n3. [question]\n\nThank you very much for your time.\n\nKind regards,\n[your first name] and [group name]\nwith our teacher, [teacher's name]", ar: "عزيزي/عزيزتي [الاسم]،\n\nاسمي [اسمك الأول]، وأنا طالب/طالبة في الصف الخامس في [المدرسة]. تبحث مجموعتي في قضية [القضية] لمعرض برنامج السنوات الابتدائية.\n\nقرأنا عن عملك في [الموضوع]، ونود كثيرًا أن نتعلم منك. هل يمكنك الإجابة عن بعض الأسئلة القصيرة، أو مقابلتنا لمدة 15 دقيقة حضوريًا أو عبر الإنترنت؟\n\nأسئلتنا هي:\n1. [سؤال]\n2. [سؤال]\n3. [سؤال]\n\nشكرًا جزيلًا على وقتك.\n\nمع خالص التحية،\n[اسمك الأول] و[اسم المجموعة]\nمع معلمنا/معلمتنا [اسم المعلم]" } },
    { id: "thanks", title: { en: "Thank-you letter", ar: "رسالة شكر" },
      body: { en: "Dear [name],\n\nThank you for [talking to us / answering our questions] about [issue]. We learned that [one thing you learned]. This helped our group because [how it helped].\n\nWe would like to invite you to our PYP Exhibition on [date] at [place].\n\nWith thanks,\n[your first name] and [group name]", ar: "عزيزي/عزيزتي [الاسم]،\n\nشكرًا لك على [التحدث معنا / الإجابة عن أسئلتنا] حول [القضية]. تعلّمنا أن [شيء تعلمته]. وقد ساعد ذلك مجموعتنا لأن [كيف ساعدكم].\n\nنود دعوتك إلى معرض برنامج السنوات الابتدائية يوم [التاريخ] في [المكان].\n\nمع الشكر،\n[اسمك الأول] و[اسم المجموعة]" } },
    { id: "leader", title: { en: "Letter to a leader", ar: "رسالة إلى مسؤول" },
      body: { en: "Dear [name and title],\n\nWe are Grade 5 students at [school]. We have been researching [issue] and we are worried because [fact you found, with its source].\n\nWe think [your idea for change]. This would help because [reason].\n\nWe are already [what your group is doing]. Please could you [your request]?\n\nThank you for reading our letter.\n\nYours sincerely,\n[group name]", ar: "حضرة [الاسم والمنصب] المحترم/المحترمة،\n\nنحن طلاب في الصف الخامس في [المدرسة]. بحثنا في قضية [القضية]، ونشعر بالقلق لأن [حقيقة وجدتموها مع مصدرها].\n\nنعتقد أن [فكرتكم للتغيير]، وهذا سيساعد لأن [السبب].\n\nنحن نقوم بالفعل بـ[ما تفعله مجموعتكم]. هل يمكنكم من فضلكم [طلبكم]؟\n\nشكرًا لقراءة رسالتنا.\n\nمع فائق الاحترام،\n[اسم المجموعة]" } } ]
};
/* ---------- 3. Local UAE connections ---------- */
(function(){
const O = {
  ewwf: { n: { en: "Emirates Nature–WWF", ar: "جمعية الإمارات للطبيعة بالتعاون مع الصندوق العالمي للطبيعة" }, what: { en: "UAE nature charity: wildlife, oceans, mangroves and climate. Runs projects people can join.", ar: "جمعية خيرية للطبيعة في الإمارات: الحياة البرية والبحار وأشجار القرم والمناخ، ولديها مشاريع يمكن المشاركة فيها." }, u: "https://emiratesnaturewwf.ae" },
  eeg: { n: { en: "Emirates Environmental Group (EEG)", ar: "مجموعة عمل الإمارات للبيئة" }, what: { en: "Runs recycling drives, clean-ups and competitions with schools across the UAE.", ar: "تنظم حملات إعادة التدوير والتنظيف والمسابقات مع المدارس في أنحاء الإمارات." }, u: "https://www.eeg-uae.org" },
  tadweer: { n: { en: "Tadweer Group (Abu Dhabi)", ar: "مجموعة تدوير (أبوظبي)" }, what: { en: "Manages waste in Abu Dhabi and visits schools to teach reduce, reuse and recycle.", ar: "تدير النفايات في أبوظبي وتزور المدارس لتعليم التقليل وإعادة الاستخدام والتدوير." }, u: "https://www.tadweer.ae" },
  foodbank: { n: { en: "UAE Food Bank", ar: "بنك الإمارات للطعام" }, what: { en: "Collects surplus food from hotels, restaurants and shops and gives it to people in need.", ar: "يجمع الطعام الفائض من الفنادق والمطاعم والمتاجر ويقدمه للمحتاجين." }, u: "https://www.dm.gov.ae/foodbank/" },
  nema: { n: { en: "ne'ma – National Food Loss and Waste Initiative", ar: "نِعمة – المبادرة الوطنية للحد من فقد الطعام وهدره" }, what: { en: "The UAE's national programme to halve food loss and waste by 2030.", ar: "البرنامج الوطني في الإمارات لخفض فقد الطعام وهدره إلى النصف بحلول 2030." }, u: "https://emiratesfoundation.ae/en/programsandinitiatives/nema" },
  erc: { n: { en: "Emirates Red Crescent", ar: "هيئة الهلال الأحمر الإماراتي" }, what: { en: "UAE humanitarian organisation that helps people in emergencies at home and abroad.", ar: "هيئة إنسانية إماراتية تساعد الناس في الطوارئ داخل الدولة وخارجها." }, u: "https://www.emiratesrc.ae" },
  dubaicares: { n: { en: "Dubai Cares", ar: "دبي العطاء" }, what: { en: "Helps children in many countries go to school and learn.", ar: "تساعد الأطفال في دول كثيرة على الذهاب إلى المدرسة والتعلم." }, u: "https://www.dubaicares.ae" },
  icba: { n: { en: "International Center for Biosaline Agriculture (ICBA), Dubai", ar: "المركز الدولي للزراعة الملحية، دبي" }, what: { en: "Scientists who find crops that grow with salty water and little rain.", ar: "علماء يبحثون عن محاصيل تنمو بالمياه المالحة والقليل من المطر." }, u: "https://www.biosaline.org" },
  uaewater: { n: { en: "UAE Government: water", ar: "حكومة الإمارات: المياه" }, what: { en: "Official information about desalination, dams and saving water in the UAE.", ar: "معلومات رسمية عن التحلية والسدود وترشيد المياه في الإمارات." }, u: "https://u.ae/en/information-and-services/environment-and-energy/water-and-energy/water-" },
  ead: { n: { en: "Environment Agency – Abu Dhabi", ar: "هيئة البيئة – أبوظبي" }, what: { en: "Protects wildlife, air, water and nature reserves in Abu Dhabi.", ar: "تحمي الحياة البرية والهواء والماء والمحميات الطبيعية في أبوظبي." }, u: "https://www.ead.gov.ae" },
  masdar: { n: { en: "Masdar", ar: "مصدر" }, what: { en: "UAE clean energy company that builds solar and wind projects.", ar: "شركة إماراتية للطاقة النظيفة تبني مشاريع الطاقة الشمسية وطاقة الرياح." }, u: "https://masdar.ae" },
  dewa: { n: { en: "DEWA (Dubai Electricity and Water Authority)", ar: "هيئة كهرباء ومياه دبي" }, what: { en: "Runs Dubai's water and electricity, including the Mohammed bin Rashid Al Maktoum Solar Park.", ar: "تدير الكهرباء والمياه في دبي، ومنها مجمع محمد بن راشد آل مكتوم للطاقة الشمسية." }, u: "https://www.dewa.gov.ae" },
  mohap: { n: { en: "Ministry of Health and Prevention", ar: "وزارة الصحة ووقاية المجتمع" }, what: { en: "Shares advice on healthy eating, exercise and well-being.", ar: "تقدم نصائح عن الأكل الصحي والرياضة والصحة النفسية." }, u: "https://mohap.gov.ae" },
  digital: { n: { en: "UAE Government: children's digital safety", ar: "حكومة الإمارات: السلامة الرقمية للأطفال" }, what: { en: "How the UAE protects children online, including the Child Digital Safety Council.", ar: "كيف تحمي الإمارات الأطفال على الإنترنت، ومنها مجلس السلامة الرقمية للطفل." }, u: "https://u.ae/en/information-and-services/social-affairs/children/Childrens-digital-safety" },
  moe: { n: { en: "Ministry of Education", ar: "وزارة التربية والتعليم" }, what: { en: "Sets rules and campaigns to keep students safe and happy at school.", ar: "تضع القوانين والحملات لإبقاء الطلاب آمنين وسعداء في المدرسة." }, u: "https://www.moe.gov.ae" },
  unhcr: { n: { en: "UNHCR, the UN Refugee Agency", ar: "المفوضية السامية للأمم المتحدة لشؤون اللاجئين" }, what: { en: "Protects refugees and has an office in the UAE.", ar: "تحمي اللاجئين ولها مكتب في الإمارات." }, u: "https://www.unhcr.org" },
  zho: { n: { en: "Zayed Higher Organization for People of Determination", ar: "مؤسسة زايد العليا لأصحاب الهمم" }, what: { en: "Supports people of determination with care, education and work in Abu Dhabi.", ar: "تدعم أصحاب الهمم بالرعاية والتعليم والعمل في أبوظبي." }, u: "https://zho.gov.ae" },
  gbc: { n: { en: "UAE Gender Balance Council", ar: "مجلس الإمارات للتوازن بين الجنسين" }, what: { en: "Works so that women and men have equal opportunities in the UAE.", ar: "يعمل على أن تحصل المرأة والرجل على فرص متساوية في الإمارات." }, u: "https://u.ae/en/information-and-services/social-affairs/gender-equality/gender-balance" },
  mohre: { n: { en: "Ministry of Human Resources and Emiratisation", ar: "وزارة الموارد البشرية والتوطين" }, what: { en: "Sets the UAE's work laws, including the rules that protect children from work.", ar: "تضع قوانين العمل في الإمارات، ومنها القواعد التي تحمي الأطفال من العمل." }, u: "https://www.mohre.gov.ae" },
  unicef: { n: { en: "UNICEF", ar: "اليونيسف" }, what: { en: "The UN agency for children, with a Gulf office in Abu Dhabi.", ar: "وكالة الأمم المتحدة للطفولة، ولها مكتب لمنطقة الخليج في أبوظبي." }, u: "https://www.unicef.org" } };
const P = {
  mangrove: { en: "Mangrove National Park, Abu Dhabi (kayak or boardwalk)", ar: "حديقة القرم الوطنية، أبوظبي (بالقارب أو الممشى)" },
  wathba: { en: "Al Wathba Wetland Reserve, Abu Dhabi (flamingos)", ar: "محمية الوثبة للأراضي الرطبة، أبوظبي (طيور الفلامنغو)" },
  rasalkhor: { en: "Ras Al Khor Wildlife Sanctuary, Dubai (bird hides)", ar: "محمية رأس الخور للحياة الفطرية، دبي (أكواخ مراقبة الطيور)" },
  sharjahwild: { en: "Arabian Wildlife Centre, Sharjah", ar: "مركز الحياة البرية العربية، الشارقة" },
  desert: { en: "Sheikh Zayed Desert Learning Centre, Al Ain", ar: "مركز الشيخ زايد للتعلم الصحراوي، العين" },
  solar: { en: "Mohammed bin Rashid Al Maktoum Solar Park, Dubai (Innovation Centre)", ar: "مجمع محمد بن راشد آل مكتوم للطاقة الشمسية، دبي (مركز الابتكار)" },
  terra: { en: "Terra – The Sustainability Pavilion, Expo City Dubai", ar: "تيرا – جناح الاستدامة، مدينة إكسبو دبي" },
  recycle: { en: "Your local recycling centre or a supermarket recycling point", ar: "أقرب مركز لإعادة التدوير أو نقطة تدوير في السوبرماركت" },
  library: { en: "Your school or public library", ar: "مكتبة المدرسة أو المكتبة العامة" } };
const M = (orgs, places) => ({ orgs: orgs.map(k => O[k]), places: places.map(k => P[k]) });
TOOLKIT.uae = {
  plastic: M(["ewwf", "eeg", "tadweer"], ["mangrove", "terra"]),
  foodwaste: M(["nema", "foodbank"], ["terra"]),
  hunger: M(["foodbank", "erc"], ["library"]),
  water: M(["uaewater", "icba", "dewa"], ["terra", "desert"]),
  school: M(["dubaicares", "unicef"], ["library"]),
  climate: M(["ewwf", "masdar", "dewa"], ["solar", "terra"]),
  animals: M(["ewwf", "ead"], ["sharjahwild", "wathba", "rasalkhor"]),
  forests: M(["ewwf", "ead"], ["mangrove"]),
  air: M(["ead", "mohap"], ["terra"]),
  health: M(["mohap"], ["library"]),
  screens: M(["digital", "moe"], ["library"]),
  bullying: M(["moe", "digital"], ["library"]),
  refugees: M(["unhcr", "erc"], ["library"]),
  inclusion: M(["zho"], ["library"]),
  gender: M(["gbc"], ["library"]),
  childlabour: M(["mohre", "unicef"], ["library"]),
  energy: M(["dewa", "masdar"], ["solar", "terra"]),
  fashion: M(["erc", "eeg"], ["recycle"]),
  recycling: M(["eeg", "tadweer"], ["recycle", "terra"]),
  uaewater: M(["uaewater", "icba", "ewwf"], ["desert", "mangrove", "terra"]) };
})();

/* ---------- 4. Action ideas bank (5 PYP action types) ---------- */
TOOLKIT.actions = [
{ id: "participation", icon: "🤝", title: { en: "Participation", ar: "المشاركة" }, desc: { en: "Joining in and helping with something that already exists.", ar: "الانضمام إلى عمل موجود والمساعدة فيه." },
  ideas: [
    { en: "Join a beach or park clean-up and record what you collect.", ar: "شارك في تنظيف شاطئ أو حديقة وسجّل ما جمعته.", tags: ["plastic", "recycling"] },
    { en: "Help a food drive or volunteer with a charity (with an adult).", ar: "ساعد في حملة جمع طعام أو تطوّع مع جمعية خيرية (مع شخص بالغ).", tags: ["hunger", "foodwaste", "refugees"] },
    { en: "Take part in a school recycling drive for cans, paper or old phones.", ar: "شارك في حملة مدرسية لتدوير العلب أو الورق أو الهواتف القديمة.", tags: ["recycling", "energy"] },
    { en: "Plant trees or desert plants with your community.", ar: "ازرع أشجارًا أو نباتات صحراوية مع مجتمعك.", tags: ["forests", "climate", "uaewater"] },
    { en: "Be a buddy for a new student or a younger child.", ar: "كن رفيقًا لطالب جديد أو طفل أصغر منك.", tags: ["bullying", "refugees", "inclusion"] } ] },
{ id: "advocacy", icon: "📣", title: { en: "Advocacy", ar: "المناصرة" }, desc: { en: "Speaking up to raise awareness and change people's minds.", ar: "رفع الصوت لزيادة الوعي وتغيير آراء الناس." },
  ideas: [
    { en: "Make posters or a short video for your school with key facts and a clear message.", ar: "صمّم ملصقات أو فيديو قصيرًا لمدرستك فيه حقائق مهمة ورسالة واضحة.", tags: ["all"] },
    { en: "Give a talk in assembly or to a younger class.", ar: "قدّم كلمة في الطابور الصباحي أو لصف أصغر.", tags: ["all"] },
    { en: "Write a letter to a leader or company asking for one change.", ar: "اكتب رسالة إلى مسؤول أو شركة تطلب فيها تغييرًا واحدًا.", tags: ["plastic", "air", "childlabour", "fashion"] },
    { en: "Start a kindness or anti-bullying campaign with a pledge wall.", ar: "ابدأ حملة للطف أو ضد التنمر مع جدار للتعهدات.", tags: ["bullying", "inclusion", "screens"] },
    { en: "Write an article for the school newsletter or website.", ar: "اكتب مقالًا لنشرة المدرسة أو موقعها.", tags: ["all"] } ] },
{ id: "social-justice", icon: "⚖️", title: { en: "Social justice", ar: "العدالة الاجتماعية" }, desc: { en: "Working for fairness, rights and equal chances for everyone.", ar: "العمل من أجل العدل والحقوق والفرص المتساوية للجميع." },
  ideas: [
    { en: "Check your school for barriers (steps, signs, sounds) and suggest changes.", ar: "افحص مدرستك بحثًا عن الحواجز (درجات، لافتات، أصوات) واقترح تغييرات.", tags: ["inclusion"] },
    { en: "Collect books or school supplies for children who need them.", ar: "اجمع كتبًا أو أدوات مدرسية للأطفال المحتاجين.", tags: ["school", "refugees"] },
    { en: "Make sure games and teams at break time include everyone.", ar: "تأكد أن الألعاب والفرق في وقت الاستراحة تضم الجميع.", tags: ["gender", "inclusion", "bullying"] },
    { en: "Learn a few signs in sign language and teach your class.", ar: "تعلّم بعض إشارات لغة الإشارة وعلّمها لصفك.", tags: ["inclusion"] },
    { en: "Share true stories of people who stood up for fair treatment.", ar: "شارك قصصًا حقيقية لأشخاص دافعوا عن العدل.", tags: ["gender", "childlabour", "school"] } ] },
{ id: "social-entrepreneurship", icon: "💡", title: { en: "Social entrepreneurship", ar: "ريادة الأعمال الاجتماعية" }, desc: { en: "Making or selling something to help solve a problem or raise money for a cause.", ar: "صنع شيء أو بيعه للمساعدة في حل مشكلة أو جمع المال لقضية." },
  ideas: [
    { en: "Make reusable bags from old T-shirts and sell them for a charity.", ar: "اصنع أكياسًا قابلة لإعادة الاستخدام من القمصان القديمة وبِعها لصالح جمعية خيرية.", tags: ["plastic", "fashion"] },
    { en: "Run a clothes or toy swap shop at school.", ar: "نظّم سوقًا لتبادل الملابس أو الألعاب في المدرسة.", tags: ["fashion", "recycling"] },
    { en: "Hold a healthy snack sale and share the recipes.", ar: "نظّم بيعًا لوجبات خفيفة صحية وشارك الوصفات.", tags: ["health", "hunger"] },
    { en: "Design a product prototype, such as a water-saving gadget or a sorting bin.", ar: "صمّم نموذجًا لمنتج، مثل أداة لتوفير الماء أو حاوية للفرز.", tags: ["uaewater", "water", "recycling", "energy"] },
    { en: "Make and sell plant pots from recycled bottles.", ar: "اصنع أصص نباتات من الزجاجات المعاد تدويرها وبِعها.", tags: ["recycling", "plastic", "forests"] } ] },
{ id: "lifestyle", icon: "🌿", title: { en: "Lifestyle choices", ar: "خيارات أسلوب الحياة" }, desc: { en: "Changing your own habits, and inviting others to do the same.", ar: "تغيير عاداتك الشخصية، ودعوة الآخرين لفعل ذلك." },
  ideas: [
    { en: "Use a refillable water bottle and lunch box every day.", ar: "استخدم زجاجة ماء وعلبة غداء قابلتين لإعادة التعبئة كل يوم.", tags: ["plastic", "recycling"] },
    { en: "Track your family's food waste for a week, then try to halve it.", ar: "سجّل هدر الطعام في عائلتك لمدة أسبوع، ثم حاول خفضه إلى النصف.", tags: ["foodwaste", "hunger"] },
    { en: "Take a 2-minute shower and turn off the tap while brushing.", ar: "استحم في دقيقتين وأغلق الصنبور أثناء تنظيف أسنانك.", tags: ["water", "uaewater"] },
    { en: "Switch off lights and screens when you leave a room.", ar: "أطفئ الأضواء والشاشات عندما تغادر الغرفة.", tags: ["energy", "climate", "screens"] },
    { en: "Make a screen-free hour plan with your family.", ar: "ضع خطة لساعة بلا شاشات مع عائلتك.", tags: ["screens", "health"] } ] }
];

/* ---------- 5. Presentation helpers ---------- */
TOOLKIT.presenting = [
{ id: "booth", icon: "🏛️", title: { en: "Setting up your booth", ar: "تجهيز ركن المعرض" }, tips: [
  { en: "Put a big, clear title and your central idea at eye level.", ar: "ضع عنوانًا كبيرًا وواضحًا وفكرتك المركزية في مستوى النظر." },
  { en: "Show your journey: questions, research, action and reflection.", ar: "اعرض رحلتكم: الأسئلة، والبحث، والعمل، والتأمل." },
  { en: "Have one thing visitors can DO: a quiz, a game, a pledge or a model to try.", ar: "جهّز شيئًا يستطيع الزوار فعله: اختبار أو لعبة أو تعهّد أو نموذج يجربونه." },
  { en: "Keep it tidy: less text, more pictures, graphs and objects.", ar: "اجعله مرتبًا: نص أقل، وصور ورسوم بيانية وأشياء أكثر." },
  { en: "Show your sources list and a QR code to your digital work.", ar: "اعرض قائمة مصادركم ورمز QR لعملكم الرقمي." } ] },
{ id: "poster", icon: "🖼️", title: { en: "Making a good poster", ar: "تصميم ملصق جيد" }, tips: [
  { en: "One big message that people can read from 2 metres away.", ar: "رسالة واحدة كبيرة يمكن قراءتها من مسافة مترين." },
  { en: "Use 3 to 5 key facts with numbers, and say where they came from.", ar: "استخدم 3 إلى 5 حقائق مهمة بالأرقام، واذكر مصدرها." },
  { en: "Choose 2 or 3 colours and one easy-to-read font.", ar: "اختر لونين أو ثلاثة وخطًا واحدًا سهل القراءة." },
  { en: "Add a picture or drawing that tells the story.", ar: "أضف صورة أو رسمًا يحكي القصة." },
  { en: "End with a call to action: what should the reader do?", ar: "اختم بدعوة إلى العمل: ماذا يجب أن يفعل القارئ؟" } ] },
{ id: "infographic", icon: "📊", title: { en: "Making an infographic", ar: "تصميم إنفوجرافيك" }, tips: [
  { en: "Pick one question your infographic answers.", ar: "اختر سؤالًا واحدًا يجيب عنه الإنفوجرافيك." },
  { en: "Turn numbers into pictures: bar charts, pie charts or icons (1 icon = 10 people).", ar: "حوّل الأرقام إلى صور: أعمدة بيانية أو دوائر أو رموز (رمز واحد = 10 أشخاص)." },
  { en: "Use your own survey results as well as facts from sources.", ar: "استخدم نتائج استطلاعك إلى جانب الحقائق من المصادر." },
  { en: "Arrange it from top to bottom like a story.", ar: "رتّبه من الأعلى إلى الأسفل كأنه قصة." },
  { en: "Label everything and add your sources at the bottom.", ar: "سمِّ كل شيء وأضف المصادر في الأسفل." } ] },
{ id: "model", icon: "🧩", title: { en: "Building a model", ar: "بناء نموذج" }, tips: [
  { en: "Decide what your model shows: a problem, a solution or how something works.", ar: "حدد ما يعرضه نموذجك: مشكلة، أو حلًا، أو طريقة عمل شيء ما." },
  { en: "Sketch and label a plan first.", ar: "ارسم خطة وسمِّ أجزاءها أولًا." },
  { en: "Use recycled materials where you can.", ar: "استخدم مواد معاد تدويرها قدر الإمكان." },
  { en: "Add labels or a short card explaining each part.", ar: "أضف ملصقات أو بطاقة قصيرة تشرح كل جزء." },
  { en: "Test it before exhibition day and fix any problems.", ar: "جرّبه قبل يوم المعرض وأصلح أي مشكلات." } ] },
{ id: "speaking", icon: "🎤", title: { en: "Speaking to visitors", ar: "التحدث مع الزوار" }, tips: [
  { en: "Welcome: 'Hello, welcome to our booth. We are… and our issue is…'", ar: "الترحيب: «مرحبًا، أهلًا بكم في ركننا. نحن… وقضيتنا هي…»" },
  { en: "Hook: 'Did you know that…?'", ar: "جذب الانتباه: «هل تعلم أن…؟»" },
  { en: "Explain: 'We wanted to find out… so we… We learned that…'", ar: "الشرح: «أردنا أن نعرف… لذلك… وتعلّمنا أن…»" },
  { en: "Action: 'To make a difference, we… You can help by…'", ar: "العمل: «لإحداث فرق قمنا بـ… ويمكنك أن تساعد بـ…»" },
  { en: "Reflect: 'Something that surprised us was… Next time we would…'", ar: "التأمل: «شيء فاجأنا هو… وفي المرة القادمة سنقوم بـ…»" },
  { en: "Questions: 'Do you have any questions for us?' If you don't know, say 'That's a great question, we'll find out!'", ar: "الأسئلة: «هل لديكم أسئلة؟» وإن لم تعرف الإجابة قل: «سؤال رائع، سنبحث عنه!»" } ] }
];
/* ---------- 6. Glossary: key words for each issue ---------- */
(function(){
const W = (en, ar, mEn, mAr) => ({ en, ar, mEn, mAr });
TOOLKIT.glossary = {
  plastic: [W("pollution", "تلوث", "Harmful things that make air, water or land dirty.", "أشياء ضارة تجعل الهواء أو الماء أو الأرض متسخة."), W("microplastics", "جسيمات بلاستيكية دقيقة", "Tiny pieces of plastic, smaller than a grain of rice.", "قطع صغيرة جدًا من البلاستيك، أصغر من حبة الأرز."), W("single-use", "ذو استخدام واحد", "Made to be used once and then thrown away.", "مصنوع ليُستخدم مرة واحدة ثم يُرمى."), W("marine", "بحري", "To do with the sea.", "متعلق بالبحر.")],
  foodwaste: [W("surplus", "فائض", "More than is needed.", "أكثر مما نحتاج."), W("compost", "سماد عضوي", "Food and plant scraps that rot into soil food.", "بقايا الطعام والنبات تتحلل لتصبح غذاءً للتربة."), W("landfill", "مكب النفايات", "A big place where rubbish is buried.", "مكان كبير تُدفن فيه النفايات."), W("consumer", "مستهلك", "A person who buys and uses things.", "شخص يشتري الأشياء ويستخدمها.")],
  hunger: [W("nutrition", "تغذية", "The food your body needs to grow and stay healthy.", "الطعام الذي يحتاجه جسمك لينمو ويبقى صحيًا."), W("famine", "مجاعة", "When a whole area does not have enough food for a long time.", "عندما لا يجد سكان منطقة كاملة طعامًا كافيًا لمدة طويلة."), W("drought", "جفاف", "A long time with little or no rain.", "فترة طويلة بلا مطر أو بمطر قليل جدًا."), W("aid", "مساعدات", "Help such as food, water or money given to people in need.", "مساعدة مثل الطعام أو الماء أو المال تُقدَّم للمحتاجين.")],
  water: [W("sanitation", "الصرف الصحي", "Safe toilets and ways to get rid of waste.", "مراحيض آمنة وطرق آمنة للتخلص من الفضلات."), W("contaminated", "ملوث", "Made dirty or unsafe by something harmful.", "أصبح متسخًا أو غير آمن بسبب شيء ضار."), W("well", "بئر", "A deep hole dug to reach water underground.", "حفرة عميقة للوصول إلى الماء تحت الأرض."), W("hygiene", "النظافة الشخصية", "Keeping clean to stay healthy, like washing hands.", "الحفاظ على النظافة لنبقى أصحاء، مثل غسل اليدين.")],
  school: [W("education", "التعليم", "Learning, usually at school.", "التعلّم، عادةً في المدرسة."), W("literacy", "القرائية", "Being able to read and write.", "القدرة على القراءة والكتابة."), W("access", "إمكانية الوصول", "Being able to get or use something.", "القدرة على الحصول على شيء أو استخدامه."), W("conflict", "نزاع", "A war or serious fight between groups.", "حرب أو قتال خطير بين جماعات.")],
  climate: [W("greenhouse gas", "غاز دفيء", "A gas that traps heat around the Earth.", "غاز يحبس الحرارة حول الأرض."), W("fossil fuels", "الوقود الأحفوري", "Coal, oil and gas, made from ancient plants and animals.", "الفحم والنفط والغاز، تكوّنت من نباتات وحيوانات قديمة."), W("emissions", "انبعاثات", "Gases released into the air.", "غازات تنطلق في الهواء."), W("renewable", "متجدد", "Energy that does not run out, like sun and wind.", "طاقة لا تنفد، مثل الشمس والرياح.")],
  animals: [W("extinct", "منقرض", "When a kind of living thing has disappeared forever.", "عندما يختفي نوع من الكائنات الحية إلى الأبد."), W("habitat", "موطن", "The natural home of an animal or plant.", "البيت الطبيعي لحيوان أو نبات."), W("species", "نوع", "A group of living things of the same kind.", "مجموعة من الكائنات الحية من الصنف نفسه."), W("conservation", "الحفاظ على الطبيعة", "Protecting nature and wildlife.", "حماية الطبيعة والحياة البرية.")],
  forests: [W("deforestation", "إزالة الغابات", "Cutting down forests to use the land for something else.", "قطع الغابات لاستخدام الأرض لشيء آخر."), W("biodiversity", "التنوع البيولوجي", "The variety of all living things in a place.", "تنوع جميع الكائنات الحية في مكان ما."), W("carbon", "الكربون", "A natural element; trees store it as they grow.", "عنصر طبيعي، تخزّنه الأشجار أثناء نموها."), W("mangrove", "أشجار القرم", "Trees that grow in salty water along the coast.", "أشجار تنمو في المياه المالحة على الساحل.")],
  air: [W("pollutant", "ملوِّث", "Something that makes air, water or land dirty.", "شيء يلوّث الهواء أو الماء أو الأرض."), W("exhaust", "عادم", "Smoke and gases that come out of a car engine.", "الدخان والغازات التي تخرج من محرك السيارة."), W("asthma", "الربو", "An illness that makes it hard to breathe.", "مرض يجعل التنفس صعبًا."), W("air quality", "جودة الهواء", "How clean or dirty the air is.", "مدى نظافة الهواء أو تلوثه.")],
  health: [W("balanced diet", "نظام غذائي متوازن", "Eating different kinds of food in the right amounts.", "تناول أنواع مختلفة من الطعام بالكميات المناسبة."), W("processed food", "طعام مصنّع", "Food changed in a factory, often with added sugar, salt or fat.", "طعام تغيّر في مصنع، وغالبًا تُضاف إليه سكريات أو ملح أو دهون."), W("active", "نشيط", "Moving your body, like running, playing or swimming.", "تحريك جسمك، مثل الجري واللعب والسباحة."), W("well-being", "العافية", "Feeling healthy and happy in body and mind.", "الشعور بالصحة والسعادة في الجسم والعقل.")],
  screens: [W("notification", "إشعار", "A message that pops up on a device.", "رسالة تظهر فجأة على الجهاز."), W("addictive", "يسبب الإدمان", "Very hard to stop doing.", "يصعب جدًا التوقف عنه."), W("balance", "توازن", "Having the right amount of different things.", "الحصول على القدر المناسب من أشياء مختلفة."), W("online safety", "السلامة على الإنترنت", "Staying safe and kind when using the internet.", "البقاء آمنًا ولطيفًا عند استخدام الإنترنت.")],
  bullying: [W("bystander", "متفرج", "Someone who sees bullying happen.", "شخص يرى التنمر يحدث."), W("upstander", "مناصر", "Someone who speaks up or gets help when they see bullying.", "شخص يرفع صوته أو يطلب المساعدة عندما يرى التنمر."), W("cyberbullying", "التنمر الإلكتروني", "Bullying that happens online or by phone.", "تنمر يحدث على الإنترنت أو عبر الهاتف."), W("empathy", "التعاطف", "Understanding and sharing how someone else feels.", "فهم مشاعر الآخرين ومشاركتهم إياها.")],
  refugees: [W("refugee", "لاجئ", "A person who had to leave their country to be safe.", "شخص اضطر إلى مغادرة بلده ليبقى آمنًا."), W("displaced", "نازح", "Forced to leave home.", "أُجبر على ترك بيته."), W("asylum", "اللجوء", "Protection given by another country.", "حماية تقدّمها دولة أخرى."), W("host country", "البلد المضيف", "A country that welcomes refugees.", "بلد يستقبل اللاجئين.")],
  inclusion: [W("accessible", "سهل الوصول", "Easy for everyone to reach, enter or use.", "يسهل على الجميع الوصول إليه أو دخوله أو استخدامه."), W("disability", "إعاقة", "A condition that affects how a person moves, senses, learns or communicates.", "حالة تؤثر في طريقة حركة الإنسان أو إحساسه أو تعلمه أو تواصله."), W("barrier", "حاجز", "Something that stops people from taking part.", "شيء يمنع الناس من المشاركة."), W("people of determination", "أصحاب الهمم", "The UAE's name for people with disabilities.", "الاسم الذي تطلقه الإمارات على الأشخاص ذوي الإعاقة.")],
  gender: [W("equality", "المساواة", "Everyone having the same rights and chances.", "حصول الجميع على الحقوق والفرص نفسها."), W("stereotype", "صورة نمطية", "A fixed idea that all people in a group are the same.", "فكرة ثابتة بأن كل أفراد مجموعة ما متشابهون."), W("rights", "الحقوق", "Things every person should be allowed to have or do.", "أشياء يجب أن يُسمح لكل إنسان بامتلاكها أو فعلها."), W("represent", "يمثّل", "To speak or act for a group of people.", "أن يتحدث أو يعمل باسم مجموعة من الناس.")],
  childlabour: [W("labour", "عمل", "Work, especially hard physical work.", "العمل، وخاصة العمل البدني الشاق."), W("hazardous", "خطِر", "Dangerous.", "فيه خطر."), W("exploit", "يستغل", "To treat someone unfairly to get something from them.", "أن تعامل شخصًا بظلم لتحصل منه على شيء."), W("supply chain", "سلسلة التوريد", "All the steps and people it takes to make a product and bring it to the shop.", "كل الخطوات والأشخاص اللازمين لصنع منتج وإيصاله إلى المتجر.")],
  energy: [W("solar", "شمسي", "Using energy from the sun.", "يستخدم الطاقة من الشمس."), W("electricity", "الكهرباء", "Energy that powers lights and machines.", "طاقة تشغّل الأضواء والآلات."), W("efficient", "موفّر", "Doing a job well without wasting energy.", "يؤدي العمل جيدًا دون هدر الطاقة."), W("standby", "وضع الاستعداد", "When a device is off but still plugged in and using a little power.", "عندما يكون الجهاز مطفأ لكنه موصول ويستهلك قليلًا من الكهرباء.")],
  fashion: [W("textile", "منسوجات", "Cloth or fabric.", "القماش."), W("synthetic", "صناعي", "Made by people from chemicals, not from nature.", "مصنوع من مواد كيميائية، لا من الطبيعة."), W("second-hand", "مستعمل", "Owned or used by someone before.", "كان يملكه أو يستخدمه شخص آخر من قبل."), W("upcycle", "إعادة التدوير الإبداعي", "To turn something old into something new and better.", "تحويل شيء قديم إلى شيء جديد وأفضل.")],
  recycling: [W("recycle", "يعيد التدوير", "To turn used materials into new things.", "تحويل المواد المستعملة إلى أشياء جديدة."), W("e-waste", "النفايات الإلكترونية", "Old electronics that are thrown away.", "أجهزة إلكترونية قديمة تُرمى."), W("sort", "يفرز", "To put things into groups.", "أن تضع الأشياء في مجموعات."), W("reduce", "يقلّل", "To use less.", "أن تستخدم أقل.")],
  uaewater: [W("desalination", "تحلية المياه", "Removing salt from seawater to make drinking water.", "إزالة الملح من مياه البحر لإنتاج مياه شرب."), W("desertification", "التصحر", "When dry land loses plants and good soil and becomes like desert.", "عندما تفقد الأرض الجافة نباتاتها وتربتها الجيدة وتصبح مثل الصحراء."), W("groundwater", "المياه الجوفية", "Water stored under the ground.", "مياه مخزّنة تحت الأرض."), W("irrigation", "الري", "Bringing water to plants and crops.", "إيصال الماء إلى النباتات والمحاصيل.")]
};
})();

/* ---------- shared rendering (used by the teacher app and the student journal) ---------- */
TOOLKIT.sections = [
  ["research", "🔎", "Research skills", "مهارات البحث", "4 how-to guides", "4 أدلة إرشادية"],
  ["interview", "🎙️", "Interviews and surveys", "المقابلات والاستطلاعات", "Starters, sheets, letters", "أسئلة ونماذج ورسائل"],
  ["uae", "📍", "UAE connections", "روابط في الإمارات", "Organisations and places", "جهات وأماكن"],
  ["actions", "🚩", "Action ideas", "أفكار للعمل", "5 PYP action types", "5 أنواع من العمل"],
  ["presenting", "🎤", "Presenting", "العرض والتقديم", "Booth, poster, speaking", "الركن والملصق والتحدث"],
  ["glossary", "📖", "Glossary", "المسرد", "Key words in EN and AR", "كلمات مهمة بالعربية والإنجليزية"] ];
TOOLKIT.html = function(sec, L, o){
  o = o || {}; const ar = L === "ar", e = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const t = x => e(x ? (x[L] || x.en) : ""), h = (en, a) => ar ? a : en, T = window.TOOLKIT, I = window.ISSUES || [];
  const issueTitle = id => { const x = I.find(i => i.id === id); return x ? (x.emoji + " " + (x.title[L] || x.title.en)) : id; };
  const chips = (cur, fn, all) => `<div class="tk-chips">${all ? `<button class="${!cur ? "on" : ""}" onclick="${fn}('')">${h("All issues", "كل القضايا")}</button>` : ""}${I.map(x => `<button class="${cur === x.id ? "on" : ""}" onclick="${fn}('${x.id}')">${e(x.emoji)} ${e(x.title[L] || x.title.en)}</button>`).join("")}</div>`;
  if(sec === "research") return T.research.map(g => `<div class="tk-block" id="tk-${g.id}"><h3>${e(g.icon)} ${t(g.title)}</h3><p>${t(g.intro)}</p><ol>${g.steps.map(s => `<li>${t(s)}</li>`).join("")}</ol><div class="tk-ex"><b>${h("Example", "مثال")}</b><p>${t(g.example)}</p></div><div class="tk-check"><b>✅ ${h("Checklist", "قائمة التحقق")}</b>${g.check.map(c => `<p>☐ ${t(c)}</p>`).join("")}</div></div>`).join("");
  if(sec === "interview"){ const K = T.interview;
    return `<div class="tk-block"><h3>💬 ${h("Interview question starters", "بدايات أسئلة المقابلة")}</h3><ul>${K.starters.map(s => `<li>${t(s)}</li>`).join("")}</ul></div>
      <div class="tk-block"><h3>🎙️ ${h("Interview tips", "نصائح للمقابلة")}</h3><ul>${K.tips.map(s => `<li>${t(s)}</li>`).join("")}</ul></div>
      <div class="tk-block"><h3>📋 ${h("Making a survey", "تصميم استطلاع")}</h3><ol>${K.surveyTips.map(s => `<li>${t(s)}</li>`).join("")}</ol></div>
      ${K.templates.map(m => `<div class="tk-block"><h3>✉️ ${t(m.title)}</h3><pre class="tk-letter">${t(m.body)}</pre>${o.letterBtn ? `<button class="${o.btnClass || "btn small ghost"}" onclick="${o.letterBtn}('${m.id}')">${h("✏️ Write this letter", "✏️ اكتب هذه الرسالة")}</button>` : ""}</div>`).join("")}`; }
  if(sec === "uae"){ const id = o.issue; const c = id && T.uae[id];
    return `<p class="tk-hint">${h("Choose an issue to see who works on it in the UAE and places you could visit.", "اختر قضية لترى من يعمل عليها في الإمارات وأماكن يمكنك زيارتها.")}</p>${chips(id, o.onIssue || "tkIssue")}
      ${c ? `<div class="tk-block"><h3>${e(issueTitle(id))}</h3><h4>🏢 ${h("Organisations", "جهات ومؤسسات")}</h4>${c.orgs.map(g => `<div class="tk-org"><b>${t(g.n)}</b><p>${t(g.what)}</p>${g.u ? `<a href="${e(g.u)}" target="_blank" rel="noopener">${e(g.u.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a>` : ""}</div>`).join("")}
        <h4>📍 ${h("Places to visit or ask about", "أماكن للزيارة أو السؤال عنها")}</h4><ul>${c.places.map(p => `<li>${t(p)}</li>`).join("")}</ul>
        <p class="tk-hint">👨‍👩‍👧 ${h("Always contact organisations and plan visits with your teacher or a parent.", "تواصل مع الجهات وخطط للزيارات دائمًا مع معلمك أو أحد والديك.")}</p></div>` : ""}`; }
  if(sec === "actions"){ const id = o.issue;
    return `<p class="tk-hint">${h("The PYP has five types of action. Choose an issue to see ideas that fit it.", "في برنامج السنوات الابتدائية خمسة أنواع من العمل. اختر قضية لترى أفكارًا تناسبها.")}</p>${chips(id, o.onIssue || "tkIssue", true)}
      ${T.actions.map(a => { const ideas = a.ideas.filter(x => !id || x.tags.includes("all") || x.tags.includes(id)); return `<div class="tk-block"><h3>${e(a.icon)} ${t(a.title)}</h3><p class="tk-hint">${t(a.desc)}</p>${ideas.length ? `<ul>${ideas.map(x => `<li>${t(x)}</li>`).join("")}</ul>` : `<p class="tk-hint">${h("No ideas for this issue yet: can your group think of one?", "لا توجد أفكار لهذه القضية بعد: هل تستطيع مجموعتك اقتراح فكرة؟")}</p>`}</div>`; }).join("")}`; }
  if(sec === "presenting") return T.presenting.map(p => `<div class="tk-block"><h3>${e(p.icon)} ${t(p.title)}</h3><ul>${p.tips.map(s => `<li>${t(s)}</li>`).join("")}</ul></div>`).join("");
  if(sec === "glossary"){ const id = o.issue, ids = id ? [id] : I.map(x => x.id);
    return `${chips(id, o.onIssue || "tkIssue", true)}${ids.filter(k => T.glossary[k]).map(k => `<div class="tk-block"><h3>${e(issueTitle(k))}</h3><table class="tk-gl"><tr><th>English</th><th>العربية</th><th>${h("Meaning", "المعنى")}</th></tr>${T.glossary[k].map(w => `<tr><td>${o.onWord ? `<button class="tk-w" onclick="${o.onWord}(${e(JSON.stringify(w.en))},'en')">${e(w.en)}</button>` : `<b>${e(w.en)}</b>`}</td><td dir="rtl">${o.onWord ? `<button class="tk-w" onclick="${o.onWord}(${e(JSON.stringify(w.ar))},'ar')">${e(w.ar)}</button>` : `<b>${e(w.ar)}</b>`}</td><td ${ar ? 'dir="rtl"' : ""}>${e(ar ? w.mAr : w.mEn)}</td></tr>`).join("")}</table></div>`).join("")}`; }
  return "";
};
TOOLKIT.css = `.tk-block{margin:12px 0;padding:14px 16px;border-radius:14px;background:#fff;border:1.5px solid #e3ebf8}.tk-block h3{font-size:17px;margin:0 0 6px;color:#14325c}.tk-block h4{margin:10px 0 4px;color:#2f6fd6}.tk-block ol,.tk-block ul{padding-inline-start:22px;margin:6px 0}.tk-block li{margin:4px 0;line-height:1.5}
  .tk-ex{background:#fff7dc;border-radius:10px;padding:8px 12px;margin-top:8px}.tk-ex p{margin:4px 0 0}.tk-check{background:#eef7f1;border-radius:10px;padding:8px 12px;margin-top:8px}.tk-check p{margin:3px 0}
  .tk-letter{white-space:pre-wrap;font-family:inherit;background:#f5f9ff;border-radius:10px;padding:10px 12px;margin:6px 0;line-height:1.5}
  .tk-hint{color:#6b7a90;font-size:14px;margin:4px 0}.tk-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.tk-chips button{border:1.5px solid #dbe6f7;background:#fff;border-radius:999px;padding:5px 11px;font-weight:700;font-size:13px;font-family:inherit;cursor:pointer;color:#14325c}.tk-chips button.on{background:#fff1c2;border-color:#f5b921}
  .tk-org{border-top:1px dashed #dbe6f7;padding:8px 0}.tk-org p{margin:2px 0}.tk-org a{font-size:13px}
  .tk-gl{width:100%;border-collapse:collapse}.tk-gl th,.tk-gl td{border-bottom:1px solid #e3ebf8;padding:6px 8px;text-align:start;vertical-align:top;font-size:14px}.tk-gl th{color:#6b7a90;font-size:12px}
  .tk-w{border:none;background:#eef4ff;border-radius:8px;padding:3px 8px;font-weight:800;font-family:inherit;cursor:pointer;color:#14325c}
  .tk-secs{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px}.tk-sec{border-radius:16px;padding:14px;text-align:start;border:none;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;gap:4px}.tk-sec span{font-size:26px}.tk-sec b{font-size:16px}.tk-sec small{font-size:13px;opacity:.85}
  .tk-sec.g{background:#e1f5ee;color:#085041}.tk-sec.a{background:#faeeda;color:#633806}.tk-sec.on{outline:3px solid #f5b921}`;
