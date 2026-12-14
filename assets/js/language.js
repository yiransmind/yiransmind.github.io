(function () {
  'use strict';
  const button = document.querySelector('.console-language');
  if (!button) return;

  const labels = {
    'Menu': '菜单', 'Homepage': '首页', 'Education': '教育经历', 'Publications': '发表成果',
    'Academic Service': '学术服务', 'Contact': '联系方式', 'Switch theme': '切换主题',
    'Profile and navigation': '个人简介与导航', 'Go to homepage': '返回首页',
    'Primary navigation': '主导航', 'Toggle light and dark theme': '切换浅色与深色主题',
    'Portrait of Yiran Du': 'Yiran Du 的照片', 'Academic profiles': '学术主页',
    'PhD Student in Education': '教育学博士研究生', 'University of Cambridge': '剑桥大学',
    'Researching the future of learning with AI': '探索人工智能时代的学习未来',
    'Highlighted Publications': '代表性论文', 'View all publications': '查看全部成果',
    'Google Scholar': '谷歌学术', 'Year': '年份',
    'University College London': '伦敦大学学院', 'Harvard University': '哈佛大学',
    'University of Liverpool': '利物浦大学', 'Xi’an Jiaotong-Liverpool University': '西交利物浦大学',
    'Cambridge, UK': '英国剑桥', 'London, UK': '英国伦敦', 'Cambridge, MA, US': '美国马萨诸塞州剑桥市',
    'Liverpool, UK': '英国利物浦', 'Suzhou, CN': '中国苏州',
    'Doctor of Philosophy in Education': '教育学博士',
    'Master of Research in Cognitive Neuroscience': '认知神经科学研究型硕士',
    'Master of Education in Human Development & Education': '教育学硕士（人类发展与教育）',
    'Bachelor of Arts in English & Business Studies': '文学学士（英语与商务研究）',
    'Bachelor of Arts in English & International Business': '文学学士（英语与国际商务）',
    'Article Editor': '稿件编辑', 'Journal Reviewer': '期刊审稿人', 'Conference Reviewer': '会议审稿人',
    'American Educational Research Association (AERA) Annual Meeting': '美国教育研究协会（AERA）年会',
    'British Educational Research Association (BERA) Annual Conference': '英国教育研究协会（BERA）年会',
    'Email:': '电子邮箱：', 'Research enquiries': '研究咨询', 'Collaboration': '学术合作', 'Paper requests': '索取论文',
    'I’m happy to hear from anyone interested in my research. Please write in English and use your institutional email address if you have one.': '欢迎对我的研究感兴趣的朋友来信。请用英文撰写邮件，如有学校或单位邮箱，请优先使用。',
    'If you have a question about my work, please use a clear subject line, briefly introduce yourself, and let me know what you’d like to discuss.': '如果您对我的研究有疑问，请在邮件主题中写明来意，并在正文中简要介绍自己和希望讨论的问题。',
    'If you have a project in mind, I’d be glad to hear about it. A few lines about your idea, how we might work together, and any dates you’re working towards would be helpful.': '欢迎来信交流合作想法。请简要介绍您的项目构想、希望如何合作，以及重要的时间节点。',
    'You’ll find PDFs for most of my papers on my': '您可以在', 'Publications page': '发表成果页面',
    '. If there’s no PDF link for the paper you’re looking for, feel free to email me with the title or DOI, or request a copy via': '下载大部分论文的 PDF。如未找到下载链接，欢迎将论文标题或 DOI 发至我的邮箱，也可以通过 ',
    'Publications are organised by year and alphabetically.': '论文按年份分组，组内按英文字母顺序排列。',
    'Names in bold denote myself, whereas an asterisk * identifies the corresponding author.': '粗体姓名为本人，星号（*）表示通讯作者。',
    'Most papers are open access (PDFs below). For others, request a copy by': '大部分论文可开放获取，PDF 链接见下方。如需其他论文，可通过',
    'email': '电子邮件', 'or via': '或 ', '.': ' 索取全文。'
  };

  const titles = {
    '10.1016/j.neurobiolaging.2026.10.003': '静息态脑电作为一种随条件变化的衰老表型',
    '10.1016/j.bandl.2026.105879': '大脑理解反语的时间进程：脑电与事件相关电位证据的系统综述',
    '10.1080/15391523.2026.2700717': '中国教师在教学中过度依赖人工智能的心理路径：基于认知、情感与意动框架的探索',
    '10.1002/aiv2.70018': '从纵向视角看人工智能依赖的治理问题',
    '10.1080/23311908.2026.2771643': '日常使用人工智能中的自主感、胜任感、人际联结与道德满足感：一项六轮纵向研究',
    '10.1186/s40594-026-00667-2': '代码相似并不能证明能力不足：生成式人工智能辅助编程的纵向证据',
    '10.1007/s12564-026-10175-1': '志向一致重要吗？东南亚亲子职业期望与小学生的学业表现',
    '10.1163/25248502-bja00024': '生成式人工智能与儿童负责任求知能力的发展',
    '10.1016/j.mehy.2026.112172': '对话式人工智能中的递归诊断锚定：患者自我诊断中虚假印证的双过程假说',
    '10.1080/29974100.2026.2750743': '合成式印证：当人工智能的解读看似独立证据',
    '10.1080/17483107.2026.2756109': '辅助技术连续性框架：如何在中断与变化中持续获得辅助技术支持',
    '10.1016/j.rmal.2026.100385': '数字痕迹推断框架：让应用语言学中的行为证据与研究论断相匹配',
    '10.1163/29497736-bja00021': '免受推断的权利：教育扩展现实中基于生物特征判断的推断治理框架',
    '10.1016/j.acorp.2026.100253': '意愿和投入度评分究竟衡量了什么？来自二语口语与写作评估的证据',
    '10.1016/j.tele.2026.102390': '这个人在说反话吗？表情符号对网络交流中反语理解与记忆的作用：来自英国和中国的证据',
    '10.1515/eduling-2026-0009': '当语言辅助变成权威判断：高等教育语言实践中使用生成式人工智能的多层次框架',
    '10.1155/ahci/8302982': '中国中小学教师停用生成式人工智能意愿的心理机制',
    '10.1080/2331186X.2026.2718569': '大学生为何停止借助人工智能开展非正式数字化英语学习？',
    '10.1002/jcal.70174': '教师会对人工智能上瘾吗？基于 I-PACE 模型分析生成式人工智能依赖的影响因素',
    '10.1007/s00146-026-03294-1': '人工智能介导的学习中的认识依赖',
    '10.1080/02602938.2026.2732250': '高等教育中人工智能介导的学习与认识依赖：学生判断与责任框架',
    '10.1515/iral-2026-0092': '中国一所民办小学英语口语练习中社交机器人的短期接受度：基于“计算机作为社会行动者”范式的解释型序列混合方法研究',
    '10.1111/ijal.70204': '以英语为外语的小学生对人工智能辅助阅读的接受度与参与度',
    '10.1016/j.ijer.2026.102963': '对话式阅读对儿童阅读素养的影响及其调节因素：基于 2000 至 2025 年研究的三层元分析',
    '10.1111/ijal.12827': '人工智能介导的非正式数字化英语学习中，学习者对人工智能生成的多模态内容的接受与使用',
    '10.1057/s41599-026-07360-3': '高校英语教师对 ChatGPT 的情感与认知反应',
    '10.1007/s10648-026-10227-3': '技术支持的干预与学习者的元认知：一项三层元分析',
    '10.3828/ijeap.2026.2': '教师眼中的学术英语教学现状与挑战：上海高校调查研究',
    '10.1007/s40299-026-01134-w': '中国留学生持续使用人工智能系统练习口语的意愿：文化适应压力与期望确认模型的视角',
    '10.1080/17501229.2025.2555515': '谁更容易接受人工智能聊天机器人？人格与语言学习中 ChatGPT 接受度的解释型序列混合方法研究',
    '10.1080/10447318.2024.2356398': '表情符号对网络交流中言语反讽理解的影响：一项跨文化研究',
    '10.3389/fpsyt.2024.1464575': '二语口语学习中人工智能工具的个性化：性别与自闭症特质的作用',
    '10.54475/jlt.2024.017': '简化量表修订流程：提升教育测量的效度与可行性',
    '10.3389/fpsyg.2024.1349002': '讽刺理解中的跨文化差异：中美视角的比较研究',
    '10.1007/978-3-031-63638-7_3': '对话式论证对初级学术英语学习者循证写作的支持效果：一项纵向研究',
    '10.1016/j.system.2024.103533': '不同生成式人工智能聊天机器人对英语学习者的影响：交际意愿、外语口语焦虑与自评交际能力分析',
    '10.1016/j.system.2024.103497': '英语学习者眼中人工智能语音评估系统用于口语练习的潜力与局限',
    '10.54475/jlt.2023.007': '基于语料库评估生成语法理论对儿童疑问句错误模式的解释',
    '10.1177/21582440231193818': '带有自动反馈的人工智能语音评估程序在提升英语学习者口语能力中的应用研究'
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
    const copy = ['Yiran Du 现为剑桥大学教育学博士研究生，曾获哈佛大学硕士学位。他的研究方向包括人工智能在教育中的应用、人机交互、信息系统与认知心理学。近期，他主要研究人工智能介导的认识依赖。他的研究成果发表于《', '》《', '》和《', '》等期刊。他还为多本学术期刊担任审稿人。'];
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
  if (heading && labels[heading.textContent]) translate(document, 'title', document.title.replace(heading.textContent, labels[heading.textContent]));

  const key = 'research-language';
  const originalLang = document.documentElement.lang || 'en';
  function apply(chinese) {
    document.documentElement.lang = chinese ? 'zh-Hans' : originalLang;
    updates.forEach(update => update(chinese));
    button.lang = chinese ? 'en' : 'zh-Hans';
    button.querySelector('span').textContent = chinese ? 'English' : '中文';
    button.setAttribute('aria-label', chinese ? 'Switch to English' : '切换至中文');
  }
  function restore() {
    try { apply(localStorage.getItem(key) === 'zh-Hans'); }
    catch { /* The button also works when storage is disabled. */ }
  }
  restore();
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  button.addEventListener('click', () => {
    apply(document.documentElement.lang !== 'zh-Hans');
    try { localStorage.setItem(key, document.documentElement.lang); }
    catch { /* Keep the current page usable in private browsing. */ }
  });
  button.hidden = false;
}());
