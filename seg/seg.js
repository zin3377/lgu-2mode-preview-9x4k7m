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
    boardQuery: '',
    query: '',
    onlyNone: false,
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
  var SESSION_KEY = 'lguSeg.session.v1';
  function enterApp(session) {
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session || { mode: 'prototype' })); } catch (e) {}
    $('loginGate').hidden = true;
    $('app').hidden = false;
    initApp();
  }
  function restoreSession() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (raw) { enterApp(JSON.parse(raw)); return true; }
    } catch (e) {}
    return false;
  }
  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var id = $('loginId').value.trim();
    var pw = $('loginPw').value;
    SegAuth.login(id, pw).then(function (sess) { enterApp(sess); }).catch(function (err) {
      var el = $('loginError');
      el.textContent = err.message;
      el.hidden = false;
    });
  });
  $('demoBtn').addEventListener('click', function () { SegAuth.demo().then(function (sess) { enterApp(sess); }); });
  $('pwToggle').addEventListener('click', function () {
    var pw = $('loginPw'); var show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    $('pwToggle').setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기');
    $('pwToggle').title = show ? '비밀번호 숨기기' : '비밀번호 보기';
  });
  $('logoutBtn').addEventListener('click', function () {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
    $('app').hidden = true;
    $('loginGate').hidden = false;
    $('loginPw').value = '';
  });
  function syncThemeBtn() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    $('themeBtn').textContent = dark ? '◐ 밝게' : '◐ 어둡게';
  }
  $('themeBtn').addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('lgu2mode.theme', next); } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();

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
        renderSummary();
        renderCategoryFilter();
        renderBizList();
        renderMap();
      });
    });
  }

  function renderSummary() {
    var counts = SegData._countByCategory(state.businesses);
    $('summaryCards').innerHTML = SegData.CATEGORIES.map(function (c) {
      return '<button type="button" class="summary-card' + (state.category === c.key ? ' is-on' : '') +
        '" data-summary-cat="' + c.key + '" aria-pressed="' + (state.category === c.key) + '">' +
        '<div class="num">' + counts[c.key] + '</div>' +
        '<div class="lbl"><span class="dot" style="background:' + c.color + '"></span>' + esc(c.label) + '</div></button>';
    }).join('');
    $('summaryCards').querySelectorAll('[data-summary-cat]').forEach(function (card) {
      card.addEventListener('click', function () {
        state.category = state.category === card.dataset.summaryCat ? '' : card.dataset.summaryCat;
        renderSummary(); renderCategoryFilter(); renderBizList(); renderMap();
      });
    });
  }

  function visibleBusinesses() {
    var q = state.query.trim().toLowerCase();
    return SegData._filter(state.businesses, state.radius, state.category || null).filter(function (b) {
      if (state.onlyNone && statusOf(b.id) !== 'none') return false;
      if (q && (b.name + ' ' + b.address).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
  }

  function bizItemHtml(b, showUpdated) {
    var c = catOf(b.category);
    var st = statusOf(b.id);
    var rec = state.statuses[b.id] || {};
    var updated = showUpdated && rec.updatedAt ? ' · 수정 ' + esc(String(rec.updatedAt).slice(0, 10)) : '';
    return '<li><button type="button" class="biz-item" data-biz="' + b.id + '" data-biz-id="' + b.id + '">' +
      '<span class="biz-dot" style="background:' + c.color + '"></span>' +
      '<span class="biz-main"><span class="biz-name">' + esc(b.name) + '</span>' +
      '<span class="biz-meta" style="display:block">' + esc(c.label) + ' · ' + fmtDist(b.distanceM) + updated +
      (rec.memo ? ' · ' + esc(rec.memo) : '') + '</span>' +
      '<span class="biz-addr" style="display:block">' + esc(b.address) + '</span></span>' +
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
    /* 이름 라벨은 가까운 순으로 최대 5곳만 붙이되, 화면에서 글자가 겹치는 라벨은 건너뛴다. */
    var labelIds = {}, labelCount = 0;
    var placed = [{ x1: cx - 36, y1: cy + 13, x2: cx + 36, y2: cy + 31 }]; /* '우리 판매점' 글자 자리 */
    list.forEach(function (b) {
      if (labelCount >= 5) return;
      var lx = cx + b.dx * scale, ly = cy - b.dy * scale - 11;
      var w = b.name.length * 9.8 + 6, h = 11;
      var box = { x1: lx - w / 2, y1: ly - h, x2: lx + w / 2, y2: ly + 3 };
      var hit = placed.some(function (p) {
        return !(box.x2 < p.x1 || box.x1 > p.x2 || box.y2 < p.y1 || box.y1 > p.y2);
      });
      if (!hit) { labelIds[b.id] = true; labelCount++; placed.push(box); }
    });
    list.forEach(function (b) {
      var x = cx + b.dx * scale, y = cy - b.dy * scale;
      var c = catOf(b.category);
      var st = statusOf(b.id);
      parts.push('<g class="pin" data-biz="' + b.id + '" tabindex="0" role="button" aria-label="' + esc(b.name) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="15" fill="transparent"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (st === 'open' ? 8 : 6.5) +
        '" fill="' + c.color + '" stroke="var(--map-halo)" stroke-width="2.2"/>' +
        (labelIds[b.id]
          ? '<text x="' + x.toFixed(1) + '" y="' + (y - 11).toFixed(1) + '" font-size="9.5" font-weight="800" text-anchor="middle" fill="var(--map-label)" stroke="var(--map-halo)" stroke-width="3" paint-order="stroke">' + esc(b.name) + (st !== 'none' ? ' · ' + esc(statusLabel(st)) : '') + '</text>'
          : (st !== 'none'
            ? '<text x="' + x.toFixed(1) + '" y="' + (y - 11).toFixed(1) + '" font-size="9.5" font-weight="800" text-anchor="middle" fill="var(--map-label)" stroke="var(--map-halo)" stroke-width="3" paint-order="stroke">' + esc(statusLabel(st)) + '</text>'
            : '')) +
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
    $('mapBox').querySelectorAll('[data-biz]').forEach(function (pin) {
      pin.addEventListener('click', function () { highlightBiz(pin.dataset.biz); });
    });
  }
  function highlightBiz(bizId) {
    var el = $('bizList').querySelector('[data-biz-id="' + bizId + '"]');
    document.querySelectorAll('.biz-item.is-highlight').forEach(function (x) { x.classList.remove('is-highlight'); });
    if (!el) { openSheet(bizId); return; }
    el.classList.add('is-highlight');
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.focus({ preventScroll: true });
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
    SegData.getBusinesses(state.radius).then(function (all) {
      var counts = { none: 0, visit: 0, propose: 0, open: 0 };
      all.forEach(function (b) { counts[statusOf(b.id)]++; });
      var touchedCount = all.length - counts.none;
      var pct = all.length ? Math.round(touchedCount / all.length * 100) : 0;
      $('statusRadius').textContent = '기준 반경 ' + fmtDist(state.radius) + ' · 전체 ' + all.length + '곳 (대시보드 반경 선택과 연동)';
      $('progressBar').style.width = pct + '%';
      $('progressText').textContent = '공략 진행률 ' + pct + '% (' + touchedCount + '/' + all.length + '곳 접촉)';
      $('statusSummary').innerHTML = SegData.STATUSES.map(function (st) {
        return '<div class="summary-card"><div class="num">' + counts[st.key] + '</div>' +
          '<div class="lbl">' + esc(st.label) + '</div></div>';
      }).join('');
      var touched = all.filter(function (b) { return statusOf(b.id) !== 'none'; });
      var rest = all.filter(function (b) { return statusOf(b.id) === 'none'; });
      $('statusList').innerHTML =
        (touched.length ? '<li class="list-section">진행 중 (' + touched.length + ')</li>' +
          touched.map(function (b) { return bizItemHtml(b, true); }).join('') : '') +
        (rest.length ? '<li class="list-section">미접촉 (' + rest.length + ')</li>' +
          rest.map(function (b) { return bizItemHtml(b, true); }).join('') : '');
      bindBizItems($('statusList'));
    });
  }
  $('csvBtn').addEventListener('click', function () {
    SegData.getBusinesses(state.radius).then(function (all) {
      var cell = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
      var rows = [['업체명', '업종', '주소', '거리(m)', '상태', '메모', '마지막 수정']];
      all.forEach(function (b) {
        var rec = state.statuses[b.id] || {};
        rows.push([b.name, catOf(b.category).label, b.address, b.distanceM,
          statusLabel(statusOf(b.id)), rec.memo || '', rec.updatedAt ? String(rec.updatedAt).slice(0, 10) : '']);
      });
      var csv = '\uFEFF' + rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'seg-공략현황-' + fmtDist(state.radius) + '.csv';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      toast('CSV 다운로드 시작');
    });
  });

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

  $('boardSearch').addEventListener('input', function () {
    state.boardQuery = $('boardSearch').value; renderBoard();
  });
  function renderBoard() {
    var q = state.boardQuery.trim().toLowerCase();
    var newest = state.posts.reduce(function (m, p) { return p.date > m ? p.date : m; }, '');
    var list = state.posts.filter(function (p) {
      if (state.boardKind && p.kind !== state.boardKind) return false;
      if (q && (p.title + ' ' + p.body).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $('boardList').innerHTML = list.map(function (p) {
      return '<li class="board-item">' +
        '<button type="button" class="board-head" data-post="' + p.id + '" aria-expanded="false">' +
        '<span class="kind-pill ' + p.kind + '">' + (p.kind === 'edu' ? '교육' : '정책') + '</span>' +
        '<span><span class="board-title">' + esc(p.title) + '</span>' +
        ((new Date(newest) - new Date(p.date)) <= 7 * 864e5 ? ' <span class="new-badge">NEW</span>' : '') + '<br>' +
        '<span class="board-date">' + esc(p.date) + '</span></span></button>' +
        '<div class="board-body" hidden>' + esc(p.body) + '</div></li>';
    }).join('');
    $('boardEmpty').hidden = list.length > 0;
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
    SegData.getBusinesses(10000).then(function (all) {
      var b = all.filter(function (x) { return x.id === bizId; })[0];
      if (!b) return;
      state.sheetBiz = b;
      state.sheetStatus = statusOf(b.id);
      $('sheetName').textContent = b.name;
      $('sheetMeta').textContent = catOf(b.category).label + ' · 판매점에서 ' + fmtDist(b.distanceM) + ' · ' + b.address;
      $('sheetMemo').value = (state.statuses[b.id] && state.statuses[b.id].memo) || '';
      state.sheetMemoSaved = $('sheetMemo').value;
      $('directions').href = 'https://map.kakao.com/link/search/' + encodeURIComponent(b.name + ' ' + b.address);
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
        if (!state.sheetBiz) return;
        var biz = state.sheetBiz;
        var memo = (state.statuses[biz.id] && state.statuses[biz.id].memo) || '';
        SegData.saveStatus(biz.id, state.sheetStatus, memo).then(function () {
          state.statuses[biz.id] = { status: state.sheetStatus, memo: memo, updatedAt: new Date().toISOString() };
          renderMap(); renderBizList();
          if (!$('viewStatus').hidden) renderStatusView();
          toast(biz.name + ' · ' + statusLabel(state.sheetStatus) + ' 저장됨');
        });
      });
    });
  }
  function memoDirty() {
    return state.sheetBiz && $('sheetMemo').value !== (state.sheetMemoSaved || '');
  }
  function closeSheet() {
    if (memoDirty() && !window.confirm('저장하지 않은 메모가 있습니다. 닫을까요?')) return;
    $('sheetBackdrop').hidden = true; state.sheetBiz = null;
  }
  $('copyAddr').addEventListener('click', function () {
    if (!state.sheetBiz) return;
    var addr = state.sheetBiz.address;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(addr).then(function () { toast('주소 복사됨'); },
        function () { toast(addr); });
    } else { toast(addr); }
  });
  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetBackdrop').addEventListener('click', function (e) {
    if (e.target === $('sheetBackdrop')) closeSheet();
  });
  $('sheetSave').addEventListener('click', function () {
    if (!state.sheetBiz) return;
    var biz = state.sheetBiz;
    var memo = $('sheetMemo').value.trim();
    SegData.saveStatus(biz.id, state.sheetStatus, memo).then(function () {
      state.statuses[biz.id] = { status: state.sheetStatus, memo: memo, updatedAt: new Date().toISOString() };
      state.sheetMemoSaved = $('sheetMemo').value;
      renderMap();
      renderBizList();
      if (!$('viewStatus').hidden) renderStatusView();
      toast(biz.name + ' 메모 저장됨');
    });
  });

  $('bizSearch').addEventListener('input', function () {
    state.query = $('bizSearch').value; renderBizList(); renderMap();
  });
  $('onlyNone').addEventListener('change', function () {
    state.onlyNone = $('onlyNone').checked; renderBizList(); renderMap();
  });

  /* ---------- 초기화 ---------- */
  var inited = false;
  function initApp() {
    if (inited) return;
    inited = true;
    SegData.getStore().then(function (store) {
      var el = $('storeName');
      el.textContent = store.name + (store.posCode ? ' · ' + store.posCode : '');
      if (store.agency || store.org) {
        el.title = [store.name, store.posCode, store.org, store.agency, store.agencyType].filter(Boolean).join(' · ');
      }
      el.setAttribute('data-store', store.name);
    });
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
  restoreSession();
})();
