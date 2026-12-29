// The List owns the education records and their translations. Map is a second view.
(() => {
  const views = document.querySelector('.education-views');
  const [listButton, mapButton] = views.querySelectorAll('button');
  const list = document.getElementById('education-list');
  const map = document.getElementById('education-map');
  const atlas = map.querySelector('.journey-atlas');
  const world = map.querySelector('.journey-world');
  const leader = world.querySelector('.journey-leader path');
  const uk = map.querySelector('.journey-uk');
  const stops = map.querySelector('.journey-stops');
  const record = map.querySelector('.journey-record');
  const root = document.documentElement;
  const entries = Array.from(list.querySelectorAll('[data-campus]')).reverse();
  const initial = new URLSearchParams(location.search);
  let active = entries.find(e => e.dataset.campus === initial.get('campus'))
    || entries.find(e => e.dataset.campus === 'cambridge') || entries[0];
  let chart;
  let loading = false;
  const inUK = entry => !['suzhou', 'harvard'].includes(entry.dataset.campus);

  function updateAddress() {
    const url = new URL(location.href);
    if (map.hidden) {
      url.searchParams.delete('view');
      url.searchParams.delete('campus');
    } else {
      url.searchParams.set('view', 'map');
      url.searchParams.set('campus', active.dataset.campus);
    }
    history.replaceState(history.state, '', url);
  }

  function select(entry) {
    if (entry === active) return;
    active = entry;
    render();
    updateAddress();
  }

  // Each city is a second, clickable label for its timeline control. This keeps
  // one chronological set of options for keyboard and screen reader visitors.
  const items = entries.map(entry => {
    const button = document.createElement('button');
    const pin = document.createElement('label');
    const id = entry.dataset.campus;
    button.id = 'study-' + id;
    button.type = 'button';
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-controls', record.id);
    pin.htmlFor = button.id;
    pin.dataset.stop = button.dataset.stop = id;
    const icon = document.createElement('i');
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon, document.createElement('span'), document.createElement('small'));
    pin.append(icon.cloneNode(), document.createElement('span'));
    button.addEventListener('click', () => select(entry));
    stops.append(button);
    (inUK(entry) ? uk : world).append(pin);
    return {entry, button, pin};
  });

  // The UK overview point links the routes visually to the three inset labels.
  const anchor = document.createElement('i');
  anchor.className = 'journey-anchor fas fa-circle';
  world.append(anchor);
  const harvardName = world.querySelector('[data-stop="harvard"] span');
  // Arrow keys follow the same chronological order on the two layouts.
  stops.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const index = items.findIndex(item => item.button === event.target);
    const last = items.length - 1;
    const next = {ArrowRight: index + 1, ArrowDown: index + 1,
      ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: last}[event.key];
    if (next === undefined || index < 0) return;
    event.preventDefault();
    const item = items[(next + items.length) % items.length];
    select(item.entry);
    item.button.focus();
  });

  function render() {
    const zh = root.lang.startsWith('zh');
    stops.setAttribute('aria-label', zh ? '按时间选择就读院校' : 'Education timeline');
    for (const {entry, button, pin} of items) {
      const chosen = entry === active;
      const city = zh ? entry.dataset.cityZh : entry.dataset.city;
      const school = entry.querySelector('h2').textContent;
      const dates = entry.querySelector('.education-dates').textContent.replace('（在读）', '');
      button.tabIndex = chosen ? 0 : -1;
      button.setAttribute('aria-checked', String(chosen));
      button.setAttribute('aria-label', [city, dates, school].join(zh ? '，' : ', '));
      pin.classList.toggle('is-selected', chosen);
      button.querySelector('i').className = pin.querySelector('i').className =
        chosen ? 'fas fa-circle-dot' : 'fas fa-circle';
      button.querySelector('span').textContent = city;
      button.querySelector('small').textContent = dates;
      pin.querySelector('span').textContent = entry.dataset.campus === 'cambridge'
        ? (zh ? '剑桥' : 'Cambridge') : city;
    }
    anchor.classList.toggle('is-selected', inUK(active));
    record.replaceChildren(...['h2', '.education-degree', '.education-supervisor']
      .map(selector => active.querySelector(selector).cloneNode(true)));
    draw();
  }

  // The exported geographic layers are projected once, offline, at 1:50m.
  // Repaint them at the device resolution, including after zoom or a theme change.
  function draw() {
    if (map.hidden || !chart || !world.clientWidth) return;
    const style = getComputedStyle(map);
    const colour = name => style.getPropertyValue('--' + name).trim();
    const pixelScale = Math.min(3, window.devicePixelRatio || 1);
    for (const [panel, sheet] of [[world, chart.world], [uk, chart.uk]]) {
      const canvas = panel.querySelector('canvas');
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) continue;
      canvas.width = Math.round(w * pixelScale);
      canvas.height = Math.round(h * pixelScale);
      const ctx = canvas.getContext('2d');
      const scale = w / sheet.width;
      ctx.scale(canvas.width / sheet.width, canvas.height / sheet.height);
      ctx.lineJoin = 'round';
      ctx.fillStyle = colour(panel === uk ? 'inset-land' : 'land');
      ctx.fill(sheet.land);
      ctx.lineWidth = .7 / scale;
      ctx.strokeStyle = colour('coast');
      ctx.stroke(sheet.land);
      if (panel === uk) continue;
      ctx.strokeStyle = colour('frontier');
      ctx.stroke(sheet.borders);
      ctx.strokeStyle = colour('route');
      for (const key of ['asia', 'atlantic']) {
        const highlight = key === 'asia' ? ['suzhou', 'liverpool'].includes(active.dataset.campus)
          : ['harvard', 'london'].includes(active.dataset.campus);
        ctx.lineWidth = Math.max((highlight ? 1.9 : 1.1) / scale, highlight ? 3.5 : 2.1);
        ctx.stroke(sheet[key]);
      }

      // The desktop inset sits on the map; the mobile one is in the row below.
      const box = uk.getBoundingClientRect();
      const base = canvas.getBoundingClientRect();
      const overlay = box.top < base.bottom - 1;
      const [x, y] = chart.ukPoint;
      ctx.strokeStyle = colour('callout');
      ctx.lineWidth = 1 / scale;
      ctx.setLineDash(overlay ? [3, 4] : [2.5 / scale, 2 / scale]);
      ctx.strokeRect(x - 34, y - 62, 72, 88);
      if (overlay) {
        const left = (box.left - base.left) * sheet.width / base.width;
        const top = (box.top - base.top) * sheet.height / base.height;
        ctx.beginPath();
        ctx.moveTo(x + 38, y - 34);
        ctx.lineTo(left, top);
        ctx.moveTo(x + 38, y + 26);
        ctx.lineTo(left, top + box.height * .6 / scale);
        ctx.stroke();
      } else {
        // Extend beyond the canvas, clearing Cambridge, MA on the narrowest phones.
        const startX = (x + 38) * base.width / sheet.width;
        const startY = (y + 26) * base.height / sheet.height;
        const clearX = Math.max(startX, harvardName.getBoundingClientRect().right - base.left + 5);
        leader.setAttribute('d', `M${startX} ${startY} H${clearX} L${box.right - base.left} ${box.top - base.top}`);
      }
    }
  }

  function position(element, point, sheet) {
    element.style.left = (point[0] / sheet.width * 100) + '%';
    element.style.top = (point[1] / sheet.height * 100) + '%';
  }

  async function loadAtlas() {
    if (chart || loading) return;
    loading = true;
    try {
      const response = await fetch(atlas.dataset.map);
      if (!response.ok) throw new Error('Map data unavailable');
      const data = await response.json();
      for (const key of ['land', 'borders', 'asia', 'atlantic']) {
        data.world[key] = new Path2D(data.world[key]);
      }
      data.uk.land = new Path2D(data.uk.land);
      for (const {entry, pin} of items) {
        position(pin, data.locations[entry.dataset.campus], inUK(entry) ? data.uk : data.world);
      }
      position(anchor, data.ukPoint, data.world);
      chart = data;
      atlas.classList.add('is-ready');
      const resize = new ResizeObserver(draw);
      resize.observe(world);
      resize.observe(uk);
      resize.observe(stops);
      resize.observe(harvardName);
      draw();
    } catch {
      // Keep all five stops and the degree details usable if the map cannot load.
      atlas.hidden = true;
    } finally {
      loading = false;
    }
  }

  function switchView(showMap) {
    list.hidden = showMap;
    map.hidden = !showMap;
    listButton.setAttribute('aria-pressed', String(!showMap));
    mapButton.setAttribute('aria-pressed', String(showMap));
    if (showMap) {
      atlas.hidden = false;
      render();
      loadAtlas();
    }
  }
  views.hidden = false;
  listButton.addEventListener('click', () => { switchView(false); updateAddress(); });
  mapButton.addEventListener('click', () => { switchView(true); updateAddress(); });
  new MutationObserver(() => { if (!map.hidden) render(); }).observe(root,
    {attributes: true, attributeFilter: ['lang']});
  new MutationObserver(draw).observe(root, {attributes: true, attributeFilter: ['data-theme']});
  switchView(initial.get('view') === 'map');
})();
