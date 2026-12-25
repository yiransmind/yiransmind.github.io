(function () {
  'use strict';
  const button = document.querySelector('.console-language');
  if (!button) return;

  const labels = {
    'Yiran Du': '杜一冉',
    'Menu': '菜单',
    'Home': '首页',
    'Biography': '个人简介',
    'Education': '教育经历',
    'Publications': '学术论文',
    'Search publications': '搜索论文',
    'Clear search': '清空搜索框',
    'Close citation': '关闭引文窗口',
    'Filter publications by year': '按年份筛选',
    'Filter publications by topic': '按研究方向筛选论文',
    'Filter publications by study type': '按研究类型筛选论文',
    'Academic Service': '学术服务',
    'Contact': '联系方式',
    'Switch theme': '切换主题',
    'Profile and navigation': '个人信息与导航',
    'Go to homepage': '返回首页',
    'Primary navigation': '主导航',
    'Toggle light and dark theme': '切换浅色与深色模式',
    'Portrait of Yiran Du': '杜一冉的照片',
    'Academic profiles': '学术主页',
    'PhD Student in Education': '教育学博士生',
    'Highlighted publications': '代表性论文',
    'View all publications': '查看全部论文',
    'View all': '查看全部',
    'Google Scholar': '谷歌学术',
    'University of Cambridge': '剑桥大学',
    'University College London': '伦敦大学学院',
    'Harvard University': '哈佛大学',
    'University of Liverpool': '利物浦大学',
    'Xi’an Jiaotong-Liverpool University': '西交利物浦大学',
    'Cambridge, UK': '英国剑桥',
    'London, UK': '英国伦敦',
    'Cambridge, MA, USA': '美国马萨诸塞州剑桥市',
    'Liverpool, UK': '英国利物浦',
    'Suzhou, China': '中国苏州',
    'Doctor of Philosophy in Education': '教育学博士',
    'Master of Research in Cognitive Neuroscience': '认知神经科学研究型硕士',
    'Master of Education in Human Development & Education': '教育硕士（人类发展与教育方向）',
    'Bachelor of Arts in English & Business Studies': '文学学士（英语与商学）',
    'Bachelor of Arts in English & International Business': '文学学士（英语与国际商务）',
    'Article editor': '期刊编辑',
    'Journal reviewer': '期刊审稿人',
    'Conference reviewer': '会议审稿人',
    'American Educational Research Association (AERA) Annual Meeting': '美国教育研究协会（AERA）年会',
    'British Educational Research Association (BERA) Annual Conference': '英国教育研究协会（BERA）年会',
    'Research enquiries': '学术交流',
    'Collaboration': '科研合作',
    'Paper requests': '获取论文全文'
  };

  const titles = {
    '10.65553/EET.270202': '人工智能辅助评估中的认识论依赖：一个多层次分析框架',
    '10.1016/j.neurobiolaging.2026.10.003': '静息态脑电：一种随测量条件而变化的衰老表型',
    '10.1016/j.bandl.2026.105879': '反语理解的时间进程：对脑电图与事件相关电位研究的系统综述',
    '10.1080/15391523.2026.2700717': '中国教师为何在教学中过度依赖人工智能？基于认知—情感—意动框架的心理路径分析',
    '10.1002/aiv2.70018': '人工智能依赖的治理：为什么需要纵向视角？',
    '10.1080/23311908.2026.2771643': '日常使用人工智能时的自主感、胜任感、人际联结与道德满足感：一项六轮追踪研究',
    '10.1186/s40594-026-00667-2': '代码相似不等于编程能力不足：生成式人工智能辅助编程的纵向研究',
    '10.1007/s12564-026-10175-1': '父母与孩子的职业期望一致有多重要？来自东南亚小学生学业表现的证据',
    '10.1163/25248502-bja00024': '生成式人工智能与儿童求知责任感的形成',
    '10.1016/j.mehy.2026.112172': '对话式人工智能中的递归诊断锚定：患者自我诊断中“虚假印证”的双过程假说',
    '10.1080/29974100.2026.2750743': '“合成印证”：当人工智能的解读被视为独立证据',
    '10.1080/17483107.2026.2756109': '辅助技术连续性框架：如何在服务中断或环境变化时维持辅助技术的可用性',
    '10.1016/j.rmal.2026.100385': '数字痕迹推断框架：应用语言学研究中的行为证据能支持哪些结论？',
    '10.1163/29497736-bja00021': '不被推断的权利：扩展现实教学中基于生物特征的判断与推断治理',
    '10.1016/j.acorp.2026.100253': '意愿和投入度评分究竟测的是什么？来自二语口语与写作测评的证据',
    '10.1016/j.tele.2026.102390': '对方是在说反话吗？表情符号对网络交流中反语理解与记忆的影响——来自英国和中国的证据',
    '10.1515/eduling-2026-0009': '当语言辅助成为权威判断：生成式人工智能在高校语言实践中的作用——一个多层次分析框架',
    '10.1155/ahci/8302982': '中国中小学教师停用生成式人工智能的意愿及其心理机制',
    '10.1080/2331186X.2026.2718569': '大学生为何不再借助人工智能开展非正式数字化英语学习（AI-IDLE）？',
    '10.1002/jcal.70174': '教师会对人工智能上瘾吗？基于 I-PACE 模型探讨教师依赖生成式人工智能的影响因素',
    '10.1007/s00146-026-03294-1': '人工智能辅助学习中的认识论依赖',
    '10.1080/02602938.2026.2732250': '高校学生在人工智能辅助学习中的认识论依赖：判断与责任的分析框架',
    '10.1080/10494820.2026.2777775': '给 AI 纠错，还是让 AI 纠错？两种口语练习模式下英语学习者的参与度比较',
    '10.1515/iral-2026-0092': '中国小学生愿意用社交机器人练习英语口语吗？基于“计算机是社会行动者”（CASA）范式的解释型序列混合方法研究',
    '10.1111/ijal.70204': '小学生对人工智能辅助英语阅读的接受度与学习投入',
    '10.1016/j.ijer.2026.102963': '对话式阅读对儿童阅读素养的影响及其调节因素：基于 2000—2025 年研究的三层元分析',
    '10.1111/ijal.12827': '在非正式数字化英语学习中，学习者如何看待和使用人工智能生成的多模态内容？',
    '10.1057/s41599-026-07360-3': '高校英语教师对 ChatGPT 的情感反应与认知评价',
    '10.1007/s10648-026-10227-3': '技术支持的干预措施与学习者的元认知：一项三层元分析',
    '10.3828/ijeap.2026.2': '教师如何看待学术英语教学的现状与挑战？一项针对上海高校的调查',
    '10.1007/s40299-026-01134-w': '中国留学生持续使用人工智能系统练习口语的意愿：基于文化适应压力与期望确认模型的分析',
    '10.1080/17501229.2025.2555515': '谁更容易接受人工智能聊天机器人？人格特质与语言学习者对 ChatGPT 的接受度——一项解释型序列混合方法研究',
    '10.1080/10447318.2024.2356398': '表情符号如何影响网络交流中的反语理解？一项跨文化研究',
    '10.3389/fpsyt.2024.1464575': '如何为二语口语学习者定制人工智能工具？性别与自闭症特质的作用',
    '10.54475/jlt.2024.017': '简化量表修订流程，提升教育测量的效度与可行性',
    '10.3389/fpsyg.2024.1349002': '中美两国对讽刺话语的理解有何不同？一项跨文化比较研究',
    '10.1007/978-3-031-63638-7_3': '对话式论证能否帮助学术英语基础较弱的学习者在写作中运用证据？一项纵向研究',
    '10.1016/j.system.2024.103533': '不同生成式人工智能聊天机器人如何影响英语学习者的交际意愿、外语口语焦虑和自评交际能力？',
    '10.1016/j.system.2024.103497': '用人工智能语音评测系统练习口语：英语学习者眼中的优势与局限',
    '10.54475/jlt.2023.007': '生成语法理论能否解释儿童使用疑问句时的错误模式？一项语料库研究',
    '10.1177/21582440231193818': '带有自动反馈功能的人工智能语音评测系统能否帮助英语学习者提升口语能力？'
  };
  const highlights = {
    'code-similarity': '10.1186/s40594-026-00667-2',
    'metacognition-meta-analysis': '10.1007/s10648-026-10227-3',
    'epistemic-dependence-higher-education': '10.1080/02602938.2026.2732250',
    'irony-eeg-erp-review': '10.1016/j.bandl.2026.105879',
    'emojis-irony-comprehension': '10.1016/j.tele.2026.102390'
  };

  const updates = [];
  function translate(node, property, chinese) {
    if (!chinese) return;
    const english = node[property];
    updates.push(useChinese => { node[property] = useChinese ? chinese : english; });
  }

  const root = document.querySelector('.research-console');
  // Prose with links or italics keeps its original markup in both languages.
  root.querySelectorAll('[data-zh]').forEach(element => {
    translate(element, 'textContent', element.dataset.zh);
  });

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.data.trim();
    if (!text || node.parentElement.closest('[data-zh], .console-language, .publication-year-content, .service-journal-list')) continue;

    let zh = labels[text];
    if (text.startsWith('Supervisor: ')) {
      zh = text.replace('Supervisor: ', '导师：').replace(', PhD', ' 博士');
    }
    if (zh) translate(node, 'data', zh);
  }

  root.querySelectorAll('.publication-year-content .publication-title').forEach(title => {
    const link = title.closest('li').querySelector('a[href*="doi.org/"]');
    const chineseTitle = link && titles[link.pathname.slice(1)];
    if (chineseTitle) {
      title.dataset.zhTitle = chineseTitle;
      translate(title, 'textContent', chineseTitle);
    }
  });
  root.querySelectorAll('.publication-copy .publication-title').forEach(title => {
    const file = title.closest('a').pathname.split('/').pop().replace(/\.pdf$/, '');
    translate(title, 'textContent', titles[highlights[file]]);
  });
  root.querySelectorAll('[aria-label], img[alt]').forEach(element => {
    const attribute = element.hasAttribute('aria-label') ? 'aria-label' : 'alt';
    const original = element.getAttribute(attribute);
    const zh = labels[original] || original.replace('Google Scholar', '谷歌学术').replace(' (opens in a new tab)', '（在新标签页打开）');
    if (zh !== original) updates.push(active => element.setAttribute(attribute, active ? zh : original));
  });
  const search = root.querySelector('.publication-search input');
  if (search) {
    const fullHint = search.placeholder;
    const yearSelect = root.querySelector('.publication-year-select');
    function updateHint() {
      const chinese = document.documentElement.lang === 'zh-Hans';
      const compact = yearSelect && yearSelect.offsetWidth > 0;
      search.placeholder = compact
        ? (chinese ? '搜索论文' : 'Search')
        : (chinese ? '输入中英文题名、作者、期刊或 DOI' : fullHint);
    }
    updates.push(updateHint);
    if (yearSelect && 'ResizeObserver' in window) new ResizeObserver(updateHint).observe(yearSelect);
  }

  const heading = root.querySelector('.research-page-header h1');
  const pageTitle = heading ? labels[heading.textContent.trim()] : labels.Home;
  if (pageTitle) translate(document, 'title', pageTitle + ' - ' + labels['Yiran Du']);

  const key = 'research-language';
  const originalLang = document.documentElement.lang || 'en';
  function apply(chinese) {
    document.documentElement.lang = chinese ? 'zh-Hans' : originalLang;
    updates.forEach(update => update(chinese));
    button.lang = chinese ? 'en' : 'zh-Hans';
    button.querySelector('span').textContent = chinese ? 'English' : '中文';
    button.setAttribute('aria-label', chinese ? 'Switch to English' : '切换至中文');
  }
  function selectLanguage(chinese) {
    apply(chinese);
    try { localStorage.setItem(key, document.documentElement.lang); }
    catch { /* Keep the current page usable in private browsing. */ }
  }
  function restore() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'zh' || requested === 'en') {
      selectLanguage(requested === 'zh');
      return;
    }
    let saved;
    try { saved = localStorage.getItem(key); }
    catch { return; }
    apply(saved === 'zh-Hans');
  }
  restore();
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  button.addEventListener('click', () => {
    const chinese = document.documentElement.lang !== 'zh-Hans';
    selectLanguage(chinese);
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', chinese ? 'zh' : 'en');
      history.replaceState(history.state, '', url);
    }
  });
  button.hidden = false;
}());
