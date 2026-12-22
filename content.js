/* =====================================================================
   TALKING CELLS — CONTENT FILE
   ---------------------------------------------------------------------
   This is the ONLY file you edit to add or change content.
   Copy a block, paste it below the last one, change the text, save.
   Keep every comma and quotation mark where it is.

   Levels:  "a2b1"  = A2-B1,   "b1b2" = B1-B2,   "b2c1" = B2-C1
   Topics:  "neuroscience", "plants", "animals", "microbiology"
   Text that has two languages is written like  { en: "English", ru: "Русский" }
   ===================================================================== */

window.SITE = {
  telegramUrl: "https://t.me/talking_cells",
  email: "shartakov3105@gmail.com",

  /* ------------------------------ LEVELS ------------------------------ */
  levels: [
    { id: "a2b1", label: "A2–B1", name: { en: "Easy", ru: "Лёгкий" }, blurb: { en: "Short sentences and everyday words. A good start.", ru: "Короткие предложения и привычные слова. Хорошее начало." } },
    { id: "b1b2", label: "B1–B2", name: { en: "Medium", ru: "Средний" }, blurb: { en: "Longer ideas, more topic words, natural speed.", ru: "Идеи подлиннее, больше тематических слов, естественный темп." } },
    { id: "b2c1", label: "B2–C1", name: { en: "Advanced", ru: "Продвинутый" }, blurb: { en: "Complex arguments, scientific detail, rich vocabulary.", ru: "Сложные рассуждения, научные детали, богатый словарь." } }
  ],

  /* ------------------------------ TOPICS ------------------------------ */
  /* art: neuro, vessels, dna, micro, tree, flow, cells, waves, bloom */
  topics: [
    { id: "neuroscience", name: { en: "Neuroscience", ru: "Нейробиология" }, art: "neuro", seed: 7, image: "",
      blurb: { en: "The brain, curiosity, memory and why the mind does what it does.", ru: "Мозг, любопытство, память и почему психика ведёт себя так, как ведёт." } },
    { id: "plants", name: { en: "Flowers & plants", ru: "Цветы и растения" }, art: "bloom", seed: 5, image: "",
      blurb: { en: "How plants communicate, feed, and change with the seasons.", ru: "Как растения общаются, питаются и меняются вместе с сезонами." } },
    { id: "animals", name: { en: "Animals", ru: "Животные" }, art: "flow", seed: 6, image: "",
      blurb: { en: "Strange senses, clever minds and surprising ways to survive.", ru: "Необычные чувства, умные головы и неожиданные способы выживать." } },
    { id: "microbiology", name: { en: "Microbiology", ru: "Микробиология" }, art: "micro", seed: 9, image: "",
      blurb: { en: "The invisible world of bacteria, from your breakfast to hospitals.", ru: "Невидимый мир бактерий: от вашего завтрака до больниц." } }
  ],

  /* ----------------------------- EPISODES ----------------------------- */
  /* audio: link to the .mp3 file. glossary rows: [word, Russian, simple English meaning]
     quiz types: listen, mcq, tf, vocab, gap, summary, think
       mcq / listen / vocab / gap / summary -> options: [...], answer: number of the right option (first = 0)
       tf    -> answer: true or false
       think -> q, hint (not scored)
     vocabQuiz: how many vocabulary questions to add automatically from the glossary */
  episodes: [
    {
      id: "skin-and-stress", level: "a2b1", topic: "neuroscience", art: "cells", seed: 12, image: "",
      audio: "https://startling-wisp-f61391.netlify.app/skin%20and%20stress.mp3",
      title: "Skin and stress: why pimples show up before big days",
      description: {
        en: "Why do pimples and breakouts appear right before important events, exams or hard weeks? In this episode we explain how the brain and the skin are connected, what role stress hormones play, and why skin heals more slowly when you are overloaded. We also talk about everyday habits (lack of sleep, touching or squeezing your face, a broken routine) that turn a normal stressful period into a vicious circle. Simple language, a little irony, no heavy medical terms and no promises of \u201cmiracle products\u201d.",
        ru: "Почему прыщи и высыпания появляются прямо перед важными событиями, экзаменами или тяжёлыми неделями? В этом эпизоде мы разбираем, как мозг и кожа связаны между собой, какую роль играют гормоны стресса и почему при перегрузке замедляется восстановление кожи. Отдельно обсуждаем бытовые привычки (недосып, привычку трогать или выдавливать лицо и сбой режима), которые превращают обычный период напряжения в замкнутый круг. Всё объясняем понятным языком с лёгкой иронией, без тяжёлых медицинских терминов и обещаний «чудо-средств»."
      },
      glossary: [
        ["stress", "стресс", "the feeling of pressure when life is difficult"],
        ["cortisol", "кортизол", "the best-known stress hormone"],
        ["hormone", "гормон", "a chemical messenger in the body"],
        ["oil glands", "сальные железы", "tiny parts of the skin that make oil"],
        ["pore", "пора", "a tiny opening in the skin"],
        ["pimple", "прыщ", "a small red bump on the skin"],
        ["breakout", "высыпание", "many pimples that appear at the same time"],
        ["inflammation", "воспаление, отёк", "redness and swelling in the body"],
        ["skin barrier", "защитный барьер кожи", "the outer layer that keeps water in and bad things out"],
        ["heal", "заживать, восстанавливаться", "to become healthy again after a problem"],
        ["squeeze", "выдавливать", "to press something hard"],
        ["stress loop", "замкнутый круг стресса", "a repeating cycle where stress makes the problem worse"],
        ["overthinking", "накручивание, застревание в мыслях", "thinking too much about something"],
        ["blood-sugar spike", "скачок сахара в крови", "a quick, big rise of sugar in the blood"]
      ],
      quiz: [
        { type: "listen", q: "Which stress hormone does the episode call \u201cthe most famous one\u201d?", options: ["Cortisol", "Insulin", "Melatonin", "Calcium"], answer: 0,
          explain: "The host says that the most famous stress hormone is cortisol. It gives you extra energy when you feel danger or pressure." },
        { type: "mcq", q: "How can stress change your skin, according to the episode?", options: ["Your body can make more oil than usual", "Your skin stops making oil completely", "Your skin becomes thicker in one night", "Your pores disappear"], answer: 0,
          explain: "Oil glands can \u201chear\u201d stress signals from the nervous system, so the body can make more oil." },
        { type: "mcq", q: "How does a pimple form in the episode?", options: ["Extra oil and dead skin cells block a pore, and bacteria grow inside", "Dirty water enters the skin", "The skin gets too much sun", "Hair grows under the skin"], answer: 0,
          explain: "A blocked pore plus bacteria gives you a pimple. A little swelling makes it more visible." },
        { type: "tf", q: "The episode says that stress can slow down how fast the skin heals.", answer: true,
          explain: "Studies, including research with students in exam weeks, show that high stress can slow healing." },
        { type: "mcq", q: "What is the skin barrier compared to?", options: ["A brick wall", "A glass window", "A rubber glove", "A paper towel"], answer: 0,
          explain: "The skin barrier is like a brick wall: it keeps good water inside and bad things outside. Long stress can make it weaker and drier." },
        { type: "tf", q: "The episode says that good skincare is useless.", answer: false,
          explain: "The host says that good skincare helps and that keeping your face clean is important. The point is that stress is also part of the story." },
        { type: "mcq", q: "Why is sleep important for your skin?", options: ["The skin does a lot of healing while you sleep", "The skin makes more oil while you sleep", "Sleep removes all pimples at once", "The skin is not active at night"], answer: 0,
          explain: "If you cut your sleep short every night, your skin loses its best repair time." },
        { type: "mcq", q: "What can happen when you squeeze a pimple?", options: ["It can hurt the skin more and leave dark marks for weeks or months", "It always heals in one day", "It makes the pore smaller", "It stops stress"], answer: 0,
          explain: "Squeezing hurts the skin more and can leave dark marks." },
        { type: "gap", q: "You see a pimple, you feel bad, that creates more ____, and your body sends more stress signals.", options: ["stress", "sleep", "oil paint", "sugar"], answer: 0,
          explain: "This is the stress loop: a pimple causes stress, and stress can make the skin problem worse." },
        { type: "mcq", q: "What does the host recommend doing before you \u201cattack your face\u201d?", options: ["Stop for five seconds and ask if there is a real emergency", "Buy four new products", "Wash your face ten times", "Ignore your sleep"], answer: 0,
          explain: "The host suggests a short pause, then a simple and gentle routine." },
        { type: "summary", q: "Choose the best summary of the episode.", options: ["Stress can change the oil, healing and swelling of your skin, and bad habits like little sleep and squeezing can make a stress loop.", "Pimples are only caused by sugar, so avoid all sweet food.", "A new product can fix a stress breakout in two days.", "Stress affects the mind only, never the skin."], answer: 0,
          explain: "A good summary includes the brain-skin link, the habits and the loop. It does not include the wrong claims about sugar-only or miracle products." },
        { type: "think", q: "Write two or three sentences: when did you last see stress on your skin or body? What small change could help you next time?", hint: "Useful phrases: \u201cI noticed that\u2026\u201d, \u201cNext time I will try to\u2026\u201d, \u201cInstead of squeezing, I could\u2026\u201d" }
      ],
      vocabQuiz: 2,
      quizDraft: false,
      refs: [
        "Chiu A, Chon SY, Kimball AB. (2003). The response of skin disease to stress: changes in the severity of acne vulgaris as affected by examination stress. Archives of Dermatology, 139(7), 897–900.",
        "Garg A, Chren MM, Sands LP, et al. (2001). Psychological stress perturbs epidermal permeability barrier homeostasis. Archives of Dermatology, 137(1), 53–59."
      ]
    },
    {
      id: "songs-stuck-in-your-head", level: "b1b2", topic: "neuroscience", art: "waves", seed: 3, image: "",
      audio: "https://startling-wisp-f61391.netlify.app/songs.wav",
      title: "Stuck in your head: the earworm episode",
      description: {
        en: "Do you know the feeling when the same melody keeps playing in your head for hours, even though you turned the music off long ago? And the strangest part: you never chose to listen to it. In this episode of Talking Cells we look at earworms, the songs that refuse to leave our heads, and what may be behind them. It seems your brain has slightly questionable taste in music. Let\u2019s find out why.",
        ru: "Знакомо ощущение, когда одна и та же мелодия крутится в голове часами, хотя ты уже давно выключил музыку? И самое интересное: ты даже не выбирал её слушать. В новом выпуске Talking Cells разбираемся с феноменом earworms: почему некоторые песни словно отказываются покидать нашу голову и что за этим стоит. Кажется, у твоего мозга немного сомнительные музыкальные предпочтения. Давай выясним, почему."
      },
      glossary: [
        ["earworm", "«прилипчивая» мелодия, навязчивая песня", "a song that keeps repeating in your mind"],
        ["involuntary", "непроизвольный", "happening without you choosing it"],
        ["imagery", "образы, представления", "pictures or sounds that you create in your mind"],
        ["auditory", "слуховой", "connected with hearing"],
        ["pitch", "высота звука", "how high or low a sound is"],
        ["tempo", "темп", "the speed of music"],
        ["distinctive", "характерный, отличительный", "easy to recognise because it is different"],
        ["associative", "ассоциативный", "connecting one thing with another"],
        ["mind-wandering", "блуждание мыслей", "when your attention moves away from what you are doing"],
        ["suppress", "подавлять", "to try to stop a thought or feeling"],
        ["working memory", "рабочая память", "the system that holds information for a short time while you use it"],
        ["rehearsal", "мысленное повторение", "repeating something again and again in your mind"],
        ["closure", "завершённость", "the feeling that something has ended in a satisfying way"],
        ["anticipate", "предвосхищать, ожидать", "to expect what will come next"]
      ],
      quiz: [
        { type: "mcq", q: "What do scientists call the earworm experience?", options: ["Involuntary musical imagery", "Voluntary song memory", "Automatic hearing loss", "Musical dream state"], answer: 0,
          explain: "In everyday language we say \u201cearworm\u201d. The scientific name is involuntary musical imagery." },
        { type: "mcq", q: "What is auditory imagery?", options: ["Imagining sounds in your mind without hearing them", "Hearing sounds that are very quiet", "Reading the words of a song", "Playing an instrument from memory"], answer: 0,
          explain: "The brain can partly recreate the experience of hearing: you can \u201chear\u201d a melody, a voice or a closing door in your head." },
        { type: "tf", q: "When you imagine a familiar melody, some auditory brain regions can become active, even with no sound.", answer: true,
          explain: "Imagining music and hearing music are not completely separate processes. Some of the same regions can be active." },
        { type: "mcq", q: "According to the episode, which features may make a song more likely to become an earworm?", options: ["Familiar melodic patterns, faster tempos and distinctive features", "Very quiet music with no rhythm", "Long songs with no chorus", "Songs in a language you do not know"], answer: 0,
          explain: "Some findings suggest earworms tend to be familiar, faster and a little distinctive." },
        { type: "mcq", q: "Why can one unusual note make a melody more memorable?", options: ["It adds something distinctive to a familiar pattern", "It makes the song shorter", "It makes the melody easier to ignore", "It changes the song into a different one"], answer: 0,
          explain: "The key combination is familiarity plus distinctiveness: familiar enough to remember, interesting enough to catch your attention." },
        { type: "mcq", q: "Why can a small reminder bring a song back?", options: ["Memory is associative, so a small cue can activate a larger network", "The brain deletes songs and replays them", "Songs are stored only in the ears", "Reminders make the song louder"], answer: 0,
          explain: "A word, a place or a rhythm can connect to a melody, and the melody returns." },
        { type: "mcq", q: "Why do earworms often appear during simple activities, such as walking or showering?", options: ["Your mind has more room for spontaneous thoughts and imagery", "Water changes the way you hear", "You can only remember songs when you move", "Simple tasks make music louder"], answer: 0,
          explain: "When a task does not need your full attention, mind-wandering can bring up a familiar melody." },
        { type: "mcq", q: "Why is it hard to stop a song by telling yourself not to think about it?", options: ["Monitoring or suppressing a thought keeps your attention on it", "The brain does not understand instructions", "Songs cannot be forgotten", "Thinking about other things makes the song stronger"], answer: 0,
          explain: "If you keep checking whether the song is gone, you are still thinking about the song." },
        { type: "gap", q: "A musical phrase can occupy part of your ____ memory, the system that holds information for a short time.", options: ["working", "sleeping", "silent", "deleted"], answer: 0,
          explain: "Working memory holds and processes information for a short time, for example a phone number." },
        { type: "mcq", q: "What does the episode say about ways to stop an earworm?", options: ["Some ideas may help, but none is guaranteed; listening to the full song may give closure", "Chewing gum always works", "You should never listen to music again", "Nothing can affect an earworm"], answer: 0,
          explain: "Puzzles, other demanding tasks and even chewing gum have been explored, but the effects are individual." },
        { type: "summary", q: "Choose the best summary of the episode.", options: ["Earworms happen because the brain can recreate music from memory, and features of the song, associations, attention and working memory all play a role.", "Earworms are a serious problem that needs treatment.", "Songs get stuck only when you listen to them too loudly.", "Scientists have found one simple formula to remove any earworm."], answer: 0,
          explain: "The best summary covers the main ideas: auditory imagery, song features, memory associations and attention. It keeps the uncertainty." },
        { type: "think", q: "Describe an earworm you had recently. What might have triggered it: a word, a place, a feeling, or a quiet moment? What would you try next time?", hint: "Use the ideas from the episode: associations, mind-wandering, working memory, musical closure." }
      ],
      vocabQuiz: 2,
      quizDraft: false,
      refs: [
        "Williamson VJ, Jilka SR, Fry J, Finkel S, Müllensiefen D, Stewart L. (2012). How do \u201cearworms\u201d start? Classifying the everyday circumstances of involuntary musical imagery. Psychology of Music, 40(3), 259–284.",
        "Jakubowski K, Finkel S, Stewart L, Müllensiefen D. (2017). Dissecting an earworm: melodic features and song popularity predict involuntary musical imagery. Psychology of Aesthetics, Creativity, and the Arts, 11(2), 122–135."
      ]
    },
    {
      id: "unfinished-stories", level: "a2b1", topic: "neuroscience", art: "neuro", seed: 21, image: "",
      audio: "https://startling-wisp-f61391.netlify.app/unfinished%20stories.mp3",
      title: "Unfinished stories: why cliffhangers hook us",
      description: {
        en: "Why do intrigue, cliffhangers and unsolved mysteries grab us so strongly? In this episode we look at how curiosity works, why the brain holds on to unfinished stories, and how the habit of asking good questions helps you widen your horizons without cramming. In simple language, with a little irony and no boring parts!",
        ru: "Почему нас так цепляют интриги, обрывы на самом интересном месте и неразгаданные загадки? В этом эпизоде мы разбираем, как работает любопытство, почему мозг цепляется за незавершённые сюжеты и как привычка задавать правильные вопросы помогает расширять кругозор без зубрёжки. Простым языком, с лёгкой иронией и без занудства!"
      },
      glossary: [
        ["curiosity", "любопытство", "the wish to know or learn something"],
        ["cliffhanger", "обрыв на самом интересном месте", "an ending that stops at an exciting moment"],
        ["mystery", "загадка, тайна", "something that nobody can explain yet"],
        ["plot", "сюжет", "the events of a story"],
        ["unfinished", "незавершённый", "not completed"],
        ["suspense", "напряжённое ожидание", "the feeling of waiting to find out what happens"],
        ["cram", "зубрить", "to learn a lot of facts quickly, usually before a test"],
        ["horizons", "кругозор", "the range of things you know about"],
        ["hook", "зацепить", "to catch someone\u2019s attention"],
        ["gap", "пробел", "a missing part"]
      ],
      quiz: [
        { type: "listen", q: "What helps you widen your horizons, according to the episode?", options: ["Asking good questions", "Cramming facts the night before", "Avoiding difficult topics", "Reading only short texts"], answer: 0,
          explain: "The episode says that the habit of asking the right questions helps you learn more without cramming." },
        { type: "tf", q: "The episode recommends cramming facts to learn more.", answer: false,
          explain: "It says the opposite: curiosity and good questions work better than cramming." },
        { type: "mcq", q: "Why do unfinished stories catch our attention?", options: ["The brain holds on to them and wants to know the ending", "They are always shorter", "They are easier to understand", "They have no characters"], answer: 0,
          explain: "The brain \u201cholds on\u201d to unfinished plots. We want the missing part." },
        { type: "vocab", q: "What does \u201ccliffhanger\u201d mean?", options: ["An ending that stops at an exciting moment", "A very long film", "A story about mountains", "A boring ending"], answer: 0,
          explain: "A cliffhanger stops just before we learn what happens. The word comes from stories where a hero hangs from a cliff." },
        { type: "gap", q: "Good questions help you broaden your ____ without cramming.", options: ["horizons", "pockets", "ceilings", "windows"], answer: 0,
          explain: "\u201cBroaden your horizons\u201d means to learn about new things and ideas." },
        { type: "summary", q: "Choose the best summary.", options: ["Curiosity makes the brain hold on to unfinished stories, and asking good questions is a better way to learn than cramming.", "Mysteries are bad for learning, so we should avoid them.", "Cliffhangers are only used in films.", "Learning is only possible with a teacher."], answer: 0,
          explain: "A strong summary joins the two main ideas: curiosity and unfinished stories, and learning through questions." },
        { type: "think", q: "Think of a story, series or mystery you could not stop thinking about. What question stayed in your head?", hint: "Try to write the question in one sentence. Then try to explain why the answer mattered to you." }
      ],
      vocabQuiz: 3,
      quizDraft: true,
      refs: [
        "Loewenstein G. (1994). The psychology of curiosity: a review and reinterpretation. Psychological Bulletin, 116(1), 75–98.",
        "Gruber MJ, Gelman BD, Ranganath C. (2014). States of curiosity modulate hippocampus-dependent learning via the dopaminergic circuit. Neuron, 84(2), 486–496."
      ]
    }
  ],

  /* ----------------------------- ARTICLES ----------------------------- */
  /* body: a plain text line is a paragraph, {h:""} a heading, {quote:""} a pull quote */
  articles: [
    {
      id: "why-curiosity-helps-you-learn", level: "a2b1", topic: "neuroscience", draft: true, art: "neuro", seed: 31, image: "",
      title: "Why curiosity helps you learn",
      intro: "When you really want to know something, you remember more. Your brain helps you.",
      date: "2026-12-21", readMin: 3,
      body: [
        "Think about the last time you wanted to know the end of a story. You thought about it all day. You asked questions. Later, you remembered every detail. This is not an accident.",
        { h: "What scientists saw" },
        "In 2014, scientists in the United States gave people trivia questions, for example about history or science. Some questions made people very curious. Some did not. While people waited for each answer, the scientists looked at their brains with a scanner.",
        "They found that when people were curious, parts of the brain linked to reward and memory were more active. These parts work with a chemical called dopamine. People also remembered the answers better later when the question had made them curious.",
        "There was one more surprise. Between the question and the answer, the scientists showed a face. People remembered these faces better too, but only when they were curious. So curiosity can help you remember even small things around the answer.",
        { h: "How to use this" },
        "You do not need a laboratory. Before you read or listen to something, write one question you want to answer. Then look for the answer. The question is like a small hook for your memory.",
        { quote: "A good question makes the answer easier to remember." }
      ],
      glossary: [
        ["curious", "любопытный", "wanting to know more"],
        ["reward", "награда", "something good you get for something you do"],
        ["memory", "память", "the ability to remember"],
        ["scanner", "томограф, сканер", "a machine that makes pictures of the inside of the body"],
        ["dopamine", "дофамин", "a chemical that brain cells use to send signals"],
        ["detail", "деталь", "one small part of something bigger"],
        ["accident", "случайность", "something that happens without a plan"],
        ["hook", "крючок", "a curved piece of metal that holds things"]
      ],
      quiz: [
        { type: "mcq", q: "What did the scientists use to look at the brain?", options: ["A brain scanner", "A microscope", "A telescope", "A camera"], answer: 0, explain: "They used a scanner to see which parts of the brain were active." },
        { type: "tf", q: "People remembered answers better when the question made them curious.", answer: true, explain: "Yes. Curiosity helped memory." },
        { type: "gap", q: "A good question is like a small ____ for your memory.", options: ["hook", "door", "road", "lamp"], answer: 0, explain: "A hook holds things. The question holds the answer in your memory." },
        { type: "summary", q: "Choose the best summary.", options: ["Curiosity makes the brain remember better, so a question before reading can help you learn.", "Scanners are the best way to study.", "People forget everything after one day.", "Only scientists can be curious."], answer: 0, explain: "The article is about curiosity, memory and a simple tip." }
      ],
      vocabQuiz: 2,
      refs: [
        "Gruber MJ, Gelman BD, Ranganath C. (2014). States of curiosity modulate hippocampus-dependent learning via the dopaminergic circuit. Neuron, 84(2), 486–496."
      ]
    },
    {
      id: "taxi-drivers-and-the-adult-brain", level: "b2c1", topic: "neuroscience", draft: true, art: "vessels", seed: 40, image: "",
      title: "Taxi drivers and the plastic adult brain",
      intro: "For decades, textbooks described the adult brain as fixed. London\u2019s cab drivers helped to change that view.",
      date: "2026-12-21", readMin: 5,
      body: [
        "For much of the twentieth century, a common assumption held that the adult brain was essentially finished: neurons could die, but the structure of the brain could not be meaningfully reshaped. Evidence from living humans has steadily eroded that view, and one of the most vivid examples comes from the streets of London.",
        { h: "The Knowledge" },
        "To obtain a licence for London\u2019s black cabs, trainees must pass a notoriously demanding exam known as the Knowledge, which involves memorising some 25,000 streets and thousands of landmarks. Preparation typically takes three to four years.",
        "In a study published in 2000, Eleanor Maguire and colleagues used MRI to compare licensed taxi drivers with control participants. The drivers\u2019 posterior hippocampi, a region implicated in spatial memory, were larger on average, while their anterior hippocampi were smaller. Crucially, the posterior volume correlated with the number of years spent driving.",
        "Correlation is not causation, though: perhaps people with larger hippocampi are drawn to the job. A later longitudinal study addressed that objection. Woollett and Maguire (2011) scanned trainees before and after their training. Those who qualified showed an increase in posterior hippocampal grey matter, whereas those who failed, and control participants, did not.",
        { h: "What plasticity does and does not mean" },
        "These results show that demanding learning can be accompanied by measurable structural change in adults. They do not show that the brain can be remodelled at will, nor that bigger always means better. The same research reported trade-offs: qualified drivers performed worse than controls on some tests involving the acquisition of new visual information.",
        { quote: "Plasticity is a property of learning, not a promise of miracles." },
        { h: "Why it matters" },
        "The takeaway is cautiously optimistic. Sustained, demanding learning is associated with real changes in the adult brain, but the effects are specific, bounded and sometimes come at a cost."
      ],
      glossary: [
        ["plasticity", "пластичность", "the brain\u2019s ability to change with experience"],
        ["hippocampus", "гиппокамп", "a brain region important for memory and navigation"],
        ["spatial memory", "пространственная память", "memory for places and directions"],
        ["grey matter", "серое вещество", "brain tissue that contains most nerve-cell bodies"],
        ["longitudinal study", "лонгитюдное исследование", "research that follows the same people over time"],
        ["control group", "контрольная группа", "people who do not receive the treatment, used for comparison"],
        ["correlate", "коррелировать, быть связанным", "to change together with something else"],
        ["erode", "подрывать, разрушать", "to weaken slowly over time"],
        ["trade-off", "компромисс, плата за что-то", "a loss that comes with a gain"],
        ["implicated", "вовлечённый, связанный", "thought to be involved in something"]
      ],
      quiz: [
        { type: "mcq", q: "What did the 2011 study add to the findings from 2000?", options: ["It followed trainees over time, which addressed the selection objection", "It proved that all adults can double their memory", "It compared taxi drivers with bus drivers", "It showed that the hippocampus is useless"], answer: 0,
          explain: "The 2000 study compared groups at one moment. The 2011 study measured the same people before and after training." },
        { type: "tf", q: "The article claims that a bigger hippocampus is always better.", answer: false, explain: "The article warns against that idea and mentions trade-offs." },
        { type: "mcq", q: "Which region was larger on average in taxi drivers?", options: ["The posterior hippocampus", "The anterior hippocampus", "The whole brain", "The visual cortex"], answer: 0, explain: "The posterior hippocampus was larger, while the anterior part was smaller." },
        { type: "gap", q: "The volume of the posterior hippocampus ____ with the number of years spent driving.", options: ["correlated", "collided", "competed", "conflicted"], answer: 0, explain: "\u201cCorrelated with\u201d means that the two things changed together." },
        { type: "summary", q: "Choose the most accurate summary.", options: ["Long, demanding learning is linked to structural changes in the adult brain, but the changes are specific and come with limits.", "Adult brains cannot change after the age of twenty.", "Anyone can rebuild their brain quickly by learning a few facts.", "Taxi drivers are smarter than other people."], answer: 0, explain: "A careful summary keeps both the finding and the limits." }
      ],
      vocabQuiz: 3,
      refs: [
        "Maguire EA, Gadian DG, Johnsrude IS, et al. (2000). Navigation-related structural change in the hippocampi of taxi drivers. Proceedings of the National Academy of Sciences, 97(8), 4398–4403.",
        "Woollett K, Maguire EA. (2011). Acquiring \u201cthe Knowledge\u201d of London\u2019s layout drives structural brain changes. Current Biology, 21(24), 2109–2114."
      ]
    },
    {
      id: "how-flowers-talk-to-bees", level: "a2b1", topic: "plants", draft: true, art: "bloom", seed: 14, image: "",
      title: "How flowers talk to bees",
      intro: "Flowers cannot walk or call. But they can send signals, and bees understand them.",
      date: "2026-12-21", readMin: 3,
      body: [
        "A flower has a problem: it cannot move. To make seeds, it needs pollen to travel from one flower to another. So many flowers ask insects for help. They pay with sweet nectar.",
        { h: "Colours people cannot see" },
        "Bees see the world differently from us. They see blue, green and ultraviolet light, but most bees do not see red well. Many flowers have ultraviolet patterns that our eyes cannot see. The patterns can look like lines or a target. They point to the middle of the flower, where the nectar is. Scientists call them nectar guides.",
        { h: "Smell and shape" },
        "Flowers also use smell. A bee can learn the smell of a good flower and come back to it. The shape of a flower matters too. Some flowers have a place where a bee can land. Others are long tubes for butterflies or birds.",
        { h: "A fair deal" },
        "The bee gets food. The flower gets a free delivery service for its pollen. It is a deal that works for both.",
        { quote: "A flower is an advertisement that the bee reads with different eyes." }
      ],
      glossary: [
        ["pollen", "пыльца", "a yellow powder that flowers make"],
        ["nectar", "нектар", "a sweet liquid inside flowers"],
        ["pollinate", "опылять", "to carry pollen from one flower to another"],
        ["ultraviolet", "ультрафиолетовый", "a kind of light that people cannot see"],
        ["pattern", "узор", "shapes or colours that repeat"],
        ["signal", "сигнал", "a sign that gives information"],
        ["insect", "насекомое", "a small animal with six legs"],
        ["seed", "семя", "the part of a plant that grows into a new plant"]
      ],
      quiz: [
        { type: "mcq", q: "What do flowers give to bees?", options: ["Nectar", "Water", "Wax", "Seeds"], answer: 0, explain: "Flowers pay bees with sweet nectar." },
        { type: "tf", q: "Bees can see ultraviolet light.", answer: true, explain: "Yes. Bees see blue, green and ultraviolet." },
        { type: "mcq", q: "What do nectar guides do?", options: ["They point to the middle of the flower", "They keep bees away", "They make the flower bigger", "They produce pollen"], answer: 0, explain: "Nectar guides are patterns that show where the nectar is." },
        { type: "gap", q: "Many flowers have patterns that people cannot ____.", options: ["see", "buy", "smell", "paint"], answer: 0, explain: "Ultraviolet patterns are invisible to human eyes." }
      ],
      vocabQuiz: 2,
      refs: [
        "Chittka L, Raine NE. (2006). Recognition of flowers by pollinators. Current Opinion in Plant Biology, 9(4), 428–435.",
        "Chittka L, Thomson JD, eds. (2001). Cognitive Ecology of Pollination. Cambridge University Press."
      ]
    },
    {
      id: "why-leaves-change-colour", level: "b1b2", topic: "plants", draft: true, art: "tree", seed: 17, image: "",
      title: "Why do leaves change colour in autumn?",
      intro: "Most of the colours were there all summer. Autumn simply takes away the green.",
      date: "2026-12-21", readMin: 4,
      body: [
        "In summer, leaves look green because they are full of chlorophyll, the pigment that captures sunlight for photosynthesis. Chlorophyll is so abundant that it hides the other pigments in the leaf.",
        { h: "What changes" },
        "As days get shorter and temperatures fall, many trees stop making chlorophyll and break down what is left, recovering nutrients such as nitrogen before the leaf falls. As the green fades, yellow and orange pigments called carotenoids, which were in the leaf all along, become visible.",
        { h: "The red surprise" },
        "Red and purple are a different story. These colours come from anthocyanins, which many trees actively produce in autumn. Why they do this is still debated. One idea is that anthocyanins protect leaves from strong light while the tree is recovering nutrients. Another is that bright red leaves send a warning to insects that want to lay eggs on the tree. Researchers have found evidence for both, and the answer may differ between species.",
        { h: "Does weather matter?" },
        "Foresters often report stronger reds after a run of bright, cool days, because sugars stay in the leaf and fuel anthocyanin production. A warm, cloudy autumn tends to give duller colours. This is a general pattern, not a rule, and it varies by tree.",
        { quote: "Autumn colour is part chemistry, part strategy." }
      ],
      glossary: [
        ["pigment", "пигмент", "a substance that gives colour"],
        ["chlorophyll", "хлорофилл", "the green pigment in plants"],
        ["photosynthesis", "фотосинтез", "how plants use light to make food"],
        ["carotenoid", "каротиноид", "a yellow or orange pigment"],
        ["anthocyanin", "антоциан", "a red or purple pigment"],
        ["nutrient", "питательное вещество", "something that living things need to grow"],
        ["abundant", "обильный, в большом количестве", "present in large amounts"],
        ["debated", "спорный", "discussed by people who do not agree"],
        ["species", "вид (в биологии)", "a group of living things of the same kind"]
      ],
      quiz: [
        { type: "mcq", q: "Why are leaves green in summer?", options: ["Lots of chlorophyll hides other pigments", "They make new green pigment in autumn", "They absorb green light", "They contain no other pigments"], answer: 0, explain: "Chlorophyll is so abundant that it hides the yellow and orange pigments." },
        { type: "tf", q: "Yellow and orange pigments are made new in autumn.", answer: false, explain: "Carotenoids were in the leaf all along. Autumn only reveals them. Red anthocyanins are actively produced." },
        { type: "mcq", q: "Which pigments make red and purple colours?", options: ["Anthocyanins", "Carotenoids", "Chlorophyll", "Nitrogen"], answer: 0, explain: "Anthocyanins give red and purple colours." },
        { type: "gap", q: "Before the leaf falls, the tree recovers ____ such as nitrogen.", options: ["nutrients", "pigments", "insects", "colours"], answer: 0, explain: "The tree takes valuable nutrients back from the leaf." },
        { type: "summary", q: "Choose the best summary.", options: ["Autumn colours appear when green chlorophyll breaks down and revealed or newly made pigments show through.", "Leaves turn red because they get cold.", "Trees paint their leaves to attract bees.", "All leaves change colour for the same reason."], answer: 0, explain: "This summary covers both hidden pigments and newly made ones." }
      ],
      vocabQuiz: 3,
      refs: [
        "Archetti M, Döring TF, Hagen SB, et al. (2009). Unravelling the evolution of autumn colours: an interdisciplinary approach. Trends in Ecology & Evolution, 24(3), 166–173."
      ]
    },
    {
      id: "how-bats-see-with-sound", level: "a2b1", topic: "animals", draft: true, art: "flow", seed: 25, image: "",
      title: "How bats see with sound",
      intro: "Bats are not blind. But in the dark, they use something better than eyes.",
      date: "2026-12-21", readMin: 3,
      body: [
        "Most bats are active at night. In the dark, eyes do not help much. So many bats use echolocation. This means that they make sounds and listen to the echoes.",
        { h: "How it works" },
        "A bat sends out a very high sound. People usually cannot hear it. The sound hits an object, for example an insect, and comes back. The bat hears the echo. The time between the sound and the echo tells the bat how far away the object is. The bat can also learn about its size and movement.",
        { h: "Faster and faster" },
        "When a bat gets close to an insect, it makes its calls faster and faster. At the end of an attack, some bats call more than 100 times in one second. Scientists call this the feeding buzz.",
        { h: "Not all bats" },
        "Not every bat uses echolocation in the same way. Most large fruit bats mainly use their eyes and their sense of smell. And yes, bats can see. They simply have a second way to find the world around them.",
        { quote: "Bats are not blind. They have two ways to see." }
      ],
      glossary: [
        ["bat", "летучая мышь", "a small animal that flies at night"],
        ["echo", "эхо", "a sound that comes back after hitting something"],
        ["echolocation", "эхолокация", "finding objects by listening to echoes"],
        ["insect", "насекомое", "a small animal with six legs"],
        ["object", "предмет, объект", "a thing that you can see or touch"],
        ["distance", "расстояние", "how far one thing is from another"],
        ["blind", "слепой", "not able to see"],
        ["call", "крик, сигнал", "a sound that an animal makes"]
      ],
      quiz: [
        { type: "tf", q: "Bats are blind.", answer: false, explain: "Bats can see. Many of them also use echolocation, especially at night." },
        { type: "mcq", q: "What does the echo tell the bat?", options: ["How far away an object is", "What colour an object is", "How old an object is", "What an object tastes like"], answer: 0, explain: "The time between the sound and the echo shows the distance." },
        { type: "mcq", q: "What happens when a bat gets close to an insect?", options: ["Its calls become faster", "It stops calling", "It closes its ears", "It lands on the ground"], answer: 0, explain: "The calls get faster. This is called the feeding buzz." },
        { type: "gap", q: "Bats send out a very ____ sound that people usually cannot hear.", options: ["high", "slow", "heavy", "sweet"], answer: 0, explain: "The sound is very high-pitched, above the range of most human hearing." }
      ],
      vocabQuiz: 2,
      refs: [
        "Schnitzler HU, Kalko EKV. (2001). Echolocation by insect-eating bats. BioScience, 51(7), 557–569."
      ]
    },
    {
      id: "octopus-a-mind-built-differently", level: "b1b2", topic: "animals", draft: true, art: "cells", seed: 33, image: "",
      title: "Octopus: a mind built differently",
      intro: "Octopuses share no recent ancestor with us. Their intelligence evolved on a completely separate path.",
      date: "2026-12-21", readMin: 4,
      body: [
        "Octopuses are among the best-known examples of intelligence in invertebrates. In captivity they have been reported to escape from tanks, open jars from the inside and recognise individual keepers. In experiments, some have learned to solve simple puzzles to get food.",
        { h: "Most of the nervous system is in the arms" },
        "An octopus has roughly 500 million neurons. About two thirds of them are not in the central brain but in the eight arms. Each arm can carry out many movements and reactions with a good deal of independence, while the central brain gives general instructions. Researchers describe this as an \u201cembodied\u201d form of intelligence, because much of the thinking is spread through the body.",
        { h: "A strange life story" },
        "Octopuses also have three hearts and blue blood, which contains a copper-based protein. Most species live only one or two years, and in many species the mother dies soon after her eggs hatch, so the young never meet their parents. That makes their intelligence hard to explain. One hypothesis is that complex behaviour helps a soft animal without a shell to survive predators and to find different kinds of food.",
        { quote: "If intelligence evolved twice, it can take more than one form." }
      ],
      glossary: [
        ["invertebrate", "беспозвоночное", "an animal without a backbone"],
        ["neuron", "нейрон", "a nerve cell"],
        ["captivity", "неволя", "living in a cage or tank, not in the wild"],
        ["independence", "самостоятельность", "being able to act without help"],
        ["embodied", "воплощённый, распределённый по телу", "belonging to the body, not only to the brain"],
        ["predator", "хищник", "an animal that hunts other animals"],
        ["hypothesis", "гипотеза", "an idea that scientists still need to test"],
        ["hatch", "вылупляться", "to come out of an egg"],
        ["keeper", "смотритель", "a person who takes care of animals"]
      ],
      quiz: [
        { type: "mcq", q: "Where are most of an octopus\u2019s neurons?", options: ["In its arms", "In its central brain", "In its eyes", "In its hearts"], answer: 0, explain: "About two thirds of the neurons are in the arms." },
        { type: "tf", q: "Most octopus species live for several decades.", answer: false, explain: "Most species live only one or two years." },
        { type: "mcq", q: "Which fact is true according to the article?", options: ["Octopuses have three hearts", "Octopuses have red blood with iron", "Octopuses have one very large brain only", "Octopuses live in groups with their parents"], answer: 0, explain: "Octopuses have three hearts and blue, copper-based blood." },
        { type: "gap", q: "One ____ is that intelligence helps soft animals survive predators.", options: ["hypothesis", "recipe", "habit", "route"], answer: 0, explain: "A hypothesis is an idea that is not yet proven." },
        { type: "summary", q: "Choose the best summary.", options: ["Octopus intelligence evolved separately from ours, with much of the nervous system in the arms, and scientists are still working out why.", "Octopuses are smarter than humans.", "Octopus arms can think without any neurons.", "Octopuses learn everything from their parents."], answer: 0, explain: "The summary keeps the main claim and the uncertainty." }
      ],
      vocabQuiz: 3,
      refs: [
        "Hochner B. (2012). An embodied view of octopus neurobiology. Current Biology, 22(20), R887–R892.",
        "Godfrey-Smith P. (2016). Other Minds: The Octopus, the Sea, and the Deep Origins of Consciousness. Farrar, Straus and Giroux."
      ]
    },
    {
      id: "birds-and-the-magnetic-compass", level: "b2c1", topic: "animals", draft: true, art: "waves", seed: 28, image: "",
      title: "The bird with a compass in its eyes",
      intro: "Migratory birds cross continents without a map. How they sense direction is still an open question.",
      date: "2026-12-21", readMin: 5,
      body: [
        "Every autumn, small songbirds that have never made the journey before fly thousands of kilometres to their wintering grounds. Part of their navigation relies on an inclination compass: an ability to sense the angle at which Earth\u2019s magnetic field lines meet the ground.",
        "Classic experiments with European robins, carried out by Wolfgang and Roswitha Wiltschko in the early 1970s, showed that restless birds in migratory season hop in the correct seasonal direction even when no sky is visible, and that changing the magnetic field changes the direction they choose.",
        { h: "A quantum compass?" },
        "The leading hypothesis for how this works is the radical-pair mechanism. In this model, light activates cryptochrome proteins in the retina, creating pairs of molecules with unpaired electrons. The quantum spin states of those electrons are sensitive to the magnetic field, which could in principle produce a pattern superimposed on what the bird sees. Evidence consistent with the idea includes the need for light and experiments in which weak radio-frequency fields disturb orientation.",
        { h: "Open questions" },
        "It remains a hypothesis. Nobody has yet shown directly that cryptochromes in birds\u2019 eyes are the magnetic sensor, and some results have been difficult to replicate. Birds probably combine several sources of information, including the sun, the stars, smell and possibly magnetic particles elsewhere in the body.",
        { quote: "Knowing which way is north is one thing. Knowing where you are is another." },
        "That second problem, the navigational \u201cmap\u201d, is arguably even less understood than the compass. It is a good reminder that an elegant mechanism can explain part of a behaviour without explaining all of it."
      ],
      glossary: [
        ["migration", "миграция, перелёт", "regular travel of animals between places"],
        ["magnetic field", "магнитное поле", "the invisible force around a magnet or around Earth"],
        ["inclination", "наклонение", "the angle of a line compared with the ground"],
        ["cryptochrome", "криптохром", "a light-sensitive protein found in many living things"],
        ["retina", "сетчатка", "the layer at the back of the eye that senses light"],
        ["unpaired electron", "неспаренный электрон", "an electron that has no partner in its orbital"],
        ["navigate", "ориентироваться, прокладывать путь", "to find the way"],
        ["disrupt", "нарушать, сбивать", "to stop something from working normally"],
        ["superimpose", "накладывать", "to put one thing on top of another"],
        ["replicate", "воспроизводить (результат)", "to repeat an experiment and get the same result"]
      ],
      quiz: [
        { type: "mcq", q: "What does an \u201cinclination compass\u201d sense?", options: ["The angle of magnetic field lines", "The position of the sun", "The smell of the sea", "The direction of the wind"], answer: 0, explain: "It senses the angle at which the magnetic field lines meet the ground." },
        { type: "mcq", q: "Which statement is accurate?", options: ["The radical-pair mechanism is a leading but unproven hypothesis", "The radical-pair mechanism has been fully proven", "Birds use only the stars to navigate", "Cryptochromes are located in bird feet"], answer: 0, explain: "The article stresses that it remains a hypothesis." },
        { type: "tf", q: "The article says that cryptochromes in bird eyes have been proven to be the magnetic sensor.", answer: false, explain: "They have not been proven. This is described as an open question." },
        { type: "gap", q: "Birds probably combine magnetic information with other ____.", options: ["cues", "colours", "meals", "seasons"], answer: 0, explain: "\u201cCues\u201d are signals or clues that help an animal decide what to do." },
        { type: "summary", q: "Choose the most accurate summary.", options: ["Birds can sense Earth\u2019s magnetic field, a quantum-based mechanism is the leading explanation, but it is not proven and the full navigation system is still unclear.", "Scientists have fully explained bird migration.", "Birds navigate only by looking at stars.", "Magnetic sensing is a myth."], answer: 0, explain: "It keeps both the evidence and the uncertainty." }
      ],
      vocabQuiz: 3,
      refs: [
        "Wiltschko W, Wiltschko R. (1972). Magnetic compass of European robins. Science, 176(4030), 62–64.",
        "Ritz T, Thalau P, Phillips JB, Wiltschko R, Wiltschko W. (2004). Resonance effects indicate a radical-pair mechanism for avian magnetic compass. Nature, 429, 177–180.",
        "Hore PJ, Mouritsen H. (2016). The radical-pair mechanism of magnetoreception. Annual Review of Biophysics, 45, 299–344."
      ]
    },
    {
      id: "bacteria-in-your-yogurt", level: "a2b1", topic: "microbiology", draft: true, art: "micro", seed: 44, image: "",
      title: "Bacteria in your yogurt",
      intro: "Some bacteria make us ill. Others make our breakfast.",
      date: "2026-12-21", readMin: 3,
      body: [
        "Yogurt is milk plus bacteria. To make it, producers warm the milk and add special bacteria. In many countries, the rules say that yogurt must contain two kinds: Lactobacillus delbrueckii subsp. bulgaricus and Streptococcus thermophilus.",
        { h: "What the bacteria do" },
        "The bacteria eat the sugar in milk. This sugar is called lactose. When they eat it, they make lactic acid. The acid makes the milk sour. It also makes the milk proteins stick together. That is why liquid milk becomes thick.",
        { h: "Food that lasts longer" },
        "Lactic acid also makes it harder for many harmful bacteria to grow. People used this idea for thousands of years to keep food for longer, long before they knew that bacteria exist.",
        { h: "Is all yogurt alive?" },
        "No. Some yogurts are heated after the bacteria have finished their work, and this kills them. Others still have living bacteria. The label may say \u201clive cultures\u201d. Many people with lactose intolerance find yogurt with live cultures easier to digest than milk, because the bacteria have already used part of the lactose.",
        { quote: "Fermentation is bacteria doing the cooking." }
      ],
      glossary: [
        ["bacteria", "бактерии", "very small living things with one cell"],
        ["fermentation", "брожение, ферментация", "when bacteria or yeast change food, for example milk into yogurt"],
        ["lactose", "лактоза", "the natural sugar in milk"],
        ["lactic acid", "молочная кислота", "an acid that bacteria make from sugar"],
        ["sour", "кислый", "with a sharp taste like lemon"],
        ["protein", "белок", "a substance in food that helps the body grow"],
        ["thick", "густой", "not liquid; not thin"],
        ["label", "этикетка", "a piece of paper on a product with information"],
        ["harmful", "вредный", "causing damage or illness"]
      ],
      quiz: [
        { type: "mcq", q: "What do the bacteria eat in milk?", options: ["Lactose", "Salt", "Fat only", "Vitamins"], answer: 0, explain: "They eat lactose, the natural sugar in milk." },
        { type: "mcq", q: "What do the bacteria make from the sugar?", options: ["Lactic acid", "Alcohol", "Sugar", "Water"], answer: 0, explain: "Lactic acid makes milk sour and helps it become thick." },
        { type: "tf", q: "All yogurts contain living bacteria.", answer: false, explain: "Some yogurts are heated after fermentation, which kills the bacteria." },
        { type: "gap", q: "Lactic acid makes the milk ____.", options: ["sour", "sweet", "cold", "blue"], answer: 0, explain: "Sour is the sharp taste of lactic acid." }
      ],
      vocabQuiz: 2,
      refs: [
        "FAO/WHO Codex Alimentarius. (2003). Standard for Fermented Milks (CODEX STAN 243-2003)."
      ]
    },
    {
      id: "evolution-in-a-hospital-ward", level: "b2c1", topic: "microbiology", draft: true, art: "dna", seed: 52, image: "",
      title: "Evolution in a hospital ward",
      intro: "Antibiotic resistance is not medicine failing to adapt. It is natural selection, happening at a speed we can measure.",
      date: "2026-12-21", readMin: 5,
      body: [
        "When Alexander Fleming noticed in 1928 that a mould had killed bacteria on one of his culture plates, he opened one of the most productive chapters in the history of medicine. Within a few decades, however, resistant strains were being reported, and the logic behind them was understood long before the statistics became alarming.",
        { h: "Selection, not adaptation" },
        "Resistance does not arise because an individual bacterium \u201clearns\u201d to cope with a drug. In any large population, a few cells carry random mutations that happen to make them less susceptible. An antibiotic kills the susceptible majority and leaves the resistant minority to multiply into the space that has been vacated. Repeat the exposure, and the population becomes increasingly dominated by resistant cells.",
        { h: "Sharing the solution" },
        "Bacteria can also acquire resistance genes from other bacteria, even from different species, through horizontal gene transfer, for example by exchanging small rings of DNA called plasmids. A single mutation in one cell can therefore become a property of an entire microbial community.",
        { h: "The scale of the problem" },
        "A 2022 analysis in The Lancet estimated that bacterial antimicrobial resistance was directly responsible for about 1.27 million deaths worldwide in 2019 and was associated with nearly five million. Such estimates carry large uncertainty, especially in regions with limited surveillance.",
        { quote: "Every dose of antibiotic is also an experiment in evolution." },
        { h: "What can be done" },
        "Responses include using antibiotics only when they are needed, limiting their use in livestock, reducing infections in the first place through sanitation and vaccination, and investing in new drugs and faster diagnostics. No single measure is enough, and each depends on coordination between countries."
      ],
      glossary: [
        ["resistance", "устойчивость", "the ability to survive something that normally kills or harms"],
        ["susceptible", "восприимчивый, уязвимый", "easily affected by something"],
        ["mutation", "мутация", "a random change in DNA"],
        ["strain", "штамм", "a particular type of a microorganism"],
        ["horizontal gene transfer", "горизонтальный перенос генов", "passing genes between organisms that are not parent and child"],
        ["plasmid", "плазмида", "a small ring of DNA in bacteria"],
        ["surveillance", "наблюдение, мониторинг", "careful watching, here of disease data"],
        ["antimicrobial", "противомикробный", "able to kill or stop microbes"],
        ["vacate", "освобождать", "to leave a place empty"],
        ["livestock", "домашний скот", "farm animals"]
      ],
      quiz: [
        { type: "mcq", q: "According to the article, how does resistance usually arise?", options: ["Random mutations are selected when the drug kills the susceptible cells", "Each bacterium learns to cope with the drug", "Antibiotics change the DNA of every cell", "Resistance appears only in hospitals"], answer: 0, explain: "Antibiotics select for cells that were already resistant by chance." },
        { type: "tf", q: "Resistance genes can be passed between different species of bacteria.", answer: true, explain: "This is horizontal gene transfer, for example through plasmids." },
        { type: "mcq", q: "What does the article say about the 2019 death estimates?", options: ["They carry large uncertainty", "They are exact", "They only apply to Europe", "They only count viruses"], answer: 0, explain: "The estimates are useful but uncertain, especially where surveillance is limited." },
        { type: "gap", q: "The antibiotic kills the ____ majority and leaves the resistant minority.", options: ["susceptible", "hungry", "invisible", "organised"], answer: 0, explain: "Susceptible cells are easily harmed by the drug." },
        { type: "summary", q: "Choose the most accurate summary.", options: ["Resistance is the result of natural selection and gene sharing among bacteria, and reducing it needs several measures at once.", "Antibiotics are no longer useful for any infection.", "Bacteria decide to become resistant when they meet a drug.", "Resistance can be solved with a single new medicine."], answer: 0, explain: "The summary links the mechanism to the solutions." }
      ],
      vocabQuiz: 3,
      refs: [
        "Fleming A. (1929). On the antibacterial action of cultures of a penicillium, with special reference to their use in the isolation of B. influenzae. British Journal of Experimental Pathology, 10(3), 226–236.",
        "Murray CJL, Ikuta KS, Sharara F, et al. (2022). Global burden of bacterial antimicrobial resistance in 2019: a systematic analysis. The Lancet, 399(10325), 629–655."
      ]
    }
  ],

  /* ------------------------------- ABOUT ------------------------------ */
  about: {
    mission: {
      en: "Talking Cells explains difficult things in simple language, so that science is available to everyone. We take apart biology, the brain and human behaviour without boring lectures and without talking down to anyone.",
      ru: "Talking Cells объясняет сложные вещи простым языком, чтобы наука была доступна каждому. Мы разбираем биологию, мозг и человеческое поведение без скучных лекций и без снисходительного тона."
    },
    founderName: "Aidana Shartakova",
    founderRole: { en: "Founder and host", ru: "Автор и ведущая" },
    founderImage: "", /* paste a link to your photo here, for example "aidana.jpg" */
    founderBio: {
      en: "I\u2019m a student from Kazakhstan, and biology is the subject that never lets me get bored. Cells talk to each other all day, in chemical signals and tiny electric pulses, yet most explanations make that conversation sound like a foreign language. I started Talking Cells to translate it: to take the big, difficult ideas of biology and tell them in plain, warm words, so that anyone, from anywhere, can follow along and feel a little more at home in their own body.",
      ru: "Я студентка из Казахстана, и биология \u2014 предмет, с которым мне никогда не скучно. Клетки весь день разговаривают друг с другом на языке химических сигналов и крошечных электрических импульсов, а в большинстве объяснений этот разговор звучит как иностранный язык. Я создала Talking Cells, чтобы перевести его: взять большие и сложные идеи биологии и рассказать их простыми, тёплыми словами, чтобы любой человек из любой точки мира мог следить за мыслью и чувствовать себя чуть увереннее в собственном теле."
    },
    vision: {
      en: "A library where anyone, whatever their English or their science background, can listen, read and check themselves: short episodes, clear articles, honest sources, and words that finally make sense.",
      ru: "Библиотека, где любой человек, независимо от уровня английского и знаний в науке, может слушать, читать и проверять себя: короткие эпизоды, понятные статьи, честные источники и слова, которые наконец становятся понятными."
    },
    principles: [
      { t: { en: "Plain language first", ru: "Сначала простой язык" }, d: { en: "Technical terms are explained the first time they appear.", ru: "Термины объясняются при первом появлении." } },
      { t: { en: "Sources at the bottom", ru: "Источники внизу" }, d: { en: "Every article ends with the research it draws on.", ru: "Каждая статья заканчивается списком исследований." } },
      { t: { en: "Uncertainty stated", ru: "Неопределённость названа" }, d: { en: "Where science is unsettled, we say so.", ru: "Если наука не уверена, мы так и говорим." } }
    ]
  }
};
