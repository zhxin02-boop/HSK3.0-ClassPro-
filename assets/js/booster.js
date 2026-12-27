(() => {
  'use strict';

  const verb=['动','verb','гл.'], noun=['名','noun','сущ.'], measure=['量','classifier','сч. сл.'];
  // Each item includes the target, two lines in context and an independent retrieval task.
  const item=(word,py,pos,en,ru,lines,chunk,question,options,correct=word)=>({
    word,py,pos,en,ru,lines,chunk,question,options,correct
  });
  const campus={
    3:[
      item('复习','fùxí',verb,'to review','повторять',[
        ['你今天复习了吗？','Nǐ jīntiān fùxí le ma?','Have you done any review today?','Ты сегодня повторял материал?'],
        ['刚复习完第三课，等会儿做练习。','Gāng fùxí wán dì sān kè, děng huìr zuò liànxí.','I just finished reviewing Lesson 3. I’ll do the exercises in a bit.','Я только что повторил третий урок. Чуть позже сделаю упражнения.']
      ],'先复习，再做练习','我们先_一下昨天学过的内容。',['复习','预习','学习']),
      item('发现','fāxiàn',verb,'to notice, to discover','замечать, обнаруживать',[
        ['你在找什么？','Nǐ zài zhǎo shénme?','What are you looking for?','Что ты ищешь?'],
        ['我刚发现学生证不见了。','Wǒ gāng fāxiàn xuéshengzhèng bú jiàn le.','I just realised my student ID is missing.','Я только что заметил, что пропал студенческий билет.']
      ],'发现问题','到教室后，我才_没带书。',['练习','发现','开始']),
      item('重要','zhòngyào',['形','adj.','прил.'],'important','важный',[
        ['学中文，什么最重要？','Xué Zhōngwén, shénme zuì zhòngyào?','What matters most when learning Chinese?','Что самое важное в изучении китайского?'],
        ['我觉得每天开口说最重要。','Wǒ juéde měitiān kāikǒu shuō zuì zhòngyào.','I think speaking every day matters most.','Думаю, важнее всего говорить каждый день.']
      ],'很重要的事情','这个日期很_，请一定记住。',['热闹','年轻','重要']),
      item('行李','xíngli',noun,'luggage','багаж',[
        ['你的行李在哪儿？','Nǐ de xíngli zài nǎr?','Where is your luggage?','Где твой багаж?'],
        ['我把行李放在宿舍了。','Wǒ bǎ xíngli fàng zài sùshè le.','I left my luggage in the dorm.','Я оставил багаж в общежитии.']
      ],'收拾行李','明天回国，今晚要收拾_。',['行李','作业','声音'])
    ],
    1:[
      item('你好','nǐ hǎo',['问候语','greeting','приветствие'],'hello','здравствуйте',[
        ['你好，我叫安娜。','Nǐ hǎo, wǒ jiào Ānnà.','Hello, I’m Anna.','Здравствуйте, меня зовут Анна.'],
        ['你好！我叫李明。','Nǐ hǎo! Wǒ jiào Lǐ Míng.','Hi! My name is Li Ming.','Привет! Меня зовут Ли Мин.']
      ],'老师，您好！','第一次见面，我说：“_，我叫安娜。”',['晚安','你好','再见']),
      item('学校','xuéxiào',noun,'school','школа',[
        ['你在哪儿学习中文？','Nǐ zài nǎr xuéxí Zhōngwén?','Where do you study Chinese?','Где ты учишь китайский?'],
        ['我在学校学习中文。','Wǒ zài xuéxiào xuéxí Zhōngwén.','I study Chinese at school.','Я учу китайский в школе.']
      ],'去学校上课','老师和学生都在_。',['学校','名字','汉语']),
      item('学习','xuéxí',verb,'to study','учиться, изучать',[
        ['你学习什么？','Nǐ xuéxí shénme?','What do you study?','Что ты изучаешь?'],
        ['我学习中文。','Wǒ xuéxí Zhōngwén.','I study Chinese.','Я изучаю китайский.']
      ],'学习中文','我在学校_汉语。',['学生','老师','学习']),
      item('朋友','péngyou',noun,'friend','друг, подруга',[
        ['他是你的同学吗？','Tā shì nǐ de tóngxué ma?','Is he your classmate?','Он твой однокурсник?'],
        ['是，他也是我的好朋友。','Shì, tā yě shì wǒ de hǎo péngyou.','Yes, and he’s a good friend too.','Да, и ещё он мой хороший друг.']
      ],'一个好朋友','安娜是我的好_。',['学校','朋友','今天'])
    ]
  };
  const classifiers={
    1:[
      item('本','běn',measure,'for bound books','для книг',[
        ['你有几本中文书？','Nǐ yǒu jǐ běn Zhōngwén shū?','How many Chinese books do you have?','Сколько у тебя книг на китайском?'],
        ['我有两本。','Wǒ yǒu liǎng běn.','I have two.','У меня две.']
      ],'一本书','桌子上有一_书。',['杯','本','口']),
      item('杯','bēi',measure,'a cup or glass of','чашка, стакан',[
        ['你想喝什么？','Nǐ xiǎng hē shénme?','What would you like to drink?','Что ты хочешь выпить?'],
        ['我想喝一杯茶。','Wǒ xiǎng hē yì bēi chá.','I’d like a cup of tea.','Я хочу чашку чая.']
      ],'一杯茶','请给我一_水。',['张','本','杯']),
      item('件','jiàn',measure,'for clothing or matters','для одежды и дел',[
        ['你带了几件衣服？','Nǐ dài le jǐ jiàn yīfu?','How many items of clothing did you bring?','Сколько вещей из одежды ты взял?'],
        ['我只带了三件。','Wǒ zhǐ dài le sān jiàn.','I only brought three.','Всего три.']
      ],'一件衣服','天冷了，多穿一_衣服吧。',['本','杯','件'])
    ],
    3:[
      item('张','zhāng',measure,'for flat objects','для плоских предметов',[
        ['你需要几张纸？','Nǐ xūyào jǐ zhāng zhǐ?','How many sheets of paper do you need?','Сколько листов бумаги тебе нужно?'],
        ['两张就够了。','Liǎng zhāng jiù gòu le.','Two will do.','Двух хватит.']
      ],'一张纸','请给我一_纸。',['张','杯','双']),
      item('双','shuāng',measure,'a pair of','пара',[
        ['你买了什么？','Nǐ mǎi le shénme?','What did you buy?','Что ты купил?'],
        ['我买了一双新鞋。','Wǒ mǎi le yì shuāng xīn xié.','I bought a new pair of shoes.','Я купил пару новых туфель.']
      ],'一双鞋','体育课要穿一_运动鞋。',['件','双','张'])
    ]
  };
  const grammar={
    1:[
      item('是','shì',verb,'to be','быть, являться',[
        ['她是谁？','Tā shì shéi?','Who is she?','Кто она?'],
        ['她是我的中文老师。','Tā shì wǒ de Zhōngwén lǎoshī.','She is my Chinese teacher.','Она моя преподавательница китайского языка.']
      ],'谁 + 是 + 什么人','我_留学生。',['是','有','去']),
      item('在','zài',verb,'to be somewhere','находиться',[
        ['小王在哪儿？','Xiǎo Wáng zài nǎr?','Where is Xiao Wang?','Где Сяо Ван?'],
        ['他在学校。','Tā zài xuéxiào.','He’s at school.','Он в школе.']
      ],'谁 + 在 + 哪儿','我的书_桌子上。',['叫','在','有'])
    ],
    3:[
      item('先……再……','xiān… zài…',['句型','pattern','модель'],'first… then…','сначала… затем…',[
        ['晚上怎么复习？','Wǎnshang zěnme fùxí?','How shall we review tonight?','Как будем повторять материал вечером?'],
        ['先读课文，再做练习。','Xiān dú kèwén, zài zuò liànxí.','Read the text first, then do the exercises.','Сначала прочитаем текст, потом сделаем упражнения.']
      ],'先 + 动作一，再 + 动作二','我们先吃饭，_去图书馆。',['又','最','再'],'再'),
      item('把','bǎ',['介','preposition','предлог'],'puts the object before the verb','ставит дополнение перед глаголом',[
        ['行李放在哪儿？','Xíngli fàng zài nǎr?','Where should I put my luggage?','Куда поставить багаж?'],
        ['请把行李放在门口。','Qǐng bǎ xíngli fàng zài ménkǒu.','Please put your luggage by the door.','Поставьте багаж у двери, пожалуйста.']
      ],'谁 + 把 + 东西 + 放在 + 地点','请_书放在桌子上。',['把','被','从'])
    ]
  };
  const character=['汉字','character','иероглиф'];
  const hanzi={
    1:[
      item('好','hǎo',character,'good','хороший',[
        ['她是你的朋友吗？','Tā shì nǐ de péngyou ma?','Is she your friend?','Она твоя подруга?'],
        ['她是我的好朋友。','Tā shì wǒ de hǎo péngyou.','She’s a good friend of mine.','Она моя хорошая подруга.']
      ],'好 = 女 + 子','女 + 子 → _',['明','好','休']),
      item('明','míng',character,'bright, clear','светлый, ясный',[
        ['你什么时候去学校？','Nǐ shénme shíhou qù xuéxiào?','When are you going to school?','Когда ты пойдёшь в школу?'],
        ['我明天去。','Wǒ míngtiān qù.','I’m going tomorrow.','Я иду завтра.']
      ],'明 = 日 + 月','日 + 月 → _',['明','休','好'])
    ],
    3:[
      item('休','xiū',character,'to rest','отдыхать',[
        ['我们休息一下吧？','Wǒmen xiūxi yíxià ba?','Shall we take a break?','Давай немного отдохнём?'],
        ['好，休息十分钟。','Hǎo, xiūxi shí fēnzhōng.','Sure, let’s take ten minutes.','Хорошо, отдохнём десять минут.']
      ],'休 = 亻 + 木','亻 + 木 → _',['明','休','体']),
      item('箱','xiāng',character,'box, case','ящик, чемодан',[
        ['这个箱子是谁的？','Zhège xiāngzi shì shéi de?','Whose suitcase is this?','Чей это чемодан?'],
        ['是我的行李箱。','Shì wǒ de xínglixiāng.','That’s my suitcase.','Это мой чемодан.']
      ],'箱 = ⺮ + 相','⺮ + 相 → _',['想','休','箱'])
    ]
  };
  const sets={campus,classifiers,grammar,hanzi};
  const writing={
    好:['先写女字旁，最后一笔改为提，再写“子”。','Write 女 first, ending it with a rising stroke, then write 子.','Сначала напишите 女 с восходящей последней чертой, затем 子.'],
    明:['左边的“日”写窄些，右边的“月”稍长。','Make 日 narrow and let 月 extend slightly lower.','Слева напишите узкое 日, справа чуть длиннее — 月.'],
    休:['“亻”写得窄些，给“木”的撇和捺留出空间。','Keep 亻 narrow so 木 has room for both diagonal strokes.','Оставьте справа от узкого 亻 место для наклонных черт 木.'],
    箱:['上方竹字头写扁，下方的“相”左窄右宽。','Keep the bamboo top short. In 相, make the left part narrower.','Сверху напишите ключ «бамбук» компактно. У 相 левая часть уже правой.']
  };

  // Each stalk segment joins two measured centres. Leaf clusters share a carved midrib.
  const joints=[[128,354],[138,306],[133,259],[128,210],[132,162],[141,112],[153,63],[169,16]];
  function garden(records, checkedIn, grow) {
    const done=records.length;
    const graphic=`<svg viewBox="0 0 276 402" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="fade-edges"><stop stop-color="black"/><stop offset=".09" stop-color="white"/><stop offset=".91" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
        <linearGradient id="fade-bottom" x2="0" y2="1"><stop offset=".91" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
        <mask id="grove-edges"><rect width="276" height="402" fill="url(#fade-edges)"/></mask>
        <mask id="grove-bottom"><rect width="276" height="402" fill="url(#fade-bottom)"/></mask>
        <linearGradient id="ridge" x1="0" y1="0" x2=".15" y2="1">
          <stop stop-color="#76ab92"/><stop offset=".56" stop-color="#bcd6ba"/><stop offset="1" stop-color="#faf8e8"/>
        </linearGradient>
        <linearGradient id="stem"><stop stop-color="#316645"/><stop offset=".21" stop-color="#83a754"/><stop offset=".37" stop-color="#c5ce6b"/><stop offset=".56" stop-color="#95b855"/><stop offset="1" stop-color="#2e734c"/></linearGradient>
        <linearGradient id="jade" x1=".8" y1="0" x2=".25" y2="1">
          <stop stop-color="#a6bb45"/><stop offset=".52" stop-color="#6e9e45"/><stop offset="1" stop-color="#25694b"/>
        </linearGradient>
        <linearGradient id="tip" x1=".9" y1="0" x2="0" y2="1">
          <stop stop-color="#ddd867"/><stop offset="1" stop-color="#679741"/>
        </linearGradient>
        <linearGradient id="mist" x2="0" y2="1"><stop stop-color="#fffff4" stop-opacity="0"/>
          <stop offset=".5" stop-color="#fffff4" stop-opacity=".97"/><stop offset="1" stop-color="#fffff4" stop-opacity="0"/></linearGradient>
        <radialGradient id="flare"><stop stop-color="#fcce58" stop-opacity=".95"/><stop offset=".5" stop-color="#ffd163" stop-opacity=".63"/><stop offset="1" stop-color="#ffdd76" stop-opacity="0"/></radialGradient>
        <radialGradient id="ember" cx=".36" cy=".3" r=".76"><stop stop-color="#fff6c4"/><stop offset=".5" stop-color="#ffdc77"/><stop offset="1" stop-color="#d38320"/></radialGradient>
        <radialGradient id="moss"><stop stop-color="#62944b"/><stop offset=".7" stop-color="#a5bf75" stop-opacity=".7"/><stop offset="1" stop-color="#afbf62" stop-opacity="0"/></radialGradient>
        <g id="blade">
          <path d="M0 0Q15-21 55-36Q29-8 0 0" fill="url(#jade)"/>
          <path d="M1-1Q12-10 50-33" stroke="#dceb92" fill="none" stroke-width=".72" opacity=".85"/>
        </g>
        <g id="frond">
          <path d="M0 0Q19-20 67-26" stroke="#477e41" fill="none" stroke-width="1.5"/>
          <use href="#blade" transform="translate(10 -8) rotate(-27) scale(.62 .82)"/>
          <use href="#blade" transform="translate(20 -14) rotate(40) scale(.96 .75)"/>
          <use href="#blade" transform="translate(32 -18) rotate(-6) scale(.75 .9)"/>
          <use href="#blade" transform="translate(52 -23) rotate(30) scale(.8 .6)"/>
        </g>
        <g id="grove-stalk">
          <path d="M0 300Q-6 181 22 0" fill="none" stroke="#4d875c" stroke-width="5"/>
          <path d="M0 300Q-6 181 22 0" fill="none" stroke="#eef3cf" stroke-dasharray="46 2" stroke-width="1.7"/>
          <use href="#frond" transform="translate(15 39) scale(.73) rotate(34)"/>
          <use href="#frond" transform="translate(13 53) scale(-.65 .65) rotate(40)"/>
          <use href="#frond" transform="translate(3 127) scale(.63) rotate(-12)"/>
          <use href="#frond" transform="translate(2 145) scale(-.8 .8)"/>
        </g>
        <g id="crane">
          <path d="M0 5Q6 2 10 5Q20 8 32-7Q25 6 15 8L23 12L13 10Q9 8 8 6L0 5" fill="#697967"/>
          <path d="M12 7Q5 1 4-6Q13-1 15 7" fill="#96a588"/>
          <path d="M4 4L7 3" stroke="#ac7741" stroke-width="1.15"/>
        </g>
      </defs>
      <g mask="url(#grove-edges)"><g mask="url(#grove-bottom)">
      <circle cx="192" cy="73" r="53" fill="#f9d178" opacity=".22"/>
      <path d="M-6 184Q13 171 27 193T54 207Q64 234 72 232Q93 222 105 239Q120 266 148 240Q164 214 189 238Q203 253 220 209Q233 166 254 181Q265 151 282 147V360H-6Z" fill="url(#ridge)" opacity=".35"/>
      <path d="M-8 203Q13 197 28 227T70 244Q89 274 109 270L151 291Q168 265 191 267Q212 252 226 226T254 213Q267 184 283 199V382H-8Z" fill="url(#ridge)" opacity=".55"/>
      <path d="M183 269Q218 257 228 229L249 220Q226 260 183 269M-5 215Q15 218 35 238Q29 235 12 234Z" fill="#ebdb9c" opacity=".54"/>
      <path d="M-4 199H280V316H-4Z" fill="url(#mist)"/>
      <path d="M-4 262Q10 230 31 247Q37 250 60 285Q87 321 99 317Q100 283 125 305Q151 318 166 314Q192 271 214 284Q236 244 260 232Q274 239 281 224V368H-4Z" fill="url(#ridge)" opacity=".55"/>
      <path d="M-4 277H281V367H-4Z" fill="url(#mist)"/>
      <g opacity=".3">
        <use href="#grove-stalk" transform="translate(34 272) scale(-.56 .56) rotate(8)"/>
        <use href="#grove-stalk" transform="translate(-5 222) scale(.63) rotate(-15)"/>
        <use href="#grove-stalk" transform="translate(268 196) scale(-.6 .6) rotate(-5)"/>
        <use href="#grove-stalk" transform="translate(227 262) scale(.59) rotate(7)"/>
      </g>
      <path d="M-5 366Q98 329 145 342Q216 330 280 355V400H-5Z" fill="url(#ridge)" opacity=".56"/>
      <path d="M-4 343Q55 332 89 352T165 351Q218 329 283 332L282 403H-4Z" fill="url(#ridge)" opacity=".7"/>
      <ellipse cx="132" cy="363" rx="129" ry="26" fill="url(#moss)" opacity=".55"/>
      <path d="M86 363Q137 345 167 360Q191 365 220 365Q160 369 81 365Z" fill="#447856" opacity=".33"/>
      <path d="M120 361Q106 341 98 341Q116 344 121 355L114 331Q127 339 124 362M130 360Q142 337 156 334L137 357Q147 348 165 348Q149 352 143 360" fill="url(#jade)" opacity=".82"/>
      <g fill="none" stroke="#fffef8" stroke-width="1.25" opacity=".8"><path d="M24 378Q73 370 126 381T263 379M-8 386Q61 381 108 391M206 373H252"/></g>
      <use href="#crane" transform="translate(25 40) scale(.81) rotate(-12)"/>
      <use href="#crane" transform="translate(60 28) scale(.52) rotate(-9)"/>
      <g fill="none" stroke="#daa950" stroke-width="1" opacity=".28">
        <path d="M-3 157Q30 165 46 153T30 141Q19 142 20 131T36 121Q45 103 61 115Q72 126 77 127Q88 131 101 126"/>
        <path d="M9 153Q39 152 42 145Q58 144 58 134Q55 126 48 133"/>
      </g>
      </g></g>
      ${joints.slice(0,-1).map(([x,y],i)=>{
        const [u,v]=joints[i+1], isNew=done===i+1&&grow;
        const stemHeight=i===6?31:52;
        const endX=x+(u-x)*.975,endY=y+(v-y)*.975;
        const r=6.8-i*.53;
        const flip=i%2?-1:1;
        return `<g class="internode ${i<done?'earned':'locked'}">
          <g transform="translate(${x} ${y}) rotate(${Math.atan2(endX-x,y-endY)*180/Math.PI})">
            <g class="${isNew?'shoot':''}">
              <path d="M${-r} 4Q${-r+1} -23 ${-r+.6} -${stemHeight}L${r-.6} -${stemHeight}Q${r-1} -23 ${r} 4Z" fill="url(#stem)"/>
              <path d="M${-r+2} 0L${-r+3} -${stemHeight-3}" stroke="#eff6bf" stroke-opacity=".55" stroke-width=".8"/>
              <path d="M${-r-1} 4Q0 6 ${r+1} 4" stroke="#3f6f3e" stroke-width="2" fill="none"/>
            </g>
          </g>
          <g transform="translate(${x+(u-x)*.46} ${y-22}) scale(${flip} 1)"><g class="${isNew?'sprig':''}">
            <use href="#frond" transform="rotate(${[17,23,16,22,21,18,14][i]}) scale(${[.68,.56,.69,.63,.56,.58,.44][i]})"/>
          </g></g>
        </g>`;
      }).join('')}
      <g transform="translate(162 37)">
        ${done===7?'<g class="'+(grow?'shoot':'')+'"><path d="M-3 0 6-28 11-28 3 0Z" fill="url(#stem)"/><g transform="translate(6 -19)"><g class="'+(grow?'sprig':'')+'"><use href="#blade" transform="scale(.54 .43) rotate(16)"/><use href="#blade" transform="scale(-.39 .44) rotate(-1)"/></g></g></g>':''}
      </g>
      ${joints.slice(0,-1).map(([x,y],i)=>{
        const flip=i%2?1:-1;
        const active=checkedIn && done===i+1;
        const earned=i<done;
        const label=text('Day ','Day ','День ')+(i+1);
        const dx=flip*56;
        const width=active?83:58;
        const word=records[i]?.word;
        const len=word?.length||0;
        return `<g class="joint ${active?'today':earned?'earned':'locked'}" transform="translate(${x} ${y})">
          <path d="M0 0H${dx}" stroke="var(--ring)" opacity=".72"/>
          <g transform="translate(${dx} 0)">
            <rect x="${-width/2}" y="${active?-23:-13}" width="${width}" height="${active?45:26}" rx="8" fill="var(--plaque)" stroke="var(--edge)"/>
            <text y="${active?-6:4}" text-anchor="middle" font-size="12.8" font-weight="${active?700:500}" fill="var(--caption)">${label}</text>
            ${active?`<text y="12" text-anchor="middle" font-size="${len>4?10:13}" fill="#65471c" data-earned="${i}"></text>`:''}
          </g>
          ${active?'<circle class="sun-halo" r="26" fill="url(#flare)"/>':''}
          <circle r="${active?9:6.6}" fill="${active?'url(#ember)':'var(--bead)'}" stroke="#fff" stroke-width="2"/>
          <circle r="${active?8:6}" fill="none" stroke="var(--ring)" stroke-width="1.2"/>
          ${earned?'<path d="m-3 0 2 2 4-4" fill="none" stroke="var(--check)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>':''}
        </g>`;
      }).join('')}
    </svg>`;
    $('#grove').innerHTML=graphic;
    const tagged=$('[data-earned]');
    if(tagged)tagged.textContent=records[done-1].word;
  }

  const { text, say, stopAudio, getQueue, toggleSaved, CONFIG:{links}, bible }=window.CP;
  const $=selector=>document.querySelector(selector);
  const topics={
    campus:['校园生活','Campus life','В кампусе'],
    classifiers:['高频量词','Classifiers','Счётные слова'],
    grammar:['实用语法','Grammar','Грамматика'],
    hanzi:['汉字拆解','Characters','Иероглифы'],
    saved:['我的收藏','Saved','Избранное']
  };
  const catalogue = new Map();
  for (const [kind, groups] of Object.entries(sets)) {
    for (const [n, rows] of Object.entries(groups)) {
      rows.forEach((row,i)=>{
        row.id=`hub-${kind}-${n}-${i}`;
        row.level=Number(n);
        row.kind=kind;
        catalogue.set(row.id,row);
      });
    }
  }
  for (const entry of bible) {
    const [question,correct,...other]=entry.drill;
    const options=other.slice();
    options.splice(entry.id.charCodeAt(0)%3,0,correct);
    catalogue.set(entry.id,{
      id:entry.id, level:entry.level, kind:'map', word:entry.word, py:entry.py, pos:entry.pos,
      en:entry.meaning[1], ru:entry.meaning[2], lines:entry.examples.slice(0,2),
      chunk:entry.collocation[0], question, options, correct
    });
  }
  const params=new URLSearchParams(location.search);
  const initial=params.get('saved');
  const linked=catalogue.get(initial);
  if (linked && !getQueue().includes(initial)) toggleSaved(initial);
  // The deep link is a one-time handoff. A later refresh must not re-save a removed item.
  if(linked) {
    const url=new URL(location.href);
    url.searchParams.delete('saved');
    try {history.replaceState(history.state,'',url);} catch {}
  }
  let level=Number(params.get('level'))===1||linked?.level===1?1:3;
  let mode=linked?'topics':'daily', topic=linked?'saved':'campus';
  let savedLevel=0;
  let index=0, answer='', completed=false, prompt=false;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const daysKey='classpro.bamboo.v1';
  let demo=false, progress=load();
  let growthFrame;
  const nav=$('.unit-nav');
  const bookmark=$('#bookmark');
  const sound=$('#hub-sound');
  const submit=$('#complete');

  // One local calendar day counts once towards the streak. Different exercises
  // can earn separate credits; repeated answers to the same item cannot.
  function day() {
    const d=new Date();
    return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
  }
  function load() {
    try {
      const stored=JSON.parse(localStorage.getItem(daysKey));
      if(Array.isArray(stored)) return stored.filter(v=>Number.isInteger(v?.day)&&catalogue.has(v.id));
    } catch {}
    return [];
  }
  function stats() {
    const days=new Map();
    for(const record of progress) if(!days.has(record.day)) days.set(record.day,record.id);
    const last=day(), checkedIn=days.has(last), chain=[];
    for(let d=checkedIn?last:last-1;days.has(d);d--)chain.unshift(catalogue.get(days.get(d)));
    // Yesterday's streak survives until midnight. Reserve the next joint for today.
    const week=chain.slice(Math.floor((chain.length-Number(checkedIn))/7)*7);
    return {streak:chain.length, count:Math.min(100,progress.length), week, checkedIn};
  }
  function drawGrowth(before) {
    const now=stats(), growth=!!before&&now.streak>before.streak;
    garden(now.week,now.checkedIn,growth);
    const reset=$('#reset-growth');
    reset.textContent=demo?text('退出演示','Exit demo','Выйти'):text('重置演示','Reset demo','Демо');
    reset.title=demo?text('恢复我的学习记录','Restore my progress','Вернуться к моему прогрессу'):text('在演示中从零开始，保留学习记录','Start a demo without changing my progress','Начать демонстрацию, сохранив мой прогресс');
    const start=performance.now();
    const target=$('#streak');
    $('.goal i').style.width=now.count+'%';
    cancelAnimationFrame(growthFrame);
    function step(t) {
      const pct=!before||reduce.matches?1:Math.min(1,(t-start)/780);
      const n=k=>`<strong>${pct===1?now[k]:Math.round(before[k]+pct*(now[k]-before[k]))}</strong>`;
      const nDays=n('streak'),total=n('count');
      target.innerHTML=text(`连续生长 ${nDays} 天 · 已积累 ${total} / 100`,
        `Streak in days ${nDays} · Practice ${total} / 100`,
        `Дней подряд ${nDays} · Баллы ${total} / 100`);
      if(pct<1) growthFrame=requestAnimationFrame(step);
    }
    step(start);
  }
  const isSaved=()=>mode==='topics'&&topic==='saved';
  const shelf=()=>getQueue().map(id=>catalogue.get(id)).filter(Boolean);
  function deck(){
    if (isSaved()) return shelf().filter(entry=>!savedLevel || entry.level===savedLevel);
    if (mode==='daily') {
      const base=campus[level];
      // Begin with the first unit, rotating on subsequent visits by local day.
      let first=day();
      const key='classpro.hub.start';
      try {
        first=Number(localStorage.getItem(key))||first;
        localStorage.setItem(key,String(first));
      } catch {}
      const rotation=Math.max(0,day()-first)%base.length;
      return [...base.slice(rotation),...base.slice(0,rotation)];
    }
    return sets[topic][level];
  }
  let active;
  if (linked) index=Math.max(0,shelf().findIndex(row=>row.id===initial));
  function updateAnswer() {
    const correct=answer===active.correct;
    $('.quiz').dataset.state=correct?'correct':answer?'wrong':'';
    $('#challenge span').textContent=answer;
    $('#choices').querySelectorAll('button').forEach((button,i)=>{
      const selected=answer===active.options[i];
      button.setAttribute('aria-pressed',selected);
      button.querySelector('svg').style.visibility=selected?'visible':'hidden';
      button.querySelector('path').setAttribute('d',correct?'M4 10l4 4 8-9':'M5 5l10 10M5 15 15 5');
      button.disabled=completed;
    });
    $('#complete span').textContent=completed?text('继续练习','Keep practising','Дальше'):text('完成今日加油','Finish practice','Завершить');
    submit.setAttribute('aria-disabled',!correct);
    const note=$('#answer-note');
    if(completed&&demo) note.textContent=text('演示完成。退出演示即可恢复个人记录。','Demo complete. Exit demo to restore your progress.','Демо завершено. Выйдите, чтобы вернуться к своему прогрессу.');
    else if(completed) note.textContent=text('已完成！今日同一练习只计一次。','Done! Each activity earns credit once a day.','Готово! За каждое задание баллы начисляются раз в день.');
    else if(correct) note.textContent=text('答对了，点击完成记录练习。','Correct! Finish to record your practice.','Верно! Нажмите «Завершить», чтобы отметить успех.');
    else if(answer) note.textContent=text('再试一次，留意句子的意思。','Try again. Think about the meaning of the sentence.','Попробуйте ещё раз. Обратите внимание на смысл фразы.');
    else note.textContent=prompt?text('请先选择答案。','Choose an answer first.','Сначала выберите ответ.'):'';
  }
  function label(button, value){
    button.title=value;
    button.setAttribute('aria-label',value);
  }
  function render() {
    $('.mode').setAttribute('aria-label',text('学习方式','Study mode','Режим'));
    $('.level').setAttribute('aria-label',text('请选择级别','Study level','Уровень'));
    $('#topics').hidden=mode==='daily';
    $('#topics').setAttribute('aria-label',text('专题自选','Choose a topic','Выбор темы'));
    document.querySelectorAll('[data-level]').forEach(button=>{
      button.setAttribute('aria-pressed',Number(button.dataset.level)===(isSaved()?savedLevel:level));
    });
    document.querySelectorAll('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.mode===mode));
    document.querySelectorAll('[data-topic]').forEach(button=>{
      const key=button.dataset.topic;
      button.textContent=text(...topics[key])+(key==='saved'?' · '+shelf().length:'');
      button.setAttribute('aria-pressed',key===topic);
    });
    const rows=deck();
    index=Math.min(index,Math.max(0,rows.length-1));
    active=rows[index];
    $('.unit').hidden=!active;
    $('.empty-shelf').hidden=!!active;
    $('.empty-shelf p').textContent=text('收藏夹还没有词条。试试从知识图谱选一个想练的词。','Your collection is empty. Choose a word from the map to practise.','В избранном пока пусто. Выберите слово на карте HSK.');
    if(isSaved()&&savedLevel) $('.empty-shelf p').textContent=text('这个级别还没有收藏。再次点击级别可查看全部收藏。','No saved items at this level. Tap this level again to show all items.','Нет сохранённых слов этого уровня. Нажмите на уровень ещё раз, чтобы увидеть все слова.');
    nav.hidden=!active;
    $('#unit-level').textContent='';
    $('#unit-tag').textContent=mode==='daily'?text('今日微补给 · 每日 3 分钟','Today · 3 minutes','Сегодня · 3 минуты'):text(...topics[topic]);
    $('#hub-start').href=level===1?links.hskBooster:links.hsk3Booster;
    if(!active)return;
    const {word,py,pos,kind,lines,chunk,options,question}=active;
    label(sound,text('朗读','Listen to ','Послушать ')+word);
    label($('#prev-card'),text('上一条','Previous','Назад'));
    label($('#next-card'),text('下一条','Next','Далее'));
    $('#counter').textContent=(index+1)+' / '+rows.length;
    for (const sel of ['#prev-card','#next-card','#counter']) $(sel).hidden=rows.length===1;
    const saved=getQueue().includes(active.id);
    bookmark.setAttribute('aria-pressed',saved);
    label(bookmark,saved?text('取消收藏','Remove from saved','Убрать из избранного'):text('加入收藏','Save','В избранное'));
    $('#unit-level').textContent='HSK '+active.level+' '+(kind==='campus'?text('核心词','core word','ключевое слово'):kind==='map'?text('收藏词条','saved','избранное'):text(...pos));
    $('.unit').dataset.length=word.length>4?'long':word.length>2?'mid':'short';
    $('#hub-word').textContent=word;
    $('#hub-pinyin').textContent=py;
    $('#gloss').innerHTML=`<span>[${text(...pos)}]</span> ${text(active.en,active.en,active.ru)}`;
    const sample=kind==='map';
    $('#context-title').textContent=sample?text('用法示例','In context','Примеры'):text('情境对话','In conversation','Диалог');
    $('#dialogue').innerHTML=lines.map(([zh,pinyin,en,ru],i)=>`<div class="turn"><b>${sample?i+1:i?'B':'A'}</b><div><p lang="zh-CN">${zh}</p><small lang="zh-Latn">${pinyin}</small><small lang="${text('en','en','ru')}">${text(en,en,ru)}</small></div></div>`).join('');
    const hint=kind==='hanzi'?text('部件拆解','Components','Части знака'):kind==='grammar'?text('句式结构','Structure','Структура'):text('常用搭配','Common phrase','Сочетание');
    $('#combination').innerHTML=`<small>${hint}</small><span lang="zh-CN">${chunk}</span>`;
    if(kind==='hanzi') $('#combination').append(' · '+text(...writing[word]));
    $('#challenge').innerHTML=question.replace('_','<span></span>');
    $('#choices').innerHTML=options.map((opt,i)=>`<button type="button"><b>${'ABC'[i]}</b>${opt}<svg viewBox="0 0 20 20" aria-hidden="true"><path/></svg></button>`).join('');
    $('#choices').querySelectorAll('button').forEach((button,i)=>button.addEventListener('click',()=>{
      answer=options[i];
      updateAnswer();
    }));
    updateAnswer();
  }
  function change(i=0){
    stopAudio();
    answer=''; completed=false; prompt=false;
    index=i;
    render();
    if(!reduce.matches) $('.unit').animate([{opacity:.6,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:190});
  }
  const step=d=>change((index+d+deck().length)%deck().length);
  $('#prev-card').addEventListener('click',()=>step(-1));
  $('#next-card').addEventListener('click',()=>step(1));
  document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{
    mode=button.dataset.mode;
    change();
  }));
  document.querySelectorAll('[data-level]').forEach(button=>button.addEventListener('click',()=>{
    level=Number(button.dataset.level);
    if(isSaved()) savedLevel=savedLevel===level?0:level;
    change();
  }));
  document.querySelectorAll('[data-topic]').forEach(button=>button.addEventListener('click',()=>{
    topic=button.dataset.topic;
    savedLevel=0;
    change();
  }));
  bookmark.addEventListener('click',()=>{
    toggleSaved(active.id);
    if(isSaved()) change(index);
    else render();
  });
  sound.addEventListener('click',()=>say(sound,active.word));
  submit.addEventListener('click',()=>{
    if(completed) return step(1);
    if(answer!==active.correct){prompt=true;updateAnswer();return;}
    if(!demo)progress=load();
    const before=stats();
    if(!progress.some(row=>row.id===active.id&&row.day===day())){
      progress.push({id:active.id,day:day()});
      if(!demo)try{localStorage.setItem(daysKey,JSON.stringify(progress));}catch{}
    }
    completed=true;
    updateAnswer();
    drawGrowth(before);
    if(matchMedia('(max-width:760px)').matches)$('.garden').scrollIntoView({block:'nearest',behavior:reduce.matches?'instant':'smooth'});
  });
  $('#reset-growth').addEventListener('click',()=>{
    demo=!demo;
    progress=demo?[]:load();
    change(index);
    drawGrowth();
  });
  document.addEventListener('classpro:lang',()=>{render();drawGrowth();});
  render();
  drawGrowth();
})();
