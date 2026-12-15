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

  const years = document.querySelector('.publication-years');
  if (!years) return;

  const list = document.querySelector('.publication-theme-groups');
  const groups = Array.from(list.querySelectorAll('.publication-year'));
  const all = years.querySelector('button');
  const filters = new Map([[all, null]]);

  function addCount(button, count) {
    const label = document.createElement('span');
    label.className = 'publication-count';
    label.textContent = '(' + count + ')';
    button.append(label);
  }

  addCount(all, document.querySelectorAll('.publication-year-content .publication-title').length);
  groups.forEach(group => {
    const title = group.querySelector('.publication-year-title');
    const content = group.querySelector('.publication-year-content');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = title.textContent;
    button.setAttribute('aria-controls', content.id);
    addCount(button, content.querySelectorAll('.publication-title').length);
    years.append(button);
    filters.set(button, group);

    // Refer to the live title so the link name follows the selected language.
    content.querySelectorAll('.publication-title').forEach((paper, index) => {
      paper.id = title.id + '-paper-' + index;
      paper.closest('li').querySelectorAll('.publication-tags a').forEach(link => {
        link.id = paper.id + '-' + link.textContent.toLowerCase();
        link.setAttribute('aria-labelledby', link.id + ' ' + paper.id);
      });
    });
  });

  function showYear(selected) {
    filters.forEach((group, button) => {
      button.setAttribute('aria-pressed', String(group === selected));
      if (!group) return;
      group.hidden = selected !== null && selected !== group;
      group.open = !group.hidden;
      group.classList.toggle('single-year', selected === group);
    });
  }

  function scrollToResults() {
    // The sticky controls can be far below their original document position.
    const start = list.getBoundingClientRect().top + window.scrollY - years.offsetHeight;
    const fits = document.documentElement.scrollHeight - start <= window.innerHeight;
    window.scrollTo(0, fits ? 0 : start);
  }

  // Keep bookmarked years accessible even when they aren't the default.
  const target = document.getElementById(location.hash.slice(1));
  const bookmarked = target && target.closest('.publication-year');
  const requested = new URLSearchParams(location.search).get('year');
  const chosen = groups.find(group => group.querySelector('.publication-year-title').textContent === requested);
  const fallback = requested === 'all' ? null : groups.find(group => group.open);
  showYear(bookmarked || chosen || fallback || null);
  years.hidden = false;
  if (bookmarked) scrollToResults();

  filters.forEach((group, button) => {
    button.addEventListener('click', () => {
      const scrolled = years.getBoundingClientRect().top <= 1;
      showYear(group);
      const url = new URL(location.href);
      url.searchParams.set('year', group ? group.querySelector('.publication-year-title').textContent : 'all');
      url.hash = '';
      history.replaceState(history.state, '', url);
      if (scrolled) scrollToResults();
    });
  });
}());
