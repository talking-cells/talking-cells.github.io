/* Talking Cells — site engine.
   You normally never need to edit this file. Content lives in content.js. */
(function () {
  'use strict';
  var S = window.SITE, A = window.DEArt, app = document.getElementById('app');

  /* ------------------------------ helpers ------------------------------ */
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
  var cap = function (s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; };
  var fmtDate = function (iso) { var d = new Date(iso + 'T12:00:00'); return isNaN(d) ? '' : d.toLocaleDateString(LANG === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
  var mmss = function (sec) { if (!isFinite(sec) || sec <= 0) return '–:––'; sec = Math.round(sec); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
  var dot = '<span class="dot" aria-hidden="true"></span>';

  /* ------------------------------- language ------------------------------- */
  var LANG = store.get('de-lang') || ((navigator.language || '').toLowerCase().indexOf('ru') === 0 ? 'ru' : 'en');
  if (LANG !== 'ru') LANG = 'en';
  var D = {
    nav_home: ['Home', 'Главная'], nav_podcast: ['Podcast', 'Подкаст'], nav_articles: ['Articles', 'Статьи'], nav_explore: ['Explore Biology', 'Темы'],
    nav_words: ['Words', 'Слова'], nav_quiz: ['Activities', 'Задания'], nav_about: ['About', 'О проекте'],
    hero_kicker: ['Independent science media · Biology · English', 'Независимый научный медиапроект · Биология · Английский'],
    hero_h1: ['Understand the science <em>behind you.</em>', 'Пойми науку, <em>которая стоит за тобой.</em>'],
    hero_lede: ['Biology is everywhere. Let\u2019s understand how it works.', 'Биология повсюду. Давай разберёмся, как она работает.'],
    b_listen: ['Listen to the podcast', 'Слушать подкаст'], b_read: ['Read articles', 'Читать статьи'], b_channel: ['Our Telegram channel', 'Наш Telegram-канал'],
    plate: ['Plate I · Neurons · generated illustration', 'Таблица I · Нейроны · сгенерированная иллюстрация'],
    lv_k: ['Levels', 'Уровни'], lv_t: ['Choose your <em>level</em>', 'Выбери свой <em>уровень</em>'],
    n_ep: ['episodes', 'эпизодов'], n_ar: ['articles', 'статей'], open: ['Open', 'Открыть'],
    how_k: ['How it works', 'Как это работает'], how_t: ['Listen. Learn. <em>Check.</em>', 'Слушай. Учи. <em>Проверяй.</em>'],
    s1t: ['Listen or read', 'Слушай или читай'], s1d: ['Podcast episodes and short articles on biology, sorted by English level.', 'Эпизоды подкаста и короткие статьи по биологии, разбитые по уровням английского.'],
    s2t: ['Learn the words', 'Выучи слова'], s2d: ['Every item has a vocabulary list with Russian translations and simple definitions.', 'У каждого материала есть словарик с переводом и простыми определениями.'],
    s3t: ['Check yourself', 'Проверь себя'], s3d: ['A quiz is checked instantly: green if you are right, red plus an explanation if not.', 'Квиз проверяется сразу: зелёный, если верно, красный с объяснением, если нет.'],
    new_ep: ['Latest episodes', 'Новые эпизоды'], new_ar: ['New articles', 'Новые статьи'], topics_k: ['Topics', 'Темы'], topics_t: ['Pick a <em>topic</em>', 'Выбери <em>тему</em>'],
    all_ep: ['All episodes', 'Все эпизоды'], all_ar: ['All articles', 'Все статьи'], all_topics_l: ['All topics', 'Все темы'],
    pod_k: ['Podcast', 'Подкаст'], pod_h1: ['The podcast, <em>by level</em>', 'Подкаст <em>по уровням</em>'],
    pod_p: ['Each episode comes with a vocabulary list and a quiz. Start at the level that feels comfortable.', 'К каждому эпизоду есть словарик и квиз. Начни с уровня, который тебе комфортен.'],
    soon_t: ['Episodes at this level are coming soon.', 'Эпизоды этого уровня скоро появятся.'], soon_b: ['Follow the channel', 'Подписаться на канал'],
    ep_page: ['Episode page', 'Страница эпизода'], take_quiz: ['Take the quiz', 'Пройти квиз'], read_it: ['Read the article', 'Читать статью'],
    ru_more_ru: ['Read this description in Russian', 'Прочитать описание на русском'], ru_more_en: ['Read this description in English', 'Прочитать описание на английском'],
    vocab_k: ['Vocabulary', 'Словарик'], vocab_ep: ['Words from this <em>episode</em>', 'Слова из этого <em>эпизода</em>'], vocab_ar: ['Words from this <em>article</em>', 'Слова из этой <em>статьи</em>'],
    check_k: ['Practice', 'Практика'], check_h: ['Check <em>yourself</em>', 'Проверь <em>себя</em>'],
    further: ['Further reading', 'Что почитать'], refs_h: ['References and sources', 'Источники'],
    refs_note_ep: ['Suggested reading added by the site editor. It may go beyond what is said in the episode.', 'Рекомендуемая литература, добавлена редактором сайта. Может выходить за рамки эпизода.'],
    refs_note_ar: ['Draft article. Check each reference against the original publication before publishing.', 'Черновик статьи. Перед публикацией сверь каждый источник с оригиналом.'],
    draft_q: ['Draft quiz: written from the episode description. Check it against the audio.', 'Черновик квиза: составлен по описанию эпизода. Сверь его с аудио.'],
    draft: ['Draft', 'Черновик'], min_read: ['min read', 'мин чтения'], back_pod: ['Podcast', 'Подкаст'], back_art: ['Articles', 'Статьи'],
    more_ep: ['More episodes', 'Другие эпизоды'], listen_ep: ['Listen to the episode', 'Слушать эпизод'],
    art_k: ['Articles', 'Статьи'], art_h1: ['Short reads, <em>real</em> science', 'Короткие тексты, <em>настоящая</em> наука'],
    art_p: ['Grouped by topic. Each article has a level, a vocabulary list, a quiz and sources.', 'Сгруппированы по темам. У каждой статьи есть уровень, словарик, квиз и источники.'],
    search_ph: ['Search', 'Поиск'], all_levels: ['All levels', 'Все уровни'], all: ['All', 'Все'], none: ['Nothing found. Try another word.', 'Ничего не найдено. Попробуй другое слово.'],
    words_k: ['Word bank', 'Банк слов'], words_h1: ['Every word, <em>one place</em>', 'Все слова <em>в одном месте</em>'],
    words_p: ['Words from all episodes and articles, with Russian translations and simple English definitions.', 'Слова из всех эпизодов и статей с переводом и простыми определениями на английском.'],
    words_search: ['Search words', 'Искать слова'], words_prac: ['Practise 10 random words', 'Потренировать 10 случайных слов'], from: ['From', 'Откуда'],
    act_k: ['Activities', 'Задания'], act_h1: ['Practice, <em>instantly checked</em>', 'Практика, <em>проверка сразу</em>'],
    act_p: ['Pick an episode or an article. Answers turn green or red straight away, with an explanation.', 'Выбери эпизод или статью. Ответы сразу становятся зелёными или красными, с объяснением.'],
    act_words_t: ['Word bank practice', 'Тренировка слов'], act_words_d: ['Ten random words from the whole site: translations and definitions.', 'Десять случайных слов со всего сайта: переводы и определения.'],
    qn: ['questions', 'вопросов'], start: ['Start', 'Начать'],
    explore_k: ['Explore Biology', 'Биология по темам'], explore_h1: ['Four fields, <em>one</em> curiosity', 'Четыре области, <em>одно</em> любопытство'],
    explore_p: ['Choose a topic to see its episodes and articles, or search the whole library.', 'Выбери тему, чтобы увидеть её эпизоды и статьи, или поищи по всей библиотеке.'],
    search_all: ['Search everything: sleep, bees, bacteria\u2026', 'Искать везде: сон, пчёлы, бактерии\u2026'],
    k_podcast: ['Podcast', 'Подкаст'], k_article: ['Article', 'Статья'], k_topic: ['Topic', 'Тема'], k_word: ['Word', 'Слово'],
    about_k: ['About', 'О проекте'], about_h1: ['Curious about <em>everything alive.</em>', 'Любопытно <em>всё живое.</em>'],
    about_p: ['An independent project about biology, the brain and the strange machinery of being human, in English you can follow.', 'Независимый проект о биологии, мозге и странном устройстве человека на английском, который можно понять.'],
    mission: ['Our mission', 'Миссия'], founder: ['Founder', 'Автор'], vision: ['Our vision', 'Видение'], expect: ['What to expect', 'Чего ожидать'], contact: ['Contact', 'Контакты'],
    placeholder: ['Placeholder', 'Заглушка'], tg_channel: ['Telegram channel', 'Telegram-канал'], tg_contact: ['Telegram (fastest)', 'Telegram (быстрее всего)'], email: ['Email', 'Почта'],
    copy: ['Copy', 'Копировать'], copied: ['Copied', 'Скопировано'], join: ['Join the channel', 'Вступить в канал'],
    band_t: ['Continue the conversation <em>on Telegram.</em>', 'Продолжим разговор <em>в Telegram.</em>'], band_b: ['Open the channel', 'Открыть канал'],
    footer_p: ['Talking Cells explains difficult science in simple language, so that it is available to everyone. Articles marked Draft are waiting for the editor\u2019s final check.', 'Talking Cells объясняет сложную науку простым языком, чтобы она была доступна каждому. Статьи с пометкой «Черновик» ждут финальной проверки редактора.'],
    nf_t: ['This page <em>doesn\u2019t exist.</em>', 'Такой страницы <em>нет.</em>'], nf_b: ['Back to the homepage', 'На главную'],
    soundnote: ['The audio did not load here. The Claude preview can block files from other sites; the published site plays them. You can also open the file directly:', 'Аудио не загрузилось. Окно предпросмотра в Claude может блокировать файлы с других сайтов, на опубликованном сайте они играют. Можно также открыть файл напрямую:'], open_audio: ['Open audio in a new tab', 'Открыть аудио в новой вкладке'],
    noaudio: ['No audio file is attached yet.', 'Аудиофайл ещё не прикреплён.'],
    /* quiz */
    q_of: ['Question %i of %n', 'Вопрос %i из %n'], q_next: ['Next question', 'Дальше'], q_results: ['See results', 'Результаты'], q_ok: ['Correct!', 'Верно!'], q_no: ['Not quite.', 'Не совсем.'],
    q_start: ['Start the quiz', 'Начать квиз'], q_retry: ['Try again', 'Ещё раз'], q_best: ['Best score on this device', 'Лучший результат на этом устройстве'],
    q_save: ['Save and continue', 'Сохранить и дальше'], q_save_end: ['Save and see results', 'Сохранить и к результатам'], q_noscore: ['Reflections are not scored.', 'Размышления не оцениваются.'],
    q_write: ['Write a few sentences', 'Напиши несколько предложений'], q_hint: ['Hint', 'Подсказка'], q_all: ['All activities', 'Все задания'], q_res: ['Results', 'Результаты'],
    q_score: ['%g of %s correct.', 'Верно: %g из %s.'], q_good: ['Sharp work.', 'Отлично.'], q_mid: ['A solid start.', 'Хороший старт.'], q_low: ['Worth another look.', 'Стоит повторить.'],
    q_instant: ['Answers are checked instantly. Green means correct. Red means wrong, and you always get an explanation.', 'Ответы проверяются сразу. Зелёный \u2014 верно. Красный \u2014 неверно, и всегда есть объяснение.'],
    q_answer: ['Answer', 'Ответ'], q_noans: ['(no answer written)', '(ответ не написан)'], q_to_ep: ['Back to this page', 'Вернуться к материалу'],
    ty_listen: ['Listening', 'Аудирование'], ty_mcq: ['Multiple choice', 'Выбор ответа'], ty_tf: ['True or false', 'Верно или неверно'], ty_vocab: ['Vocabulary', 'Лексика'], ty_gap: ['Fill the gap', 'Пропуск'], ty_summary: ['Summary', 'Краткий пересказ'], ty_think: ['Reflection', 'Размышление'],
    tr_true: ['True', 'Верно'], tr_false: ['False', 'Неверно'],
    vq_tr: ['What does \u201c%w\u201d mean in Russian?', 'Как переводится \u201c%w\u201d на русский?'], vq_def: ['Which word matches this meaning: \u201c%d\u201d?', 'Какое слово подходит к значению: \u201c%d\u201d?'],
    words_quiz_t: ['Word bank practice', 'Тренировка слов'], words_quiz_d: ['Ten random words from all episodes and articles.', 'Десять случайных слов из всех эпизодов и статей.']
  };
  var t = function (k) { var d = D[k]; return d ? d[LANG === 'ru' ? 1 : 0] : k; };
  var loc = function (x) { return x && typeof x === 'object' && !Array.isArray(x) ? (x[LANG] || x.en || '') : (x == null ? '' : x); };

  /* --------------------------------- data --------------------------------- */
  var items = function () {
    return S.episodes.map(function (e) { return Object.assign({ _k: 'ep' }, e); })
      .concat(S.articles.map(function (a) { return Object.assign({ _k: 'ar' }, a); }));
  };
  var byId = function (arr, id) { return arr.filter(function (x) { return x.id === id; })[0]; };
  var topicOf = function (id) { return byId(S.topics, id) || { id: id, name: id }; };
  var levelOf = function (id) { return byId(S.levels, id) || { id: id, label: id, name: id }; };
  var keyOf = function (it) { return it._k + '-' + it.id; };
  var findItem = function (key) { var m = key.split('-'), k = m.shift(), id = m.join('-'); var arr = k === 'ep' ? S.episodes : S.articles; var it = byId(arr, id); return it ? Object.assign({ _k: k }, it) : null; };
  var hrefOf = function (it) { return (it._k === 'ep' ? '#episode-' : '#article-') + it.id; };
  var lvBadge = function (id) { return '<span class="badge lvl">' + esc(levelOf(id).label) + '</span>'; };

  /* ------------------------------- stamps ------------------------------- */
  var stampN = 0;
  function stamp(txt, centre, style) {
    var id = 'sp' + (stampN++);
    return '<div class="stamp" style="' + style + '"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="' + id + '" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs>' +
      '<circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="100" cy="100" r="87" fill="none" stroke="currentColor" stroke-width="1"/><circle cx="100" cy="100" r="53" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
      '<text font-size="12" fill="currentColor"><textPath href="#' + id + '" textLength="446" lengthAdjust="spacing">' + esc(txt) + '</textPath></text>' +
      '<text x="100" y="109" text-anchor="middle" font-size="26" fill="currentColor">' + esc(centre) + '</text></svg></div>';
  }
  function stamps(v) {
    var a = ['TALKING CELLS · BIOLOGY · FIELD NOTES · SIMPLE WORDS · ', 'MICROBIOLOGY · BOTANY · ZOOLOGY · NEUROSCIENCE · ', 'ECHOLOCATION · CORTEX · PLASTICITY · PHOTOSYNTHESIS · '];
    if (v === 'hero') return '<div class="stamps">' + stamp(a[0], '1859', 'width:240px;right:-30px;top:6%;transform:rotate(14deg)') + stamp(a[1], '1928', 'width:190px;left:-40px;bottom:2%;transform:rotate(-16deg)') + stamp(a[2], '1953', 'width:150px;left:46%;top:-30px;transform:rotate(8deg)') + '</div>';
    if (v === 'band') return '<div class="stamps">' + stamp(a[0], '№ 7', 'width:260px;right:-40px;top:-30px;transform:rotate(12deg)') + stamp(a[1], 'µm', 'width:180px;right:26%;bottom:-70px;transform:rotate(-10deg)') + '</div>';
    return '<div class="stamps">' + stamp(a[1], '1928', 'width:200px;right:-20px;top:-10px;transform:rotate(12deg)') + '</div>';
  }

  /* ------------------------------- art ------------------------------- */
  var art = function (o, cls, ratio, scale) { return A.art(o, cls, ratio, scale); };
  var hydrateArt = function () { A.hydrateArt(); };

  /* ------------------------------- players ------------------------------- */
  var audios = {};
  var I = {
    arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    play: '<svg class="i-play" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
    pause: '<svg class="i-pause" viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>'
  };
  var playersFor = function (id) { return $$('.player[data-ep="' + id + '"]'); };
  function playerHTML(e) {
    var has = !!e.audio;
    return '<div class="player' + (has ? '' : ' has-note') + '" data-ep="' + esc(e.id) + '"><button class="pl-btn" type="button" aria-label="Play: ' + esc(e.title) + '">' + I.play + I.pause + '</button>' +
      '<input class="pl-seek" type="range" min="0" max="1000" value="0" ' + (has ? '' : 'disabled ') + 'aria-label="Seek">' +
      '<span class="pl-time"><span class="pl-cur">0:00</span> / <span class="pl-dur">–:––</span></span>' +
      (has ? '' : '<p class="pl-note">' + t('noaudio') + '</p>') + '</div>';
  }
  function paintPlayer(p, a) {
    var cur = a ? a.currentTime : 0, d = a && isFinite(a.duration) ? a.duration : 0;
    $('.pl-cur', p).textContent = mmss(cur) === '–:––' ? '0:00' : mmss(cur); $('.pl-dur', p).textContent = mmss(d);
    var sk = $('.pl-seek', p); sk.value = d ? cur / d * 1000 : 0; sk.style.setProperty('--p', (d ? Math.min(100, cur / d * 100) : 0) + '%');
  }
  function audioFail(id, a) {
    var e = byId(S.episodes, id);
    playersFor(id).forEach(function (p) {
      var n = $('.pl-note', p);
      if (!n) { n = document.createElement('p'); n.className = 'pl-note'; p.appendChild(n); }
      p.classList.add('has-note'); p.classList.remove('is-playing');
      n.classList.add('nudge'); n.innerHTML = esc(t('soundnote')) + ' <a href="' + esc(e.audio) + '" target="_blank" rel="noopener">' + esc(t('open_audio')) + ' ↗</a>';
    });
  }
  function getAudio(id) {
    var e = byId(S.episodes, id); if (!e || !e.audio) return null;
    if (audios[id]) return audios[id];
    var a = new Audio(); a.preload = 'metadata'; a.setAttribute('playsinline', ''); a.src = e.audio; audios[id] = a;
    var each = function (fn) { playersFor(id).forEach(fn); };
    a.addEventListener('timeupdate', function () { each(function (p) { paintPlayer(p, a); }); });
    a.addEventListener('loadedmetadata', function () { each(function (p) { paintPlayer(p, a); }); });
    a.addEventListener('play', function () { each(function (p) { p.classList.add('is-playing'); }); });
    a.addEventListener('pause', function () { each(function (p) { p.classList.remove('is-playing'); }); });
    a.addEventListener('ended', function () { a.currentTime = 0; each(function (p) { paintPlayer(p, a); }); });
    a.addEventListener('error', function () { audioFail(id, a); });
    return a;
  }
  function stopAudio() { Object.keys(audios).forEach(function (k) { audios[k].pause(); }); audios = {}; }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('.pl-btn'); if (!b) return;
    var p = b.closest('.player'), id = p.dataset.ep, a = getAudio(id);
    if (!a) return;
    if (a.paused) {
      Object.keys(audios).forEach(function (k) { if (audios[k] !== a) audios[k].pause(); });
      var pr = a.play(); if (pr && pr.catch) pr.catch(function () { audioFail(id, a); });
      setTimeout(function () { if (audios[id] === a && a.readyState < 2 && !a.paused) audioFail(id, a); }, 7000);
    } else a.pause();
  });
  document.addEventListener('input', function (ev) {
    var sk = ev.target.closest && ev.target.closest('.pl-seek'); if (!sk) return;
    var p = sk.closest('.player'), a = audios[p.dataset.ep]; if (!a || !isFinite(a.duration)) return;
    a.currentTime = sk.value / 1000 * a.duration; paintPlayer(p, a);
  });

  /* --------------------------------- quiz --------------------------------- */
  var Q = null, Qsrc = null;
  var TYPES = ['listen', 'mcq', 'tf', 'vocab', 'gap', 'summary', 'think'];
  var tyLabel = function (ty) { return t('ty_' + ty); };
  var LET = 'ABCDEFGH';

  function prepQ(q) {
    var o = Object.assign({}, q);
    if (q.type === 'tf') { o.options = [t('tr_true'), t('tr_false')]; o.answer = q.answer ? 0 : 1; }
    else if (q.type !== 'think') {
      var pairs = shuffle(q.options.map(function (x, i) { return { x: x, ok: i === q.answer }; }));
      o.options = pairs.map(function (p) { return p.x; });
      o.answer = pairs.map(function (p) { return p.ok; }).indexOf(true);
    }
    return o;
  }
  function vocabQ(g, pool, mode) {
    var others = shuffle(pool.filter(function (x) { return x[0] !== g[0]; }));
    var pick = function (i) { return mode === 'def' ? g[0] : g[1]; };
    var correct = mode === 'def' ? g[0] : g[1], seen = {}, opts = [correct]; seen[correct] = 1;
    others.forEach(function (x) { var v = mode === 'def' ? x[0] : x[1]; if (opts.length < 4 && !seen[v]) { seen[v] = 1; opts.push(v); } });
    opts = shuffle(opts);
    return { type: 'vocab', q: mode === 'def' ? t('vq_def').replace('%d', g[2]) : t('vq_tr').replace('%w', g[0]), options: opts, answer: opts.indexOf(correct), explain: g[0] + ' = ' + g[1] + '. ' + cap(g[2]) + '.' };
  }
  function globalWords() {
    var seen = {}, out = [];
    items().forEach(function (it) { (it.glossary || []).forEach(function (g) { var k = g[0].toLowerCase(); if (!seen[k]) { seen[k] = 1; out.push(g.concat([it])); } }); });
    return out;
  }
  function buildItemQuiz(it) {
    var qs = (it.quiz || []).filter(function (q) { return q.type !== 'think'; }).map(prepQ), thinks = (it.quiz || []).filter(function (q) { return q.type === 'think'; }).map(prepQ);
    var pool = (it.glossary || []).slice(); if (pool.length < 4) pool = pool.concat(globalWords());
    shuffle(it.glossary || []).slice(0, it.vocabQuiz || 0).forEach(function (g, i) { qs.push(vocabQ(g, pool, i % 2 ? 'def' : 'tr')); });
    return qs.concat(thinks);
  }
  function buildWordsQuiz() {
    var all = globalWords();
    return shuffle(all).slice(0, 10).map(function (g, i) { return vocabQ(g, all, i % 3 === 1 ? 'def' : 'tr'); });
  }
  function startQuiz(src) {
    Q = { key: src.key, title: src.title, qs: src.build(), i: 0, ans: [], pick: null, stage: 'intro', draft: src.draft, build: src.build, home: src.home };
    paintQuiz(false);
  }
  function quizShell() { return '<div id="quiz" aria-live="polite"></div>'; }

  function paintQuiz(focus) {
    var box = $('#quiz'); if (!box || !Q) return;
    var n = Q.qs.length, html = '';
    if (Q.stage === 'intro') {
      var seen = {}, types = Q.qs.filter(function (q) { return !seen[q.type] && (seen[q.type] = 1); });
      var best = store.get('de-best-' + Q.key);
      html = '<div class="qbox"><span class="kicker">' + n + ' ' + t('qn') + '</span><h3 class="qtext" tabindex="-1" data-focus>' + esc(Q.title) + '</h3>' +
        '<div class="chips">' + types.map(function (q) { return '<span class="qtype">' + tyLabel(q.type) + '</span>'; }).join('') + '</div>' +
        '<p class="muted">' + t('q_instant') + '</p>' + (Q.draft ? '<p class="qnote warn">' + t('draft_q') + '</p>' : '') + (best ? '<p class="qnote">' + t('q_best') + ': ' + esc(best) + '</p>' : '') +
        '<div class="qact"><button class="btn" type="button" data-act="start">' + t('q_start') + ' ' + I.arrow + '</button></div></div>';
    } else if (Q.stage === 'q') {
      var q = Q.qs[Q.i], seg = '';
      for (var s = 0; s < n; s++) seg += '<i class="' + (s === Q.i ? 'cur' : Q.ans[s] ? (Q.ans[s].ok === false ? 'no' : 'ok') : '') + '"></i>';
      html = '<div class="qbox"><div class="qtop"><span class="kicker">' + t('q_of').replace('%i', Q.i + 1).replace('%n', n) + '</span><span class="qtype">' + tyLabel(q.type) + '</span></div><div class="qprog" aria-hidden="true">' + seg + '</div>' +
        '<h3 class="qtext" tabindex="-1" data-focus>' + esc(q.q) + '</h3>';
      if (q.type === 'think') {
        html += '<label for="think-ans" style="position:absolute;left:-9999px">' + t('q_write') + '</label><textarea class="reflect" id="think-ans" placeholder="' + esc(t('q_write')) + '">' + esc((Q.ans[Q.i] && Q.ans[Q.i].text) || '') + '</textarea>' +
          (q.hint ? '<details class="hint"><summary>' + t('q_hint') + '</summary><p>' + esc(q.hint) + '</p></details>' : '') +
          '<p class="qnote">' + t('q_noscore') + '</p><div class="qact"><button class="btn" type="button" data-act="think">' + (Q.i + 1 < n ? t('q_save') : t('q_save_end')) + ' ' + I.arrow + '</button></div>';
      } else {
        var done = Q.pick != null;
        html += '<div class="opts" role="group">' + q.options.map(function (o, k) {
          var cls = '', mk = '';
          if (done) { if (k === q.answer) { cls = 'good'; mk = '✓'; } else if (k === Q.pick) { cls = 'bad'; mk = '✗'; } else cls = 'dim'; }
          return '<button type="button" class="opt ' + cls + '" data-act="pick" data-i="' + k + '"' + (done ? ' disabled' : '') + '><span class="ol">' + LET[k] + '</span><span>' + esc(o) + '</span>' + (mk ? '<span class="mk" aria-hidden="true">' + mk + '</span>' : '') + '</button>';
        }).join('') + '</div>';
        if (done) {
          var ok = Q.pick === q.answer;
          html += '<div class="fb ' + (ok ? 'good' : 'bad') + '" role="status"><strong>' + (ok ? t('q_ok') : t('q_no')) + '</strong>' + esc(q.explain || '') + '</div>' +
            '<div class="qact"><button class="btn" type="button" data-act="next">' + (Q.i + 1 < n ? t('q_next') : t('q_results')) + ' ' + I.arrow + '</button></div>';
        }
      }
      html += '</div>';
    } else {
      var scored = Q.qs.filter(function (x) { return x.type !== 'think'; }), good = 0;
      Q.qs.forEach(function (x, i) { if (x.type !== 'think' && Q.ans[i] && Q.ans[i].ok) good++; });
      var pct = scored.length ? good / scored.length : 1, C = 2 * Math.PI * 52;
      var msg = pct >= .8 ? t('q_good') : pct >= .5 ? t('q_mid') : t('q_low');
      var label = good + '/' + scored.length, prevBest = store.get('de-best-' + Q.key), pb = prevBest ? parseInt(prevBest, 10) : -1;
      if (good > pb) store.set('de-best-' + Q.key, label);
      html = '<div class="qbox"><span class="kicker">' + t('q_res') + '</span><div class="ring"><svg width="124" height="124" viewBox="0 0 124 124" role="img" aria-label="' + label + '"><circle cx="62" cy="62" r="52" fill="none" style="stroke:var(--line2)" stroke-width="5"/><circle cx="62" cy="62" r="52" fill="none" style="stroke:' + (pct >= .5 ? 'var(--good)' : 'var(--bad)') + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - pct)).toFixed(1) + '" transform="rotate(-90 62 62)"/>' +
        '<text x="62" y="71" text-anchor="middle" font-family="Literata, Georgia, serif" font-style="italic" font-size="32" style="fill:var(--head)">' + label + '</text></svg>' +
        '<div><h3 class="qtext" tabindex="-1" data-focus>' + msg + '</h3><p class="muted">' + t('q_score').replace('%g', good).replace('%s', scored.length) + (scored.length < n ? ' ' + t('q_noscore') : '') + '</p></div></div>' +
        '<ul class="review">' + Q.qs.map(function (x, i) {
          if (x.type === 'think') return '<li><span class="mk">✎</span><div><p>' + esc(x.q) + '</p><blockquote>' + esc((Q.ans[i] && Q.ans[i].text) || t('q_noans')) + '</blockquote></div></li>';
          var ok2 = Q.ans[i] && Q.ans[i].ok;
          return '<li class="' + (ok2 ? 'ok' : 'no') + '"><span class="mk">' + (ok2 ? '✓' : '✗') + '</span><div><p>' + esc(x.q) + '</p><p class="a">' + t('q_answer') + ': ' + esc(x.options[x.answer]) + '</p></div></li>';
        }).join('') + '</ul><div class="qact"><button class="btn" type="button" data-act="retry">' + t('q_retry') + '</button><a class="btn ghost" href="#activities">' + t('q_all') + '</a></div></div>';
    }
    box.innerHTML = html;
    var f = $('[data-focus]', box); if (f && focus) { f.focus({ preventScroll: true }); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-act]'); if (!b || !Q) return;
    var act = b.dataset.act;
    if (act === 'start') { Q.stage = 'q'; paintQuiz(true); }
    else if (act === 'pick') {
      if (Q.pick != null) return; Q.pick = +b.dataset.i; var q = Q.qs[Q.i]; Q.ans[Q.i] = { ok: Q.pick === q.answer }; paintQuiz(false);
      var fb = $('#quiz .fb'); if (fb) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    else if (act === 'next') { Q.i++; Q.pick = null; if (Q.i >= Q.qs.length) Q.stage = 'res'; paintQuiz(true); }
    else if (act === 'think') { var ta = $('#think-ans'); Q.ans[Q.i] = { text: ta ? ta.value.trim() : '' }; Q.i++; Q.pick = null; if (Q.i >= Q.qs.length) Q.stage = 'res'; paintQuiz(true); }
    else if (act === 'retry') { Q.qs = Q.build(); Q.i = 0; Q.ans = []; Q.pick = null; Q.stage = 'q'; paintQuiz(true); }
  });

  /* ------------------------------- views ------------------------------- */
  function phead(kicker, h1, p) { return '<section class="phead">' + stamps('page') + '<div class="wrap"><span class="kicker">' + kicker + '</span><h1>' + h1 + '</h1>' + (p ? '<p>' + p + '</p>' : '') + '</div></section>'; }
  function secHead(k, h, link) { return '<div class="sec-head"><div><span class="kicker">' + k + '</span><h2>' + h + '</h2></div>' + (link || '') + '</div>'; }
  function topicName(id) { return esc(loc(topicOf(id).name)); }
  function counts(tp) {
    return S.episodes.filter(function (e) { return e.topic === tp.id; }).length + ' ' + t('n_ep') + ' · ' + S.articles.filter(function (a) { return a.topic === tp.id; }).length + ' ' + t('n_ar');
  }
  function topicCard(tp) { return '<a class="tcard" href="#topic-' + tp.id + '">' + art(tp, '', '', false) + '<h3>' + esc(loc(tp.name)) + '</h3><p>' + esc(loc(tp.blurb)) + '</p><span class="count">' + counts(tp) + '</span></a>'; }
  function epCard(e) {
    return '<article class="ecard">' + art(e, '', '', false) + '<div class="ecard-body"><div class="meta">' + lvBadge(e.level) + '<span>' + topicName(e.topic) + '</span></div>' +
      '<h3><a href="#episode-' + e.id + '">' + esc(e.title) + '</a></h3><p class="desc">' + esc(loc(e.description)) + '</p><div class="ecard-foot">' + playerHTML(e) +
      '<div style="display:flex;gap:1.2rem;flex-wrap:wrap"><a class="tlink" href="#episode-' + e.id + '">' + t('ep_page') + ' ' + I.arrow + '</a><a class="tlink" href="#practice-ep-' + e.id + '">' + t('take_quiz') + ' ' + I.arrow + '</a></div></div></div></article>';
  }
  function arCard(a) {
    return '<a class="acard" href="#article-' + a.id + '">' + art(a, '', '', false) + '<div class="tx"><div class="meta">' + lvBadge(a.level) + '<span>' + a.readMin + ' ' + t('min_read') + '</span>' + (a.draft ? '<span class="badge warn">' + t('draft') + '</span>' : '') + '</div><h3>' + esc(a.title) + '</h3><p class="i">' + esc(a.intro) + '</p></div></a>';
  }
  function viewHome() {
    var E = S.episodes, feat = E[0];
    var latestA = S.articles.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).slice(0, 3);
    var h = '<div class="view"><section class="hero">' + stamps('hero') + '<div class="wrap hero-grid"><div><span class="kicker">' + t('hero_kicker') + '</span><h1>' + t('hero_h1') + '</h1><p class="lede">' + t('hero_lede') + '</p>' +
      '<div class="hero-cta"><a class="btn" href="#podcast">' + t('b_listen') + ' ' + I.arrow + '</a><a class="btn ghost" href="#articles">' + t('b_read') + '</a><a class="btn ghost" href="' + esc(S.telegramUrl) + '" target="_blank" rel="noopener">' + t('b_channel') + ' ↗</a></div></div>' +
      '<figure class="hero-art">' + art({ art: 'neuro', seed: 7, title: 'Neurons' }, '', '', true) + '<figcaption class="plate">' + t('plate') + '</figcaption></figure></div></section>';
    h += '<section class="wrap sec tight">' + secHead(t('lv_k'), t('lv_t')) + '<div class="lgrid">' + S.levels.map(function (lv) {
      var ne = S.episodes.filter(function (e) { return e.level === lv.id; }).length, na = S.articles.filter(function (a) { return a.level === lv.id; }).length;
      return '<a class="lcard" href="#podcast-' + lv.id + '"><span class="lv">' + esc(lv.label) + '</span><h3 style="font-style:normal;font-family:var(--sans);font-weight:700;color:var(--ink);font-size:1.1rem">' + esc(loc(lv.name)) + '</h3><p>' + esc(loc(lv.blurb)) + '</p><span class="meta">' + ne + ' ' + t('n_ep') + dot + na + ' ' + t('n_ar') + '</span></a>';
    }).join('') + '</div></section>';
    h += '<section class="wrap sec tight">' + secHead(t('k_podcast'), t('new_ep'), '<a class="tlink" href="#podcast">' + t('all_ep') + ' ' + I.arrow + '</a>') + '<div class="egrid three">' + E.slice(0, 3).map(epCard).join('') + '</div></section>';
    h += '<section class="sec alt"><div class="wrap">' + secHead(t('how_k'), t('how_t')) + '<div class="steps">' +
      [['s1t', 's1d', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 14v-2a8 8 0 0116 0v2M4 14h3v5H5a1 1 0 01-1-1zM20 14h-3v5h2a1 1 0 001-1z"/></svg>'], ['s2t', 's2d', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11"/></svg>'], ['s3t', 's3d', '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>']].map(function (s) { return '<div class="step"><span class="ico">' + s[2] + '</span><h3>' + t(s[0]) + '</h3><p>' + t(s[1]) + '</p></div>'; }).join('') + '</div></div></section>';
    h += '<section class="wrap sec">' + secHead(t('topics_k'), t('topics_t'), '<a class="tlink" href="#explore">' + t('all_topics_l') + ' ' + I.arrow + '</a>') + '<div class="tgrid">' + S.topics.map(topicCard).join('') + '</div></section>';
    h += '<section class="wrap sec tight">' + secHead(t('art_k'), t('new_ar'), '<a class="tlink" href="#articles">' + t('all_ar') + ' ' + I.arrow + '</a>') + '<div class="egrid three">' + latestA.map(arCard).join('') + '</div></section>';
    h += '<section class="band">' + stamps('band') + '<div class="wrap band-in"><span class="kicker">Telegram</span><h2>' + t('band_t') + '</h2><a class="btn" href="' + esc(S.telegramUrl) + '" target="_blank" rel="noopener">' + t('band_b') + ' ' + I.arrow + '</a></div></section></div>';
    return h;
  }

  function viewPodcast(sel) {
    var h = '<div class="view">' + phead(t('pod_k'), t('pod_h1'), t('pod_p')) + '<div class="wrap">';
    S.levels.forEach(function (lv) {
      var list = S.episodes.filter(function (e) { return e.level === lv.id; });
      h += '<section class="lsec" id="sec-' + lv.id + '"><div class="lsec-head"><h2>' + esc(lv.label) + '</h2><span class="badge">' + esc(loc(lv.name)) + '</span><p>' + esc(loc(lv.blurb)) + '</p></div>' +
        (list.length ? '<div class="egrid">' + list.map(epCard).join('') + '</div>' : '<div class="soon"><span>' + t('soon_t') + '</span><a class="btn ghost" href="' + esc(S.telegramUrl) + '" target="_blank" rel="noopener">' + t('soon_b') + ' ↗</a></div>') + '</section>';
    });
    return h + '</div><div style="height:70px"></div></div>';
  }

  function glossHTML(g) { return '<div class="gloss">' + g.map(function (x) { return '<div class="gl"><b>' + esc(x[0]) + '</b><span class="ru">' + esc(x[1]) + '</span><span class="df">' + esc(x[2]) + '</span></div>'; }).join('') + '</div>'; }
  function refsHTML(list) { return '<ol class="refs">' + list.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>'; }

  function viewEpisode(id) {
    var e = byId(S.episodes, id); if (!e) return viewMissing();
    var it = Object.assign({ _k: 'ep' }, e), other = LANG === 'ru' ? e.description.en : e.description.ru;
    Qsrc = { key: keyOf(it), title: e.title, draft: e.quizDraft, build: function () { return buildItemQuiz(it); } };
    var more = S.episodes.filter(function (x) { return x.id !== e.id; }).slice(0, 2);
    return '<div class="view"><div class="wrap" style="padding-top:clamp(24px,4vw,48px)"><div class="crumbs"><a href="#podcast">' + t('back_pod') + '</a><span>/</span><a href="#podcast-' + e.level + '">' + esc(levelOf(e.level).label) + '</a></div>' +
      '<section class="ep-hero"><div><div class="meta">' + lvBadge(e.level) + '<span>' + topicName(e.topic) + '</span></div><h1>' + esc(e.title) + '</h1><p class="desc">' + esc(loc(e.description)) + '</p>' +
      '<details class="ru-more"><summary>' + t(LANG === 'ru' ? 'ru_more_en' : 'ru_more_ru') + '</summary><p>' + esc(other) + '</p></details>' + playerHTML(e) + '</div>' + art(e, '', '', true) + '</section>' +
      '<section class="blk">' + secHead(t('vocab_k'), t('vocab_ep')) + glossHTML(e.glossary) + '</section>' +
      '<section class="blk" id="practice">' + secHead(t('check_k'), t('check_h')) + quizShell() + '</section>' +
      (e.refs ? '<section class="blk"><div class="narrow">' + '<span class="kicker">' + t('further') + '</span><div style="height:1rem"></div>' + refsHTML(e.refs) + '<p class="refs-note">' + t('refs_note_ep') + '</p></div></section>' : '') +
      '<section class="blk">' + secHead(t('k_podcast'), t('more_ep')) + '<div class="egrid">' + more.map(epCard).join('') + '</div></section></div></div>';
  }

  var F = { art: { t: 'all', l: 'all', q: '' } };
  function chips(which, field, vals, cur) {
    return '<div class="chips" role="group">' + vals.map(function (v) { return '<button class="chip" type="button" data-f="' + which + '" data-fld="' + field + '" data-val="' + v[0] + '" aria-pressed="' + (cur === v[0]) + '">' + esc(v[1]) + '</button>'; }).join('') + '</div>';
  }
  function viewArticles() {
    return '<div class="view">' + phead(t('art_k'), t('art_h1'), t('art_p')) + '<section class="wrap"><div class="controls"><input class="search" id="q-art" type="search" placeholder="' + esc(t('search_ph')) + '" aria-label="' + esc(t('search_ph')) + '" value="' + esc(F.art.q) + '">' +
      '<div id="ch-t"></div><div id="ch-l"></div></div><div id="list"></div></section><div style="height:80px"></div></div>';
  }
  function paintArticles() {
    $('#ch-t').innerHTML = chips('art', 't', [['all', t('all_topics_l')]].concat(S.topics.map(function (x) { return [x.id, loc(x.name)]; })), F.art.t);
    $('#ch-l').innerHTML = chips('art', 'l', [['all', t('all_levels')]].concat(S.levels.map(function (x) { return [x.id, x.label]; })), F.art.l);
    var q = F.art.q.trim().toLowerCase(), html = '';
    S.topics.forEach(function (tp) {
      if (F.art.t !== 'all' && F.art.t !== tp.id) return;
      var list = S.articles.filter(function (a) {
        if (a.topic !== tp.id) return false; if (F.art.l !== 'all' && a.level !== F.art.l) return false;
        return !q || (a.title + ' ' + a.intro + ' ' + (a.glossary || []).map(function (g) { return g[0] + ' ' + g[1]; }).join(' ')).toLowerCase().indexOf(q) > -1;
      });
      if (list.length) html += '<div class="tgroup"><div class="tgroup-head"><h2>' + esc(loc(tp.name)) + '</h2><i></i></div><div class="egrid three">' + list.map(arCard).join('') + '</div></div>';
    });
    $('#list').innerHTML = html || '<p class="empty">' + t('none') + '</p>'; hydrateArt();
  }

  function viewArticle(id) {
    var a = byId(S.articles, id); if (!a) return viewMissing();
    var it = Object.assign({ _k: 'ar' }, a), tp = topicOf(a.topic);
    Qsrc = { key: keyOf(it), title: a.title, draft: false, build: function () { return buildItemQuiz(it); } };
    var body = a.body.map(function (b) { if (typeof b === 'string') return '<p>' + esc(b) + '</p>'; if (b.h) return '<h2>' + esc(b.h) + '</h2>'; if (b.quote) return '<blockquote>' + esc(b.quote) + '</blockquote>'; return ''; }).join('');
    var next = S.articles.filter(function (x) { return x.id !== a.id; }).slice(0, 3);
    return '<div class="view"><article class="wrap"><header class="a-head"><div class="crumbs"><a href="#articles">' + t('back_art') + '</a><span>/</span><a href="#topic-' + tp.id + '">' + esc(loc(tp.name)) + '</a></div>' +
      '<div class="meta">' + lvBadge(a.level) + '<span>' + esc(loc(tp.name)) + '</span>' + dot + '<span>' + a.readMin + ' ' + t('min_read') + '</span>' + (a.draft ? '<span class="badge warn">' + t('draft') + '</span>' : '') + '</div>' +
      '<h1>' + esc(a.title) + '</h1><p class="intro">' + esc(a.intro) + '</p></header><div class="a-cover">' + art(a, '', '', true) + '</div><div class="prose">' + body + '</div>' +
      '<section class="blk" style="margin-top:3rem">' + secHead(t('vocab_k'), t('vocab_ar')) + glossHTML(a.glossary) + '</section>' +
      '<section class="blk" id="practice">' + secHead(t('check_k'), t('check_h')) + quizShell() + '</section>' +
      '<section class="blk"><div class="narrow"><span class="kicker">' + t('refs_h') + '</span><div style="height:1rem"></div>' + refsHTML(a.refs || []) + (a.draft ? '<p class="refs-note">' + t('refs_note_ar') + '</p>' : '') + '</div></section>' +
      '<section class="blk">' + secHead(t('art_k'), t('new_ar')) + '<div class="egrid three">' + next.map(arCard).join('') + '</div></section></article></div>';
  }

  function viewWords() {
    return '<div class="view">' + phead(t('words_k'), t('words_h1'), t('words_p')) + '<section class="wrap"><div class="controls"><input class="search" id="q-w" type="search" placeholder="' + esc(t('words_search')) + '" aria-label="' + esc(t('words_search')) + '"><div id="ch-wl"></div>' +
      '<div><a class="btn" href="#words-practice">' + t('words_prac') + ' ' + I.arrow + '</a></div></div><div id="wlist"></div></section><div style="height:80px"></div></div>';
  }
  var WF = { l: 'all', q: '' };
  function paintWords() {
    $('#ch-wl').innerHTML = chips('w', 'l', [['all', t('all_levels')]].concat(S.levels.map(function (x) { return [x.id, x.label]; })), WF.l);
    var q = WF.q.trim().toLowerCase();
    var list = globalWords().filter(function (g) { var it = g[3]; if (WF.l !== 'all' && it.level !== WF.l) return false; return !q || (g[0] + ' ' + g[1] + ' ' + g[2]).toLowerCase().indexOf(q) > -1; }).sort(function (a, b) { return a[0].localeCompare(b[0]); });
    $('#wlist').innerHTML = list.length ? list.map(function (g) { var it = g[3]; return '<div class="wrow"><b>' + esc(g[0]) + '</b><span class="ru">' + esc(g[1]) + '</span><span class="df">' + esc(g[2]) + '</span><a href="' + hrefOf(it) + '">' + esc(levelOf(it.level).label) + ' · ' + t('from') + ' ' + (it._k === 'ep' ? t('k_podcast') : t('k_article')) + '</a></div>'; }).join('') : '<p class="empty">' + t('none') + '</p>';
  }
  function viewWordsPractice() {
    Qsrc = { key: 'words', title: t('words_quiz_t'), draft: false, build: buildWordsQuiz };
    return '<div class="view"><div class="wrap" style="padding-top:clamp(24px,4vw,48px);padding-bottom:90px"><div class="crumbs"><a href="#words">' + t('words_k') + '</a></div><span class="kicker">' + t('words_quiz_d') + '</span><div style="height:1.4rem"></div>' + quizShell() + '</div></div>';
  }

  function viewActivities() {
    var h = '<div class="view">' + phead(t('act_k'), t('act_h1'), t('act_p')) + '<div class="wrap" style="padding-bottom:90px"><a class="lcard" href="#words-practice" style="margin-bottom:10px"><span class="kicker">' + t('words_k') + '</span><h3>' + t('act_words_t') + '</h3><p>' + t('act_words_d') + '</p></a>';
    S.levels.forEach(function (lv) {
      var list = items().filter(function (it) { return it.level === lv.id; });
      if (!list.length) return;
      h += '<section class="lsec"><div class="lsec-head"><h2>' + esc(lv.label) + '</h2><span class="badge">' + esc(loc(lv.name)) + '</span></div><div class="rows">' + list.map(function (it) {
        var n = (it.quiz || []).length + (it.vocabQuiz || 0);
        return '<a class="row" href="#practice-' + keyOf(it) + '">' + art(it, '', '', false) + '<div class="row-body"><div class="meta"><span class="badge">' + (it._k === 'ep' ? t('k_podcast') : t('k_article')) + '</span><span>' + topicName(it.topic) + '</span>' + dot + '<span>' + n + ' ' + t('qn') + '</span></div><h3>' + esc(it.title) + '</h3></div><span class="cta tlink">' + t('start') + ' ' + I.arrow + '</span></a>';
      }).join('') + '</div></section>';
    });
    return h + '</div></div>';
  }

  function viewExplore() {
    return '<div class="view">' + phead(t('explore_k'), t('explore_h1'), t('explore_p')) + '<section class="wrap"><input class="search" id="gq" type="search" placeholder="' + esc(t('search_all')) + '" aria-label="' + esc(t('search_all')) + '" style="max-width:640px"><div id="gres" style="margin-top:14px"></div></section>' +
      '<section class="wrap sec"><div class="tgrid">' + S.topics.map(topicCard).join('') + '</div></section></div>';
  }
  function paintGlobal(q) {
    var res = $('#gres'); q = q.trim().toLowerCase(); if (!q) { res.innerHTML = ''; return; }
    var hits = [];
    S.topics.forEach(function (tp) { hits.push({ k: t('k_topic'), href: '#topic-' + tp.id, title: loc(tp.name), text: loc(tp.blurb), hay: loc(tp.name) + loc(tp.blurb) }); });
    items().forEach(function (it) { hits.push({ k: it._k === 'ep' ? t('k_podcast') : t('k_article'), href: hrefOf(it), title: it.title, text: loc(it.description) || it.intro, hay: it.title + ' ' + (loc(it.description) || it.intro) + ' ' + loc(topicOf(it.topic).name) + ' ' + (it.glossary || []).map(function (g) { return g[0] + ' ' + g[1]; }).join(' ') }); });
    hits = hits.filter(function (x) { return x.hay.toLowerCase().indexOf(q) > -1; });
    res.innerHTML = hits.length ? hits.map(function (x) { return '<a class="hit" href="' + x.href + '"><span class="meta">' + esc(x.k) + '</span><h4>' + esc(x.title) + '</h4><p>' + esc(x.text).slice(0, 160) + '</p></a>'; }).join('') : '<p class="empty">' + t('none') + '</p>';
  }
  function viewTopic(id) {
    var tp = byId(S.topics, id); if (!tp) return viewMissing();
    var eps = S.episodes.filter(function (e) { return e.topic === id; }), ars = S.articles.filter(function (a) { return a.topic === id; });
    var i = S.topics.indexOf(tp), prev = S.topics[(i + S.topics.length - 1) % S.topics.length], next = S.topics[(i + 1) % S.topics.length];
    return '<div class="view"><div class="wrap" style="padding-top:clamp(24px,4vw,48px)"><div class="crumbs"><a href="#explore">' + t('explore_k') + '</a><span>/</span><span>' + esc(loc(tp.name)) + '</span></div>' +
      '<section class="t-hero"><div><span class="kicker">' + counts(tp) + '</span><h1>' + esc(loc(tp.name)) + '</h1><p class="intro">' + esc(loc(tp.blurb)) + '</p></div>' + art(tp, '', '', true) + '</section>' +
      (eps.length ? '<section class="blk">' + secHead(t('k_podcast'), t('new_ep')) + '<div class="egrid">' + eps.map(epCard).join('') + '</div></section>' : '') +
      (ars.length ? '<section class="blk">' + secHead(t('art_k'), t('new_ar')) + '<div class="egrid three">' + ars.map(arCard).join('') + '</div></section>' : '') +
      '<div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;padding:30px 0 80px;border-top:1px solid var(--line)"><a class="tlink" href="#topic-' + prev.id + '">← ' + esc(loc(prev.name)) + '</a><a class="tlink" href="#topic-' + next.id + '">' + esc(loc(next.name)) + ' →</a></div></div></div>';
  }
  function viewAbout() {
    var Ab = S.about;
    return '<div class="view">' + phead(t('about_k'), t('about_h1'), t('about_p')) + '<section class="wrap"><div class="a-grid">' +
      '<div class="ph wide"><span class="kicker">' + t('mission') + '</span><p class="big">' + esc(loc(Ab.mission)) + '</p></div>' +
      '<div class="ph"><span class="kicker">' + t('founder') + '</span><div class="person">' + art({ art: 'cells', seed: 14, title: Ab.founderName, image: Ab.founderImage || '' }, '', '', false) + '<div><h3>' + esc(Ab.founderName) + '</h3><p class="muted">' + esc(loc(Ab.founderRole)) + '</p></div></div><p class="muted">' + esc(loc(Ab.founderBio)) + '</p></div>' +
      '<div class="ph"><span class="kicker">' + t('vision') + '</span><p class="muted">' + esc(loc(Ab.vision)) + '</p></div>' +
      '<div class="ph solid"><span class="kicker">' + t('expect') + '</span><div class="pr">' + Ab.principles.map(function (p) { return '<div><strong>' + esc(loc(p.t)) + '</strong><span>' + esc(loc(p.d)) + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="ph solid contact"><span class="kicker">' + t('contact') + '</span><dl style="margin:0"><dt>' + t('tg_channel') + '</dt><dd><a href="' + esc(S.telegramUrl) + '" target="_blank" rel="noopener">t.me/talking_cells ↗</a></dd>' +
      '<dt>' + t('email') + '</dt><dd><span id="mail">' + esc(S.email) + '</span><button class="copy" type="button" data-copy="' + esc(S.email) + '">' + t('copy') + '</button></dd></dl>' +
      '<a class="btn" href="' + esc(S.telegramUrl) + '" target="_blank" rel="noopener" style="align-self:flex-start">' + t('join') + ' ' + I.arrow + '</a></div></div></section><div style="height:90px"></div></div>';
  }
  function viewMissing() { return '<div class="view">' + phead('404', t('nf_t'), '') + '<div class="wrap" style="padding-bottom:90px"><a class="btn" href="#home">' + t('nf_b') + ' ' + I.arrow + '</a></div></div>'; }

  /* ------------------------------- shell ------------------------------- */
  var NAV = [['home', 'nav_home'], ['podcast', 'nav_podcast'], ['articles', 'nav_articles'], ['explore', 'nav_explore'], ['words', 'nav_words'], ['activities', 'nav_quiz'], ['about', 'nav_about']];
  function paintShell() {
    var links = NAV.map(function (n) { return '<a href="#' + n[0] + '" data-nav="' + n[0] + '">' + t(n[1]) + '</a>'; }).join('');
    $('#nav').innerHTML = links; $('#dnav').innerHTML = links;
    $('#foot').innerHTML = '<div><a class="brand" href="#home"><b>Talking</b> Cells</a><p>' + t('footer_p') + '</p></div><nav aria-label="Footer">' + NAV.slice(1).map(function (n) { return '<a href="#' + n[0] + '">' + t(n[1]) + '</a>'; }).join('') + '<a href="' + esc(S.telegramUrl) + '" target="_blank" rel="noopener">Telegram ↗</a></nav>';
    $('#langBtn').textContent = LANG === 'ru' ? 'EN' : 'RU';
    $('#langBtn').setAttribute('aria-label', LANG === 'ru' ? 'Switch to English' : 'Переключить на русский');
    document.documentElement.lang = LANG;
    $$('#drawer a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  }
  function route() { var h = (location.hash || '#home').slice(1) || 'home', i = h.indexOf('-'); return { kind: i < 0 ? h : h.slice(0, i), id: i < 0 ? '' : h.slice(i + 1) }; }
  function setNav(g) { $$('[data-nav]').forEach(function (a) { if (a.dataset.nav === g) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }
  function closeDrawer() { var d = $('#drawer'), b = $('#burger'); d.hidden = true; b.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; }
  var readbar = $('#readbar'), onScroll = null;

  function render(keepScroll) {
    stopAudio(); closeDrawer(); Q = null; Qsrc = null;
    if (onScroll) { window.removeEventListener('scroll', onScroll); onScroll = null; } readbar.hidden = true;
    var r = route(), html, group = r.kind, scrollTo = null, prac = false;
    switch (r.kind) {
      case 'home': html = viewHome(); break;
      case 'podcast': html = viewPodcast(r.id); if (r.id) scrollTo = '#sec-' + r.id; break;
      case 'episode': html = viewEpisode(r.id); group = 'podcast'; break;
      case 'articles': html = viewArticles(); break;
      case 'article': html = viewArticle(r.id); group = 'articles'; break;
      case 'words': html = r.id === 'practice' ? viewWordsPractice() : viewWords(); break;
      case 'activities': html = viewActivities(); break;
      case 'practice': {
        var it = findItem(r.id);
        if (!it) { html = viewMissing(); group = ''; } else { html = it._k === 'ep' ? viewEpisode(it.id) : viewArticle(it.id); group = it._k === 'ep' ? 'podcast' : 'articles'; scrollTo = '#practice'; prac = true; }
        break;
      }
      case 'explore': html = viewExplore(); break;
      case 'topic': html = viewTopic(r.id); group = 'explore'; break;
      case 'about': html = viewAbout(); break;
      default: html = viewMissing(); group = '';
    }
    app.innerHTML = html; setNav(r.kind === 'practice' ? group : group === 'words' ? 'words' : group);
    if (!keepScroll) window.scrollTo(0, 0);
    if (r.kind === 'articles') paintArticles();
    if (r.kind === 'words' && r.id !== 'practice') paintWords();
    if (Qsrc && $('#quiz')) startQuiz(Qsrc);
    if (r.kind === 'episode' || (r.kind === 'practice' && r.id.indexOf('ep-') === 0)) { var eid = r.kind === 'episode' ? r.id : r.id.slice(3); getAudio(eid); }
    if (r.kind === 'article' || (r.kind === 'practice' && r.id.indexOf('ar-') === 0)) {
      readbar.hidden = false;
      onScroll = function () { var el = $('.prose'); if (!el) return; var rect = el.getBoundingClientRect(), total = rect.height - window.innerHeight * .6, done = Math.min(Math.max(-rect.top + window.innerHeight * .2, 0), total); $('i', readbar).style.width = (total > 0 ? done / total * 100 : 100) + '%'; };
      window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    }
    requestAnimationFrame(function () { hydrateArt(); if (scrollTo && !keepScroll) setTimeout(function () { var el = $(scrollTo); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80); });
  }

  /* ---------------------------- global listeners ---------------------------- */
  document.addEventListener('click', function (ev) {
    var c = ev.target.closest('[data-f]');
    if (c) { if (c.dataset.f === 'art') { F.art[c.dataset.fld] = c.dataset.val; paintArticles(); } else { WF[c.dataset.fld] = c.dataset.val; paintWords(); } return; }
    var cp = ev.target.closest('[data-copy]');
    if (cp) {
      var txt = cp.dataset.copy, done = function () { cp.textContent = t('copied'); setTimeout(function () { cp.textContent = t('copy'); }, 1500); };
      try { navigator.clipboard.writeText(txt).then(done, function () { selectMail(); }); } catch (e) { selectMail(); }
    }
  });
  function selectMail() { var m = $('#mail'); if (!m) return; var r = document.createRange(); r.selectNodeContents(m); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }
  document.addEventListener('input', function (ev) {
    var x = ev.target;
    if (x.id === 'q-art') { F.art.q = x.value; paintArticles(); } else if (x.id === 'q-w') { WF.q = x.value; paintWords(); } else if (x.id === 'gq') paintGlobal(x.value);
  });
  $('#burger').addEventListener('click', function () { var d = $('#drawer'), open = d.hidden; d.hidden = !open; this.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; });
  $('#langBtn').addEventListener('click', function () { LANG = LANG === 'ru' ? 'en' : 'ru'; store.set('de-lang', LANG); paintShell(); setNav(route().kind); render(true); });
  function effectiveTheme() { var a = document.documentElement.getAttribute('data-theme'); return a || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  var savedTheme = store.get('de-theme'); if (savedTheme === 'dark' || savedTheme === 'light') document.documentElement.setAttribute('data-theme', savedTheme);
  $('#themeBtn').addEventListener('click', function () { var n = effectiveTheme() === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', n); store.set('de-theme', n); });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closeDrawer(); });
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(hydrateArt, 250); });
  window.addEventListener('hashchange', function () { render(false); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { $$('.art[data-kind]').forEach(function (el) { el.dataset.done = ''; }); hydrateArt(); });
  paintShell(); render(false);
})();
