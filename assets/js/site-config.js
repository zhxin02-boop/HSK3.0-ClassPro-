(() => {
  'use strict';
  // All links to the existing teaching system and the syllabus live here.
  // Relative addresses work in the repository and under a Pages project path.
  const classroom = 'https://classpro-learning-space.luckysong32768.chatgpt.site/';
  const links = {
    teacher: classroom + '?role=teacher',
    student: classroom + '?role=student',
    legacyTeacher: 'source/teacher/index.html?direct=1',
    legacyStudent: 'source/student/entry.html?direct=1',
    hskSelfTest: 'source/mock-test/student.html?test=HSK1-mock-01&lesson=HSK1-L01',
    // HSK 3 includes writing tasks. Use the teacher-led classroom until standalone writing is available.
    hsk3Test: 'source/student/entry.html?lesson=HSK3-L01&target=classroom',
    hskBooster: 'source/post-class/review-resources.html?lesson=HSK1-L01',
    hsk3Booster: 'source/post-class/review-resources.html?lesson=HSK3-L01',
    teacherDashboard: 'source/teacher-dashboard/unified.html',
    syllabus: 'https://www.chinesetest.cn/syllabus',
    syllabusPDF: 'https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf'
  };

  // Anonymised 2026 archive. Columns: preparation, in class, follow-up, mock tests.
  // The first period combines both spring reports through June. The rest are July–December.
  const periods = [
    [4711,6776,0,0],
    [1022,3607,1054,0],
    [934,2431,196,15],
    [1032,504,78,1],
    [481,96,6,55],
    [6,128,0,42],
    [0,0,0,39]
  ];
  const classes = [
    { name: ['俄语方向班','Russian-speaking group','Русскоязычная группа'], level: 1, learners: 17,
      months: [[1022,3607,1054,0],[901,2431,181,15],[0,0,0,0],[0,0,0,0],[5,0,0,0],[0,0,0,0]],
      stages: [1928,6038,1235,15], correct: 4717, graded: 6025, skills: [[542,782],[1229,1655],[410,436]] },
    { name: ['坦桑尼亚班','Tanzania group','Группа из Танзании'], level: 3, learners: 12,
      months: [[0,0,0,0],[33,0,15,0],[1032,504,78,0],[480,96,6,55],[1,128,0,42],[0,0,0,39]],
      stages: [1546,728,99,136], correct: 512, graded: 694, skills: [[222,306],[201,288],[43,54]] }
  ];

  const total = periods.flat().reduce((sum, value) => sum + value, 0);
  const liveInsights = {
    periods, classes, total,
    // Optional public aggregate JSON endpoint returning {"total": 25000}.
    // A live count is supplemental and never overwrites the verified archive.
    endpoint: '',
    // Optional anonymised counts by attained level, separate from the archive.
    // Shape: {"all":[n0,n1,n2,n3,n4plus],"1":[...],"3":[...]}, each cohort optional.
    distributionEndpoint: '',
    paperLevels: [0,16,0,136,0], // 152 submissions incl. 46 subjective items.
    url: ''  // Optional separate teacher analytics link.
  };

  // The standalone preview has no local course system. Use the existing public
  // teaching pages for external actions. On GitHub Pages they stay project-relative.
  if (location.protocol === 'file:') {
    const hosted = 'https://zhxin02-boop.github.io/HSK3.0-ClassPro-/'
    for (const key of Object.keys(links)) if (links[key].startsWith('source/')) links[key] = hosted + links[key];
  }

  window.CP = { CONFIG: {links, liveInsights} };
})();
