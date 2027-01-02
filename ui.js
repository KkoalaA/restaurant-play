(function (global) {
  'use strict';

  var Core = global.MiniGameCore;
  var Sfx = global.TeaSfx;
  var Icons = global.TeaIcons;
  var catalog = (Core && Core.catalog) || { cards: [] };

  var viewport = document.getElementById('viewport');
  var app = document.getElementById('app');
  var fxLayer = document.getElementById('fx-layer');
  var overlay = document.getElementById('modal');
  var panel = document.getElementById('panel');
  var toastNode = document.getElementById('toast');

  function ico(name, cls) {
    return Icons && Icons.svg ? Icons.svg(name, cls) : '';
  }

  function relicIco(id, cls) {
    return Icons && Icons.relic ? Icons.relic(id, cls) : ico('star', cls);
  }

  function eventIco(id, cls) {
    return Icons && Icons.event ? Icons.event(id, cls) : ico('fire', cls);
  }

  var state = null;
  var screen = 'title';
  var speedMult = 1;
  var modalStack = [];
  var userPaused = false;
  var selectedRewardId = null;
  var filter = '饮品';
  var kinds = ['饮品', '员工', '设备'];

  var STAFF_IDS = {
    veteran: 1, student: 1, mixer: 1, prep: 1,
    enthusiast: 1, service: 1, promoter: 1, sales: 1
  };

  function topModal() {
    return modalStack.length ? modalStack[modalStack.length - 1] : null;
  }

  function clearModals() {
    modalStack = [];
    overlay.hidden = true;
    if (lastFocusEl && document.body && document.body.contains(lastFocusEl) && lastFocusEl.focus) {
      try { lastFocusEl.focus(); } catch (e) {}
    }
    lastFocusEl = null;
  }

  function isBizPaused() {
    return userPaused || modalStack.length > 0 || !!hiddenAt;
  }

  var rafId = null;
  var lastFrame = 0;
  var lastUiAt = 0;
  var lastSaveAt = 0;
  var hiddenAt = 0;
  var lastFocusEl = null;
  var toastTimer = null;

  var seenReceipts = 0;
  var seenEventSeq = 0;
  var seenOrderIds = {};
  var lastProcAt = {};
  var procTimers = {};
  var chargeTimers = {};
  var bizMountedDay = 0;
  var bizOrderSig = {};
  var bizTagSig = {};
  var bizPipSig = {};
  var soldShopSlots = {};
  var soldShopDay = 0;

  var META_KEY = 'tea-pwa-meta-v1';
  var PREFS_KEY = 'tea-pwa-prefs-v1';
  var GAME_VER = 'v1.8';

  function defaultMeta() {
    return {
      runs: 0,
      wins: 0,
      bestRunIncome: 0,
      bestDayIncome: 0,
      totalCups: 0,
      totalOrders: 0,
      seenCards: {},
      seenRelics: {},
      recentRuns: [],
      recordedRunKey: '',
      lastRunBest: false
    };
  }

  function loadMeta() {
    var base = defaultMeta();
    try {
      var raw = global.localStorage && global.localStorage.getItem(META_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      return Object.assign(base, parsed, {
        seenCards: (parsed.seenCards && typeof parsed.seenCards === 'object') ? parsed.seenCards : {},
        seenRelics: (parsed.seenRelics && typeof parsed.seenRelics === 'object') ? parsed.seenRelics : {},
        recentRuns: Array.isArray(parsed.recentRuns) ? parsed.recentRuns.slice(0, 10) : []
      });
    } catch (e) {
      return base;
    }
  }

  function saveMeta() {
    try {
      if (global.localStorage) global.localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (e) {}
  }

  function clearMeta() {
    meta = defaultMeta();
    try {
      if (global.localStorage) global.localStorage.removeItem(META_KEY);
    } catch (e) {}
  }

  function loadPrefs() {
    var base = { reducedFx: false };
    try {
      var raw = global.localStorage && global.localStorage.getItem(PREFS_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      return { reducedFx: !!parsed.reducedFx };
    } catch (e) {
      return base;
    }
  }

  function savePrefs() {
    try {
      if (global.localStorage) global.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  function applyPrefs() {
    if (document.body) {
      document.body.classList.toggle('reduced-fx', !!(prefs && prefs.reducedFx));
    }
  }

  var meta = loadMeta();
  var prefs = loadPrefs();
  applyPrefs();

  function collectionCount() {
    var cardMax = (catalog && catalog.cards ? catalog.cards.length : 23);
    var relicMax = (Core && Core.relics ? Core.relics.length : 12);
    var cardsSeen = 0;
    var relicsSeen = 0;
    Object.keys((meta && meta.seenCards) || {}).forEach(function (id) {
      if (card(id)) cardsSeen += 1;
    });
    Object.keys((meta && meta.seenRelics) || {}).forEach(function (id) {
      if ((Core.relics || []).some(function (r) { return r.id === id; })) relicsSeen += 1;
    });
    return { cards: cardsSeen, cardMax: cardMax, relics: relicsSeen, relicMax: relicMax, total: cardsSeen + relicsSeen, max: cardMax + relicMax };
  }

  function syncMetaFromState(s) {
    if (!s) return;
    var dirty = false;
    Object.keys(s.owned || {}).forEach(function (id) {
      var lv = Number(s.owned[id] || 0);
      if (lv > 0 && lv > Number(meta.seenCards[id] || 0)) {
        meta.seenCards[id] = lv;
        dirty = true;
      }
    });
    (s.relics || []).forEach(function (id) {
      if (!meta.seenRelics[id]) {
        meta.seenRelics[id] = 1;
        dirty = true;
      }
    });
    (s.history || []).forEach(function (r) {
      var inc = Math.round(Number(r && r.income || 0));
      if (inc > meta.bestDayIncome) {
        meta.bestDayIncome = inc;
        dirty = true;
      }
    });
    if (s.phase === 'won' || s.phase === 'lost') {
      var hist = s.history || [];
      var runInc = hist.reduce(function (n, r) { return n + Math.round(Number(r && r.income || 0)); }, 0);
      var runKey = [s.phase, s.day, hist.length, runInc, (s.relics || []).join(',')].join('|');
      if (meta.recordedRunKey !== runKey) {
        meta.recordedRunKey = runKey;
        meta.runs += 1;
        if (s.phase === 'won') meta.wins += 1;
        meta.lastRunBest = runInc > meta.bestRunIncome && runInc > 0;
        if (runInc > meta.bestRunIncome) meta.bestRunIncome = runInc;
        meta.totalCups += hist.reduce(function (n, r) { return n + Math.round(Number(r && r.cups || 0)); }, 0);
        meta.totalOrders += hist.reduce(function (n, r) { return n + Math.round(Number(r && r.orders || 0)); }, 0);
        (s.relics || []).forEach(function (id) { meta.seenRelics[id] = Number(meta.seenRelics[id] || 0) + 1; });
        var lineup = ((s.active && s.active['饮品']) || []).slice(0, 4);
        meta.recentRuns.unshift({
          won: s.phase === 'won',
          days: hist.length || s.day,
          income: runInc,
          drinks: lineup,
          relics: (s.relics || []).length,
          at: Date.now()
        });
        meta.recentRuns = meta.recentRuns.slice(0, 10);
        dirty = true;
      }
    }
    if (dirty) saveMeta();
  }

  function onceTip(key, message) {
    var k = 'tea-pwa-tip-' + key;
    try {
      if (global.localStorage && global.localStorage.getItem(k) === '1') return;
      if (global.localStorage) global.localStorage.setItem(k, '1');
    } catch (e) {}
    showToast(message);
  }

  function E(v) {
    return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function money(v) {
    return '¥' + Math.round(Number(v || 0)).toLocaleString('zh-CN');
  }

  function isDarkHex(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
    if (!m) return false;
    var n = parseInt(m[1], 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) < 158;
  }

  function card(id) {
    for (var i = 0; i < catalog.cards.length; i += 1) {
      if (catalog.cards[i].id === id) return catalog.cards[i];
    }
    return null;
  }

  function nameOf(id) {
    var c = card(id);
    return c ? c.name : id || '';
  }

  function artPath(id) {
    var c = card(id);
    if (!c || !c.art_path) return '';
    return './assets/art/' + c.art_path.replace(/^.*\//, '').replace(/\.png$/i, '.webp');
  }

  function artImg(id) {
    var src = artPath(id);
    return src ? '<img src="' + E(src) + '" alt="' + E(nameOf(id)) + '" draggable="false">' : '';
  }

  function artFaceImg(id) {
    var c = card(id);
    if (c && c.kind === '员工' && STAFF_IDS[id]) {
      return '<img class="staff-face-img" src="./assets/art/' + E(id) + '-face.webp" alt="' + E(nameOf(id)) + '" draggable="false">';
    }
    return artImg(id);
  }

  function themeFor(c) {
    if (!c) return { cls: 'tea', burst: 'burst-tea' };
    if (c.kind === '员工') return { cls: 'staff', burst: 'burst-staff' };
    if (c.kind === '设备') return { cls: 'gear', burst: 'burst-gear' };
    if (c.line === '奶茶') return { cls: 'milk', burst: 'burst-milk' };
    if (c.line === '果茶') return { cls: 'fruit', burst: 'burst-fruit' };
    return { cls: 'tea', burst: 'burst-tea' };
  }

  function btn(label, action, arg, cls, disabled, ariaLabel) {
    return (
      '<button type="button" data-action="' + E(action) +
      '" data-arg="' + E(JSON.stringify(arg || {})) +
      '" class="btn ' + E(cls || '') + '"' +
      (ariaLabel ? ' aria-label="' + E(ariaLabel) + '"' : '') +
      (disabled ? ' disabled' : '') + '>' + label + '</button>'
    );
  }

  function statText(v, info) {
    if (Number(v) >= 999) return '未获得';
    var val = (info.display === 'reduction' ? 1 - v : v) * (info.unit === '%' ? 100 : 1);
    return info.unit === '¥' ? money(val) : Number(Number(val).toFixed(2)) + E(info.unit || '');
  }

  function hideToast() {
    clearTimeout(toastTimer);
    if (toastNode) toastNode.className = 'toast';
  }

  function showToast(text) {
    toastNode.textContent = text;
    toastNode.className = 'toast show';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastNode.className = 'toast'; }, 2600);
  }

  function sfxBtn() {
    var muted = Sfx && Sfx.isMuted();
    return btn(ico(muted ? 'sound_off' : 'sound_on'), 'toggleSfx', {}, 'icon-btn quiet', false, muted ? '开启音效' : '关闭音效');
  }

  function findUpgrade(c, uid) {
    for (var i = 0; i < c.upgrades.length; i += 1) {
      if (c.upgrades[i].id === uid) return c.upgrades[i];
    }
    return null;
  }

  function hasProgress() {
    return !!state && (
      state.day > 1 ||
      state.phase !== 'prep' ||
      (state.history || []).length > 0 ||
      Object.keys(state.owned || {}).length > 0 ||
      state.cash !== 120
    );
  }

  function shopStatLabel(c, nextLv) {
    var idx = Math.max(0, Math.min(8, nextLv - 1));
    var val = c.ordinary_growth[idx];
    if (c.kind === '饮品') return '¥' + val + '/' + c.seconds + 's';
    if (c.kind === '员工') return '时长+' + val + 's';
    return '效率+' + Math.round(val * 100) + '%';
  }

  function coveredLinesHtml() {
    var cov = state.covered_lines || { '纯茶': false, '奶茶': false, '果茶': false };
    var meta = [
      { key: '纯茶', cls: 'tea' },
      { key: '奶茶', cls: 'milk' },
      { key: '果茶', cls: 'fruit' }
    ];
    return '<span class="line-dots" title="当前菜单品类">' +
      meta.map(function (m) {
        return '<span class="line-dot ' + m.cls + (cov[m.key] ? ' on' : '') + '">' + m.key[0] + '</span>';
      }).join('') +
    '</span>';
  }

  function headerHtml(subtitle, showSpeed) {
    var isBiz = state.phase === 'business';
    return (
      '<header class="topbar">' +
        '<div class="topbar-title">' +
          '<span class="eyebrow">街角茶铺</span>' +
          '<h1>' + E(subtitle) + '</h1>' +
        '</div>' +
        (isBiz && showSpeed
          ? '<button type="button" id="pause-btn" data-paused="' + (userPaused ? '1' : '0') + '" class="btn icon-btn ' + (userPaused ? 'amber' : 'quiet') + '" data-action="togglePause" aria-label="' + (userPaused ? '继续营业' : '暂停营业') + '">' + ico(userPaused ? 'play' : 'pause') + '</button>' +
            '<button type="button" class="speed-btn ' + (speedMult === 2 ? 'fast' : '') + '" data-action="toggleSpeed" aria-label="切换营业倍速">' + speedMult + '×</button>'
          : '<button type="button" class="coin-badge" data-action="kwTip" data-arg="' + E(JSON.stringify({ k: '利息' })) + '" aria-label="现金与存款利息">' +
              '<span class="coin-dot">¥</span>' + Math.round(Number(state.cash || 0)).toLocaleString('zh-CN') +
            '</button>') +
        (!isBiz ? btn(ico('help'), 'help', {}, 'icon-btn quiet', false, '玩法教程') : '') +
        sfxBtn() +
        btn(ico('menu'), 'menu', {}, 'icon-btn quiet', false, '打开菜单') +
      '</header>'
    );
  }

  function relicStripHtml() {
    var list = state.relic_infos || [];
    if (!list.length) return '';
    return '<div class="relic-strip">' +
      list.map(function (r) {
        var extra = '';
        if (r.id === 'refresh_gold' && state.refreshGoldCount > 0) {
          extra = ' +¥' + Math.min(6, state.refreshGoldCount * 0.5).toFixed(1).replace(/\.0$/, '');
        }
        var bg = r.color || '#FFCF48';
        var darkCls = isDarkHex(bg) ? ' dark-bg' : '';
        return '<button type="button" class="relic-chip' + darkCls + '" style="background:' + E(bg) +
          '" data-action="relicDetail" data-arg="' + E(JSON.stringify({ id: r.id })) + '">' +
          relicIco(r.id) + ' ' + E(r.name) + E(extra) + '</button>';
      }).join('') +
    '</div>';
  }

  function eventStripHtml() {
    var due = Math.min(16, Math.ceil(state.day / 4) * 4);
    var rents = (Core.constants && Core.constants.RENTS) || { 4: 240, 8: 980, 12: 3300, 16: 8800 };
    var dueRent = rents[due] || 120;
    var cashNow = Math.round(Number(state.cash || 0));
    var left = due - state.day;
    var rentPct = Math.max(0, Math.min(100, Math.round((cashNow / dueRent) * 100)));
    var enoughRent = cashNow >= dueRent;
    var urgentRent = !enoughRent && left <= 1;
    var focusName = ['纯茶', '奶茶', '果茶'][Number(state.focus || 0)];
    var ev = state.event_info;
    var boss = state.boss_info;
    var bossToday = left === 0;

    return (
      '<div class="banner-strip">' +
        '<div class="news-bar ' + (bossToday ? 'boss-today' : '') + (urgentRent ? ' rent-urgent' : '') + '">' +
          '<div class="news-bar-top">' +
            '<span>' + (bossToday ? ico('fire') + ' 今日交租 ' + money(dueRent) : ico('calendar') + ' ' + left + '天后交租 ' + money(dueRent)) +
              (state.carry > 0 ? ' <span class="carry-pill">含继承+' + state.carry + 's</span>' : '') +
              (state.interest_preview > 0 ? ' <button type="button" class="int-tag" data-action="kwTip" data-arg="' + E(JSON.stringify({ k: '利息' })) + '">息+¥' + state.interest_preview + '</button>' : '') +
            '</span>' +
            '<button type="button" class="news-pill" data-action="focusDetail">' + E(focusName) + '热卖</button>' +
          '</div>' +
          '<div class="rent-progress-row">' +
            '<div class="rent-progress-track"><div class="rent-progress-fill ' + (enoughRent ? 'ok' : (urgentRent ? 'warn' : '')) + '" style="width:' + rentPct + '%"></div></div>' +
            '<span class="rent-progress-txt ' + (enoughRent ? 'ok' : (urgentRent ? 'warn' : '')) + '">' +
              (enoughRent ? '已够交租 ✓' : (left <= 1 ? '还差 ' + money(dueRent - cashNow) : money(cashNow) + '/' + money(dueRent))) +
            '</span>' +
          '</div>' +
        '</div>' +
        '<div class="event-row">' +
          (ev ? '<button type="button" class="event-sticker ' + E(ev.tone || 'good') + '" data-action="eventDetail" data-arg="' + E(JSON.stringify({ kind: 'day' })) + '">' +
            '<span class="ev-ico">' + eventIco(ev.id) + '</span>' +
            '<span class="ev-text"><b>' + E(ev.name) + '</b><small>' + E(ev.summary) + '</small></span>' +
          '</button>' : '') +
          (!bossToday && boss ? '<button type="button" class="event-sticker boss" data-action="eventDetail" data-arg="' + E(JSON.stringify({ kind: 'boss' })) + '">' +
            '<span class="ev-ico">' + eventIco(boss.id) + '</span>' +
            '<span class="ev-text"><b>D' + due + ' ' + E(boss.name) + '</b><small>点看大考规则</small></span>' +
          '</button>' : '') +
        '</div>' +
        relicStripHtml() +
      '</div>'
    );
  }

  function supportRowHtml(kind, live) {
    var ids = (state.active && state.active[kind]) || [];
    var cls = kind === '员工' ? 'staff' : 'gear';
    var kIdx = kind === '员工' ? 1 : 2;
    var cap = (state.caps && state.caps[kIdx]) || 1;
    var slots = [];
    for (var i = 0; i < 3; i += 1) {
      if (i < ids.length) {
        var id = ids[i];
        var lv = state.owned[id] || 1;
        slots.push(
          '<button type="button" data-support="' + E(id) + '" class="support-card ' + cls + '" data-action="detail" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
            artImg(id) +
            '<span class="sc-text"><b>' + E(nameOf(id)) + '</b><small>Lv.' + lv + '</small></span>' +
          '</button>'
        );
      } else if (i < cap) {
        if (live) {
          slots.push('<div class="support-slot empty">空位</div>');
        } else {
          slots.push('<button type="button" class="support-slot empty" data-action="roster" data-arg="' + E(JSON.stringify({ kind: kind })) + '">+空位</button>');
        }
      } else {
        slots.push('<div class="support-slot locked" aria-label="扩店解锁">' + ico('lock') + '</div>');
      }
    }
    return '<div class="support-row"><span class="support-label">' + kind.split('').map(function (ch) { return '<span>' + ch + '</span>'; }).join('') + '</span><div class="support-list">' + slots.join('') + '</div></div>';
  }

  function renderTitle() {
    syncMetaFromState(state);
    var progress = hasProgress();
    var col = collectionCount();
    var activeDrinks = ((state && state.active && state.active['饮品']) || []).slice(0, 3);
    var defaults = ['brown', 'jasmine', 'grape'];
    var showcase = progress && activeDrinks.length ? activeDrinks.slice() : [];
    for (var di = 0; showcase.length < 3 && di < defaults.length; di += 1) {
      if (showcase.indexOf(defaults[di]) < 0) showcase.push(defaults[di]);
    }
    var slots = [
      { id: showcase[0], pos: 'left' },
      { id: showcase[1], pos: 'mid' },
      { id: showcase[2], pos: 'right' }
    ];
    var statusText = progress ? ('经营中 · 第 ' + state.day + ' 天') : '街角开张 · 十六日挑战';
    var licenseText = meta.runs > 0
      ? ('通关 ' + meta.wins + ' 次 · 最佳 ' + money(meta.bestRunIncome) + ' · 图鉴 ' + col.total + '/' + col.max)
      : ('新晋店长 · 图鉴 ' + col.total + '/' + col.max + ' · 点看履历');

    var html =
      '<div class="app-shell title-shell">' +
        '<div class="title-screen">' +
          '<div class="shop-awning" aria-hidden="true">' +
            '<div class="awning-scallops"></div>' +
          '</div>' +
          '<div class="title-corner-acts">' +
            sfxBtn() +
            btn(ico('settings'), 'settings', {}, 'icon-btn quiet', false, '游戏设置') +
          '</div>' +
          '<div class="title-signboard">' +
            '<span class="title-status-pill' + (progress ? ' live' : '') + '">' + E(statusText) + '</span>' +
            '<h1>街角茶铺</h1>' +
            '<p>把一间小店，经营成整条街的爆款！</p>' +
          '</div>' +
          '<div class="title-window">' +
            '<div class="title-collage">' +
              slots.map(function (it) {
                var c = card(it.id);
                var th = themeFor(c);
                return '<div class="title-cup-sticker ' + it.pos + ' ' + th.burst + '">' + artImg(it.id) + '</div>';
              }).join('') +
            '</div>' +
            '<div class="title-counter-ledge" aria-hidden="true"></div>' +
          '</div>' +
          '<button type="button" class="title-license" data-action="records">' +
            '<span class="tl-ico">' + ico('trophy') + '</span>' +
            '<span class="tl-txt">' + E(licenseText) + '</span>' +
            '<span class="tl-arrow">' + ico('chev_down') + '</span>' +
          '</button>' +
          '<div class="title-actions">' +
            (progress
              ? btn('<span class="title-cta-main">继续经营 · 第 ' + state.day + ' 天 ' + ico('play') + '</span><span class="title-cash-pill">' + money(state.cash) + '</span>', 'resume', {}, 'primary title-cta-btn')
              : btn('开门营业 ' + ico('play'), 'resume', {}, 'primary')) +
            '<div class="title-dock">' +
              btn(ico('book') + '<span>图鉴</span>', 'album', {}, 'amber') +
              btn(ico('trophy') + '<span>战绩</span>', 'records', {}, 'quiet') +
              btn(ico('help') + '<span>教程</span>', 'help', {}, 'quiet') +
            '</div>' +
            (progress ? btn('开启新的一局', 'reset', {}, 'quiet title-new-btn') : '') +
          '</div>' +
          '<div class="title-ver">街角茶铺 · ' + E(GAME_VER) + '</div>' +
        '</div>' +
      '</div>';
    app.innerHTML = html;
  }

  function renderPrep() {
    var drinks = state.active['饮品'] || [];
    var drinkCap = (state.caps && state.caps[0]) || 1;
    var benchCount = Number(state.bench_count || 0);
    var isFirstDayGuide = state.day === 1 && !(state.history || []).length;
    var drinksHtml = '';

    if (!drinks.length) {
      drinksHtml = '<div class="prep-empty"><span>' + ico('cup') + '</span><b>先从下方货架买一杯饮品</b><small>买下就能开始营业啦！</small></div>';
    } else if (drinks.length === 1 && drinkCap === 1) {
      var sid = drinks[0];
      var sc = card(sid);
      var sth = themeFor(sc);
      var slv = state.owned[sid] || 1;
      var scur = state.current_stats && state.current_stats[sid];
      var sResCnt = ((state.selected && state.selected[sid]) || []).length;
      drinksHtml =
        '<button type="button" class="prep-drink-card single-horiz" data-action="detail" data-arg="' + E(JSON.stringify({ id: sid })) + '">' +
          '<div class="prep-art-box ' + sth.burst + '">' + artImg(sid) + '</div>' +
          '<div class="prep-single-info">' +
            '<div class="prep-single-head"><b>' + E(sc.name) + '</b><span class="lv-pill ' + sth.cls + '">Lv.' + slv + '</span></div>' +
            '<div class="prep-single-meta">' + E(sc.line) + '</div>' +
            '<div class="prep-single-stat">售价 ' + money(scur ? scur.sale : sc.ordinary_growth[slv - 1]) + ' · ' + Number((scur ? scur.seconds : sc.seconds).toFixed(2)) + 's/杯</div>' +
            '<small class="prep-single-sub">' + (sResCnt > 0 ? '已选 ' + sResCnt + ' 项研发' : '点看详情与成长') + '</small>' +
          '</div>' +
        '</button>';
    } else {
      drinksHtml = drinks.map(function (id) {
        var c = card(id);
        var th = themeFor(c);
        var lv = state.owned[id] || 1;
        var cur = state.current_stats && state.current_stats[id];
        var sale = cur ? cur.sale : c.ordinary_growth[lv - 1];
        return (
          '<button type="button" class="prep-drink-card multi-horiz" data-action="detail" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
            '<div class="prep-art-box ' + th.burst + '">' + artImg(id) + '</div>' +
            '<div class="prep-multi-info">' +
              '<b>' + E(c.name) + '</b>' +
              '<div class="prep-multi-meta">' +
                '<span class="lv-pill ' + th.cls + '">Lv.' + lv + '</span>' +
                '<small>' + money(sale) + '</small>' +
              '</div>' +
            '</div>' +
          '</button>'
        );
      }).join('');
    }

    if (drinks.length > 0 && drinks.length < drinkCap) {
      var openDrinkSlots = drinkCap - drinks.length;
      for (var di = 0; di < openDrinkSlots; di += 1) {
        drinksHtml +=
          '<button type="button" class="prep-drink-slot empty" data-action="roster" data-arg="' + E(JSON.stringify({ kind: '饮品' })) + '">' +
            '<span>+ 空位</span>' +
            '<small>' + (benchCount > 0 ? '点此上阵' : '可买新饮品') + '</small>' +
          '</button>';
      }
    }

    if (soldShopDay !== state.day) {
      soldShopSlots = {};
      soldShopDay = state.day;
    }

    var shelfHtml = (state.shop || []).map(function (id, i) {
      if (id) delete soldShopSlots[i];
      if (!id) {
        var sold = soldShopSlots[i];
        var sc = sold ? card(sold.id) : null;
        if (sc) {
          var sTh = themeFor(sc);
          var stampLabel = sold.wasOwned ? ('已升级 Lv.' + sold.newLv) : '已购入';
          return (
            '<div class="shop-card sold has-ghost">' +
              '<div class="shop-sold-ghost" aria-hidden="true">' +
                '<div class="shop-art ' + sTh.burst + '">' + artImg(sold.id) + '</div>' +
                '<div class="shop-meta"><b>' + E(sc.name) + '</b><small>Lv.' + sold.newLv + '</small></div>' +
              '</div>' +
              '<span class="sold-stamp' + (sold.wasOwned ? ' is-upg' : '') + '">' + ico('check') + ' ' + E(stampLabel) + '</span>' +
            '</div>'
          );
        }
        return (
          '<div class="shop-card sold">' +
            '<span class="sold-stamp">' + ico('check') + ' 已售出</span>' +
            '<small class="sold-sub">刷新货架补货</small>' +
          '</div>'
        );
      }
      var c = card(id);
      var th = themeFor(c);
      var own = state.owned[id] || 0;
      var price = (state.shop_prices && state.shop_prices[i]) || c.purchase_price;
      var nextLv = own + 1;
      var isEvo = own > 0 && [3, 6, 9].indexOf(nextLv) >= 0;
      var isOwnedUpg = own > 0 && own < 9 && !isEvo;
      var locked = !!state.locked[i];
      var canBuy = state.cash >= price && own < 9;
      var buyLabel;
      var buyCls = 'buy-btn';
      if (own >= 9) buyLabel = '已满级';
      else if (state.cash < price) buyLabel = '差 ' + money(price - state.cash);
      else if (isEvo) {
        buyCls += ' is-evo';
        buyLabel = ico('star') + ' 研发 ' + money(price);
      } else if (isOwnedUpg) {
        buyCls += ' is-upg';
        buyLabel = '↑ 升级 ' + money(price);
      } else {
        buyLabel = '购买 ' + money(price);
      }

      return (
        '<article class="shop-card ' + (locked ? 'locked ' : '') + (isEvo ? 'evo-ready' : (isOwnedUpg ? 'owned-upg' : '')) + '">' +
          (isEvo ? '<span class="evo-badge">' + (Icons && Icons.burstBg ? Icons.burstBg('#FFE93B') : '') + '<span class="evo-txt">可研发<br>Lv.' + nextLv + '!</span></span>' : (isOwnedUpg ? '<span class="upg-badge">↑ 升级</span>' : '')) +
          '<button type="button" class="shop-card-hit" data-action="detail" data-arg="' + E(JSON.stringify({ id: id, shopSlot: i })) + '">' +
            '<div class="shop-art ' + th.burst + '">' + artImg(id) + '</div>' +
            '<div class="shop-meta">' +
              '<b>' + E(c.name) + '</b>' +
              '<small class="' + (own ? 'upg' : '') + '">' + (own ? 'Lv.' + own + '→' + Math.min(9, nextLv) : E(c.line || c.kind)) + '</small>' +
              '<span class="shop-stat-tag">' + E(shopStatLabel(c, Math.min(9, nextLv))) + '</span>' +
            '</div>' +
          '</button>' +
          '<div class="shop-acts">' +
            '<button type="button" class="' + buyCls + '" data-action="buy" data-arg="' + E(JSON.stringify({ slot: i })) + '"' + (canBuy ? '' : ' disabled') + '>' +
              buyLabel +
            '</button>' +
            '<button type="button" class="lock-btn ' + (locked ? 'on' : '') + '" data-action="lock" data-arg="' + E(JSON.stringify({ slot: i })) + '" aria-label="' + (locked ? '取消锁定' : '锁定此卡') + '">' + ico(locked ? 'lock' : 'unlock') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var refreshFee = state.refresh_fee || 0;
    var refreshText = refreshFee === 0 ? '免费刷新' + (state.freeLeft > 1 ? '×' + state.freeLeft : '') : '刷新 ¥' + refreshFee;
    var drinkGridCount = drinks.length === 0 ? 1 : (drinks.length + Math.max(0, drinkCap - drinks.length));
    var prepCountCls = (drinks.length === 1 && drinkCap === 1) ? 'count-1' : ('count-' + Math.min(4, drinkGridCount));

    app.innerHTML =
      '<div class="app-shell prep">' +
        headerHtml('第 ' + state.day + ' 天 · 备店', false) +
        '<div class="prep-scroll">' +
          eventStripHtml() +
          '<section class="counter-mat">' +
            '<div class="mat-head">' +
              '<div class="mat-head-left">' +
                '<div class="mat-title">我的茶铺 <small>Lv.' + state.store + '</small></div>' +
                '<span class="cap-pill">饮品 ' + drinks.length + '/' + drinkCap + '</span>' +
                coveredLinesHtml() +
              '</div>' +
              '<div class="mat-actions">' +
                '<span class="btn-wrap-badge">' +
                  btn('阵容', 'roster', {}, 'quiet') +
                  (benchCount > 0 ? '<span class="btn-count-dot">' + benchCount + '</span>' : '') +
                '</span>' +
                btn(state.expand ? '扩店 ¥' + state.expand : '已满级', 'expansion', {}, 'quiet', !state.expand) +
              '</div>' +
            '</div>' +
            '<div class="prep-drinks ' + prepCountCls + '">' + drinksHtml + '</div>' +
            '<div class="support-tray">' +
              supportRowHtml('员工', false) +
              supportRowHtml('设备', false) +
            '</div>' +
          '</section>' +
          '<section class="shop-shelf' + (isFirstDayGuide && !drinks.length ? ' cta-guide-box' : '') + '">' +
            '<div class="shelf-head">' +
              '<span class="shelf-title">今日货架 · 同名自动升级</span>' +
              ((state.relics || []).indexOf('bargain_badge') >= 0 ? '<span class="news-pill">贵宾折扣生效</span>' : '') +
            '</div>' +
            '<div class="shelf-grid">' + shelfHtml + '</div>' +
          '</section>' +
        '</div>' +
        '<footer class="footer-bar">' +
          btn(refreshText, 'refresh', {}, 'amber refresh-cta', state.cash < refreshFee) +
          btn('开始营业 ' + ico('play'), 'start', {}, 'primary start-cta' + (isFirstDayGuide && drinks.length > 0 ? ' cta-guide' : ''), !drinks.length || !!state.pending) +
        '</footer>' +
      '</div>';
    bizMountedDay = 0;
  }

  function orderTokenHtml(o, isHead, isNew) {
    var q = o.estQuality || 'normal';
    var lineCls = o.reqLine === '纯茶' ? 'tea' : (o.reqLine === '奶茶' ? 'milk' : 'fruit');
    var lineShort = o.reqLine ? o.reqLine[0] : '茶';
    var arg = {
      id: o.id,
      drink: o.drink,
      cups: o.cups,
      done: o.done || 0,
      student: o.student,
      reqLine: o.reqLine,
      grade: o.grade,
      lineLevel: o.lineLevel,
      effGrade: o.effGrade,
      gradeOk: o.gradeOk,
      lineOk: o.lineOk,
      redirected: !!o.redirected,
      coldBrew: !!o.coldBrew,
      estQuality: q
    };
    return (
      '<button type="button" class="order-token q-' + E(q) + (isHead ? ' head' : '') + (isNew ? ' entering' : '') + '" data-action="order" data-arg="' + E(JSON.stringify(arg)) + '">' +
        '<span class="order-avatar ' + (o.student ? 'student' : '') + '">' + (o.student ? '学' : '客') + '</span>' +
        '<b>' + o.cups + '杯</b>' +
        '<span class="order-line ' + lineCls + '">' + lineShort + '</span>' +
        '<span class="order-lv">L' + o.grade + '</span>' +
      '</button>'
    );
  }

  function mountBusiness() {
    userPaused = false;
    hideToast();
    var b = state.business;
    var drinks = state.active['饮品'] || [];
    var lanesHtml = drinks.map(function (id) {
      var c = card(id);
      var th = themeFor(c);
      var lv = state.owned[id] || 1;
      return (
        '<article class="lane-card ' + th.cls + '" data-lane="' + E(id) + '">' +
          '<button type="button" class="lane-art-col ' + th.burst + '" data-action="detail" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
            artImg(id) +
          '</button>' +
          '<div class="lane-body">' +
            '<div class="lane-head">' +
              '<div class="lane-name"><b>' + E(c.name) + '</b><span class="lv-pill ' + th.cls + '">Lv.' + lv + '</span></div>' +
              '<div class="lane-tags" data-tags="' + E(id) + '"></div>' +
            '</div>' +
            '<div class="bar-wrap" data-barwrap="' + E(id) + '"><div class="bar-fill" data-bar="' + E(id) + '"></div><div class="bar-pips" data-pips="' + E(id) + '"></div></div>' +
            '<div class="order-row" data-orders="' + E(id) + '"></div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    app.innerHTML =
      '<div class="app-shell business">' +
        headerHtml('第 ' + state.day + ' 天 · 营业中', true) +
        '<div class="biz-stats">' +
          '<div class="stat-chip time" id="chip-time"><small>剩余时间</small><b id="val-time">' + Math.max(0, b.limit - b.elapsed).toFixed(1) + '秒</b></div>' +
          '<div class="stat-chip income"><small>今日收入</small><b id="val-income">' + money(b.income) + '</b></div>' +
          '<div class="stat-chip"><small>剩余顾客</small><b id="val-remain">' + (b.remaining || 0) + '位</b></div>' +
        '</div>' +
        '<section class="biz-stage">' +
          '<div class="biz-drinks count-' + drinks.length + '">' + lanesHtml + '</div>' +
          '<div class="support-tray">' +
            supportRowHtml('员工', true) +
            supportRowHtml('设备', true) +
          '</div>' +
          '<div class="biz-pause-mask" id="biz-pause-mask" hidden>' +
            '<div class="biz-pause-card">' +
              '<h3>营业已暂停</h3>' +
              '<p>准备好了随时继续，订单进度已保留</p>' +
              btn('继续营业 ' + ico('play'), 'togglePause', {}, 'primary') +
            '</div>' +
          '</div>' +
        '</section>' +
        '<footer class="footer-bar">' +
          '<span class="footer-note" id="biz-note">全自动制作中…</span>' +
          btn('营收 <span id="bill-cnt">' + (b.receipts || []).length + '</span>', 'bill', {}, 'quiet') +
        '</footer>' +
      '</div>';

    bizMountedDay = state.day;
    seenReceipts = (b.receipts || []).length;
    var initEvs = b.events || [];
    seenEventSeq = Number(b.eventSeq || (initEvs.length ? (initEvs[initEvs.length - 1].seq || initEvs.length) : 0));
    seenOrderIds = {};
    bizOrderSig = {};
    bizTagSig = {};
    bizPipSig = {};
    lastProcAt = {};
    Object.keys(procTimers).forEach(function (k) { clearTimeout(procTimers[k]); });
    procTimers = {};
    Object.keys(chargeTimers).forEach(function (k) { clearTimeout(chargeTimers[k]); });
    chargeTimers = {};
    fxLayer.innerHTML = '';
  }

  function spawnPayoutPop(drinkId, receipt) {
    var laneEl = app.querySelector('[data-lane="' + drinkId + '"]');
    var vpRect = viewport.getBoundingClientRect();
    var x = vpRect.width / 2;
    var y = vpRect.height * 0.35;
    if (laneEl) {
      var r = laneEl.getBoundingClientRect();
      x = r.left - vpRect.left + Math.min(r.width * 0.68, r.width - 70);
      y = Math.max(114, r.top - vpRect.top + r.height * 0.42);
    }
    var cls = receipt.crit ? 'crit' : receipt.quality;
    var qLabel = receipt.batchCount > 1
      ? ('连出×' + receipt.batchCount + '单')
      : (receipt.crit
        ? ico('crit') + '暴击!'
        : { normal: '完成', satisfied: '满意!', perfect: ico('star') + '完美!' }[receipt.quality]);
    var node = document.createElement('div');
    node.className = 'payout-pop ' + cls;
    node.style.left = x + 'px';
    node.style.top = y + 'px';
    if ((cls === 'perfect' || cls === 'crit') && Icons && Icons.burstBg) {
      node.innerHTML =
        Icons.burstBg(cls === 'crit' ? '#EC5F43' : '#FFE93B') +
        '<span class="pop-inner"><small>' + qLabel + '</small>+' + money(receipt.amount) + '</span>';
    } else {
      node.innerHTML = '<small>' + qLabel + '</small>+' + money(receipt.amount);
    }
    fxLayer.appendChild(node);
    setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 1180);
  }

  function spawnZapOnLane(drinkId, ev) {
    if (prefs && prefs.reducedFx && ev.kind !== 'crit' && ev.kind !== 'summon' && ev.kind !== 'combo') return;
    var laneEl = app.querySelector('[data-lane="' + drinkId + '"]');
    if (!laneEl) return;
    if (ev.kind === 'charge') {
      if (chargeTimers[drinkId]) clearTimeout(chargeTimers[drinkId]);
      laneEl.classList.remove('charged');
      void laneEl.offsetWidth;
      laneEl.classList.add('charged');
      chargeTimers[drinkId] = setTimeout(function () {
        laneEl.classList.remove('charged');
        delete chargeTimers[drinkId];
      }, 380);
      var barWrapEl = laneEl.querySelector('[data-barwrap="' + drinkId + '"]');
      if (barWrapEl) {
        barWrapEl.querySelectorAll('.bar-charge-sweep').forEach(function (el) {
          if (el.parentNode) el.parentNode.removeChild(el);
        });
        var sweep = document.createElement('span');
        sweep.className = 'bar-charge-sweep';
        barWrapEl.appendChild(sweep);
        setTimeout(function () { if (sweep.parentNode) sweep.parentNode.removeChild(sweep); }, 420);
      }
      if (ev.prepSpent > 0) {
        var prepTag = laneEl.querySelector('.mini-tag.prep');
        if (prepTag) {
          prepTag.classList.remove('prep-spent');
          void prepTag.offsetWidth;
          prepTag.classList.add('prep-spent');
          setTimeout(function () { prepTag.classList.remove('prep-spent'); }, 440);
        }
      }
    }
    laneEl.querySelectorAll('.zap-pop').forEach(function (oldTag) {
      if (oldTag.parentNode) oldTag.parentNode.removeChild(oldTag);
    });
    var tag = document.createElement('span');
    var tagCls = 'zap-pop';
    var val = Number(ev.value || 0).toFixed(1).replace(/\.0$/, '');
    if (ev.kind === 'crit') {
      tag.innerHTML = ico('crit') + '暴击!';
    } else if (ev.kind === 'summon') {
      tagCls += ' summon';
      tag.textContent = '+1新客!';
    } else if (ev.kind === 'combo') {
      tagCls += ' combo';
      tag.innerHTML = ico('bolt') + '连击 +¥' + Math.round(ev.value || 6);
    } else if (ev.kind === 'pulse_prep') {
      tagCls += ' prep-up';
      tag.textContent = '+1 备料';
    } else if (ev.kind === 'pulse_cash') {
      tagCls += ' combo';
      tag.textContent = '增压 +¥' + Math.round(ev.value || 4);
    } else if (ev.kind === 'charge') {
      if (ev.coldBrew) {
        tagCls += ' cold-brew';
        var cbPctZap = (state && state.business && state.business.coldBrewPct !== undefined) ? state.business.coldBrewPct : 35;
        tag.innerHTML = ico('bolt') + '冷萃 +' + val + 's · +' + cbPctZap + '%';
      } else if (ev.prepSpent > 0) {
        tag.innerHTML = ico('bolt') + '榨料-' + ev.prepSpent + ' +' + val + 's';
      } else {
        tag.innerHTML = ico('bolt') + '充能 +' + val + 's';
      }
    } else {
      tag.innerHTML = '↑ 加速 +' + val + 's';
    }
    tag.className = tagCls;
    laneEl.appendChild(tag);
    setTimeout(function () { if (tag.parentNode) tag.parentNode.removeChild(tag); }, 980);
  }

  function triggerLinkFx(sourceId, targetId, evKind, evVal, evFxOnly) {
    var srcEl = app.querySelector('[data-support="' + sourceId + '"]');
    var dstEl = !evFxOnly ? app.querySelector('[data-lane="' + targetId + '"]') : null;
    if (srcEl) {
      if (procTimers[sourceId]) clearTimeout(procTimers[sourceId]);
      srcEl.classList.remove('proc');
      void srcEl.offsetWidth;
      srcEl.classList.add('proc');
      procTimers[sourceId] = setTimeout(function () {
        srcEl.classList.remove('proc');
        delete procTimers[sourceId];
      }, 560);
      var oldFloat = srcEl.querySelector('.proc-float');
      if (oldFloat && oldFloat.parentNode) oldFloat.parentNode.removeChild(oldFloat);
      var badge = document.createElement('span');
      badge.className = 'proc-float';
      if (evKind === 'summon') badge.textContent = '+1客';
      else if (evKind === 'guest_in') badge.textContent = '拉客到店';
      else if (evKind === 'combo') badge.textContent = '连击+¥' + Math.round(evVal || 6);
      else if (evKind === 'pulse_prep' || evKind === 'prep_up') badge.textContent = '+' + Math.max(1, Math.round(evVal || 1)) + '备料';
      else if (evKind === 'pulse_cash') badge.textContent = '增压+¥' + Math.round(evVal || 4);
      else if (evKind === 'addon') badge.textContent = '+1杯';
      else if (evKind === 'tip') badge.textContent = '+¥' + Math.round(evVal || 1);
      else if (evKind === 'heat') badge.textContent = '热机+¥' + Math.round(evVal || 1);
      else if (evKind === 'overtime') badge.textContent = '加班加成';
      else if (evKind === 'cold_up') badge.textContent = '蓄冷+';
      else if (evKind === 'charge') badge.innerHTML = ico('bolt') + '充能';
      else if (evKind === 'haste') badge.textContent = '↑加速';
      else badge.innerHTML = ico('bolt') + '触发';
      srcEl.appendChild(badge);
      setTimeout(function () { if (badge.parentNode) badge.parentNode.removeChild(badge); }, 680);
    }
    if (dstEl) {
      dstEl.querySelectorAll('.spark-bolt-fx').forEach(function (oldSpark) {
        if (oldSpark.parentNode) oldSpark.parentNode.removeChild(oldSpark);
      });
      var spark = document.createElement('span');
      spark.className = 'spark-bolt-fx';
      spark.innerHTML = ico('bolt');
      dstEl.appendChild(spark);
      setTimeout(function () { if (spark.parentNode) spark.parentNode.removeChild(spark); }, 540);
    }
  }

  function updateBusiness() {
    if (bizMountedDay !== state.day || !app.querySelector('.business')) {
      mountBusiness();
    }
    var b = state.business;
    if (!b) return;

    var left = Math.max(0, b.limit - b.elapsed);
    var valTime = document.getElementById('val-time');
    var chipTime = document.getElementById('chip-time');
    var valIncome = document.getElementById('val-income');
    var valRemain = document.getElementById('val-remain');
    var bizNote = document.getElementById('biz-note');
    var billCnt = document.getElementById('bill-cnt');
    var pauseMask = document.getElementById('biz-pause-mask');
    var pauseBtn = document.getElementById('pause-btn');

    if (pauseMask) pauseMask.hidden = !userPaused;
    if (pauseBtn) {
      var pausedStr = userPaused ? '1' : '0';
      if (pauseBtn.getAttribute('data-paused') !== pausedStr) {
        pauseBtn.setAttribute('data-paused', pausedStr);
        pauseBtn.className = 'btn icon-btn ' + (userPaused ? 'amber' : 'quiet');
        pauseBtn.setAttribute('aria-label', userPaused ? '继续营业' : '暂停营业');
        pauseBtn.innerHTML = ico(userPaused ? 'play' : 'pause');
      }
    }

    if (valTime) valTime.textContent = left.toFixed(1) + '秒';
    if (chipTime) chipTime.className = 'stat-chip ' + (b.overtime ? 'overtime' : 'time');
    if (valIncome) valIncome.textContent = money(b.income);
    if (valRemain) valRemain.textContent = (b.remaining || 0) + '位';
    if (billCnt) billCnt.textContent = String((b.receipts || []).length);
    if (bizNote) {
      bizNote.innerHTML = b.overtime
        ? ico('moon') + ' 加班中 · 仅做已接订单，完成照常结算'
        : (state.event_info ? eventIco(state.event_info.id) + ' ' + E(state.event_info.name) + ' · 点顾客/状态可看说明' : '全自动制作中…');
    }

    Object.keys(b.lines || {}).forEach(function (id) {
      var l = b.lines[id];
      var laneEl = app.querySelector('[data-lane="' + id + '"]');
      if (!laneEl) return;
      var orders = l.orders || [];
      var pct = Math.max(0, Math.min(100, (l.progress || 0) * 100));
      laneEl.classList.toggle('working', orders.length > 0);
      laneEl.classList.toggle('hasted', l.haste > 0 && orders.length > 0);

      var isColdReady = !orders.length && !!b.hasCooler && (l.ready || 0) > 0;
      var isColdCharging = !orders.length && !!b.hasCooler && (l.ready || 0) === 0 && (l.coldProgress || 0) > 0.01;
      var barEl = laneEl.querySelector('[data-bar="' + id + '"]');
      if (barEl) {
        var fillPct = orders.length > 0 ? pct : (isColdCharging ? Math.round((l.coldProgress || 0) * 100) : 0);
        barEl.style.width = fillPct.toFixed(1) + '%';
      }

      var barWrapEl = laneEl.querySelector('[data-barwrap="' + id + '"]');
      if (barWrapEl) {
        barWrapEl.classList.toggle('pouring', orders.length > 0 && pct > 1);
        barWrapEl.classList.toggle('cold-ready', isColdReady);
        barWrapEl.classList.toggle('cold-deep', isColdReady && !!l.deepReady);
        barWrapEl.classList.toggle('cold-charging', isColdCharging);
      }

      var pipsEl = laneEl.querySelector('[data-pips="' + id + '"]');
      if (pipsEl) {
        var headOrder = orders[0];
        var totalCups = headOrder ? (headOrder.cups || 1) : 0;
        var doneCups = headOrder ? (headOrder.done || 0) : 0;
        var pSig = totalCups > 1 ? (totalCups + ':' + doneCups) : '';
        if (bizPipSig[id] !== pSig) {
          bizPipSig[id] = pSig;
          if (totalCups > 1) {
            var pHtml = '';
            for (var ci = 0; ci < totalCups; ci += 1) {
              var cls = ci < doneCups ? ' done' : (ci === doneCups ? ' now' : '');
              pHtml += '<span class="cup-pip' + cls + '"></span>';
            }
            pipsEl.innerHTML = pHtml;
          } else {
            pipsEl.innerHTML = '';
          }
        }
      }

      var tagsEl = laneEl.querySelector('[data-tags="' + id + '"]');
      if (tagsEl) {
        var c = card(id);
        var hasHaste = l.haste > 0 && orders.length > 0;
        var hasteLabel = hasHaste ? l.haste.toFixed(1) : '';
        var isFruit = !!(c && c.line === '果茶');
        var capN = isFruit ? (l.prepCap || 3) : 0;
        var prepVal = isFruit ? (l.prep || 0) : 0;
        var prepPct = isFruit ? (l.prepReductionPct || 0) : 0;
        var sugarVal = (id === 'brown' && l.sugar > 0) ? l.sugar : 0;
        var coldReady = b.hasCooler ? (l.ready || 0) : 0;
        var coldCap = b.hasCooler ? (l.readyCap || 1) : 1;
        var coldStepPct = (b.hasCooler && coldReady === 0 && (l.coldProgress || 0) > 0.01)
          ? Math.min(95, Math.max(10, Math.round((l.coldProgress || 0) * 10) * 10))
          : 0;
        var coldDeep = !!(b.hasCooler && l.deepReady && coldReady > 0);
        var coldCharge = l.coldCharge || 1;
        var shakerStreak = b.hasShaker ? (l.shakerStreak || 0) : 0;
        var tSig = hasteLabel + '|' + (isFruit ? (prepVal + '/' + capN + '/' + prepPct) : '') + '|' + sugarVal + '|' + coldReady + '/' + coldCap + '/' + coldStepPct + '/' + (coldDeep ? 1 : 0) + '|' + shakerStreak;
        if (bizTagSig[id] !== tSig) {
          bizTagSig[id] = tSig;
          var tags = [];
          if (hasHaste) {
            tags.push('<button type="button" class="mini-tag haste clickable" data-action="kwTip" data-arg="' + E(JSON.stringify({ k: '加速' })) + '">↑' + hasteLabel + 's</button>');
          }
          if (shakerStreak > 0) {
            tags.push('<button type="button" class="mini-tag heat clickable" data-action="kwTip" data-arg="' + E(JSON.stringify({ k: '热机', streak: shakerStreak })) + '">热机+¥' + shakerStreak + '</button>');
          }
          if (coldReady > 0) {
            tags.push(
              '<button type="button" class="mini-tag cold ready clickable' + (coldDeep ? ' deep' : '') +
              '" data-action="kwTip" data-arg="' + E(JSON.stringify({ k: '蓄冷', ready: coldReady, cap: coldCap, charge: coldCharge, deep: coldDeep })) + '">' +
              '蓄冷×' + coldReady + (coldDeep ? ico('bolt') : '') +
              '</button>'
            );
          } else if (coldStepPct > 0) {
            tags.push(
              '<button type="button" class="mini-tag cold charging clickable" data-action="kwTip" data-arg="' +
              E(JSON.stringify({ k: '蓄冷', ready: 0, cap: coldCap, charge: coldCharge })) + '">' +
              '蓄冷<span class="cold-mini-track"><span class="cold-mini-fill" style="width:' + coldStepPct + '%"></span></span>' +
              '</button>'
            );
          }
          if (isFruit) {
            var isFull = prepVal >= Math.min(3, capN);
            var pips = '';
            for (var pi = 0; pi < capN; pi += 1) {
              pips += '<span class="prep-pip' + (pi < prepVal ? ' on' : '') + '"></span>';
            }
            var tipArg = JSON.stringify({ k: '备料', prep: prepVal, cap: capN, pct: prepPct });
            tags.push(
              '<button type="button" class="mini-tag prep clickable' + (prepVal > 0 ? ' has' : '') + (isFull ? ' full' : '') +
              '" data-action="kwTip" data-arg="' + E(tipArg) + '">' +
              '备料<span class="prep-pips">' + pips + '</span>' + (isFull ? ico('bolt') : '') +
              '</button>'
            );
          }
          if (sugarVal > 0) {
            tags.push('<button type="button" class="mini-tag sugar clickable" data-action="kwTip" data-arg="' + E(JSON.stringify({ k: '糖浆' })) + '">糖浆×' + sugarVal + '</button>');
          }
          tagsEl.innerHTML = tags.join('');
        }
      }

      var ordersEl = laneEl.querySelector('[data-orders="' + id + '"]');
      if (ordersEl) {
        var sig = orders.map(function (o) { return o.id + ':' + o.cups + ':' + o.estQuality; }).join('|') + ':' + (b.waiting === 0 ? '0' : '1');
        if (bizOrderSig[id] !== sig) {
          bizOrderSig[id] = sig;
          ordersEl.innerHTML = orders.length
            ? orders.map(function (o, oi) {
                var isNew = !seenOrderIds[o.id];
                seenOrderIds[o.id] = true;
                return orderTokenHtml(o, oi === 0, isNew);
              }).join('')
            : '<span class="idle-hint">' + (b.waiting === 0 ? '已无新顾客' : '等待顾客下单…') + '</span>';
        }
      }
    });

    var receipts = b.receipts || [];
    if (receipts.length > seenReceipts) {
      var freshR = receipts.slice(seenReceipts);
      seenReceipts = receipts.length;
      if (freshR.length <= 2) {
        freshR.forEach(function (r, idx) {
          setTimeout(function () {
            spawnPayoutPop(r.drink, r);
            if (Sfx) Sfx.playOrder(r.quality, r.crit);
          }, idx * 80);
        });
      } else {
        var head = freshR.slice(0, -1);
        var lastR = freshR[freshR.length - 1];
        var sumAmt = head.reduce(function (n, r) { return n + Number(r.amount || 0); }, 0);
        var hasCrit = head.some(function (r) { return !!r.crit; });
        spawnPayoutPop(head[0].drink, {
          amount: sumAmt,
          quality: hasCrit ? 'perfect' : 'satisfied',
          crit: hasCrit,
          batchCount: head.length
        });
        setTimeout(function () {
          spawnPayoutPop(lastR.drink, lastR);
          if (Sfx) Sfx.playOrder(lastR.quality, lastR.crit);
        }, 90);
      }
    }

    var evs = b.events || [];
    var nowMs = Date.now();
    var freshE = evs.filter(function (ev) { return (ev.seq || 0) > seenEventSeq; });
    if (freshE.length > 0) {
      seenEventSeq = Math.max(seenEventSeq, Number(freshE[freshE.length - 1].seq || 0));

      var fxPriority = { combo: 10, summon: 9, pulse_prep: 8, pulse_cash: 8, addon: 7, prep_up: 6, guest_in: 5, cold_up: 5, overtime: 5, heat: 5, charge: 4, haste: 3, tip: 2 };
      var bySource = {};
      freshE.forEach(function (ev) {
        if (!ev.source || ev.source === ev.target || ev.kind === 'crit') return;
        var prev = bySource[ev.source];
        var pCur = fxPriority[ev.kind] || 1;
        var pPrev = prev ? (fxPriority[prev.kind] || 1) : -1;
        if (!prev || pCur > pPrev || (pCur === pPrev && !ev.fxOnly && prev.fxOnly)) {
          bySource[ev.source] = ev;
        }
      });
      Object.keys(bySource).forEach(function (sourceId) {
        var ev = bySource[sourceId];
        var bypassSrc = ev.kind === 'summon' || ev.kind === 'combo' || ev.kind === 'pulse_prep' || ev.kind === 'pulse_cash' || ev.kind === 'addon';
        var srcKey = 'src:' + sourceId;
        if (!bypassSrc && nowMs - (lastProcAt[srcKey] || 0) < 180) return;
        lastProcAt[srcKey] = nowMs;
        triggerLinkFx(sourceId, ev.target, ev.kind, ev.value, !!ev.fxOnly);
      });

      freshE.filter(function (ev) { return !ev.fxOnly; }).slice(-3).forEach(function (ev) {
        var bypassThrottle = ev.kind === 'summon' || ev.kind === 'combo' || ev.kind === 'pulse_prep' || ev.kind === 'pulse_cash';
        var throttleKey = ev.source + ':' + ev.kind + '->' + ev.target;
        if (!bypassThrottle && nowMs - (lastProcAt[throttleKey] || 0) < 260) return;
        lastProcAt[throttleKey] = nowMs;
        spawnZapOnLane(ev.target, ev);
        if (Sfx && ev.kind === 'charge') Sfx.playCharge();
      });
    } else if (Number(b.eventSeq || 0) < seenEventSeq) {
      seenEventSeq = Number(b.eventSeq || 0);
    }
  }

  function renderSettlement() {
    var r = state.history[state.history.length - 1];
    var isRentDay = state.day % 4 === 0;
    var carryPct = Math.round((r.carry_ratio || 0.5) * 100);
    var carrySub = r.left > 0
      ? '余' + Number(r.left).toFixed(1).replace(/\.0$/, '') + 's × ' + carryPct + '%（上限10s）'
      : '未清场无继承';
    var clearedAll = (r.unprocessed || 0) + (r.timed_out || 0) === 0;
    var stampText = clearedAll ? '满单清场' : '超时打烊';
    var stampCls = clearedAll ? 'green' : 'gold';
    var perfN = r.perfect || 0;
    var perfPct = r.orders > 0 ? Math.round((perfN * 100) / r.orders) : 0;

    if (r.carry > 0) {
      onceTip('carry', '提前清场！剩余正常时间的 ' + carryPct + '%（上限 10 秒）已继承至明日');
    }

    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('第 ' + state.day + ' 天 · 打烊', false) +
        '<div class="receipt-shell">' +
          '<section class="result-card receipt-paper">' +
            '<div class="receipt-banner green">' +
              '<span class="receipt-banner-title">' + ico('cup') + ' 街角茶铺 · 日结小票</span>' +
              '<span class="receipt-banner-tag">DAY ' + state.day + '</span>' +
            '</div>' +
            '<div class="receipt-body">' +
              '<span class="stamp-seal ' + stampCls + '">' + stampText + '</span>' +
              '<div class="receipt-total-label">今日营业收入</div>' +
              '<h2 class="receipt-total-num">' + money(r.income) + '</h2>' +
              (r.boss_bonus > 0 ? '<span class="bonus-pill">' + ico('fire') + ' 大考达标奖金 +' + money(r.boss_bonus) + '</span>' : '') +
              (r.interest > 0 ? '<span class="bonus-pill interest">' + ico('coin') + ' 备店存款利息 +' + money(r.interest) + '</span>' : '') +
              '<div class="receipt-dash"></div>' +
              '<p class="sub">' + (clearedAll
                ? '今日全员提前清场，剩余时间已按 ' + carryPct + '%（上限 10 秒）继承！'
                : '部分顾客未能及时出杯，可升级或加设备提速。') + '</p>' +
              '<div class="metrics-grid">' +
                '<div class="metric-box"><small>完成订单</small><b>' + r.orders + '单</b><small class="metric-sub">已结账</small></div>' +
                '<div class="metric-box"><small>出杯数</small><b>' + r.cups + '杯</b><small class="metric-sub">总销量</small></div>' +
                '<div class="metric-box"><small>明日继承</small><b>+' + Math.round(r.carry || 0) + '秒</b><small class="metric-sub">' + carrySub + '</small></div>' +
                '<div class="metric-box"><small>未完成</small><b>' + (r.timed_out || 0) + '单</b><small class="metric-sub">超时未交</small></div>' +
                '<div class="metric-box"><small>未接顾客</small><b>' + (r.unprocessed || 0) + '位</b><small class="metric-sub">未进店</small></div>' +
                '<div class="metric-box"><small>完美好评</small><b>' + perfN + '单</b><small class="metric-sub">' + (r.orders > 0 ? ('占比 ' + perfPct + '%') : '暂无') + '</small></div>' +
              '</div>' +
              '<div class="receipt-dash"></div>' +
              '<div class="tabs" style="width:100%">' +
                btn('饮品营收排行', 'bill', {}, 'quiet') +
                btn('经营记录', 'history', {}, 'quiet') +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>' +
        '<footer class="footer-bar">' +
          btn((isRentDay ? '去交房租 ' + ico('arrow_right') : '准备第 ' + (state.day + 1) + ' 天 ' + ico('play')), 'continue', {}, 'primary start-cta') +
        '</footer>' +
      '</div>';
    bizMountedDay = 0;
  }

  function renderRent() {
    var enough = state.cash >= state.rent;
    var hasCards = Object.keys(state.owned || {}).length > 0;
    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('第 ' + state.day + ' 天 · 交租', false) +
        '<div class="receipt-shell">' +
          '<section class="result-card receipt-paper">' +
            '<div class="receipt-banner coral">' +
              '<span class="receipt-banner-title">' + ico('calendar') + ' 房东催租收据</span>' +
              '<span class="receipt-banner-tag">第 ' + (state.day / 4) + ' 期</span>' +
            '</div>' +
            '<div class="receipt-body">' +
              '<span class="stamp-seal ' + (enough ? 'green' : '') + '">' + (enough ? '可结清' : '资金不足') + '</span>' +
              '<div class="receipt-total-label">本期应付房租</div>' +
              '<h2 class="receipt-total-num coral">' + money(state.rent) + '</h2>' +
              '<div class="receipt-dash"></div>' +
              '<div class="metrics-grid two">' +
                '<div class="metric-box"><small>当前现金</small><b>' + money(state.cash) + '</b></div>' +
                '<div class="metric-box ' + (enough ? '' : 'warn-box') + '"><small>交租后结余</small><b>' + money(state.cash - state.rent) + '</b></div>' +
              '</div>' +
              (enough
                ? '<span class="bonus-pill">' + ico('star') + ' ' + (state.day === 16 ? '付清即可通关！' : '付清后领取 镇店之宝 + 免费+1级！') + '</span>'
                : '<p class="sub" style="color:#a6321e">' + (hasCards ? '现金不足，可先变卖库存卡牌凑齐房租，或直接结束本轮。' : '现金不足以支付本期房租，本轮经营结束。') + '</p>') +
            '</div>' +
          '</section>' +
        '</div>' +
        '<footer class="footer-bar">' +
          (!enough && hasCards ? btn('变卖卡牌凑钱', 'roster', {}, 'amber') : '') +
          btn(enough ? '支付房租 ' + money(state.rent) : '结束本轮', 'pay', {}, enough ? 'primary start-cta' : 'danger start-cta') +
        '</footer>' +
      '</div>';
    bizMountedDay = 0;
  }

  function upgradeDiffLabel(c, lv, nxt) {
    if (!c) return '';
    var before = c.ordinary_growth[Math.max(0, Math.min(8, lv - 1))];
    var after = c.ordinary_growth[Math.max(0, Math.min(8, nxt - 1))];
    if (c.kind === '饮品') return '售价 ¥' + before + ' → ¥' + after;
    if (c.kind === '员工') return '营业时长 +' + before + 's → +' + after + 's';
    return '全店效率 +' + Math.round(before * 100) + '% → +' + Math.round(after * 100) + '%';
  }

  function renderReward() {
    var needRelic = !!(state.pendingRelic && state.pendingRelic.length);
    var needUpgrade = !needRelic && !!state.freeUpgradePending;
    var bannerCls = needRelic ? 'gold' : 'purple';
    var bannerTitle = needRelic ? ico('star') + ' 镇店之宝 · 3选1' : ico('bolt') + ' 免费特训券';
    var bannerTag = needRelic ? '镇店之宝' : '+1 级';
    var content = '';
    var footerHtml = '';

    if (needRelic) {
      var rList = state.pending_relic_infos || [];
      if (selectedRewardId && !rList.some(function (x) { return x.id === selectedRewardId; })) {
        selectedRewardId = null;
      }
      var pickedRelic = rList.filter(function (x) { return x.id === selectedRewardId; })[0];
      content =
        '<p class="sub">房租结清！先点选一件镇店之宝，再点击底部确认领取</p>' +
        '<div class="receipt-dash"></div>' +
        rList.map(function (r) {
          var isSel = r.id === selectedRewardId;
          return (
            '<button type="button" class="choice-card relic-choice' + (isSel ? ' selected-choice' : '') + '" data-action="pickReward" data-arg="' + E(JSON.stringify({ id: r.id })) + '">' +
              '<div class="relic-icon-box" style="background:' + E(r.color || '#FFCF48') + '">' + relicIco(r.id) + '</div>' +
              '<div class="relic-choice-info">' +
                '<div class="relic-head-row"><b>' + E(r.name) + '</b><span class="mini-tag" style="background:' + E(r.color || '#FFCF48') + '">' + E(r.tag) + '</span></div>' +
                '<span>' + E(r.summary) + '</span>' +
              '</div>' +
            '</button>'
          );
        }).join('');
      footerHtml =
        '<footer class="footer-bar">' +
          btn(pickedRelic ? ('确认领取 · ' + pickedRelic.name) : '请先选择镇店之宝', 'choose_relic', { id: selectedRewardId }, 'primary start-cta', !pickedRelic) +
        '</footer>';
    } else if (needUpgrade) {
      var upIds = Object.keys(state.owned || {}).filter(function (id) { return state.owned[id] < 9; });
      if (selectedRewardId && upIds.indexOf(selectedRewardId) < 0) {
        selectedRewardId = null;
      }
      var pickedName = selectedRewardId ? nameOf(selectedRewardId) : '';
      content =
        '<p class="sub">选一张已有卡牌免费升 1 级，到达 Lv.3 / 6 / 9 立刻研发！</p>' +
        '<div class="receipt-dash"></div>' +
        '<div style="width:100%;display:flex;flex-direction:column;gap:6px">' +
          upIds.map(function (id) {
            var c = card(id);
            var lv = state.owned[id];
            var nxt = lv + 1;
            var hit = [3, 6, 9].indexOf(nxt) >= 0;
            var isSel = id === selectedRewardId;
            return (
              '<button type="button" class="upgrade-ticket-row ' + (hit ? 'breakthrough' : '') + (isSel ? ' selected-choice' : '') + '" data-action="pickReward" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
                artFaceImg(id) +
                '<div class="inv-info">' +
                  '<b>' + E(nameOf(id)) + (hit ? ' ' + ico('star') + ' 触发研发!' : '') + '</b>' +
                  '<small>Lv.' + lv + ' → Lv.' + nxt + '</small>' +
                  '<div class="upg-diff-txt">' + E(upgradeDiffLabel(c, lv, nxt)) + '</div>' +
                '</div>' +
                '<span class="btn ' + (isSel ? 'primary' : 'quiet') + '" style="pointer-events:none;font-size:11px;padding:4px 8px">' + (isSel ? '已选' : '+1级') + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>';
      footerHtml =
        '<footer class="footer-bar">' +
          (upIds.length
            ? btn(pickedName ? ('确认升级 · ' + pickedName) : '请先选择升级卡牌', 'free_upgrade', { id: selectedRewardId }, 'primary start-cta', !selectedRewardId)
            : btn('继续下一天', 'skip_upgrade', {}, 'primary start-cta')) +
        '</footer>';
    }

    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('交租奖励', false) +
        '<div class="receipt-shell top-align">' +
          '<section class="result-card receipt-paper">' +
            '<div class="receipt-banner ' + bannerCls + '">' +
              '<span class="receipt-banner-title">' + bannerTitle + '</span>' +
              '<span class="receipt-banner-tag">' + bannerTag + '</span>' +
            '</div>' +
            '<div class="receipt-body">' +
              content +
            '</div>' +
          '</section>' +
        '</div>' +
        footerHtml +
      '</div>';
    bizMountedDay = 0;
  }

  function renderEnd() {
    syncMetaFromState(state);
    var won = state.phase === 'won';
    var totalIncome = (state.history || []).reduce(function (n, r) { return n + Number(r.income || 0); }, 0);
    var isRecord = !!meta.lastRunBest && totalIncome > 0;
    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('本轮结算', false) +
        '<div class="receipt-shell">' +
          '<section class="result-card receipt-paper">' +
            '<div class="receipt-banner ' + (won ? 'gold' : 'coral') + '">' +
              '<span class="receipt-banner-title">' + ico(won ? 'star' : 'moon') + ' ' + (won ? '十六日大圆满！' : '差一点就撑住了') + '</span>' +
              '<span class="receipt-banner-tag">' + (won ? '通关' : '结业') + '</span>' +
            '</div>' +
            '<div class="receipt-body">' +
              '<span class="stamp-seal ' + (won ? 'gold' : '') + '">' + (won ? '金牌店长' : '再接再厉') + '</span>' +
              '<div class="receipt-total-label">累计营业营收</div>' +
              '<h2 class="receipt-total-num">' + money(totalIncome) + '</h2>' +
              (isRecord ? '<span class="bonus-pill">' + ico('trophy') + ' 新纪录！</span>' : '') +
              '<div class="receipt-dash"></div>' +
              '<p class="sub">' + (won ? '四期房租全部付清，换个流派再来一局吧！' : '这一轮积累了不错的经验，再来一局试试新搭配。') + '</p>' +
              '<div class="metrics-grid two">' +
                '<div class="metric-box"><small>经营天数</small><b>' + (state.history || []).length + '天</b></div>' +
                '<div class="metric-box"><small>镇店之宝</small><b>' + (state.relics || []).length + '件</b></div>' +
              '</div>' +
              relicStripHtml() +
              '<div class="tabs" style="width:100%">' +
                btn('回看经营记录', 'history', {}, 'quiet') +
                btn('店长战绩', 'records', {}, 'quiet') +
              '</div>' +
            '</div>' +
          '</section>' +
        '</div>' +
        '<footer class="footer-bar">' +
          btn(ico('home') + ' 主界面', 'home', {}, 'quiet') +
          btn('再开一局 ' + ico('play'), 'reset', {}, 'primary start-cta') +
        '</footer>' +
      '</div>';
    bizMountedDay = 0;
  }

  function render() {
    if (!state) return;
    if (screen === 'title') {
      renderTitle();
      return;
    }
    if (state.phase === 'prep') renderPrep();
    else if (state.phase === 'business') updateBusiness();
    else if (state.phase === 'settlement') renderSettlement();
    else if (state.phase === 'rent') renderRent();
    else if (state.phase === 'reward') renderReward();
    else renderEnd();

    if (state.pending) {
      var curTop = topModal();
      if (!curTop || (curTop.type !== 'choose' && curTop.type !== 'keywords' && curTop.type !== 'help')) {
        openModal('choose', {}, { reset: true });
      } else {
        renderModal();
      }
    }
  }

  function pagesHtml(items, size, draw, curPage) {
    var total = Math.max(1, Math.ceil(items.length / size));
    var p = Math.max(0, Math.min(curPage || 0, total - 1));
    var f = topModal();
    if (f) f.page = p;
    return (
      '<div style="display:flex;flex-direction:column;gap:7px">' +
        (items.length ? items.slice(p * size, p * size + size).map(draw).join('') : '<div class="note-box">暂无记录</div>') +
      '</div>' +
      (total > 1
        ? '<nav class="pagination">' +
            btn('上一页', 'page', { delta: -1 }, 'quiet', p === 0) +
            '<span>' + (p + 1) + ' / ' + total + '</span>' +
            btn('下一页', 'page', { delta: 1 }, 'quiet', p === total - 1) +
          '</nav>'
        : '')
    );
  }

  var KEYWORDS = [
    { k: '开张', cls: '', desc: '每天开始营业瞬间触发一次（如「门口红人」多招来新客）。' },
    { k: '出杯', cls: 'green', desc: '每做好 1 杯饮品时触发（同单 3 杯会触发 3 次）。' },
    { k: '交单', cls: 'coral', desc: '每位顾客的整单全部做好并结账时触发，并揭晓评价。' },
    { k: '空闲', cls: '', desc: '饮品当前没有任何待做订单。空闲时不生效普通充能与加速，进入空闲会清空剩余加速。' },
    { k: '充能', cls: 'y', desc: '让进度条立刻推进对应秒数的正常制作进度（不是延长营业时间）。' },
    { k: '加速', cls: 'blue', desc: '接下来指定秒数内制作速度提高 +50%，重复触发只延长时长。' },
    { k: '备料', cls: 'purple', desc: '果茶每出 1 杯获得 1 份（基础上限 3 份，有「鲜果冷库」为 5 份）。满 3 份即视为「满料」（上限 5 份时同样生效）。每份减少基础 10% 基础制作时间，下杯生效，默认每日清空。' },
    { k: '糖浆', cls: 'coral', desc: '「三熬黑糖」专属：每累计出杯 3 次攒 1 份糖浆；下 1 杯消耗 1 份成为「糖浆杯」，杯价 +45%（至少 +¥5）。' },
    { k: '蓄冷', cls: 'blue', desc: '「蓄冷待机柜」专属：开张各蓄冷 1 层；空闲 1 秒蓄满 1 层，仅排 1 单时按 70% 速度蓄冷，每交 3 单推进 60% 进度，交单清台进入空闲时推进 75% 进度。新单首杯消耗 1 层充能基础 1 秒、首杯杯价 +基础 35%，且本单必得「完美」评价。' },
    { k: '热机', cls: 'coral', desc: '「高速摇茶机」专属：加速中连续出杯会叠加热机层数，每层杯价 +¥1（基础上限 5 层）；非加速出杯或进入空闲时清零。' },
    { k: '连击', cls: 'y', desc: '「联动操作台」专属：3 秒内全店累计出满 4 杯触发 1 次连击，基础奖赏 +¥6 并为所有制作中饮品充能基础 0.35 秒。' },
    { k: '小费', cls: 'y', desc: '顾客交单时支付的额外打赏：包含评价自带基础小费（完美 +¥2、满意 +¥1、普通 +¥0；「完美金铃」将完美升为 +¥6）以及员工与镇店之宝提供的额外小费；全部小费归入同一小费池，统一受小费倍率奇遇影响。' },
    { k: '利息', cls: 'y', desc: '开张前备店留存的现金，每满 ¥100 在打烊时额外获 ¥5 利息（5%），单日上限 ¥100。' },
    { k: '加班', cls: 'blue', desc: '正常营业时间结束进入加班阶段；已进店顾客继续做完直到加班上限，新顾客不再进店。' },
    { k: '继承', cls: 'green', desc: '当天提前清场时，剩余正常时间的指定比例（基础 50%，四舍五入，单日上限 +10 秒）继承到明天。' }
  ];

  function kwGlossaryHtml() {
    return '<div class="kw-grid">' +
      KEYWORDS.map(function (it) {
        return '<div class="kw-card"><span class="kw-badge ' + it.cls + '">' + E(it.k) + '</span><div>' + E(it.desc) + '</div></div>';
      }).join('') +
    '</div>';
  }

  var GUIDE_TOTAL = 3;

  function renderGuidePage1() {
    var roles = [
      { id: 'jasmine', cls: 'tea', name: '饮品', desc: '接单出杯，决定<b>基础杯价</b>与制作速度' },
      { id: 'sales', cls: 'staff', name: '员工', desc: '<b>延长营业时间</b>，提供各类触发加成' },
      { id: 'cooler', cls: 'gear', name: '设备', desc: '<b>提升全店效率</b>，触发充能与加速联动' }
    ];
    return {
      title: '营业阶段（1/3）',
      html:
        '<div class="guide-role-list">' +
          roles.map(function (r) {
            return '<div class="guide-role-row ' + r.cls + '">' +
              '<div class="guide-role-art">' + artImg(r.id) + '</div>' +
              '<div class="guide-role-txt"><b>' + E(r.name) + '</b><small>' + r.desc + '</small></div>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="guide-anatomy-card compact">' +
          '<div class="guide-anatomy-kicker">顾客订单胶囊</div>' +
          '<div class="guide-big-token">' +
            '<span class="order-avatar student">学</span>' +
            '<b>2杯</b>' +
            '<span class="order-line milk">奶</span>' +
            '<span class="guide-big-lv">L3</span>' +
          '</div>' +
          '<div class="guide-anno-grid">' +
            '<div class="guide-anno"><span class="guide-anno-tick"></span><b>身份</b><small>学 / 客</small></div>' +
            '<div class="guide-anno"><span class="guide-anno-tick"></span><b>杯数</b><small>下单杯数</small></div>' +
            '<div class="guide-anno"><span class="guide-anno-tick"></span><b>品类</b><small>纯 / 奶 / 果</small></div>' +
            '<div class="guide-anno"><span class="guide-anno-tick"></span><b>要求等级</b><small>对比饮品Lv</small></div>' +
          '</div>' +
          '<div class="guide-rule-line">品类与等级全对得<b>完美</b>，对 1 项得<b>满意</b>，底色即评价。</div>' +
        '</div>' +
        '<div class="guide-income-card">' +
          '<div class="guide-rent-head">' + ico('coin') + ' 收入怎么来</div>' +
          '<div class="guide-formula-strip">' +
            '<span class="gf-chip mint">饮品杯价</span>' +
            '<span class="gf-op">+</span>' +
            '<span class="gf-chip gold">小费</span>' +
            '<span class="gf-op">×</span>' +
            '<span class="gf-chip sky">整单加成</span>' +
          '</div>' +
          '<div class="guide-rate-row">' +
            '<div class="guide-rate-pill perfect"><b>' + ico('star') + ' 完美 +¥2</b><small>基础小费</small></div>' +
            '<div class="guide-rate-pill satisfied"><b>' + ico('check') + ' 满意 +¥1</b><small>基础小费</small></div>' +
            '<div class="guide-rate-pill normal"><b>' + ico('warn') + ' 普通 +¥0</b><small>基础小费</small></div>' +
          '</div>' +
          '<div class="guide-mini-note">部分设备还会爆出「赏金」；提前清场，剩余时间按比例继承到明天。</div>' +
        '</div>'
    };
  }

  function renderGuidePage2() {
    var rents = (Core.constants && Core.constants.RENTS) || { 4: 240, 8: 980, 12: 3300, 16: 8800 };
    var burst = Icons && Icons.burstBg ? Icons.burstBg('#FFE93B') : '';
    var milestones = [4, 8, 12, 16];
    return {
      title: '准备阶段（2/3）',
      html:
        '<div class="guide-build-stage">' +
          '<div class="guide-demo-card">' +
            '<span class="evo-badge">' + burst + '<span class="evo-txt">可研发<br>Lv.3!</span></span>' +
            '<div class="guide-demo-art burst-tea">' + artImg('jasmine') + '</div>' +
            '<div class="guide-demo-meta">' +
              '<b>续香茉莉</b>' +
              '<small class="upg">Lv.2→3</small>' +
              '<span class="guide-demo-price">同名自动升级</span>' +
            '</div>' +
          '</div>' +
          '<div class="guide-bullets tight">' +
            '<div class="guide-bullet"><span class="guide-b-num g">1</span><span>买<b>同名卡</b>自动 +1 级，强化基础属性。</span></div>' +
            '<div class="guide-bullet"><span class="guide-b-num p">2</span><span><b>Lv.3 / 6 / 9</b> 触发研发三选一，可免费刷新 1 次。</span></div>' +
            '<div class="guide-bullet"><span class="guide-b-num y">3</span><span><b>锁卡</b>可保留至次日；<b>扩店</b>解锁更多空位。</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="guide-market-card">' +
          '<div class="guide-rent-head">' + ico('fire') + ' 每日商圈与奇遇</div>' +
          '<div class="guide-market-pills">' +
            '<span class="gm-pill hot">奶茶热卖</span>' +
            '<span class="gm-pill ev">' + ico('calendar') + ' 今日奇遇</span>' +
            '<span class="gm-pill boss">' + ico('fire') + ' 大考预告</span>' +
          '</div>' +
          '<div class="guide-mini-note">每 4 天轮换热卖品类；每日随机奇遇，备战席可免费换阵；开张前留存现金每满 ¥100 享 <b>¥5 利息</b>（日上限 ¥100）。</div>' +
        '</div>' +
        '<div class="guide-rent-card">' +
          '<div class="guide-rent-head">' + ico('calendar') + ' 房租目标与奖励</div>' +
          '<div class="guide-rent-track">' +
            milestones.map(function (d, idx) {
              return (idx > 0 ? '<span class="guide-rent-arrow">' + ico('arrow_right') + '</span>' : '') +
                '<div class="guide-rent-pill' + (d === 16 ? ' final' : '') + '"><span>D' + d + '</span><b>¥' + rents[d] + '</b></div>';
            }).join('') +
          '</div>' +
          '<div class="guide-mini-note">前 3 次交租必得「<b>镇店之宝 + 免费升 1 级</b>」，第 16 天付清通关！</div>' +
        '</div>'
    };
  }

  function renderGuidePage3() {
    var groups = [
      { title: '营业节奏', keys: ['开张', '出杯', '交单', '空闲', '加班'] },
      { title: '进度与时间', keys: ['充能', '加速', '继承'] },
      { title: '收益与专属机制', keys: ['小费', '利息', '备料', '糖浆', '蓄冷', '热机', '连击'] }
    ];
    return {
      title: '关键字一览（3/3）',
      html:
        '<div class="guide-kw-scroll">' +
          groups.map(function (g) {
            var rows = g.keys.map(function (k) {
              var it = KEYWORDS.filter(function (x) { return x.k === k; })[0];
              if (!it) return '';
              return '<div class="kw-card"><span class="kw-badge ' + it.cls + '">' + E(it.k) + '</span><div>' + E(it.desc) + '</div></div>';
            }).join('');
            return '<div class="guide-kw-group">' +
              '<div class="guide-kw-group-title">' + E(g.title) + '</div>' +
              '<div class="kw-grid compact">' + rows + '</div>' +
            '</div>';
          }).join('') +
        '</div>'
    };
  }

  function renderHelpPage(frame) {
    var total = GUIDE_TOTAL;
    var p = Math.max(0, Math.min(total - 1, (frame && frame.page) || 0));
    if (frame) frame.page = p;
    var g = p === 0 ? renderGuidePage1() : (p === 1 ? renderGuidePage2() : renderGuidePage3());
    var dots = '<div class="guide-dots">' + [0, 1, 2].map(function (i) {
      return '<button type="button" class="guide-dot ' + (i === p ? 'on' : '') +
        '" data-action="guidePage" data-arg="' + E(JSON.stringify({ page: i })) +
        '" aria-label="第 ' + (i + 1) + ' 页"></button>';
    }).join('') + '</div>';

    return {
      title: g.title,
      body: '<div class="guide-stage">' + g.html + '</div>' + dots +
        '<nav class="pagination">' +
          btn('← 上一页', 'page', { delta: -1 }, 'quiet', p === 0) +
          '<span>' + (p + 1) + ' / ' + total + '</span>' +
          (p < total - 1
            ? btn('下一页 →', 'page', { delta: 1 }, 'amber')
            : btn((screen === 'title' ? '开始开店 ' : '知道了 ') + ico('check'), 'close', {}, 'primary')) +
        '</nav>'
    };
  }

  function cardKeywords(c, chosenIds) {
    if (!c) return [];
    var text = String(c.base || '');
    (chosenIds || []).forEach(function (uid) {
      var u = findUpgrade(c, uid);
      if (u && u.text) text += ' ' + u.text;
    });
    var keys = [];
    function addKey(k) {
      if (k && keys.indexOf(k) < 0) keys.push(k);
    }
    var matches = text.match(/(开张|出杯|交单|空闲|充能|加速|备料|糖浆|蓄冷|热机|连击|小费|加班|继承)/g) || [];
    matches.forEach(addKey);
    if (c.id === 'veteran') addKey('加班');
    if (c.id === 'brown') addKey('糖浆');
    if (c.id === 'cooler') addKey('蓄冷');
    if (c.id === 'shaker') addKey('热机');
    if (c.id === 'linkage') addKey('连击');
    if (c.line === '果茶') addKey('备料');
    return keys.map(function (k) {
      return KEYWORDS.filter(function (x) { return x.k === k; })[0];
    }).filter(Boolean);
  }

  function fmtNum(v) {
    return Number(Number(v).toFixed(2)).toString();
  }

  function dynVal(text, changed) {
    return changed ? ('<span class="dyn-val">' + E(text) + '</span>') : E(text);
  }

  function dynamicBaseHtml(c, lv, own, cur) {
    if (!c) return '';
    var p = (cur && cur.rawParams) || {};
    function add(k) { return Number(p[k] || 0); }
    var id = c.id;
    if (id === 'jasmine') {
      var jPct = Math.round((0.25 + add('aroma_mult')) * 100);
      var jFlat = add('aroma_price');
      return '交单：下一单首杯杯价 +' + dynVal(jPct + '%', jPct !== 25) +
        '（至少 +¥3）' + (jFlat > 0 ? ('再 ' + dynVal('+¥' + jFlat, true)) : '') + '。';
    }
    if (id === 'osmanthus') {
      var oQ = 2 + add('quality_add');
      var oOrd = Math.round(add('perfect_order_mult') * 100);
      return '评价等级 +' + dynVal(String(oQ), oQ !== 2) +
        '；完美交单额外奖赏基础杯价总和 15%（至少 +¥3）' +
        (oOrd > 0 ? ('，完美整单收入再 ' + dynVal('+' + oOrd + '%', true)) : '') + '。';
    }
    if (id === 'tangerine') {
      var tCh = 0.6 + add('tail_charge');
      return '每单最后一杯开做充能 ' + dynVal(fmtNum(tCh) + ' 秒', tCh !== 0.6) + '；单杯交单后加速 0.6 秒。';
    }
    if (id === 'pearl') {
      var pFlat = add('repeat_price');
      return '同单第 2 杯起，杯价逐杯叠加 +15%' +
        (pFlat > 0 ? ('，第 2 杯起再 ' + dynVal('+¥' + pFlat, true)) : '') + '。';
    }
    if (id === 'cream') {
      var cFlat = add('milk_price');
      var cMult = Math.round(add('milk_cup_mult') * 100);
      return '顾客想喝奶茶时，每杯杯价 +20%（至少 +¥3）' +
        (cFlat > 0 ? ('再 ' + dynVal('+¥' + cFlat, true)) : '') +
        (cMult > 0 ? ('，并额外 ' + dynVal('+' + cMult + '%', true)) : '') + '。';
    }
    if (id === 'brown') {
      var bFlat = add('syrup_price');
      var bMult = Math.round(add('syrup_cup_mult') * 100);
      return '每累计出杯 3 次攒 1 份糖浆；下 1 杯消耗 1 份成为「糖浆杯」，杯价 +45%（至少 +¥5）' +
        (bFlat > 0 ? ('再 ' + dynVal('+¥' + bFlat, true)) : '') +
        (bMult > 0 ? ('，并额外 ' + dynVal('+' + bMult + '%', true)) : '') + '。';
    }
    if (id === 'grape') {
      var gFlat = add('full_prep_price');
      var gMult = Math.round(add('full_prep_mult') * 100);
      return '满料时，每杯杯价 +25%（至少 +¥4）' +
        (gFlat > 0 ? ('再 ' + dynVal('+¥' + gFlat, true)) : '') +
        (gMult > 0 ? ('，并额外 ' + dynVal('+' + gMult + '%', true)) : '') + '。';
    }
    if (id === 'lemon') {
      var lCh = 1.5 + add('spend_charge');
      var lFlat = add('spend_cup_price');
      var lMult = Math.round(add('spend_cup_mult') * 100);
      var lCost = p.spend_cost !== undefined ? p.spend_cost : Math.max(1, 2 - add('spend_reduction'));
      return '满 3 份备料开做消耗 ' + dynVal(lCost + ' 份', lCost !== 2) +
        '：充能 ' + dynVal(fmtNum(lCh) + ' 秒', lCh !== 1.5) +
        ' 且本杯杯价 +25%' +
        (lFlat > 0 ? ('再 ' + dynVal('+¥' + lFlat, true)) : '') +
        (lMult > 0 ? ('，并额外 ' + dynVal('+' + lMult + '%', true)) : '') + '。';
    }
    if (id === 'orange') {
      var oPrep = 1 + add('order_prep');
      return '交单：自身备料 +' + dynVal(oPrep + ' 份', oPrep !== 1) + '；单杯交单额外充能 0.5 秒。';
    }
    if (id === 'veteran') {
      var vTime = 2 + add('overtime');
      var vMult = Math.round((0.20 + add('overtime_order_mult')) * 100);
      return '打烊加班 +' + dynVal(fmtNum(vTime) + ' 秒', vTime !== 2) +
        '；加班期间交单整单收入 +' + dynVal(vMult + '%', vMult !== 20) + '。';
    }
    if (id === 'student') {
      var stQ = 1 + add('student_quality');
      var stCh = 0.7 + add('student_charge');
      return '学生评价等级 +' + dynVal(String(stQ), stQ !== 1) +
        '；学生杯开做充能 ' + dynVal(fmtNum(stCh) + ' 秒', stCh !== 0.7) + '。';
    }
    if (id === 'mixer') {
      var mCh = 0.2 + add('rhythm_charge');
      var mHa = 1.0 + add('rhythm_haste');
      var mAll = Math.round(add('all_order_mult') * 100);
      return '每累计出杯 3 次，全店充能 ' + dynVal(fmtNum(mCh) + ' 秒', mCh !== 0.2) +
        ' 并加速 ' + dynVal(fmtNum(mHa) + ' 秒', mHa !== 1.0) +
        (mAll > 0 ? ('；常驻：全店每笔交单整单收入 ' + dynVal('+' + mAll + '%', true)) : '') + '。';
    }
    if (id === 'prep') {
      var fruitCap = (state && (state.relics || []).indexOf('fruit_vault') >= 0) ? 5 : 3;
      var prPrep = Math.min(fruitCap, 2 + add('fruit_open_prep'));
      var prMult = Math.round((0.10 + add('fruit_full_mult')) * 100);
      var prFlat = add('fruit_full_cup_price');
      return '开张：所有果茶 +' + dynVal(prPrep + ' 份', prPrep !== 2) +
        ' 备料；常驻：满料果茶杯价 +' + dynVal(prMult + '%', prMult !== 10) +
        (prFlat > 0 ? ('再 ' + dynVal('+¥' + prFlat, true)) : '') + '。';
    }
    if (id === 'enthusiast') {
      if (!own) return E(c.base);
      var eHa = 1.2 + add('event_order_self_haste');
      var eTip = Math.round(2 + (Math.max(1, lv) - 1) * 0.5) + add('all_order_tip');
      var eAll = Math.round(add('all_order_mult') * 100);
      return '交单：该饮品加速 ' + dynVal(fmtNum(eHa) + ' 秒', eHa !== 1.2) +
        '，并收小费 ' + dynVal('¥' + eTip, eTip !== 2) +
        (eAll > 0 ? ('；常驻：全店每笔交单整单收入 ' + dynVal('+' + eAll + '%', true)) : '') + '。';
    }
    if (id === 'service') {
      var svMult = Math.round((0.18 + add('service_perfect_mult')) * 100);
      var svFlat = add('perfect_tip');
      return '交单：若获得「完美」评价，额外收整单 ' + dynVal(svMult + '%', svMult !== 18) +
        ' 小费（至少 +¥3）' + (svFlat > 0 ? ('再 ' + dynVal('+¥' + svFlat, true)) : '') + '。';
    }
    if (id === 'promoter') {
      if (!own) return E(c.base);
      var prBase = 2 + Math.floor(Math.max(1, lv) / 3);
      var prOpen = prBase + Math.trunc(add('open_guests'));
      var prOrd = Math.round(add('guest_order_mult') * 100);
      return '开张多招来 ' + dynVal(prOpen + ' 位', prOpen !== 2) + ' 顾客' +
        (prOrd > 0 ? ('；常驻：红人招来的顾客交单时整单收入 ' + dynVal('+' + prOrd + '%', true)) : '') + '。';
    }
    if (id === 'sales') {
      var saPct = Math.min(100, Math.round((0.25 + add('addon_chance')) * 100));
      var saCh = 0.8 + add('addon_charge');
      var saMult = Math.round((0.20 + add('sales_bonus_mult')) * 100);
      var saFlat = add('addon_price');
      return '顾客下单 ' + dynVal(saPct + '%', saPct !== 25) +
        ' 概率加买 1 杯（加购杯开做充能 ' + dynVal(fmtNum(saCh) + ' 秒', saCh !== 0.8) +
        ' 且杯价 +' + dynVal(saMult + '%', saMult !== 20) +
        (saFlat > 0 ? ('再 ' + dynVal('+¥' + saFlat, true)) : '') + '）。';
    }
    if (id === 'shaker') {
      var shHa = 0.65 + add('cup_haste');
      var shCap = 5 + Math.trunc(add('shaker_cap_add'));
      var shHMult = Math.round(add('shaker_hasted_mult') * 100);
      return '出杯该饮品加速 ' + dynVal(fmtNum(shHa) + ' 秒', shHa !== 0.65) +
        '；加速中连续出杯叠加「热机」：每层杯价 +¥1（上限 ' + dynVal(shCap + ' 层', shCap !== 5) +
        '，空闲清零）' + (shHMult > 0 ? ('；加速中出杯杯价额外 ' + dynVal('+' + shHMult + '%', true)) : '') + '。';
    }
    if (id === 'cooler') {
      var coCh = 1 + add('ready_charge');
      var coPct = Math.round((0.35 + add('cold_brew_bonus')) * 100);
      return '开张各蓄冷 1 层；空闲 1 秒、仅排 1 单时缓慢蓄冷、或每交 3 单推进蓄冷进度。新单首杯消耗 1 层蓄冷：充能 ' +
        dynVal(fmtNum(coCh) + ' 秒', coCh !== 1) +
        '、首杯杯价 +' + dynVal(coPct + '%', coPct !== 35) + '，且本单必得「完美」评价。';
    }
    if (id === 'linkage') {
      var lkCh = 0.2 + add('link_charge');
      var lkCCh = 0.35 + add('combo_charge_add');
      var lkCash = 6 + Math.round(add('combo_cash_add'));
      return '出杯给其他饮品充能 ' + dynVal(fmtNum(lkCh) + ' 秒', lkCh !== 0.2) +
        '；3 秒内全店连出 4 杯触发「连击」：全店充能 ' + dynVal(fmtNum(lkCCh) + ' 秒', lkCCh !== 0.35) +
        ' 并奖赏 ' + dynVal('+¥' + lkCash, lkCash !== 6) + '。';
    }
    if (id === 'batch') {
      var baCh = 0.8 + add('repeat_charge');
      var baStep = Math.round((0.20 + add('batch_step_add')) * 100);
      return '同单第 2 杯起开做充能 ' + dynVal(fmtNum(baCh) + ' 秒', baCh !== 0.8) +
        '，且杯价逐杯叠加 +' + dynVal(baStep + '%', baStep !== 20) + '。';
    }
    if (id === 'starter') {
      var stHa = 0.8 + add('single_haste');
      var stProb = Math.min(100, Math.round((0.35 + add('summon_chance_add')) * 100));
      var stCap = 12 + Math.trunc(add('summon_cap_add'));
      return '单杯订单开做加速 ' + dynVal(fmtNum(stHa) + ' 秒', stHa !== 0.8) +
        '；单杯交单时 ' + dynVal(stProb + '%', stProb !== 35) +
        ' 概率再招来 1 位单杯新客（每日上限 ' + dynVal(stCap + ' 位', stCap !== 12) + '）。';
    }
    if (id === 'pulse') {
      var puHa = 1 + add('pulse_haste');
      var puCh = add('pulse_charge');
      var puCash = 4 + Math.round(add('pulse_cash_add'));
      var puFirst = p.first_pulse_time !== undefined ? Number(p.first_pulse_time) : 6;
      var puInt = p.pulse_interval !== undefined ? p.pulse_interval : 6;
      return '每 ' + dynVal(fmtNum(puInt) + ' 秒', puInt !== 6) +
        (puFirst < 6 ? ('（首次第 ' + dynVal(fmtNum(puFirst) + ' 秒', true) + '）') : '') +
        ' 全店加速 ' + dynVal(fmtNum(puHa) + ' 秒', puHa !== 1) +
        (puCh > 0 ? ('并充能 ' + dynVal(fmtNum(puCh) + ' 秒', true)) : '') +
        '，果茶各 +1 备料；已满料或非果茶制作中各爆出 ' + dynVal('+¥' + puCash, puCash !== 4) + ' 增压赏金。';
    }
    return E(c.base);
  }

  function detailBody(id, arg, frame) {
    var c = card(id);
    var lv = state.owned[id] || 1;
    var own = !!state.owned[id];
    var th = themeFor(c);
    var cur = state.current_stats && state.current_stats[id];
    var growth = c.ordinary_growth[lv - 1];
    var curTab = (frame && frame.tab) || 'base';
    if (curTab !== 'base' && curTab !== 'growth') curTab = 'base';
    var tabsList = ['base', 'growth'];
    var html = '<div class="tabs">' +
      tabsList.map(function (t, i) {
        return btn(['卡牌', '成长'][i], 'tab', { tab: t }, curTab === t ? 'selected' : 'quiet');
      }).join('') +
    '</div>';

    if (curTab === 'base') {
      html += '<div class="detail-hero">' +
        '<div class="' + th.burst + '" style="border-radius:12px">' + artImg(id) + '</div>' +
        '<div>' +
          '<span class="lv-pill ' + th.cls + '">' + E(c.line || c.kind) + ' · ' + (own ? 'Lv.' + lv : '未拥有') + '</span>' +
          '<h3 class="detail-base-txt">' + dynamicBaseHtml(c, lv, own, cur) + '</h3>' +
          '<b style="font-size:12px">' + (c.kind === '饮品'
            ? '售价 ' + money(cur ? cur.sale : growth) + ' · 制作 ' + Number((cur ? cur.seconds : c.seconds).toFixed(2)) + '秒'
            : c.kind === '员工'
              ? '营业时间 +' + Number(cur ? cur.normal_time : growth) + '秒'
              : '全店效率 +' + Number((Number(cur ? cur.efficiency : growth) * 100).toFixed(1)) + '%') + '</b>' +
        '</div>' +
      '</div>';
      if (c.kind === '饮品') {
      }
      var chosen = state.selected[id] || [];
      if (chosen.length) {
        html += '<div class="note-box" style="background:#dff7e7"><b>已选研发</b><br>' +
          chosen.map(function (uid) {
            var u = findUpgrade(c, uid);
            return '• ' + E(u.name) + '：' + E(u.text);
          }).join('<br>') +
        '</div>';
      }
      var kws = cardKeywords(c, chosen);
      if (kws.length) {
        html += '<div class="detail-kw-box">' +
          '<div class="detail-kw-title">涉及关键词</div>' +
          '<div class="kw-grid compact">' +
            kws.map(function (it) {
              return '<div class="kw-card"><span class="kw-badge ' + it.cls + '">' + E(it.k) + '</span><div>' + E(it.desc) + '</div></div>';
            }).join('') +
          '</div>' +
        '</div>';
      }
    } else {
      html += '<div class="note-box">' + E(c.ordinary_attribute) + ' · 原价 ' + money(c.purchase_price) + '</div>' +
        '<div class="growth-grid">' +
          c.ordinary_growth.map(function (v, i) {
            return '<div class="growth-cell ' + (own && i + 1 === lv ? 'current' : '') + '">Lv.' + (i + 1) +
              '<b>' + (c.kind === '设备' ? Number((v * 100).toFixed(1)) + '%' : v) + '</b></div>';
          }).join('') +
        '</div>';
    }

    if (state.phase === 'prep' && !state.pending) {
      if (arg && arg.shopSlot !== undefined && state.shop && state.shop[arg.shopSlot] === id) {
        var sPrice = (state.shop_prices && state.shop_prices[arg.shopSlot]) || c.purchase_price;
        var sOwn = state.owned[id] || 0;
        var sCanBuy = state.cash >= sPrice && sOwn < 9;
        var sLabel = sOwn >= 9
          ? '已满级'
          : (state.cash < sPrice ? ('现金不足（差 ' + money(sPrice - state.cash) + '）') : ('购买 ' + money(sPrice) + (sOwn ? ' · 升至 Lv.' + (sOwn + 1) : '')));
        html += '<div class="detail-quick-act">' + btn(sLabel, 'buy', { slot: arg.shopSlot }, 'primary', !sCanBuy) + '</div>';
      } else if (own) {
        var isOn = (state.active[c.kind] || []).indexOf(id) >= 0;
        html += '<div class="detail-quick-act">' +
          btn(isOn ? '撤下' : '上阵', 'activate', { id: id }, isOn ? 'amber' : 'primary') +
          btn('出售', 'confirmSell', { id: id }, 'quiet') +
        '</div>';
      }
    }
    return html;
  }

  function linkKeywords(escapedText) {
    return String(escapedText || '').replace(/(开张|出杯|交单|空闲|充能|加速|备料|糖浆|蓄冷|热机|连击|小费|加班|继承)/g, function (k) {
      return '<span class="kw-inline" data-action="chooseKw" data-arg="' + E(JSON.stringify({ k: k })) + '">' + k + '</span>';
    });
  }

  function eventNameById(id) {
    if (!id || !Core.events) return '';
    var evs = Core.events;
    if (evs.opening && evs.opening.id === id) return evs.opening.name;
    var lists = [evs.daily || [], evs.boss || []];
    for (var i = 0; i < lists.length; i += 1) {
      for (var j = 0; j < lists[i].length; j += 1) {
        if (lists[i][j].id === id) return lists[i][j].name;
      }
    }
    return '';
  }

  function historyChartHtml(frame) {
    var list = (state && state.history) || [];
    if (!list.length) {
      return '<div class="note-box">暂无经营记录，先完成第 1 天营业吧！</div>';
    }
    var rawIdx = (frame && typeof frame.selectedHistIdx === 'number') ? frame.selectedHistIdx : -1;
    var idx = Math.max(0, Math.min(list.length - 1, rawIdx < 0 ? list.length - 1 : rawIdx));
    if (frame) frame.selectedHistIdx = idx;
    var rents = (Core.constants && Core.constants.RENTS) || { 4: 240, 8: 980, 12: 3300, 16: 8800 };
    var W = 320, H = 154, PL = 34, PR = 14, PT = 16, PB = 26;
    var cw = W - PL - PR, ch = H - PT - PB;
    var minDay = 1;
    var maxDay = Math.max(4, list[list.length - 1].day);
    var maxVal = 60;
    for (var i = 0; i < list.length; i += 1) {
      if (Number(list[i].income || 0) > maxVal) maxVal = Number(list[i].income || 0);
    }
    var rentDays = [4, 8, 12, 16].filter(function (d) { return d <= maxDay; });
    maxVal = Math.ceil((maxVal * 1.15) / 20) * 20;

    function xFor(day) {
      if (maxDay === minDay) return PL + cw / 2;
      return PL + ((day - minDay) / (maxDay - minDay)) * cw;
    }
    function yFor(val) {
      return PT + ch - (Math.max(0, val) / maxVal) * ch;
    }

    var gridSvg = '';
    [0, 0.5, 1].forEach(function (f) {
      var v = Math.round(maxVal * f);
      var y = yFor(v).toFixed(1);
      gridSvg += '<line x1="' + PL + '" y1="' + y + '" x2="' + (W - PR) + '" y2="' + y + '" stroke="rgba(31,27,22,0.13)" stroke-width="1"/>' +
        '<text x="' + (PL - 5) + '" y="' + (Number(y) + 3.5).toFixed(1) + '" text-anchor="end" font-size="9" font-weight="800" fill="rgba(31,27,22,0.62)">' + v + '</text>';
    });

    var rentSvg = '';
    rentDays.forEach(function (d) {
      var rx = xFor(d).toFixed(1);
      var isRightEdge = d === maxDay;
      var anchor = isRightEdge ? 'end' : 'middle';
      rentSvg += '<line x1="' + rx + '" y1="' + PT + '" x2="' + rx + '" y2="' + (PT + ch) + '" stroke="rgba(235,100,90,0.48)" stroke-width="1.4" stroke-dasharray="3 3"/>' +
        '<text x="' + rx + '" y="' + (PT - 4) + '" text-anchor="' + anchor + '" font-size="8.5" font-weight="900" fill="#B8332A">交租</text>';
    });

    var pts = list.map(function (r) {
      return { x: xFor(r.day), y: yFor(Number(r.income || 0)), r: r };
    });
    var linePts = pts.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    var areaPts = pts.length
      ? (pts[0].x.toFixed(1) + ',' + (PT + ch).toFixed(1) + ' ' + linePts + ' ' + pts[pts.length - 1].x.toFixed(1) + ',' + (PT + ch).toFixed(1))
      : '';

    var xLabelsSvg = list.map(function (r, i) {
      var show = list.length <= 8 || r.day === 1 || r.day % 4 === 0 || i === list.length - 1 || i === idx;
      if (!show) return '';
      return '<text x="' + xFor(r.day).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="9" font-weight="' + (i === idx ? '900' : '800') + '" fill="' + (i === idx ? '#1F1B16' : 'rgba(31,27,22,0.62)') + '">D' + r.day + '</text>';
    }).join('');

    var dotsSvg = pts.map(function (p, i) {
      var sel = i === idx;
      return '<g class="hist-dot" data-action="pickHist" data-arg="' + E(JSON.stringify({ idx: i })) + '">' +
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="11" fill="transparent"/>' +
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (sel ? 5.6 : 3.6) + '" fill="' + (sel ? '#FFCF48' : '#FFFFFF') + '" stroke="#1F1B16" stroke-width="' + (sel ? 2.6 : 2) + '"/>' +
      '</g>';
    }).join('');

    var chartSvg =
      '<div class="hist-chart-card">' +
        '<div class="hist-chart-legend">' +
          '<span><span style="display:inline-block;width:10px;height:3px;background:#237D5E;vertical-align:middle;margin-right:3px;border-radius:2px"></span>日营收</span>' +
          '<span><span style="display:inline-block;width:0;height:10px;border-left:1.8px dashed rgba(235,100,90,0.85);vertical-align:middle;margin-right:4px"></span>交租日（点圆点定位）</span>' +
        '</div>' +
        '<svg class="hist-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="每日营收折线图">' +
          gridSvg +
          rentSvg +
          (pts.length > 1 ? '<polygon points="' + areaPts + '" fill="rgba(35,125,94,0.16)"/>' : '') +
          (pts.length > 1 ? '<polyline points="' + linePts + '" fill="none" stroke="#1F1B16" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>' : '') +
          (pts.length > 1 ? '<polyline points="' + linePts + '" fill="none" stroke="#237D5E" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' : '') +
          xLabelsSvg +
          dotsSvg +
        '</svg>' +
      '</div>';

    var listHtml = '<div class="hist-scroll-list">' +
      list.slice().reverse().map(function (r) {
        var rIdx = list.indexOf(r);
        var eName = eventNameById(r.event_id);
        var isSel = rIdx === idx;
        var extras = [];
        if (isSel) {
          extras.push('完成 ' + r.orders + '单 · ' + r.cups + '杯');
          if (r.carry > 0) extras.push('继承 +' + Math.round(r.carry) + 's');
          if (r.boss_bonus > 0) extras.push('大考奖 +' + money(r.boss_bonus));
          if (r.perfect > 0) extras.push('完美 ' + r.perfect + '单');
          if (r.timed_out > 0) extras.push('超时 ' + r.timed_out);
        }
        return '<button type="button" class="hist-row-btn' + (isSel ? ' on' : '') + '" data-action="pickHist" data-arg="' + E(JSON.stringify({ idx: rIdx })) + '">' +
          '<div><b style="font-size:12.5px">D' + r.day + '</b>' + (eName ? ' <small>' + E(eName) + '</small>' : '') +
            (isSel
              ? '<div class="hist-row-extra">' + E(extras.join(' · ')) + '</div>'
              : '<br><small>' + r.orders + '单 · ' + r.cups + '杯' + (r.carry > 0 ? ' · 继承+' + Math.round(r.carry) + 's' : '') + '</small>') +
          '</div>' +
          '<b>' + money(r.income) + '</b>' +
        '</button>';
      }).join('') +
    '</div>';

    return chartSvg + listHtml;
  }

  function openModal(type, arg, opts) {
    arg = arg || {};
    opts = opts || {};
    if (state && state.pending && type !== 'choose' && type !== 'keywords' && type !== 'help') {
      type = 'choose';
      arg = {};
      opts = { reset: true };
    }
    if (type === 'collection') {
      type = 'album';
    } else if (type === 'relicBook') {
      type = 'album';
      arg = { kind: '镇店之宝' };
    }
    if ((type === 'roster' || type === 'album') && arg.kind && (kinds.indexOf(arg.kind) >= 0 || (type === 'album' && arg.kind === '镇店之宝'))) {
      if (type === 'roster') filter = arg.kind;
    }
    var initFilter = type === 'album'
      ? (arg.kind || '饮品')
      : (type === 'roster' ? filter : '饮品');
    var hl = (state && state.history) || [];
    var frame = {
      type: type,
      arg: arg,
      page: type === 'help' ? Math.max(0, Math.min(GUIDE_TOTAL - 1, Number(arg.page || 0))) : 0,
      tab: 'base',
      filter: initFilter,
      expandedReceipt: null,
      chooseKw: null,
      selectedHistIdx: type === 'history' ? Math.max(0, hl.length - 1) : -1
    };
    if (opts.reset) {
      modalStack = [frame];
    } else {
      var cur = topModal();
      var sameTop = cur && cur.type === type && JSON.stringify(cur.arg || {}) === JSON.stringify(arg || {});
      if (sameTop) {
        renderModal();
        overlay.hidden = false;
        return;
      }
      modalStack.push(frame);
    }
    if (overlay.hidden) {
      lastFocusEl = document.activeElement || null;
    }
    renderModal();
    overlay.hidden = false;
    var heading = panel.querySelector('h2');
    if (heading && heading.focus) {
      try { heading.focus(); } catch (e) {}
    }
  }

  function popModal() {
    var cur = topModal();
    if (!cur) {
      overlay.hidden = true;
      return;
    }
    if (state && state.pending && cur.type === 'choose') {
      return showToast('请先选择一项研发');
    }
    modalStack.pop();
    if (state && state.pending && !modalStack.length) {
      openModal('choose', {}, { reset: true });
      return;
    }
    if (modalStack.length > 0) {
      renderModal();
      overlay.hidden = false;
      var heading = panel.querySelector('h2');
      if (heading && heading.focus) {
        try { heading.focus(); } catch (e) {}
      }
    } else {
      overlay.hidden = true;
      if (lastFocusEl && document.body && document.body.contains(lastFocusEl) && lastFocusEl.focus) {
        try { lastFocusEl.focus(); } catch (e) {}
      }
      lastFocusEl = null;
    }
  }

  function closeModal() {
    popModal();
  }

  function renderModal() {
    var frame = topModal();
    if (!frame) return;
    var type = frame.type, arg = frame.arg || {}, title = '', titleIcon = '', tone = 'tone-green', body = '';
    var curFilter = frame.filter || filter;

    if (type === 'choose') {
      var p = state.pending;
      var c = card(p.card);
      tone = 'tone-purple';
      titleIcon = ico('star');
      title = c.name + ' · Lv.' + p.level + ' 研发';
      var kwObj = frame.chooseKw ? KEYWORDS.filter(function (x) { return x.k === frame.chooseKw; })[0] : null;
      body = '<p style="margin:0;font-size:12px;font-weight:800">选择一项永久强化（原有能力保留，点虚线词看解释）：</p>' +
        p.options.map(function (uid) {
          var u = findUpgrade(c, uid);
          var isKey = !!(u && u.keystone);
          var changes = ((state.option_changes && state.option_changes[uid]) || []).filter(function (d) {
            return Math.abs(d.after - d.before) > 1e-9;
          });
          return '<div role="button" tabindex="0" class="choice-card' + (isKey ? ' keystone' : '') + '" data-action="choose" data-arg="' + E(JSON.stringify({ id: uid })) + '">' +
            '<div class="choice-head"><b>' + E(u.name) + '</b>' + (isKey ? '<span class="keystone-badge">' + ico('star') + ' 质变研发</span>' : '') + '</div>' +
            '<span>' + linkKeywords(E(u.text)) + '</span>' +
            (changes.length ? '<small>' + changes.map(function (d) { return E(d.label) + '：' + statText(d.before, d) + ' → ' + statText(d.after, d); }).join('；') + '</small>' : '') +
          '</div>';
        }).join('') +
        (kwObj
          ? '<div class="kw-inline-tip">' +
              '<div class="kw-inline-tip-body"><b>[' + E(kwObj.k) + ']</b>：' + E(kwObj.desc) + '</div>' +
              '<button type="button" class="kw-inline-dismiss" data-action="clearChooseKw" aria-label="收起提示">' + ico('close') + '</button>' +
            '</div>'
          : '') +
        '<div class="choose-foot">' +
          btn(p.rerolled ? '已使用本次免费刷新' : (ico('refresh') + ' 免费刷新一次'), 'reroll_research', {}, 'quiet', !!p.rerolled) +
        '</div>';
    } else if (type === 'help') {
      var hp = renderHelpPage(frame);
      tone = 'tone-gold';
      titleIcon = ico('help');
      title = hp.title;
      body = hp.body;
    } else if (type === 'keywords') {
      tone = 'tone-gold';
      title = '关键词与机制速查';
      body = kwGlossaryHtml();
    } else if (type === 'kwTip') {
      var found = KEYWORDS.filter(function (x) { return x.k === arg.k; })[0] || KEYWORDS[0];
      var liveNote = '';
      if (arg.k === '备料' && arg.cap) {
        var prepVal = Number(arg.prep || 0), capVal = Number(arg.cap || 3), pctVal = Number(arg.pct || 0);
        liveNote = '<div class="note-box" style="background:#dff7e7;font-size:12.5px">当前备料 <b>' + prepVal + '/' + capVal + '</b>' +
          (pctVal > 0 ? '，下杯制作加快 <b>' + pctVal + '%</b>。' : '，果茶每出 1 杯充 1 格。') + '</div>';
      } else if (arg.k === '蓄冷') {
        var cbPct = (state.business && state.business.coldBrewPct !== undefined) ? state.business.coldBrewPct : 35;
        if (Number(arg.ready || 0) > 0) {
          liveNote = '<div class="note-box" style="background:#dff3ff;font-size:12.5px">当前已蓄冷 <b>' + Number(arg.ready) + '/' + Number(arg.cap || 1) + '</b> 层' +
            (arg.deep ? '（深冷加强）' : '') + '，新单首杯消耗 1 层蓄冷，充能 <b>+' + Number(arg.charge || 1) + ' 秒</b>、首杯杯价 <b>+' + cbPct + '%</b>，且本单必得「完美」评价。</div>';
        } else {
          liveNote = '<div class="note-box" style="background:#eef8ff;font-size:12.5px">正在蓄冷中：空闲 1 秒蓄满 1 层；仅排 1 单时按 70% 速度蓄冷，每交 3 单推进 60% 进度，交单清台进入空闲立即推进 75% 进度。</div>';
        }
      } else if (arg.k === '热机' && Number(arg.streak || 0) > 0) {
        var sCap = (state.business && state.business.shakerCap) || 5;
        liveNote = '<div class="note-box" style="background:#ffe7dc;font-size:12.5px">当前热机 <b>' + Number(arg.streak) + '/' + sCap + '</b> 层，加速中每杯额外 <b>+¥' + Number(arg.streak) + '</b>。</div>';
      } else if (arg.k === '利息') {
        var savedCash = Math.round(Number(state.cash || 0));
        var intPrev = Number(state.interest_preview || 0);
        var intCap = Number(state.interest_cap || 100);
        liveNote = '<div class="note-box" style="background:#dff7e7;font-size:12.5px">当前留存 <b>' + money(savedCash) + '</b> → 今日开张可锁利息 <b>+' + money(intPrev) + '</b>（单日上限 <b>' + money(intCap) + '</b>）。</div>';
      }
      tone = 'tone-gold';
      title = found.k + ' · 机制说明';
      body = liveNote + '<div class="note-box" style="font-size:13px">' + E(found.desc) + '</div>' +
        btn('查看全部关键词', 'keywords', {}, 'quiet');
    } else if (type === 'focusDetail') {
      var focusName = ['纯茶', '奶茶', '果茶'][Number(state.focus || 0)];
      var evOv = state.event_info && state.event_info.lineWeights ? state.event_info : null;
      tone = 'tone-coral';
      titleIcon = ico('fire');
      title = focusName + '热卖商圈';
      body = '<div class="note-box">当前周期约 <b>' + (state.focus_share || 50) + '%</b> 的顾客偏好点 <b>' + E(focusName) + '</b> 类饮品！</div>' +
        (evOv ? '<div class="note-box" style="background:#fff4d6">今日受奇遇「<b>' + E(evOv.name) + '</b>」影响，顾客品类偏好以今日奇遇为准。</div>' : '') +
        '<div class="note-box" style="background:#dff7e7">当前菜单：' +
          ['纯茶', '奶茶', '果茶'].map(function (k) {
            return '<b>' + k + '</b>' + (state.covered_lines && state.covered_lines[k] ? ico('check') : '（未上）');
          }).join(' · ') +
        '</div>' +
        '<p style="margin:0;font-size:11.5px;font-weight:700">提示：每 4 天（第 5 / 9 / 13 天）会切换热卖品类。未上阵的品类也不会流失，顾客会改点店里招牌饮品。</p>';
    } else if (type === 'detail') {
      title = nameOf(arg.id);
      body = detailBody(arg.id, arg, frame);
    } else if (type === 'eventDetail') {
      var ev = arg.kind === 'boss' ? state.boss_info : state.event_info;
      var isBoss = arg.kind === 'boss' || (ev && ev.tone === 'boss');
      tone = isBoss ? 'tone-coral' : 'tone-gold';
      titleIcon = eventIco(ev.id);
      title = ev.name;
      var bossMeta = '';
      if (isBoss && ev) {
        var dueDay = Math.min(16, Math.ceil(Number(state.day || 1) / 4) * 4);
        var rentsMap = (Core.constants && Core.constants.RENTS) || { 4: 240, 8: 980, 12: 3300, 16: 8800 };
        var countsArr = (Core.constants && Core.constants.COUNTS) || [];
        var dueRentVal = rentsMap[dueDay] || 0;
        var baseDem = countsArr[dueDay - 1] || 18;
        if (ev.rushGoalRatio && ev.rushRentRatio) {
          var reqOrd = Math.max(10, Math.round(baseDem * ev.rushGoalRatio));
          var rushPay = Math.round(dueRentVal * ev.rushRentRatio);
          bossMeta = '<div class="note-box" style="background:#dff7e7"><b>第 ' + dueDay + ' 天大考目标</b>：完成 <b>≥' + reqOrd + ' 单</b> → 额外奖金 <b>' + money(rushPay) + '</b>（当期房租 ' + Math.round(ev.rushRentRatio * 100) + '%）</div>';
        } else if (ev.cleanRentRatio) {
          var cleanPay = Math.round(dueRentVal * ev.cleanRentRatio);
          bossMeta = '<div class="note-box" style="background:#dff7e7"><b>第 ' + dueDay + ' 天大考目标</b>：<b>零漏单零超时</b> → 额外奖金 <b>' + money(cleanPay) + '</b>（当期房租 ' + Math.round(ev.cleanRentRatio * 100) + '%）</div>';
        } else if (ev.perfectOrderMult) {
          bossMeta = '<div class="note-box" style="background:#dff7e7"><b>第 ' + dueDay + ' 天大考红利</b>：每笔完美评价整单收入 <b>+' + Math.round((ev.perfectOrderMult - 1) * 100) + '%</b>（可上阵桂冠乌龙/蓄冷待机柜/贴心招待冲刺）</div>';
        } else if (ev.goodOrderMult) {
          bossMeta = '<div class="note-box" style="background:#dff7e7"><b>第 ' + dueDay + ' 天大考红利</b>：满意 / 完美整单收入 <b>+' + Math.round((ev.goodOrderMult - 1) * 100) + '%</b>，普通评价 <b>-' + Math.round((1 - (ev.normalOrderMult || 1)) * 100) + '%</b></div>';
        }
      }
      body = '<div class="note-box">' + E(ev.summary) + '</div>' +
        bossMeta +
        '<p style="margin:0;font-size:12px;font-weight:700">' + (isBoss ? '备战席上下阵免费，大考当天可临时换阵冲刺！' : '今日全天生效，可在备店时根据奇遇调整阵容。') + '</p>';
    } else if (type === 'relicDetail') {
      var rInfo = (state.relic_infos || []).filter(function (x) { return x.id === arg.id; })[0];
      if (!rInfo) rInfo = (Core.relics || []).filter(function (x) { return x.id === arg.id; })[0];
      tone = 'tone-gold';
      titleIcon = relicIco(rInfo.id);
      title = rInfo.name;
      var prog = '';
      if (rInfo.id === 'refresh_gold') {
        var rgCount = Number(state.refreshGoldCount || 0);
        var rgBonus = Math.min(6, rgCount * 0.5);
        prog = '<div class="note-box" style="background:#dff7e7">获得后已刷新 <b>' + rgCount + '</b> 次 → 本局所有饮品每杯永久 <b>+¥' + rgBonus.toFixed(1).replace(/\.0$/, '') + '</b>' + (rgCount >= 12 ? '（已达上限）' : '（上限 +¥6）') + '</div>';
      }
      if (rInfo.id === 'bargain_badge') prog = '<div class="note-box" style="background:#dff7e7">今日剩余免费刷新：<b>' + (state.freeLeft || 0) + '</b> 次</div>';
      body = '<span class="lv-pill" style="background:' + E(rInfo.color) + ';align-self:flex-start">' + E(rInfo.tag) + '</span>' +
        '<div class="note-box">' + E(rInfo.summary) + '</div>' + prog;
    } else if (type === 'album') {
      var albumTabs = ['饮品', '员工', '设备', '镇店之宝'];
      var aTab = albumTabs.indexOf(curFilter) >= 0 ? curFilter : '饮品';
      var colInfo = collectionCount();
      var pctCol = Math.round((colInfo.total * 100) / Math.max(1, colInfo.max));
      tone = 'tone-gold';
      titleIcon = ico('book');
      title = '茶铺贴纸图鉴';
      var gridHtml = '';
      if (aTab === '镇店之宝') {
        gridHtml = '<div class="album-grid">' + (Core.relics || []).map(function (r) {
          var seenR = !!(meta.seenRelics && meta.seenRelics[r.id]);
          var bg = r.color || '#FFCF48';
          return '<button type="button" class="album-tile' + (seenR ? ' seen' : ' unseen') + '" data-action="relicDetail" data-arg="' + E(JSON.stringify({ id: r.id })) + '">' +
            '<div class="album-art relic-art" style="background:' + E(bg) + '">' + relicIco(r.id) + '</div>' +
            '<b>' + E(r.name) + '</b>' +
            '<span class="album-pill' + (seenR ? ' ok' : '') + '">' + (seenR ? ico('check') + '已收录' : '未收录') + '</span>' +
          '</button>';
        }).join('') + '</div>';
      } else {
        var aCards = catalog.cards.filter(function (c) { return c.kind === aTab; });
        gridHtml = '<div class="album-grid">' + aCards.map(function (c) {
          var maxLv = Number((meta.seenCards && meta.seenCards[c.id]) || 0);
          var seenC = maxLv > 0;
          var th = themeFor(c);
          return '<button type="button" class="album-tile' + (seenC ? ' seen' : ' unseen') + '" data-action="detail" data-arg="' + E(JSON.stringify({ id: c.id })) + '">' +
            '<div class="album-art ' + th.burst + '">' + artImg(c.id) + '</div>' +
            '<b>' + E(c.name) + '</b>' +
            '<span class="album-pill' + (seenC ? ' ' + th.cls : '') + '">' + (seenC ? '最高 Lv.' + maxLv : '未收录') + '</span>' +
          '</button>';
        }).join('') + '</div>';
      }
      body =
        '<div class="album-progress">' +
          '<div class="album-prog-head"><span>收集进度</span><b>' + colInfo.total + ' / ' + colInfo.max + '（' + pctCol + '%）</b></div>' +
          '<div class="album-prog-track"><div class="album-prog-fill" style="width:' + pctCol + '%"></div></div>' +
        '</div>' +
        '<div class="tabs album-tabs">' + albumTabs.map(function (k) {
          return btn(k, 'filter', { kind: k }, aTab === k ? 'selected' : 'quiet');
        }).join('') + '</div>' +
        gridHtml;
    } else if (type === 'records') {
      syncMetaFromState(state);
      var rCol = collectionCount();
      tone = 'tone-gold';
      titleIcon = ico('trophy');
      title = '店长战绩档案';
      var recentHtml = (meta.recentRuns && meta.recentRuns.length)
        ? meta.recentRuns.map(function (run) {
            var thumbs = (run.drinks || []).map(function (did) {
              var dc = card(did);
              var dth = themeFor(dc);
              return dc ? '<span class="record-drink-dot ' + dth.burst + '">' + artImg(did) + '</span>' : '';
            }).join('');
            return '<div class="record-run-card ' + (run.won ? 'win' : 'lose') + '">' +
              '<div class="record-run-left">' +
                '<span class="record-badge ' + (run.won ? 'win' : 'lose') + '">' + (run.won ? '通关' : '结业') + '</span>' +
                '<div class="record-run-meta"><b>第 ' + Number(run.days || 1) + ' 天</b><small>镇店之宝 ' + Number(run.relics || 0) + ' 件</small></div>' +
              '</div>' +
              '<div class="record-drinks">' + thumbs + '</div>' +
              '<b class="record-income">' + money(run.income || 0) + '</b>' +
            '</div>';
          }).join('')
        : '<div class="note-box" style="text-align:center">还没有完赛记录，完成一局就会记入这里！</div>';
      body =
        '<div class="records-kpis">' +
          '<div class="metric-box"><small>通关次数</small><b>' + meta.wins + ' / ' + meta.runs + '</b><small class="metric-sub">胜局 / 总局</small></div>' +
          '<div class="metric-box"><small>最佳单局营收</small><b>' + money(meta.bestRunIncome) + '</b><small class="metric-sub">历史最高</small></div>' +
          '<div class="metric-box"><small>最高单日营收</small><b>' + money(meta.bestDayIncome) + '</b><small class="metric-sub">单日纪录</small></div>' +
          '<div class="metric-box"><small>累计出杯</small><b>' + meta.totalCups.toLocaleString('zh-CN') + '杯</b><small class="metric-sub">' + meta.totalOrders.toLocaleString('zh-CN') + ' 单</small></div>' +
        '</div>' +
        '<button type="button" class="records-col-strip" data-action="album">' +
          '<span>' + ico('book') + ' 贴纸收集：卡牌 <b>' + rCol.cards + '/' + rCol.cardMax + '</b> · 镇店之宝 <b>' + rCol.relics + '/' + rCol.relicMax + '</b></span>' +
          ico('arrow_right') +
        '</button>' +
        '<div class="records-sub-title">最近战绩（最多 10 局）</div>' +
        '<div class="records-list">' + recentHtml + '</div>';
    } else if (type === 'settings') {
      var mutedNow = Sfx && Sfx.isMuted();
      var reducedNow = !!(prefs && prefs.reducedFx);
      tone = 'tone-green';
      titleIcon = ico('settings');
      title = '游戏设置';
      body =
        '<div class="settings-list">' +
          '<div class="setting-row">' +
            '<div class="setting-info"><b>游戏音效</b><small>点击、出杯、暴击与结账音效</small></div>' +
            '<button type="button" class="toggle-pill' + (!mutedNow ? ' on' : '') + '" data-action="toggleSfx">' + (!mutedNow ? '开启' : '静音') + '</button>' +
          '</div>' +
          '<div class="setting-row">' +
            '<div class="setting-info"><b>动效与飘字</b><small>精简模式减少高频充能/加速飘字</small></div>' +
            '<button type="button" class="toggle-pill' + (!reducedNow ? ' on' : '') + '" data-action="toggleReducedFx">' + (!reducedNow ? '完整' : '精简') + '</button>' +
          '</div>' +
          '<div class="setting-row">' +
            '<div class="setting-info"><b>新手引导提示</b><small>重新显示锁卡、继承等首次气泡</small></div>' +
            btn('重置', 'resetTips', {}, 'quiet') +
          '</div>' +
        '</div>' +
        '<div class="settings-danger-box">' +
          '<div class="settings-sec-title">存档与数据</div>' +
          '<div class="detail-quick-act">' +
            (hasProgress() ? btn('重新开局', 'reset', {}, 'amber', state.phase === 'business') : '') +
            btn('清空战绩与图鉴', 'confirmClearMeta', {}, 'danger') +
          '</div>' +
        '</div>' +
        '<div class="settings-ver">街角茶铺 · ' + E(GAME_VER) + '</div>';
    } else if (type === 'confirmClearMeta') {
      tone = 'tone-coral';
      titleIcon = ico('warn');
      title = '清空战绩与图鉴？';
      body = '<div class="note-box">将清空本地的通关次数、最佳纪录、最近战绩与图鉴点亮进度（不影响当前进行中的一局）。</div>' +
        '<div class="detail-quick-act">' +
          btn('取消', 'close', {}, 'quiet') +
          btn('确认清空', 'clearMeta', {}, 'danger') +
        '</div>';
    } else if (type === 'roster') {
      var canSellNow = state.phase === 'prep' || state.phase === 'rent';
      title = state.phase === 'rent' ? '变卖卡牌凑房租' : '管理阵容与库存';
      body = '<div class="tabs">' + kinds.map(function (k) {
        return btn(k, 'filter', { kind: k }, curFilter === k ? 'selected' : 'quiet');
      }).join('') + '</div>';
      var items = catalog.cards.filter(function (c) { return c.kind === curFilter && state.owned[c.id]; });
      body += pagesHtml(items, 3, function (c) {
        var on = (state.active[curFilter] || []).indexOf(c.id) >= 0;
        var th = themeFor(c);
        return '<div class="inv-row">' +
          '<div class="' + th.burst + '" style="border-radius:10px">' + artImg(c.id) + '</div>' +
          '<div class="inv-info">' +
            '<b>' + E(c.name) + '</b>' +
            '<small>' + E(c.line || c.kind) + ' · Lv.' + state.owned[c.id] + '</small>' +
            '<p>' + E(c.base) + '</p>' +
            '<div class="inv-acts">' +
              btn('详情', 'detail', { id: c.id }, 'quiet') +
              btn(on ? '撤下' : '上阵', 'activate', { id: c.id }, on ? 'amber' : 'primary', state.phase !== 'prep') +
              btn('出售', 'confirmSell', { id: c.id }, 'quiet', !canSellNow) +
            '</div>' +
          '</div>' +
        '</div>';
      }, frame.page);
      body += '<small style="font-weight:800;text-align:center">' +
        (state.phase === 'rent'
          ? '当前现金 ' + money(state.cash) + ' / 应付房租 ' + money(state.rent) + ' · 出售返还 50% 购价'
          : '当前 ' + curFilter + ' ' + state.active[curFilter].length + '/' + state.caps[kinds.indexOf(curFilter)] + ' · 上下阵免费，出售清空研发') +
        '</small>';
    } else if (type === 'confirmSell') {
      var sellVal = (state.sell_prices && state.sell_prices[arg.id]) || Math.round(card(arg.id).purchase_price * (state.owned[arg.id] || 1) * 0.5);
      tone = 'tone-coral';
      title = '出售整张卡？';
      body = '<div class="note-box">出售 ' + E(nameOf(arg.id)) + ' Lv.' + state.owned[arg.id] + '，返还 ' + money(sellVal) + '。<br>所选研发会一并清空。</div>' +
        btn('确认出售', 'sell', { id: arg.id }, 'danger');
    } else if (type === 'confirmBenchBuy') {
      tone = 'tone-gold';
      titleIcon = ico('warn');
      title = arg.kind + '栏位已满';
      body = '<div class="note-box">当前<b>' + E(arg.kind) + '</b>上阵位已满（<b>' + arg.activeLen + '/' + arg.cap + '</b>）。<br>购买 <b>' + E(nameOf(arg.id)) + '</b>（' + money(arg.price) + '）后将直接放入<b>备战席</b>，不会立刻上阵生效。</div>' +
        '<p style="margin:0;font-size:12px;font-weight:700">可在「阵容」中免费替换上阵，或点击「扩店」解锁更多栏位。</p>' +
        '<div class="detail-quick-act">' +
          btn('先不买了', 'close', {}, 'quiet') +
          btn('确认买进备战 ' + money(arg.price), 'buy', { slot: arg.slot, confirmedBench: true }, 'primary') +
        '</div>';
    } else if (type === 'expansion') {
      title = '扩建街角茶铺';
      body = '<div class="note-box"><b>当前店铺 Lv.' + state.store + '</b><br>饮品 ' + state.caps[0] + ' · 员工 ' + state.caps[1] + ' · 设备 ' + state.caps[2] + '</div>' +
        (state.next_caps ? '<div class="note-box" style="background:#dff7e7"><b>扩店后 Lv.' + (state.store + 1) + '</b><br>饮品 ' + state.next_caps[0] + ' · 员工 ' + state.next_caps[1] + ' · 设备 ' + state.next_caps[2] + '</div>' : '') +
        (state.expand ? btn('花费 ' + money(state.expand) + ' 扩店', 'expand', {}, 'primary', state.cash < state.expand) : '<p style="text-align:center;font-weight:800">已达最高容量！</p>');
    } else if (type === 'bill') {
      tone = 'tone-green';
      titleIcon = ico('coin');
      title = '今日营收贡献';
      var list = (state.business && state.business.receipts) || state.lastReceipts || [];
      var byDrink = {};
      function ensureDrinkRow(id) {
        if (!byDrink[id]) {
          byDrink[id] = {
            id: id,
            revenue: 0,
            orders: 0,
            cups: 0,
            perfect: 0,
            cupsAmount: 0,
            tipAmount: 0,
            extra: 0,
            crits: 0
          };
        }
        return byDrink[id];
      }
      ((state.active && state.active['饮品']) || []).forEach(function (id) {
        ensureDrinkRow(id);
      });
      var totalRev = 0, totalOrders = 0, totalCups = 0, totalPerfect = 0;
      list.forEach(function (r) {
        if (!r || !r.drink) return;
        var row = ensureDrinkRow(r.drink);
        var amt = Number(r.amount || 0);
        row.revenue += amt;
        row.orders += 1;
        row.cups += Number(r.cups || 0);
        if (r.quality === 'perfect') { row.perfect += 1; totalPerfect += 1; }
        row.cupsAmount += Number(r.cups_amount || 0);
        row.tipAmount += Number(r.tip_amount !== undefined ? r.tip_amount : (r.rating_bonus || 0));
        row.extra += Number(r.extra || 0);
        if (r.crit) row.crits += 1;
        totalRev += amt;
        totalOrders += 1;
        totalCups += Number(r.cups || 0);
      });
      var rows = Object.keys(byDrink).map(function (id) { return byDrink[id]; });
      rows.sort(function (a, b) {
        if (b.revenue !== a.revenue) return b.revenue - a.revenue;
        if (b.cups !== a.cups) return b.cups - a.cups;
        if (b.orders !== a.orders) return b.orders - a.orders;
        return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0);
      });
      var lastHist = state.history && state.history.length ? state.history[state.history.length - 1] : null;
      var actualDayIncome = state.business
        ? Number(state.business.income || 0)
        : (lastHist ? Number(lastHist.income || 0) : totalRev);
      var nonOrderDiff = Math.round(actualDayIncome - totalRev);
      var overallPerfPct = totalOrders > 0 ? Math.round((totalPerfect * 100) / totalOrders) : 0;
      var maxRev = Math.max(1, rows.length ? rows[0].revenue : 1);
      if (!rows.length) {
        body = '<div class="note-box" style="text-align:center">今日暂无饮品营收记录。</div>';
      } else {
        body =
          '<div class="bill-summary">' +
            '<div class="bill-sum-chip mint"><small>饮品营收</small><b>' + money(totalRev) + '</b></div>' +
            '<div class="bill-sum-chip"><small>出杯 / 订单</small><b>' + totalCups + '杯 · ' + totalOrders + '单</b></div>' +
            '<div class="bill-sum-chip gold"><small>完美率</small><b>' + (totalOrders > 0 ? overallPerfPct + '%' : '—') + '</b></div>' +
          '</div>' +
          (nonOrderDiff > 0 ? '<div class="note-box" style="background:#fff4d6;font-size:12px;text-align:center">另含设备赏金 / 大考奖金 <b>+' + money(nonOrderDiff) + '</b>（当日营业总计 <b>' + money(actualDayIncome) + '</b>）</div>' : '') +
          '<div class="bill-bars">' +
            rows.map(function (row, idx) {
              var c = card(row.id) || { name: nameOf(row.id), line: '纯茶' };
              var th = themeFor(c);
              var lv = (state.owned && state.owned[row.id]) || 1;
              var isOpen = frame.expandedReceipt === row.id;
              var barPct = row.revenue > 0 ? Math.max(4, Math.round((row.revenue / maxRev) * 100)) : 0;
              var sharePct = totalRev > 0 ? Math.round((row.revenue * 100) / totalRev) : 0;
              var perfPct = row.orders > 0 ? Math.round((row.perfect * 100) / row.orders) : 0;
              var avgAmt = row.orders > 0 ? Math.round(row.revenue / row.orders) : 0;
              var metaText = row.orders > 0
                ? (row.orders + '单 · ' + row.cups + '杯 · 均单 ' + money(avgAmt) + ' · 完美 ' + perfPct + '%' + (row.crits > 0 ? ' · 暴击×' + row.crits : ''))
                : '暂未成交 · 暂无收入';
              var innerTop =
                '<div class="bill-drink-top">' +
                  '<div class="bill-drink-id">' +
                    '<span class="bill-thumb ' + th.burst + '">' + artImg(row.id) + '</span>' +
                    '<span class="bill-name-wrap">' +
                      '<span class="bill-name-line"><b>' + E(c.name) + '</b><span class="lv-pill ' + th.cls + '">Lv.' + lv + '</span>' + (idx === 0 && row.revenue > 0 ? '<span class="bill-mvp-pill">' + ico('star') + ' MVP</span>' : '') + '</span>' +
                    '</span>' +
                  '</div>' +
                  '<div class="bill-drink-val">' +
                    '<b class="bill-rev-num">' + money(row.revenue) + '</b>' +
                    '<span class="bill-pct-pill ' + th.cls + '">' + sharePct + '%</span>' +
                    (row.orders > 0 ? ico(isOpen ? 'chev_up' : 'chev_down') : '') +
                  '</div>' +
                '</div>' +
                '<div class="bill-bar-track"><div class="bill-bar-fill ' + th.cls + '" style="width:' + barPct + '%"></div></div>' +
                '<div class="bill-drink-meta">' + E(metaText) + '</div>';
              return (
                '<div class="bill-drink-card' + (row.orders === 0 ? ' is-zero' : '') + '">' +
                  (row.orders > 0
                    ? '<button type="button" class="bill-drink-btn" data-action="toggleReceipt" data-arg="' + E(JSON.stringify({ id: row.id })) + '">' + innerTop + '</button>'
                    : '<div class="bill-drink-btn static">' + innerTop + '</div>') +
                  (isOpen && row.orders > 0
                    ? '<div class="receipt-detail">' +
                        '<span>基础杯价合计</span><b>' + money(row.cupsAmount) + '</b>' +
                        '<span>小费合计</span><b>' + (row.tipAmount >= 0 ? '+' : '') + money(row.tipAmount) + '</b>' +
                        '<span>其他加成</span><b>' + (row.extra >= 0 ? '+' : '') + money(row.extra) + '</b>' +
                        (row.crits > 0 ? '<span>加速暴击次数</span><b>' + row.crits + ' 次 ' + ico('crit') + '</b>' : '') +
                      '</div>'
                    : '') +
                '</div>'
              );
            }).join('') +
          '</div>';
      }
    } else if (type === 'history') {
      tone = 'tone-green';
      title = '本轮经营记录';
      body = historyChartHtml(frame);
    } else if (type === 'order') {
      tone = 'tone-gold';
      titleIcon = ico(arg.student ? 'student' : 'guest');
      title = '顾客订单分析';
      var normTip = (state.business && state.business.normalTip !== undefined) ? state.business.normalTip : 0;
      var perfTip = (state.business && state.business.perfectTip !== undefined) ? state.business.perfectTip : 2;
      var qLabel = {
        normal: ico('warn') + ' 普通（基础小费 ' + (normTip >= 0 ? '+' : '') + money(normTip) + '）',
        satisfied: ico('check') + ' 满意（基础小费 +¥1）',
        perfect: ico('star') + ' 完美（基础小费 +' + money(perfTip) + '）'
      }[arg.estQuality || 'normal'];
      var cDrink = arg.drink ? card(arg.drink) : null;
      var lineName = cDrink ? cDrink.line : '';
      var effG = Number(arg.effGrade || arg.lineLevel || 1);
      body =
        '<div class="note-box"><b>' + ico(arg.student ? 'student' : 'guest') + ' ' + (arg.student ? '学生顾客' : '街坊顾客') + '</b> · 下单 <b>' + arg.cups + ' 杯</b>' + (arg.done > 0 ? '（已完成 ' + arg.done + ' 杯）' : '') +
          (arg.student ? '<br><small>部分员工（如学生兼职）对学生顾客有额外加成。</small>' : '') +
        '</div>' +
        '<div class="rule-formula">' +
          '① 等级：要求 <b>Lv.' + arg.grade + '</b> vs 本饮品有效 <b>Lv.' + effG + '</b> ' + ico(arg.gradeOk ? 'check' : 'x_mark') + '<br>' +
          '② 品类：想喝 <b>' + E(arg.reqLine || lineName) + '</b>' + (lineName ? ' · 当前' + E(lineName) : '') + (arg.redirected && arg.lineOk ? '（霸王招牌）' : '') + ' ' + ico(arg.lineOk ? 'check' : 'x_mark') + '<br>' +
          '<b>当前预计评价：' + qLabel + (arg.coldBrew ? '（蓄冷冷萃必完美）' : '') + '</b>' +
        '</div>';
    } else if (type === 'reset') {
      tone = 'tone-coral';
      title = '重新开局？';
      body = '<div class="note-box">将清空当前进度并开始新的一局。</div>' + btn('确认重新开局', 'new', {}, 'danger');
    } else {
      titleIcon = ico('cup');
      title = '街角茶铺';
      var relicN = (state.relics || []).length;
      body =
        '<div class="menu-status">' +
          '<span class="menu-stat-pill">第 ' + state.day + ' 天</span>' +
          '<span class="menu-stat-pill">店铺 Lv.' + state.store + '</span>' +
          '<span class="menu-stat-pill gold">镇店之宝 ' + relicN + ' 件</span>' +
        '</div>' +
        '<div class="menu-grid">' +
          btn(ico('book') + '<b>茶铺图鉴</b><small>卡牌与镇店之宝</small>', 'album', {}, 'menu-tile amber') +
          btn(ico('help') + '<b>玩法教程</b><small>营业 / 准备 / 词典</small>', 'help', {}, 'menu-tile quiet') +
          btn(ico('coin') + '<b>经营记录</b><small>每日营收走势</small>', 'history', {}, 'menu-tile quiet') +
          btn(ico('settings') + '<b>游戏设置</b><small>音效 / 动效 / 存档</small>', 'settings', {}, 'menu-tile quiet') +
        '</div>' +
        '<div class="menu-foot-acts">' +
          btn(ico('home') + ' 回到主界面', 'home', {}, 'primary') +
          btn('重新开局', 'reset', {}, 'danger', state.phase === 'business') +
        '</div>';
    }

    var showBack = modalStack.length > 1 && type !== 'choose';
    var backBtn = showBack ? btn(ico('arrow_left'), 'close', {}, 'icon-btn quiet modal-back-btn', false, '返回上一层') : '';
    var headActs = type === 'choose'
      ? '<div class="modal-head-acts">' + btn(ico('help'), 'help', { page: 2 }, 'icon-btn quiet', false, '查看关键字一览') + '</div>'
      : btn(ico('close'), 'close', {}, 'icon-btn quiet', false, showBack ? '返回上一层' : '关闭弹窗');

    panel.innerHTML =
      '<div class="modal-head ' + tone + '">' +
        '<div class="modal-head-left">' + backBtn + '<h2 tabindex="-1">' + titleIcon + E(title) + '</h2></div>' +
        headActs +
      '</div>' +
      '<div class="modal-body">' + body + '</div>';
    overlay.hidden = false;
    if (type === 'history') {
      var activeHist = panel.querySelector('.hist-row-btn.on');
      if (activeHist && activeHist.scrollIntoView) {
        try { activeHist.scrollIntoView({ block: 'nearest' }); } catch (e) {}
      }
    }
  }

  function willBuyGoBench(slot) {
    var id = state && state.shop && state.shop[slot];
    var c = card(id);
    if (!c) return null;
    var own = (state.owned && state.owned[id]) || 0;
    var price = (state.shop_prices && state.shop_prices[slot]) || c.purchase_price;
    var kindCap = (state.caps && state.caps[kinds.indexOf(c.kind)]) || 1;
    var activeLen = ((state.active && state.active[c.kind]) || []).length;
    if (own === 0 && activeLen >= kindCap && state.cash >= price) {
      return { slot: slot, id: id, kind: c.kind, activeLen: activeLen, cap: kindCap, price: price };
    }
    return null;
  }

  function dispatch(action, arg) {
    if (Sfx) Sfx.unlock();
    try {
      var prevPending = !!state.pending;
      var prevBench = Number(state.bench_count || 0);
      var prevActiveAll = {};
      kinds.forEach(function (k) {
        (state.active[k] || []).forEach(function (id) { prevActiveAll[id] = true; });
      });
      var buySlot = action === 'buy' && arg ? arg.slot : -1;
      var buyId = (buySlot >= 0 && state.shop && state.shop[buySlot]) || null;
      var prevOwn = buyId ? (state.owned[buyId] || 0) : 0;
      var next = Core.command(state, action, arg || {});
      state = next;
      if (action === 'buy' && buyId) {
        soldShopDay = state.day;
        soldShopSlots[buySlot] = {
          id: buyId,
          wasOwned: prevOwn > 0,
          newLv: (state.owned && state.owned[buyId]) || (prevOwn + 1)
        };
      } else if (['refresh', 'start', 'new', 'continue', 'pay'].indexOf(action) >= 0) {
        soldShopSlots = {};
      }

      if (Sfx) {
        if (action === 'buy') Sfx.playBuy();
        else if (action === 'refresh' || action === 'reroll_research') Sfx.playRefresh();
        else if (action === 'choose' || action === 'free_upgrade') Sfx.playUpgrade();
        else if (action === 'choose_relic') Sfx.playRelic();
        else if (action === 'pay') { if (state.phase === 'lost') Sfx.playFail(); else Sfx.playRentPaid(); }
        else Sfx.playClick();
      }
      if (!prevPending && state.pending && Sfx) Sfx.playUpgrade();
      if (action === 'reroll_research') showToast('已免费刷新研发选项');

      if (action === 'lock') {
        onceTip('lock', '已锁定！刷新和进入次日都会保留这张卡');
      }
      if (action === 'buy' && Number(state.bench_count || 0) > prevBench) {
        showToast('已放入备战席！点「阵容」切换或「扩店」');
      }
      if (action === 'expand') {
        var deployedNames = [];
        kinds.forEach(function (k) {
          (state.active[k] || []).forEach(function (id) {
            if (!prevActiveAll[id]) deployedNames.push(nameOf(id));
          });
        });
        if (deployedNames.length) {
          showToast('扩店成功！' + deployedNames.join('、') + ' 已自动上阵');
        } else {
          showToast('扩店成功！店铺升至 Lv.' + state.store);
        }
      }

      if (action === 'choose_relic' || action === 'free_upgrade' || action === 'skip_upgrade' || action === 'pay') {
        selectedRewardId = null;
      }
      if (action === 'new') {
        userPaused = false;
        selectedRewardId = null;
        hideToast();
      }
      if (['start', 'continue', 'pay'].indexOf(action) >= 0) {
        hideToast();
      }

      var curTop = topModal();
      if (action === 'sell') {
        if (curTop && curTop.type === 'confirmSell') modalStack.pop();
        if (topModal() && topModal().type === 'detail') modalStack.pop();
      } else if (action === 'buy') {
        if (topModal() && topModal().type === 'confirmBenchBuy') modalStack.pop();
        if (topModal() && topModal().type === 'detail') modalStack.pop();
      } else if (['choose', 'expand', 'new', 'start', 'continue', 'pay', 'choose_relic', 'free_upgrade', 'skip_upgrade'].indexOf(action) >= 0) {
        clearModals();
      }

      syncMetaFromState(state);
      render();
      if (modalStack.length > 0) {
        renderModal();
        overlay.hidden = false;
      } else {
        overlay.hidden = true;
      }
      if (state.phase === 'business') startLoop();
    } catch (e) {
      showToast(e.message || '操作未完成');
    }
  }

  function loop(now) {
    if (!state || state.phase !== 'business') {
      rafId = null;
      return;
    }
    if (!lastFrame) lastFrame = now;
    var dt = Math.min(0.1, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;
    if (!isBizPaused()) {
      try {
        var next = Core.tickLive(state, dt * speedMult);
        state = next;
        if (state.phase === 'business') {
          if (!lastUiAt || now - lastUiAt >= 33) {
            lastUiAt = now;
            updateBusiness();
          }
          if (now - lastSaveAt > 2000) {
            lastSaveAt = now;
            Core.save(state);
          }
        } else {
          lastUiAt = 0;
          lastSaveAt = 0;
          syncMetaFromState(state);
          Core.save(state);
          clearModals();
          render();
          rafId = null;
          return;
        }
      } catch (err) {
        if (global.console && console.error) console.error('Business loop error:', err);
        rafId = null;
        lastUiAt = 0;
        lastSaveAt = 0;
        var rolled = Core.rollbackBusiness ? Core.rollbackBusiness() : null;
        if (rolled) state = rolled;
        clearModals();
        render();
        showToast('营业结算发生异常，已安全退回今日开店前');
        return;
      }
    }
    rafId = global.requestAnimationFrame(loop);
  }

  function startLoop() {
    lastFrame = 0;
    lastUiAt = 0;
    lastSaveAt = 0;
    if (rafId) global.cancelAnimationFrame(rafId);
    rafId = global.requestAnimationFrame(loop);
  }

  function handleClick(event) {
    var el = event.target.closest && event.target.closest('[data-action]');
    if (!el || el.disabled) return;
    if (Sfx) Sfx.unlock();
    var action = el.getAttribute('data-action');
    var arg;
    try { arg = JSON.parse(el.getAttribute('data-arg') || '{}'); } catch (e) { arg = {}; }

    if (action === 'toggleSfx') {
      if (Sfx) Sfx.toggleMute();
      render();
      if (topModal() && topModal().type === 'settings') renderModal();
      return;
    }
    if (action === 'toggleReducedFx') {
      prefs.reducedFx = !prefs.reducedFx;
      savePrefs();
      applyPrefs();
      if (Sfx) Sfx.playClick();
      if (topModal() && topModal().type === 'settings') renderModal();
      return;
    }
    if (action === 'resetTips') {
      try {
        if (global.localStorage) {
          var removeKeys = [];
          for (var li = 0; li < global.localStorage.length; li += 1) {
            var lk = global.localStorage.key(li);
            if (lk && lk.indexOf('tea-pwa-tip-') === 0) removeKeys.push(lk);
          }
          removeKeys.forEach(function (rk) { global.localStorage.removeItem(rk); });
        }
      } catch (e) {}
      if (Sfx) Sfx.playClick();
      showToast('已重置新手引导提示');
      return;
    }
    if (action === 'clearMeta') {
      clearMeta();
      if (Sfx) Sfx.playClick();
      if (topModal() && topModal().type === 'confirmClearMeta') modalStack.pop();
      render();
      if (modalStack.length > 0) renderModal();
      showToast('已清空战绩与图鉴记录');
      return;
    }
    if (action === 'togglePause') {
      if (state.phase !== 'business') return;
      userPaused = !userPaused;
      if (Sfx) Sfx.playClick();
      updateBusiness();
      if (!userPaused) startLoop();
      return;
    }
    if (action === 'toggleSpeed') {
      speedMult = speedMult === 1 ? 2 : 1;
      if (Sfx) Sfx.playClick();
      updateBusiness();
      var spBtn = app.querySelector('.speed-btn');
      if (spBtn) {
        spBtn.textContent = speedMult + '×';
        spBtn.classList.toggle('fast', speedMult === 2);
      }
      return;
    }
    if (action === 'pickReward') {
      selectedRewardId = arg.id || null;
      if (Sfx) Sfx.playClick();
      renderReward();
      return;
    }
    var frame = topModal();
    if (action === 'toggleReceipt') {
      if (frame) frame.expandedReceipt = frame.expandedReceipt === arg.id ? null : arg.id;
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (action === 'chooseKw') {
      if (frame) frame.chooseKw = arg.k;
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (action === 'clearChooseKw') {
      if (frame) frame.chooseKw = null;
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (action === 'pickHist') {
      if (frame) frame.selectedHistIdx = Number(arg.idx);
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (action === 'close') { if (Sfx) Sfx.playClick(); return closeModal(); }
    if (action === 'resume') {
      if (Sfx) Sfx.playClick();
      userPaused = false;
      hideToast();
      screen = 'game';
      render();
      if (state.phase === 'business') startLoop();
      return;
    }
    if (action === 'home') {
      if (Sfx) Sfx.playClick();
      clearModals();
      userPaused = false;
      hideToast();
      screen = 'title';
      render();
      return;
    }
    if (action === 'page') {
      if (frame) frame.page = (frame.page || 0) + arg.delta;
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (action === 'guidePage') {
      if (frame) frame.page = Number(arg.page || 0);
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (action === 'tab') {
      if (frame) { frame.tab = arg.tab; frame.page = 0; }
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (action === 'filter') {
      if (frame && frame.type === 'roster') filter = arg.kind;
      if (frame) { frame.filter = arg.kind; frame.page = 0; }
      if (Sfx) Sfx.playClick();
      return renderModal();
    }
    if (['menu', 'detail', 'roster', 'album', 'records', 'settings', 'confirmClearMeta', 'collection', 'relicBook', 'help', 'keywords', 'kwTip', 'focusDetail', 'expansion', 'bill', 'history', 'confirmSell', 'order', 'reset', 'eventDetail', 'relicDetail'].indexOf(action) >= 0) {
      if (Sfx) Sfx.playClick();
      return openModal(action, arg);
    }
    if (action === 'buy' && !arg.confirmedBench) {
      var benchInfo = willBuyGoBench(arg.slot);
      if (benchInfo) {
        if (Sfx) Sfx.playClick();
        return openModal('confirmBenchBuy', benchInfo);
      }
    }
    dispatch(action, arg);
  }

  document.addEventListener('click', handleClick);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modalStack.length > 0 && !overlay.hidden) {
      event.preventDefault();
      if (Sfx) Sfx.playClick();
      popModal();
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && event.target && event.target.getAttribute) {
      var role = event.target.getAttribute('role');
      var act = event.target.getAttribute('data-action');
      if (role === 'button' && act) {
        event.preventDefault();
        event.target.click();
      }
    }
  });

  var swipeStartX = 0, swipeStartY = 0;
  panel.addEventListener('touchstart', function (e) {
    var cur = topModal();
    if (!cur || cur.type !== 'help' || !e.touches || !e.touches.length) return;
    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;
  }, { passive: true });
  panel.addEventListener('touchend', function (e) {
    var cur = topModal();
    if (!cur || cur.type !== 'help' || !swipeStartX || !e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - swipeStartX;
    var dy = e.changedTouches[0].clientY - swipeStartY;
    swipeStartX = 0;
    swipeStartY = 0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      var nextPage = (cur.page || 0) + (dx < 0 ? 1 : -1);
      if (nextPage >= 0 && nextPage < GUIDE_TOTAL) {
        cur.page = nextPage;
        if (Sfx) Sfx.playClick();
        renderModal();
      }
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      hiddenAt = Date.now();
      if (state && state.phase === 'business') {
        userPaused = true;
        Core.save(state);
      } else if (state) {
        Core.save(state);
      }
    } else if (hiddenAt) {
      hiddenAt = 0;
      if (state && state.phase === 'business') {
        updateBusiness();
        startLoop();
      }
    }
  });
  global.addEventListener('pagehide', function () {
    if (state) Core.save(state);
  });

  if ('serviceWorker' in navigator && /^https?:/.test(global.location.protocol)) {
    global.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  Core.load().then(function (loaded) {
    var notice = loaded && loaded._notice;
    if (notice) delete loaded._notice;
    state = loaded;
    syncMetaFromState(state);
    screen = 'title';
    render();
    if (notice) showToast(notice);
  });
}(window));
