/* IB learner profile: teacher guide content for WonderNest (English and Arabic).
   Adds to lp.js: meaning for teachers, misconceptions, ATL links, looks like / sounds like,
   sentence starters, a scenario, feedback phrases, more books and a reflection question. */
window.LP_ATL = {
  thinking: { en: "Thinking skills", ar: "مهارات التفكير", ic: "🧠" },
  research: { en: "Research skills", ar: "مهارات البحث", ic: "🔎" },
  communication: { en: "Communication skills", ar: "مهارات التواصل", ic: "💬" },
  social: { en: "Social skills", ar: "المهارات الاجتماعية", ic: "🤝" },
  self: { en: "Self-management skills", ar: "مهارات الإدارة الذاتية", ic: "🧭" }
};
window.LP_GUIDE = {
  "Inquirers": {
    adult: { en: "Inquirers are curious about the world. They ask good questions, find ways to investigate, and enjoy learning on their own and with others.", ar: "الباحثون فضوليون تجاه العالم. يطرحون أسئلة جيدة، ويجدون طرقًا للبحث والاستقصاء، ويستمتعون بالتعلم بمفردهم ومع الآخرين." },
    myth: { en: "Being an inquirer is not just asking lots of questions. It means following a question through: finding out, testing and sharing what you learn.", ar: "أن تكون باحثًا لا يعني فقط طرح أسئلة كثيرة، بل متابعة السؤال حتى النهاية: البحث والتجربة ومشاركة ما تعلمته." },
    atl: ["research", "thinking"], related: ["Thinkers", "Knowledgeable"],
    looks: { en: ["Children look closely, touch, test and collect things", "Questions are written on a wonder wall and come back later", "Children use books, people and the internet to find answers"], ar: ["الأطفال ينظرون بتمعّن ويلمسون ويجرّبون ويجمعون الأشياء", "الأسئلة تُكتب على جدار التساؤلات ونعود إليها لاحقًا", "الأطفال يستخدمون الكتب والأشخاص والإنترنت للبحث عن الإجابات"] },
    sounds: { en: ["I wonder why…", "How could we find out?", "What would happen if…?"], ar: ["أتساءل لماذا…", "كيف يمكننا أن نعرف؟", "ماذا سيحدث لو…؟"] },
    starters: { en: ["I noticed… so I wonder…", "One way to find out is…", "I found out that… from…"], ar: ["لاحظتُ… لذلك أتساءل…", "إحدى طرق المعرفة هي…", "اكتشفتُ أن… من…"] },
    scenario: { en: "Your class finds a bird's nest on the playground. Nobody knows which bird made it. What do you do?", ar: "وجد صفكم عش طائر في الساحة، ولا أحد يعرف أي طائر بناه. ماذا تفعلون؟" },
    feedback: { en: ["Your question helped the whole class think more deeply.", "You did not give up when the first answer was not there. You kept looking."], ar: ["سؤالك ساعد الصف كله على التفكير بعمق أكبر.", "لم تستسلم عندما لم تجد الإجابة أول مرة، بل واصلت البحث."] },
    books: ["Ask Me – Bernard Waber", "If You Find a Rock – Peggy Christian"],
    reflect: { en: "What is one question I followed all the way to an answer this week?", ar: "ما السؤال الذي تابعته حتى وجدت إجابته هذا الأسبوع؟" }
  },
  "Knowledgeable": {
    adult: { en: "Knowledgeable learners build understanding across subjects. They explore ideas and issues that matter locally and globally, and use what they know in new situations.", ar: "المتعلمون المطّلعون يبنون فهمًا عبر المواد المختلفة. يستكشفون أفكارًا وقضايا مهمة محليًا وعالميًا، ويستخدمون ما يعرفونه في مواقف جديدة." },
    myth: { en: "Being knowledgeable is not about knowing every answer or being 'the smart one'. It is about understanding ideas well enough to use and explain them.", ar: "أن تكون مطّلعًا لا يعني أن تعرف كل الإجابات أو أن تكون «الأذكى»، بل أن تفهم الأفكار جيدًا بما يكفي لتستخدمها وتشرحها." },
    atl: ["research", "thinking"], related: ["Inquirers", "Communicators"],
    looks: { en: ["Children connect what they learn in one subject to another", "Children teach a friend something new", "Learning is shown on maps, timelines and models"], ar: ["الأطفال يربطون ما يتعلمونه في مادة بمادة أخرى", "الأطفال يعلّمون صديقًا شيئًا جديدًا", "التعلم يظهر في الخرائط والخطوط الزمنية والنماذج"] },
    sounds: { en: ["This connects to…", "Did you know that…?", "In another country, people…"], ar: ["هذا يرتبط بـ…", "هل تعلم أن…؟", "في بلد آخر، الناس…"] },
    starters: { en: ["I already knew… and now I know…", "This is like… because…", "An example of this is…"], ar: ["كنت أعرف… والآن أعرف…", "هذا يشبه… لأن…", "مثال على ذلك هو…"] },
    scenario: { en: "A younger class asks you why we should not waste water. How will you explain it so they really understand?", ar: "سألكم صف أصغر: لماذا يجب ألا نهدر الماء؟ كيف ستشرحون ذلك ليفهموا حقًا؟" },
    feedback: { en: ["You used what you learned in maths to solve a science problem. That is real understanding.", "You explained it in your own words, so I know you understand it."], ar: ["استخدمت ما تعلمته في الرياضيات لحل مسألة في العلوم، وهذا هو الفهم الحقيقي.", "شرحت الفكرة بكلماتك الخاصة، لذلك أعرف أنك فهمتها."] },
    books: ["The Boy Who Harnessed the Wind (picture book) – William Kamkwamba and Bryan Mealer", "Me… Jane – Patrick McDonnell"],
    reflect: { en: "What did I learn this week that I could teach to someone else?", ar: "ما الذي تعلمته هذا الأسبوع ويمكنني أن أعلّمه لشخص آخر؟" }
  },
  "Thinkers": {
    adult: { en: "Thinkers use critical and creative thinking to understand and solve problems. They make reasoned, ethical decisions and look at problems from more than one angle.", ar: "المفكرون يستخدمون التفكير الناقد والإبداعي لفهم المشكلات وحلها. يتخذون قرارات مدروسة وأخلاقية، وينظرون إلى المشكلة من أكثر من زاوية." },
    myth: { en: "Being a thinker is not about being fast. Good thinkers slow down, check their ideas and are happy to change their mind.", ar: "أن تكون مفكرًا لا يعني أن تكون سريعًا. المفكر الجيد يتمهّل، ويتحقق من أفكاره، ويسعد بتغيير رأيه." },
    atl: ["thinking", "self"], related: ["Reflective", "Risk-takers"],
    looks: { en: ["Children plan before they start and try more than one solution", "Children sort, compare and explain their reasons", "Mistakes are used to improve the next try"], ar: ["الأطفال يخططون قبل البدء ويجرّبون أكثر من حل", "الأطفال يصنّفون ويقارنون ويشرحون أسبابهم", "الأخطاء تُستخدم لتحسين المحاولة التالية"] },
    sounds: { en: ["I think… because…", "Another way could be…", "How do we know that is true?"], ar: ["أعتقد… لأن…", "طريقة أخرى قد تكون…", "كيف نعرف أن هذا صحيح؟"] },
    starters: { en: ["My reason is…", "If… then…", "I changed my mind because…"], ar: ["سببي هو…", "إذا… فإن…", "غيّرتُ رأيي لأن…"] },
    scenario: { en: "Your group has only one box of materials to build a bridge for a toy car. Everyone has a different idea. How do you decide?", ar: "لدى مجموعتكم صندوق مواد واحد فقط لبناء جسر لسيارة لعبة، ولكل واحد فكرة مختلفة. كيف تقررون؟" },
    feedback: { en: ["You gave a reason for your answer. That makes your thinking easy to follow.", "You tried a second way when the first did not work. That is flexible thinking."], ar: ["أعطيت سببًا لإجابتك، وهذا يجعل تفكيرك سهل الفهم.", "جرّبت طريقة ثانية عندما لم تنجح الأولى، وهذا تفكير مرن."] },
    books: ["Not a Box – Antoinette Portis", "The Most Magnificent Thing – Ashley Spires"],
    reflect: { en: "When did I change my mind this week, and what made me change it?", ar: "متى غيّرت رأيي هذا الأسبوع، وما الذي جعلني أغيّره؟" }
  },
  "Communicators": {
    adult: { en: "Communicators express themselves confidently and creatively in more than one language and in many ways. They listen carefully to others and work well together.", ar: "المتواصلون يعبّرون عن أنفسهم بثقة وإبداع بأكثر من لغة وبطرق متعددة. يستمعون باهتمام إلى الآخرين ويعملون معهم بشكل جيد." },
    myth: { en: "Being a communicator is not only about talking. Listening, drawing, writing, gestures and silence at the right time are all communication.", ar: "أن تكون متواصلًا لا يعني الكلام فقط. الاستماع والرسم والكتابة والإشارات والصمت في الوقت المناسب كلها تواصل." },
    atl: ["communication", "social"], related: ["Caring", "Open-minded"],
    looks: { en: ["Children take turns and look at the speaker", "Ideas are shared in pictures, writing, drama and home languages", "Children check that others have understood"], ar: ["الأطفال يتبادلون الأدوار وينظرون إلى المتحدث", "الأفكار تُشارك بالرسم والكتابة والتمثيل ولغات البيت", "الأطفال يتأكدون أن الآخرين فهموا"] },
    sounds: { en: ["Can you say more about that?", "What I heard you say is…", "I agree with… and I want to add…"], ar: ["هل يمكنك أن تقول المزيد عن ذلك؟", "ما سمعتك تقوله هو…", "أتفق مع… وأريد أن أضيف…"] },
    starters: { en: ["I would like to share…", "Could you explain what you mean by…?", "I see it differently because…"], ar: ["أود أن أشارك…", "هل يمكنك أن توضح ما تقصده بـ…؟", "أرى الأمر بشكل مختلف لأن…"] },
    scenario: { en: "A new student joins your class and speaks a different language from most children. How can you help them feel part of the group?", ar: "انضم طالب جديد إلى صفكم ويتحدث لغة مختلفة عن معظم الأطفال. كيف تساعدونه ليشعر أنه جزء من المجموعة؟" },
    feedback: { en: ["You listened to the whole idea before you answered. Your partner felt heard.", "You used a drawing to explain. That helped everyone understand."], ar: ["استمعت إلى الفكرة كاملة قبل أن تجيب، فشعر زميلك أنك تسمعه.", "استخدمت رسمًا لتشرح، وهذا ساعد الجميع على الفهم."] },
    books: ["Say Something! – Peter H. Reynolds", "The Rabbit Listened – Cori Doerrfeld"],
    reflect: { en: "When did I really listen to someone this week? What did I learn from them?", ar: "متى استمعت حقًا لشخص ما هذا الأسبوع؟ ماذا تعلمت منه؟" }
  },
  "Principled": {
    adult: { en: "Principled learners act with honesty and fairness and respect the dignity and rights of people everywhere. They take responsibility for their actions and what follows from them.", ar: "المتعلمون المبدئيون يتصرفون بصدق وعدل، ويحترمون كرامة الناس وحقوقهم في كل مكان. ويتحملون مسؤولية أفعالهم ونتائجها." },
    myth: { en: "Being principled is not about never making a mistake. It is about owning up, putting it right and being fair even when nobody is watching.", ar: "أن تكون مبدئيًا لا يعني ألا تخطئ أبدًا، بل أن تعترف بالخطأ وتصلحه، وأن تكون عادلًا حتى عندما لا يراك أحد." },
    atl: ["self", "social"], related: ["Caring", "Reflective"],
    looks: { en: ["Children tell the truth, even when it is hard", "Turns and resources are shared fairly", "Children keep the class agreements without being reminded"], ar: ["الأطفال يقولون الحقيقة حتى عندما يكون ذلك صعبًا", "الأدوار والأدوات تُتقاسم بعدل", "الأطفال يلتزمون باتفاقيات الصف دون تذكير"] },
    sounds: { en: ["That's not fair to…", "It was me. I'm sorry, I will fix it.", "Let's make sure everyone gets a turn."], ar: ["هذا ليس عدلًا مع…", "أنا من فعل ذلك. آسف، سأصلحه.", "لنتأكد أن الجميع يأخذ دوره."] },
    starters: { en: ["The fair thing to do is…", "I take responsibility for…", "I will keep my promise by…"], ar: ["التصرف العادل هو…", "أتحمل مسؤولية…", "سأفي بوعدي عن طريق…"] },
    scenario: { en: "You find a 50 dirham note under a table in the library. Nobody saw you pick it up. What do you do, and why?", ar: "وجدت ورقة نقدية بخمسين درهمًا تحت طاولة في المكتبة، ولم يرك أحد تلتقطها. ماذا تفعل، ولماذا؟" },
    feedback: { en: ["You told the truth even though it was hard. That builds trust.", "You noticed someone was left out and made it fair."], ar: ["قلت الحقيقة رغم صعوبتها، وهذا يبني الثقة.", "لاحظت أن أحدًا استُبعد فجعلت الأمر عادلًا."] },
    books: ["A Bike Like Sergio's – Maribeth Boelts", "Ruby the Copycat – Peggy Rathmann"],
    reflect: { en: "When did I do the right thing this week, even when it was not easy?", ar: "متى فعلت الصواب هذا الأسبوع حتى عندما لم يكن سهلًا؟" }
  },
  "Open-minded": {
    adult: { en: "Open-minded learners value their own cultures and histories and are open to the perspectives, values and traditions of others. They look for different points of view and are willing to grow from them.", ar: "المتعلمون المنفتحون يقدّرون ثقافاتهم وتاريخهم، ومنفتحون على وجهات نظر الآخرين وقيمهم وتقاليدهم. يبحثون عن آراء مختلفة ومستعدون للتعلم منها." },
    myth: { en: "Being open-minded does not mean agreeing with everyone. It means listening fairly and thinking about other views before you decide.", ar: "أن تكون منفتح العقل لا يعني أن توافق الجميع، بل أن تستمع بإنصاف وتفكر في الآراء الأخرى قبل أن تقرر." },
    atl: ["social", "thinking"], related: ["Communicators", "Caring"],
    looks: { en: ["Children try food, games and stories from other cultures", "Children work happily with different partners", "Children ask about other views before deciding"], ar: ["الأطفال يجرّبون أطعمة وألعابًا وقصصًا من ثقافات أخرى", "الأطفال يعملون بسعادة مع زملاء مختلفين", "الأطفال يسألون عن الآراء الأخرى قبل أن يقرروا"] },
    sounds: { en: ["I never thought of it that way.", "In my family we… What about yours?", "Why do you think that?"], ar: ["لم أفكر في الأمر بهذه الطريقة من قبل.", "في عائلتي نحن… وماذا عن عائلتك؟", "لماذا تعتقد ذلك؟"] },
    starters: { en: ["Another point of view is…", "I used to think… but now…", "Someone from… might feel…"], ar: ["وجهة نظر أخرى هي…", "كنت أعتقد… لكن الآن…", "شخص من… قد يشعر…"] },
    scenario: { en: "Your friend celebrates a festival you have never heard of. Other children laugh at the food in their lunchbox. What do you say and do?", ar: "صديقك يحتفل بعيد لم تسمع به من قبل، وبعض الأطفال يضحكون على الطعام في علبة غدائه. ماذا تقول وماذا تفعل؟" },
    feedback: { en: ["You asked why your friend thought differently instead of arguing.", "You chose a new partner and learned something from them."], ar: ["سألت صديقك لماذا يفكر بشكل مختلف بدل أن تجادله.", "اخترت زميلًا جديدًا وتعلمت منه شيئًا."] },
    books: ["The Name Jar – Yangsook Choi", "Last Stop on Market Street – Matt de la Peña"],
    reflect: { en: "What did I learn this week from someone who thinks or lives differently from me?", ar: "ماذا تعلمت هذا الأسبوع من شخص يفكر أو يعيش بطريقة مختلفة عني؟" }
  },
  "Caring": {
    adult: { en: "Caring learners show empathy, compassion and respect. They want to make a positive difference in the lives of others and in the world around them.", ar: "المتعلمون المهتمون بالآخرين يُظهرون التعاطف والرحمة والاحترام. يريدون أن يُحدثوا فرقًا إيجابيًا في حياة الآخرين والعالم من حولهم." },
    myth: { en: "Being caring is not only being nice to friends. It includes people we do not know, animals and the environment, and caring for ourselves too.", ar: "الاهتمام بالآخرين لا يعني اللطف مع الأصدقاء فقط، بل يشمل أشخاصًا لا نعرفهم، والحيوانات، والبيئة، والاهتمام بأنفسنا أيضًا." },
    atl: ["social", "self"], related: ["Principled", "Open-minded"],
    looks: { en: ["Children notice when someone is sad or alone and help", "The class looks after plants, animals and shared spaces", "Children take small actions to help their community"], ar: ["الأطفال يلاحظون عندما يكون أحد حزينًا أو وحيدًا ويساعدونه", "الصف يعتني بالنباتات والحيوانات والأماكن المشتركة", "الأطفال يقومون بأفعال صغيرة لمساعدة مجتمعهم"] },
    sounds: { en: ["Are you OK?", "Do you want to play with us?", "How can I help?"], ar: ["هل أنت بخير؟", "هل تريد أن تلعب معنا؟", "كيف يمكنني أن أساعد؟"] },
    starters: { en: ["I noticed you seemed…", "I can help by…", "I think they might feel… because…"], ar: ["لاحظتُ أنك تبدو…", "يمكنني أن أساعد عن طريق…", "أعتقد أنهم قد يشعرون بـ… لأن…"] },
    scenario: { en: "A child in another class sits alone at break every day. What could you and your friends do?", ar: "طفل في صف آخر يجلس وحيدًا في الاستراحة كل يوم. ماذا يمكنك أنت وأصدقاؤك أن تفعلوا؟" },
    feedback: { en: ["You noticed how your friend was feeling and did something about it.", "You looked after our classroom without being asked. That is caring for everyone."], ar: ["لاحظت شعور صديقك وفعلت شيئًا لمساعدته.", "اعتنيت بصفنا دون أن يطلب منك أحد، وهذا اهتمام بالجميع."] },
    books: ["Have You Filled a Bucket Today? – Carol McCloud", "The Invisible Boy – Trudy Ludwig"],
    reflect: { en: "How did I make a difference for someone this week?", ar: "كيف أحدثت فرقًا لشخص ما هذا الأسبوع؟" }
  },
  "Risk-takers": {
    adult: { en: "Risk-takers approach uncertainty with forethought and determination. They try new things, explore new ideas and stay resilient when things are hard.", ar: "المقدامون يواجهون المواقف غير المؤكدة بتفكير مسبق وعزيمة. يجرّبون أشياء جديدة، ويستكشفون أفكارًا جديدة، ويصمدون عندما تصعب الأمور." },
    myth: { en: "Being a risk-taker does not mean doing dangerous things. It means being brave enough to try, to share an idea or to make a mistake, after thinking it through.", ar: "أن تكون مقدامًا لا يعني القيام بأشياء خطيرة، بل أن تكون شجاعًا لتجرّب أو تشارك فكرة أو تخطئ، بعد أن تفكر في الأمر جيدًا." },
    atl: ["self", "thinking"], related: ["Thinkers", "Reflective"],
    looks: { en: ["Children put their hand up even when they are not sure", "Children choose a challenge, not only the easy task", "Mistakes are celebrated as part of learning"], ar: ["الأطفال يرفعون أيديهم حتى عندما لا يكونون متأكدين", "الأطفال يختارون التحدي وليس المهمة السهلة فقط", "الأخطاء يُحتفى بها كجزء من التعلم"] },
    sounds: { en: ["I'm not sure, but I'll try.", "Mistakes help me learn.", "Can I try the harder one?"], ar: ["لستُ متأكدًا، لكنني سأحاول.", "الأخطاء تساعدني على التعلم.", "هل يمكنني أن أجرّب المهمة الأصعب؟"] },
    starters: { en: ["Something new I tried was…", "I felt nervous, but…", "Next time I will be brave and…"], ar: ["شيء جديد جرّبته هو…", "شعرت بالتوتر، لكن…", "في المرة القادمة سأكون شجاعًا و…"] },
    scenario: { en: "Your teacher asks for a volunteer to read your class poem in assembly. You feel nervous. What could help you decide to try?", ar: "طلبت معلمتكم متطوعًا لقراءة قصيدة الصف في الطابور الصباحي، وأنت تشعر بالتوتر. ما الذي قد يساعدك لتقرر أن تحاول؟" },
    feedback: { en: ["You tried even though you were not sure. That is how we learn new things.", "You chose the challenge. Look how much you grew."], ar: ["حاولت رغم أنك لم تكن متأكدًا، وهكذا نتعلم أشياء جديدة.", "اخترت التحدي، انظر كم تقدّمت."] },
    books: ["Beautiful Oops! – Barney Saltzberg", "After the Fall – Dan Santat"],
    reflect: { en: "What was something brave I tried this week? What happened?", ar: "ما الشيء الشجاع الذي جرّبته هذا الأسبوع؟ ماذا حدث؟" }
  },
  "Balanced": {
    adult: { en: "Balanced learners understand that mind, body and feelings all matter for wellbeing, for themselves and for others. They know they depend on other people and on the world they live in.", ar: "المتعلمون المتوازنون يدركون أن العقل والجسد والمشاعر كلها مهمة لرفاهيتهم ورفاهية الآخرين. ويعرفون أنهم يعتمدون على الآخرين وعلى العالم الذي يعيشون فيه." },
    myth: { en: "Being balanced does not mean being calm all the time. It means noticing what you need (rest, play, help, food, quiet) and knowing what to do about it.", ar: "أن تكون متوازنًا لا يعني أن تكون هادئًا طوال الوقت، بل أن تلاحظ ما تحتاجه (راحة، لعب، مساعدة، طعام، هدوء) وتعرف ماذا تفعل." },
    atl: ["self", "social"], related: ["Reflective", "Caring"],
    looks: { en: ["Children name their feelings and use a calm-down strategy", "The day mixes thinking, moving, creating and resting", "Children make healthy choices at snack and play time"], ar: ["الأطفال يسمّون مشاعرهم ويستخدمون طريقة للتهدئة", "اليوم يجمع بين التفكير والحركة والإبداع والراحة", "الأطفال يختارون خيارات صحية وقت الوجبة واللعب"] },
    sounds: { en: ["I feel… so I need…", "Let's take a breath first.", "I've done a lot of sitting. Can we move?"], ar: ["أشعر بـ… لذلك أحتاج…", "لنأخذ نفسًا عميقًا أولًا.", "جلست طويلًا، هل يمكننا أن نتحرك؟"] },
    starters: { en: ["Today my mind/body/feelings…", "Something that helps me calm down is…", "To stay healthy I…"], ar: ["اليوم عقلي/جسدي/مشاعري…", "شيء يساعدني على الهدوء هو…", "لأبقى بصحة جيدة أنا…"] },
    scenario: { en: "You have a test tomorrow, a football match and a family visit tonight. How do you plan your evening so you feel ready?", ar: "لديك اختبار غدًا، ومباراة كرة قدم، وزيارة عائلية الليلة. كيف تخطط لمسائك لتشعر أنك مستعد؟" },
    feedback: { en: ["You noticed you were getting upset and took a break. That was a smart choice.", "You balanced work and play really well today."], ar: ["لاحظت أنك بدأت تنزعج فأخذت استراحة، وكان ذلك خيارًا ذكيًا.", "وازنت بين العمل واللعب بشكل رائع اليوم."] },
    books: ["Ruby's Worry – Tom Percival", "Grumpy Monkey – Suzanne Lang"],
    reflect: { en: "What helped me feel calm, healthy and happy this week?", ar: "ما الذي ساعدني على الشعور بالهدوء والصحة والسعادة هذا الأسبوع؟" }
  },
  "Reflective": {
    adult: { en: "Reflective learners think carefully about the world and their own ideas and experiences. They understand their strengths and the areas they are working on, and use this to plan their learning.", ar: "المتعلمون المتأملون يفكرون بعناية في العالم وفي أفكارهم وتجاربهم. يعرفون نقاط قوتهم والجوانب التي يعملون على تطويرها، ويستخدمون ذلك للتخطيط لتعلمهم." },
    myth: { en: "Being reflective is not only thinking about what went wrong. It is noticing what went well, why, and what to do next, and then doing it.", ar: "أن تكون متأملًا لا يعني التفكير فيما حدث بشكل خاطئ فقط، بل ملاحظة ما نجح ولماذا، وما الخطوة التالية، ثم القيام بها." },
    atl: ["self", "thinking"], related: ["Thinkers", "Balanced"],
    looks: { en: ["Children look back at their work and choose one thing to improve", "Learning journals and portfolios are used every week", "Children set small goals and check them later"], ar: ["الأطفال ينظرون إلى أعمالهم ويختارون شيئًا واحدًا لتحسينه", "دفاتر التعلم وملفات الإنجاز تُستخدم كل أسبوع", "الأطفال يضعون أهدافًا صغيرة ويراجعونها لاحقًا"] },
    sounds: { en: ["Next time I will…", "This was tricky because…", "I'm proud of… because…"], ar: ["في المرة القادمة سأ…", "كان هذا صعبًا لأن…", "أنا فخور بـ… لأن…"] },
    starters: { en: ["What went well was…", "Something I would change is…", "My next step is…"], ar: ["ما نجح هو…", "شيء سأغيّره هو…", "خطوتي التالية هي…"] },
    scenario: { en: "Your group's model fell apart just before you shared it with the class. What do you talk about together afterwards?", ar: "انهار نموذج مجموعتكم قبل أن تعرضوه على الصف بقليل. عمّ تتحدثون معًا بعد ذلك؟" },
    feedback: { en: ["You noticed exactly what to change and you tried it. That is how you grow.", "You used my feedback in your next piece of work."], ar: ["لاحظت بالضبط ما يجب تغييره وجرّبته، وهكذا تتطور.", "استخدمت ملاحظاتي في عملك التالي."] },
    books: ["Ish – Peter H. Reynolds", "The Girl Who Never Made Mistakes – Mark Pett and Gary Rubinstein"],
    reflect: { en: "What am I proud of this week, and what is my next step?", ar: "بماذا أفتخر هذا الأسبوع، وما خطوتي التالية؟" }
  }
};
/* a five-day plan built from each attribute's own routine, book, question and scenario */
window.LP_WEEK = [
  { d: { en: "Monday", ar: "الاثنين" }, t: { en: "Meet it", ar: "تعرّف عليه" }, ic: "👋", how: { en: "Share the child-friendly meaning. Children say what it looks like and sounds like. Start a class anchor chart.", ar: "شاركوا المعنى المبسّط. يقول الأطفال كيف يبدو وكيف يُسمع. ابدؤوا لوحة صفية للصفة." } },
  { d: { en: "Tuesday", ar: "الثلاثاء" }, t: { en: "Think about it", ar: "فكّر فيه" }, ic: "🧠", how: { en: "Run the thinking routine. Add children's ideas to the anchor chart.", ar: "طبّقوا روتين التفكير. أضيفوا أفكار الأطفال إلى اللوحة." } },
  { d: { en: "Wednesday", ar: "الأربعاء" }, t: { en: "Read about it", ar: "اقرأ عنه" }, ic: "📚", how: { en: "Read the picture book. Use the discussion question. Who showed the attribute, and how?", ar: "اقرؤوا القصة المصورة واستخدموا سؤال النقاش. من أظهر الصفة، وكيف؟" } },
  { d: { en: "Thursday", ar: "الخميس" }, t: { en: "Live it", ar: "عِشه" }, ic: "🎭", how: { en: "Act out the scenario in small groups. Groups show two different choices and talk about which is better.", ar: "مثّلوا الموقف في مجموعات صغيرة. تعرض كل مجموعة خيارين مختلفين ويتناقشون أيهما أفضل." } },
  { d: { en: "Friday", ar: "الجمعة" }, t: { en: "Reflect on it", ar: "تأمّل فيه" }, ic: "🌱", how: { en: "Children self-assess and share one example from the week. Send the parent message home.", ar: "يقيّم الأطفال أنفسهم ويشاركون مثالًا من الأسبوع. أرسلوا رسالة أولياء الأمور إلى البيت." } }
];
window.LP_SCALE = [
  { ic: "🌱", en: "I'm starting", ar: "أبدأ", d: { en: "I can show it with help or a reminder.", ar: "أستطيع أن أظهرها بمساعدة أو تذكير." } },
  { ic: "🌿", en: "I'm growing", ar: "أنمو", d: { en: "I show it sometimes, on my own.", ar: "أظهرها أحيانًا بمفردي." } },
  { ic: "🌳", en: "I do it often", ar: "أفعلها كثيرًا", d: { en: "I show it often, and I help others to show it too.", ar: "أظهرها كثيرًا وأساعد الآخرين على إظهارها." } }
];
