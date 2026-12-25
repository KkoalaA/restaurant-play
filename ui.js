(function (global) {
  'use strict';

  var Core = global.MiniGameCore;
  var Sfx = global.TeaSfx;
  var catalog = (Core && Core.catalog) || { cards: [] };

  var viewport = document.getElementById('viewport');
  var app = document.getElementById('app');
  var fxLayer = document.getElementById('fx-layer');
  var arcLayer = document.getElementById('arc-layer');
  var overlay = document.getElementById('modal');
  var panel = document.getElementById('panel');
  var toastNode = document.getElementById('toast');

  var state = null;
  var screen = 'title';
  var speedMult = 1;
  var modal = null;
  var page = 0;
  var tab = 'base';
  var filter = '饮品';
  var kinds = ['饮品', '员工', '设备'];

  var rafId = null;
  var lastFrame = 0;
  var hiddenAt = 0;
  var lastSaveAt = 0;
  var toastTimer = null;

  var bizDay = 0;
  var seenReceipts = 0;
  var seenEventsKey = '';
  var seenEventCount = 0;
  var lastProcAt = {};
  var bizMountedDay = 0;
  var bizOrderSig = {};

  function E(v) {
    return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function money(v) {
    return '¥' + Number(v || 0).toLocaleString('zh-CN', { maximumFractionDigits: 2 });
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

  function themeFor(c) {
    if (!c) return { cls: 'tea', burst: 'burst-tea' };
    if (c.kind === '员工') return { cls: 'staff', burst: 'burst-staff' };
    if (c.kind === '设备') return { cls: 'gear', burst: 'burst-gear' };
    if (c.line === '奶茶') return { cls: 'milk', burst: 'burst-milk' };
    if (c.line === '果茶') return { cls: 'fruit', burst: 'burst-fruit' };
    return { cls: 'tea', burst: 'burst-tea' };
  }

  function btn(label, action, arg, cls, disabled) {
    return (
      '<button type="button" data-action="' + E(action) +
      '" data-arg="' + E(JSON.stringify(arg || {})) +
      '" class="btn ' + E(cls || '') + '"' +
      (disabled ? ' disabled' : '') + '>' + label + '</button>'
    );
  }

  function statText(v, info) {
    if (Number(v) >= 999) return '未获得';
    var val = (info.display === 'reduction' ? 1 - v : v) * (info.unit === '%' ? 100 : 1);
    return info.unit === '¥' ? money(val) : Number(Number(val).toFixed(2)) + E(info.unit || '');
  }

  function showToast(text) {
    toastNode.textContent = text;
    toastNode.className = 'toast show';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastNode.className = 'toast'; }, 2400);
  }

  function sfxBtn() {
    var muted = Sfx && Sfx.isMuted();
    return btn(muted ? '🔇' : '🔊', 'toggleSfx', {}, 'icon-btn quiet');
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

  function headerHtml(subtitle, showSpeed) {
    var isBiz = state.phase === 'business';
    return (
      '<header class="topbar">' +
        '<div class="topbar-title">' +
          '<span class="eyebrow">STREET CORNER TEA · 街角茶铺</span>' +
          '<h1>' + E(subtitle) + '</h1>' +
        '</div>' +
        (isBiz && showSpeed
          ? '<button type="button" class="speed-btn ' + (speedMult === 2 ? 'fast' : '') + '" data-action="toggleSpeed">' + speedMult + '×</button>'
          : '<div class="coin-badge"><span class="coin-dot">¥</span>' + Number(state.cash || 0).toLocaleString('zh-CN', { maximumFractionDigits: 1 }) + '</div>') +
        sfxBtn() +
        btn('☰', 'menu', {}, 'icon-btn quiet') +
      '</header>'
    );
  }

  function relicStripHtml() {
    var list = state.relic_infos || [];
    if (!list.length) return '';
    return '<div class="relic-strip">' +
      list.map(function (r) {
        return '<button type="button" class="relic-chip" style="background:' + E(r.color || '#ffd452') +
          '" data-action="relicDetail" data-arg="' + E(JSON.stringify({ id: r.id })) + '">' +
          E(r.icon) + ' ' + E(r.name) + '</button>';
      }).join('') +
    '</div>';
  }

  function eventStripHtml() {
    var due = Math.min(16, Math.ceil(state.day / 4) * 4);
    var rents = (Core.constants && Core.constants.RENTS) || { 4: 130, 8: 300, 12: 550, 16: 850 };
    var left = due - state.day;
    var focusName = ['纯茶', '奶茶', '果茶'][Number(state.focus || 0)];
    var ev = state.event_info;
    var boss = state.boss_info;
    var bossToday = left === 0;

    return (
      '<div class="banner-strip">' +
        '<div class="news-bar ' + (bossToday ? 'boss-today' : '') + '">' +
          '<span>' + (bossToday ? '🔥 今日房租大考 ' + money(rents[due]) : '📅 ' + left + '天后交租 ' + money(rents[due])) + '</span>' +
          '<span class="news-pill">' + E(focusName) + '热卖</span>' +
        '</div>' +
        '<div class="event-row">' +
          (ev ? '<button type="button" class="event-sticker ' + E(ev.tone || 'good') + '" data-action="eventDetail" data-arg="' + E(JSON.stringify({ kind: 'day' })) + '">' +
            '<span class="ev-ico">' + E(ev.icon || '🎉') + '</span>' +
            '<span class="ev-text"><b>' + E(ev.name) + '</b><small>' + E(ev.summary) + '</small></span>' +
          '</button>' : '') +
          (!bossToday && boss ? '<button type="button" class="event-sticker boss" data-action="eventDetail" data-arg="' + E(JSON.stringify({ kind: 'boss' })) + '">' +
            '<span class="ev-ico">' + E(boss.icon || '🔥') + '</span>' +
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
    var itemsHtml = ids.length
      ? ids.map(function (id) {
          var lv = state.owned[id] || 1;
          var key = 'data-support="' + E(id) + '"';
          return (
            '<button type="button" ' + key + ' class="support-card ' + cls + '" data-action="detail" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
              artImg(id) +
              '<span class="sc-text"><b>' + E(nameOf(id)) + '</b><small>Lv.' + lv + '</small></span>' +
            '</button>'
          );
        }).join('')
      : '<div class="support-empty">' + (live ? '未上阵' : '尚未上阵' + kind) + '</div>';
    return '<div class="support-row"><span class="support-label">' + kind + '</span><div class="support-list">' + itemsHtml + '</div></div>';
  }

  function renderTitle() {
    var progress = hasProgress();
    var html =
      '<div class="app-shell">' +
        '<div class="title-screen">' +
          '<div class="title-poster">' +
            '<span class="title-kicker">POP TEA ROGUELITE</span>' +
            '<h1>街角茶铺</h1>' +
            '<p>让一间小店，自己运转起来！</p>' +
          '</div>' +
          '<div class="title-collage">' +
            '<div class="title-cup-sticker left burst-milk">' + artImg('brown') + '</div>' +
            '<div class="title-cup-sticker mid burst-tea">' + artImg('jasmine') + '</div>' +
            '<div class="title-cup-sticker right burst-fruit">' + artImg('grape') + '</div>' +
          '</div>' +
          '<div class="title-actions">' +
            (progress
              ? btn('继续经营 · 第 ' + state.day + ' 天 ▶', 'resume', {}, 'primary')
              : btn('开始开店 ▶', 'resume', {}, 'primary')) +
            '<div class="title-row">' +
              (progress ? btn('重新开局', 'reset', {}, 'amber') : btn('镇店之宝', 'relicBook', {}, 'amber')) +
              btn('全卡图鉴', 'collection', {}, 'quiet') +
              btn('玩法说明', 'help', {}, 'quiet') +
            '</div>' +
          '</div>' +
          '<div class="title-foot">23 张卡牌 · 12 件镇店之宝 · 离线可玩 PWA</div>' +
        '</div>' +
      '</div>';
    app.innerHTML = html;
  }

  function renderPrep() {
    var drinks = state.active['饮品'] || [];
    var drinksHtml = drinks.length
      ? drinks.map(function (id) {
          var c = card(id);
          var th = themeFor(c);
          var lv = state.owned[id] || 1;
          return (
            '<button type="button" class="prep-drink-card" data-action="detail" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
              '<div class="prep-art-box ' + th.burst + '">' + artImg(id) + '</div>' +
              '<div class="prep-card-foot">' +
                '<b>' + E(c.name) + '</b>' +
                '<span class="lv-pill ' + th.cls + '">Lv.' + lv + '</span>' +
              '</div>' +
            '</button>'
          );
        }).join('')
      : '<div class="prep-empty"><span>🧋</span><b>先从下方货架买一杯饮品</b><small>买下就能开始营业啦！</small></div>';

    var shelfHtml = (state.shop || []).map(function (id, i) {
      if (!id) return '<div class="shop-card sold">已售出</div>';
      var c = card(id);
      var th = themeFor(c);
      var own = state.owned[id] || 0;
      var price = (state.shop_prices && state.shop_prices[i]) || c.purchase_price;
      var discounted = price < c.purchase_price;
      var nextLv = own + 1;
      var isEvo = own > 0 && [3, 6, 9].indexOf(nextLv) >= 0;
      var locked = !!state.locked[i];
      var canBuy = state.cash >= price && own < 9;
      return (
        '<article class="shop-card ' + (locked ? 'locked' : '') + '">' +
          (isEvo ? '<span class="evo-badge">可研发 Lv.' + nextLv + '!</span>' : '') +
          '<button type="button" class="shop-card-hit" data-action="detail" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
            '<div class="shop-art ' + th.burst + '">' + artImg(id) + '</div>' +
            '<div class="shop-meta">' +
              '<b>' + E(c.name) + '</b>' +
              '<small class="' + (own ? 'upg' : '') + '">' + (own ? 'Lv.' + own + '→' + Math.min(9, nextLv) : E(c.line || c.kind)) + '</small>' +
            '</div>' +
          '</button>' +
          '<div class="shop-acts">' +
            '<button type="button" class="buy-btn" data-action="buy" data-arg="' + E(JSON.stringify({ slot: i })) + '"' + (canBuy ? '' : ' disabled') + '>' +
              (discounted ? '<span class="strike">' + c.purchase_price + '</span>' : '') + '¥' + price +
            '</button>' +
            '<button type="button" class="lock-btn ' + (locked ? 'on' : '') + '" data-action="lock" data-arg="' + E(JSON.stringify({ slot: i })) + '" aria-label="锁定">' + (locked ? '🔒' : '🔓') + '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var refreshFee = state.refresh_fee || 0;
    var refreshText = refreshFee === 0 ? '免费刷新' + (state.freeLeft > 1 ? '×' + state.freeLeft : '') : '刷新 ¥' + refreshFee;

    app.innerHTML =
      '<div class="app-shell prep">' +
        headerHtml('第 ' + state.day + ' 天 · 备店', false) +
        eventStripHtml() +
        '<section class="counter-mat">' +
          '<div class="mat-head">' +
            '<div class="mat-title">我的茶铺 <small>Lv.' + state.store + '</small></div>' +
            '<div class="mat-actions">' +
              btn('阵容', 'roster', {}, 'quiet') +
              btn(state.expand ? '扩店 ¥' + state.expand : '已满级', 'expansion', {}, 'quiet', !state.expand) +
            '</div>' +
          '</div>' +
          '<div class="prep-drinks count-' + drinks.length + '">' + drinksHtml + '</div>' +
          '<div class="support-tray">' +
            supportRowHtml('员工', false) +
            supportRowHtml('设备', false) +
          '</div>' +
        '</section>' +
        '<section class="shop-shelf">' +
          '<div class="shelf-head">' +
            '<span class="shelf-title">今日货架</span>' +
            ((state.relics || []).indexOf('bargain_badge') >= 0 ? '<span class="news-pill">贵宾折扣生效</span>' : '') +
          '</div>' +
          '<div class="shelf-grid">' + shelfHtml + '</div>' +
        '</section>' +
        '<footer class="footer-bar">' +
          btn(refreshText, 'refresh', {}, 'amber refresh-cta', state.cash < refreshFee) +
          btn('开始营业 ▶', 'start', {}, 'primary start-cta', !drinks.length || !!state.pending) +
        '</footer>' +
      '</div>';
    bizMountedDay = 0;
  }

  function orderTokenHtml(o) {
    var left = Math.max(0, o.cups - (o.done || 0));
    var arg = { id: o.id, cups: o.cups, done: o.done || 0, student: o.student, milk: o.milk, grade: o.grade };
    return (
      '<button type="button" class="order-token" data-action="order" data-arg="' + E(JSON.stringify(arg)) + '">' +
        '<span class="order-avatar ' + (o.student ? 'student' : '') + '">' + (o.student ? '学' : '客') + '</span>' +
        left + '杯·' + (o.milk ? '奶' : '清') + 'L' + o.grade +
      '</button>'
    );
  }

  function mountBusiness() {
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
            '<div class="bar-wrap"><div class="bar-fill" data-bar="' + E(id) + '"></div><div class="bar-pct" data-pct="' + E(id) + '">0%</div></div>' +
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
          '<div class="stat-chip"><small>剩余顾客</small><b id="val-remain">' + (b.remaining || 0) + '人</b></div>' +
        '</div>' +
        '<section class="biz-stage">' +
          '<div class="biz-drinks count-' + drinks.length + '">' + lanesHtml + '</div>' +
          '<div class="support-tray">' +
            supportRowHtml('员工', true) +
            supportRowHtml('设备', true) +
          '</div>' +
        '</section>' +
        '<footer class="footer-bar">' +
          '<span class="footer-note" id="biz-note">全自动制作中…</span>' +
          btn('账单 <span id="bill-cnt">' + (b.receipts || []).length + '</span>', 'bill', {}, 'quiet') +
        '</footer>' +
      '</div>';

    bizMountedDay = state.day;
    bizDay = state.day;
    seenReceipts = (b.receipts || []).length;
    seenEventsKey = state.day + ':';
    seenEventCount = (b.events || []).length;
    bizOrderSig = {};
    lastProcAt = {};
    fxLayer.innerHTML = '';
    arcLayer.innerHTML = '';
  }

  function spawnPayoutPop(drinkId, receipt) {
    var laneEl = app.querySelector('[data-lane="' + drinkId + '"]');
    var vpRect = viewport.getBoundingClientRect();
    var x = vpRect.width / 2;
    var y = vpRect.height * 0.35;
    if (laneEl) {
      var r = laneEl.getBoundingClientRect();
      x = r.left - vpRect.left + Math.min(r.width * 0.68, r.width - 70);
      y = r.top - vpRect.top + r.height * 0.32;
    }
    var cls = receipt.crit ? 'crit' : receipt.quality;
    var qLabel = receipt.crit ? '💥 暴击翻倍!' : { normal: '完成', satisfied: '满意!', perfect: '★ 完美!' }[receipt.quality];
    var node = document.createElement('div');
    node.className = 'payout-pop ' + cls;
    node.style.left = x + 'px';
    node.style.top = y + 'px';
    node.innerHTML = '<small>' + qLabel + '</small>+' + money(receipt.amount);
    fxLayer.appendChild(node);
    setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 1180);
  }

  function spawnZapOnLane(drinkId, ev) {
    var laneEl = app.querySelector('[data-lane="' + drinkId + '"]');
    if (!laneEl) return;
    if (ev.kind === 'charge') {
      laneEl.classList.remove('charged');
      void laneEl.offsetWidth;
      laneEl.classList.add('charged');
    }
    var tag = document.createElement('span');
    tag.className = 'zap-pop';
    var val = Number(ev.value || 0).toFixed(1).replace(/\.0$/, '');
    tag.textContent = ev.kind === 'crit' ? '💥 暴击!' : (ev.kind === 'charge' ? '⚡ 充能 +' + val + 's' : '↑ 加速 +' + val + 's');
    laneEl.appendChild(tag);
    setTimeout(function () { if (tag.parentNode) tag.parentNode.removeChild(tag); }, 920);
  }

  function spawnEnergyArc(sourceId, targetId) {
    var srcEl = app.querySelector('[data-support="' + sourceId + '"]') || app.querySelector('[data-lane="' + sourceId + '"] .lane-art-col') || app.querySelector('[data-lane="' + sourceId + '"]');
    var dstEl = app.querySelector('[data-lane="' + targetId + '"] .lane-art-col') || app.querySelector('[data-lane="' + targetId + '"]');
    if (!srcEl || !dstEl) return;
    if (srcEl.hasAttribute('data-support')) {
      srcEl.classList.remove('proc');
      void srcEl.offsetWidth;
      srcEl.classList.add('proc');
    }
    var vpRect = viewport.getBoundingClientRect();
    var sr = srcEl.getBoundingClientRect();
    var dr = dstEl.getBoundingClientRect();
    var x1 = sr.left - vpRect.left + sr.width / 2;
    var y1 = sr.top - vpRect.top + sr.height / 2;
    var x2 = dr.left - vpRect.left + dr.width / 2;
    var y2 = dr.top - vpRect.top + dr.height / 2;
    var cx = (x1 + x2) / 2 + (x1 < vpRect.width / 2 ? -35 : 35);
    var cy = (y1 + y2) / 2;
    var d = 'M ' + x1 + ' ' + y1 + ' Q ' + cx + ' ' + cy + ' ' + x2 + ' ' + y2;

    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    var pOut = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pOut.setAttribute('d', d);
    pOut.setAttribute('class', 'energy-bolt-outline');
    var pIn = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pIn.setAttribute('d', d);
    pIn.setAttribute('class', 'energy-bolt');
    g.appendChild(pOut);
    g.appendChild(pIn);
    arcLayer.appendChild(g);
    setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 560);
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

    if (valTime) valTime.textContent = left.toFixed(1) + '秒';
    if (chipTime) chipTime.className = 'stat-chip ' + (b.overtime ? 'overtime' : 'time');
    if (valIncome) valIncome.textContent = money(b.income);
    if (valRemain) valRemain.textContent = (b.remaining || 0) + '人';
    if (billCnt) billCnt.textContent = String((b.receipts || []).length);
    if (bizNote) {
      bizNote.textContent = b.overtime
        ? '🌙 加班中 · 仅做已接订单'
        : (state.event_info ? state.event_info.icon + ' ' + state.event_info.name : '全自动制作中…');
    }

    Object.keys(b.lines || {}).forEach(function (id) {
      var l = b.lines[id];
      var laneEl = app.querySelector('[data-lane="' + id + '"]');
      if (!laneEl) return;
      var orders = l.orders || [];
      var pct = Math.max(0, Math.min(100, (l.progress || 0) * 100));
      laneEl.classList.toggle('working', orders.length > 0);
      laneEl.classList.toggle('hasted', l.haste > 0 && orders.length > 0);

      var barEl = laneEl.querySelector('[data-bar="' + id + '"]');
      var pctEl = laneEl.querySelector('[data-pct="' + id + '"]');
      if (barEl) barEl.style.width = pct.toFixed(1) + '%';
      if (pctEl) pctEl.textContent = orders.length ? Math.round(pct) + '%' : (l.ready ? '已备好' : '空闲');

      var tagsEl = laneEl.querySelector('[data-tags="' + id + '"]');
      if (tagsEl) {
        var c = card(id);
        var tags = [];
        if (l.haste > 0 && orders.length > 0) tags.push('<span class="mini-tag haste">↑' + l.haste.toFixed(1) + 's</span>');
        if (c && c.line === '果茶') tags.push('<span class="mini-tag prep">备料' + l.prep + '/' + (l.prepCap || 3) + '</span>');
        if (id === 'brown' && l.sugar > 0) tags.push('<span class="mini-tag sugar">糖浆' + l.sugar + '</span>');
        tagsEl.innerHTML = tags.join('');
      }

      var ordersEl = laneEl.querySelector('[data-orders="' + id + '"]');
      if (ordersEl) {
        var sig = orders.map(function (o) { return o.id + ':' + (o.cups - o.done); }).join('|') + ':' + (b.waiting === 0 ? '0' : '1');
        if (bizOrderSig[id] !== sig) {
          bizOrderSig[id] = sig;
          ordersEl.innerHTML = orders.length
            ? orders.map(orderTokenHtml).join('')
            : '<span class="idle-hint">' + (b.waiting === 0 ? '已无新顾客' : '等待顾客下单…') + '</span>';
        }
      }
    });

    // Spawn new receipt pops & sounds
    var receipts = b.receipts || [];
    if (receipts.length > seenReceipts) {
      var freshR = receipts.slice(seenReceipts);
      seenReceipts = receipts.length;
      freshR.slice(-3).forEach(function (r, idx) {
        setTimeout(function () {
          spawnPayoutPop(r.drink, r);
          if (Sfx) Sfx.playOrder(r.quality, r.crit);
        }, idx * 80);
      });
    }

    // Spawn new trigger arcs & pop tags (capped to avoid noise)
    var evs = b.events || [];
    var nowMs = Date.now();
    if (evs.length > seenEventCount) {
      var freshE = evs.slice(seenEventCount);
      seenEventCount = evs.length;
      freshE.slice(-3).forEach(function (ev) {
        var throttleKey = ev.source + '->' + ev.target;
        if (nowMs - (lastProcAt[throttleKey] || 0) < 260) return;
        lastProcAt[throttleKey] = nowMs;
        if (ev.source !== ev.target && ev.kind !== 'crit') {
          spawnEnergyArc(ev.source, ev.target);
        }
        spawnZapOnLane(ev.target, ev);
        if (Sfx && ev.kind === 'charge') Sfx.playCharge();
      });
    } else if (evs.length < seenEventCount) {
      seenEventCount = evs.length;
    }
  }

  function renderSettlement() {
    var r = state.history[state.history.length - 1];
    var isRentDay = state.day % 4 === 0;
    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('第 ' + state.day + ' 天 · 打烊', false) +
        '<section class="result-card">' +
          '<div class="seal-badge green">结</div>' +
          '<div class="sub">今日营业收入</div>' +
          '<h2>' + money(r.income) + '</h2>' +
          (r.boss_bonus > 0 ? '<span class="bonus-pill">🔥 大考达标奖金 +' + money(r.boss_bonus) + '</span>' : '') +
          '<p class="sub">' + (r.failed + r.unprocessed + r.timed_out > 0 ? '还有部分顾客没来得及服务，明天可以再调整搭配！' : '今日全员清场，干得漂亮！') + '</p>' +
          '<div class="metrics-grid">' +
            '<div class="metric-box"><small>完成订单</small><b>' + r.orders + '单</b></div>' +
            '<div class="metric-box"><small>出杯数</small><b>' + r.cups + '杯</b></div>' +
            '<div class="metric-box"><small>明日继承</small><b>+' + Math.round(r.carry || 0) + '秒</b></div>' +
            '<div class="metric-box"><small>未完成</small><b>' + (r.timed_out || 0) + '单</b></div>' +
            '<div class="metric-box"><small>未接顾客</small><b>' + (r.unprocessed || 0) + '人</b></div>' +
            '<div class="metric-box"><small>缺品流失</small><b>' + (r.failed || 0) + '人</b></div>' +
          '</div>' +
          '<div class="tabs" style="width:100%">' +
            btn('查看账单', 'bill', {}, 'quiet') +
            btn('经营记录', 'history', {}, 'quiet') +
          '</div>' +
        '</section>' +
        '<footer class="footer-bar">' +
          btn(isRentDay ? '去交房租 →' : '准备第 ' + (state.day + 1) + ' 天 ▶', 'continue', {}, 'primary start-cta') +
        '</footer>' +
      '</div>';
    bizMountedDay = 0;
  }

  function renderRent() {
    var enough = state.cash >= state.rent;
    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('第 ' + state.day + ' 天 · 交租', false) +
        '<section class="result-card">' +
          '<div class="seal-badge">租</div>' +
          '<div class="sub">第 ' + (state.day / 4) + ' 期房租</div>' +
          '<h2>' + money(state.rent) + '</h2>' +
          '<p class="sub">当前现金 ' + money(state.cash) + '</p>' +
          (enough
            ? '<span class="bonus-pill">' + (state.day === 16 ? '付清即可通关！' : '付清后领取 镇店之宝 + 免费+1级！') + '</span>'
            : '<p class="sub" style="color:#c92a2a">现金不足以支付本期房租，本轮经营结束。</p>') +
        '</section>' +
        '<footer class="footer-bar">' +
          btn(enough ? '支付房租 ' + money(state.rent) : '结束本轮', 'pay', {}, enough ? 'primary start-cta' : 'danger start-cta') +
        '</footer>' +
      '</div>';
    bizMountedDay = 0;
  }

  function renderReward() {
    var needRelic = !!(state.pendingRelic && state.pendingRelic.length);
    var needUpgrade = !needRelic && !!state.freeUpgradePending;
    var content = '';

    if (needRelic) {
      content =
        '<div class="seal-badge gold">宝</div>' +
        '<h2 style="font-size:24px">镇店之宝 · 3选1</h2>' +
        '<p class="sub">房租结清！挑一件改变本局玩法的传家宝吧</p>' +
        (state.pending_relic_infos || []).map(function (r) {
          return (
            '<button type="button" class="choice-card relic-choice" data-action="choose_relic" data-arg="' + E(JSON.stringify({ id: r.id })) + '">' +
              '<div class="relic-icon-box" style="background:' + E(r.color || '#ffd452') + '">' + E(r.icon) + '</div>' +
              '<div class="relic-choice-info">' +
                '<div class="relic-head-row"><b>' + E(r.name) + '</b><span class="mini-tag" style="background:' + E(r.color || '#ffd452') + '">' + E(r.tag) + '</span></div>' +
                '<span>' + E(r.summary) + '</span>' +
              '</div>' +
            '</button>'
          );
        }).join('');
    } else if (needUpgrade) {
      var upIds = Object.keys(state.owned || {}).filter(function (id) { return state.owned[id] < 9; });
      content =
        '<div class="seal-badge green">升</div>' +
        '<h2 style="font-size:24px">免费特训券 · 选1张+1级</h2>' +
        '<p class="sub">选一张已有卡牌免费升 1 级，到达 Lv.3 / 6 / 9 立刻研发！</p>' +
        '<div style="width:100%;display:flex;flex-direction:column;gap:6px">' +
          upIds.map(function (id) {
            var lv = state.owned[id];
            var nxt = lv + 1;
            var hit = [3, 6, 9].indexOf(nxt) >= 0;
            return (
              '<button type="button" class="upgrade-ticket-row ' + (hit ? 'breakthrough' : '') + '" data-action="free_upgrade" data-arg="' + E(JSON.stringify({ id: id })) + '">' +
                artImg(id) +
                '<div class="inv-info">' +
                  '<b>' + E(nameOf(id)) + (hit ? ' ⭐ 触发研发!' : '') + '</b>' +
                  '<small>Lv.' + lv + ' → Lv.' + nxt + '</small>' +
                '</div>' +
                '<span class="btn primary" style="pointer-events:none;font-size:11px;padding:4px 8px">+1级</span>' +
              '</button>'
            );
          }).join('') +
        '</div>' +
        (!upIds.length ? btn('继续下一天', 'skip_upgrade', {}, 'primary') : '');
    }

    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('交租奖励', false) +
        '<section class="result-card" style="justify-content:flex-start">' +
          content +
        '</section>' +
      '</div>';
    bizMountedDay = 0;
  }

  function renderEnd() {
    var won = state.phase === 'won';
    var totalIncome = (state.history || []).reduce(function (n, r) { return n + Number(r.income || 0); }, 0);
    app.innerHTML =
      '<div class="app-shell">' +
        headerHtml('本轮结算', false) +
        '<section class="result-card">' +
          '<div class="seal-badge ' + (won ? 'gold' : '') + '">' + (won ? '胜' : '败') + '</div>' +
          '<h2>' + (won ? '十六日大圆满！' : '差一点就撑住了') + '</h2>' +
          '<p class="sub">' + (won ? '四期房租全部付清，换个流派再来一局吧！' : '这一轮积累了不错的经验，再来一局试试新搭配。') + '</p>' +
          '<div class="metrics-grid two">' +
            '<div class="metric-box"><small>经营天数</small><b>' + (state.history || []).length + '天</b></div>' +
            '<div class="metric-box"><small>累计营收</small><b>' + money(totalIncome) + '</b></div>' +
          '</div>' +
          relicStripHtml() +
          btn('回看经营记录', 'history', {}, 'quiet') +
        '</section>' +
        '<footer class="footer-bar">' +
          btn('再开一局 ▶', 'reset', {}, 'primary start-cta') +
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
      if (!modal || modal.type !== 'choose') openModal('choose', {});
      else renderModal();
    }
  }

  function pagesHtml(items, size, draw) {
    var total = Math.max(1, Math.ceil(items.length / size));
    page = Math.max(0, Math.min(page, total - 1));
    return (
      '<div style="display:flex;flex-direction:column;gap:7px">' +
        (items.length ? items.slice(page * size, page * size + size).map(draw).join('') : '<div class="note-box">暂无记录</div>') +
      '</div>' +
      (total > 1
        ? '<nav class="pagination">' +
            btn('上一页', 'page', { delta: -1 }, 'quiet', page === 0) +
            '<span>' + (page + 1) + ' / ' + total + '</span>' +
            btn('下一页', 'page', { delta: 1 }, 'quiet', page === total - 1) +
          '</nav>'
        : '')
    );
  }

  function detailBody(id) {
    var c = card(id);
    var lv = state.owned[id] || 1;
    var own = !!state.owned[id];
    var th = themeFor(c);
    var cur = state.current_stats && state.current_stats[id];
    var growth = c.ordinary_growth[lv - 1];
    var tabsList = cur ? ['base', 'growth', 'abilities'] : ['base', 'growth', 'abilities'];
    var html = '<div class="tabs">' +
      tabsList.map(function (t, i) {
        return btn(['卡牌', '成长', '研发'][i], 'tab', { tab: t }, tab === t ? 'selected' : 'quiet');
      }).join('') +
    '</div>';

    if (tab === 'base') {
      html += '<div class="detail-hero">' +
        '<div class="' + th.burst + '" style="border-radius:12px">' + artImg(id) + '</div>' +
        '<div>' +
          '<span class="lv-pill ' + th.cls + '">' + E(c.line || c.kind) + ' · ' + (own ? 'Lv.' + lv : '未拥有') + '</span>' +
          '<h3 style="margin:4px 0;font-size:13px">' + E(c.base) + '</h3>' +
          '<b style="font-size:12px">' + (c.kind === '饮品'
            ? '售价 ' + money(cur ? cur.sale : growth) + ' · 制作 ' + Number((cur ? cur.seconds : c.seconds).toFixed(2)) + '秒'
            : c.kind === '员工'
              ? '营业时间 +' + Number(cur ? cur.normal_time : growth) + '秒'
              : '全店效率 +' + Number((Number(cur ? cur.efficiency : growth) * 100).toFixed(1)) + '%') + '</b>' +
        '</div>' +
      '</div>';
      if (c.example) html += '<div class="note-box">' + E(c.example) + '</div>';
      var chosen = state.selected[id] || [];
      if (chosen.length) {
        html += '<div class="note-box" style="background:#dff7e7"><b>已选研发</b><br>' +
          chosen.map(function (uid) {
            var u = findUpgrade(c, uid);
            return '• ' + E(u.name) + '：' + E(u.text);
          }).join('<br>') +
        '</div>';
      }
    } else if (tab === 'growth') {
      html += '<div class="note-box">' + E(c.ordinary_attribute) + ' · 原价 ' + money(c.purchase_price) + '</div>' +
        '<div class="growth-grid">' +
          c.ordinary_growth.map(function (v, i) {
            return '<div class="growth-cell ' + (own && i + 1 === lv ? 'current' : '') + '">Lv.' + (i + 1) +
              '<b>' + (c.kind === '设备' ? Number((v * 100).toFixed(1)) + '%' : v) + '</b></div>';
          }).join('') +
        '</div>';
    } else {
      html += pagesHtml(c.upgrades, 4, function (u) {
        var picked = (state.selected[id] || []).indexOf(u.id) >= 0;
        return '<div class="note-box" style="background:' + (picked ? '#dff7e7' : '#fffaf0') + '">' +
          '<b>Lv.' + u.level + ' · ' + E(u.name) + (picked ? ' ✓' : '') + '</b><br>' + E(u.text) +
        '</div>';
      });
    }
    return html;
  }

  function openModal(type, arg) {
    if (state && state.pending && type !== 'choose') {
      type = 'choose';
      arg = {};
    }
    modal = { type: type, arg: arg || {} };
    page = 0;
    tab = 'base';
    renderModal();
    overlay.hidden = false;
  }

  function closeModal() {
    if (state && state.pending) return showToast('请先选择一项研发');
    modal = null;
    overlay.hidden = true;
  }

  function renderModal() {
    if (!modal) return;
    var type = modal.type, arg = modal.arg, title = '', body = '';

    if (type === 'choose') {
      var p = state.pending;
      var c = card(p.card);
      title = '⭐ ' + c.name + ' · Lv.' + p.level + ' 研发';
      body = '<p style="margin:0;font-size:12px;font-weight:800">选择一项永久强化（原有能力保留）：</p>' +
        p.options.map(function (uid) {
          var u = findUpgrade(c, uid);
          var changes = (state.option_changes && state.option_changes[uid]) || [];
          return '<button type="button" class="choice-card" data-action="choose" data-arg="' + E(JSON.stringify({ id: uid })) + '">' +
            '<b>' + E(u.name) + '</b>' +
            '<span>' + E(u.text) + '</span>' +
            (changes.length ? '<small>' + changes.map(function (d) { return E(d.label) + '：' + statText(d.before, d) + ' → ' + statText(d.after, d); }).join('；') + '</small>' : '') +
          '</button>';
        }).join('');
    } else if (type === 'detail') {
      title = nameOf(arg.id);
      body = detailBody(arg.id);
    } else if (type === 'eventDetail') {
      var ev = arg.kind === 'boss' ? state.boss_info : state.event_info;
      title = ev.icon + ' ' + ev.name;
      body = '<div class="note-box">' + E(ev.summary) + '</div>' +
        '<p style="margin:0;font-size:12px;font-weight:700">' + (arg.kind === 'boss' ? '这是本轮 4 天周期结束时的房租大考条件，提前做好阵容准备！' : '今日全天生效，可在备店时根据奇遇调整阵容。') + '</p>';
    } else if (type === 'relicDetail') {
      var rInfo = (state.relic_infos || []).filter(function (x) { return x.id === arg.id; })[0];
      if (!rInfo) rInfo = (Core.relics || []).filter(function (x) { return x.id === arg.id; })[0];
      title = rInfo.icon + ' ' + rInfo.name;
      body = '<span class="lv-pill" style="background:' + E(rInfo.color) + ';align-self:flex-start">' + E(rInfo.tag) + '</span>' +
        '<div class="note-box">' + E(rInfo.summary) + '</div>';
    } else if (type === 'relicBook') {
      title = '镇店之宝图鉴 · ' + (Core.relics || []).length + '件';
      body = pagesHtml(Core.relics || [], 5, function (r) {
        return '<div class="inv-row">' +
          '<div class="relic-icon-box" style="background:' + E(r.color) + '">' + E(r.icon) + '</div>' +
          '<div class="inv-info"><b>' + E(r.name) + '</b><small>' + E(r.tag) + '</small><p>' + E(r.summary) + '</p></div>' +
        '</div>';
      });
    } else if (type === 'roster' || type === 'collection') {
      title = type === 'roster' ? '管理阵容与库存' : '全卡图鉴 · ' + catalog.cards.length + '张';
      body = '<div class="tabs">' + kinds.map(function (k) {
        return btn(k, 'filter', { kind: k }, filter === k ? 'selected' : 'quiet');
      }).join('') + '</div>';
      var items = catalog.cards.filter(function (c) { return c.kind === filter && (type === 'collection' || state.owned[c.id]); });
      body += pagesHtml(items, 3, function (c) {
        var on = (state.active[filter] || []).indexOf(c.id) >= 0;
        var th = themeFor(c);
        return '<div class="inv-row">' +
          '<div class="' + th.burst + '" style="border-radius:10px">' + artImg(c.id) + '</div>' +
          '<div class="inv-info">' +
            '<b>' + E(c.name) + '</b>' +
            '<small>' + E(c.line || c.kind) + ' · ' + (state.owned[c.id] ? 'Lv.' + state.owned[c.id] : '未获得') + '</small>' +
            '<p>' + E(c.base) + '</p>' +
            '<div class="inv-acts">' +
              btn('详情', 'detail', { id: c.id }, 'quiet') +
              (type === 'roster' ? btn(on ? '撤下' : '上阵', 'activate', { id: c.id }, on ? 'amber' : 'primary', state.phase !== 'prep') : '') +
              (type === 'roster' ? btn('出售', 'confirmSell', { id: c.id }, 'quiet', state.phase !== 'prep') : '') +
            '</div>' +
          '</div>' +
        '</div>';
      });
      if (type === 'roster') {
        body += '<small style="font-weight:800;text-align:center">当前 ' + filter + ' ' + state.active[filter].length + '/' + state.caps[kinds.indexOf(filter)] + '</small>';
      }
    } else if (type === 'confirmSell') {
      var sellVal = card(arg.id).purchase_price * (state.owned[arg.id] || 1) * 0.5;
      title = '出售整张卡？';
      body = '<div class="note-box">出售 ' + E(nameOf(arg.id)) + ' Lv.' + state.owned[arg.id] + '，返还 ' + money(sellVal) + '。<br>所选研发会一并清空。</div>' +
        btn('确认出售', 'sell', { id: arg.id }, 'danger');
    } else if (type === 'expansion') {
      title = '扩建街角茶铺';
      body = '<div class="note-box"><b>当前店铺 Lv.' + state.store + '</b><br>饮品 ' + state.caps[0] + ' · 员工 ' + state.caps[1] + ' · 设备 ' + state.caps[2] + '</div>' +
        (state.next_caps ? '<div class="note-box" style="background:#dff7e7"><b>扩店后 Lv.' + (state.store + 1) + '</b><br>饮品 ' + state.next_caps[0] + ' · 员工 ' + state.next_caps[1] + ' · 设备 ' + state.next_caps[2] + '</div>' : '') +
        (state.expand ? btn('花费 ' + money(state.expand) + ' 扩店', 'expand', {}, 'primary', state.cash < state.expand) : '<p style="text-align:center;font-weight:800">已达最高容量！</p>');
    } else if (type === 'bill') {
      title = '今日账单';
      var list = (state.business && state.business.receipts) || (state.history.length ? [] : []);
      body = pagesHtml(list, 5, function (r) {
        return '<div class="receipt-row">' +
          '<div><b>' + E(nameOf(r.drink)) + ' ×' + r.cups + (r.crit ? ' 💥' : '') + '</b><br><small style="font-weight:800">' + ({ normal: '普通', satisfied: '满意', perfect: '完美' })[r.quality] + '评价</small></div>' +
          '<b style="font-size:15px">' + money(r.amount) + '</b>' +
        '</div>';
      });
    } else if (type === 'history') {
      title = '本轮经营记录';
      body = pagesHtml(state.history || [], 5, function (r) {
        return '<div class="receipt-row"><div><b>第 ' + r.day + ' 天</b><br><small>' + r.orders + '单 · ' + r.cups + '杯</small></div><b>' + money(r.income) + '</b></div>';
      });
    } else if (type === 'order') {
      title = '顾客订单';
      body = '<div class="note-box"><b>' + (arg.student ? '🎒 学生顾客' : '🧑 街坊顾客') + '</b><br>待制作：' + Math.max(0, arg.cups - arg.done) + ' 杯<br>等级要求：Lv.' + arg.grade + '<br>口味偏好：' + (arg.milk ? '奶香' : '清爽') + '</div>';
    } else if (type === 'help') {
      title = '基础玩法';
      body =
        '<div class="note-box"><b>1. 全自动营业</b><br>开店前买卡搭配阵容，开门后饮品自动出杯、员工设备自动联动，无需手忙脚乱点击！可右上角切换 1× / 2× 倍速。</div>' +
        '<div class="note-box"><b>2. 升级与研发</b><br>重复购买同名卡直接 +1 级。第 2 天保底刷出已有饮品，到达 Lv.3 / 6 / 9 立刻弹出 3 选 1 研发！</div>' +
        '<div class="note-box"><b>3. 镇店之宝 & 奇遇</b><br>每天都有不同商圈奇遇，每 4 天一次房租大考。交完房租可拿 1 件改规则的「镇店之宝」+ 1 张「免费+1级特训券」！</div>';
    } else if (type === 'reset') {
      title = '重新开局？';
      body = '<div class="note-box">将清空当前进度并开始新的一局。</div>' + btn('确认重新开局', 'new', {}, 'danger');
    } else {
      title = '街角茶铺';
      body = btn('回到标题页', 'home', {}, 'primary') +
        btn('镇店之宝图鉴', 'relicBook', {}, 'amber') +
        btn('全卡图鉴', 'collection', {}, 'quiet') +
        btn('玩法说明', 'help', {}, 'quiet') +
        btn('经营记录', 'history', {}, 'quiet') +
        btn('重新开局', 'reset', {}, 'danger', state.phase === 'business');
    }

    panel.innerHTML =
      '<div class="modal-head"><h2>' + E(title) + '</h2>' + (type === 'choose' ? '' : btn('×', 'close', {}, 'icon-btn quiet')) + '</div>' +
      '<div class="modal-body">' + body + '</div>';
    overlay.hidden = false;
  }

  function dispatch(action, arg) {
    if (Sfx) Sfx.unlock();
    try {
      var prevPending = !!state.pending;
      var next = Core.command(state, action, arg || {});
      state = next;

      if (Sfx) {
        if (action === 'buy') Sfx.playBuy();
        else if (action === 'refresh') Sfx.playRefresh();
        else if (action === 'choose' || action === 'free_upgrade') Sfx.playUpgrade();
        else if (action === 'choose_relic') Sfx.playRelic();
        else if (action === 'pay') { if (state.phase === 'lost') Sfx.playFail(); else Sfx.playRentPaid(); }
        else Sfx.playClick();
      }
      if (!prevPending && state.pending && Sfx) Sfx.playUpgrade();

      if (['choose', 'sell', 'expand', 'new', 'start', 'continue', 'pay', 'choose_relic', 'free_upgrade', 'skip_upgrade'].indexOf(action) >= 0) {
        modal = null;
        overlay.hidden = true;
      }
      render();
      if (modal) renderModal();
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
    if (!hiddenAt) {
      var next = Core.tickLive(state, dt * speedMult);
      state = next;
      if (state.phase === 'business') {
        updateBusiness();
        if (now - lastSaveAt > 2000) {
          lastSaveAt = now;
          Core.save(state);
        }
      } else {
        Core.save(state);
        render();
        rafId = null;
        return;
      }
    }
    rafId = global.requestAnimationFrame(loop);
  }

  function startLoop() {
    lastFrame = 0;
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
    if (action === 'close') { if (Sfx) Sfx.playClick(); return closeModal(); }
    if (action === 'resume') {
      if (Sfx) Sfx.playClick();
      screen = 'game';
      render();
      if (state.phase === 'business') startLoop();
      return;
    }
    if (action === 'home') {
      if (Sfx) Sfx.playClick();
      modal = null;
      overlay.hidden = true;
      screen = 'title';
      render();
      return;
    }
    if (action === 'page') { page += arg.delta; return renderModal(); }
    if (action === 'tab') { tab = arg.tab; page = 0; return renderModal(); }
    if (action === 'filter') { filter = arg.kind; page = 0; return renderModal(); }
    if (['menu', 'detail', 'roster', 'collection', 'relicBook', 'help', 'expansion', 'bill', 'history', 'confirmSell', 'order', 'reset', 'eventDetail', 'relicDetail'].indexOf(action) >= 0) {
      if (Sfx) Sfx.playClick();
      return openModal(action, arg);
    }
    dispatch(action, arg);
  }

  document.addEventListener('click', handleClick);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      hiddenAt = Date.now();
      if (state) Core.save(state);
    } else if (hiddenAt) {
      var awaySec = Math.min(30, Math.max(0, (Date.now() - hiddenAt) / 1000));
      hiddenAt = 0;
      if (state && state.phase === 'business') {
        state = Core.tickLive(state, awaySec * speedMult);
        Core.save(state);
        render();
        if (state.phase === 'business') startLoop();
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
    state = loaded;
    screen = 'title';
    render();
  });
}(window));
