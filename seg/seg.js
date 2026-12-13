/* LG유플러스 도매·판매점 SEG 공략 웹앱 — 화면 로직
   데이터는 data.js의 SegData 인터페이스만 사용한다(피클 교체 지점). */
(function () {
  'use strict';

  /* 인증 인터페이스 — 프로토타입 구현.
     정식 버전에서는 피클이 서버 인증(공통 계정 → 점주별 발급)으로 교체한다.
     비밀번호를 코드에 넣지 않는다. */
  var SegAuth = {
    login: function (id, pw) {
      if (!id || !pw) return Promise.reject(new Error('아이디와 비밀번호를 입력해 주세요.'));
      return Promise.resolve({ accountId: id, mode: 'prototype' });
    },
    demo: function () { return Promise.resolve({ accountId: 'demo', mode: 'demo' }); }
  };

  var state = {
    radius: 1000,
    category: '',
    businesses: [],      // 현재 반경 내 전체
    statuses: {},        // bizId -> {status, memo}
    boardKind: '',
    posts: [],
    sheetBiz: null,
    sheetStatus: 'none'
  };

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var catOf = function (key) {
    return SegData.CATEGORIES.filter(function (c) { return c.key === key; })[0] || { label: key, color: '#999' };
  };
  var statusOf = function (bizId) {
    var s = state.statuses[bizId];
    return s ? s.status : 'none';
  };
  var statusLabel = function (key) {
    var s = SegData.STATUSES.filter(function (x) { return x.key === key; })[0];
    return s ? s.label : key;
  };
  var fmtDist = function (m) { return m < 1000 ? m + 'm' : (m / 1000).toFixed(1) + 'km'; };

  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  /* ---------- 로그인 게이트 ---------- */
  function enterApp() {
    $('loginGate').hidden = true;
    $('app').hidden = false;
    initApp();
  }
  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = $('loginId').value.trim();
    var pw = $('loginPw').value;
    SegAuth.login(id, pw).then(enterApp).catch(function (err) {
      var el = $('loginError');
      el.textContent = err.message;
      el.hidden = false;
    });
  });
  $('demoBtn').addEventListener('click', function () { SegAuth.demo().then(enterApp); });
  $('logoutBtn').addEventListener('click', function () {
    $('app').hidden = true;
    $('loginGate').hidden = false;
    $('loginPw').value = '';
  });
  $('themeBtn').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('lgu2mode.theme', next); } catch (e) {}
  });

  /* ---------- 탭 전환 ---------- */
  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      ['viewDash', 'viewStatus', 'viewBoard'].forEach(function (id) {
        $(id).hidden = id !== tab.dataset.view;
      });
      if (tab.dataset.view === 'viewStatus') renderStatusView();
      window.scrollTo(0, 0);
    });
  });

  /* ---------- 대시보드 ---------- */
  document.querySelectorAll('.radius-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.radius-btn').forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      state.radius = Number(btn.dataset.radius);
      loadBusinesses();
    });
  });

  function renderCategoryFilter() {
    var box = $('categoryFilter');
    var html = '<button type="button" class="chip' + (state.category === '' ? ' is-on' : '') + '" data-cat="">전체</button>';
    SegData.CATEGORIES.forEach(function (c) {
      html += '<button type="button" class="chip' + (state.category === c.key ? ' is-on' : '') +
        '" data-cat="' + c.key + '">' + esc(c.label) + '</button>';
    });
    box.innerHTML = html;
    box.querySelectorAll('.chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.category = chip.dataset.cat;
        renderCategoryFilter();
        renderBizList();
        renderMap();
      });
    });
  }

  function renderSummary() {
    var counts = SegData._countByCategory(state.businesses);
    $('summaryCards').innerHTML = SegData.CATEGORIES.map(function (c) {
      return '<div class="summary-card"><div class="num">' + counts[c.key] + '</div>' +
        '<div class="lbl"><span class="dot" style="background:' + c.color + '"></span>' + esc(c.label) + '</div></div>';
    }).join('');
  }

  function visibleBusinesses() {
    return SegData._filter(state.businesses, state.radius, state.category || null);
  }

  function bizItemHtml(b) {
    var c = catOf(b.category);
    var st = statusOf(b.id);
    var memo = state.statuses[b.id] && state.statuses[b.id].memo;
    return '<li><button type="button" class="biz-item" data-biz="' + b.id + '">' +
      '<span class="biz-dot" style="background:' + c.color + '"></span>' +
      '<span class="biz-main"><span class="biz-name">' + esc(b.name) + '</span>' +
      '<span class="biz-meta" style="display:block">' + esc(c.label) + ' · ' + fmtDist(b.distanceM) +
      (memo ? ' · ' + esc(memo) : '') + '</span></span>' +
      '<span class="status-pill ' + st + '">' + esc(statusLabel(st)) + '</span>' +
      '</button></li>';
  }

  function bindBizItems(container) {
    container.querySelectorAll('[data-biz]').forEach(function (el) {
      el.addEventListener('click', function () { openSheet(el.dataset.biz); });
    });
  }

  function renderBizList() {
    var list = visibleBusinesses();
    $('bizList').innerHTML = list.map(bizItemHtml).join('');
    $('bizEmpty').hidden = list.length > 0;
    bindBizItems($('bizList'));
  }

  /* 지도: 내장 SVG. 실연동 시 피클이 카카오 지도로 교체할 자리다. */
  function renderMap() {
    var list = visibleBusinesses();
    var R = state.radius;
    var size = 360, cx = size / 2, cy = size / 2;
    var scale = (size / 2 - 18) / R;
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="판매점 반경 ' + fmtDist(R) + ' 업체 지도">');
    parts.push('<rect width="' + size + '" height="' + size + '" fill="var(--map-bg)"/>');
    for (var i = 1; i <= 3; i++) {
      var rr = (R * i / 3) * scale;
      parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rr.toFixed(1) +
        '" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/>');
    }
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (R * scale).toFixed(1) +
      '" fill="rgba(230,0,126,.05)" stroke="#e6007e" stroke-opacity=".45"/>');
    parts.push('<line x1="0" y1="' + cy + '" x2="' + size + '" y2="' + cy + '" stroke="var(--map-road)" stroke-width="14"/>');
    parts.push('<line x1="' + cx + '" y1="0" x2="' + cx + '" y2="' + size + '" stroke="var(--map-road)" stroke-width="14"/>');
    list.forEach(function (b) {
      var x = cx + b.dx * scale, y = cy - b.dy * scale;
      var c = catOf(b.category);
      var st = statusOf(b.id);
      parts.push('<g class="pin" data-biz="' + b.id + '" tabindex="0" role="button" aria-label="' + esc(b.name) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="15" fill="transparent"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (st === 'open' ? 8 : 6.5) +
        '" fill="' + c.color + '" stroke="var(--map-halo)" stroke-width="2.2"/>' +
        (st !== 'none'
          ? '<text x="' + x.toFixed(1) + '" y="' + (y - 11).toFixed(1) + '" font-size="9.5" font-weight="800" text-anchor="middle" fill="var(--map-label)" stroke="var(--map-halo)" stroke-width="3" paint-order="stroke">' + esc(statusLabel(st)) + '</text>'
          : '') +
        '</g>');
    });
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#e6007e" stroke="var(--map-halo)" stroke-width="3"/>');
    parts.push('<text x="' + cx + '" y="' + (cy + 24) + '" font-size="11" font-weight="900" text-anchor="middle" fill="var(--map-label)" stroke="var(--map-halo)" stroke-width="3.5" paint-order="stroke">우리 판매점</text>');
    parts.push('</svg>');
    $('mapBox').innerHTML = parts.join('');
    $('mapCount').textContent = '반경 ' + fmtDist(R) + ' · ' + list.length + '곳';
    $('mapLegend').innerHTML = SegData.CATEGORIES.map(function (c) {
      return '<span><span class="dot" style="background:' + c.color + '"></span>' + esc(c.label) + '</span>';
    }).join('');
    bindBizItems($('mapBox'));
  }

  function loadBusinesses() {
    SegData.getBusinesses(state.radius).then(function (list) {
      state.businesses = list;
      renderSummary();
      renderMap();
      renderBizList();
    });
  }

  /* ---------- 공략 현황 ---------- */
  function renderStatusView() {
    SegData.getBusinesses(3000).then(function (all) {
      var counts = { none: 0, visit: 0, propose: 0, open: 0 };
      all.forEach(function (b) { counts[statusOf(b.id)]++; });
      $('statusSummary').innerHTML = SegData.STATUSES.map(function (s) {
        return '<div class="summary-card"><div class="num">' + counts[s.key] + '</div>' +
          '<div class="lbl">' + esc(s.label) + '</div></div>';
      }).join('');
      var touched = all.filter(function (b) { return statusOf(b.id) !== 'none'; });
      var rest = all.filter(function (b) { return statusOf(b.id) === 'none'; });
      $('statusList').innerHTML =
        (touched.length ? touched.map(bizItemHtml).join('') : '') +
        rest.map(bizItemHtml).join('');
      bindBizItems($('statusList'));
    });
  }

  /* ---------- 자료실 ---------- */
  document.querySelectorAll('#boardFilter .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('#boardFilter .chip').forEach(function (c) {
        c.classList.toggle('is-on', c === chip);
      });
      state.boardKind = chip.dataset.kind;
      renderBoard();
    });
  });

  function renderBoard() {
    var list = state.posts.filter(function (p) { return !state.boardKind || p.kind === state.boardKind; });
    $('boardList').innerHTML = list.map(function (p) {
      return '<li class="board-item">' +
        '<button type="button" class="board-head" data-post="' + p.id + '" aria-expanded="false">' +
        '<span class="kind-pill ' + p.kind + '">' + (p.kind === 'edu' ? '교육' : '정책') + '</span>' +
        '<span><span class="board-title">' + esc(p.title) + '</span><br>' +
        '<span class="board-date">' + esc(p.date) + '</span></span></button>' +
        '<div class="board-body" hidden>' + esc(p.body) + '</div></li>';
    }).join('');
    $('boardList').querySelectorAll('[data-post]').forEach(function (head) {
      head.addEventListener('click', function () {
        var body = head.parentElement.querySelector('.board-body');
        var open = body.hidden;
        body.hidden = !open;
        head.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ---------- 업체 상세 시트 ---------- */
  function openSheet(bizId) {
    SegData.getBusinesses(3000).then(function (all) {
      var b = all.filter(function (x) { return x.id === bizId; })[0];
      if (!b) return;
      state.sheetBiz = b;
      state.sheetStatus = statusOf(b.id);
      $('sheetName').textContent = b.name;
      $('sheetMeta').textContent = catOf(b.category).label + ' · 판매점에서 ' + fmtDist(b.distanceM) + ' · ' + b.address;
      $('sheetMemo').value = (state.statuses[b.id] && state.statuses[b.id].memo) || '';
      renderSheetStatuses();
      $('sheetBackdrop').hidden = false;
    });
  }
  function renderSheetStatuses() {
    $('sheetStatuses').innerHTML = SegData.STATUSES.map(function (s) {
      return '<button type="button" class="status-btn' + (state.sheetStatus === s.key ? ' is-on' : '') +
        '" data-status="' + s.key + '">' + esc(s.label) + '</button>';
    }).join('');
    $('sheetStatuses').querySelectorAll('[data-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.sheetStatus = btn.dataset.status;
        renderSheetStatuses();
      });
    });
  }
  function closeSheet() { $('sheetBackdrop').hidden = true; state.sheetBiz = null; }
  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetBackdrop').addEventListener('click', function (e) {
    if (e.target === $('sheetBackdrop')) closeSheet();
  });
  $('sheetSave').addEventListener('click', function () {
    if (!state.sheetBiz) return;
    var biz = state.sheetBiz;
    var memo = $('sheetMemo').value.trim();
    SegData.saveStatus(biz.id, state.sheetStatus, memo).then(function () {
      state.statuses[biz.id] = { status: state.sheetStatus, memo: memo };
      closeSheet();
      renderMap();
      renderBizList();
      if (!$('viewStatus').hidden) renderStatusView();
      toast(biz.name + ' · ' + statusLabel(state.sheetStatus) + ' 저장됨');
    });
  });

  /* ---------- 초기화 ---------- */
  var inited = false;
  function initApp() {
    if (inited) return;
    inited = true;
    SegData.getStore().then(function (store) { $('storeName').textContent = store.name; });
    SegData.loadStatuses().then(function (s) {
      state.statuses = s || {};
      renderCategoryFilter();
      loadBusinesses();
    });
    SegData.getBoard().then(function (posts) {
      state.posts = posts;
      renderBoard();
    });
  }
})();
