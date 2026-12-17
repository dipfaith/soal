/* Navigasi paket latihan SD-SMP (Cross-platform browser compatible) */
(function (global, doc) {
  'use strict';

  var STORAGE_HISTORY_KEY = 'soal_sd_smp_history_v1';
  var STORAGE_THEME_KEY = 'soal_sd_smp_theme_v1';
  var memoryFallbackStorage = {};
  var bank = global.SOAL_BANK || { subjects: [] };
  var state = {
    selectedLevel: 'sd-2'
  };

  var els = {
    themeToggle: doc.getElementById('theme-toggle'),
    themeIcon: doc.getElementById('theme-icon'),
    themeLabel: doc.getElementById('theme-label'),
    levelButtons: doc.querySelectorAll('.level-filter .filter-btn'),
    subjectSection: doc.querySelector('.section-block[aria-labelledby="subject-heading"]'),
    subjectGrid: doc.getElementById('subject-grid'),
    totalAvailableBadge: doc.getElementById('total-available-badge'),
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

  function renderSubjects() {
    els.subjectGrid.innerHTML = '';
    var packageCount = 0;
    var i, subj, card, iconEl, infoEl, nameEl, metaEl;

    for (i = 0; i < bank.subjects.length; i++) {
      subj = bank.subjects[i];
      if (!subj.href || subj.level !== state.selectedLevel) {
        continue;
      }

      packageCount += subj.questionCount || 0;
      card = doc.createElement('a');
      card.href = subj.href;
      card.className = 'subject-card subject-card-link';

      iconEl = doc.createElement('span');
      iconEl.className = 'subject-icon';
      iconEl.setAttribute('aria-hidden', 'true');
      iconEl.textContent = subj.icon;

      infoEl = doc.createElement('span');
      infoEl.className = 'subject-info';

      nameEl = doc.createElement('span');
      nameEl.className = 'subject-name';
      nameEl.textContent = subj.name;

      metaEl = doc.createElement('span');
      metaEl.className = 'subject-meta';
      metaEl.textContent = (subj.questionCount || 0) + ' soal • ' + subj.description;

      infoEl.appendChild(nameEl);
      infoEl.appendChild(metaEl);
      card.appendChild(iconEl);
      card.appendChild(infoEl);
      els.subjectGrid.appendChild(card);
    }

    els.subjectSection.hidden = els.subjectGrid.childElementCount === 0;
    els.totalAvailableBadge.textContent = packageCount
      ? packageCount + ' soal dalam paket latihan'
      : 'Belum ada paket latihan';
  }

  function loadHistory() {
    var raw = safeGetItem(STORAGE_HISTORY_KEY);
    if (!raw) {
      return [];
    }
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function renderHistory() {
    var history = loadHistory();
    var attempts = history.length;
    var totalPct = 0;
    var bestPct = 0;
    var i, item, li, leftDiv, titleSpan, metaSpan, scoreSpan;

    for (i = 0; i < attempts; i++) {
      totalPct += history[i].percent;
      if (history[i].percent > bestPct) {
        bestPct = history[i].percent;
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
      titleSpan.textContent = item.label;

      metaSpan = doc.createElement('span');
      metaSpan.className = 'history-item-meta';
      metaSpan.textContent = item.date + ' • ' + item.correct + '/' + item.total +
        ' benar • ' + formatDuration(item.duration);

      leftDiv.appendChild(titleSpan);
      leftDiv.appendChild(metaSpan);

      scoreSpan = doc.createElement('span');
      scoreSpan.className = 'history-score';
      scoreSpan.textContent = item.percent + '%';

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
          renderSubjects();
        });
      })(button);
    }

    els.clearHistoryBtn.addEventListener('click', function () {
      safeRemoveItem(STORAGE_HISTORY_KEY);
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
