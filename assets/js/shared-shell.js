(() => {
  'use strict';
  const { CONFIG } = window.CP;
  const $ = selector => document.querySelector(selector);
  const page = document.body.dataset.page;
  const languages = ['zh-CN', 'en', 'ru'];
  const text = (...translations) => translations[languages.indexOf(document.documentElement.lang)];
  const key = 'classpro.home.lang';
  const local = location.protocol === 'file:';
  const titles = {
    index: ['一体化国际中文教学平台', 'Chinese teaching and learning', 'Изучение и преподавание китайского языка'],
    'hsk-map': ['HSK 3.0 知识体系宝典', 'HSK 3.0 Map', 'Карта HSK 3.0'],
    'self-test': ['HSK 水平自测', 'HSK Self-Test', 'Тест HSK'],
    booster: ['HSK 加油站', 'HSK Study Hub', 'Тренажёр HSK'],
    insights: ['成长记录', 'Growth Records', 'Прогресс']
  };
  const memory = new Map();
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? memory.get(key) ?? fallback; }
    catch { return memory.get(key) ?? fallback; }
  }
  function write(key, value) {
    memory.set(key, value);
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }
  const queueKey = 'classpro.practice.v1';
  const sampleKey = 'classpro.assessments.v1';
  function getQueue() {
    const ids = read(queueKey, []);
    return Array.isArray(ids) ? [...new Set(ids.filter(id => typeof id === 'string'))] : [];
  }
  function toggleSaved(id) {
    const queue = getQueue();
    const adding = !queue.includes(id);
    write(queueKey, adding ? [id,...queue] : queue.filter(v => v !== id));
    return adding;
  }
  const validCounts = counts => Array.isArray(counts) && counts.length === 5 &&
    counts.every(n => Number.isSafeInteger(n) && n >= 0);
  function getAssessments() {
    const stored = read(sampleKey, null);
    return validCounts(stored) ? stored : [0,0,0,0,0];
  }
  // Five aggregate buckets only. Never store student details, questions or answers.
  function recordAssessment(level) {
    if (!Number.isInteger(level) || level < 0 || level > 4) return;
    const counts = getAssessments();
    counts[level]++;
    write(sampleKey, counts);
  }
  Object.assign(window.CP, {text, getQueue, toggleSaved, recordAssessment, getAssessments, validCounts});
  $('.masthead').innerHTML = `
    <div class="container bar">
      <a class="brand" href="./index.html">
        <svg class="cp-brand-mark" viewBox="0 0 96 96" role="img" aria-label="ClassPro 蒲公英"><g fill="none" stroke="#0d5b43" stroke-linecap="round"><path d="M47 45c-2 18-4 31-13 43" stroke-width="3"/><path d="M45 69c10-3 16-8 20-15" stroke-width="2"/><path d="M45 48 24 29M47 46 47 18M50 47 71 27M43 46 18 48M51 50 77 49M45 43 34 21M50 44 62 18" stroke-width="2"/></g><g fill="#0d5b43"><circle cx="47" cy="46" r="5"/><circle cx="19" cy="48" r="3"/><circle cx="24" cy="29" r="3"/><circle cx="34" cy="20" r="3"/><circle cx="47" cy="17" r="3"/><circle cx="62" cy="17" r="3"/><circle cx="72" cy="26" r="3"/><circle cx="78" cy="49" r="3"/></g><g fill="#ef8d45"><circle cx="81" cy="19" r="2.5"/><circle cx="88" cy="27" r="2"/><circle cx="84" cy="38" r="1.8"/></g></svg>
        <strong>Chinese ClassPro+</strong>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="menus" aria-label="导航">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <nav class="quick-links" id="menus">
        <a href="./hsk-map.html"><span class="pair"><span lang="zh-CN">知识图谱</span><span lang="en">HSK 3.0 Map</span><span lang="ru">Карта HSK</span></span></a>
        <a href="./self-test.html"><span class="pair"><span lang="zh-CN">HSK 自测</span><span lang="en">Self-Test</span><span lang="ru">Тест HSK</span></span></a>
        <a href="./booster.html"><span class="pair"><span lang="zh-CN">HSK 加油站</span><span lang="en">Study Hub</span><span lang="ru">Тренажёр</span></span></a>
        <a href="./insights.html"><span class="pair"><span lang="zh-CN">成长记录</span><span lang="en">Growth Records</span><span lang="ru">Прогресс</span></span></a>
      </nav>
      <div class="language" role="group" aria-label="语言 / Language / Язык">
        <button type="button" lang="zh-CN" data-lang="zh-CN" aria-pressed="true" aria-label="中文">中</button>
        <span aria-hidden="true">/</span>
        <button type="button" lang="en" data-lang="en" aria-pressed="false" aria-label="English">EN</button>
        <span aria-hidden="true">/</span>
        <button type="button" lang="ru" data-lang="ru" aria-pressed="false" aria-label="Русский">RU</button>
      </div>
    </div>
  `;
  $('.site-footer').innerHTML = `<div class="container">
    <p class="pair motto"><span lang="zh-CN">ClassPro 陪伴一个又一个的中文学习者，在万象纷呈里，生生不息。</span><span lang="en">In a world of endless possibilities, ClassPro walks alongside Chinese learners as their learning continues to flourish.</span><span lang="ru">В мире безграничных возможностей ClassPro помогает каждому, кто изучает китайский язык, расти и развиваться.</span></p>
    <div class="footline">
      <details>
        <summary><span class="pair"><span lang="zh-CN">信息与资源说明</span><span lang="en">Information &amp; Sources</span><span lang="ru">Сведения и источники</span></span></summary>
        <div class="sources">
          <strong class="pair"><span lang="zh-CN">原班级入口</span><span lang="en">Existing classes</span><span lang="ru">Прежние группы</span></strong>
          <p><a data-link="legacyTeacher"><span class="pair"><span lang="zh-CN">原教师端</span><span lang="en">Teacher</span><span lang="ru">Преподаватель</span></span></a> · <a data-link="legacyStudent"><span class="pair"><span lang="zh-CN">原学生端</span><span lang="en">Student</span><span lang="ru">Студент</span></span></a></p>
          <strong class="pair"><span lang="zh-CN">课程资源来源</span><span lang="en">Sources</span><span lang="ru">Источники</span></strong>
          <p class="pair"><span lang="zh-CN">课程内容参考外语教学与研究出版社《新HSK教程 1》《新HSK教程 3》。</span><span lang="en">Course content references New HSK Course 1 and New HSK Course 3, published by Foreign Language Teaching and Research Press.</span><span lang="ru">В основе курсов — учебники «Новый курс HSK 1» и «Новый курс HSK 3» издательства Foreign Language Teaching and Research Press.</span></p>
          <strong class="pair"><span lang="zh-CN">版权说明</span><span lang="en">Copyright</span><span lang="ru">Авторские права</span></strong>
          <p class="pair"><span lang="zh-CN">教材相关文字、编排及配套资源的版权归原作者与出版社所有。引用内容仅用于教学设计与课程实践，不替代正版教材。</span><span lang="en">Textbook rights remain with the authors and publisher. Referenced material supports teaching practice and does not replace licensed editions.</span><span lang="ru">Права на содержание и оформление учебников и сопутствующие материалы принадлежат авторам и издательству. Цитаты используются в учебных целях и не заменяют оригинальные учебники.</span></p>
          <strong class="pair"><span lang="zh-CN">平台原创内容</span><span lang="en">Original work</span><span lang="ru">Разработки ClassPro</span></strong>
          <p class="pair"><span lang="zh-CN">平台界面、交互逻辑、学习流程及自制图形由 Chinese ClassPro+ 项目设计与开发。</span><span lang="en">Chinese ClassPro+ designed and developed the interface, interaction logic, learning flows and original graphics.</span><span lang="ru">Интерфейс, логика взаимодействия, учебные сценарии и собственная графика созданы командой Chinese ClassPro+.</span></p>
        </div>
      </details>
      <small lang="en">© 2026 Chinese ClassPro+. All rights reserved.</small>
    </div>
  </div>`;
  const active = $('.quick-links a[href="./' + page + '.html"]');
  if (active) active.setAttribute('aria-current', 'page');
  const crumb = $('.breadcrumb');
  if (crumb) {
    crumb.setAttribute('role', 'navigation');
    crumb.innerHTML = '<a href="./index.html"></a><svg viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><span aria-current="page"></span>';
  }
  document.querySelectorAll('[data-link]').forEach(a => {
    const href = CONFIG.links[a.dataset.link];
    if (href) a.setAttribute('href', href);
  });

  const menu = $('.nav-toggle');
  const closeMenu = () => menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => { if (!menu.contains(event.target)) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  $('.masthead').addEventListener('focusout', e => { if (!e.currentTarget.contains(e.relatedTarget)) closeMenu(); });

  // Some browsers isolate storage by file on local previews. Pass the
  // language in local links as well, preserving level and band parameters.
  const nav = [...document.querySelectorAll('a[href^="./"]')].map(a => [a,a.getAttribute('href')]);
  function remember(lang) {
    let stored = false;
    try { localStorage.setItem(key, lang); stored = true; } catch {}
    if (local || !stored) {
      for (const [anchor, href] of nav) {
        anchor.setAttribute('href', href + ((lang === 'zh-CN' && !local) ? '' :
          (href.includes('?') ? '&' : '?') + 'lang=' + lang));
      }
      if (new URLSearchParams(location.search).has('lang')) {
        const url = new URL(location.href);
        url.searchParams.set('lang', lang);
        try { history.replaceState(history.state, '', url); } catch {}
      }
    }
  }

  let live = null;
  const hasLiveCount = page === 'insights' || page === 'index';
  function renderNumbers() {
    const number = n => n.toLocaleString(document.documentElement.lang);
    const data = CONFIG.liveInsights;
    const count = $('[data-archive-count]');
    if (count) count.textContent = number(data.total);
    const state = $('[data-archive-state]');
    if (state) state.textContent = live === null ? text('已核验','Verified','Проверено') : text('实时更新','Live','Обновляется');
    const extra = $('[data-live-extra]');
    if (extra) {
      extra.hidden = live === null;
      extra.textContent = live === null ? '' : text('平台实时累计 ', 'Live platform total · ', 'Всего на платформе · ') + number(live);
    }
  }
  async function refresh() {
    if (document.hidden) return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(CONFIG.liveInsights.endpoint, {cache: 'no-store', signal: controller.signal});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const value = (await response.json()).total;
      live = Number.isSafeInteger(value) && value >= CONFIG.liveInsights.total ? value : null;
    } catch { live = null; }
    finally { clearTimeout(timeout); }
    renderNumbers();
    document.dispatchEvent(new CustomEvent('classpro:live', {detail:live}));
  }

  function setLanguage(lang) {
    if (!languages.includes(lang)) lang = 'zh-CN';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-link="teacher"],[data-link="student"]').forEach(a => {
      const href = new URL(CONFIG.links[a.dataset.link], location.href);
      href.searchParams.set('lang', lang);
      a.href = href.href;
    });
    const title = text(...titles[page]);
    document.title = 'Chinese ClassPro+｜' + title;
    document.querySelectorAll('.language button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $('.cp-brand-mark').setAttribute('aria-label', text('ClassPro 蒲公英', 'ClassPro dandelion', 'Одуванчик ClassPro'));
    const menuName = text('导航菜单','Main menu','Меню');
    menu.setAttribute('aria-label', menuName);
    $('#menus').setAttribute('aria-label', menuName);
    if (crumb) {
      crumb.setAttribute('aria-label',text('当前位置','Breadcrumb','Навигация'));
      crumb.querySelector('a').textContent = text('首页','Home','Главная');
      crumb.querySelector('span').textContent = title;
    }
    remember(lang);
    if (hasLiveCount) renderNumbers();
    document.dispatchEvent(new CustomEvent('classpro:lang', {detail:lang}));
  }

  const requested = new URLSearchParams(location.search).get('lang');
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  setLanguage(languages.includes(requested) ? requested : saved);
  document.querySelectorAll('.language button').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));
  window.addEventListener('pageshow', event => {
    if (!event.persisted || local) return;
    try {
      const latest = localStorage.getItem(key);
      if (latest && latest !== document.documentElement.lang) setLanguage(latest);
    } catch {}
  });
  if (hasLiveCount && CONFIG.liveInsights.endpoint) {
    refresh();
    setInterval(refresh,60000);
    document.addEventListener('visibilitychange',refresh);
  }
})();
