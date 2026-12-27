(() => {
  'use strict';

  const { CONFIG, text } = window.CP;
  const { periods, classes, url, total: archive } = CONFIG.liveInsights;
  const $ = selector => document.querySelector(selector);
  // The shared language switcher keeps the teacher entry in the selected language.
  $('#more-detail').href = url || CONFIG.links.teacherDashboard;

  const sum = values => values.reduce((a,b) => a + b, 0);

  const fmt = (n, digits = 0) => n.toLocaleString(document.documentElement.lang,
    { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const percent = ratio => fmt(ratio * 100, 1) + '%';
  const stageLabels = () => text(
    ['预习','课中','课后','测评'],
    ['Preparation','In class','Follow-up','Mock tests'],
    ['Подготовка','На занятии','Закрепление','Тесты']);
  const el = (tag, cls, value) => {
    const child = document.createElement(tag);
    if (cls) child.className = cls;
    if (value !== undefined) child.textContent = value;
    return child;
  };

  const t=text, source=CONFIG.liveInsights, byClass=sum(classes.map(c=>sum(c.stages)));
  const cohort=$('#cohort');
  let group, view='mix', chart='archive', external={}, series, month;
  let requestedMode=false;
  const active=()=>group?[group]:classes;
  const className=g=>'HSK '+g.level+' '+t(...g.name);
  const cumulative=rows=>rows.map((row,i)=>row.map((_,j)=>sum(rows.slice(0,i+1).map(r=>r[j]))));
  const icons=[
    '<path d="M5 5a2 2 0 0 1 2-2h11v16H7a2 2 0 0 0-2 2zm0 15a2 2 0 0 0 2 2h12M9 8h5m-5 4h4"/>',
    '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-7 14-7 14 0M16 5q6 2 0 6m2 4q4 1 4 5"/>',
    '<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="9" y="2" width="6" height="4" rx="1" fill="white"/><path d="m8 14 3 3 5-6"/>',
    '<path d="M4 4h16q2 0 2 2v10q0 2-2 2h-8l-6 4v-4H4q-2 0-2-2V6q0-2 2-2zm3 6h10M7 14h5"/>'
  ];
  function indicators(){
    const stats=series.at(-1), total=sum(stats), n=sum(active().map(g=>g.learners)), c=active().length;
    const date=group?'2026.07–12':'2026.03–12';
    const values=[fmt(total),t(n+' 名 · '+c+' 班',n+' learners · '+c+(c===1?' group':' groups'),n+' чел. · '+c+(c===1?' группа':' группы')),
      fmt(stats[3])+t(' 条',' records',' зап.'),percent(stats[1]/total)];
    const labels=[t('已核验学习与互动记录','Verified learning records','Проверенные записи')+' · '+date,
      t('深度跟踪教学班样本','Tracked class sample','Учебная выборка'),
      t('模拟测评提交记录','Assessment submissions','Ответы на пробных тестах'),
      t('课中实时互动占比','Share of in-class activity','Доля работы на занятии')];
    $('#indicators').innerHTML=values.map((v,i)=>'<article class="glass k'+i+'"><div><b'+(i===0?' id="grand-total"':'')+'>'+v+'</b><p>'+labels[i]+'</p></div><svg aria-hidden="true" viewBox="0 0 24 24">'+icons[i]+'</svg></article>').join('');
  }
  function monthName(i){
    return new Intl.DateTimeFormat(document.documentElement.lang,{month:'short'}).format(new Date(2026,i+(group?6:5),1));
  }
  function pick(i){
    month=i;
    const phases=t(['课前预习','课中互动','课后巩固','模拟测评'],['Prep','In class','Review','Tests'],['До урока','На уроке','Повторение','Тесты']);
    $('#phases').innerHTML=series[i].map((v,j)=>'<li class="k'+j+'"><span>'+phases[j]+'</span><b>'+fmt(v)+'</b></li>').join('');
    $('#chart-value').textContent=monthName(i)+' · '+fmt(sum(series[i]))+(i===series.length-1?'':' ↺');
    $('#chart-value').disabled=i===series.length-1;
    $('#chart-value').title=t('回到全期累计','Show the full period','За весь период');
    [...$('#months').children].forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j));
  }
  $('#chart-value').onclick=()=>pick(series.length-1);
  function drawTrend(){
    const max=group?(group.level===1?10000:3000):25000;
    const points=series.map((row,i)=>[i*500/(series.length-1),150-150*sum(row)/max]);
    let d='M'+points[0].join(' ');
    points.slice(1).forEach(([x,y],i)=>{
      const [px,py]=points[i], dx=(x-px)/2.7;
      // Bound each tangent by the adjacent change so the curve cannot overshoot.
      const dy=(py-y)/2;
      const enter=i?Math.min(dy,(points[i-1][1]-py)/2):dy;
      const exit=points[i+2]?Math.min(dy,(y-points[i+2][1])/2):dy;
      d+=' C'+[px+dx,py-enter,x-dx,y+exit,x,y].join(' ');
    });
    $('#curve').setAttribute('d',d);
    $('#area-path').setAttribute('d',d+' V150H0Z');
    const ticks=max===3000?3:5;
    $('#rules').innerHTML=Array.from({length:ticks+1},(_,i)=>'<div style="bottom:'+100*i/ticks+'%"><span>'+fmt(max*i/ticks)+'</span></div>').join('');
    $('#months').replaceChildren(...points.map(([x,y],i)=>{
      const b=el('button','',monthName(i));
      b.dataset.label=monthName(i);
      b.style.left=x/5+'%';
      b.style.setProperty('--top',y/1.5+'%');
      b.setAttribute('aria-label',monthName(i)+' · '+fmt(sum(series[i])));
      b.addEventListener('click',()=>pick(i));
      b.addEventListener('keydown',e=>{
        const j={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:series.length-1}[e.key];
        if(!series[j])return;
        e.preventDefault();pick(j);$('#months').children[j].focus();
      });
      return b;
    }));
    pick(month);
  }
  function distribution(){
    const key=group?group.level:'all';
    const fetched=CP.validCounts(external[key]);
    const samples=fetched?external[key]:group?[0,0,0,0,0]:CP.getAssessments();
    if(!requestedMode)chart=sum(samples)?'new':'archive';
    document.querySelectorAll('[data-chart]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.chart===chart));
    const archived=chart==='archive';
    const counts=archived?(group?Array.from({length:5},(_,i)=>i===group.level?group.stages[3]:0):source.paperLevels):samples;
    const n=sum(counts), highest=Math.max(...counts,1);
    $('#mode-heading').textContent=archived?t('模拟测评 · 试卷级别','Papers by level','Уровни работ'):t('自测与入学水平分布','Placement results','Результаты тестов');
    $('#sample-source').textContent=archived?
      t(n+' 条提交 · 占比按试卷统计，不代表定级',n+' submissions · Shares by paper level, not placement.',n+' ответов · Доли по уровню работ, без оценки уровня учащихся.'):
      fetched?t('已接入的定级汇总','Connected placement totals','Подключённая сводка')+' · '+fmt(n):
      group?t('本机测评不记录班级归属','Local tests do not record class membership.','Локальные тесты не привязаны к группам.'):
      t('本机测评 · 共 '+n+' 人次','On this device · '+n+' attempts','На устройстве · попыток: '+n);
    const labels=[t('0 基础','Starter','С нуля'),'HSK 1','HSK 2','HSK 3','HSK 4+'];
    const bars=$('#histogram');
    bars.classList.toggle('papers',archived);
    bars.replaceChildren(...counts.map((v,j)=>{
      const pending=archived && !v;
      const bucket=el('div','bucket'+(pending?' pending':v===highest?' peak':''));
      const column=el('div');
      const amount=el('b','',fmt(v));
      if(pending){
        // A paper may be present in the archive but absent from the selected class.
        const note=source.paperLevels[j]?t('暂无','No data','Нет данных'):t('待开展','Planned','В планах');
        column.append(amount,el('small','',note));
      }else{
        column.style.height=(archived?100*v/highest:Math.max(.95,100*v/highest))+'%';
        if(archived){
          const caption=el('strong','paper-label');
          caption.append(amount,el('em','',percent(v/n)));
          column.append(caption);
        }else column.append(amount);
      }
      bucket.append(column,el('span','',labels[j]));
      return bucket;
    }));
    if(!n){
      const msg=el('p','empty',group?t('暂无本班定级汇总','No placement data for this group yet.','Нет сводки по этой группе.'):t('完成第一次测评后，这里会显示你的结果。','Complete a test to see results here.','Сначала пройдите тест.'));
      if(!group){
        const a=el('a','',t('去自测 →','Start a test →','Пройти тест →'));
        a.href='./self-test.html?lang='+document.documentElement.lang;
        msg.append(a);
      }
      bars.append(msg);
    }
  }
  document.querySelectorAll('[data-chart]').forEach(b=>b.onclick=()=>{requestedMode=true;chart=b.dataset.chart;distribution();});
  async function update(){
    if(document.hidden||!source.distributionEndpoint)return;
    try{
      const res=await fetch(source.distributionEndpoint,{cache:'no-store'});
      if(!res.ok)throw new Error();
      const data=await res.json();
      external=data&&typeof data==='object'?data:{};
    }catch{external={};}
    distribution();
  }
  function drawComparison() {
    document.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', button.dataset.view === view));
    const rows = $('#group-rows'), labels = stageLabels();
    const accuracy = view === 'accuracy', average = view === 'average';
    const scale = average ? Math.max(...classes.map(c => sum(c.stages) / c.learners)) : 1;
    rows.replaceChildren();
    active().forEach(group => {
      const total = sum(group.stages);
      const row = el('div', 'breakdown');
      const head = el('div', 'cohort');
      const level = 'HSK ' + group.level;
      const name = text(...group.name);
      const count = text(group.learners + '人', group.learners + ' learners', group.learners + ' студентов');
      head.append(el('strong','', level + ' ' + name), el('small','', ' · ' + count));

      if (view === 'skills') {
        row.classList.add('skills');
        const skills = el('ul', 'by-skill');
        const types = text(['连词成句','选词填空','词句匹配'], ['Word order','Gap fill','Matching'], ['Порядок слов','Пропуски','Пары']);
        const lowest = Math.min(...group.skills.map(([right,count]) => right / count));
        group.skills.forEach(([right,count], index) => {
          const ratio = right / count;
          const item = el('li');
          const bar = el('div','distribution');
          const segment = el('span', ratio === lowest ? 'k1' : 'k0');
          segment.style.width = ratio * 100 + '%';
          bar.append(segment);
          const value = el('div','skill-value',percent(ratio));
          value.append(el('small','',fmt(right) + '/' + fmt(count)));
          item.append(el('span','skill-title',types[index]),bar,value);
          skills.append(item);
        });
        row.append(head,skills);
        rows.append(row);
        return;
      }
      const values = el('div','group-values');
      const bar = el('div','distribution');
      bar.setAttribute('aria-hidden', 'true');
      const key = el('ul','bar-key');
      const numbers = accuracy ? [group.correct,group.graded - group.correct] : group.stages;
      const names = accuracy ? text(['正确','错误'],['Correct','Incorrect'],['Верно','Неверно']) : labels;
      numbers.forEach((n, j) => {
        const ratio = n / (accuracy ? group.graded : total);
        const segment = el('span','k' + j);
        segment.style.width = (average ? n / group.learners / scale : ratio) * 100 + '%';
        bar.append(segment);
        const caption = accuracy ? fmt(n) : average ? fmt(n / group.learners,1) : percent(ratio);
        const label = el('li','key k' + j, names[j] + ' ' + caption);
        label.title = names[j] + ' · ' + fmt(n);
        key.append(label);
      });
      const summary = el('div','result');
      const result = accuracy ? percent(group.correct / group.graded) : average ? fmt(total / group.learners,1) : fmt(total);
      const unit = accuracy ? text('可判分 ','Graded ','Оценено ') + fmt(group.graded)
        : average ? text('条 / 人','per learner','на студента') : text('条记录','records','записей');
      summary.append(el('b','',result), el('small','',unit));
      values.append(bar, key);
      row.append(head, values, summary);
      rows.append(row);
    });
    if (view === 'skills') {
      $('#finding').textContent = group ? (group.level===1?t('连词成句的正确率较低，建议多练习语序。','Focus on word order in sentence building.','Стоит повторить порядок слов в предложении.'):t('选词填空的正确率较低，建议结合语境辨析近义词。','Practise choosing words in context.','Полезно потренировать выбор слов по контексту.')) : text(
        '两班都练习过这三类题。建议 HSK 1 班优先练习连词成句，HSK 3 班优先练习选词填空。分数表示答对次数与可判分作答次数之比。',
        'Among these shared tasks, prioritise word order for HSK 1 and gap filling for HSK 3. Fractions show correct responses out of graded attempts.',
        'Из трёх общих типов заданий группе HSK 1 полезно повторить порядок слов, группе HSK 3 — заполнение пропусков. Дроби показывают число верных ответов из всех оценённых.'
      );
      return;
    }
    $('#finding').textContent = accuracy
      ? text('只统计有明确对错的课堂作答，开放题不计入分母。','Only right or wrong responses count. Open-ended answers are excluded.','Учтены только ответы с однозначной оценкой. Открытые задания исключены.')
      : average
        ? text('人均记录为该班记录数除以有记录的学生人数，受课时与任务数量影响。','Records per active learner depend on class hours and the number of activities.','Среднее число записей на активного студента зависит от количества занятий и заданий.')
        : group ? (group.level===1?t('本班记录以课堂互动为主。','Most records reflect in-class activity.','Преобладает работа на занятиях.'):t('本班记录以课前预习为主。','Most records reflect preparation.','Преобладает подготовка к занятиям.')) : text('HSK 1 班的记录以课堂互动为主，HSK 3 班的记录主要来自课前预习。','Most HSK 1 records come from in-class responses. Most HSK 3 records come from preparation.','В группе HSK 1 преобладают ответы на занятиях, в группе HSK 3 — подготовка к урокам.');
  }
  document.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => {
    view = btn.dataset.view;
    drawComparison();
  }));


  function render(){
    const all=fmt(archive), prep=fmt(periods[0][0]), course=fmt(periods[0][1]);
    const autumn=archive-sum(periods[0]),rest=fmt(autumn),matched=fmt(byClass),unmatched=fmt(autumn-byClass);
    cohort.replaceChildren(...[null,...classes].map(g=>{
      const option=el('option','',g?className(g):t('全部教学班','All classes','Все группы'));
      option.value=g?String(g.level):'all';
      return option;
    }));
    cohort.value=group?String(group.level):'all';
    cohort.setAttribute('aria-label',t('筛选教学班','Filter by group','Выбрать группу'));
    $('.compare-tabs').setAttribute('aria-label',t('切换比较指标','Compare by','Показатель'));
    $('#class-period').textContent=t('2026 年 7–12 月','Jul–Dec 2026','Июль–декабрь 2026')+' · '+fmt(sum(active().map(g=>sum(g.stages))))+t(' 条记录',' records',' зап.');
    $('#archive-method').textContent = text(
      `核验归档共 ${all} 条，包括 3–6 月 ClassReady 预习记录 ${prep} 条、4–5 月 ClassPro 课堂互动 ${course} 条及 7–12 月课程记录 ${rest} 条。按提交记录计数，包含练习与学习报告，同一名学生可以产生多条记录。`,
      `The ${all} verified records include ${prep} ClassReady preparation records from March to June, ${course} ClassPro responses from April to May and ${rest} course records from July to December. We count submissions, including exercises and learning reports. One learner may contribute multiple records.`,
      `В архиве ${all} проверенных записей. Из них ${prep} — подготовка в ClassReady за март–июнь, ${course} — работа на занятиях в ClassPro за апрель–май, ${rest} — записи за июль–декабрь. Учтены упражнения и отчёты. На одного студента может приходиться несколько записей.`
    );
    $('#class-method').textContent = text(
      `7–12 月数据已排除测试账号、名册外记录、汇总行、安全日志和重复提交。分班观察仅使用教师确认的班级归属，另有 ${unmatched} 条跨级记录仅计入总览，分班样本共 ${matched} 条。`,
      `We removed test accounts, records outside the roster, summaries, security logs and duplicate submissions for July–December. The groups follow the teacher’s mapping. The archive includes ${unmatched} cross-level records omitted from the ${matched} class records.`,
      `За июль–декабрь исключены тестовые аккаунты, записи вне списков, сводные строки, журналы безопасности и дубли. Состав групп подтверждён преподавателем. Ещё ${unmatched} записи другого уровня учтены только в общем итоге. В анализ групп вошло ${matched} записей.`
    );

    indicators();drawTrend();distribution();drawComparison();
  }
  function filter(){
    group=classes.find(g=>g.level===Number(cohort.value));
    series=cumulative(group?group.months:periods);
    month=series.length-1;
    render();
  }
  cohort.addEventListener('change',filter);
  document.addEventListener('classpro:lang',render);
  window.addEventListener('pageshow',distribution);
  window.addEventListener('storage',distribution);
  filter();
  if(source.distributionEndpoint) {
    update();setInterval(update,60000);
    document.addEventListener('visibilitychange',update);
  }
})();
