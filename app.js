/* Logika Kuis Interaktif SD-SMP (Cross-Platform Browser Compatible) */
(function (global, doc) {
  'use strict';

  var STORAGE_HISTORY_KEY = 'soal_sd_smp_history_v1';
  var STORAGE_THEME_KEY = 'soal_sd_smp_theme_v1';
  var OPTION_LETTERS = ['A', 'B', 'C', 'D'];
  var memoryFallbackStorage = {};

  var bank = global.SOAL_BANK || { subjects: [], questions: [] };

  // Safe localStorage wrapper (handles Safari Private Mode / restricted WebViews / file://)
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

  var state = {
    selectedLevel: 'ALL',
    selectedSubject: 'ALL',
    quizQuestions: [],
    currentIndex: 0,
    answers: [],
    score: 0,
    hasAnsweredCurrent: false,
    timerEnabled: true,
    timerIntervalId: null,
    quizStartTime: 0,
    elapsedSeconds: 0,
    reviewFilter: 'ALL'
  };

  // DOM References
  var els = {
    themeToggle: doc.getElementById('theme-toggle'),
    themeIcon: doc.getElementById('theme-icon'),
    themeLabel: doc.getElementById('theme-label'),
    homeView: doc.getElementById('home-view'),
    quizView: doc.getElementById('quiz-view'),
    resultView: doc.getElementById('result-view'),
    levelButtons: doc.querySelectorAll('.level-filter .filter-btn'),
    subjectSection: doc.querySelector('.section-block[aria-labelledby="subject-heading"]'),
    subjectGrid: doc.getElementById('subject-grid'),
    totalAvailableBadge: doc.getElementById('total-available-badge'),
    questionCountSelect: doc.getElementById('question-count'),
    shuffleToggle: doc.getElementById('shuffle-toggle'),
    timerToggle: doc.getElementById('timer-toggle'),
    selectedSummary: doc.getElementById('selected-summary'),
    startQuizBtn: doc.getElementById('start-quiz-btn'),
    statAttempts: doc.getElementById('stat-attempts'),
    statAvg: doc.getElementById('stat-avg'),
    statBest: doc.getElementById('stat-best'),
    historyList: doc.getElementById('history-list'),
    clearHistoryBtn: doc.getElementById('clear-history-btn'),
    exitQuizBtn: doc.getElementById('exit-quiz-btn'),
    quizSubjectLabel: doc.getElementById('quiz-subject-label'),
    quizGradeLabel: doc.getElementById('quiz-grade-label'),
    quizTimerBox: doc.getElementById('quiz-timer-box'),
    quizTimer: doc.getElementById('quiz-timer'),
    progressText: doc.getElementById('progress-text'),
    scoreLiveText: doc.getElementById('score-live-text'),
    progressBarTrack: doc.getElementById('progress-bar-track'),
    progressFill: doc.getElementById('progress-fill'),
    questionTopicBadge: doc.getElementById('question-topic-badge'),
    questionText: doc.getElementById('question-text'),
    optionsContainer: doc.getElementById('options-container'),
    feedbackBox: doc.getElementById('feedback-box'),
    feedbackTitle: doc.getElementById('feedback-title'),
    feedbackExplanation: doc.getElementById('feedback-explanation'),
    nextQuestionBtn: doc.getElementById('next-question-btn'),
    scoreRing: doc.getElementById('score-ring'),
    resultPercent: doc.getElementById('result-percent'),
    resultHeading: doc.getElementById('result-heading'),
    resultMessage: doc.getElementById('result-message'),
    resultCorrect: doc.getElementById('result-correct'),
    resultWrong: doc.getElementById('result-wrong'),
    resultTime: doc.getElementById('result-time'),
    retryQuizBtn: doc.getElementById('retry-quiz-btn'),
    backHomeBtn: doc.getElementById('back-home-btn'),
    reviewFilters: doc.querySelectorAll('.review-filters .filter-btn'),
    reviewList: doc.getElementById('review-list')
  };

  function formatDuration(totalSec) {
    var mins = Math.floor(totalSec / 60);
    var secs = totalSec % 60;
    return (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  function shuffleArray(list) {
    var arr = list.slice();
    var i, j, temp;
    for (i = arr.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }

  function getSubjectName(subjectId) {
    var i;
    for (i = 0; i < bank.subjects.length; i++) {
      if (bank.subjects[i].id === subjectId) {
        return bank.subjects[i].name;
      }
    }
    return subjectId;
  }

  function getSelectedGrade(level) {
    var match = /^(sd|smp)-(\d)$/.exec(level);
    return match ? { level: match[1].toUpperCase(), grade: match[2] } : null;
  }

  function questionMatchesLevel(question, level) {
    var selectedGrade = getSelectedGrade(level);
    if (level === 'ALL') {
      return true;
    }
    if (selectedGrade) {
      return question.level === selectedGrade.level &&
        new RegExp('\\b' + selectedGrade.grade + '\\b').test(question.grade);
    }
    return question.level === level;
  }

  function getFilteredQuestions(level, subject) {
    var result = [];
    var i, q;
    for (i = 0; i < bank.questions.length; i++) {
      q = bank.questions[i];
      if (!questionMatchesLevel(q, level)) {
        continue;
      }
      if (subject !== 'ALL' && q.subject !== subject) {
        continue;
      }
      result.push(q);
    }
    return result;
  }

  // Theme Handling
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

  // View Switching
  function showView(viewName) {
    els.homeView.hidden = viewName !== 'home';
    els.quizView.hidden = viewName !== 'quiz';
    els.resultView.hidden = viewName !== 'result';
    try {
      global.scrollTo(0, 0);
    } catch (e) {
      // Abaikan
    }
  }

  // Render Subjects & Selection Summary
  function renderSubjects() {
    els.subjectGrid.innerHTML = '';
    var i, j, linkedSubj, subj, count, card, iconEl, infoEl, nameEl, metaEl, isLink;

    for (i = 0; i < bank.subjects.length; i++) {
      subj = bank.subjects[i];
      isLink = Boolean(subj.href);
      if (isLink && state.selectedLevel !== subj.level) {
        continue;
      }
      if (isLink && subj.subject &&
          state.selectedSubject !== 'ALL' &&
          state.selectedSubject !== subj.subject) {
        continue;
      }
      if (!isLink && state.selectedLevel === 'masuk-sma') {
        continue;
      }
      if (isLink) {
        count = subj.questionCount;
      } else {
        count = getFilteredQuestions(state.selectedLevel, subj.id).length;
        for (j = 0; j < bank.subjects.length; j++) {
          linkedSubj = bank.subjects[j];
          if (linkedSubj.href &&
              linkedSubj.level === state.selectedLevel &&
              linkedSubj.subject === subj.id) {
            count += linkedSubj.questionCount || 0;
          }
        }
      }
      if (count === 0) {
        continue;
      }

      card = doc.createElement(isLink ? 'a' : 'button');
      if (isLink) {
        card.href = subj.href;
        card.className = 'subject-card subject-card-link';
      } else {
        card.type = 'button';
        card.className = 'subject-card' + (state.selectedSubject === subj.id ? ' is-selected' : '');
        card.setAttribute('data-subject', subj.id);
        card.setAttribute('aria-pressed', state.selectedSubject === subj.id ? 'true' : 'false');
      }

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
      metaEl.textContent = count + ' soal • ' + subj.description;

      infoEl.appendChild(nameEl);
      infoEl.appendChild(metaEl);
      card.appendChild(iconEl);
      card.appendChild(infoEl);

      if (!isLink) {
        (function (subjectId) {
          card.addEventListener('click', function () {
            state.selectedSubject = subjectId;
            renderSubjects();
            updateHomeSummary();
          });
        })(subj.id);
      }

      els.subjectGrid.appendChild(card);
    }

    els.subjectSection.hidden = els.subjectGrid.childElementCount === 0;
  }

  function updateHomeSummary() {
    var available = getFilteredQuestions(state.selectedLevel, state.selectedSubject).length;
    var selectedGrade = getSelectedGrade(state.selectedLevel);
    var isExternalLevel = state.selectedLevel === 'masuk-sma';
    var levelText = isExternalLevel
      ? 'Masuk SMA'
      : state.selectedLevel === 'ALL'
      ? 'Semua Jenjang (SD & SMP)'
      : selectedGrade
        ? selectedGrade.level + ' Kelas ' + selectedGrade.grade
        : 'Jenjang ' + state.selectedLevel;
    var subjectText = isExternalLevel ? 'Mamikos' : getSubjectName(state.selectedSubject);

    els.totalAvailableBadge.textContent = isExternalLevel
      ? 'Latihan eksternal tersedia'
      : available + ' soal tersedia';
    els.selectedSummary.innerHTML = '';
    els.selectedSummary.appendChild(doc.createTextNode('Dipilih: '));

    var strongEl = doc.createElement('strong');
    strongEl.textContent = isExternalLevel
      ? levelText + ' • ' + subjectText
      : levelText + ' • ' + subjectText + ' (' + available + ' soal)';
    els.selectedSummary.appendChild(strongEl);

    els.startQuizBtn.disabled = available === 0 || isExternalLevel;
  }

  // History Management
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

  function saveHistoryEntry(entry) {
    var history = loadHistory();
    history.unshift(entry);
    if (history.length > 10) {
      history = history.slice(0, 10);
    }
    safeSetItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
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
      metaSpan.textContent = item.date + ' • ' + item.correct + '/' + item.total + ' benar • ' + formatDuration(item.duration);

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


  // Timer Engine (menggunakan Date.now agar akurat meski tab mobile sempat sleep)
  function stopTimer() {
    if (state.timerIntervalId !== null) {
      global.clearInterval(state.timerIntervalId);
      state.timerIntervalId = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.quizStartTime = Date.now();
    state.elapsedSeconds = 0;
    els.quizTimer.textContent = '00:00';
    els.quizTimerBox.hidden = !state.timerEnabled;

    if (!state.timerEnabled) {
      return;
    }

    state.timerIntervalId = global.setInterval(function () {
      state.elapsedSeconds = Math.floor((Date.now() - state.quizStartTime) / 1000);
      els.quizTimer.textContent = formatDuration(state.elapsedSeconds);
    }, 500);
  }

  // Quiz Lifecycle
  function startQuiz(customQuestions) {
    var pool;
    if (customQuestions && customQuestions.length) {
      pool = customQuestions.slice();
    } else {
      pool = getFilteredQuestions(state.selectedLevel, state.selectedSubject);
      if (!pool.length) {
        return;
      }
      if (els.shuffleToggle.checked) {
        pool = shuffleArray(pool);
      }
      var countVal = els.questionCountSelect.value;
      if (countVal !== 'ALL') {
        var limit = parseInt(countVal, 10);
        if (!isNaN(limit) && limit > 0) {
          pool = pool.slice(0, limit);
        }
      }
    }

    state.quizQuestions = pool;
    state.currentIndex = 0;
    state.answers = [];
    state.score = 0;
    state.hasAnsweredCurrent = false;
    state.timerEnabled = els.timerToggle.checked;

    els.quizSubjectLabel.textContent = getSubjectName(state.selectedSubject);
    els.quizGradeLabel.textContent = state.selectedLevel === 'ALL' ? 'SD & SMP' : state.selectedLevel;

    showView('quiz');
    startTimer();
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    var total = state.quizQuestions.length;
    var q = state.quizQuestions[state.currentIndex];
    var progressPct = Math.round(((state.currentIndex + 1) / total) * 100);
    var i, btn, keySpan, textSpan;

    state.hasAnsweredCurrent = false;
    els.progressText.textContent = 'Soal ' + (state.currentIndex + 1) + ' dari ' + total;
    els.scoreLiveText.textContent = 'Benar: ' + state.score;
    els.progressFill.style.width = progressPct + '%';
    els.progressBarTrack.setAttribute('aria-valuenow', String(progressPct));

    els.questionTopicBadge.textContent = getSubjectName(q.subject) + ' • ' + q.grade;
    els.questionText.textContent = q.question;

    els.feedbackBox.hidden = true;
    els.feedbackBox.className = 'feedback-box';
    els.nextQuestionBtn.disabled = true;
    els.nextQuestionBtn.textContent =
      state.currentIndex === total - 1 ? 'Lihat Hasil Akhir →' : 'Soal Berikutnya →';

    els.optionsContainer.innerHTML = '';
    for (i = 0; i < q.options.length; i++) {
      btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.setAttribute('data-index', String(i));

      keySpan = doc.createElement('span');
      keySpan.className = 'option-key';
      keySpan.textContent = OPTION_LETTERS[i];

      textSpan = doc.createElement('span');
      textSpan.className = 'option-text';
      textSpan.textContent = q.options[i];

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      (function (chosenIndex) {
        btn.addEventListener('click', function () {
          handleAnswerSelection(chosenIndex);
        });
      })(i);

      els.optionsContainer.appendChild(btn);
    }
  }

  function handleAnswerSelection(chosenIndex) {
    if (state.hasAnsweredCurrent) {
      return;
    }
    state.hasAnsweredCurrent = true;

    var q = state.quizQuestions[state.currentIndex];
    var isCorrect = chosenIndex === q.answerIndex;
    if (isCorrect) {
      state.score += 1;
    }

    state.answers.push({
      question: q,
      chosenIndex: chosenIndex,
      isCorrect: isCorrect
    });

    var buttons = els.optionsContainer.querySelectorAll('.option-btn');
    var i, btn;
    for (i = 0; i < buttons.length; i++) {
      btn = buttons[i];
      btn.disabled = true;
      if (i === q.answerIndex) {
        btn.classList.add('is-correct');
      } else if (i === chosenIndex && !isCorrect) {
        btn.classList.add('is-wrong');
      }
    }

    els.scoreLiveText.textContent = 'Benar: ' + state.score;
    els.feedbackBox.hidden = false;
    els.feedbackBox.className = 'feedback-box ' + (isCorrect ? 'is-correct' : 'is-wrong');
    els.feedbackTitle.textContent = isCorrect
      ? '✔ Jawaban Benar!'
      : '✖ Kurang Tepat. Jawaban benar: ' + OPTION_LETTERS[q.answerIndex];
    els.feedbackExplanation.textContent = q.explanation;

    els.nextQuestionBtn.disabled = false;
  }

  function goToNextQuestion() {
    if (!state.hasAnsweredCurrent) {
      return;
    }
    if (state.currentIndex < state.quizQuestions.length - 1) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    stopTimer();
    var total = state.quizQuestions.length;
    var correct = state.score;
    var wrong = total - correct;
    var percent = Math.round((correct / total) * 100);
    var duration = state.elapsedSeconds;

    els.resultPercent.textContent = percent + '%';
    els.resultCorrect.textContent = String(correct);
    els.resultWrong.textContent = String(wrong);
    els.resultTime.textContent = formatDuration(duration);

    els.scoreRing.classList.remove('is-high', 'is-low');
    if (percent >= 80) {
      els.scoreRing.classList.add('is-high');
      els.resultHeading.textContent = 'Luar Biasa! 🌟';
      els.resultMessage.textContent = 'Pemahamanmu sangat hebat! Pertahankan prestasimu.';
    } else if (percent >= 60) {
      els.resultHeading.textContent = 'Bagus Sekali! 👍';
      els.resultMessage.textContent = 'Hasil yang baik. Pelajari lagi soal yang salah agar semakin mahir.';
    } else {
      els.scoreRing.classList.add('is-low');
      els.resultHeading.textContent = 'Semangat Berlatih! 💪';
      els.resultMessage.textContent = 'Jangan menyerah. Baca pembahasan di bawah dan coba ulangi paket ini.';
    }

    var now = new Date();
    var dateString = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short'
    });

    saveHistoryEntry({
      date: dateString,
      label: (state.selectedLevel === 'ALL' ? 'SD & SMP' : state.selectedLevel) + ' • ' + getSubjectName(state.selectedSubject),
      correct: correct,
      total: total,
      percent: percent,
      duration: duration
    });

    renderHistory();
    state.reviewFilter = 'ALL';
    updateReviewFilterButtons();
    renderReviewList();
    showView('result');
  }

  function updateReviewFilterButtons() {
    var i, btn;
    for (i = 0; i < els.reviewFilters.length; i++) {
      btn = els.reviewFilters[i];
      if (btn.getAttribute('data-review-filter') === state.reviewFilter) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    }
  }

  function renderReviewList() {
    els.reviewList.innerHTML = '';
    var i, item, q, wrap, header, numSpan, tagSpan, qText, answersDiv, userA, corrA, expP;
    var displayedCount = 0;

    for (i = 0; i < state.answers.length; i++) {
      item = state.answers[i];
      if (state.reviewFilter === 'WRONG' && item.isCorrect) {
        continue;
      }
      displayedCount += 1;
      q = item.question;

      wrap = doc.createElement('article');
      wrap.className = 'review-item ' + (item.isCorrect ? 'is-correct' : 'is-wrong');

      header = doc.createElement('div');
      header.className = 'section-header';

      numSpan = doc.createElement('strong');
      numSpan.textContent = 'Soal ' + (i + 1) + ' (' + (item.isCorrect ? 'Benar ✔' : 'Salah ✖') + ')';

      tagSpan = doc.createElement('span');
      tagSpan.className = 'topic-badge';
      tagSpan.textContent = getSubjectName(q.subject) + ' • ' + q.grade;

      header.appendChild(numSpan);
      header.appendChild(tagSpan);

      qText = doc.createElement('p');
      qText.className = 'review-q';
      qText.textContent = q.question;

      answersDiv = doc.createElement('div');
      answersDiv.className = 'review-answers';

      userA = doc.createElement('div');
      userA.innerHTML = 'Jawabanmu: <strong>' + OPTION_LETTERS[item.chosenIndex] + '. ' + q.options[item.chosenIndex] + '</strong>';

      corrA = doc.createElement('div');
      corrA.innerHTML = 'Kunci Jawaban: <strong style="color:var(--success);">' + OPTION_LETTERS[q.answerIndex] + '. ' + q.options[q.answerIndex] + '</strong>';

      answersDiv.appendChild(userA);
      answersDiv.appendChild(corrA);

      expP = doc.createElement('p');
      expP.className = 'review-explanation';
      expP.textContent = '💡 Pembahasan: ' + q.explanation;

      wrap.appendChild(header);
      wrap.appendChild(qText);
      wrap.appendChild(answersDiv);
      wrap.appendChild(expP);

      els.reviewList.appendChild(wrap);
    }

    if (displayedCount === 0) {
      var emptyDiv = doc.createElement('div');
      emptyDiv.className = 'empty-history';
      emptyDiv.textContent = state.reviewFilter === 'WRONG'
        ? 'Selamat! Tidak ada jawaban yang salah pada paket latihan ini 🎉'
        : 'Tidak ada data ulasan.';
      els.reviewList.appendChild(emptyDiv);
    }
  }

  // Keyboard Shortcuts (Cross-platform desktop / laptop accessibility)
  function handleKeyDown(evt) {
    if (!els.quizView.hidden) {
      var key = evt.key ? evt.key.toUpperCase() : '';
      if (key === 'A' || key === '1') {
        handleAnswerSelection(0);
      } else if (key === 'B' || key === '2') {
        handleAnswerSelection(1);
      } else if (key === 'C' || key === '3') {
        handleAnswerSelection(2);
      } else if (key === 'D' || key === '4') {
        handleAnswerSelection(3);
      } else if (key === 'ENTER') {
        if (!els.nextQuestionBtn.disabled) {
          goToNextQuestion();
        }
      }
    }
  }

  // Event Listeners Binding
  function bindEvents() {
    var i, btn;

    els.themeToggle.addEventListener('click', toggleTheme);

    for (i = 0; i < els.levelButtons.length; i++) {
      btn = els.levelButtons[i];
      (function (button) {
        button.addEventListener('click', function () {
          var j;
          for (j = 0; j < els.levelButtons.length; j++) {
            els.levelButtons[j].classList.remove('is-active');
            els.levelButtons[j].setAttribute('aria-pressed', 'false');
          }
          button.classList.add('is-active');
          button.setAttribute('aria-pressed', 'true');
          state.selectedLevel = button.getAttribute('data-level');
          if (state.selectedLevel !== 'masuk-sma' &&
              getFilteredQuestions(state.selectedLevel, state.selectedSubject).length === 0) {
            state.selectedSubject = 'ALL';
          }
          renderSubjects();
          updateHomeSummary();
        });
      })(btn);
    }

    els.startQuizBtn.addEventListener('click', function () {
      startQuiz();
    });

    els.exitQuizBtn.addEventListener('click', function () {
      stopTimer();
      showView('home');
    });

    els.nextQuestionBtn.addEventListener('click', goToNextQuestion);

    els.retryQuizBtn.addEventListener('click', function () {
      var prevQuestions = state.quizQuestions.slice();
      startQuiz(prevQuestions);
    });

    els.backHomeBtn.addEventListener('click', function () {
      showView('home');
    });

    els.clearHistoryBtn.addEventListener('click', function () {
      safeRemoveItem(STORAGE_HISTORY_KEY);
      renderHistory();
    });

    for (i = 0; i < els.reviewFilters.length; i++) {
      btn = els.reviewFilters[i];
      (function (button) {
        button.addEventListener('click', function () {
          state.reviewFilter = button.getAttribute('data-review-filter');
          updateReviewFilterButtons();
          renderReviewList();
        });
      })(btn);
    }

    doc.addEventListener('keydown', handleKeyDown);
  }

  // App Initialization
  function init() {
    initTheme();
    renderSubjects();
    updateHomeSummary();
    renderHistory();
    bindEvents();
    showView('home');
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window, document);



