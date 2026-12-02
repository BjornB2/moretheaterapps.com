(function () {
  'use strict';

  var grid = document.querySelector('.app-grid');
  if (grid) {
    // Use the space left after the actual header/footer, in CSS pixels.
    function fitGrid() {
      var count = grid.children.length;
      var gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      var width = grid.clientWidth;
      var height = grid.clientHeight;
      var best = { score: -Infinity, columns: 6, rows: 4 };
      for (var columns = 1; columns <= count; columns++) {
        var rows = Math.ceil(count / columns);
        var tileWidth = (width - gap * (columns - 1)) / columns;
        var tileHeight = (height - gap * (rows - 1)) / rows;
        // Largest usable square logo area; discourage unused cells on ties.
        var score = Math.min(tileWidth, tileHeight) - (columns * rows - count) * 0.1;
        if (score > best.score) best = { score: score, columns: columns, rows: rows };
      }
      grid.style.setProperty('--columns', best.columns);
      grid.style.setProperty('--rows', best.rows);
    }
    fitGrid();
    window.addEventListener('resize', fitGrid);
    if (window.ResizeObserver) new ResizeObserver(fitGrid).observe(grid);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', fitGrid);
  }

  var form = document.querySelector('.url-form');
  if (form) {
    var input = document.getElementById('url');
    var error = document.getElementById('url-error');
    function openWebsite(value) {
      value = value.trim();
      try {
        if (!value) throw new Error('empty');
        if (!/^[a-z][a-z\d+.-]*:/i.test(value)) value = 'https://' + value;
        var target = new URL(value);
        if (!/^https?:$/.test(target.protocol) || !target.hostname || target.username || target.password) throw new Error('invalid');
        error.hidden = true;
        input.removeAttribute('aria-invalid');
        window.location.assign('https://www.youtube.com/redirect?q=' + encodeURIComponent(target.href));
      } catch (_) {
        error.textContent = 'Enter a valid website address, such as example.com.';
        error.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
      }
    }
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      openWebsite(input.value);
    });
    input.addEventListener('input', function () {
      error.hidden = true;
      input.removeAttribute('aria-invalid');
    });
    var initial = new URLSearchParams(window.location.search).get('url');
    if (initial) {
      input.value = initial;
      openWebsite(initial);
    }
  }
}());
