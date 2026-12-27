(() => {
  'use strict';

  // A study collection, not an exhaustive syllabus. Phrase levels follow the
  // key construction or vocabulary in the November 2025 syllabus.
  // Text triplets use Chinese, English, Russian. Example rows also include pinyin.
  const cp = window.CP;
  const grammar = ['核心语法剖析','Grammar','Грамматика'];
  const lexicon = ['实用词语','Vocabulary','Лексика'];
  const scenario = ['情境表达','Everyday expressions','Ситуации'];
  const pos = {
    verb: ['动','Verb','Глагол'], noun: ['名','Noun','Существительное'],
    adj: ['形','Adjective','Прилагательное'], mw: ['量','Classifier','Счётное слово'],
    prep: ['介','Preposition','Предлог'], particle: ['助','Particle','Частица'],
    link: ['连','Conjunction','Союз'], phrase: ['短语','Phrase','Выражение'],
    pattern: ['句型','Pattern','Конструкция'], greeting: ['问候语','Greeting','Приветствие']
  };
  const role = {
    S:['谁','Subject','Кто'], O:['东西','Object','Что'], V:['动词','Verb','Действие'],
    R:['结果/位置','Result/location','Итог / место'], P:['地点','Place','Где'],
    N:['名词','Noun','Предмет'], A:['动作一','Action 1','Действие 1'],
    B:['动作二','Action 2','Действие 2'], Q:['数量','Number','Сколько'],
    T:['时间','Time','Когда'], H:['人','Person','Кому'], G:['目标','Goal','Цель'],
    D:['内容','Content','Содержание'], J:['形容词','Adjective','Признак'],
    X:['情况','Situation','Условие'], Y:['结果','Result','Результат']
  };

  const entries = [];
  // Related nodes are grouped by use, contrast and context. The correct answer
  // comes first in each drill so that the activity can shuffle all three choices.
  function add(id, level, word, py, type, part, title, meaning, formula,
               examples, pitfall, collocation, drill, links, keywords = '') {
    entries.push({
      id, level, word, py, type, pos:pos[part], title, meaning,
      formula:formula.split(' ').map(t => role[t] || [t,t,t]),
      examples, pitfall, collocation, drill, keywords,
      links:links.map(group => group.split(' '))
    });
  }
  add('ba',3,'把','bǎ',grammar,'prep',
    ['把字句','The 把 construction','Конструкция с 把'],
    ['说明对某件东西做了什么','What you do to something','Что делают с предметом'],
    'S 把 O V R',
    [
      ['请把书放在桌子上。','Qǐng bǎ shū fàng zài zhuōzi shang.','Please put the book on the table.','Положите книгу на стол, пожалуйста.'],
      ['我把作业写完了。','Wǒ bǎ zuòyè xiěwán le.','I’ve finished my homework.','Я уже закончил домашнее задание.'],
      ['你把杯子递给我吧。','Nǐ bǎ bēizi dì gěi wǒ ba.','Could you pass me the cup?','Передай мне чашку, пожалуйста.']
    ],
    ['我把书看','我把书看完了','这里要说出动作的结果。','Show the result of reading.','Уточните результат чтения.'],
    ['把书放好','put the book away','убрать книгу на место'],
    ['请_书放在桌子上。','把','被','从'],
    ['fangzai xiewan xiganjing guanshang digei','bei gei','zhenglifangjian jiaozuoye diancandabao'],
    '把字句 处置句 结果补语 ba sentence disposal construction result location');

  add('bei',3,'被','bèi',grammar,'prep',
    ['被字句','The passive with 被','Пассив с 被'],
    ['从受影响的一方说起','Focus on who or what was affected','В центре внимания тот, на кого направлено действие'],
    'O 被 S V R',
    [
      ['我的书被人拿走了。','Wǒ de shū bèi rén názǒu le.','Someone took my book.','Кто-то забрал мою книгу.'],
      ['窗户被风吹开了。','Chuānghu bèi fēng chuīkāi le.','The wind blew the window open.','Ветер распахнул окно.'],
      ['我的名字被写错了。','Wǒ de míngzi bèi xiěcuò le.','My name was misspelled.','Моё имя написали с ошибкой.']
    ],
    ['书被我看','书被我看完了','在这里，加“完”说清结果。','Add 完 to show completion.','完 указывает на завершение действия.'],
    ['被风吹开','be blown open','распахнуться от ветра'],
    ['门_风吹开了。','被','把','向'],
    ['guanshang xiewan','ba gei','zhenglifangjian jiaozuoye'],'被动 被动句 passive voice');

  add('fangzai',3,'放在','fàng zài',scenario,'phrase',
    ['放在某处','Putting things somewhere','Куда положить вещь'],
    ['说出物品放在哪里','put or place something somewhere','положить или поставить куда-либо'],
    '把 O 放在 P',
    [
      ['你把钥匙放在哪儿了？','Nǐ bǎ yàoshi fàng zài nǎr le?','Where did you put the keys?','Куда ты положил ключи?'],
      ['我把钥匙放在门口了。','Wǒ bǎ yàoshi fàng zài ménkǒu le.','I left them by the door.','Я оставил их у двери.']
    ],
    ['请把书放在桌子。','请把书放在桌子上。','桌子是物品，加“上”表示位置。','上 locates the book on the table.','上 уточняет место на поверхности стола.'],
    ['放在书包里','put in a schoolbag','положить в рюкзак'],
    ['请把行李_门口。','放在','看见','写完'],
    ['ba xingli','digei guanshang','zhenglifangjian jichang'],'放在… 放置 put place location');

  add('xiewan',2,'写完','xiěwán',grammar,'phrase',
    ['结果补语“完”','Finishing with 完','Результат с 完'],
    ['写到最后，全部写好','finish writing','дописать'],
    'S 写完 O 了',
    [
      ['你写完作业了吗？','Nǐ xiěwán zuòyè le ma?','Have you finished your homework?','Ты уже закончил домашнее задание?'],
      ['还没有，我只写完了第一题。','Hái méiyǒu, wǒ zhǐ xiěwán le dì-yī tí.','Not yet. I’ve only finished the first question.','Пока нет. Я закончил только первое задание.']
    ],
    ['我写了完作业。','我写完了作业。','“完”紧跟“写”，“了”放在后面。','Keep 写完 together before 了.','Не разделяйте 写 и 完 частицей 了.'],
    ['写完作业','finish one’s homework','закончить домашнее задание'],
    ['这封信我已经写_了，可以寄了。','完','在','给'],
    ['le ba','guo fuxi','jiaozuoye tushuguan'],'写完了 完 finish result complement');

  add('xiganjing',3,'洗干净','xǐ gānjìng',grammar,'phrase',
    ['洗出结果','Washing something clean','Результат мытья'],
    ['洗到没有污渍','wash thoroughly','отмыть дочиста'],
    '把 O 洗 干净',
    [
      ['你把苹果洗干净了吗？','Nǐ bǎ píngguǒ xǐ gānjìng le ma?','Did you wash the apples well?','Ты хорошо вымыл яблоки?'],
      ['洗干净了，快吃吧。','Xǐ gānjìng le, kuài chī ba.','Yes, they’re clean. Help yourself.','Да, они чистые. Угощайся.']
    ],
    ['我把衣服洗了干净。','我把衣服洗干净了。','先说洗的结果，再加“了”。','Put the result before 了.','Сначала результат, затем 了.'],
    ['把手洗干净','wash your hands thoroughly','тщательно вымыть руки'],
    ['吃饭前，请把手_。','洗干净','关上','递给'],
    ['ba le','xiewan guanshang','zhenglifangjian diancandabao'],'结果补语 clean wash');

  add('guanshang',3,'关上','guānshang',scenario,'phrase',
    ['关好门窗','Closing doors and windows','Закрыть дверь или окно'],
    ['让门窗从开着变成关着','close or shut','закрыть'],
    '把 O 关上',
    [
      ['外面有点儿冷。','Wàimian yǒudiǎnr lěng.','It’s a little cold outside.','На улице прохладно.'],
      ['那我把窗户关上吧。','Nà wǒ bǎ chuānghu guānshang ba.','Then I’ll close the window.','Тогда я закрою окно.']
    ],
    ['请把门关了上。','请把门关上。','“关”和“上”连用，表示关好。','Keep 关 and 上 together.','Напишите 关上 без частицы внутри.'],
    ['随手关上门','close the door behind you','закрыть за собой дверь'],
    ['风太大了，请把窗户_。','关上','写完','复习'],
    ['ba bei','fangzai xiganjing','zhenglifangjian xuexiao'],'close shut door');

  add('digei',5,'递给','dì gěi',scenario,'phrase',
    ['把东西递给别人','Passing things to someone','Передача из рук в руки'],
    ['用手把东西送到对方手里','hand something to someone','подать что-либо кому-либо'],
    '把 O 递给 H',
    [
      ['请把菜单递给我。','Qǐng bǎ càidān dì gěi wǒ.','Please pass me the menu.','Передайте мне меню, пожалуйста.'],
      ['好，我再递给你一支笔。','Hǎo, wǒ zài dì gěi nǐ yì zhī bǐ.','Sure. I’ll pass you a pen too.','Хорошо. Я передам вам ещё и ручку.']
    ],
    ['请把笔递我给。','请把笔递给我。','“给”后面说接东西的人。','Name the recipient after 给.','Получателя ставьте после 给.'],
    ['递给老师','hand to the teacher','передать преподавателю'],
    ['请把那本词典_我。','递给','关上','写完'],
    ['ba gei','fangzai tijiao','diancandabao jiaozuoye'],'pass hand transfer');

  add('gei',1,'给','gěi',lexicon,'verb',
    ['给人东西','Giving someone something','Как передать вещь'],
    ['让别人得到某样东西','give','давать'],
    'S 给 H O',
    [
      ['你能给我一张纸吗？','Nǐ néng gěi wǒ yì zhāng zhǐ ma?','Could you give me a sheet of paper?','Можешь дать мне лист бумаги?'],
      ['可以，我给你两张。','Kěyǐ, wǒ gěi nǐ liǎng zhāng.','Of course. I’ll give you two.','Конечно. Я дам тебе два листа.']
    ],
    ['我给一本书他。','我给他一本书。','“给”作动词时，先说人，再说东西。','The recipient comes before the gift.','Сначала получатель, потом предмет.'],
    ['给朋友一本书','give a friend a book','дать другу книгу'],
    ['请_我一杯水。','给','被','从'],
    ['ben zhang','ba digei','pengyou xuexiao'],'转交 give recipient');

  add('zhenglifangjian',4,'整理房间','zhěnglǐ fángjiān',scenario,'phrase',
    ['收拾住处','Tidying up','Уборка в комнате'],
    ['把房间里的东西放整齐','tidy the room','привести комнату в порядок'],
    'S 整理 房间',
    [
      ['你周末打算做什么？','Nǐ zhōumò dǎsuàn zuò shénme?','What are your plans for the weekend?','Что ты собираешься делать в выходные?'],
      ['我想先整理房间，再去买菜。','Wǒ xiǎng xiān zhěnglǐ fángjiān, zài qù mǎi cài.','I’ll tidy my room, then buy groceries.','Сначала уберу комнату, потом схожу за продуктами.']
    ],
    ['我正在整理了房间。','我正在整理房间。','“正在”表示动作还在进行，这里去掉“了”。','With 正在 the activity is ongoing. Omit 了 here.','正在 обозначает процесс. Здесь 了 не нужно.'],
    ['周末整理房间','tidy up at the weekend','убраться в выходные'],
    ['房间太乱了，我们一起_吧。','整理房间','交作业','点餐打包'],
    ['fangzai guanshang xiganjing','ba xianzai','xingli pengyou'],'tidy clean room');

  add('jiaozuoye',4,'交作业','jiāo zuòyè',scenario,'phrase',
    ['提交作业','Handing in homework','Сдача домашнего задания'],
    ['把做好的作业交给老师','hand in homework','сдать домашнее задание'],
    'S T 交 作业',
    [
      ['我们什么时候交作业？','Wǒmen shénme shíhou jiāo zuòyè?','When is the homework due?','Когда нужно сдать домашнее задание?'],
      ['请在周五以前交作业。','Qǐng zài zhōuwǔ yǐqián jiāo zuòyè.','Please hand it in before Friday.','Сдайте работу до пятницы, пожалуйста.']
    ],
    ['我把作业交老师给了。','我把作业交给老师了。','“交给”后面接收作业的人。','Name the recipient after 交给.','После 交给 укажите получателя.'],
    ['按时交作业','hand homework in on time','сдать работу вовремя'],
    ['请把做好的作业_老师。','交给','关上','准备'],
    ['xiewan gei','tijiao ba','xuexiao fuxi'],'submit homework hand in');

  add('diancandabao',5,'点餐打包','diǎncān dǎbāo',scenario,'phrase',
    ['外带点餐','Ordering takeaway','Заказ еды с собой'],
    ['点好餐，请店员装好带走','order food to go','заказать еду с собой'],
    '请 把 O 打包',
    [
      ['您在这里吃还是打包？','Nín zài zhèli chī háishi dǎbāo?','For here or to go?','Здесь будете есть или с собой?'],
      ['请把这份饭打包。','Qǐng bǎ zhè fèn fàn dǎbāo.','Please pack this meal to go.','Упакуйте эту порцию с собой, пожалуйста.']
    ],
    ['请把这份饭打了包好。','请把这份饭打包好。','先说“打包”，再用“好”说明完成。','Put 好 after the whole verb 打包.','Поставьте 好 после всего глагола 打包.'],
    ['打包带走','pack to go','упаковать с собой'],
    ['我不在店里吃，请帮我_。','打包','预习','复习'],
    ['ba digei','xiganjing gei','pengyou jichang'],'点餐 打包 takeaway restaurant');
  add('nihao',1,'你好','nǐ hǎo',lexicon,'greeting',
    ['见面问候','Greetings','Приветствие'],['见面时向对方打招呼','hello','здравствуйте'],'你好',
    [
      ['你好，我叫安娜。','Nǐ hǎo, wǒ jiào Ānnà.','Hello, I’m Anna.','Здравствуйте, меня зовут Анна.'],
      ['你好，很高兴认识你。','Nǐ hǎo, hěn gāoxìng rènshi nǐ.','Hello, nice to meet you.','Здравствуйте, приятно познакомиться.']
    ],
    ['你们好们！','你们好！','“们”跟在人称代词后。','Attach 们 to the pronoun.','Добавьте 们 к местоимению.'],
    ['老师好','Hello, teacher','Здравствуйте, учитель'],
    ['第一次见面，我说：“_，我叫安娜。”','你好','再见','晚安'],
    ['pengyou','xiexie','xuexiao jichang'],'hi hello greet');

  add('ben',1,'本','běn',lexicon,'mw',
    ['书的量词','Counting books','Счёт книг'],['用来数书、词典等','a measure word for books','счётное слово для книг'],'Q 本 N',
    [
      ['你有几本中文书？','Nǐ yǒu jǐ běn Zhōngwén shū?','How many Chinese books do you have?','Сколько у тебя книг на китайском языке?'],
      ['我有两本中文书。','Wǒ yǒu liǎng běn Zhōngwén shū.','I have two books in Chinese.','У меня две книги на китайском.']
    ],
    ['我有两书。','我有两本书。','数书时在数字和“书”之间加“本”。','Put 本 between the number and 书.','Между числом и 书 нужно 本.'],
    ['一本词典','a dictionary','один словарь'],
    ['我想买一_书。','本','杯','张'],
    ['gei xuexi','zhang jian','tushuguan xuexiao'],'量词 书 classifier measure word book');

  add('xuexi',1,'学习','xuéxí',lexicon,'verb',
    ['学习一门语言','Learning a language','Изучение языка'],['学知识或练本领','study, learn','изучать, учиться'],'S 学习 D',
    [
      ['你在哪儿学习中文？','Nǐ zài nǎr xuéxí Zhōngwén?','Where do you study Chinese?','Где ты изучаешь китайский язык?'],
      ['我在北京学习中文。','Wǒ zài Běijīng xuéxí Zhōngwén.','I study Chinese in Beijing.','Я изучаю китайский в Пекине.']
    ],
    ['我学习在北京中文。','我在北京学习中文。','地点放在“学习”前。','Put the place before 学习.','Место ставьте перед 学习.'],
    ['学习汉语','learn Chinese','изучать китайский'],
    ['我每天_中文。','学习','关上','递给'],
    ['pengyou xuexiao','fuxi yuxi','tushuguan jiaozuoye'],'learn study language');

  add('xuexiao',1,'学校','xuéxiào',lexicon,'noun',
    ['说出学习地点','At school','В школе'],['上课和学习的地方','school','школа'],'S 在 学校 V',
    [
      ['你几点去学校？','Nǐ jǐ diǎn qù xuéxiào?','What time do you leave for school?','Во сколько ты идёшь в школу?'],
      ['我八点到学校。','Wǒ bā diǎn dào xuéxiào.','I get to school at eight.','Я прихожу в школу в восемь.']
    ],
    ['我学校去上课。','我去学校上课。','表达去某地做事，用“去＋地点＋动作”。','Use 去 before your destination.','Перед местом назначения поставьте 去.'],
    ['在学校上课','attend classes at school','заниматься в школе'],
    ['我们在_上中文课。','学校','学习','朋友'],
    ['xuexi nihao','tushuguan jichang','jiaozuoye pengyou'],'campus school');

  add('pengyou',1,'朋友','péngyou',lexicon,'noun',
    ['介绍朋友','Introducing a friend','Представляем друга'],['关系亲近、常来往的人','friend','друг, подруга'],'S 是 我的 朋友',
    [
      ['她是你的朋友吗？','Tā shì nǐ de péngyou ma?','Is she your friend?','Она твоя подруга?'],
      ['对，她是我的好朋友。','Duì, tā shì wǒ de hǎo péngyou.','Yes, she’s a good friend of mine.','Да, она моя хорошая подруга.']
    ],
    ['他是我朋友好。','他是我的好朋友。','“好”放在“朋友”前面。','Put 好 before 朋友.','Поставьте 好 перед 朋友.'],
    ['好朋友','close friend','близкий друг'],
    ['安娜是我的好_。','朋友','学习','你好'],
    ['nihao xiexie','gei digei','xuexiao diancandabao'],'friend');

  add('le',1,'了','le',grammar,'particle',
    ['动作完成','Completed actions','Завершённое действие'],['说明动作已经发生','mark a completed action','показатель завершённого действия'],'S V 了 O',
    [
      ['今天你买了什么？','Jīntiān nǐ mǎi le shénme?','What did you buy today?','Что ты сегодня купил?'],
      ['我买了一本书。','Wǒ mǎi le yì běn shū.','I bought a book.','Я купил книгу.']
    ],
    ['昨天我没买了书。','昨天我没买书。','否定过去的动作，用“没”并去掉动词后的“了”。','Use 没 without the completion marker 了.','При отрицании с 没 уберите 了 после глагола.'],
    ['买了一本书','bought a book','купить книгу'],
    ['昨天我买_一本书，今天就看完了。','了','吗','呢'],
    ['xiewan guanshang','guo bei','ben jiaozuoye'],'completed action particle completion');

  add('jian',1,'件','jiàn',lexicon,'mw',
    ['数衣服','Counting clothes','Счёт предметов одежды'],['数衣服或事情','a classifier for clothes and matters','счётное слово для одежды и дел'],'Q 件 N',
    [
      ['你想买哪件衣服？','Nǐ xiǎng mǎi nǎ jiàn yīfu?','Which item of clothing would you like?','Какую вещь ты хочешь купить?'],
      ['我想买这件白衬衫。','Wǒ xiǎng mǎi zhè jiàn bái chènshān.','I’d like this white shirt.','Я хочу купить эту белую рубашку.']
    ],
    ['一本衣服','一件衣服','衣服用“件”，书用“本”。','Use 件 for clothes and 本 for books.','Для одежды используйте 件, для книг 本.'],
    ['两件衣服','two items of clothing','две вещи'],
    ['箱子里有三_衣服。','件','本','张'],
    ['xingli xiganjing','ben zhang','zhenglifangjian jichang'],'clothes classifier measure word');

  add('xiexie',1,'谢谢','xièxie',lexicon,'verb',
    ['表达感谢','Saying thanks','Благодарность'],['向别人表示感谢','thank you','спасибо'],'谢谢 H',
    [
      ['谢谢你帮我。','Xièxie nǐ bāng wǒ.','Thank you for helping me.','Спасибо, что помог мне.'],
      ['不客气。','Bú kèqi.','You’re welcome.','Не за что.']
    ],
    ['我谢谢给你。','谢谢你。','“谢谢”后面直接接人。','Name the person directly after 谢谢.','После 谢谢 сразу укажите человека.'],
    ['谢谢老师','thank you, teacher','спасибо, учитель'],
    ['朋友帮了我，我向他道谢：“_你！”','谢谢','你好','再见'],
    ['pengyou gei','nihao','xuexiao diancandabao'],'thanks thank you');

  add('guo',2,'过','guo',grammar,'particle',
    ['说经历','Past experience','Прошлый опыт'],['表示以前有某种经历','have done something before','доводилось что-то делать'],'S V 过 O',
    [
      ['你去过上海吗？','Nǐ qùguo Shànghǎi ma?','Have you been to Shanghai?','Ты бывал в Шанхае?'],
      ['我去过两次。','Wǒ qùguo liǎng cì.','I’ve been twice.','Я был там два раза.']
    ],
    ['我过学中文。','我学过中文。','说经历时，“过”放在动词后，读轻声。','Put unstressed 过 after the verb.','Безударное 过 ставится после глагола.'],
    ['去过两次','have been twice','бывать два раза'],
    ['我从来没去_北京。','过','了','的'],
    ['ci xuexi','le bi','jichang tushuguan'],'experience have been aspect particle');

  add('bi',2,'比','bǐ',grammar,'prep',
    ['比较两者','Comparisons','Сравнение'],['比较两者的不同','more … than','более … чем'],'甲 比 乙 J',
    [
      ['今天比昨天冷吗？','Jīntiān bǐ zuótiān lěng ma?','Is it colder today than yesterday?','Сегодня холоднее, чем вчера?'],
      ['今天比昨天冷两度。','Jīntiān bǐ zuótiān lěng liǎng dù.','It’s two degrees colder today.','Сегодня на два градуса холоднее.']
    ],
    ['我比他很高。','我比他高。','这里比较身高，形容词前不用“很”。','Leave out 很 in this comparison.','В таком сравнении 很 не нужно.'],
    ['比昨天暖和','warmer than yesterday','теплее, чем вчера'],
    ['姐姐_我大三岁。','比','把','被'],
    ['zhongyao faxian','suiran yuqi','xuexiao pengyou'],'comparative more than comparison');

  add('suiran',2,'虽然…但是…','suīrán…dànshì…',grammar,'link',
    ['表示转折','Expressing contrast','Противопоставление'],['后面的情况和预想不同','although …, …','хотя …, но …'],'虽然 X 但是 Y',
    [
      ['虽然下雨了，但是他还是来了。','Suīrán xiàyǔ le, dànshì tā háishi lái le.','Although it rained, he still came.','Хотя шёл дождь, он всё же пришёл.'],
      ['虽然很累，但是我很开心。','Suīrán hěn lèi, dànshì wǒ hěn kāixīn.','I’m tired but very happy.','Я очень устал, но я рад.']
    ],
    ['虽然下雨，所以我还是去了。','虽然下雨，但是我还是去了。','这里表示转折，用“但是”。','Use 但是 to introduce a contrast.','Для противопоставления используйте 但是.'],
    ['虽然很忙，但是很开心','busy but happy','занят, но доволен'],
    ['虽然这道题很难，_我做对了。','但是','所以','因为'],
    ['bi zhongyao','yinwei jishi','xuexi jiaozuoye'],'虽然 但是 虽然但是 although but contrast');

  add('yinwei',2,'因为…所以…','yīnwèi…suǒyǐ…',grammar,'link',
    ['说明原因','Cause and effect','Причина и следствие'],['先说原因，再说结果','because …, so …','так как …, поэтому …'],'因为 原因 所以 Y',
    [
      ['因为下雨，所以我没出门。','Yīnwèi xiàyǔ, suǒyǐ wǒ méi chūmén.','I stayed in because it was raining.','Я остался дома, потому что шёл дождь.'],
      ['因为要考试，所以我在复习。','Yīnwèi yào kǎoshì, suǒyǐ wǒ zài fùxí.','I’m reviewing because I have an exam coming up.','Я повторяю материал, потому что скоро экзамен.']
    ],
    ['因为下雨，但是我没出门。','因为下雨，所以我没出门。','“所以”引出结果。','Introduce the result with 所以.','所以 вводит следствие.'],
    ['因为有课，所以早起','get up early for class','рано встать из-за занятий'],
    ['因为今天要考试，_我昨晚早早就睡了。','所以','虽然','即使'],
    ['zhunbei fuxi','suiran jishi','xuexiao jichang'],'因为 所以 因为所以 because reason so');

  add('zhunbei',2,'准备','zhǔnbèi',lexicon,'verb',
    ['准备做事','Getting ready','Подготовка'],['提前做好安排或打算做某事','prepare, plan to','готовиться, собираться'],'S 准备 V O',
    [
      ['你准备去哪儿？','Nǐ zhǔnbèi qù nǎr?','Where are you planning to go?','Куда ты собираешься?'],
      ['我准备去图书馆。','Wǒ zhǔnbèi qù túshūguǎn.','I’m going to the library.','Я собираюсь в библиотеку.']
    ],
    ['我准备去明天。','我准备明天去。','“明天”放在“去”前。','Put 明天 before 去.','Поставьте 明天 перед 去.'],
    ['准备考试','prepare for an exam','готовиться к экзамену'],
    ['我_明年去中国留学。','准备','洗干净','关上'],
    ['yuxi fuxi','xianzai shenqing','tushuguan jichang'],'plan prepare');

  add('jichang',2,'机场','jīchǎng',lexicon,'noun',
    ['接机地点','Meeting at the airport','Встреча в аэропорту'],['飞机起飞和降落的地方','airport','аэропорт'],'去 机场 V',
    [
      ['你几点到机场？','Nǐ jǐ diǎn dào jīchǎng?','What time will you arrive at the airport?','Во сколько ты будешь в аэропорту?'],
      ['我三点到机场。','Wǒ sān diǎn dào jīchǎng.','I’ll be at the airport at three.','Буду в аэропорту в три часа.']
    ],
    ['我到在机场了。','我到机场了。','表示到达，用“到＋地点”。','Use 到 directly before the destination.','После 到 сразу укажите место.'],
    ['去机场接朋友','pick up a friend at the airport','встретить друга в аэропорту'],
    ['坐飞机前，我们先去_办登机手续。','机场','学校','图书馆'],
    ['xingli pengyou','xuexiao tushuguan','zhunbei guo'],'airport flight');

  add('ci',2,'次','cì',lexicon,'mw',
    ['数动作次数','Frequency','Сколько раз'],['说明动作发生了几回','time, occasion','раз'],'V 过 Q 次',
    [
      ['你去过几次北京？','Nǐ qùguo jǐ cì Běijīng?','How many times have you been to Beijing?','Сколько раз ты был в Пекине?'],
      ['我去过三次。','Wǒ qùguo sān cì.','I’ve been three times.','Я был три раза.']
    ],
    ['我去过两北京。','我去过两次北京。','数动作发生的次数，用“次”。','Add 次 to count visits.','Для подсчёта поездок нужно 次.'],
    ['再说一次','say it again','сказать ещё раз'],
    ['我没听清，请再说一_。','次','本','件'],
    ['guo fuxi','ben zhang','jichang xuexi'],'times frequency classifier');

  add('fuxi',3,'复习','fùxí',lexicon,'verb',
    ['回顾学过的内容','Reviewing a lesson','Повторение материала'],['再学一遍学过的内容','review, revise','повторять изученное'],'S 复习 D',
    [
      ['你今天复习了吗？','Nǐ jīntiān fùxí le ma?','Did you review today?','Ты сегодня повторял материал?'],
      ['刚复习完第三课，等会儿做练习。','Gāng fùxíwán dì-sān kè, děnghuìr zuò liànxí.','I just reviewed Lesson 3. I’ll do the exercises in a bit.','Только что повторил третий урок. Чуть позже сделаю упражнения.'],
      ['我们一起复习生词吧。','Wǒmen yìqǐ fùxí shēngcí ba.','Let’s review the new words together.','Давай вместе повторим новые слова.']
    ],
    ['考试前再预习昨天学过的词。','考试前再复习昨天学过的词。','学过的内容用“复习”。','Use 复习 for material already studied.','Для пройденного материала используйте 复习.'],
    ['先复习，再做练习','review first, then practise','сначала повторить, затем выполнить упражнения'],
    ['我们先_一下昨天学过的内容。','复习','预习','递给'],
    ['xianzai ci xiewan','yuxi xuexi','tushuguan jiaozuoye xuexiao'],'review revise revision review lessons');

  add('xianzai',3,'先…再…','xiān…zài…',grammar,'pattern',
    ['动作顺序','Sequencing actions','Порядок действий'],['按先后顺序说两件事','first …, then …','сначала …, потом …'],'先 A 再 B',
    [
      ['我们先复习，再做练习吧。','Wǒmen xiān fùxí, zài zuò liànxí ba.','Let’s review first, then do the exercises.','Давай сначала повторим материал, а потом сделаем упражнения.'],
      ['你先洗手，再吃饭。','Nǐ xiān xǐ shǒu, zài chīfàn.','Wash your hands before you eat.','Сначала вымой руки, потом ешь.']
    ],
    ['我先看书，在写作业。','我先看书，再写作业。','表示下一步用“再”，不用“在”。','Use 再 for the next step.','Следующий шаг вводит 再.'],
    ['先听，再说','listen first, then speak','сначала послушать, потом сказать'],
    ['我们先看课文，_做练习。','再','在','从'],
    ['fuxi xiewan','yuxi guo','zhenglifangjian jiaozuoye'],'先 再 先再 先……再…… sequence first then');

  add('faxian',3,'发现','fāxiàn',lexicon,'verb',
    ['发现新情况','Noticing something','Обнаружение'],['注意到原来不知道的事','discover, notice','обнаружить, заметить'],'S 发现 X',
    [
      ['你什么时候发现的？','Nǐ shénme shíhou fāxiàn de?','When did you notice?','Когда ты это заметил?'],
      ['到了机场，我才发现没带护照。','Dào le jīchǎng, wǒ cái fāxiàn méi dài hùzhào.','Only at the airport did I realise I’d forgotten my passport.','Только в аэропорту я заметил, что забыл паспорт.']
    ],
    ['我发现出来了一个问题。','我发现了一个问题。','“发现”本身就表示有了新认识，通常不加“出来”。','发现 already expresses discovery.','发现 уже выражает обнаружение.'],
    ['发现问题','spot a problem','обнаружить проблему'],
    ['打开书包后，我才_少了一本书。','发现','复习','打包'],
    ['le bi','zhongyao jianyi','jichang xingli'],'find notice discover');

  add('zhongyao',3,'重要','zhòngyào',lexicon,'adj',
    ['说重要性','Importance','Важность'],['关系很大，值得重视','important','важный'],'N 很 重要',
    [
      ['学中文，什么最重要？','Xué Zhōngwén, shénme zuì zhòngyào?','What matters most when learning Chinese?','Что важнее всего при изучении китайского?'],
      ['我觉得每天开口说很重要。','Wǒ juéde měitiān kāikǒu shuō hěn zhòngyào.','I think speaking every day is important.','Думаю, очень важно говорить каждый день.']
    ],
    ['这是一个重要问题的。','这是一个重要的问题。','用“重要的”修饰后面的名词。','Place 的 before the noun.','Поставьте 的 перед существительным.'],
    ['重要的决定','an important decision','важное решение'],
    ['护照很_，一定要保管好。','重要','打包','复习'],
    ['bi faxian','jianyi quanheng','xuexi shenqing'],'importance important essential');

  add('xingli',3,'行李','xíngli',lexicon,'noun',
    ['出行物品','Travel essentials','Вещи в поездке'],['出门时携带的箱包和物品','luggage, baggage','багаж'],'Q 件 行李',
    [
      ['您有几件行李？','Nín yǒu jǐ jiàn xíngli?','How many bags do you have?','Сколько у вас мест багажа?'],
      ['我有两件行李。','Wǒ yǒu liǎng jiàn xíngli.','I have two bags.','У меня два места багажа.']
    ],
    ['我带了两本行李。','我带了两件行李。','行李按“件”来数。','Count bags with 件.','Для багажа используйте 件.'],
    ['托运行李','check in luggage','сдать багаж'],
    ['上飞机前，我要托运两件_。','行李','学校','朋友'],
    ['jian fangzai','zhang ben','jichang zhenglifangjian'],'luggage baggage suitcase airport');

  add('zhang',3,'张','zhāng',lexicon,'mw',
    ['数平面的物品','Counting flat objects','Счёт плоских предметов'],['常用来数纸、票、照片等','a classifier for flat things','счётное слово для плоских предметов'],'Q 张 N',
    [
      ['你要几张票？','Nǐ yào jǐ zhāng piào?','How many tickets would you like?','Сколько билетов вам нужно?'],
      ['请给我两张票。','Qǐng gěi wǒ liǎng zhāng piào.','Two tickets, please.','Два билета, пожалуйста.']
    ],
    ['一本照片','一张照片','数单张照片用“张”。','Use 张 for a single photo.','Считайте фотографии с помощью 张.'],
    ['一张纸','a sheet of paper','лист бумаги'],
    ['桌子上有三_照片。','张','本','次'],
    ['gei digei','ben jian','xuexiao jichang'],'flat photo paper classifier');

  add('tushuguan',3,'图书馆','túshūguǎn',lexicon,'noun',
    ['借书和学习','Borrowing books','Где взять книгу'],['可以看书、借书的地方','library','библиотека'],'在 图书馆 V',
    [
      ['下课后你去哪儿？','Xiàkè hòu nǐ qù nǎr?','Where are you going after class?','Куда ты идёшь после занятий?'],
      ['我去图书馆借书。','Wǒ qù túshūguǎn jiè shū.','I’m going to the library to borrow books.','В библиотеку за книгами.']
    ],
    ['我在借书图书馆。','我在图书馆借书。','“在图书馆”放在动作前。','Put 在图书馆 before the activity.','Поставьте 在图书馆 перед действием.'],
    ['去图书馆借书','borrow books from the library','взять книги в библиотеке'],
    ['我要去_借两本书。','图书馆','行李','作业'],
    ['ben xuexi fuxi','xuexiao jichang','yuxi jiaozuoye'],'library books');

  add('yuxi',4,'预习','yùxí',lexicon,'verb',
    ['课前先学','Preparing a lesson','Подготовка к уроку'],['上课前先看要学的新内容','study a lesson in advance','заранее изучать новый материал'],'S 预习 D',
    [
      ['明天要学第四课吗？','Míngtiān yào xué dì-sì kè ma?','Are we starting Lesson 4 tomorrow?','Завтра мы начинаем четвёртый урок?'],
      ['对，今晚先预习一下课文吧。','Duì, jīnwǎn xiān yùxí yíxià kèwén ba.','Yes. Let’s read the text in advance tonight.','Да, давай сегодня вечером заранее прочитаем текст.']
    ],
    ['这课还没学过，我先复习一下。','这课还没学过，我先预习一下。','第一次上课前准备新内容，用“预习”。','Use 预习 for new material before class.','До изучения новой темы используйте 预习.'],
    ['课前预习','prepare before class','подготовиться к занятию'],
    ['老师还没讲新课，请先_明天的新课文。','预习','复习','关上'],
    ['zhunbei xianzai','fuxi xuexi','tushuguan xuexiao'],'preview prepare pre-study study in advance');

  add('jianyi',4,'建议','jiànyì',lexicon,'verb',
    ['提出建议','Offering advice','Как дать совет'],['把自己的想法说给别人参考','suggest, advise','советовать, предлагать'],'S 建议 H V',
    [
      ['怎么练听力比较好？','Zěnme liàn tīnglì bǐjiào hǎo?','How should I practise listening?','Как лучше тренировать восприятие на слух?'],
      ['我建议你每天听一段对话。','Wǒ jiànyì nǐ měitiān tīng yí duàn duìhuà.','I suggest listening to a dialogue every day.','Советую каждый день слушать один диалог.']
    ],
    ['我建议去你图书馆。','我建议你去图书馆。','先说明给谁建议，再说建议做什么。','Put the person before the action.','Сначала укажите, кому даёте совет.'],
    ['建议你试试','suggest you try it','посоветовать тебе попробовать'],
    ['老师_我每天读十分钟中文。','建议','关上','行李'],
    ['zhunbei fangan','shenqing faxian','tushuguan xuexi'],'advice suggestion suggest recommend');

  add('shenqing',4,'申请','shēnqǐng',lexicon,'verb',
    ['提出申请','Applying for something','Подача заявки'],['按要求正式提出请求','apply for','подавать заявку на'],'向 H 申请 O',
    [
      ['你想申请什么？','Nǐ xiǎng shēnqǐng shénme?','What would you like to apply for?','На что ты хочешь подать заявку?'],
      ['我想申请奖学金。','Wǒ xiǎng shēnqǐng jiǎngxuéjīn.','I’d like to apply for a scholarship.','Я хочу подать заявку на стипендию.']
    ],
    ['我申请向学校奖学金。','我向学校申请奖学金。','“向学校”放在“申请”前。','Put 向学校 before 申请.','Сочетание 向学校 ставьте перед 申请.'],
    ['申请奖学金','apply for a scholarship','подать заявку на стипендию'],
    ['我想向学校_奖学金。','申请','整理','复习'],
    ['zhunbei tijiao','jianyi jiaozuoye','xuexiao fangan'],'application apply scholarship');

  add('jishi',4,'即使…也…','jíshǐ…yě…',grammar,'link',
    ['假设让步','Concession','Уступка'],['假设情况改变，结果仍一样','even if','даже если'],'即使 X 也 Y',
    [
      ['明天下雨还去吗？','Míngtiān xiàyǔ hái qù ma?','Will you still go if it rains tomorrow?','Если завтра будет дождь, ты всё равно пойдёшь?'],
      ['即使下雨，我也去。','Jíshǐ xiàyǔ, wǒ yě qù.','I’ll go even if it rains.','Даже если пойдёт дождь, я пойду.']
    ],
    ['即使下雨，我所以去。','即使下雨，我也去。','“即使”和“也”搭配。','Pair 即使 with 也.','После 即使 используйте 也.'],
    ['即使很忙，也要休息','rest even when busy','отдыхать, даже если занят'],
    ['即使很累，我_要按时交作业。','也','所以','因为'],
    ['zhongyao xuexi','suiran wulun','jiaozuoye jichang'],'即使 也 even if concession');

  add('wulun',4,'无论…都…','wúlùn…dōu…',grammar,'link',
    ['各种情况都一样','All circumstances','При любых условиях'],['条件怎么变，结果都一样','no matter what','независимо от того'],'无论 X 都 Y',
    [
      ['无论去哪儿，我都带着这本书。','Wúlùn qù nǎr, wǒ dōu dàizhe zhè běn shū.','Wherever I go, I take this book with me.','Куда бы я ни поехал, я беру эту книгу.'],
      ['无论多忙，他都每天读书。','Wúlùn duō máng, tā dōu měitiān dú shū.','No matter how busy he is, he reads every day.','Как бы он ни был занят, он читает каждый день.']
    ],
    ['无论下雨，我都去。','无论下不下雨，我都去。','用“下不下雨”说出两种可能。','Include both possibilities with 下不下雨.','Выразите обе возможности через 下不下雨.'],
    ['无论何时都可以','any time is fine','можно в любое время'],
    ['无论天气怎么样，我们_按时出发。','都','所以','因为'],
    ['xuexi zhunbei','jishi suiran','jichang tushuguan'],'无论 都 no matter regardless');

  add('tijiao',5,'提交','tíjiāo',lexicon,'verb',
    ['正式递交','Submitting work','Подача документов'],['把材料交给指定的人或系统','submit, hand in','подавать, сдавать'],'向 H 提交 O',
    [
      ['申请表最晚什么时候提交？','Shēnqǐngbiǎo zuì wǎn shénme shíhou tíjiāo?','What is the deadline for submitting the application form?','До какого срока нужно подать заявление?'],
      ['请在本周五前提交。','Qǐng zài běn zhōuwǔ qián tíjiāo.','Please submit it before this Friday.','Подайте его до этой пятницы.']
    ],
    ['请把申请表提交学校给。','请把申请表提交给学校。','“给”后面接收材料的一方。','Name the recipient after 给.','После 给 назовите получателя.'],
    ['提交申请表','submit an application form','подать заявление'],
    ['填完表格后，请点击“_”按钮发送申请。','提交','整理','复习'],
    ['shenqing ba','digei jiaozuoye','xuexiao fangan'],'submit application hand in');

  add('fangan',5,'方案','fāng’àn',lexicon,'noun',
    ['解决问题的办法','Planning a solution','План решения'],['为达到目标而设计的具体办法','plan, proposal','план, вариант решения'],'提出 解决 方案',
    [
      ['你觉得哪个方案更好？','Nǐ juéde nǎge fāng’àn gèng hǎo?','Which plan do you think is better?','Какой план, по-твоему, лучше?'],
      ['第二个方案更省时间。','Dì-èr ge fāng’àn gèng shěng shíjiān.','The second plan saves more time.','Второй вариант экономит больше времени.']
    ],
    ['我们提出了一个解决的方案问题。','我们提出了一个解决问题的方案。','把“解决问题的”放在“方案”前面。','Place the description before 方案.','Определение ставится перед 方案.'],
    ['讨论方案','discuss a proposal','обсудить план'],
    ['会议上，大家提出了三个解决_。','方案','朋友','行李'],
    ['tijiao quanheng','jianyi zhunbei','xuexiao jiangu'],'plan proposal solution');

  add('yibian',6,'以便','yǐbiàn',grammar,'link',
    ['说明目的','Expressing purpose','Цель действия'],['说出这样做带来的方便','so that, in order to','чтобы, для того чтобы'],'A 以便 G',
    [
      ['请留下电话，以便我们联系您。','Qǐng liúxià diànhuà, yǐbiàn wǒmen liánxì nín.','Please leave your number so we can contact you.','Оставьте номер телефона, чтобы мы могли с вами связаться.'],
      ['我把生词记下来，以便课后复习。','Wǒ bǎ shēngcí jì xiàlai, yǐbiàn kèhòu fùxí.','I note down new words so I can review them after class.','Я записываю новые слова, чтобы повторить их после урока.']
    ],
    ['请留电话，以便所以联系您。','请留电话，以便联系您。','“以便”已说明目的，去掉“所以”。','以便 already introduces the purpose.','Цель уже выражена союзом 以便.'],
    ['以便日后查阅','for future reference','для дальнейшего использования'],
    ['请写清地址，_我们把书寄给您。','以便','尽管','即使'],
    ['ba fuxi','yinwei yuqi','shenqing tijiao'],'purpose so that in order to');

  add('yuqi',6,'与其…不如…','yǔqí…bùrú…',grammar,'link',
    ['比较两种选择','Weighing alternatives','Выбор из двух вариантов'],['比较之后，更愿意选后者','rather than …, it’s better to …','вместо того чтобы …, лучше …'],'与其 A 不如 B',
    [
      ['与其等车，不如走回去。','Yǔqí děng chē, bùrú zǒu huíqu.','We might as well walk home rather than wait for the bus.','Чем ждать автобус, лучше пойти домой пешком.'],
      ['与其担心，不如现在就开始。','Yǔqí dānxīn, bùrú xiànzài jiù kāishǐ.','Instead of worrying, let’s start now.','Чем волноваться, лучше начать прямо сейчас.']
    ],
    ['与其等车，所以走回去。','与其等车，不如走回去。','“不如”后面说更好的选择。','Put the preferred choice after 不如.','Предпочтительный вариант идёт после 不如.'],
    ['与其空想，不如行动','act instead of just dreaming','лучше действовать, чем мечтать'],
    ['与其一个人着急，_去问问老师。','不如','所以','以便'],
    ['bi jianyi','jishi suiran','fangan quanheng'],'与其 不如 rather than better');

  add('quanheng',7,'权衡','quánhéng',lexicon,'verb',
    ['比较利弊','Weighing pros and cons','Оценка плюсов и минусов'],['比较各方面的得失，再作判断','weigh up, consider','взвесить, сопоставить'],'权衡 利弊 再 决定',
    [
      ['这两个方案各有优势。','Zhè liǎng ge fāng’àn gè yǒu yōushì.','Both proposals have their strengths.','У каждого из двух вариантов есть свои преимущества.'],
      ['我们需要权衡成本和时间。','Wǒmen xūyào quánhéng chéngběn hé shíjiān.','We need to weigh cost against time.','Нам нужно сопоставить расходы и затраты времени.']
    ],
    ['权衡了利弊再后决定。','权衡利弊后再决定。','先用“后”结束前一动作，再用“再”。','Place 后 before 再.','Сначала поставьте 后, затем 再.'],
    ['权衡利弊','weigh the pros and cons','взвесить все за и против'],
    ['做决定前，请仔细_各种方案的利弊。','权衡','提交','复习'],
    ['fangan jianyi','jiangu bi','yuqi shenqing'],'balance weigh pros cons');

  add('jiangu',7,'兼顾','jiāngù',lexicon,'verb',
    ['同时照顾两方面','Balancing priorities','Баланс приоритетов'],['同时考虑或照顾几个方面','balance, give attention to both','учитывать одновременно, совмещать'],'兼顾 甲 和 乙',
    [
      ['你怎样兼顾工作和学习？','Nǐ zěnyàng jiāngù gōngzuò hé xuéxí?','How do you balance work and study?','Как ты совмещаешь работу и учёбу?'],
      ['这个方案兼顾了速度和质量。','Zhège fāng’àn jiāngù le sùdù hé zhìliàng.','The plan balances speed and quality.','Этот план учитывает и скорость, и качество.']
    ],
    ['我们要兼顾效率比质量。','我们要兼顾效率和质量。','两个方面是并列关系，用“和”连接。','Link equal priorities with 和.','Равноправные части соединяет 和.'],
    ['兼顾工作和家庭','balance work and family','совмещать работу и семейную жизнь'],
    ['选课时，既要考虑兴趣，又要考虑时间。两者都要_。','兼顾','预习','关上'],
    ['xuexi fangan','quanheng yuqi','xuexiao jianyi'],'balance priorities consider both');

  const names = {
    fangzai:['放在…','放在…','放在…'],
    bei:['被字句 · 被动','被 · Passive','被 · Пассив'],
    gei:['给 · 转交','给 · Transfer','给 · Передать']
  };
  for (const item of entries) if (names[item.id]) item.nodeLabel = names[item.id];
  cp.bible = entries;
})();
