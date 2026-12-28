(function () {
  var menuButton = document.querySelector('.console-mobile-toggle');
  var sidebar = document.querySelector('.console-sidebar');

  if (menuButton && sidebar) {
    const main = document.querySelector('.console-main');
    const mobile = window.matchMedia('(max-width: 800px)');

    function setMenu(open) {
      sidebar.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      main.inert = open;
    }

    menuButton.addEventListener('click', function () {
      setMenu(!sidebar.classList.contains('is-open'));
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && sidebar.classList.contains('is-open')) {
        setMenu(false);
        menuButton.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!sidebar.classList.contains('is-open') || event.target.closest('.console-tools')) return;
      if (!sidebar.contains(event.target) || event.target.closest('a')) setMenu(false);
    });

    mobile.addEventListener('change', function () { setMenu(false); });
    window.addEventListener('pageshow', function () { setMenu(false); });
  }

  const controls = document.querySelector('.publication-filters');
  if (!controls) return;

  const years = controls.querySelector('.publication-years');
  const indexedOnly = controls.querySelector('input[name="index"]');
  const authorOnly = controls.querySelector('input[name="author"]');
  const list = document.querySelector('.publication-theme-groups');
  const empty = document.querySelector('.publication-empty');
  const all = years.querySelector('button');

  // Citation text always uses the published English title, even in the Chinese view.
  const dialog = document.querySelector('.citation-dialog');
  const preview = dialog.querySelector('.citation-text');
  const download = dialog.querySelector('[download]');
  const feedback = dialog.querySelector('.citation-feedback');
  const metadata = JSON.parse(document.getElementById('citation-data').textContent);
  let downloadUrl;

  function apaName(name, editor = false) {
    const [family, given] = name.split(', ');
    const initials = given.split(' ').map(part =>
      part.split('-').map(word => word[0] + '.').join('-')
    ).join(' ');
    return editor ? initials + ' ' + family : family + ', ' + initials;
  }

  function authorList(names) {
    if (names.length === 1) return names[0];
    return names.slice(0, -1).join(', ') + ', & ' + names[names.length - 1];
  }

  function showAPA(record) {
    const { authors, editors, title, venue, year, doi, volume, issue, pages, article, online } = record;
    const byline = authorList(authors.map(name => apaName(name)));
    const end = /[.?!]$/.test(title) ? ' ' : '. ';
    preview.replaceChildren(byline + ' (' + year + '). ' + title + end);
    const italic = document.createElement('i');
    const range = pages && pages.replace(/-/g, '–');
    if (editors) {
      preview.append('In ' + editors.map(name => apaName(name, true)).join(' & ') + ' (Eds.), ');
      italic.textContent = record.apaBookTitle || venue;
      preview.append(italic, ' (pp. ' + range + '). ' + record.publisher);
    } else {
      italic.textContent = venue + (volume ? ', ' + volume : '');
      preview.append(italic);
      if (issue) preview.append('(' + issue + ')');
      if (article) preview.append(', Article ' + article);
      else if (range) preview.append(', ' + range);
      if (online) preview.append('. Advance online publication');
    }
    preview.append('. https://doi.org/' + doi);
  }

  function bibTeX(record, key) {
    const { authors, editors, title, year, venue, doi, volume, issue, pages, article, online } = record;
    const fields = { author: authors.join(' and '), title: '{' + title + '}', year };
    if (editors) {
      fields.booktitle = venue;
      fields.editor = editors.join(' and ');
      fields.publisher = record.publisher;
    } else {
      fields.journal = venue;
      if (volume) fields.volume = volume;
      if (issue) fields.number = issue;
      if (article) fields.pages = article;
      if (online) fields.note = 'Advance online publication';
    }
    if (pages) fields.pages = pages.replace(/[-–]/g, '--');
    fields.doi = doi;
    fields.url = 'https://doi.org/' + doi;
    const body = Object.entries(fields).map(([field, value]) => {
      const text = field === 'url' || field === 'doi' ? value :
        value.replace(/[&%$#_]/g, character => '\\' + character).replace(/[’‘]/g, "'").replace(/–/g, '--');
      return '  ' + field + ' = {' + text + '}';
    }).join(',\n');
    return '@' + (editors ? 'incollection' : 'article') + '{' + key + ',\n' + body + '\n}\n';
  }

  function addCitationButton(row, paper, record) {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = paper.id + '-cite';
    button.textContent = 'Cite';
    button.dataset.zh = '引用';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-labelledby', button.id + ' ' + paper.id);
    row.querySelector('.publication-tags').append(button);
    button.addEventListener('click', () => {
      showAPA(record);
      const key = record.authors[0].split(',')[0] + record.year +
        record.doi.split('/').pop().replace(/[^a-z0-9]/gi, '');
      downloadUrl = URL.createObjectURL(new Blob([bibTeX(record, key)], { type: 'application/x-bibtex;charset=utf-8' }));
      download.href = downloadUrl;
      download.download = key + '.bib';
      feedback.textContent = '';
      dialog.showModal();
    });
  }

  dialog.querySelector('.citation-header button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    URL.revokeObjectURL(downloadUrl);
    download.removeAttribute('href');
  });
  dialog.querySelector('.citation-actions button').addEventListener('click', async () => {
    const zh = document.documentElement.lang.startsWith('zh');
    const text = preview.textContent;
    try {
      // Offer formatted text to word processors and plain text to other apps.
      if (window.ClipboardItem && navigator.clipboard.write) {
        await navigator.clipboard.write([new ClipboardItem({
          'text/plain': new Blob([text], { type: 'text/plain' }),
          'text/html': new Blob([preview.innerHTML], { type: 'text/html' })
        })]);
      } else {
        await navigator.clipboard.writeText(text);
      }
      feedback.textContent = zh ? '已复制 APA 格式引文。' : 'APA citation copied.';
    } catch {
      preview.focus();
      window.getSelection().selectAllChildren(preview);
      feedback.textContent = zh ? '已选中引文，请手动复制。' : 'Citation selected. Use your device’s Copy command.';
    }
  });

  const tools = document.querySelector('.publication-tools');
  const topic = tools.querySelector('select[name="topic"]');
  const studyTypeSelect = tools.querySelector('select[name="type"]');
  const dropdowns = [topic, studyTypeSelect];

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

      const doi = row.querySelector('a[href*="doi.org/"]').pathname.slice(1);
      const byline = row.querySelector('.publication-authors');
      // The bold name identifies the site owner. Other authors can have asterisks too.
      const ownName = byline.querySelector('strong');
      const firstOrCorresponding = ownName && (
        byline.textContent.trimStart().startsWith(ownName.textContent) ||
        ownName.nextSibling?.textContent.trimStart().startsWith('*')
      );
      const venue = row.querySelector('.publication-venue');
      const details = metadata[doi];
      if (details) {
        addCitationButton(row, paper, {
          ...details, doi, title: paper.textContent.trim(), year: title.textContent.trim(),
          venue: venue.querySelector('em').textContent.trim()
        });
      }
      return {
        row, indexed, firstOrCorresponding,
        topics: details?.topics || [], studyType: details?.studyType
      };
    });
    return { group, year: title.textContent, button, count: addCount(button), papers };
  });

  // Both year controls use the same selection, counts and shareable URL.
  const yearSelect = document.createElement('select');
  yearSelect.className = 'publication-year-select';
  yearSelect.setAttribute('aria-label', years.getAttribute('aria-label'));
  yearSelect.add(new Option('', 'all'));
  groups.forEach(({ year }) => yearSelect.add(new Option(year, year)));
  years.after(yearSelect);

  function syncYearSelect() {
    yearSelect.options[0].text = all.querySelector('span').textContent + ' ' + allCount.textContent;
    groups.forEach(({ year, count }, index) => {
      yearSelect.options[index + 1].text = year + ' ' + count.textContent;
    });
    yearSelect.value = selected ? selected.year : 'all';
  }

  // Language changes also translate the original "All" label.
  new MutationObserver(syncYearSelect).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang']
  });

  // Map selections temporarily replace, but do not change, the List filters.
  let mapRows = null;
  document.getElementById('publication-map')?.addEventListener('publicationmapchange', event => {
    mapRows = event.detail;
    applyFilters();
  });

  function applyFilters() {
    const subjects = topic.value ? topic.value.split(',') : [];
    const type = studyTypeSelect.value;
    dropdowns.forEach(select => select.classList.toggle('is-filtered', Boolean(select.value)));
    let total = 0;
    let matches = 0;
    let allMatches = 0;
    all.setAttribute('aria-pressed', String(!selected));
    groups.forEach(entry => {
      const { group, button, count, papers } = entry;
      const inYear = mapRows !== null || !selected || selected === entry;
      let shown = 0;
      papers.forEach(({ row, indexed, firstOrCorresponding, topics, studyType }) => {
        row.hidden = mapRows ? !mapRows.has(row) : !subjects.every(subject => topics.includes(subject)) ||
          (type && studyType !== type) ||
          (indexedOnly.checked && !indexed) ||
          (authorOnly.checked && !firstOrCorresponding);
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
    });
    allCount.textContent = '(' + allMatches + ')';
    syncYearSelect();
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
  // Show all years unless a shared link or bookmark selects one.
  let selected = bookmarked || chosen || null;
  indexedOnly.checked = params.get('index') === 'ssci-sci';
  authorOnly.checked = params.get('author') === 'first-or-corresponding';
  // A map ribbon opens the list at the intersection of two existing topics.
  // Add just that pair, keeping the ordinary topic menu uncluttered.
  const pair = (params.get('topic') || '').split(',');
  if (pair.length === 2 && pair[0] !== pair[1]) {
    const options = pair.map(key => Array.from(topic.options).find(o => key && o.value === key));
    if (options.every(Boolean)) {
      const shared = new Option(options.map(o => o.textContent).join(' × '), pair.join(','));
      shared.dataset.zh = options.map(o => o.dataset.zh).join(' × ');
      topic.add(shared);
    }
  }
  dropdowns.forEach(select => {
    select.value = params.get(select.name) || '';
    if (select.selectedIndex < 0) select.selectedIndex = 0;
  });

  document.addEventListener('DOMContentLoaded', () => {
    applyFilters();
    controls.hidden = false;
    tools.hidden = false;
    if (bookmarked) scrollToResults();
  });

  function update(entry) {
    const scrolled = controls.getBoundingClientRect().top <= 1;
    selected = entry;
    applyFilters();
    const url = new URL(location.href);
    url.searchParams.set('year', selected ? selected.year : 'all');
    dropdowns.forEach(select => {
      if (select.value) url.searchParams.set(select.name, select.value);
      else url.searchParams.delete(select.name);
    });
    if (indexedOnly.checked) url.searchParams.set('index', 'ssci-sci');
    else url.searchParams.delete('index');
    if (authorOnly.checked) url.searchParams.set('author', 'first-or-corresponding');
    else url.searchParams.delete('author');
    url.searchParams.delete('q'); // Discard obsolete search terms from old links.
    url.hash = '';
    history.replaceState(history.state, '', url);
    if (scrolled) scrollToResults();
  }

  empty.querySelector('button').addEventListener('click', () => {
    indexedOnly.checked = false;
    authorOnly.checked = false;
    dropdowns.forEach(select => { select.value = ''; });
    update(null);
    topic.focus();
  });
  dropdowns.forEach(select => select.addEventListener('change', () => update(selected)));
  yearSelect.addEventListener('change', () => {
    update(groups.find(entry => entry.year === yearSelect.value) || null);
  });
  all.addEventListener('click', () => update(null));
  groups.forEach(entry => entry.button.addEventListener('click', () => update(entry)));
  indexedOnly.addEventListener('change', () => update(selected));
  authorOnly.addEventListener('change', () => update(selected));
}());

// One site-wide page view per document, never per filter, map or language change.
(function () {
  const views = document.querySelector('.console-views');
  if (!views || location.hostname !== 'yiransmind.github.io' ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  async function countView() {
    try {
      const response = await fetch('https://abacus.jsn.cam/hit/yiransmind.github.io/site-views-20261228', {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        redirect: 'error',
        signal: AbortSignal.timeout(5000)
      });
      if (!response.ok) return;
      const { value: count } = await response.json();
      if (!Number.isSafeInteger(count) || count < 1) return;
      views.querySelector('.console-view-count').textContent = count.toLocaleString('en-GB');
      views.hidden = false;
    } catch {
      // Leave just the update date if the service is blocked or unavailable.
    }
  }

  if (document.prerendering) {
    document.addEventListener('prerenderingchange', countView, { once: true });
  } else {
    countView();
  }
}());
