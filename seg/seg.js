/* LG유플러스 도매·판매점 SEG 공략 웹앱 — 화면 로직
   데이터는 data.js의 SegData 인터페이스만 사용한다(피클 교체 지점).
   2027년 3대 SEG(소상공인·소규모법인 / 키즈 / 외국인) · 신규 3기능(POP 전단 ·
   인스타 홍보물 · 18~24개월 차 기변 관리) · 비교표 자료실을 담는다. */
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
    segment: 'smb',
    radius: 1000,
    category: '',
    businesses: [],      // 현재 반경 내 전체 세그먼트
    statuses: {},        // bizId -> {status, memo}
    boardKind: '',
    boardQuery: '',
    query: '',
    onlyNone: false,
    posts: [],
    sheetBiz: null,
    sheetStatus: 'none',
    recOffset: 0,
    promoMode: 'pop',
    instaRatio: '11',
    store: null,
    renewal: {
      targets: [],
      contacts: {},
      seg: '',
      month: '',
      dday: '',
      status: ''
    }
  };

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var catOf = function (key) {
    return SegData.CATEGORIES.filter(function (c) { return c.key === key; })[0] || { label: key, color: '#999', segment: 'smb', note: '' };
  };
  var segOf = function (key) {
    return SegData.SEGMENTS.filter(function (s) { return s.key === key; })[0] || SegData.SEGMENTS[0];
  };
  var statusOf = function (bizId) {
    var s = state.statuses[bizId];
    return s ? s.status : 'none';
  };
  var statusLabel = function (key) {
    var s = SegData.STATUSES.filter(function (x) { return x.key === key; })[0];
    return s ? s.label : key;
  };
  var renewalStatusLabel = function (key) {
    var s = SegData.RENEWAL_STATUSES.filter(function (x) { return x.key === key; })[0];
    return s ? s.label : key;
  };
  var fmtDist = function (m) {
    if (m == null) return '거리 미확인';
    return m < 1000 ? m + 'm' : (m / 1000).toFixed(1) + 'km';
  };
  var CAT_SEG_COLOR = { smb: '#e6007e', kids: '#f08c00', foreign: '#2563eb' };

  var toastTimer = null;
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2400);
  }

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text, okMsg) {
    var done = function (ok) { toast(ok ? okMsg : '복사하지 못했습니다. 길게 눌러 직접 복사해 주세요'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
    }
    done(fallbackCopy(text));
    return Promise.resolve();
  }

  /* ---------- 로그인 게이트 ---------- */
  var SESSION_KEY = 'lguSeg.session.v1';
  function enterApp(session) {
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session || { mode: 'prototype' })); } catch (e) {}
    $('loginGate').hidden = true;
    $('app').hidden = false;
    initApp(session);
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
    drawPromo();
  });
  syncThemeBtn();

  /* ---------- 탭 전환 ---------- */
  var VIEWS = ['viewDash', 'viewStatus', 'viewPromo', 'viewRenewal', 'viewBoard'];
  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (t) { t.classList.toggle('is-on', t === tab); });
      VIEWS.forEach(function (id) { $(id).hidden = id !== tab.dataset.view; });
      if (tab.dataset.view === 'viewStatus') renderStatusView();
      if (tab.dataset.view === 'viewPromo') drawPromo();
      if (tab.dataset.view === 'viewRenewal') loadRenewalData();
      if (tab.dataset.view === 'viewBoard') { renderComparison(); renderBoard(); }
      window.scrollTo(0, 0);
    });
  });

  /* ---------- 2027년 3대 SEG 전환 ---------- */
  function setSegment(seg, opts) {
    state.segment = seg;
    state.category = '';
    state.recOffset = 0;
    document.querySelectorAll('.seg-tab').forEach(function (b) {
      var on = b.dataset.segment === seg;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderCategoryFilter();
    renderSummary();
    renderRecommendations();
    renderMap();
    renderBizList();
    renderComparison();
    renderBoard();
    applyPromoPreset(seg, false);
    if (opts && opts.scrollTop) window.scrollTo(0, 0);
  }
  document.querySelectorAll('.seg-tab').forEach(function (btn) {
    btn.addEventListener('click', function () { setSegment(btn.dataset.segment); });
  });

  /* ---------- 대시보드 ---------- */
  document.querySelectorAll('.radius-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.radius-btn').forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      state.radius = Number(btn.dataset.radius);
      state.recOffset = 0;
      loadBusinesses();
    });
  });

  function segmentBusinesses() {
    return state.businesses.filter(function (b) { return b.segment === state.segment; });
  }

  function renderCategoryFilter() {
    var box = $('categoryFilter');
    var html = '<button type="button" class="chip' + (state.category === '' ? ' is-on' : '') + '" data-cat="">전체</button>';
    SegData.categoriesOf(state.segment).forEach(function (c) {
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
    var list = segmentBusinesses();
    var counts = SegData._countByCategory(list);
    var cats = SegData.categoriesOf(state.segment);
    $('summaryCards').innerHTML = cats.map(function (c) {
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
    var seg = segOf(state.segment);
    $('dashContext').textContent = seg.icon + ' ' + seg.label + ' · ' + seg.desc + ' · 반경 ' + fmtDist(state.radius) + ' 안 ' + list.length + '곳';
    $('recSegBadge').textContent = seg.label;
    $('recSegBadge').className = 'seg-badge ' + state.segment;
  }

  function visibleBusinesses() {
    var q = state.query.trim().toLowerCase();
    return SegData._filter(state.businesses, state.radius, state.category || null, state.segment).filter(function (b) {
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
      if (el.tagName !== 'BUTTON') {
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSheet(el.dataset.biz); }
        });
      }
    });
  }

  function renderBizList() {
    var list = visibleBusinesses();
    $('bizList').innerHTML = list.map(function (b) { return bizItemHtml(b, false); }).join('');
    $('bizEmpty').hidden = list.length > 0;
    bindBizItems($('bizList'));
  }

  /* ---------- 1인 근무 판매점주용 동선: 오늘의 추천 공략 3~5곳 ---------- */
  function outreachText(biz, kind) {
    var seg = segOf(state.segment);
    var tpl = SegData.getOutreach(state.segment);
    var storeName = (state.store && state.store.name) || '샘플판매점 A (강남)';
    var raw = kind === 'call' ? tpl.call : tpl.sms;
    return raw
      .replace(/\{name\}/g, biz.name)
      .replace(/\{store\}/g, storeName)
      .replace(/\{distance\}/g, fmtDist(biz.distanceM))
      .replace(/\{segment\}/g, seg.label);
  }

  function renderRecommendations() {
    var list = segmentBusinesses().filter(function (b) { return b.distanceM != null; });
    var untouched = list.filter(function (b) { return statusOf(b.id) === 'none'; });
    untouched.sort(function (a, b) { return a.distanceM - b.distanceM; });
    var pool = untouched.length ? untouched : [];
    if (!pool.length) {
      $('recList').innerHTML = '';
      $('recEmpty').hidden = false;
      $('recEmpty').textContent = '이 반경의 ' + segOf(state.segment).label + ' 업체를 모두 접촉했습니다. 반경을 넓히거나 공략 현황에서 기록을 확인하세요.';
      return;
    }
    $('recEmpty').hidden = true;
    var pageSize = 5;
    if (state.recOffset >= pool.length) state.recOffset = 0;
    var slice = pool.slice(state.recOffset, state.recOffset + pageSize);
    if (slice.length < 3 && pool.length > slice.length) {
      slice = pool.slice(0, pageSize);
      state.recOffset = 0;
    }
    var seg = segOf(state.segment);
    $('recHint').textContent = '매장 자리에서 반경 ' + fmtDist(state.radius) + ' 안 미접촉 ' + seg.label + ' 업체 중 가까운 ' +
      slice.length + '곳을 골랐습니다. 멘트를 복사해 연락하고 공략 상태를 기록하세요.';
    $('recList').innerHTML = slice.map(function (b, i) {
      var c = catOf(b.category);
      return '<li class="rec-item">' +
        '<span class="rec-rank" style="background:' + c.color + '">' + (state.recOffset + i + 1) + '</span>' +
        '<div class="rec-body">' +
          '<div class="rec-top"><b class="rec-name">' + esc(b.name) + '</b>' +
            '<span class="cat-badge" style="--cc:' + c.color + '">' + esc(c.label) + '</span>' +
            '<span class="rec-dist">' + fmtDist(b.distanceM) + '</span></div>' +
          '<div class="rec-addr">' + esc(b.address) + '</div>' +
          '<div class="rec-note">💡 ' + esc(c.note) + '</div>' +
          '<div class="rec-actions">' +
            '<button type="button" class="btn-mini" data-rec-sms="' + b.id + '">문자 멘트 복사</button>' +
            '<button type="button" class="btn-mini" data-rec-call="' + b.id + '">전화 멘트 복사</button>' +
            '<button type="button" class="btn-mini is-accent" data-rec-open="' + b.id + '">공략 기록</button>' +
          '</div>' +
        '</div></li>';
    }).join('');
    $('recList').querySelectorAll('[data-rec-sms]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var b = findBusiness(btn.dataset.recSms);
        if (b) copyText(outreachText(b, 'sms'), b.name + ' · 문자 멘트를 복사했습니다');
      });
    });
    $('recList').querySelectorAll('[data-rec-call]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var b = findBusiness(btn.dataset.recCall);
        if (b) copyText(outreachText(b, 'call'), b.name + ' · 전화 멘트를 복사했습니다');
      });
    });
    $('recList').querySelectorAll('[data-rec-open]').forEach(function (btn) {
      btn.addEventListener('click', function () { openSheet(btn.dataset.recOpen); });
    });
  }
  function findBusiness(id) {
    var all = state.businesses.filter(function (x) { return x.id === id; });
    return all[0] || null;
  }
  $('recRefresh').addEventListener('click', function () {
    var untouched = segmentBusinesses().filter(function (b) { return b.distanceM != null && statusOf(b.id) === 'none'; });
    if (untouched.length <= 5) { toast('추천 후보가 ' + untouched.length + '곳뿐입니다'); return; }
    state.recOffset = (state.recOffset + 5) % untouched.length;
    renderRecommendations();
  });

  /* 지도: 내장 SVG. 실연동 시 피클이 카카오 지도로 교체할 자리다. */
  function renderMap() {
    var list = visibleBusinesses();
    var R = state.radius;
    var size = 360, cx = size / 2, cy = size / 2;
    var scale = (size / 2 - 18) / R;
    var pinned = list.filter(function (b) { return b.dx != null && b.dy != null; });
    var dense = pinned.length > 25 || R >= 5000;
    var pinR = dense ? 4.6 : 6.5;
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
    var placed = [{ x1: cx - 36, y1: cy + 13, x2: cx + 36, y2: cy + 31 }, { x1: cx - 10, y1: cy - 10, x2: cx + 10, y2: cy + 10 }];
    pinned.forEach(function (b) {
      if (labelCount >= 5) return;
      var lx = cx + b.dx * scale, ly = cy - b.dy * scale - 11;
      var w = b.name.length * 9.8 + 6, h = 11;
      var box = { x1: lx - w / 2, y1: ly - h, x2: lx + w / 2, y2: ly + 3 };
      var hit = placed.some(function (p) {
        return !(box.x2 < p.x1 || box.x1 > p.x2 || box.y2 < p.y1 || box.y1 > p.y2);
      });
      if (!hit) { labelIds[b.id] = true; labelCount++; placed.push(box); }
    });
    pinned.forEach(function (b) {
      var x = cx + b.dx * scale, y = cy - b.dy * scale;
      var c = catOf(b.category);
      var st = statusOf(b.id);
      parts.push('<g class="pin" data-biz="' + b.id + '" tabindex="0" role="button" aria-label="' + esc(b.name) + '">' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="15" fill="transparent"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (st === 'open' ? pinR + 1.5 : pinR) +
        '" fill="' + c.color + '" stroke="var(--map-halo)" stroke-width="' + (dense ? 1.5 : 2.2) + '"/>' +
        (labelIds[b.id]
          ? '<text x="' + x.toFixed(1) + '" y="' + (y - 11).toFixed(1) + '" font-size="9.5" font-weight="800" text-anchor="middle" fill="var(--map-label)" stroke="var(--map-halo)" stroke-width="3" paint-order="stroke">' + esc(b.name) + (st !== 'none' ? ' · ' + esc(statusLabel(st)) : '') + '</text>'
          : (st !== 'none'
            ? '<text x="' + x.toFixed(1) + '" y="' + (y - 11).toFixed(1) + '" font-size="9.5" font-weight="800" text-anchor="middle" fill="var(--map-label)" stroke="var(--map-halo)" stroke-width="3" paint-order="stroke">' + esc(statusLabel(st)) + '</text>'
            : '')) +
        '</g>');
    });
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#e6007e" stroke="var(--map-halo)" stroke-width="3"/>');
    parts.push('<rect x="' + (cx - 31) + '" y="' + (cy + 13) + '" width="62" height="17" rx="8.5" fill="var(--card)" fill-opacity=".94" stroke="var(--line)"/>');
    parts.push('<text x="' + cx + '" y="' + (cy + 25.5) + '" font-size="10.5" font-weight="900" text-anchor="middle" fill="var(--map-label)">우리 판매점</text>');
    parts.push('</svg>');
    $('mapBox').innerHTML = parts.join('');
    $('mapCount').textContent = '반경 ' + fmtDist(R) + ' · ' + list.length + '곳' + (list.length > pinned.length ? ' (위치 미확인 ' + (list.length - pinned.length) + '곳 제외)' : '');
    $('mapLegend').innerHTML = SegData.categoriesOf(state.segment).map(function (c) {
      return '<span><span class="dot" style="background:' + c.color + '"></span>' + esc(c.label) + '</span>';
    }).join('');
    $('mapBox').querySelectorAll('[data-biz]').forEach(function (pin) {
      pin.addEventListener('click', function () { highlightBiz(pin.dataset.biz); });
      pin.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); highlightBiz(pin.dataset.biz); }
      });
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
      renderRecommendations();
      renderMap();
      renderBizList();
    });
  }

  /* ---------- 공략 현황 ---------- */
  function renderStatusView() {
    SegData.getBusinesses(state.radius).then(function (all) {
      var list = all.filter(function (b) { return b.segment === state.segment; });
      var counts = { none: 0, visit: 0, propose: 0, open: 0 };
      list.forEach(function (b) { counts[statusOf(b.id)]++; });
      var touchedCount = list.length - counts.none;
      var pct = list.length ? Math.round(touchedCount / list.length * 100) : 0;
      $('statusRadius').textContent = segOf(state.segment).label + ' · 기준 반경 ' + fmtDist(state.radius) + ' · 전체 ' + list.length + '곳 (대시보드 반경·세그먼트 연동)';
      $('progressBar').style.width = pct + '%';
      $('progressText').textContent = '공략 진행률 ' + pct + '% (' + touchedCount + '/' + list.length + '곳 접촉)';
      $('statusSummary').innerHTML = SegData.STATUSES.map(function (st) {
        return '<div class="summary-card"><div class="num">' + counts[st.key] + '</div>' +
          '<div class="lbl">' + esc(st.label) + '</div></div>';
      }).join('');
      var touched = list.filter(function (b) { return statusOf(b.id) !== 'none'; });
      var rest = list.filter(function (b) { return statusOf(b.id) === 'none'; });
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
      var list = all.filter(function (b) { return b.segment === state.segment; });
      var cell = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
      var rows = [['업체명', '세그먼트', '업종', '주소', '거리(m)', '상태', '메모', '마지막 수정']];
      list.forEach(function (b) {
        var rec = state.statuses[b.id] || {};
        rows.push([b.name, segOf(b.segment).label, catOf(b.category).label, b.address, b.distanceM == null ? '' : b.distanceM,
          statusLabel(statusOf(b.id)), rec.memo || '', rec.updatedAt ? String(rec.updatedAt).slice(0, 10) : '']);
      });
      var csv = '\uFEFF' + rows.map(function (r) { return r.map(cell).join(','); }).join('\r\n');
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
      a.download = 'seg-공략현황-' + state.segment + '-' + fmtDist(state.radius) + '.csv';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
      toast('CSV 다운로드 시작');
    });
  });

  /* ---------- 자료실 + 비교표 ---------- */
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

  function renderComparison() {
    var seg = state.segment;
    var cmp = SegData.getComparison(seg);
    $('cmpTabs').innerHTML = SegData.SEGMENTS.map(function (s) {
      return '<button type="button" class="chip' + (s.key === seg ? ' is-on' : '') + '" data-cmp-seg="' + s.key + '">' + esc(s.label) + '</button>';
    }).join('');
    $('cmpTabs').querySelectorAll('[data-cmp-seg]').forEach(function (b) {
      b.addEventListener('click', function () { setSegment(b.dataset.cmpSeg); });
    });
    $('cmpTable').innerHTML =
      '<thead><tr><th scope="col">비교 항목</th>' +
      '<th scope="col" class="cmp-lgu"><span class="uplus-chip" aria-hidden="true">U+</span> LG U+</th>' +
      '<th scope="col">SK</th><th scope="col">KT</th><th scope="col">알뜰폰</th></tr></thead><tbody>' +
      cmp.rows.map(function (r) {
        return '<tr><th scope="row">' + esc(r.item) + '</th>' +
          '<td class="cmp-lgu">' + esc(r.lgu) + '</td>' +
          '<td>' + esc(r.sk) + '</td>' +
          '<td>' + esc(r.kt) + '</td>' +
          '<td>' + esc(r.mvno) + '</td></tr>';
      }).join('') + '</tbody>';
    $('cmpScript').textContent = cmp.script;
  }
  $('cmpCopyBtn').addEventListener('click', function () {
    var cmp = SegData.getComparison(state.segment);
    copyText(cmp.script, segOf(state.segment).label + ' 상담 멘트를 복사했습니다');
  });

  function renderBoard() {
    var q = state.boardQuery.trim().toLowerCase();
    var newest = state.posts.reduce(function (m, p) { return p.date > m ? p.date : m; }, '');
    if ($('boardSegNote')) {
      $('boardSegNote').textContent = '현재 세그먼트: ' + segOf(state.segment).label + ' · 해당 세그먼트와 공통 자료만 표시합니다. 세그먼트는 위 탭이나 비교표 탭에서 바꿀 수 있습니다.';
    }
    var list = state.posts.filter(function (p) {
      if (p.segment && p.segment !== 'all' && p.segment !== state.segment) return false;
      if (state.boardKind && p.kind !== state.boardKind) return false;
      if (q && (p.title + ' ' + p.body).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    $('boardList').innerHTML = list.map(function (p) {
      var segTag = (p.segment && p.segment !== 'all')
        ? ' <span class="seg-badge ' + p.segment + ' tiny">' + esc(segOf(p.segment).short) + '</span>' : '';
      return '<li class="board-item">' +
        '<button type="button" class="board-head" data-post="' + p.id + '" aria-expanded="false">' +
        '<span class="kind-pill ' + p.kind + '">' + (p.kind === 'edu' ? '교육' : '정책') + '</span>' +
        '<span class="board-main"><span class="board-title">' + esc(p.title) + segTag + '</span>' +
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
      $('sheetMeta').textContent = segOf(b.segment).label + ' · ' + catOf(b.category).label + ' · 판매점에서 ' + fmtDist(b.distanceM) + ' · ' + b.address;
      $('sheetMemo').value = (state.statuses[b.id] && state.statuses[b.id].memo) || '';
      state.sheetMemoSaved = $('sheetMemo').value;
      $('directions').href = 'https://map.kakao.com/link/search/' + encodeURIComponent(b.name + ' ' + b.address);
      renderSheetStatuses();
      $('sheetBackdrop').hidden = false;
      var sheet = document.querySelector('.sheet');
      if (sheet) sheet.focus();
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
          renderMap(); renderBizList(); renderRecommendations();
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
    copyText(state.sheetBiz.address, '주소를 복사했습니다');
  });
  $('sheetSms').addEventListener('click', function () {
    if (!state.sheetBiz) return;
    copyText(outreachText(state.sheetBiz, 'sms'), state.sheetBiz.name + ' · 문자 멘트를 복사했습니다');
  });
  $('sheetCall').addEventListener('click', function () {
    if (!state.sheetBiz) return;
    copyText(outreachText(state.sheetBiz, 'call'), state.sheetBiz.name + ' · 전화 멘트를 복사했습니다');
  });
  $('sheetClose').addEventListener('click', closeSheet);
  $('sheetBackdrop').addEventListener('click', function (e) {
    if (e.target === $('sheetBackdrop')) closeSheet();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !$('sheetBackdrop').hidden) closeSheet();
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
      renderRecommendations();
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

  /* =========================================================
     홍보물 제작 — POP 전단(A4) · 인스타 홍보물(1:1 / 4:5)
     ========================================================= */
  var FONT = '"Pretendard","Noto Sans KR","Noto Sans CJK KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
  var PALETTES = {
    pink: { main: '#e6007e', main2: '#ff4d8d', dark: '#9c0054', soft: '#ffe6ef', bg: '#fff6fa', ink: '#2a1520' },
    blue: { main: '#2563eb', main2: '#5b8cff', dark: '#143a99', soft: '#e8efff', bg: '#f5f8ff', ink: '#101b33' },
    orange: { main: '#f08c00', main2: '#ffb347', dark: '#a15a00', soft: '#fff3df', bg: '#fffaf2', ink: '#2b1a05' },
    green: { main: '#0f9d68', main2: '#34c78d', dark: '#075c3c', soft: '#e3f7ee', bg: '#f4fcf8', ink: '#0c2a1f' }
  };
  var PROMO_PRESETS = {
    smb: {
      popBadge: '소상공인·법인 상담 안내 (샘플)',
      popTitle: '매장 인터넷+대표전화+CCTV 한 번에',
      popSub: '방문 상담 시 요금·결합·설치 조건 확인 (샘플 문구)',
      popBenefits: '매장 인터넷·대표전화 상담\n법인 휴대폰 회선 조건 확인\nCCTV 설치 가능 여부 상담\n실제 요금·혜택은 상담 시 확인',
      instaBadge: '상담 안내 (샘플)',
      instaTitle: '사장님 매장 통신 조건, 한 번에 확인하세요',
      instaBenefits: '매장 인터넷 + 대표전화 + CCTV 상담\n법인 휴대폰 회선 조건 확인\n실제 요금·혜택은 상담 시 확인',
      tags: ['#소상공인', '#소규모법인', '#사업자휴대폰', '#법인요금제', '#매장인터넷']
    },
    kids: {
      popBadge: '키즈 상권 상담 안내 (샘플)',
      popTitle: '키즈 요금제·위치 확인·가족 결합 한 번에',
      popSub: '학원·어린이집·학부모님 상담 안내 (샘플 문구)',
      popBenefits: '키즈 요금제·단말 조건 확인\n위치 확인 기능 제공 범위 확인\n가족 결합 가능 여부 확인\n원내 인터넷·CCTV 상담',
      instaBadge: '학부모 상담 안내',
      instaTitle: '우리 아이 첫 폰, 요금제 조건부터 확인하세요',
      instaBenefits: '키즈 요금제 · 위치 확인 기능 확인\n가족 결합 가능 여부 확인\n원내 인터넷 · CCTV 함께 상담',
      tags: ['#키즈폰', '#키즈요금제', '#학부모필독', '#어린이집', '#학원']
    },
    foreign: {
      popBadge: '외국인 근로자 상담 안내 (샘플)',
      popTitle: '외국인 요금제·국제전화·안내 언어 확인',
      popSub: '사업장 단체 가입 가능 여부·청구 방식 확인',
      popBenefits: '요금제 가입 조건 확인\n국제전화·로밍 요금 확인\n안내 가능 언어 확인\n단체 가입 가능 여부·청구 방식 확인',
      instaBadge: '외국인 근로자 상담 안내',
      instaTitle: '외국인 요금제와 국제전화 요금을 한 번에 확인',
      instaBenefits: '요금제 가입 조건 상담\n국제전화 · 로밍 요금 확인\n단체 가입 가능 여부 확인',
      tags: ['#외국인요금제', '#외국인근로자', '#다문화', '#국제전화', '#LG유플러스']
    }
  };
  var promoPreset = null;

  function resolvePalette(theme, segment) {
    if (theme && theme !== 'auto' && PALETTES[theme]) return PALETTES[theme];
    if (segment === 'kids') return PALETTES.orange;
    if (segment === 'foreign') return PALETTES.blue;
    return PALETTES.pink;
  }
  function roundRectPath(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function fillRound(ctx, x, y, w, h, r, fill) {
    roundRectPath(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  }
  function strokeRound(ctx, x, y, w, h, r, stroke, lineWidth) {
    roundRectPath(ctx, x, y, w, h, r); ctx.strokeStyle = stroke; ctx.lineWidth = lineWidth || 1; ctx.stroke();
  }
  function wrapLines(ctx, text, maxWidth) {
    var out = [];
    String(text == null ? '' : text).split('\n').forEach(function (par) {
      if (!par.trim()) return;
      var words = par.trim().split(/\s+/);
      var line = '';
      words.forEach(function (w) {
        var test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width <= maxWidth) { line = test; return; }
        if (line) { out.push(line); line = ''; }
        if (ctx.measureText(w).width > maxWidth) {
          var chunk = '';
          for (var i = 0; i < w.length; i++) {
            if (chunk && ctx.measureText(chunk + w[i]).width > maxWidth) { out.push(chunk); chunk = ''; }
            chunk += w[i];
          }
          line = chunk;
        } else { line = w; }
      });
      if (line) out.push(line);
    });
    return out;
  }
  function fitText(ctx, text, weight, maxSize, minSize, maxWidth, maxLines) {
    var size = maxSize;
    while (size > minSize) {
      ctx.font = weight + ' ' + size + 'px ' + FONT;
      var lines = wrapLines(ctx, text, maxWidth);
      if (lines.length <= maxLines) return { size: size, lines: lines };
      size -= 3;
    }
    ctx.font = weight + ' ' + minSize + 'px ' + FONT;
    return { size: minSize, lines: wrapLines(ctx, text, maxWidth).slice(0, maxLines) };
  }
  function truncateLine(ctx, text, maxWidth) {
    var t = String(text == null ? '' : text);
    if (ctx.measureText(t).width <= maxWidth) return t;
    while (t.length > 1 && ctx.measureText(t + '…').width > maxWidth) t = t.slice(0, -1);
    return t + '…';
  }
  function val(id, fallback) {
    var el = $(id);
    var v = el ? String(el.value || '').trim() : '';
    return v || (fallback || '');
  }
  function benefitLines(id, max) {
    var el = $(id);
    if (!el) return [];
    return String(el.value || '').split('\n').map(function (s) { return s.trim(); }).filter(Boolean).slice(0, max || 4);
  }

  function applyPromoPreset(segment, force) {
    var p = PROMO_PRESETS[segment] || PROMO_PRESETS.smb;
    var map = { popBadge: p.popBadge, popTitle: p.popTitle, popSub: p.popSub, popBenefits: p.popBenefits,
      instaBadge: p.instaBadge, instaTitle: p.instaTitle, instaBenefits: p.instaBenefits };
    Object.keys(map).forEach(function (id) {
      var el = $(id);
      if (!el) return;
      if (force || !el.value.trim() || (promoPreset && el.value === promoPreset[id])) el.value = map[id];
    });
    promoPreset = map;
    drawPromo();
  }

  function drawPop() {
    var canvas = $('popCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var seg = segOf(state.segment);
    var pal = resolvePalette(val('popTheme', 'auto'), state.segment);
    var storeName = val('popStore', (state.store && state.store.name) || '샘플판매점 A (강남)');
    var phone = val('popPhone', '02-1234-5678');
    var addr = val('popAddr', (state.store && state.store.address) || '서울 강남구 샘플로 1 (가상 주소)');
    var badge = val('popBadge', PROMO_PRESETS[state.segment].popBadge);
    var title = val('popTitle', PROMO_PRESETS[state.segment].popTitle);
    var sub = val('popSub', PROMO_PRESETS[state.segment].popSub);
    var benefits = benefitLines('popBenefits', 4);
    if (!benefits.length) benefits = PROMO_PRESETS[state.segment].popBenefits.split('\n');

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, W, H);
    /* 배경 장식 */
    ctx.fillStyle = pal.soft; ctx.beginPath(); ctx.arc(W - 60, 120, 330, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.arc(W - 60, 120, 220, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = pal.main; ctx.globalAlpha = 0.18; ctx.lineWidth = 26;
    ctx.beginPath(); ctx.arc(-40, H - 320, 240, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = pal.main; ctx.globalAlpha = 0.08;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(320, 0); ctx.lineTo(0, 320); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;

    /* 상단 브랜드 */
    var bgrad = ctx.createLinearGradient(72, 60, 148, 136);
    bgrad.addColorStop(0, pal.main2); bgrad.addColorStop(1, pal.main);
    fillRound(ctx, 72, 58, 78, 78, 20, bgrad);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 30px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('U+', 111, 99);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pal.ink; ctx.font = '900 30px ' + FONT;
    ctx.fillText('LG U+ 도매·판매점', 168, 108);
    ctx.fillStyle = '#7a7a88'; ctx.font = '700 24px ' + FONT;
    ctx.fillText(storeName, 168, 142);
    /* 세그먼트 배지 */
    ctx.font = '800 25px ' + FONT;
    var segText = '2027 SEG · ' + seg.label;
    var segW = ctx.measureText(segText).width + 44;
    fillRound(ctx, W - 72 - segW, 72, segW, 52, 26, pal.soft);
    ctx.fillStyle = pal.main; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(segText, W - 72 - segW / 2, 99);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

    /* 강조 배지 */
    ctx.font = '900 34px ' + FONT;
    var badgeW = Math.min(W - 144, ctx.measureText(badge).width + 68);
    fillRound(ctx, 72, 246, badgeW, 68, 34, pal.main);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(truncateLine(ctx, badge, badgeW - 52), 72 + badgeW / 2, 281);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

    /* 헤드라인 */
    var head = fitText(ctx, title, '900', 106, 66, W - 144, 2);
    ctx.fillStyle = pal.ink; ctx.font = '900 ' + head.size + 'px ' + FONT; ctx.textBaseline = 'top';
    var y = 362;
    head.lines.forEach(function (ln) { ctx.fillText(ln, 72, y); y += Math.round(head.size * 1.16); });
    /* 포인트 밑줄 */
    ctx.fillStyle = pal.main2; fillRound(ctx, 72, y + 8, 190, 16, 8, pal.main2);
    y += 58;

    /* 서브 문구 */
    if (sub) {
      var subFit = fitText(ctx, sub, '700', 40, 30, W - 144, 2);
      ctx.fillStyle = '#4a4550'; ctx.font = '700 ' + subFit.size + 'px ' + FONT;
      subFit.lines.forEach(function (ln) { ctx.fillText(ln, 72, y); y += Math.round(subFit.size * 1.32); });
      y += 28;
    }

    /* 안내 문구 카드 (최대 4줄) */
    var bottomY = 1436;
    var startY = Math.max(y, 830);
    var maxPer = Math.floor((bottomY - startY - 36) / Math.max(benefits.length, 1));
    var cardH = Math.max(78, Math.min(118, maxPer - 16));
    benefits.forEach(function (text) {
      fillRound(ctx, 72, startY, W - 144, cardH, 22, '#ffffff');
      strokeRound(ctx, 72, startY, W - 144, cardH, 22, 'rgba(0,0,0,.06)', 2);
      var cr = Math.min(22, cardH / 2 - 10);
      ctx.fillStyle = pal.main; ctx.beginPath(); ctx.arc(72 + 52, startY + cardH / 2, cr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = '900 ' + Math.round(cr * 1.25) + 'px ' + FONT;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('✓', 72 + 52, startY + cardH / 2 + 1);
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      var bf = fitText(ctx, text, '700', Math.min(38, cardH - 42), 24, W - 144 - 140, 1);
      ctx.fillStyle = pal.ink; ctx.font = '700 ' + bf.size + 'px ' + FONT;
      ctx.fillText(bf.lines[0] || '', 72 + 104, startY + cardH / 2 + 1);
      startY += cardH + 16;
    });

    /* 하단 정보 밴드 */
    var band = ctx.createLinearGradient(0, bottomY, W, H);
    band.addColorStop(0, pal.dark); band.addColorStop(1, pal.main);
    fillRound(ctx, 0, bottomY, W, H - bottomY + 24, 44, band);
    ctx.fillStyle = 'rgba(255,255,255,.86)'; ctx.font = '800 28px ' + FONT; ctx.textBaseline = 'top';
    ctx.fillText('지금 매장에서 상담하세요', 72, bottomY + 34);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 76px ' + FONT;
    ctx.fillText(phone, 72, bottomY + 78);
    ctx.fillStyle = 'rgba(255,255,255,.86)'; ctx.font = '600 27px ' + FONT;
    ctx.fillText(truncateLine(ctx, addr, W - 300), 72, bottomY + 176);
    ctx.fillStyle = 'rgba(255,255,255,.72)'; ctx.font = '700 22px ' + FONT;
    ctx.fillText(storeName + ' · LG유플러스 도매·판매점', 72, bottomY + 222);
    /* 오른쪽 원형 마크 */
    ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.beginPath(); ctx.arc(W - 118, bottomY + 136, 78, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.font = '900 44px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('U+', W - 118, bottomY + 139);
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  function drawInsta() {
    var canvas = $('instaCanvas');
    if (!canvas) return;
    var W = 1080;
    var H = state.instaRatio === '45' ? 1350 : 1080;
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    var ctx = canvas.getContext('2d');
    var seg = segOf(state.segment);
    var pal = resolvePalette(val('instaTheme', 'auto'), state.segment);
    var template = val('instaTemplate', 'bold');
    var storeName = val('instaStore', (state.store && state.store.name) || '샘플판매점 A (강남)');
    var phone = val('instaPhone', '02-1234-5678');
    var addr = val('instaAddr', (state.store && state.store.address) || '서울 강남구 샘플로 1 (가상 주소)');
    var handle = val('instaHandle', '');
    var badge = val('instaBadge', PROMO_PRESETS[state.segment].instaBadge);
    var title = val('instaTitle', PROMO_PRESETS[state.segment].instaTitle);
    var benefits = benefitLines('instaBenefits', 3);
    if (!benefits.length) benefits = PROMO_PRESETS[state.segment].instaBenefits.split('\n');

    ctx.clearRect(0, 0, W, H);

    function drawTopBadge(y) {
      ctx.font = '900 30px ' + FONT;
      var bw = ctx.measureText(badge).width + 56;
      fillRound(ctx, 64, y, bw, 60, 30, 'rgba(255,255,255,.94)');
      ctx.fillStyle = pal.main; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(badge, 64 + bw / 2, y + 31);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    }

    if (template === 'clean') {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = pal.main; ctx.fillRect(0, 0, W, 26);
      ctx.fillStyle = pal.soft; ctx.beginPath(); ctx.arc(W - 40, 110, 220, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.main; ctx.font = '900 30px ' + FONT; ctx.textBaseline = 'top';
      ctx.fillText('LG U+ 도매·판매점', 64, 66);
      ctx.fillStyle = '#777'; ctx.font = '700 26px ' + FONT;
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(seg.icon + ' ' + seg.label + ' SEG', 64, 132);
      var bw2 = ctx.measureText(badge).width;
      ctx.font = '900 30px ' + FONT; bw2 = ctx.measureText(badge).width + 56;
      fillRound(ctx, 64, 188, bw2, 60, 30, pal.main);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(badge, 64 + bw2 / 2, 219);
      ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      var hc = fitText(ctx, title, '900', 104, 62, W - 128, 3);
      ctx.fillStyle = pal.ink; ctx.font = '900 ' + hc.size + 'px ' + FONT;
      var yc = 292;
      hc.lines.forEach(function (ln) { ctx.fillText(ln, 64, yc); yc += Math.round(hc.size * 1.16); });
      ctx.fillStyle = pal.main2; fillRound(ctx, 64, yc + 8, 170, 14, 7, pal.main2);
      yc += 56;
      ctx.textBaseline = 'middle';
      benefits.forEach(function (t) {
        ctx.fillStyle = pal.main; ctx.beginPath(); ctx.arc(82, yc + 20, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.ink; ctx.font = '800 36px ' + FONT;
        ctx.fillText(truncateLine(ctx, t, W - 180), 112, yc + 21);
        yc += 66;
      });
      var bandH = 216;
      var bandY = H - bandH;
      var bg2 = ctx.createLinearGradient(0, bandY, W, H);
      bg2.addColorStop(0, pal.dark); bg2.addColorStop(1, pal.main);
      ctx.fillStyle = bg2; ctx.fillRect(0, bandY, W, bandH);
      ctx.fillStyle = '#fff'; ctx.font = '900 42px ' + FONT; ctx.textBaseline = 'top';
      ctx.fillText(storeName, 64, bandY + 34);
      ctx.font = '800 34px ' + FONT; ctx.fillText(phone, 64, bandY + 92);
      ctx.fillStyle = 'rgba(255,255,255,.82)'; ctx.font = '600 24px ' + FONT;
      ctx.fillText(truncateLine(ctx, addr, W - 128), 64, bandY + 146);
      if (handle) { ctx.textAlign = 'right'; ctx.font = '800 28px ' + FONT; ctx.fillText('@' + handle.replace(/^@/, ''), W - 64, bandY + 92); ctx.textAlign = 'left'; }
      return;
    }

    if (template === 'split') {
      var splitY = Math.round(H * 0.58);
      var g1 = ctx.createLinearGradient(0, 0, W, splitY);
      g1.addColorStop(0, pal.main2); g1.addColorStop(1, pal.main);
      ctx.fillStyle = g1; ctx.fillRect(0, 0, W, splitY);
      ctx.fillStyle = 'rgba(255,255,255,.10)';
      ctx.beginPath(); ctx.arc(W - 80, 60, 260, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(80, splitY - 20, 180, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.font = '900 28px ' + FONT; ctx.textBaseline = 'top';
      ctx.fillText('LG U+ 도매·판매점 · ' + seg.label, 64, 64);
      drawTopBadge(150);
      ctx.textBaseline = 'top';
      var hs = fitText(ctx, title, '900', 100, 58, W - 128, 3);
      ctx.fillStyle = '#ffffff'; ctx.font = '900 ' + hs.size + 'px ' + FONT;
      var ys = 246;
      hs.lines.forEach(function (ln) { ctx.fillText(ln, 64, ys); ys += Math.round(hs.size * 1.15); });
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, splitY, W, H - splitY);
      var yb = splitY + 46; ctx.textBaseline = 'middle';
      benefits.forEach(function (t) {
        ctx.fillStyle = pal.main; ctx.beginPath(); ctx.arc(82, yb + 20, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '900 22px ' + FONT; ctx.textAlign = 'center';
        ctx.fillText('✓', 82, yb + 21); ctx.textAlign = 'left';
        ctx.fillStyle = pal.ink; ctx.font = '800 36px ' + FONT;
        ctx.fillText(truncateLine(ctx, t, W - 180), 112, yb + 21);
        yb += 60;
      });
      var cardY = H - 206;
      fillRound(ctx, 48, cardY, W - 96, 166, 26, pal.soft);
      ctx.fillStyle = pal.ink; ctx.font = '900 38px ' + FONT; ctx.textBaseline = 'top';
      ctx.fillText(storeName, 80, cardY + 24);
      ctx.fillStyle = pal.main; ctx.font = '900 36px ' + FONT;
      ctx.fillText(phone, 80, cardY + 76);
      ctx.fillStyle = '#6c6675'; ctx.font = '600 23px ' + FONT;
      ctx.fillText(truncateLine(ctx, addr, W - 320), 80, cardY + 122);
      if (handle) { ctx.textAlign = 'right'; ctx.fillStyle = pal.main; ctx.font = '800 27px ' + FONT; ctx.fillText('@' + handle.replace(/^@/, ''), W - 80, cardY + 80); ctx.textAlign = 'left'; }
      return;
    }

    /* bold (기본) — 컬러 풀배경 */
    var g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, pal.main2); g.addColorStop(0.55, pal.main); g.addColorStop(1, pal.dark);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,.12)';
    ctx.beginPath(); ctx.arc(W - 60, 40, 300, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(40, H - 260, 240, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.arc(W - 40, H - 220, 160, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.font = '900 28px ' + FONT; ctx.textBaseline = 'top';
    ctx.fillText('LG U+ 도매·판매점', 64, 60);
    ctx.textAlign = 'right'; ctx.fillText(seg.label + ' SEG', W - 64, 60); ctx.textAlign = 'left';
    drawTopBadge(126);
    ctx.textBaseline = 'top';
    var hb = fitText(ctx, title, '900', 108, 62, W - 128, 3);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 ' + hb.size + 'px ' + FONT;
    var yt = 228;
    hb.lines.forEach(function (ln) { ctx.fillText(ln, 64, yt); yt += Math.round(hb.size * 1.15); });
    yt += 26; ctx.textBaseline = 'middle';
    benefits.forEach(function (t) {
      ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.arc(82, yt + 19, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = '900 22px ' + FONT; ctx.textAlign = 'center';
      ctx.fillText('✓', 82, yt + 20); ctx.textAlign = 'left';
      ctx.fillStyle = '#ffffff'; ctx.font = '800 35px ' + FONT;
      ctx.fillText(truncateLine(ctx, t, W - 180), 112, yt + 20);
      yt += 60;
    });
    var cardYb = H - 262;
    fillRound(ctx, 48, cardYb, W - 96, 196, 28, '#ffffff');
    ctx.fillStyle = pal.ink; ctx.font = '900 42px ' + FONT; ctx.textBaseline = 'top';
    ctx.fillText(storeName, 80, cardYb + 26);
    ctx.fillStyle = pal.main; ctx.font = '900 38px ' + FONT;
    ctx.fillText(phone, 80, cardYb + 84);
    ctx.fillStyle = '#6c6675'; ctx.font = '600 24px ' + FONT;
    ctx.fillText(truncateLine(ctx, addr, W - 320), 80, cardYb + 136);
    if (handle) { ctx.textAlign = 'right'; ctx.fillStyle = pal.main; ctx.font = '800 28px ' + FONT; ctx.fillText('@' + handle.replace(/^@/, ''), W - 80, cardYb + 90); ctx.textAlign = 'left'; }
  }

  function drawPromo() {
    if ($('viewPromo') && $('viewPromo').hidden) return;
    if (state.promoMode === 'pop') drawPop(); else drawInsta();
    if (state.promoMode === 'insta') updateCaptionBox();
  }

  function updateCaptionBox() {
    var box = $('instaCaption');
    if (box) box.value = buildCaption();
  }
  function buildCaption() {
    var p = PROMO_PRESETS[state.segment] || PROMO_PRESETS.smb;
    var badge = val('instaBadge', p.instaBadge);
    var title = val('instaTitle', p.instaTitle);
    var benefits = benefitLines('instaBenefits', 3);
    if (!benefits.length) benefits = p.instaBenefits.split('\n');
    var storeName = val('instaStore', (state.store && state.store.name) || '샘플판매점 A (강남)');
    var phone = val('instaPhone', '02-1234-5678');
    var addr = val('instaAddr', (state.store && state.store.address) || '서울 강남구 샘플로 1 (가상 주소)');
    var handle = val('instaHandle', '');
    var district = (addr.match(/([가-힣]+구)/) || [])[1] || '서울';
    var tags = ['#LG유플러스', '#' + storeName.replace(/\s+/g, ''), '#' + district + '통신'];
    (p.tags || []).forEach(function (t) { if (tags.indexOf(t) === -1) tags.push(t); });
    var lines = [];
    lines.push('[' + badge + '] ' + title);
    benefits.forEach(function (b) { lines.push('✔ ' + b); });
    lines.push('');
    lines.push('📍 ' + storeName + ' · ' + addr);
    lines.push('📞 ' + phone + (handle ? '  |  @' + handle.replace(/^@/, '') : ''));
    lines.push('');
    lines.push(tags.join(' '));
    return lines.join('\n');
  }

  function downloadCanvas(canvas, filename) {
    if (canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) { toast('이미지를 만들지 못했습니다'); return; }
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        toast(filename + ' 저장을 시작했습니다');
      }, 'image/png');
    } else {
      var a = document.createElement('a');
      a.href = canvas.toDataURL('image/png'); a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
    }
  }
  function printCanvas(canvas) {
    var dataUrl = canvas.toDataURL('image/png');
    var w = window.open('', '_blank');
    if (!w) { toast('팝업이 차단되었습니다. 브라우저 팝업 허용 후 다시 시도해 주세요'); return; }
    w.document.write('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>POP 전단 인쇄</title>' +
      '<style>@page{size:A4 portrait;margin:0}html,body{margin:0;padding:0}img{width:100%;display:block}</style></head>' +
      '<body><img alt="POP 전단" src="' + dataUrl + '"></body></html>');
    w.document.close();
    w.focus();
    setTimeout(function () { try { w.print(); } catch (e) {} }, 250);
  }
  function buildPopPrompt() {
    var seg = segOf(state.segment);
    var storeName = val('popStore', '샘플판매점 A (강남)');
    var badge = val('popBadge', '');
    var title = val('popTitle', '');
    var sub = val('popSub', '');
    var benefits = benefitLines('popBenefits', 4).join(' / ');
    return [
      '당신은 LG유플러스 도매·판매점 매장의 POP 전단 카피라이터입니다.',
      '아래 정보로 A4 세로 POP 전단에 바로 넣을 수 있는 짧고 강한 한국어 문구 5세트를 만들어 주세요.',
      '- 세그먼트: ' + seg.label + ' (' + seg.desc + ')',
      '- 매장명: ' + storeName,
      '- 강조 배지: ' + badge,
      '- 메인 헤드라인(현재): ' + title,
      '- 서브 문구(현재): ' + sub,
      '- 안내 문구(확정 혜택 아님): ' + benefits,
      '',
      '각 세트는 아래 형식으로 번호를 붙여 출력해 주세요.',
      '1. 헤드라인(8~16자) / 서브카피(2줄 이내) / 강조 배지(6~12자) / 행동 유도 한 줄',
      '2. ... (5세트)',
      '과장·허위 표현은 쓰지 말고, 고객이 매장에 방문해 상담하고 싶어지는 현실적인 문구로 써 주세요.'
    ].join('\n');
  }

  $('popPromptBtn').addEventListener('click', function () {
    copyText(buildPopPrompt(), '무료 AI용 추가 문구 프롬프트를 복사했습니다');
  });
  $('popPngBtn').addEventListener('click', function () {
    drawPop();
    downloadCanvas($('popCanvas'), 'POP_전단_' + (state.segment) + '_' + localDate(new Date()) + '.png');
  });
  $('popPrintBtn').addEventListener('click', function () { drawPop(); printCanvas($('popCanvas')); });
  $('instaPngBtn').addEventListener('click', function () {
    drawInsta();
    downloadCanvas($('instaCanvas'), '인스타_홍보물_' + state.instaRatio + '_' + state.segment + '_' + localDate(new Date()) + '.png');
  });
  $('instaCaptionBtn').addEventListener('click', function () {
    copyText(buildCaption(), '추천 캡션과 해시태그를 복사했습니다');
  });
  $('instaHashtagBtn').addEventListener('click', function () {
    var cap = buildCaption();
    var idx = cap.lastIndexOf('\n');
    copyText(idx >= 0 ? cap.slice(idx + 1) : cap, '해시태그를 복사했습니다');
  });
  $('popPresetBtn').addEventListener('click', function () { applyPromoPreset(state.segment, true); toast('세그먼트 기본 문구를 넣었습니다'); });
  $('instaPresetBtn').addEventListener('click', function () { applyPromoPreset(state.segment, true); toast('세그먼트 기본 문구를 넣었습니다'); });

  document.querySelectorAll('#promoMode .mode-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.promoMode = btn.dataset.promo;
      document.querySelectorAll('#promoMode .mode-btn').forEach(function (b) {
        var on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      var pop = state.promoMode === 'pop';
      $('popForm').hidden = !pop;
      $('instaForm').hidden = pop;
      $('popPreviewWrap').hidden = !pop;
      $('instaPreviewWrap').hidden = pop;
      drawPromo();
    });
  });
  document.querySelectorAll('#instaRatioGroup .mode-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.instaRatio = btn.dataset.ratio;
      document.querySelectorAll('#instaRatioGroup .mode-btn').forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      drawInsta();
      updateCaptionBox();
    });
  });
  ['popBadge', 'popTitle', 'popSub', 'popBenefits', 'popStore', 'popPhone', 'popAddr', 'popTheme'].forEach(function (id) {
    $(id).addEventListener('input', drawPop);
    $(id).addEventListener('change', drawPop);
  });
  ['instaBadge', 'instaTitle', 'instaBenefits', 'instaStore', 'instaPhone', 'instaAddr', 'instaHandle', 'instaTemplate', 'instaTheme'].forEach(function (id) {
    $(id).addEventListener('input', function () { drawInsta(); updateCaptionBox(); });
    $(id).addEventListener('change', function () { drawInsta(); updateCaptionBox(); });
  });

  /* =========================================================
     18~24개월 차 기변 대상 관리
     ========================================================= */
  function localDate(d) {
    var p = function (n) { return n < 10 ? '0' + n : '' + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function parseDateOnly(s) {
    if (!s) return null;
    var t = String(s).trim();
    var m = t.match(/^(\d{4})[.\-\/년\s]+(\d{1,2})[.\-\/월\s]+(\d{1,2})/);
    if (!m) m = t.match(/^(\d{4})(\d{2})(\d{2})$/);
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    var dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return y + '-' + String(mo).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  }
  function normalizeSegmentValue(v, fallback) {
    var s = String(v || '').trim().toLowerCase();
    if (!s) return fallback || 'smb';
    if (s.indexOf('키즈') >= 0 || s.indexOf('kid') >= 0 || s.indexOf('아동') >= 0) return 'kids';
    if (s.indexOf('외국') >= 0 || s.indexOf('다문화') >= 0 || s.indexOf('foreign') >= 0) return 'foreign';
    if (s.indexOf('소상공') >= 0 || s.indexOf('법인') >= 0 || s.indexOf('smb') >= 0) return 'smb';
    return fallback || 'smb';
  }
  function normalizeRenewStatus(v) {
    var s = String(v || '').trim();
    if (s === 'notified' || s.indexOf('안내') >= 0) return 'notified';
    if (s === 'booked' || s.indexOf('예약') >= 0) return 'booked';
    return 'none';
  }

  function renewInfo(t) {
    return SegData._renewalInfo(t, new Date());
  }
  function loadRenewalData() {
    var now = new Date();
    $('renewBase').innerHTML = '기준일 <b>' + localDate(now) + '</b> · 개통일 기준 18~24개월 차 고객을 자동으로 골라 연락 상태를 관리합니다.';
    Promise.all([SegData.getRenewalTargets(), SegData.loadRenewalContacts()]).then(function (res) {
      state.renewal.targets = res[0] || [];
      state.renewal.contacts = res[1] || {};
      renderRenewal();
    });
  }
  function renewStatusOf(id) {
    var c = state.renewal.contacts[id];
    return c ? c.status : 'none';
  }
  function filteredRenewTargets() {
    var r = state.renewal;
    return r.targets.map(function (t) { return { t: t, info: renewInfo(t) }; }).filter(function (x) {
      if (!x.info || !x.info.inWindow) return false;
      if (r.seg && x.t.segment !== r.seg) return false;
      if (r.status && renewStatusOf(x.t.id) !== r.status) return false;
      if (r.month) {
        if (r.month === '18-19' && !(x.info.months >= 18 && x.info.months <= 19)) return false;
        if (r.month === '20-21' && !(x.info.months >= 20 && x.info.months <= 21)) return false;
        if (r.month === '22-23' && !(x.info.months >= 22 && x.info.months <= 23)) return false;
        if (r.month === '24' && x.info.months !== 24) return false;
      }
      if (r.dday) {
        if (r.dday === '30' && !(x.info.dday >= 0 && x.info.dday <= 30)) return false;
        if (r.dday === '60' && !(x.info.dday >= 0 && x.info.dday <= 60)) return false;
        if (r.dday === 'passed' && !(x.info.dday < 0)) return false;
      }
      return true;
    }).sort(function (a, b) { return a.info.dday - b.info.dday; });
  }
  function ddayLabel(dday) {
    if (dday > 0) return 'D-' + dday;
    if (dday < 0) return 'D+' + (-dday);
    return 'D-DAY';
  }
  function renewMessage(t, info, kind) {
    var storeName = (state.store && state.store.name) || '샘플판매점 A (강남)';
    var honor = t.segment === 'kids' ? '원장님' : (t.segment === 'foreign' ? '대표님' : '담당자님');
    var device = t.device || '단말기';
    var plan = t.plan || '요금제';
    var lines = t.lines ? t.lines + '회선' : '회선';
    if (kind === 'call') {
      return '[샘플 문구·확정 정책 아님] ' + t.name + ' ' + honor + ', LG유플러스 ' + storeName + '입니다. ' + (t.openedAt || '') + '에 개통하신 ' + device + ' ' + lines + '이 이제 ' + info.months + '개월 차라 재약정·기변 조건을 확인해 안내드리려고 연락드렸습니다. 잠깐 통화 가능하실까요?';
    }
    return '[샘플 문구·확정 정책 아님] [' + storeName + '] ' + t.name + ' ' + honor + ', 안녕하세요. ' + (t.openedAt || '') + ' 개통하신 ' + device + '(' + plan + ')가 이제 ' + info.months + '개월 차로 기기변경·재약정 시점이 다가왔습니다. ' + lines + ' 재약정·기변 조건과 월 요금은 실제 정책 기준으로 확인해 안내드리겠습니다. 방문 또는 통화 가능하신 시간을 알려주세요.';
  }

  function renderRenewal() {
    var all = state.renewal.targets.map(function (t) { return { t: t, info: renewInfo(t) }; }).filter(function (x) { return x.info; });
    var inWin = all.filter(function (x) { return x.info.inWindow; });
    var dueSoon = inWin.filter(function (x) { return x.info.dday >= 0 && x.info.dday <= 30; });
    var notified = inWin.filter(function (x) { return renewStatusOf(x.t.id) === 'notified'; });
    var booked = inWin.filter(function (x) { return renewStatusOf(x.t.id) === 'booked'; });
    $('renewKpi').innerHTML = [
      { lbl: '18~24개월 대상', num: inWin.length, sub: '등록 ' + all.length + '건 중' },
      { lbl: '30일 내 도래', num: dueSoon.length, sub: 'D-30 이내' },
      { lbl: '안내완료', num: notified.length, sub: '연락 완료' },
      { lbl: '예약확정', num: booked.length, sub: '방문·통화 예약' }
    ].map(function (k) {
      return '<div class="summary-card"><div class="num">' + k.num + '</div><div class="lbl">' + k.lbl + '</div><div class="muted small">' + k.sub + '</div></div>';
    }).join('');

    var outEarly = all.filter(function (x) { return x.info.months < 18; }).length;
    var outLate = all.filter(function (x) { return x.info.months > 24; }).length;
    $('renewScopeNote').textContent = '18~24개월 차 ' + inWin.length + '곳 표시 · 범위 밖 제외 ' + (outEarly + outLate) + '곳 (18개월 미만 ' + outEarly + ', 24개월 초과 ' + outLate + ')';

    var list = filteredRenewTargets();
    $('renewEmpty').hidden = list.length > 0;
    $('renewList').innerHTML = list.map(function (x) {
      var t = x.t, info = x.info;
      var seg = segOf(t.segment);
      var st = renewStatusOf(t.id);
      var contactRec = state.renewal.contacts[t.id] || {};
      var urgency = info.dday < 0 ? 'urgent' : (info.dday <= 30 ? 'soon' : 'later');
      return '<li class="renew-item card" data-renew-id="' + esc(t.id) + '">' +
        '<div class="renew-top">' +
          '<div class="renew-title"><b>' + esc(t.name) + '</b>' +
            '<span class="seg-badge ' + t.segment + ' tiny">' + esc(seg.short) + '</span>' +
            '<span class="renew-month">' + info.months + '개월 차</span></div>' +
          '<span class="dday-badge ' + urgency + '">' + ddayLabel(info.dday) + ' · ' + info.dueDate + '</span>' +
        '</div>' +
        '<div class="renew-meta">개통일 ' + esc(t.openedAt) + (t.device ? ' · ' + esc(t.device) : '') + (t.plan ? ' · ' + esc(t.plan) : '') + (t.lines ? ' · ' + esc(t.lines) + '회선' : '') + '</div>' +
        '<div class="renew-meta">' + (t.contact ? '연락처 ' + esc(t.contact) : '연락처 미등록') + (t.address ? ' · ' + esc(t.address) : '') + '</div>' +
        '<div class="renew-status-row" role="group" aria-label="연락 상태">' +
          SegData.RENEWAL_STATUSES.map(function (s) {
            return '<button type="button" class="status-btn' + (st === s.key ? ' is-on' : '') + '" data-renew-status="' + s.key + '" data-id="' + esc(t.id) + '">' + esc(s.label) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="renew-actions">' +
          '<button type="button" class="btn-mini is-accent" data-renew-sms="' + esc(t.id) + '">기변 안내 문자 복사</button>' +
          '<button type="button" class="btn-mini" data-renew-call="' + esc(t.id) + '">전화 멘트 복사</button>' +
          '<input type="text" class="renew-memo" data-renew-memo="' + esc(t.id) + '" placeholder="메모 (예: 1/3 재통화 약속)" value="' + esc(contactRec.memo || '') + '" aria-label="연락 메모">' +
        '</div>' +
      '</li>';
    }).join('');

    $('renewList').querySelectorAll('[data-renew-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.dataset.id, status = btn.dataset.renewStatus;
        var rec = state.renewal.contacts[id] || {};
        SegData.saveRenewalContact(id, status, rec.memo || '').then(function () {
          state.renewal.contacts[id] = { status: status, memo: rec.memo || '', updatedAt: new Date().toISOString() };
          renderRenewal();
          toast(btn.closest('.renew-item').querySelector('b').textContent + ' · ' + renewalStatusLabel(status) + ' 저장됨');
        });
      });
    });
    $('renewList').querySelectorAll('[data-renew-sms]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var x = list.filter(function (y) { return y.t.id === btn.dataset.renewSms; })[0];
        if (x) copyText(renewMessage(x.t, x.info, 'sms'), x.t.name + ' · 기변 안내 문자를 복사했습니다');
      });
    });
    $('renewList').querySelectorAll('[data-renew-call]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var x = list.filter(function (y) { return y.t.id === btn.dataset.renewCall; })[0];
        if (x) copyText(renewMessage(x.t, x.info, 'call'), x.t.name + ' · 전화 멘트를 복사했습니다');
      });
    });
    $('renewList').querySelectorAll('[data-renew-memo]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var id = inp.dataset.renewMemo;
        var rec = state.renewal.contacts[id] || {};
        var status = rec.status || 'none';
        SegData.saveRenewalContact(id, status, inp.value.trim()).then(function () {
          state.renewal.contacts[id] = { status: status, memo: inp.value.trim(), updatedAt: new Date().toISOString() };
          toast('메모를 저장했습니다');
        });
      });
    });
    renderRenewalMap(inWin);
  }

  function renderRenewalMap(inWin) {
    var R = 10000, size = 320, cx = size / 2, cy = size / 2;
    var scale = (size / 2 - 18) / R;
    var pinned = inWin.filter(function (x) { return x.t.dx != null && x.t.dy != null && Math.hypot(x.t.dx, x.t.dy) <= R; });
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="기변 대상 위치 지도">');
    parts.push('<rect width="' + size + '" height="' + size + '" fill="var(--map-bg)"/>');
    [1, 2, 3].forEach(function (i) {
      parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + ((R * i / 3) * scale).toFixed(1) + '" fill="none" stroke="var(--line)" stroke-dasharray="4 5"/>');
    });
    parts.push('<line x1="0" y1="' + cy + '" x2="' + size + '" y2="' + cy + '" stroke="var(--map-road)" stroke-width="12"/>');
    parts.push('<line x1="' + cx + '" y1="0" x2="' + cx + '" y2="' + size + '" stroke="var(--map-road)" stroke-width="12"/>');
    pinned.forEach(function (x) {
      var px = cx + x.t.dx * scale, py = cy - x.t.dy * scale;
      var color = CAT_SEG_COLOR[x.t.segment] || '#e6007e';
      parts.push('<g class="pin" data-renew-pin="' + esc(x.t.id) + '">' +
        '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="12" fill="transparent"/>' +
        '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="7" fill="' + color + '" stroke="var(--map-halo)" stroke-width="2.2"/>' +
        '<title>' + esc(x.t.name) + ' · ' + x.info.months + '개월 차</title></g>');
    });
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#e6007e" stroke="var(--map-halo)" stroke-width="3"/>');
    parts.push('<text x="' + cx + '" y="' + (cy + 24) + '" font-size="10.5" font-weight="900" text-anchor="middle" fill="var(--map-label)" stroke="var(--map-halo)" stroke-width="3" paint-order="stroke">우리 판매점</text>');
    parts.push('</svg>');
    $('renewMap').innerHTML = parts.join('');
    $('renewMapCount').textContent = '지도 표시 ' + pinned.length + ' / ' + inWin.length + '곳';
  }

  ['renewSeg', 'renewMonth', 'renewDday'].forEach(function (id) {
    $(id).addEventListener('change', function () {
      state.renewal.seg = $('renewSeg').value;
      state.renewal.month = $('renewMonth').value;
      state.renewal.dday = $('renewDday').value;
      renderRenewal();
    });
  });
  document.querySelectorAll('#renewStatusFilter .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      document.querySelectorAll('#renewStatusFilter .chip').forEach(function (c) { c.classList.toggle('is-on', c === chip); });
      state.renewal.status = chip.dataset.rstatus;
      renderRenewal();
    });
  });

  /* ---------- CSV 공통 파서 (개통실적 업로드용) ---------- */
  function parseCsvText(text) {
    var rows = [], row = [], cur = '', inQ = false, i = 0;
    text = String(text || '').replace(/^\uFEFF/, '');
    while (i < text.length) {
      var ch = text[i];
      if (inQ) {
        if (ch === '"') {
          if (text[i + 1] === '"') { cur += '"'; i += 2; continue; }
          inQ = false; i++; continue;
        }
        cur += ch; i++; continue;
      }
      if (ch === '"') { inQ = true; i++; continue; }
      if (ch === ',') { row.push(cur); cur = ''; i++; continue; }
      if (ch === '\r') { i++; continue; }
      if (ch === '\n') { row.push(cur); cur = ''; rows.push(row); row = []; i++; continue; }
      cur += ch; i++;
    }
    if (cur.length || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (c) { return String(c).trim() !== ''; }); });
  }
  function decodeCsvBuffer(buf) {
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
    catch (e) { try { return new TextDecoder('euc-kr').decode(buf); } catch (e2) { return new TextDecoder('utf-8').decode(buf); } }
  }
  function readCsvFile(file) {
    if (file.arrayBuffer) return file.arrayBuffer().then(function (b) { return decodeCsvBuffer(b); });
    return new Promise(function (resolve, reject) {
      var fr = new FileReader();
      fr.onload = function () { resolve(String(fr.result || '')); };
      fr.onerror = function () { reject(new Error('파일을 읽지 못했습니다')); };
      fr.readAsText(file, 'utf-8');
    });
  }
  function normHeader(s) { return String(s || '').replace(/^\uFEFF/, '').replace(/\s+/g, '').replace(/[()_\-\[\]]/g, '').toLowerCase(); }

  function parseRenewalCsv(text) {
    var rows = parseCsvText(text);
    if (!rows.length) return { rows: [], errors: ['파일이 비어 있습니다.'] };
    var header = rows[0].map(normHeader);
    var ALIASES = {
      name: ['고객명', '법인명', '업체명', '상호', '거래처명', '고객사', '상호명'],
      segment: ['세그먼트', 'seg', '구분', '분류'],
      openedAt: ['개통일', '개통일자', '개통날짜', '가입일', '가입일자'],
      device: ['단말기', '기기', '단말기명', '모델', '모델명'],
      plan: ['요금제', '요금제명', '상품'],
      lines: ['회선수', '회선', '건수', '수량'],
      storeName: ['담당판매점', '판매점', '판매점명'],
      contact: ['연락처', '전화', '전화번호', '대표번호'],
      memo: ['메모', '비고'],
      address: ['주소', '사업장주소'],
      dx: ['동쪽거리m', '동쪽거리', 'dx', 'x'],
      dy: ['북쪽거리m', '북쪽거리', 'dy', 'y']
    };
    var idx = {};
    Object.keys(ALIASES).forEach(function (key) {
      idx[key] = -1;
      for (var c = 0; c < header.length; c++) {
        if (ALIASES[key].indexOf(header[c]) >= 0) { idx[key] = c; break; }
      }
    });
    if (idx.name < 0) return { rows: [], errors: ['「고객명」 또는 「법인명」 항목을 찾지 못했습니다. 첫 줄을 항목 이름으로 맞춰 주세요.'] };
    if (idx.openedAt < 0) return { rows: [], errors: ['「개통일」 항목을 찾지 못했습니다. 첫 줄을 항목 이름으로 맞춰 주세요.'] };
    var out = [], errors = [];
    for (var r = 1; r < rows.length; r++) {
      var cells = rows[r];
      var get = function (k) { return idx[k] >= 0 ? String(cells[idx[k]] == null ? '' : cells[idx[k]]).trim() : ''; };
      var name = get('name');
      if (!name) { errors.push((r + 1) + '행: 고객명이 비어 있어 건너뜁니다.'); continue; }
      var opened = parseDateOnly(get('openedAt'));
      if (!opened) { errors.push((r + 1) + '행: 개통일「' + get('openedAt') + '」을 날짜로 읽지 못해 건너뜁니다.'); continue; }
      var dx = parseFloat(get('dx').replace(/[^0-9.\-]/g, ''));
      var dy = parseFloat(get('dy').replace(/[^0-9.\-]/g, ''));
      out.push({
        id: 'csv-rn-' + (r + 1) + '-' + name.length,
        name: name,
        segment: normalizeSegmentValue(get('segment'), 'smb'),
        openedAt: opened,
        device: get('device'),
        plan: get('plan'),
        lines: Number(get('lines').replace(/[^0-9]/g, '')) || 1,
        storeName: get('storeName'),
        contact: get('contact'),
        address: get('address'),
        dx: isNaN(dx) ? null : dx,
        dy: isNaN(dy) ? null : dy,
        memo: get('memo')
      });
    }
    return { rows: out, errors: errors };
  }

  $('renewalUploadBtn').addEventListener('click', function () { $('renewalCsv').click(); });
  $('renewalCsv').addEventListener('change', function () {
    var file = $('renewalCsv').files && $('renewalCsv').files[0];
    if (!file) return;
    readCsvFile(file).then(function (text) {
      var parsed = parseRenewalCsv(text);
      if (!parsed.rows.length) {
        toast('반영할 행이 없습니다. ' + (parsed.errors[0] || 'CSV 항목 이름을 확인해 주세요'));
        $('renewalCsv').value = '';
        return;
      }
      SegData.getRenewalTargets().then(function (existing) {
        var merged = existing.slice();
        var added = 0, updated = 0;
        parsed.rows.forEach(function (n) {
          var hit = merged.filter(function (x) { return x.name === n.name && x.openedAt === n.openedAt; })[0];
          if (hit) {
            Object.keys(n).forEach(function (k) { if (n[k] !== '' && n[k] != null) hit[k] = n[k]; });
            updated++;
          } else { merged.push(n); added++; }
        });
        try { localStorage.setItem(SegData.STORAGE_KEYS.targets, JSON.stringify(merged)); } catch (e) {}
        toast('개통실적 CSV 반영: 신규 ' + added + '건 · 갱신 ' + updated + '건' + (parsed.errors.length ? ' (건너뜀 ' + parsed.errors.length + '행)' : ''));
        $('renewalCsv').value = '';
        loadRenewalData();
      });
    }).catch(function () { toast('CSV 파일을 읽지 못했습니다'); });
  });
  $('renewalSampleBtn').addEventListener('click', function () {
    var rows = [
      ['고객명', '세그먼트', '개통일', '단말기', '요금제', '회선수', '담당판매점', '연락처', '메모', '주소', '동쪽거리(m)', '북쪽거리(m)'],
      ['예시법인', '소상공인·법인', '2025-02-10', '갤럭시 S25', '법인 100GB', '5', '샘플판매점 A (강남)', '02-0000-0000', '새 CSV 양식 예시', '서울 강남구 테헤란로 100', '350', '-120'],
      ['해맑은어린이집', '키즈', '2025-03-05', '아이패드', '키즈 55', '3', '샘플판매점 A (강남)', '02-0000-0001', '', '서울 강남구 테헤란로1길 18', '-170', '150']
    ];
    var csv = '\uFEFF' + rows.map(function (r) {
      return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(',');
    }).join('\r\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = '개통실적_기변대상_샘플양식.csv';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
    toast('샘플 CSV 양식을 내려받습니다');
  });

  /* ---------- 초기화 ---------- */
  var inited = false;
  function initApp(session) {
    if (inited) return;
    inited = true;
    var loginId = session && session.accountId && session.accountId !== 'demo' ? session.accountId : null;
    SegData.getStore(loginId).then(function (store) {
      state.store = store;
      var el = $('storeName');
      el.textContent = store.name + (store.posCode ? ' · ' + store.posCode : '');
      if (store.org || store.agency) {
        el.title = [store.name, store.posCode, store.org, store.agency, store.agencyType].filter(Boolean).join(' · ');
      }
      el.setAttribute('data-store', store.name);
      /* 홍보물 기본 매장 정보 */
      ['popStore', 'instaStore'].forEach(function (id) { if ($(id) && !$(id).value) $(id).value = store.name; });
      ['popPhone', 'instaPhone'].forEach(function (id) { if ($(id) && !$(id).value) $(id).value = '02-1234-5678'; });
      ['popAddr', 'instaAddr'].forEach(function (id) { if ($(id) && !$(id).value) $(id).value = store.address || '서울 강남구 샘플로 1 (가상 주소)'; });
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
    applyPromoPreset('smb', true);
    renderComparison();
    loadRenewalData();
  }
  restoreSession();
})();
