(() => {
  'use strict';
  const { text } = window.CP;
  const $ = selector => document.querySelector(selector);
  // Practice uses the learner's chosen band. Placement always uses the first
  // three items in each band, in a fixed order. These are ClassPro items.
  function item(prompt, options, answer, topic, zh, en, ru) {
    return { prompt, options: options.split('/'), answer, topic, why: [zh, en, ru] };
  }
  const bank = {
    1: [
      item('我想买一_书。', '杯/本/口', 1, '本',
        '数书用“本”，比如“一本书”。', 'Use 本 to count books. 一本书 means “one book”.', 'Книги считают со словом 本. 一本书 значит «одна книга».'),
      item('你叫_名字？', '什么/哪儿/几', 0, '你好',
        '问名字用“什么”，问地点才用“哪儿”。', 'Use 什么 to ask someone’s name. 哪儿 asks about a place.', 'Чтобы спросить имя, используйте 什么. Слово 哪儿 означает «где».'),
      item('我的书_桌子上。', '有/去/在', 2, '学校',
        '“在”后面接地点。“在桌子上”说明书的位置。', '在 introduces a location. 在桌子上 means “on the table”.', 'После 在 указывают место. 在桌子上 значит «на столе».'),
      item('我在学校_汉语。', '学习/吃/坐', 0, '学习',
        '说学什么，用“学习”加学习的内容。', '学习 is “to study”. The subject you study comes after it.', '学习 означает «изучать». После глагола ставят название предмета.'),
      item('你是我的好_。', '今天/朋友/明天', 1, '朋友',
        '“好朋友”指和你关系很亲近的人。', '好朋友 means “a close friend”.', '好朋友 означает «близкий друг».'),
      item('我吃完饭_。', '在/很/了', 2, '了',
        '“吃完”表示吃到结束，句末的“了”说明现在已经吃完。', '完 indicates completion. 了 signals that the meal is now over.', '完 указывает на завершение действия, а 了 в конце фразы — на новое состояние.'),
      item('我_中国人，你呢？', '是/谁/几', 0, '你好',
        '用“是”介绍身份或国籍。', 'Use 是 to state an identity or nationality.', 'Слово 是 помогает представиться и назвать свою страну.'),
      item('我们一起去_上课吧。', '时候/学校/名字', 1, '学校',
        '“去”后面接地点，再说去那里做什么。', 'Say 去, the destination, then what you will do there.', 'После 去 назовите место, затем цель поездки.')
    ],
    2: [
      item('我没去_北京。', '着/过/得', 1, '过',
        '“没……过”表示以前没有这种经历。', '没…过 means you have never had that experience.', '没…过 значит, что у вас ещё не было такого опыта.'),
      item('这本书_那本书贵十块钱。', '给/从/比', 2, '比',
        '用“比”引出比较对象，再说贵多少。', '比 introduces the item you compare with. The difference goes after 贵.', 'После 比 назовите предмет для сравнения, а после 贵 — разницу в цене.'),
      item('你今天_去学校吗？', '还/把/遍', 0, '学校',
        '这里的“还”表示想确认原来的安排有没有改变。', '还 here asks if the plan to go to school still holds.', 'Здесь 还 помогает уточнить, остались ли планы в силе.'),
      item('他已经到学校_。', '地/了/比', 1, '了',
        '“已经……了”说明事情已经发生。', '已经…了 marks a change that has already happened.', '已经…了 показывает, что изменение уже произошло.'),
      item('从我家_学校要十分钟。', '比/对/到', 2, '学校',
        '“从……到……”说明起点和终点。', '从…到… marks the start and end of a journey.', '从…到… указывает начальную и конечную точки пути.')
    ],
    3: [
      item('明天我先复习生词，_做练习。', '又/最/再', 2, '先…再…',
        '“先……再……”表示动作的顺序。', '先…再… gives the order of actions.', 'Конструкция 先……再…… задаёт порядок действий.'),
      item('虽然下雨了，_他还是来了。', '但是/所以/因为', 0, '虽然…但是…',
        '“虽然……但是……”表示转折。下雨了，他却没有改变计划。', '虽然…但是… expresses contrast. Despite the rain, he still came.', '虽然……但是…… выражает противопоставление. Несмотря на дождь, он всё-таки пришёл.'),
      item('请_护照放在桌子上。', '被/把/从', 1, '把',
        '“把”后面接要移动的东西，“放在桌子上”说明最后的位置。', 'Put the object after 把. 放在桌子上 tells us where to put it.', 'После 把 назовите предмет. 放在桌子上 показывает, куда его нужно положить.'),
      item('明天考昨天学过的生词，今晚我要_一下。', '复习/出发/请假', 0, '复习',
        '已经学过的内容再学一遍，叫“复习”。', '复习 means to go over something you have already learnt.', '复习 значит «повторить то, что вы уже учили».'),
      item('老师还没讲第四课，让我们提前_一下。', '打扫/迟到/预习', 2, '预习',
        '上课前先看看新内容，叫“预习”。', '预习 means to preview new material before class.', '预习 означает знакомство с новым материалом до занятия.'),
      item('这件事我已经跟你说_两次了。', '得/过/着', 1, '过',
        '“说过两次”指以前有过两次这样的经历。', '说过两次 means you have mentioned it twice before.', '说过两次 значит «до этого уже говорил два раза».')
    ],
    4: [
      item('我的自行车昨天_人骑走了。', '被/向/把', 0, '被',
        '“自行车”是被骑走的东西，用“被”引出做动作的人。', 'The bike receives the action. 被 introduces the person who rode it away.', 'Велосипед — объект действия. После 被 стоит тот, кто его увёз.'),
      item('即使明天下雨，我们_要按时出发。', '才/却/也', 2, '虽然…但是…',
        '“即使……也……”表示即便条件改变，决定仍然不变。', '即使…也… means “even if”. The plan stays the same.', '即使……也…… значит «даже если». Решение остаётся в силе.'),
      item('只要每天坚持练习，发音_会有进步。', '却/就/反而', 1, '学习',
        '“只要……就……”表示前面的条件足以带来后面的结果。', '只要…就… means “as long as”. The first part is enough for the result to follow.', '只要……就…… задаёт условие, которого достаточно для результата.'),
      item('他不但会说中文，_能用中文写文章。', '于是/而且/否则', 1, '学习',
        '“不但……而且……”在前一点的基础上再补充一点。', '不但…而且… adds a further point, like “not only … but also”.', '不但……而且…… добавляет ещё один факт, как «не только … но и».'),
      item('为了_迟到，我今天提前半小时出了门。', '避免/增加/举行', 0, '学校',
        '“避免”表示设法不让不希望的事情发生。', '避免 means to prevent something undesirable from happening.', '避免 означает «избежать нежелательного события».'),
      item('与其一直担心考试，_现在就开始复习。', '并且/除非/不如', 2, '复习',
        '“与其……不如……”用来说明第二个选择更合适。', '与其…不如… presents the second option as preferable.', 'Конструкция 与其……不如…… показывает, что второй выбор лучше.')
    ]
  };

  const form = $('#placement-form');
  const nameInput = $('#student-name');
  const idInput = $('#student-id');
  const levels = [...document.querySelectorAll('[data-test]')];
  const session = $('.session');
  const placementTasks = [1, 2, 3, 4].flatMap(level => bank[level].slice(0, 3).map(question => ({level, question})));
  let mode = 'auto', run = null;

  function validate() {
    const missing = [nameInput, idInput].filter(field => !field.value.trim());
    for (const field of [nameInput, idInput]) field.setAttribute('aria-invalid', missing.includes(field));
    $('#placement-error').textContent = !missing.length ? '' : missing[0] === nameInput
      ? text('请填写学生姓名。', 'Enter your full name.', 'Укажите имя и фамилию.')
      : text('请填写班级或学号。', 'Enter your class or student ID.', 'Укажите группу или номер студента.');
    return missing[0];
  }

  function entry() {
    for (const button of levels) button.setAttribute('aria-pressed', button.dataset.test === mode);
    $('#test-hint').textContent = mode === 'auto'
      ? text('8 题 · 难度随作答调整', '8 questions · Difficulty adapts to your answers', '8 заданий · Сложность зависит от ответов')
      : text('6 题 · 交卷后查看逐题解析', '6 questions · Explanations after submission', '6 заданий · Разбор после завершения');
    nameInput.placeholder = text('学生姓名 / Full Name', 'Full name', 'Имя и фамилия');
    idInput.placeholder = text('班级或学号 / Class ID', 'Class or student ID', 'Группа или номер студента');
    for (const field of [nameInput, idInput]) field.setAttribute('aria-label', field.placeholder);
    if ($('#placement-error').textContent) validate();
  }

  // Adaptive: one step up on a correct answer and one down on a miss.
  // Starting at 2 allows at most seven visits to either outer band over eight items.
  function task() {
    const i = run.answers.length;
    if (run.mode === 'placement') return placementTasks[i];
    const level = run.level;
    const used = run.answers.filter(a => a.level === level).length;
    return {level, question:bank[level][used]};
  }

  function start(selected) {
    const placement = selected === 'placement';
    run = {
      mode: selected,
      level: selected === 'auto' ? 2 : Number(selected),
      length: placement ? placementTasks.length : selected === 'auto' ? 8 : 6,
      answers: [], picked: null,
      identity: placement ? nameInput.value.trim() + ' · ' + idInput.value.trim() : ''
    };
    form.reset();
    validateClear();
    $('.test-entry').hidden = true;
    session.hidden = false;
    session.classList.toggle('placement', placement);
    $('.result').hidden = true;
    $('.exam').hidden = false;
    $('#review').open = false;
    render();
    focusTop('#session-title');
  }

  function focusTop(selector) {
    $(selector).focus({preventScroll:true});
    window.scrollTo({top:0, behavior:'instant'});
  }

  function validateClear() {
    for (const field of [nameInput, idInput]) field.removeAttribute('aria-invalid');
    $('#placement-error').textContent = '';
  }

  function leave() {
    run = null;
    form.reset();
    validateClear();
    $('#identity').textContent = '';
    session.hidden = true;
    $('.test-entry').hidden = false;
    entry();
    focusTop('#test-title');
  }

  function updateChoice() {
    const picked = run.picked;
    const {question} = task();
    const fill = $('#fill');
    fill.textContent = picked === null ? '' : picked === -1 ? '?' : question.options[picked];
    if (picked !== null && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fill.animate([{ opacity: 0, transform:'translateY(-5px)' }, { opacity:1, transform:'translateY(0)' }], {duration:180, easing:'ease-out'});
    }
    document.querySelectorAll('.answers button').forEach((button, i) => button.setAttribute('aria-pressed', i === picked));
    $('#reset-answer').textContent = picked === null
      ? text('还不确定', 'I’m not sure', 'Не знаю')
      : text('清除选择', 'Clear answer', 'Сбросить ответ');
    $('#next-question').disabled = picked === null;
  }

  function renderQuestion() {
    const {level, question} = task();
    const n = run.answers.length + 1;
    const last = n === run.length;
    $('#question-type').textContent = run.mode === 'placement'
      ? text('词汇与语法', 'Vocabulary and grammar', 'Слова и грамматика') : 'HSK ' + level;
    $('#test-count').textContent = n + ' / ' + run.length;
    $('#progress').max = run.length;
    $('#progress').value = n;
    $('#instruction').textContent = text('选择最合适的词填空', 'Choose the best word to fill the gap', 'Выберите подходящее слово');
    const parts = question.prompt.split('_');
    $('#question-before').textContent = parts[0];
    $('#question-after').textContent = parts[1];
    $('.blank-slot').setAttribute('aria-label',text('填空','blank','пропуск'));
    $('.answers').replaceChildren(...question.options.map((word, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      const letter = document.createElement('span');
      letter.textContent = String.fromCharCode(65 + i);
      const hanzi = document.createElement('b');
      hanzi.lang = 'zh-CN';
      hanzi.textContent = word;
      button.append(letter, hanzi);
      button.addEventListener('click', () => { run.picked = i; updateChoice(); });
      return button;
    }));
    $('#next-question span').textContent = last ? text('交卷', 'Submit', 'Завершить') : text('下一题', 'Next', 'Далее');
    updateChoice();
  }

  // This estimates a practice starting point from the items the learner saw.
  // It does not assign a certified score or transmit student details.
  function estimate() {
    const correct = run.answers.filter(a => a.correct);
    if (run.mode === 'placement') {
      let passed = 0;
      for (const level of [1, 2, 3, 4]) {
        if (correct.filter(a => a.level === level).length < 2) break;
        passed = level;
      }
      return passed;
    }
    if (run.mode === 'auto') {
      for (const level of [4, 3, 2, 1]) {
        const n = run.answers.filter(a => a.level === level).length;
        const right = correct.filter(a => a.level === level).length;
        if (right >= 2 && right / n >= 2 / 3) return level;
      }
      // If the learner crossed levels frequently there may be insufficient
      // repeated trials in a band. Recommend a gentle start for mixed results.
      return correct.length >= 2 ? 1 : 0;
    }
    const n = correct.length;
    return Math.max(0, run.level - (n >= 4 ? 0 : n >= 2 ? 1 : 2));
  }

  function rule() {
    if (run.mode === 'placement') return text(
      '每级 3 题，答对 2 题算通过。建议从连续通过的最高级开始，未通过第一级则从基础练起。',
      'Each level has three questions. Two correct answers pass a level. Start at the highest consecutive level passed, or with the basics if you miss the first level.',
      'На каждом уровне три задания. Для зачёта нужны два верных ответа. Начните с последнего уровня, пройденного без пропусков, или с основ, если первый уровень ещё не пройден.');
    if (run.mode === 'auto') return text(
      '从 HSK 2 起步，答对升一级，答错降一级。选取答对至少两题且正确率达到三分之二的最高级。若没有符合的级别，累计答对至少两题建议从 HSK 1 起步，否则从基础练起。',
      'Difficulty starts at HSK 2 and moves up or down with each answer. We suggest the highest level with at least two correct answers and two-thirds accuracy. If none qualifies, two correct answers in total suggest HSK 1. Otherwise start with the basics.',
      'Начальный уровень — HSK 2. Сложность меняется после каждого ответа. Рекомендуем высший уровень, где верны хотя бы два ответа и не менее двух третей всех ответов на этом уровне. Если такого уровня нет, при двух и более верных ответах за тест начните с HSK 1, иначе — с основ.');
    return text(
      '6 题中答对至少 4 题，建议继续本级。答对 2 至 3 题，建议回顾前一级。少于 2 题，建议往前复习两级，最低从基础练起。',
      'At least four correct answers out of six suggest staying at this level. For two or three, review the previous level. For fewer than two, go back two levels or start with the basics.',
      'При четырёх и более верных ответах из шести продолжайте на этом уровне. При двух или трёх повторите предыдущий уровень. Если верных ответов меньше двух, вернитесь на два уровня назад или начните с основ.');
  }

  function renderResult() {
    const missed = run.answers.filter(a => !a.correct);
    const target = missed[0]?.question.topic || ['你好','本','过','把','预习'][run.recommended];
    $('#identity').hidden = !run.identity;
    $('#identity').textContent = run.identity;
    $('#suggestion').textContent = text('建议学习起点', 'Suggested starting point', 'Рекомендуемый уровень');
    $('#suggested-level').textContent = run.recommended ? 'HSK ' + run.recommended : text('零基础', 'Basics', 'С основ');
    $('#score-label').textContent = text('答对题数', 'Correct answers', 'Верные ответы');
    $('#score').textContent = (run.length - missed.length) + ' / ' + run.length;
    $('#recommendation').textContent = missed.length
      ? text('先看错题解析，再到知识图谱复习“' + target + '”的相关用法。', 'Review your missed questions, then explore “' + target + '” in the map.', 'Разберите ошибки, затем изучите «' + target + '» на карте.')
      : text('全部答对！到加油站练一组情境对话，试着把学过的表达说出来。', 'All correct! Practise a dialogue in the Study Hub and use what you know aloud.', 'Все ответы верны! Перейдите в тренажёр и проговорите диалог вслух.');
    $('#go-map').href = './hsk-map.html?q=' + encodeURIComponent(target) + '&lang=' + document.documentElement.lang;
    $('#go-map').textContent = text('查看知识图谱 →', 'Explore the map →', 'Карта HSK →');
    $('#go-booster').href = './booster.html?level=' + (run.recommended < 2 ? 1 : 3) + '&lang=' + document.documentElement.lang;
    $('#go-booster').textContent = text('进入 HSK 加油站 →', 'Open Study Hub →', 'Тренажёр HSK →');
    $('#review summary').textContent = text('逐题解析与评估方法', 'Answer review and scoring', 'Разбор заданий и оценка');
    $('#review ol').replaceChildren(...run.answers.map(({question:q, correct, picked}, i) => {
      const li = document.createElement('li');
      li.classList.toggle('missed', !correct);
      const answer = document.createElement('b');
      answer.lang = 'zh-CN';
      answer.textContent = (i + 1) + '. ' + q.prompt.replace('_', q.options[q.answer]);
      const why = document.createElement('p');
      why.textContent = (correct ? text('答对了。', 'Correct. ', 'Верно. ') : picked === -1 ? text('你选了“还不确定”。', 'Marked as unsure. ', 'Вы выбрали «Не знаю». ') :
        text('你选了“' + q.options[picked] + '”。', 'You chose ' + q.options[picked] + '. ', 'Ваш ответ — ' + q.options[picked] + '. ')) + text(...q.why);
      li.append(answer,why);
      return li;
    }));
    $('#review-method').textContent = rule() + text('选择“还不确定”按未答对计算。', ' Questions marked as unsure count as incorrect.', ' Вариант «Не знаю» засчитывается как неверный ответ.');
    $('[data-link="hskSelfTest"]').textContent = text('HSK 1 完整模拟卷 →', 'HSK 1 full mock test →', 'Пробный экзамен HSK 1 →');
    $('[data-link="hsk3Test"]').textContent = text('HSK 3 教师发起的课堂测试 →', 'HSK 3 teacher-led test →', 'Тест HSK 3 с преподавателем →');
  }

  function render() {
    if (!run) return entry();
    const completed = run.answers.length === run.length;
    const placement = run.mode === 'placement';
    const title = placement ? text('入学分班测试', 'Placement test', 'Входной тест') :
      run.mode === 'auto' ? text('自适应定级', 'Adaptive self-test', 'Адаптивный тест') :
      'HSK ' + run.level + text(' 水平自测', ' self-test', ' · Самопроверка');
    $('#session-title').textContent = title + (completed ? text(' · 结果', ' · Results', ' · Результаты') : '');
    $('#exit-test').textContent = completed ? text('重新选择', 'Choose another test', 'Выбрать другой тест') : text('退出测试', 'Exit test', 'Выйти из теста');
    $('.scope').textContent = (placement
      ? text('姓名和班级或学号仅在本页显示，分班结果请出示给教师。', 'Your name and ID stay on this page. Show your placement result to your teacher. ', 'Ваши данные видны только на этой странице. Покажите результат преподавателю. ')
      : '') + text('仅评估本次词汇与语法表现，结果供学习参考。本机仅累计匿名分级次数。', 'This vocabulary and grammar check is for guidance only. Only anonymous level counts are saved on this device.', 'Тест по лексике и грамматике даёт ориентир. На этом устройстве хранятся только анонимные счётчики по уровням.');
    if (completed) renderResult();
    else renderQuestion();
  }

  levels.forEach(button => button.addEventListener('click', () => {
    mode = button.dataset.test;
    entry();
  }));
  $('#test-start').addEventListener('click', () => start(mode));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const missing = validate();
    if (missing) missing.focus();
    else start('placement');
  });
  form.addEventListener('input', () => { if ($('#placement-error').textContent) validate(); });
  $('#exit-test').addEventListener('click', leave);
  $('#reset-answer').addEventListener('click', () => {
    run.picked = run.picked === null ? -1 : null;
    updateChoice();
    if (run.picked === null) $('.answers button').focus();
    else $('#next-question').focus();
  });
  $('#next-question').addEventListener('click', () => {
    if (!run || run.picked === null || run.answers.length === run.length) return;
    const {level, question} = task();
    const correct = run.picked === question.answer;
    run.answers.push({level, question, correct, picked:run.picked});
    run.picked = null;
    if (run.mode === 'auto') run.level = Math.max(1, Math.min(4, level + (correct ? 1 : -1)));
    if (run.answers.length === run.length) {
      run.recommended = estimate();
      $('.exam').hidden = true;
      $('.result').hidden = false;
      window.CP.recordAssessment?.(run.recommended);
      render();
      focusTop('#session-title');
      return;
    }
    renderQuestion();
    focusTop('#question');
  });
  document.addEventListener('classpro:lang', render);
  window.addEventListener('pagehide', () => {
    form.reset();
    if (run) run.identity = '';
    $('#identity').textContent = '';
  });
  render();
})();
