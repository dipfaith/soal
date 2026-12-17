(function (global, doc) {
  'use strict';

  var list = doc.getElementById('visit-list');
  var clearButton = doc.getElementById('clear-visits-btn');
  var storageNotice = doc.getElementById('storage-notice');

  function formatDate(value) {
    var date = new Date(value);
    return isNaN(date.getTime()) ? 'Waktu tidak diketahui' : date.toLocaleString('id-ID');
  }

  function renderHistory() {
    var history = global.SOAL_VISIT_HISTORY.getAll();
    var i, record, item, details, title, pageLabel, score, timestamp;

    list.innerHTML = '';
    if (history === null) {
      clearButton.hidden = true;
      storageNotice.hidden = false;
      return;
    }

    storageNotice.hidden = true;
    clearButton.hidden = history.length === 0;
    if (history.length === 0) {
      item = doc.createElement('li');
      item.className = 'empty-history';
      item.textContent = 'Belum ada halaman latihan yang dikunjungi.';
      list.appendChild(item);
      return;
    }

    for (i = 0; i < history.length; i++) {
      record = history[i];
      item = doc.createElement('li');
      item.className = 'visit-history-item';

      details = doc.createElement('div');
      details.className = 'visit-history-details';

      title = doc.createElement('strong');
      title.textContent = record.title || 'Halaman latihan';
      pageLabel = doc.createElement('span');
      pageLabel.className = 'history-item-meta';
      pageLabel.textContent = 'Halaman dikunjungi';
      details.appendChild(title);
      details.appendChild(pageLabel);

      score = doc.createElement('span');
      score.className = 'visit-history-score';
      score.textContent = Number.isInteger(record.correct) && Number.isInteger(record.total)
        ? record.correct + ' / ' + record.total + ' benar'
        : 'Belum diperiksa';

      timestamp = doc.createElement('time');
      timestamp.className = 'visit-history-time';
      timestamp.dateTime = record.visitedAt || '';
      timestamp.textContent = formatDate(record.visitedAt);

      item.appendChild(details);
      item.appendChild(score);
      item.appendChild(timestamp);
      list.appendChild(item);
    }
  }

  clearButton.addEventListener('click', function () {
    if (global.SOAL_VISIT_HISTORY.clear()) {
      renderHistory();
    } else {
      storageNotice.hidden = false;
    }
  });

  renderHistory();
})(window, document);
