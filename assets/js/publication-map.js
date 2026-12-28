// Share the list's source of truth: a paper is one DOI, however many themes it has.
(() => {
  const map = document.getElementById('publication-map');
  const views = document.querySelector('.publication-views');
  const [listButton, mapButton] = views.querySelectorAll('button');
  const canvas = map.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const heading = map.querySelector('.map-results h2');
  const clearButton = map.querySelector('.map-clear');
  const noResults = map.querySelector('.map-no-results');
  const root = document.documentElement;
  const tr = (en, zh) => root.lang.startsWith('zh') ? zh : en;
  const metadata = JSON.parse(document.getElementById('citation-data').textContent);
  const records = new Map();
  for (const row of document.querySelectorAll('.publication-year-content li')) {
    const doi = row.querySelector('a[href*="doi.org/"]')?.pathname.slice(1);
    if (doi) records.set(doi, { row, topics: metadata[doi]?.topics || [] });
  }

  const topicSelect = document.querySelector('.publication-tools [name="topic"]');
  const ids = ['ai-in-education', 'human-ai-interaction', 'information-systems', 'cognitive-psychology'];
  const options = ids.map(id => Array.from(topicSelect.options).find(o => o.value === id));
  if (!ctx || !records.size || !options.every(Boolean)) return;

  const papers = Array.from(records.values());
  const matches = indices => papers.filter(p => indices.every(i => p.topics.includes(ids[i])));
  const groups = [];
  function group(indices) {
    const count = matches(indices).length;
    const single = indices.length === 1;
    if (!single && !count) return;
    const item = { indices, count, button: document.createElement('button') };
    item.button.type = 'button';
    item.button.addEventListener('click', () => select(item));
    if (single) {
      item.icon = document.createElement('i');
      item.icon.setAttribute('aria-hidden', 'true');
      item.label = document.createElement('span');
      item.button.append(item.icon, item.label);
    }
    const target = single ? '.map-topics' : '.map-pairs';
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
  const topicName = i => i === 0 ? tr(options[i].textContent, '教育中的人工智能') : options[i].textContent;
  const params = new URLSearchParams(location.search);
  // Keep List filters independent of the map, including when a URL is shared.
  const initial = params.get('themes') ?? (params.get('view') === 'map' ? params.get('topic') : null);
  const requested = (initial || '').split(',');
  const selected = new Set(ids.flatMap((id, i) => requested.includes(id) ? [i] : []));
  let rows = new Set();
  let hover = null;

  // Equal quadrants keep the four fields stable as the bibliography grows.
  // Each ribbon's angular width represents its own distinct shared-paper count.
  const quarter = Math.PI / 2;
  const angle = i => Math.PI + (i + .5) * quarter;
  const inner = 90;
  const polar = (a, r = inner) => [r * Math.cos(a), r * Math.sin(a)];
  // Give each pair its own landing space, ordered around the opposite arc.
  // Use one scale for both ends: a paper can belong to several pairs.
  const gap = .07;
  const bundles = sectors.map((_, i) => ribbons
    .filter(item => item.indices.includes(i))
    .sort((a, b) => {
      const distance = item => (item.indices.find(k => k !== i) - i + ids.length) % ids.length;
      return distance(b) - distance(a);
    }));
  const total = bundle => bundle.reduce((sum, item) => sum + item.count, 0);
  const step = .92 / Math.max(1, ...bundles.map(total));
  bundles.forEach((bundle, i) => {
    let start = angle(i) - (total(bundle) * step + (bundle.length - 1) * gap) / 2;
    for (const item of bundle) {
      const end = start + item.count * step;
      (item.ends ??= []).push([start, end]);
      start = end + gap;
    }
  });
  function ribbonPath({ indices: [i, j], ends: [[a0, a1], [b0, b1]] }) {
    const path = new Path2D();
    const [dx, dy] = j - i === 2 ? [0, 16] : polar((angle(i) + angle(j)) / 2, j - i === 3 ? 42 : -42);
    function span(from, to) {
      const [x, y] = polar(from);
      const [u, v] = polar(to);
      path.quadraticCurveTo((x + u) / 2 + dx, (y + v) / 2 + dy, u, v);
    }
    path.arc(0, 0, inner, a0, a1);
    span(a1, b0);
    path.arc(0, 0, inner, b0, b1);
    span(b1, a0);
    path.closePath();
    return path;
  }
  for (const item of ribbons) {
    item.path = ribbonPath(item);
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
    function highlight(item) {
      if (hover) return item === hover || (hover.indices.length === 1 && item.indices.includes(hover.indices[0]));
      if (!rows.size) return false;
      if (selected.size === 1) return item.indices.some(i => selected.has(i));
      return item.indices.every(i => selected.has(i));
    }
    const dark = root.dataset.theme === 'dark';
    const edge = dark ? '#f3f9ff' : '#152c40';
    // Paint the active overlap last, so it remains selectable at crossings.
    const order = [...ribbons].sort((a, b) => Number(highlight(a)) - Number(highlight(b)));
    for (const item of order) {
      const [i, j] = item.indices;
      const [a, b] = item.ends.map(([start, end]) => (start + end) / 2);
      const scale = ctx.createLinearGradient(...polar(a), ...polar(b));
      scale.addColorStop(0, colours[i]);
      scale.addColorStop(1, colours[j]);
      ctx.fillStyle = scale;
      ctx.globalAlpha = highlight(item) ? .94 : selected.size || hover ? .08 : dark ? .73 : .59;
      ctx.fill(item.path);
      ctx.lineWidth = .44;
      ctx.strokeStyle = edge;
      ctx.globalAlpha = highlight(item) ? .72 : selected.size || hover ? .13 : .4;
      ctx.stroke(item.path);
    }
    ctx.globalAlpha = 1;
    for (const [i, sector] of sectors.entries()) {
      const active = !selected.size || selected.has(i) || hover?.indices.includes(i);
      const from = angle(i) - quarter / 2 + .035;
      const to = angle(i) + quarter / 2 - .035;
      const path = new Path2D();
      path.arc(0, 0, 100, from, to);
      path.arc(0, 0, inner, to, from, true);
      path.closePath();
      sector.path = path;
      ctx.fillStyle = colours[i];
      ctx.globalAlpha = active ? 1 : .42;
      ctx.fill(path);
      ctx.lineWidth = hover === sector ? 1.2 : .45;
      ctx.strokeStyle = edge;
      ctx.globalAlpha = active ? .88 : .48;
      ctx.stroke(path);
      ctx.beginPath();
      const ticks = Math.min(80, sector.count);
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

  function showResults() {
    const n = rows.size;
    const shared = selected.size > 1;
    heading.textContent = !n ? tr('No shared papers', '暂无匹配的论文') : tr(
      (selected.size ? '' : 'All ') + n + (shared ? ' shared' : '') + (n === 1 ? ' paper' : ' papers'),
      !selected.size ? '全部论文（' + n + ' 篇）' : n + ' 篇相关论文'
    );
    noResults.hidden = n !== 0;
    clearButton.disabled = !selected.size;
  }

  // Use the full publication rows so the map and list share links and citations.
  function filterPapers(detail) {
    map.dispatchEvent(new CustomEvent('publicationmapchange', { detail }));
  }

  function updateLabels() {
    map.setAttribute('aria-label', tr('Research themes and shared papers', '研究方向与交叉论文'));
    for (const item of groups) {
      const name = item.indices.map(topicName).join(' × ');
      const n = item.count;
      const count = tr(n + (n === 1 ? ' paper' : ' papers'), n + ' 篇论文');
      const hint = name + ' · ' + count;
      if (item.label) {
        const total = document.createElement('small');
        total.textContent = count;
        item.label.replaceChildren(name, total);
        item.button.setAttribute('aria-label', name);
        item.button.setAttribute('aria-description', count);
      } else item.button.textContent = hint;
      item.button.title = hint;
    }
  }

  function renderSelection() {
    rows = new Set(matches([...selected]).map(p => p.row));
    for (const item of groups) {
      const pressed = (item.label || selected.size === 2) && item.indices.every(i => selected.has(i));
      item.button.setAttribute('aria-pressed', String(pressed));
      if (item.icon) item.icon.className = pressed ? 'fas fa-circle-check' : 'far fa-circle';
    }
    showResults();
    filterPapers(rows);
    draw();
  }

  function saveView() {
    const url = new URL(location.href);
    if (map.hidden) {
      url.searchParams.delete('view');
      url.searchParams.delete('themes');
    } else {
      url.searchParams.set('view', 'map');
      const themes = ids.filter((_, i) => selected.has(i));
      url.searchParams.set('themes', themes.join(',') || 'all');
    }
    url.hash = '';
    history.replaceState(history.state, '', url);
  }

  function select(item) {
    if (item?.indices.length === 1) {
      const [i] = item.indices;
      if (selected.has(i)) selected.delete(i);
      else selected.add(i);
    } else {
      // A ribbon is a shortcut to its pair; Clear removes every restriction.
      selected.clear();
      item?.indices.forEach(i => selected.add(i));
    }
    setPreview(null);
    renderSelection();
    saveView();
  }
  clearButton.addEventListener('click', event => {
    select(null);
    if (event.detail === 0) heading.focus({ preventScroll: true });
  });

  function setPreview(item) {
    hover?.button.removeAttribute('data-preview');
    hover = item;
    if (item?.indices.length === 2) item.button.setAttribute('data-preview', '');
    canvas.style.cursor = item ? 'pointer' : '';
    canvas.title = item?.label ? item.button.title : '';
  }
  function preview(item) {
    if (hover === item) return;
    setPreview(item);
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
    item.button.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') preview(item);
    });
    item.button.addEventListener('pointerleave', () => preview(null));
    item.button.addEventListener('focus', () => preview(item));
    item.button.addEventListener('blur', () => preview(null));
  }

  function setView(showMap, save) {
    listButton.setAttribute('aria-pressed', String(!showMap));
    mapButton.setAttribute('aria-pressed', String(showMap));
    map.hidden = !showMap;
    if (showMap) {
      setPreview(null);
      updateLabels();
      renderSelection();
    } else if (save) {
      filterPapers(null);
    }
    if (save) saveView();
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
