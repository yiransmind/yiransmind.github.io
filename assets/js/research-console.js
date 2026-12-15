(function () {
  var menuButton = document.querySelector('.console-mobile-toggle');
  var sidebar = document.querySelector('.console-sidebar');

  if (menuButton && sidebar) {
    menuButton.addEventListener('click', function () {
      var isOpen = sidebar.classList.toggle('is-open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && sidebar.classList.contains('is-open')) {
        sidebar.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.focus();
      }
    });

    sidebar.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        sidebar.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const controls = document.querySelector('.publication-filters');
  if (!controls) return;

  const years = controls.querySelector('.publication-years');
  const indexedOnly = controls.querySelector('.publication-index-toggle input');
  const list = document.querySelector('.publication-theme-groups');
  const empty = document.querySelector('.publication-empty');
  const all = years.querySelector('button');

  function addCount(button) {
    const count = document.createElement('span');
    count.className = 'publication-count';
    button.append(count);
    return count;
  }

  const allCount = addCount(all);
  const groups = Array.from(list.querySelectorAll('.publication-year'), group => {
    const title = group.querySelector('.publication-year-title');
    const content = group.querySelector('.publication-year-content');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title.textContent;
    button.setAttribute('aria-controls', content.id);
    years.append(button);

    const papers = Array.from(content.querySelectorAll('.publication-title'), (paper, index) => {
      const row = paper.closest('li');
      // Match exact index labels so ESCI never counts as SCI.
      const indexed = Array.from(row.querySelectorAll('.publication-tags > span'))
        .some(tag => /^(SSCI|SCI)$/i.test(tag.textContent.trim()));

      // Refer to the live title so the link name follows the selected language.
      paper.id = title.id + '-paper-' + index;
      row.querySelectorAll('.publication-tags a').forEach(link => {
        link.id = paper.id + '-' + link.textContent.toLowerCase();
        link.setAttribute('aria-labelledby', link.id + ' ' + paper.id);
      });
      return { row, indexed };
    });
    return { group, year: title.textContent, button, count: addCount(button), papers };
  });

  function applyFilters() {
    let total = 0;
    let matches = 0;
    let allMatches = 0;
    all.setAttribute('aria-pressed', String(!selected));
    groups.forEach(entry => {
      const { group, button, count, papers } = entry;
      const inYear = !selected || selected === entry;
      let shown = 0;
      papers.forEach(({ row, indexed }) => {
        row.hidden = indexedOnly.checked && !indexed;
        if (!row.hidden) shown++;
      });
      allMatches += shown;
      if (inYear) {
        total += papers.length;
        matches += shown;
      }
      count.textContent = '(' + shown + ')';
      button.setAttribute('aria-pressed', String(selected === entry));
      group.hidden = !inYear || !shown;
      group.open = !group.hidden;
      group.classList.toggle('single-year', selected === entry);
    });
    allCount.textContent = '(' + allMatches + ')';
    controls.querySelector('.result-matches').textContent = matches;
    controls.querySelector('.result-total').textContent = total;
    empty.hidden = matches !== 0;
  }

  function scrollToResults() {
    const start = list.getBoundingClientRect().top + window.scrollY - controls.offsetHeight;
    const fits = document.documentElement.scrollHeight - start <= window.innerHeight;
    window.scrollTo(0, fits ? 0 : start);
  }

  // Keep bookmarked years and shared filter links accessible.
  const target = document.getElementById(location.hash.slice(1));
  const bookmarked = target && groups.find(entry => entry.group.contains(target));
  const params = new URLSearchParams(location.search);
  const requested = params.get('year');
  const chosen = groups.find(entry => entry.year === requested);
  const fallback = requested === 'all' ? null : groups.find(entry => entry.group.open);
  let selected = bookmarked || chosen || fallback || null;
  indexedOnly.checked = params.get('index') === 'ssci-sci';
  applyFilters();
  controls.hidden = false;
  if (bookmarked) scrollToResults();

  function update(entry) {
    const scrolled = controls.getBoundingClientRect().top <= 1;
    selected = entry;
    applyFilters();
    const url = new URL(location.href);
    url.searchParams.set('year', selected ? selected.year : 'all');
    if (indexedOnly.checked) url.searchParams.set('index', 'ssci-sci');
    else url.searchParams.delete('index');
    url.hash = '';
    history.replaceState(history.state, '', url);
    if (scrolled) scrollToResults();
  }

  all.addEventListener('click', () => update(null));
  groups.forEach(entry => entry.button.addEventListener('click', () => update(entry)));
  indexedOnly.addEventListener('change', () => update(selected));
}());
