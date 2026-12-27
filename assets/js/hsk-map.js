(() => {
  'use strict';
  const {bible, say, stopAudio, text:t} = CP;
  const $ = s => document.querySelector(s);
  const nodes = new Map(bible.map(o=>[o.id,o]));
  const search = $('#search'), choices = $('#choices'), article = $('#article'), mind = $('#mind');
  const pending = new URLSearchParams(location.search);
  const reference = $('#reference');
  const normalize = value => value.toLowerCase().replace(/u:|ü/g,'v').normalize('NFD')
    .replace(/[\u0300-\u036f]/g,'').replace(/[\s.…'’1-5，。·…]+/g,'');
  const searchIndex = bible.map(item=>{
    const fields=[item.word,item.py,item.id,...item.title,item.keywords,...item.meaning,...item.formula.flat()].map(x=>normalize(x||''));
    return {item,fields};
  });
  const defaults = ['ba','ben','guo','ba','yuxi','tijiao','yibian','quanheng'];
  function atLevel(n){
    const group = Math.min(7,n);
    return nodes.get(defaults[group]) || bible.find(e=>Math.min(7,e.level)===group) || bible[0];
  }
  function matches(term,level=0) {
    const q=normalize(term);
    return searchIndex.filter(({item})=>!level||Math.min(7,item.level)===level)
      .map(({item,fields})=>{
        let rank=q?9:0;
        if (q) fields.forEach((field,i)=>{
          const score=field===q?(i<3?0:1):field.startsWith(q)?2:field.includes(q)?3:9;
          rank=Math.min(rank,score);
        });
        return {rank,item};
      }).filter(x=>x.rank<9).sort((a,b)=>a.rank-b.rank).map(x=>x.item);
  }
  let level=Number(pending.get('level')||pending.get('band')?.split('-')[0]||3);
  if(!Number.isInteger(level)||level<1||level>9)level=3;
  let filter=Math.min(level,7);
  const requested=pending.get('q');
  let root=(requested && matches(requested)[0])||atLevel(level), current=root;
  if(requested) filter=Math.min(7,level=root.level);
  let results=[],selected=-1, zoom=1, x=0,y=0,drag;
  const languages = (en,ru) => t(en,en,ru);
  const speakIcon='<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="none"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="sound-wave" d="M16 8q4 4 0 8m3-11q6 7 0 14"/></svg>';
  const audioButton = '<button class="say" aria-pressed="false">'+speakIcon+'</button>';
  const mizi = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect x=".5" y=".5" width="99" height="99" rx="4" fill="none" stroke="#d8b5a0"/><path stroke="#d6bba5" stroke-opacity=".62" stroke-width=".65" stroke-dasharray="3 3" d="M50 0v100M0 50h100M1 1l98 98M99 1L1 99"/></svg>';
  const band = n=>'HSK '+(n>=7?'7–9':n);
  function renderArticle(animate=true){
    stopAudio();
    const e=current, single=e.word.length===1, f=e.formula;
    const phonetics=e.py;
    const size=single?87:e.word.length<3?44:e.word.length<5?31:24;
    const describe=t(e.id==='ba'?e.title[1]:e.meaning[1],e.meaning[1],e.meaning[2]);
    const category=t(...e.type), heading=t(...e.title), word=e.word;
    const badge=e.id==='ba'?t('高频实用','Core pattern','Частотная модель'):t(...e.pos);
    article.innerHTML =
      '<div class="entry-head"><h2>'+category+' · '+heading+'</h2><span class="badge">'+band(e.level)+' · '+badge+'</span></div>'+
      '<div class="entry-core"><div class="mizi '+(single?'':'long')+'" style="--size:'+size+'px">'+(single?mizi:'')+'<span lang="zh-CN">'+word+'</span></div>'+
      '<div class="core-info"><div class="phonetic">'+phonetics+audioButton+'</div><p>'+describe+'</p>'+
      '<div class="formula">'+f.map((part,i)=>'<div class="chunk"><b lang="zh-CN">'+part[0]+'</b><small>'+ (part[0]===languages(part[1],part[2])?'':languages(part[1],part[2]))+'</small></div>').join('<i aria-hidden="true">+</i>')+'</div></div></div>'+
      '<div class="examples">'+e.examples.map(([zh,py,en,ru])=>'<div class="example"><div><p lang="zh-CN">'+zh+'</p><small>'+py+'</small><small>'+languages(en,ru)+'</small></div>'+audioButton+'</div>').join('')+'</div>'+
      '<div class="pitfall"><h3>'+t('常见误区 <small>Common mistake</small>','Common mistake','Типичная ошибка')+'</h3><div class="fix"><div><span aria-hidden="true">✕</span><span lang="zh-CN">'+e.pitfall[0]+'</span></div>→<div><span aria-hidden="true">✓</span><span lang="zh-CN">'+e.pitfall[1]+'</span></div><p>'+t(...e.pitfall.slice(2))+'</p></div></div>';
    article.querySelectorAll('.say').forEach((btn,i)=>{
      const sample=i?e.examples[i-1][0]:word;
      btn.setAttribute('aria-label',t('朗读','Listen to ','Озвучить ')+sample);
      btn.addEventListener('click',()=>say(btn,sample));
    });
    $('#center-on').hidden=e===root;
    $('#add span').textContent=CP.getQueue().includes(e.id)?t('去加油站练习','Practise in Hub','К тренировке'):t('加入我的加油站','Add to Study Hub','В тренажёр');
    if (animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
      article.animate([{opacity:.55,translate:'0 4px'},{opacity:1,translate:'none'}],{duration:220});
  }
  function setFilters(){
    const bar=$('.filters');
    bar.setAttribute('aria-label',t('筛选级别','Filter by level','Выбрать уровень'));
    bar.replaceChildren(...defaults.map((_,i)=>{
      const b=document.createElement('button');
      b.textContent=i?band(i):t('全部','All','Все');
      b.setAttribute('aria-pressed',i===filter);
      b.addEventListener('click',()=>{
        filter=i;level=i;
        choose(atLevel(i),false);
        search.value='';
        search.focus(); suggest();
      });
      return b;
    }));
  }
  function hide(){
    choices.hidden=true;search.setAttribute('aria-expanded','false');
    search.removeAttribute('aria-activedescendant');selected=-1;
  }
  function suggest(){
    const query=search.value.trim();
    results=matches(query,filter);
    if(query&&filter) {
      const own=new Set(results);
      const all=matches(query);
      // Keep exact matches at the top even if the learner began in another band.
      if(all.length && !own.has(all[0])) results=all;
      else results.push(...all.filter(o=>!own.has(o)));
    }
    choices.replaceChildren();
    if(!results.length){
      const msg=document.createElement('p');
      msg.textContent=t('没有匹配的词条，试试“把”或 fuxi。','No match. Try 把 or fuxi.','Нет совпадений. Попробуйте 把 или fuxi.');
      choices.append(msg);
    }
    results.forEach((item,i)=>{
      const option=document.createElement('div');
      option.id='option-'+i;
      option.setAttribute('role','option');
      option.setAttribute('aria-selected','false');
      option.innerHTML='<b lang="zh-CN">'+item.word+'</b><small>'+item.py+' · '+t(...item.title)+'</small><em>'+band(item.level)+'</em>';
      option.addEventListener('mousedown',e=>e.preventDefault());
      option.addEventListener('click',()=>choose(item));
      choices.append(option);
    });
    selected=-1;choices.scrollTop=0;choices.hidden=false;
    search.setAttribute('aria-expanded','true');search.removeAttribute('aria-activedescendant');
  }
  function choose(item, useLevel=true){
    if(!item)return;
    hide();
    root=current=item;
    if(useLevel)filter=Math.min(7,level=item.level);
    search.value=item.word;
    search.blur();
    zoom=1;x=y=0;
    renderArticle();renderGraph();renderReference();setFilters();
    const url=new URL(location.href);
    url.searchParams.delete('band');url.searchParams.delete('level');
    url.searchParams.set('q',item.word);
    try {history.replaceState(null,'',url);}catch{}
  }
  search.addEventListener('focus',()=>{search.select();suggest();});
  search.addEventListener('input',suggest);
  $('#finder').addEventListener('submit',event=>{
    event.preventDefault();
    if(choices.hidden)suggest();
    if(results.length)choose(results[Math.max(0,selected)]);
  });
  search.addEventListener('keydown',e=>{
    if(e.key==='Escape'){hide();return;}
    if(!['ArrowDown','ArrowUp'].includes(e.key))return;
    e.preventDefault();
    if(choices.hidden)suggest();
    if(!results.length)return;
    selected=(selected+(e.key==='ArrowDown'?1:selected<0?0:-1)+results.length)%results.length;
    [...choices.children].forEach((o,i)=>o.setAttribute('aria-selected',i===selected));
    const active=choices.children[selected];
    active.scrollIntoView({block:'nearest',behavior:'instant'});
    search.setAttribute('aria-activedescendant',active.id);
  });
  document.addEventListener('pointerdown',e=>{if(!$('#finder').contains(e.target))hide();});
  $('#finder').addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget))hide();});
  $('#center-on').addEventListener('click',()=>choose(current));
  $('#add').addEventListener('click',()=>{
    if(!CP.getQueue().includes(current.id))CP.toggleSaved(current.id);
    location.href='./booster.html?saved='+encodeURIComponent(current.id)+'&lang='+document.documentElement.lang;
  });
  function renderGraph() {
    const slim=$('#graph').clientWidth<440;
    const [w,h,cx,cy,R]=slim?[380,401,188,198,44]:[610,360,319,179,50];
    mind.setAttribute('viewBox','0 0 '+w+' '+h);
    mind.style.aspectRatio=w+'/'+h;
    const special=root.id==='ba';
    const headings=special?
      t(['常用搭配动作','对比与关联','高频生活场景'],['Common verbs','Compare','Everyday uses'],['Действия','Сравнение','Ситуации']):
      t(['相近用法','对比与关联','延伸练习'],['Related uses','Compare','Explore'],['Сочетания','Сравнение','Практика']);
    const tags=special?t(['动作搭配','句式对比','场景应用'],['Verbs','Contrast','In context'],['Действия','Связь','Контекст']):
      t(['关联','对比','拓展'],['Related','Compare','More'],['Связь','Сравнить','Далее']);
    const palette=[['#e6f3eb','#abcbbb','#165a42'],['#fae4bb','#e4b260','#784510'],['#fff9ed','#dcc69f','#79572c']];
    const centers=slim?[[153,130],[266,237],[157,295]]:[[230,132],[414,181],[251,262]];
    const titles=slim?[[95,22],[302,133],[86,273]]:[[130,27],[511,104],[132,222]];
    const slots=slim?[
      [[52,52],[143,52],[52,91],[143,91],[52,130]],
      [[310,163],[310,199]],[[76,300],[76,339],[76,378]]
    ]:[
      [[66,61],[165,61],[66,106],[165,106],[116,151]],
      [[515,148],[515,207]],[[123,253],[147,294],[174,335]]
    ];
    let lines='',buttons='',labels='';
    const label=(x,y,str,size,color,weight=550,len=0)=>
      '<text x="'+x+'" y="'+y+'" dominant-baseline="central" text-anchor="middle" font-weight="'+weight+'" fill="'+color+'" font-size="'+size+'"'+(len?' textLength="'+len+'" lengthAdjust="spacingAndGlyphs"':'')+'>'+str+'</text>';
    const path=(x1,y1,x2,y2,col,width=1.7)=>{
      const mid=(x1+x2)/2;
      return '<path d="M'+x1+' '+y1+' C'+mid+' '+y1+' '+mid+' '+y2+' '+x2+' '+y2+'" fill="none" stroke="'+col+'" stroke-width="'+width+'" stroke-linecap="round"/>';
    };
    const approx=(str,size)=>Array.from(str).reduce((n,c)=>n+(c.charCodeAt(0)>2000?1:.63)*size,0);
    root.links.forEach((ids,i)=>{
      const [tx,ty]=centers[i],[hx,hy]=titles[i],[bg,border,fg]=palette[i];
      labels+=label(hx,hy,headings[i],slim?12:15,fg,650);
      lines+=path(cx,cy,tx,ty,border,2.5);
      const tagWidth=Math.min(slim?69:79,Math.max(43,approx(tags[i],slim?10:11)+15));
      labels+='<rect x="'+(tx-tagWidth/2)+'" y="'+(ty-10)+'" rx="10" width="'+tagWidth+'" height="20" fill="'+bg+'"/>'+label(tx,ty,tags[i],slim?10:11,fg);
      ids.forEach((id,j)=>{
        const item=nodes.get(id);
        if(!item)return;
        const [a,b]=slots[i][j];
        const name=item.nodeLabel?t(...item.nodeLabel):item.word;
        const size=slim?13:15;
        const width=Math.max(slim?58:66,Math.min(approx(name,size)+24,slim?[85,123,125][i]:[92,154,146][i]));
        const fit=approx(name,size)>width-12?width-15:0;
        lines+=path(tx,ty,a,b,border).replace('<path ','<path class="branch" data-branch="'+id+'" ');
        buttons+='<g class="node" tabindex="0" role="button" data-id="'+id+'" aria-label="'+name+'" aria-pressed="'+(current===item)+'"><rect x="'+(a-width/2)+'" y="'+(b-16)+'" width="'+width+'" height="32" rx="16" fill="'+bg+'" stroke="'+border+'" stroke-width="1.25" filter="url(#lift)"/>'+label(a,b,name,size,fg,600,fit)+'</g>';
      });
    });
    const n=root.word.length;
    const font=n===1?38:n===2?27:n<5?18:14;
    const hub='<g class="node hub" tabindex="0" role="button" data-id="'+root.id+'" aria-label="'+root.word+'">'+
      '<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+12)+'" stroke="#92c5aa" fill="#fafbf5" stroke-width="1.4"/>'+
      '<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+6)+'" fill="none" stroke="#c6e1cf" stroke-width="4"/>'+
      '<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="url(#core)" filter="url(#lift)"/>'+
      label(cx,cy-10,root.word,font,'#fff',600,approx(root.word,font)>R*1.7?R*1.7:0)+
      label(cx,cy+21,root.py,13,'#f7e9c2',500,approx(root.py,13)>R*1.5?R*1.48:0)+'</g>';
    mind.innerHTML='<defs><linearGradient id="core" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#268462"/><stop offset="1" stop-color="#0b593d"/></linearGradient><filter id="lift" x="-25%" y="-40%" width="150%" height="190%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#6a5028" flood-opacity=".10"/></filter></defs><g id="world">'+lines+labels+buttons+hub+'</g>';
    adjustZoom();
    markBranch();
  }
  function markBranch(id=current.id) {
    mind.querySelectorAll('.branch').forEach(edge=>edge.classList.toggle('marked',edge.dataset.branch===id));
  }
  mind.addEventListener('pointerover',e=>{
    const target=e.target.closest('[data-id]');
    markBranch(target?.dataset.id);
  });
  mind.addEventListener('pointerleave',()=>markBranch());
  function adjustZoom(){
    const {width:w,height:h}=mind.viewBox.baseVal;
    const dx=(zoom-1)*w/2,dy=(zoom-1)*h/2;
    x=zoom<=1?0:Math.max(-dx,Math.min(x,dx));y=zoom<=1?0:Math.max(-dy,Math.min(y,dy));
    $('#world').setAttribute('transform','translate('+(x-dx)+' '+(y-dy)+') scale('+zoom+')');
    mind.classList.toggle('enlarged',zoom>1);
    $('#larger').disabled=zoom>=2;$('#smaller').disabled=zoom<=.75;
  }
  function inspect(e){
    const node=e.target.closest('[data-id]');
    if(!node||drag?.moved)return;
    current=nodes.get(node.dataset.id);
    markBranch();
    renderArticle();
    mind.querySelectorAll('[data-id]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===current.id));
    if (matchMedia('(max-width:960px)').matches) article.scrollIntoView({block:'start'});
  }
  mind.addEventListener('click',inspect);
  mind.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();drag=null;inspect(e);}});
  mind.addEventListener('pointerdown',e=>{
    drag=null;
    if(zoom<=1)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,ox:x,oy:y};
  });
  mind.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId||!e.buttons)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)<5)return;
    drag.moved=true;mind.setPointerCapture(e.pointerId);
    const f=mind.viewBox.baseVal.width/mind.getBoundingClientRect().width;
    x=drag.ox+dx*f;y=drag.oy+dy*f;adjustZoom();
  });
  $('#larger').onclick=()=>{zoom=Math.min(2,zoom+.25);adjustZoom();};
  $('#smaller').onclick=()=>{zoom=Math.max(.75,zoom-.25);adjustZoom();};
  $('#restore').onclick=()=>{zoom=1;x=y=0;adjustZoom();};
  const levels=[
    {"level": 1, "band": "初等 1–3", "status": "available", "vocab": 300, "vocabNew": 300, "hanziRead": 246, "hanziWriteNote": "与2级合100字", "grammar": 70, "tasks": 15, "topics": 30, "course": "《新HSK教程1》"},
    {"level": 2, "band": "初等 1–3", "status": "planned", "vocab": 500, "vocabNew": 200, "hanziRead": 371, "hanziWrite": 100, "grammar": 148, "tasks": 17, "topics": 34},
    {"level": 3, "band": "初等 1–3", "status": "available", "vocab": 1000, "vocabNew": 500, "hanziRead": 655, "hanziWrite": 250, "grammar": 244, "tasks": 22, "topics": 54, "course": "《新HSK教程3》"},
    {"level": 4, "band": "中等 4–6", "status": "planned", "vocab": 2000, "vocabNew": 1000, "hanziRead": 1096, "hanziWrite": 400, "grammar": 339, "tasks": 30, "topics": 77},
    {"level": 5, "band": "中等 4–6", "status": "planned", "vocab": 3600, "vocabNew": 1600, "hanziRead": 1527, "hanziWrite": 550, "grammar": 409, "tasks": 28, "topics": 72},
    {"level": 6, "band": "中等 4–6", "status": "planned", "vocab": 5400, "vocabNew": 1800, "hanziRead": 1940, "hanziWrite": 700, "grammar": 459, "tasks": 24, "topics": 68},
    {"level": 7, "band": "高等 7–9", "status": "planned", "vocab": 11000, "vocabNew": 5600, "hanziRead": 3088, "hanziWrite": 1200, "grammar": 593, "tasks": 30, "topics": 92, "sharedBand": "7–9"},
    {"level": 8, "band": "高等 7–9", "status": "planned", "vocab": 11000, "vocabNew": 5600, "hanziRead": 3088, "hanziWrite": 1200, "grammar": 593, "tasks": 30, "topics": 92, "sharedBand": "7–9"},
    {"level": 9, "band": "高等 7–9", "status": "planned", "vocab": 11000, "vocabNew": 5600, "hanziRead": 3088, "hanziWrite": 1200, "grammar": 593, "tasks": 30, "topics": 92, "sharedBand": "7–9"}
  ];
  function renderReference(){
    const cols=t(['级别','累计词汇','本级新增','认读汉字','书写汉字','累计语法','交际任务','核心话题'],
      ['Level','Words','New words','Read','Write','Grammar','Tasks','Topics'],
      ['Уровень','Слова','Новые','Чтение','Письмо','Грамматика','Задачи','Темы']);
    const fmt=n=>n.toLocaleString(document.documentElement.lang);
    $('#reference table').innerHTML='<thead><tr>'+cols.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
      levels.map(r=>'<tr class="'+(r.level===level?'chosen':'')+'"><th scope="row">HSK '+r.level+'</th>'+
      [r.vocab,r.vocabNew,r.hanziRead,r.hanziWrite||t('与2级合100字','100 with HSK 2','100 с HSK 2'),r.grammar,r.tasks,r.topics].map(n=>'<td>'+fmt(n)+'</td>').join('')+'</tr>').join('')+'</tbody>';
  }
  $('#show-levels').onclick=()=>{
    reference.hidden=!reference.hidden;
    $('#show-levels').setAttribute('aria-checked',!reference.hidden);
    if(!reference.hidden)reference.scrollIntoView({block:'nearest'});
  };
  function render(){
    setFilters();
    search.placeholder=t('搜汉字、词语、拼音、英文或句型','Hanzi, pinyin, English or patterns','Иероглиф, пиньинь, слово или конструкция');
    search.setAttribute('aria-label',search.placeholder);
    $('#hint').textContent=t('点选分支看例句，点击中心回到原词','Choose a node for examples. Select the centre to return.','Нажмите на узел для примеров, на центр — для возврата.');
    mind.setAttribute('aria-label',$('#hint').textContent);
    $('#larger').setAttribute('aria-label',t('放大','Zoom in','Увеличить'));
    $('#smaller').setAttribute('aria-label',t('缩小','Zoom out','Уменьшить'));
    renderArticle(false);renderGraph();renderReference();
  }
  search.value=requested||root.word;
  document.addEventListener('classpro:lang',render);
  window.addEventListener('pageshow',e=>{if(e.persisted)render();});
  window.addEventListener('resize',renderGraph);
  render();
  if(requested&&!matches(requested).length)suggest();
})();
