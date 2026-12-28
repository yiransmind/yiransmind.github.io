// Share the list's source of truth: a paper is one DOI, however many themes it has.
(() => {
  const map = document.getElementById('publication-map');
  const views = document.querySelector('.publication-views');
  const [listButton, mapButton] = views.querySelectorAll('button');
  const canvas = map.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const results = map.querySelector('.map-results');
  const root = document.documentElement;
  const tr = (en, zh) => root.lang.startsWith('zh') ? zh : en;
  const metadata = JSON.parse(document.getElementById('citation-data').textContent);
  const records = new Map();
  for (const row of document.querySelectorAll('.publication-year-content li')) {
    const doi = row.querySelector('a[href*="doi.org/"]')?.pathname.slice(1);
    if (!metadata[doi]?.topics?.length) continue;
    const year = row.closest('.publication-year').querySelector('.publication-year-title').textContent.trim();
    records.set(doi, { row, year, doi, topics: metadata[doi].topics });
  }

  const topicSelect = document.querySelector('.publication-tools [name="topic"]');
  const ids = ['ai-in-education', 'human-ai-interaction', 'information-systems', 'cognitive-psychology'];
  const options = ids.map(id => Array.from(topicSelect.options).find(o => o.value === id));
  if (!ctx || !records.size || !options.every(Boolean)) return;

  const groups = [];
  function group(indices) {
    const tags = indices.map(i => ids[i]);
    const papers = Array.from(records.values()).filter(p => tags.every(tag => p.topics.includes(tag)));
    if (!papers.length) return;
    const item = { indices, tags, papers, button: document.createElement('button') };
    item.button.type = 'button';
    item.button.addEventListener('click', () => select(item));
    const target = indices.length === 1 ? '.map-topics' : '.map-pairs';
    map.querySelector(target).append(item.button);
    groups.push(item);
    return item;
  }
  const sectors = ids.map((_, i) => group([i]));
  const ribbons = [];
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const shared = group([i, j]);
      if (shared) ribbons.push(shared);
    }
  }
  const count = item => item.papers.length;
  const names = item => item.indices.map(i => options[i].textContent).join(' × ');
  const params = new URLSearchParams(location.search);
  let current = groups.find(item => item.tags.join(',') === params.get('topic')) || ribbons[0] || groups[0];
  let hover = null;

  // Equal quadrants keep the four fields stable as the bibliography grows.
  // Each ribbon's angular width represents its own distinct shared-paper count.
  const quarter = Math.PI / 2;
  const angle = i => Math.PI + (i + .5) * quarter;
  const inner = 90;
  const polar = (a, r = inner) => [r * Math.cos(a), r * Math.sin(a)];
  function ribbonPath([i, j], halfWidth) {
    const a = angle(i);
    const b = angle(j);
    const opposite = j - i === 2;
    const [dx, dy] = opposite ? [0, 29] : polar((a + b) / 2, j - i === 3 ? 56 : -56);
    const path = new Path2D();
    function span(from, to) {
      const [x, y] = polar(from);
      const [u, v] = polar(to);
      path.quadraticCurveTo((x + u) / 2 + dx, (y + v) / 2 + dy, u, v);
    }
    path.arc(0, 0, inner, a - halfWidth, a + halfWidth);
    span(a + halfWidth, b - halfWidth);
    path.arc(0, 0, inner, b - halfWidth, b + halfWidth);
    span(b + halfWidth, a - halfWidth);
    path.closePath();
    return path;
  }
  const maximum = Math.max(1, ...ribbons.map(count));
  for (const item of ribbons) {
    item.path = ribbonPath(item.indices, .22 * count(item) / maximum);
  }
  function draw() {
    const size = Math.round(canvas.clientWidth * (window.devicePixelRatio || 1));
    if (map.hidden || !size) return;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    const unit = size / 202;
    ctx.setTransform(unit, 0, 0, unit, size / 2, size / 2);
    ctx.clearRect(-101, -101, 202, 202);
    const styles = getComputedStyle(map);
    const colours = ['--education', '--interaction', '--systems', '--cognition']
      .map(key => styles.getPropertyValue(key).trim());
    const active = hover || current;
    const highlight = item => item === active ||
      (active.indices.length === 1 && item.indices.includes(active.indices[0]));
    const dark = root.dataset.theme === 'dark';
    const edge = dark ? '#f3f9ff' : '#152c40';
    // Paint the active overlap last, so it remains selectable at crossings.
    const order = [...ribbons].sort((a, b) => Number(highlight(a)) - Number(highlight(b)));
    for (const item of order) {
      const [i, j] = item.indices;
      const scale = ctx.createLinearGradient(...polar(angle(i)), ...polar(angle(j)));
      scale.addColorStop(0, colours[i]);
      scale.addColorStop(1, colours[j]);
      ctx.fillStyle = scale;
      ctx.globalAlpha = highlight(item) ? .91 : .32;
      ctx.fill(item.path);
      ctx.lineWidth = .44;
      ctx.strokeStyle = edge;
      ctx.globalAlpha = highlight(item) ? .62 : .3;
      ctx.stroke(item.path);
    }
    ctx.globalAlpha = 1;
    for (const [i, sector] of sectors.entries()) {
      if (!sector) continue;
      const from = angle(i) - quarter / 2 + .035;
      const to = angle(i) + quarter / 2 - .035;
      const path = new Path2D();
      path.arc(0, 0, 100, from, to);
      path.arc(0, 0, inner, to, from, true);
      path.closePath();
      sector.path = path;
      ctx.fillStyle = colours[i];
      ctx.fill(path);
      ctx.lineWidth = active === sector ? 1.2 : .45;
      ctx.strokeStyle = edge;
      ctx.globalAlpha = active.indices.includes(i) ? .88 : .55;
      ctx.stroke(path);
      ctx.beginPath();
      const ticks = Math.min(80, count(sector));
      for (let n = 0; n < ticks; n++) {
        const a = from + (n + .5) * (to - from) / ticks;
        ctx.moveTo(...polar(a, 99.8));
        ctx.lineTo(...polar(a, n % 5 ? 95 : 93));
      }
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = .42;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    hitOrder = [...sectors.filter(Boolean), ...order.reverse()];
  }

  let hitOrder = [];
  function atPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * canvas.width / rect.width;
    const y = (event.clientY - rect.top) * canvas.height / rect.height;
    const hit = hitOrder.find(item => ctx.isPointInPath(item.path, x, y));
    if (hit) return hit;
    // Give the smallest overlaps a comfortable touch target.
    ctx.lineWidth = 202 * 13 / rect.width;
    return hitOrder.find(item => ctx.isPointInStroke(item.path, x, y));
  }

  // Keep the opening reading suggestions in the reference's order while
  // resolving every title, translation, venue and destination from the list.
  const featured = ['10.1002/rrq.70158', '10.1007/s00146-026-03294-1', '10.1163/25248502-bja00024'];
  function showResults() {
    const n = count(current);
    const pair = current.indices.length === 2;
    results.querySelector('h2').textContent = tr(
      n + (pair ? ' shared' : '') + (n === 1 ? ' paper' : ' papers'),
      pair ? '两个方向共有 ' + n + ' 篇论文' : n + ' 篇论文'
    );
    results.querySelector('p').textContent = names(current);
    const samples = current.papers.slice();
    if (current === ribbons[0]) {
      const rank = p => featured.includes(p.doi) ? featured.indexOf(p.doi) : featured.length;
      samples.sort((a, b) => rank(a) - rank(b));
    }
    const items = samples.slice(0, 3).map(({ row, year }) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const venue = document.createElement('small');
      const pdf = row.querySelector('a[href$=".pdf"]');
      link.href = (pdf || row.querySelector('a[href*="doi.org/"]')).href;
      link.textContent = row.querySelector('.publication-title').textContent;
      venue.textContent = row.querySelector('.publication-venue em').textContent.trim() + ' · ' + year;
      item.append(link, venue);
      return item;
    });
    results.querySelector('ul').replaceChildren(...items);
    const all = results.querySelector('.map-all');
    all.querySelector('span').textContent = tr(n === 1 ? 'View paper' : 'View all ' + n + ' papers', '查看全部 ' + n + ' 篇论文');
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('topic', current.tags.join(','));
    if (root.lang.startsWith('zh')) url.searchParams.set('lang', 'zh');
    all.href = url.href;
  }

  function updateLabels() {
    map.setAttribute('aria-label', tr('Research themes and shared papers', '研究方向与交叉论文'));
    for (const item of groups) {
      const name = item === sectors[0] ? tr(names(item), '教育中的人工智能') : names(item);
      const n = count(item);
      const hint = name + tr(' · ' + n + (n === 1 ? ' paper' : ' papers'), ' · ' + n + ' 篇论文');
      item.button.textContent = item.indices.length === 1 ? name : hint;
      item.button.setAttribute('aria-label', hint);
      item.button.title = hint;
    }
  }

  function select(item) {
    current = item;
    for (const group of groups) group.button.setAttribute('aria-pressed', String(group === current));
    showResults();
    draw();
  }

  function preview(item) {
    if (hover === item) return;
    hover = item;
    canvas.style.cursor = item ? 'pointer' : '';
    canvas.title = item?.button.title || '';
    draw();
  }
  canvas.addEventListener('pointermove', event => {
    if (event.pointerType !== 'touch') preview(atPoint(event));
  });
  canvas.addEventListener('pointerleave', () => preview(null));
  canvas.addEventListener('click', event => {
    const item = atPoint(event);
    if (item) select(item);
  });
  for (const item of groups) {
    item.button.addEventListener('focus', () => preview(item));
    item.button.addEventListener('blur', () => preview(null));
  }

  function setView(showMap, save) {
    listButton.setAttribute('aria-pressed', String(!showMap));
    mapButton.setAttribute('aria-pressed', String(showMap));
    map.hidden = !showMap;
    if (showMap) {
      hover = null;
      updateLabels();
      select(current);
    }
    if (save) {
      const url = new URL(location.href);
      if (showMap) url.searchParams.set('view', 'map');
      else url.searchParams.delete('view');
      url.hash = '';
      history.replaceState(history.state, '', url);
    }
  }
  listButton.addEventListener('click', () => setView(false, true));
  mapButton.addEventListener('click', () => setView(true, true));
  new ResizeObserver(draw).observe(canvas);
  new MutationObserver(changes => {
    if (map.hidden) return;
    if (changes.some(change => change.attributeName === 'lang')) {
      updateLabels();
      showResults();
    }
    draw();
  }).observe(root, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
  views.hidden = false;
  setView(params.get('view') === 'map' && !location.hash, false);
})();
