/* Navigasi jenjang, mata pelajaran, dan daftar nama soal (Cross-platform browser compatible) */
(function (global, doc) {
  'use strict';

  var VISIT_HISTORY_KEY = 'soal_sd_smp_visit_history_v1';
  var STORAGE_THEME_KEY = 'soal_sd_smp_theme_v1';
  var memoryFallbackStorage = {};
  var bank = global.SOAL_BANK || { subjects: [] };
  var state = {
    selectedLevel: 'sd-2',
    selectedSubject: null
  };

  var els = {
    themeToggle: doc.getElementById('theme-toggle'),
    themeIcon: doc.getElementById('theme-icon'),
    themeLabel: doc.getElementById('theme-label'),
    levelButtons: doc.querySelectorAll('.level-filter .filter-btn'),
    subjectSection: doc.getElementById('subject-section'),
    subjectGrid: doc.getElementById('subject-grid'),
    emptySubjectsMsg: doc.getElementById('empty-subjects-msg'),
    totalAvailableBadge: doc.getElementById('total-available-badge'),
    quizSection: doc.getElementById('quiz-section'),
    quizGrid: doc.getElementById('quiz-grid'),
    emptyQuizzesMsg: doc.getElementById('empty-quizzes-msg'),
    quizCountBadge: doc.getElementById('quiz-count-badge'),
    statAttempts: doc.getElementById('stat-attempts'),
    statAvg: doc.getElementById('stat-avg'),
    statBest: doc.getElementById('stat-best'),
    historyList: doc.getElementById('history-list'),
    clearHistoryBtn: doc.getElementById('clear-history-btn')
  };

  function safeGetItem(key) {
    try {
      if (global.localStorage) {
        return global.localStorage.getItem(key);
      }
    } catch (e) {
      // Fallback ke memory
    }
    return Object.prototype.hasOwnProperty.call(memoryFallbackStorage, key)
      ? memoryFallbackStorage[key]
      : null;
  }

  function safeSetItem(key, value) {
    memoryFallbackStorage[key] = String(value);
    try {
      if (global.localStorage) {
        global.localStorage.setItem(key, String(value));
      }
    } catch (e) {
      // Abaikan jika penyimpanan dibatasi browser
    }
  }

  function safeRemoveItem(key) {
    delete memoryFallbackStorage[key];
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(key);
      }
    } catch (e) {
      // Abaikan
    }
  }

  function formatDuration(totalSec) {
    var mins = Math.floor(totalSec / 60);
    var secs = totalSec % 60;
    return (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  function formatCreatedAt(value) {
    var parts = String(value || '').split('-');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
    if (parts.length !== 3) {
      return value || '';
    }
    var month = Number(parts[1]);
    if (!parts[0] || !parts[2] || month < 1 || month > 12) {
      return value || '';
    }
    return parts[2] + ' ' + months[month - 1] + ' ' + parts[0];
  }

  function getOneMonthAgo(now) {
    var cutoff = new Date(now.getTime());
    var day = cutoff.getDate();
    cutoff.setDate(1);
    cutoff.setMonth(cutoff.getMonth() - 1);
    var lastDay = new Date(cutoff.getFullYear(), cutoff.getMonth() + 1, 0).getDate();
    cutoff.setDate(Math.min(day, lastDay));
    return cutoff.getTime();
  }

  function applyTheme(theme) {
    var isDark = theme === 'dark';
    doc.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    els.themeIcon.textContent = isDark ? '☀️' : '🌙';
    els.themeLabel.textContent = isDark ? 'Terang' : 'Gelap';
    var metaTheme = doc.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#111827' : '#2563eb');
    }
  }

  function initTheme() {
    var saved = safeGetItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
      return;
    }
    var prefersDark = false;
    if (global.matchMedia) {
      try {
        prefersDark = global.matchMedia('(prefers-color-scheme: dark)').matches;
      } catch (e) {
        prefersDark = false;
      }
    }
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  function toggleTheme() {
    var current = doc.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    safeSetItem(STORAGE_THEME_KEY, next);
  }

  function getSubjectCatalog() {
    var map = {};
    var i, item;
    for (i = 0; i < bank.subjects.length; i++) {
      item = bank.subjects[i];
      if (!item.href && item.id) {
        map[item.id] = item;
      }
    }
    return map;
  }

  function getQuizName(pkg) {
    if (pkg.quizName) {
      return pkg.quizName;
    }
    var parts = String(pkg.href || '').split('/');
    var fileName = parts[parts.length - 1] || pkg.id || 'latihan';
    return fileName.replace(/\.html?$/i, '');
  }

  function getPackagesForLevel(level) {
    var list = [];
    var i, item;
    for (i = 0; i < bank.subjects.length; i++) {
      item = bank.subjects[i];
      if (item.href && item.level === level) {
        list.push(item);
      }
    }
    return list;
  }

  function formatSubjectLabel(subjectId, catalog) {
    if (catalog[subjectId] && catalog[subjectId].name) {
      return catalog[subjectId].name;
    }
    return subjectId.charAt(0).toUpperCase() + subjectId.slice(1);
  }

  function renderQuizList() {
    var catalog = getSubjectCatalog();
    var packages = getPackagesForLevel(state.selectedLevel);
    var filtered = [];
    var totalQuestions = 0;
    var i, pkg, card, iconEl, infoEl, topEl, codeEl, countEl, dateEl, nameEl, metaEl;

    els.quizGrid.innerHTML = '';

    for (i = 0; i < packages.length; i++) {
      pkg = packages[i];
      if ((pkg.subject || 'semua') === state.selectedSubject) {
        filtered.push(pkg);
        totalQuestions += pkg.questionCount || 0;
      }
    }

    if (filtered.length === 0) {
      els.emptyQuizzesMsg.hidden = false;
      els.quizCountBadge.textContent = packages.length === 0
        ? 'Belum ada nama soal'
        : 'Pilih mata pelajaran';
      return;
    }

    els.emptyQuizzesMsg.hidden = true;
    els.quizCountBadge.textContent = formatSubjectLabel(state.selectedSubject, catalog) +
      ' • ' + filtered.length + ' paket (' + totalQuestions + ' soal)';

    for (i = 0; i < filtered.length; i++) {
      pkg = filtered[i];
      card = doc.createElement('a');
      card.href = pkg.href;
      card.className = 'subject-card subject-card-link quiz-card';
      card.setAttribute('role', 'listitem');

      iconEl = doc.createElement('span');
      iconEl.className = 'subject-icon';
      iconEl.setAttribute('aria-hidden', 'true');
      iconEl.textContent = pkg.icon || '📝';

      infoEl = doc.createElement('span');
      infoEl.className = 'subject-info';

      topEl = doc.createElement('span');
      topEl.className = 'quiz-card-top';

      codeEl = doc.createElement('span');
      codeEl.className = 'pill pill-primary quiz-code-pill';
      codeEl.textContent = getQuizName(pkg);

      countEl = doc.createElement('span');
      countEl.className = 'pill pill-neutral quiz-count-pill';
      countEl.textContent = (pkg.questionCount || 0) + ' soal';

      dateEl = doc.createElement('span');
      dateEl.className = 'pill pill-neutral quiz-date-pill';
      dateEl.textContent = pkg.createdAt ? 'Dibuat ' + formatCreatedAt(pkg.createdAt) : '';
      dateEl.hidden = !pkg.createdAt;

      topEl.appendChild(codeEl);
      topEl.appendChild(countEl);
      topEl.appendChild(dateEl);

      nameEl = doc.createElement('span');
      nameEl.className = 'subject-name';
      nameEl.textContent = pkg.name;

      metaEl = doc.createElement('span');
      metaEl.className = 'subject-meta';
      metaEl.textContent = pkg.description;

      infoEl.appendChild(topEl);
      infoEl.appendChild(nameEl);
      infoEl.appendChild(metaEl);
      card.appendChild(iconEl);
      card.appendChild(infoEl);
      els.quizGrid.appendChild(card);
    }
  }

  function renderSubjects() {
    var catalog = getSubjectCatalog();
    var packages = getPackagesForLevel(state.selectedLevel);
    var groups = {};
    var order = [];
    var totalQuestions = 0;
    var i, pkg, subjectId, subjDef, btn, iconEl, infoEl, nameEl, metaEl, isSelected;

    els.subjectGrid.innerHTML = '';

    for (i = 0; i < packages.length; i++) {
      pkg = packages[i];
      subjectId = pkg.subject || 'semua';
      totalQuestions += pkg.questionCount || 0;
      if (!groups[subjectId]) {
        groups[subjectId] = {
          id: subjectId,
          count: 0,
          questions: 0,
          icon: (catalog[subjectId] && catalog[subjectId].icon) || pkg.icon || '📚',
          name: formatSubjectLabel(subjectId, catalog)
        };
        order.push(subjectId);
      }
      groups[subjectId].count += 1;
      groups[subjectId].questions += pkg.questionCount || 0;
    }

    els.totalAvailableBadge.textContent = totalQuestions
      ? order.length + ' mata pelajaran • ' + totalQuestions + ' soal'
      : 'Belum ada paket latihan';

    if (order.length === 0) {
      state.selectedSubject = null;
      els.emptySubjectsMsg.hidden = false;
      renderQuizList();
      return;
    }

    els.emptySubjectsMsg.hidden = true;
    if (!state.selectedSubject || !groups[state.selectedSubject]) {
      state.selectedSubject = order[0];
    }

    for (i = 0; i < order.length; i++) {
      subjDef = groups[order[i]];
      isSelected = subjDef.id === state.selectedSubject;

      btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'subject-card' + (isSelected ? ' is-selected' : '');
      btn.setAttribute('data-subject', subjDef.id);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

      iconEl = doc.createElement('span');
      iconEl.className = 'subject-icon';
      iconEl.setAttribute('aria-hidden', 'true');
      iconEl.textContent = subjDef.icon;

      infoEl = doc.createElement('span');
      infoEl.className = 'subject-info';

      nameEl = doc.createElement('span');
      nameEl.className = 'subject-name';
      nameEl.textContent = subjDef.name;

      metaEl = doc.createElement('span');
      metaEl.className = 'subject-meta';
      metaEl.textContent = subjDef.count + ' nama soal • ' + subjDef.questions + ' soal';

      infoEl.appendChild(nameEl);
      infoEl.appendChild(metaEl);
      btn.appendChild(iconEl);
      btn.appendChild(infoEl);

      (function (chosenId) {
        btn.addEventListener('click', function () {
          state.selectedSubject = chosenId;
          renderSubjects();
        });
      })(subjDef.id);

      els.subjectGrid.appendChild(btn);
    }

    renderQuizList();
  }

  function loadHistory() {
    var raw = safeGetItem(VISIT_HISTORY_KEY);
    if (!raw) {
      return [];
    }
    try {
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      var now = Date.now();
      var cutoff = getOneMonthAgo(new Date(now));
      var history = [];
      var i, record, date;
      for (i = 0; i < parsed.length; i++) {
        record = parsed[i];
        date = record && Date.parse(record.visitedAt);
        if (record && Number.isInteger(record.correct) && Number.isInteger(record.total) &&
            record.correct >= 0 && record.correct <= record.total && record.total > 0 &&
            !isNaN(date) && date >= cutoff && date <= now) {
          history.push(record);
        }
      }
      if (history.length !== parsed.length) {
        safeSetItem(VISIT_HISTORY_KEY, JSON.stringify(history));
      }
      return history;
    } catch (e) {
      return [];
    }
  }

  function renderHistory() {
    var history = loadHistory();
    var attempts = history.length;
    var totalPct = 0;
    var bestPct = 0;
    var i, item, percent, date, li, leftDiv, titleSpan, metaSpan, scoreSpan;

    for (i = 0; i < attempts; i++) {
      percent = Math.round(history[i].correct / history[i].total * 100);
      totalPct += percent;
      if (percent > bestPct) {
        bestPct = percent;
      }
    }

    els.statAttempts.textContent = String(attempts);
    els.statAvg.textContent = attempts ? Math.round(totalPct / attempts) + '%' : '0%';
    els.statBest.textContent = bestPct + '%';
    els.clearHistoryBtn.hidden = attempts === 0;

    els.historyList.innerHTML = '';
    if (attempts === 0) {
      li = doc.createElement('li');
      li.className = 'empty-history';
      li.textContent = 'Belum ada riwayat latihan. Yuk mulai latihan pertamamu!';
      els.historyList.appendChild(li);
      return;
    }

    for (i = 0; i < history.length; i++) {
      item = history[i];
      li = doc.createElement('li');
      li.className = 'history-item';

      leftDiv = doc.createElement('div');
      titleSpan = doc.createElement('strong');
      titleSpan.textContent = item.title || 'Latihan soal';

      metaSpan = doc.createElement('span');
      metaSpan.className = 'history-item-meta';
      date = new Date(item.visitedAt);
      percent = Math.round(item.correct / item.total * 100);
      metaSpan.textContent = date.toLocaleDateString('id-ID') + ' • ' + item.correct + '/' + item.total +
        ' benar • ' + formatDuration(item.duration || 0);

      leftDiv.appendChild(titleSpan);
      leftDiv.appendChild(metaSpan);

      scoreSpan = doc.createElement('span');
      scoreSpan.className = 'history-score';
      scoreSpan.textContent = percent + '%';

      li.appendChild(leftDiv);
      li.appendChild(scoreSpan);
      els.historyList.appendChild(li);
    }
  }

  function bindEvents() {
    var i, button;

    els.themeToggle.addEventListener('click', toggleTheme);

    for (i = 0; i < els.levelButtons.length; i++) {
      button = els.levelButtons[i];
      (function (levelButton) {
        levelButton.addEventListener('click', function () {
          var j;
          for (j = 0; j < els.levelButtons.length; j++) {
            els.levelButtons[j].classList.remove('is-active');
            els.levelButtons[j].setAttribute('aria-pressed', 'false');
          }
          levelButton.classList.add('is-active');
          levelButton.setAttribute('aria-pressed', 'true');
          state.selectedLevel = levelButton.getAttribute('data-level');
          state.selectedSubject = null;
          renderSubjects();
        });
      })(button);
    }

    els.clearHistoryBtn.addEventListener('click', function () {
      safeRemoveItem(VISIT_HISTORY_KEY);
      renderHistory();
    });
  }

  function init() {
    initTheme();
    renderSubjects();
    renderHistory();
    bindEvents();
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window, document);
