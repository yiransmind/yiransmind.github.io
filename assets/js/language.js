(function () {
  'use strict';
  const button = document.querySelector('.console-language');
  if (!button) return;

  const labels = {
    'Yiran Du': '杜一冉', 'Menu': '菜单', 'Homepage': '首页', 'Education': '教育经历', 'Publications': '学术论文',
    'Academic Service': '学术服务', 'Contact': '联系方式', 'Switch theme': '切换主题',
    'Profile and navigation': '个人简介与导航', 'Go to homepage': '返回首页',
    'Primary navigation': '主导航', 'Toggle light and dark theme': '切换浅色与深色主题',
    'Portrait of Yiran Du': '杜一冉的照片', 'Academic profiles': '学术主页',
    'PhD Student in Education': '教育学博士研究生', 'University of Cambridge': '剑桥大学',
    'Researching the future of learning with AI': '人工智能将如何改变学习？',
    'Highlighted Publications': '代表作', 'View all publications': '查看全部论文',
    'Google Scholar': '谷歌学术', 'Year': '年份',
    'University College London': '伦敦大学学院', 'Harvard University': '哈佛大学',
    'University of Liverpool': '利物浦大学', 'Xi’an Jiaotong-Liverpool University': '西交利物浦大学',
    'Cambridge, UK': '英国剑桥', 'London, UK': '英国伦敦', 'Cambridge, MA, US': '美国马萨诸塞州剑桥市',
    'Liverpool, UK': '英国利物浦', 'Suzhou, CN': '中国苏州',
    'Doctor of Philosophy in Education': '教育学博士（在读）',
    'Master of Research in Cognitive Neuroscience': '认知神经科学研究型硕士',
    'Master of Education in Human Development & Education': '教育学硕士（人类发展与教育）',
    'Bachelor of Arts in English & Business Studies': '文学学士（英语与商学）',
    'Bachelor of Arts in English & International Business': '文学学士（英语与国际商务）',
    'Article Editor': '责任编辑', 'Journal Reviewer': '期刊审稿人', 'Conference Reviewer': '会议审稿人',
    'American Educational Research Association (AERA) Annual Meeting': '美国教育研究协会（AERA）年会',
    'British Educational Research Association (BERA) Annual Conference': '英国教育研究协会（BERA）年会',
    'Email:': '电子邮箱：', 'Research enquiries': '学术交流', 'Collaboration': '学术合作', 'Paper requests': '索取论文',
    'I’m happy to hear from anyone interested in my research. Please write in English and use your institutional email address if you have one.': '如果您对我的研究感兴趣，欢迎来信。请用英文写信，并尽量使用学校或工作单位的邮箱。',
    'If you have a question about my work, please use a clear subject line, briefly introduce yourself, and let me know what you’d like to discuss.': '如想进一步了解我的研究，请在邮件主题中注明来意，并在正文中简要介绍自己和想讨论的问题。',
    'If you have a project in mind, I’d be glad to hear about it. A few lines about your idea, how we might work together, and any dates you’re working towards would be helpful.': '如果您有合作意向，欢迎简要介绍项目构想、合作方式和时间安排。',
    'You’ll find PDFs for most of my papers on my': '您可以在', 'Publications page': '学术论文页面',
    '. If there’s no PDF link for the paper you’re looking for, feel free to email me with the title or DOI, or request a copy via': '下载我的大部分论文。若未找到 PDF 链接，请将论文题目或 DOI 发至我的邮箱，也可通过 ',
    'Publications are organised by year and alphabetically.': '论文按发表年份分组，各组内按英文字母顺序排列。',
    'Names in bold denote myself, whereas an asterisk * identifies the corresponding author.': '我的署名以粗体标出，星号（*）表示通讯作者。',
    'Most papers are open access (PDFs below). For others, request a copy by': '大部分论文可通过下方的 PDF 链接免费下载。如需其他论文，可通过',
    'email': '电子邮件', 'or via': '或 ', '.': ' 索取全文。'
  };

  const titles = {
    '10.1016/j.neurobiolaging.2026.10.003': '静息态脑电：一种受测量条件影响的衰老表型',
    '10.1016/j.bandl.2026.105879': '大脑理解反语的时间进程：脑电图与事件相关电位研究的系统综述',
    '10.1080/15391523.2026.2700717': '中国教师在教学中过度依赖人工智能的心理路径：基于认知、情感与意动框架的研究',
    '10.1002/aiv2.70018': '人工智能依赖的治理：纵向视角',
    '10.1080/23311908.2026.2771643': '日常使用人工智能时的自主感、胜任感、人际联结与道德满足感：一项六波次纵向研究',
    '10.1186/s40594-026-00667-2': '代码相似不能证明编程能力不足：来自生成式人工智能辅助编程的纵向证据',
    '10.1007/s12564-026-10175-1': '亲子志向一致重要吗？东南亚地区亲子职业期望与小学生学业成绩的关系',
    '10.1163/25248502-bja00024': '生成式人工智能与儿童负责任求知能力的发展',
    '10.1016/j.mehy.2026.112172': '对话式人工智能中的递归诊断锚定：解释患者自我诊断中虚假印证现象的双过程假说',
    '10.1080/29974100.2026.2750743': '合成式印证：当人工智能的解读看似提供了独立证据',
    '10.1080/17483107.2026.2756109': '辅助技术连续性框架：如何在服务中断与环境变化中保障使用者持续获得支持',
    '10.1016/j.rmal.2026.100385': '数字痕迹推断框架：应用语言学研究中的行为证据如何支撑研究论断',
    '10.1163/29497736-bja00021': '免受推断的权利：教育领域扩展现实应用中的生物特征判断与推断治理框架',
    '10.1016/j.acorp.2026.100253': '意愿与投入度评分究竟衡量了什么？来自二语口语与写作评估的证据',
    '10.1016/j.tele.2026.102390': '对方是在说反话吗？表情符号在网络交流中对反语理解与记忆的影响：来自中英两国的证据',
    '10.1515/eduling-2026-0009': '当语言辅助成为权威判断：生成式人工智能在高校语言实践中的多层次分析框架',
    '10.1155/ahci/8302982': '中国中小学教师停用生成式人工智能的意愿及其心理机制',
    '10.1080/2331186X.2026.2718569': '大学生中止人工智能介导的非正式数字化英语学习（AI-IDLE）的意愿研究',
    '10.1002/jcal.70174': '教师会对人工智能上瘾吗？基于 I-PACE 模型的生成式人工智能依赖影响因素分析',
    '10.1007/s00146-026-03294-1': 'AI 介导学习中的认识依赖',
    '10.1080/02602938.2026.2732250': '高等教育中 AI 介导学习的认识依赖问题：学生判断与责任的分析框架',
    '10.1515/iral-2026-0092': '小学生对使用社交机器人练习英语口语的短期接受度：基于“计算机是社会行动者”（CASA）范式在中国一所民办小学开展的解释型序列混合方法研究',
    '10.1111/ijal.70204': '以英语为外语的小学生对人工智能辅助阅读的接受度与学习投入',
    '10.1016/j.ijer.2026.102963': '对话式阅读对儿童阅读素养的影响及其调节因素：基于 2000 至 2025 年研究的三层元分析',
    '10.1111/ijal.12827': '人工智能介导的非正式数字化英语学习：学习者如何接受和使用人工智能生成的多模态内容',
    '10.1057/s41599-026-07360-3': '高校英语教师对 ChatGPT 的情感与认知反应',
    '10.1007/s10648-026-10227-3': '技术支持的干预措施与学习者的元认知：一项三层元分析',
    '10.3828/ijeap.2026.2': '教师如何看待学术英语教学的现状与挑战？来自上海高校的调查',
    '10.1007/s40299-026-01134-w': '中国留学生持续使用人工智能系统练习口语的意愿：基于文化适应压力与期望确认模型的研究',
    '10.1080/17501229.2025.2555515': '谁最可能接受人工智能聊天机器人？人格特质与语言学习者对 ChatGPT 接受度的解释型序列混合方法研究',
    '10.1080/10447318.2024.2356398': '表情符号对网络交流中言语反讽理解的影响：一项跨文化研究',
    '10.3389/fpsyt.2024.1464575': '二语口语学习中人工智能工具的个性化设计：性别与自闭症特质的作用',
    '10.54475/jlt.2024.017': '量表修订的简化方法：提高教育测量的效度与可行性',
    '10.3389/fpsyg.2024.1349002': '讽刺理解的跨文化差异：中美比较研究',
    '10.1007/978-3-031-63638-7_3': '对话式论证对初级学术英语学习者循证写作的支持效果：一项纵向研究',
    '10.1016/j.system.2024.103533': '不同生成式人工智能聊天机器人对英语学习者的影响：交际意愿、外语口语焦虑与自我感知的交际能力',
    '10.1016/j.system.2024.103497': '英语学习者如何看待人工智能语音评估系统在口语练习中的潜力与局限？',
    '10.54475/jlt.2023.007': '生成语法理论能否解释儿童疑问句中的错误模式？一项基于语料库的研究',
    '10.1177/21582440231193818': '具备自动反馈功能的人工智能语音评估程序在英语口语能力培养中的应用研究'
  };
  const highlights = {
    'code-similarity': '10.1186/s40594-026-00667-2',
    'metacognition-meta-analysis': '10.1007/s10648-026-10227-3',
    'epistemic-dependence-higher-education': '10.1080/02602938.2026.2732250',
    'epistemic-dependence': '10.1007/s00146-026-03294-1',
    'emojis-irony-comprehension': '10.1016/j.tele.2026.102390'
  };

  const updates = [];
  function translate(node, property, chinese) {
    if (!chinese) return;
    const english = node[property];
    updates.push(useChinese => { node[property] = useChinese ? chinese : english; });
  }

  const root = document.querySelector('.research-console');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.data.trim();
    if (!text || node.parentElement.closest('style, script, .console-language, .publication-year-content')) continue;
    let zh = labels[text];
    if (text === '.' && !node.parentElement.closest('.publication-note, #paper-requests + p')) continue;
    if (text.startsWith('Supervisor: ')) zh = text.replace('Supervisor: ', '导师：').replace(', PhD', ' 博士');
    if (zh) translate(node, 'data', zh);
  }
  const intro = root.querySelector('.console-intro > p');
  if (intro) {
    const parts = Array.from(intro.childNodes).filter(node => node.nodeType === Node.TEXT_NODE);
    const copy = ['杜一冉现为剑桥大学教育学博士研究生，此前获哈佛大学硕士学位。他的研究方向包括人工智能在教育中的应用、人与人工智能的交互、信息系统和认知心理学。近期，他关注人工智能介导的认识依赖，即学习者在获取知识、评估证据和作出判断时如何依赖人工智能。他的研究成果发表于《', '》《', '》和《', '》等期刊。他还为多本学术期刊审稿。'];
    if (parts.length === copy.length) parts.forEach((node, i) => translate(node, 'data', copy[i]));
  }
  root.querySelectorAll('.publication-title').forEach(title => {
    const link = title.closest('li').querySelector('a[href*="doi.org/"]');
    if (link) translate(title, 'textContent', titles[link.pathname.slice(1)]);
  });
  root.querySelectorAll('.publication-copy strong').forEach(title => {
    const file = title.closest('a').pathname.split('/').pop().replace(/\.pdf$/, '');
    translate(title, 'textContent', titles[highlights[file]]);
  });
  root.querySelectorAll('[aria-label], img[alt]').forEach(element => {
    const attribute = element.hasAttribute('aria-label') ? 'aria-label' : 'alt';
    const original = element.getAttribute(attribute);
    const zh = labels[original] || original.replace('Google Scholar', '谷歌学术').replace(' (opens in a new tab)', '（在新标签页打开）');
    if (zh !== original) updates.push(active => element.setAttribute(attribute, active ? zh : original));
  });
  const heading = root.querySelector('.research-page-header h1');
  const pageTitle = heading ? labels[heading.textContent.trim()] : labels.Homepage;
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
