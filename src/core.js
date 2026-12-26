(function (root) {
  'use strict';
  var R = root.MinitoolRules,
      CAT = R.CAT,
      C = R.constants,
      Sim = root.MinitoolSimulation.Sim,
      Relics = root.MinitoolRelics,
      Events = root.MinitoolEvents;

  var KINDS = C.KINDS;
  var FIELDS = [
    'day', 'cash', 'store', 'carry', 'prep_carry', 'owned', 'active', 'selected',
    'phase', 'pending', 'history', 'focus', 'locked', 'shop', 'free', 'freeLeft',
    'refreshes', 'refreshTotal', 'version', 'remainder',
    'relics', 'pendingRelic', 'freeUpgradePending',
    'dayEvent', 'cycleBoss', 'usedBosses'
  ];

  function requireOK(ok, message) { if (!ok) throw Error(message); }
  function finite(value) { return typeof value === 'number' && isFinite(value); }
  function integer(value, lo, hi) { return finite(value) && Math.floor(value) === value && value >= lo && value <= hi; }
  function plain(value) { return value && typeof value === 'object' && !Array.isArray(value); }
  function money(value) { return Math.round(value); }

  function Game(catalog, seed) {
    this.rng = new R.Rng(seed === undefined ? Date.now() + Math.floor(Math.random() * 2147483646) : seed);
    this.day = 1;
    this.cash = 120;
    this.store = 1;
    this.carry = 0;
    this.prep_carry = {};
    this.owned = {};
    this.active = {};
    KINDS.forEach(function (k) { this.active[k] = []; }, this);
    this.selected = {};
    this.phase = 'prep';
    this.pending = null;
    this.history = [];
    this.sim = null;
    this.focus = this.rng.int(3);
    this.locked = [false, false, false, false];
    this.shop = [];
    this.free = true;
    this.freeLeft = 1;
    this.refreshes = 0;
    this.refreshTotal = 0;
    this.version = 0;
    this.remainder = 0;
    this.relics = [];
    this.pendingRelic = null;
    this.freeUpgradePending = false;
    this.dayEvent = Events.OPENING.id;
    this.cycleBoss = Events.rollBoss([], this.rng);
    this.usedBosses = [this.cycleBoss];
    this.roll(true, true);
  }

  var P = Game.prototype;

  P.hasRelic = function (id) {
    return this.relics.indexOf(id) >= 0;
  };

  P.currentEvent = function () {
    return Events.get(this.dayEvent);
  };

  P.cardPrice = function (cid) {
    var base = CAT[cid].purchase_price;
    var lv = this.owned[cid] || 0;
    // Tiered upgrade pricing: keep Lv.1-3 snappy, scale Lv.4-6 and Lv.7-9 meaningfully
    var tierMult = lv < 3 ? 1 : (lv < 6 ? 1.3 : 1.65);
    var mult = 1;
    if (this.hasRelic('bargain_badge')) mult *= 0.8;
    var ev = this.currentEvent();
    if (ev && ev.shopMult) mult *= ev.shopMult;
    return Math.max(1, Math.round(base * tierMult * mult));
  };

  P.hasUpgradeable = function () {
    var self = this;
    return Object.keys(this.owned).some(function (id) { return self.owned[id] < 9; });
  };

  P.draw = function (kind, excludeSet) {
    excludeSet = excludeSet || {};
    var self = this;
    var tryPool = function (k) {
      var list = Object.keys(CAT).filter(function (id) {
        return (!k || CAT[id].kind === k) && (self.owned[id] || 0) < 9;
      });
      var unique = list.filter(function (id) { return !excludeSet[id]; });
      return unique.length ? unique : list;
    };
    kind = kind || this.rng.weighted(KINDS, [0.48, 0.28, 0.24]);
    var ids = tryPool(kind);
    if (!ids.length) ids = tryPool(null);
    if (!ids.length) {
      // Fallback only if literally every card in the game is Lv.9
      ids = Object.keys(CAT);
    }
    return this.rng.weighted(ids, ids.map(function (id) {
      var lv = self.owned[id] || 0;
      if (lv >= 9) return 0.001;
      if (!lv) return 1;
      return 1.8 * ([2, 5, 8].indexOf(lv) >= 0 ? 1.75 : 1);
    }));
  };

  P.roll = function (first, isNewDay) {
    if (first) {
      var line = ['纯茶', '奶茶', '果茶'][this.focus];
      var d1 = this.rng.choice(Object.keys(CAT).filter(function (id) { return CAT[id].line === line; }));
      var d2 = this.rng.choice(Object.keys(CAT).filter(function (id) { return CAT[id].kind === '饮品' && CAT[id].line !== line; }));
      var usedFirst = {};
      usedFirst[d1] = true;
      usedFirst[d2] = true;
      var s1 = this.draw('员工', usedFirst);
      usedFirst[s1] = true;
      var g1 = this.draw('设备', usedFirst);
      this.shop = [d1, d2, s1, g1];
      return;
    }
    var used = {};
    for (var k = 0; k < this.shop.length; k += 1) {
      if (this.locked[k] && this.shop[k]) used[this.shop[k]] = true;
    }
    var nextShop = new Array(this.shop.length);
    for (var j = 0; j < this.shop.length; j += 1) {
      if (this.locked[j]) {
        nextShop[j] = this.shop[j];
      } else {
        var picked = this.draw(null, used);
        nextShop[j] = picked;
        used[picked] = true;
      }
    }
    this.shop = nextShop;
    // Day 2 guarantee: at least 1 unlocked slot offers an active owned drink < Lv.3
    if (isNewDay && this.day === 2) {
      var targets = this.active['饮品'].filter(function (id) { return (this.owned[id] || 0) < 3; }, this);
      if (targets.length) {
        var alreadyHas = this.shop.some(function (id) { return targets.indexOf(id) >= 0; });
        if (!alreadyHas) {
          var openSlot = -1;
          for (var i = 0; i < this.shop.length; i += 1) {
            if (!this.locked[i]) { openSlot = i; break; }
          }
          if (openSlot >= 0) {
            this.shop[openSlot] = this.rng.choice(targets);
          }
        }
      }
    }
  };

  P.choices = function () {
    var result = [];
    KINDS.forEach(function (k) {
      this.active[k].forEach(function (id) {
        result = result.concat(this.selected[id] || []);
      }, this);
    }, this);
    return result;
  };

  P.options = function (cid, level) {
    return CAT[cid].upgrades.filter(function (u) {
      return u.level === level && R.preview_changes(cid, this.selected[cid] || [], u.id).some(function (d) {
        return Math.abs(d.after - d.before) > 1e-9;
      });
    }, this).map(function (u) { return u.id; });
  };

  P.refreshFee = function () {
    if (this.freeLeft > 0) return 0;
    return Math.min(40, 4 + this.refreshes * 4);
  };

  P.triggerUpgradeResearch = function (cid, newLevel, afterReward) {
    if ([3, 6, 9].indexOf(newLevel) >= 0) {
      var options = this.options(cid, newLevel);
      requireOK(options.length >= 3, '研发候选不足。');
      this.pending = {
        card: cid,
        level: newLevel,
        options: this.rng.sample(options, 3),
        afterReward: !!afterReward
      };
      return true;
    }
    return false;
  };

  P.command = function (action, arg) {
    arg = arg || {};
    requireOK(this.phase !== 'business', '营业中不能调整店铺。');
    if (this.pending) requireOK(action === 'choose', '请先完成本次研发。');
    if (this.phase === 'reward' && !this.pending) {
      requireOK(['choose_relic', 'free_upgrade', 'skip_upgrade'].indexOf(action) >= 0, '请先领取本轮奖励。');
    }
    if (['buy', 'refresh', 'lock', 'activate', 'sell', 'expand', 'start'].indexOf(action) >= 0) {
      requireOK(this.phase === 'prep', '请先进入下一天。');
    }

    var cid, kind, slot, level, fee;
    if (action === 'buy') {
      slot = arg.slot;
      requireOK(integer(slot, 0, 3), '货架无效。');
      cid = this.shop[slot];
      requireOK(!!cid, '这件商品已经售出。');
      level = this.owned[cid] || 0;
      fee = this.cardPrice(cid);
      requireOK(level < 9, '已达到Lv.9。');
      requireOK(this.cash >= fee, '现金不足。');
      this.cash -= fee;
      this.owned[cid] = level + 1;
      this.shop[slot] = null;
      this.locked[slot] = false;
      kind = CAT[cid].kind;
      if (!level && this.active[kind].length < C.CAPS[this.store][KINDS.indexOf(kind)]) {
        this.active[kind].push(cid);
      }
      this.triggerUpgradeResearch(cid, level + 1, false);
    } else if (action === 'choose') {
      requireOK(!!this.pending, '没有待选研发。');
      requireOK(this.pending.options.indexOf(arg.id) >= 0, '只能选择当前展示的候选。');
      cid = this.pending.card;
      var finishReward = !!this.pending.afterReward;
      (this.selected[cid] || (this.selected[cid] = [])).push(arg.id);
      this.pending = null;
      if (finishReward && this.phase === 'reward' && !this.pendingRelic && !this.freeUpgradePending) {
        this.next_day();
      }
    } else if (action === 'refresh') {
      fee = this.refreshFee();
      requireOK(this.cash >= fee, '现金不足。');
      this.cash -= fee;
      if (this.freeLeft > 0) {
        this.freeLeft -= 1;
        this.free = this.freeLeft > 0;
      } else {
        this.refreshes += 1;
      }
      this.refreshTotal += 1;
      this.roll(false, false);
    } else if (action === 'lock') {
      slot = arg.slot;
      requireOK(integer(slot, 0, 3) && !!this.shop[slot], '货架为空。');
      this.locked[slot] = !this.locked[slot];
    } else if (action === 'activate') {
      cid = arg.id;
      requireOK(!!this.owned[cid], '尚未拥有。');
      kind = CAT[cid].kind;
      slot = this.active[kind].indexOf(cid);
      if (slot >= 0) this.active[kind].splice(slot, 1);
      else {
        requireOK(this.active[kind].length < C.CAPS[this.store][KINDS.indexOf(kind)], '阵容已满，请先撤下一张。');
        this.active[kind].push(cid);
      }
    } else if (action === 'sell') {
      cid = arg.id;
      requireOK(!!this.owned[cid], '尚未拥有。');
      this.cash += Math.round(CAT[cid].purchase_price * this.owned[cid] * 0.5);
      delete this.owned[cid];
      delete this.selected[cid];
      kind = CAT[cid].kind;
      slot = this.active[kind].indexOf(cid);
      if (slot >= 0) this.active[kind].splice(slot, 1);
    } else if (action === 'expand') {
      requireOK(this.store < 6, '店铺已满级。');
      fee = C.EXPAND[this.store + 1];
      requireOK(this.cash >= fee, '现金不足。');
      this.cash -= fee;
      this.store += 1;
    } else if (action === 'start') {
      requireOK(this.active['饮品'].length > 0, '请至少上阵一款饮品。');
      this.sim = new Sim({
        drinks: this.active['饮品'],
        staff: this.active['员工'],
        equipment: this.active['设备'],
        levels: R.clone(this.owned),
        selected: this.choices(),
        seed: this.rng.int(2147483647),
        days_carry: this.carry,
        prep_carry: this.prep_carry,
        demand: C.COUNTS[this.day - 1],
        market: R.market_for(this.day, this.focus),
        isolate_market: false,
        relics: this.relics.slice(),
        refresh_count: this.refreshTotal,
        event: R.clone(this.currentEvent())
      });
      this.phase = 'business';
      this.remainder = 0;
      this.tick(0.025);
    } else if (action === 'continue') {
      requireOK(this.phase === 'settlement', '当前没有结算。');
      if (C.RENTS[this.day]) this.phase = 'rent';
      else this.next_day();
    } else if (action === 'pay') {
      requireOK(this.phase === 'rent', '尚未到交租日。');
      fee = C.RENTS[this.day];
      if (this.cash < fee) {
        this.phase = 'lost';
      } else {
        this.cash -= fee;
        if (this.day === 16) {
          this.phase = 'won';
        } else {
          var choices = Relics.rollChoices(this.relics, this.rng, 3);
          this.pendingRelic = choices.length ? choices : null;
          this.freeUpgradePending = this.hasUpgradeable();
          if (this.pendingRelic || this.freeUpgradePending) {
            this.phase = 'reward';
          } else {
            this.next_day();
          }
        }
      }
    } else if (action === 'choose_relic') {
      requireOK(this.phase === 'reward' && !!this.pendingRelic, '当前没有待选镇店之宝。');
      requireOK(this.pendingRelic.indexOf(arg.id) >= 0, '只能选择当前展示的镇店之宝。');
      this.relics.push(arg.id);
      this.pendingRelic = null;
      if (!this.freeUpgradePending && !this.pending) {
        this.next_day();
      }
    } else if (action === 'free_upgrade') {
      requireOK(this.phase === 'reward' && !this.pendingRelic && this.freeUpgradePending, '当前无法使用免费特训券。');
      cid = arg.id;
      requireOK(!!this.owned[cid] && this.owned[cid] < 9, '请选择尚未满级的已拥有卡牌。');
      this.owned[cid] += 1;
      this.freeUpgradePending = false;
      var spawned = this.triggerUpgradeResearch(cid, this.owned[cid], true);
      if (!spawned) {
        this.next_day();
      }
    } else if (action === 'skip_upgrade') {
      requireOK(this.phase === 'reward' && !this.pendingRelic, '请先选择镇店之宝。');
      this.freeUpgradePending = false;
      this.next_day();
    } else {
      throw Error('未知操作。');
    }

    this.version += 1;
    this.cash = money(this.cash);
  };

  P.tick = function (seconds) {
    requireOK(finite(seconds) && seconds >= 0, '无效的营业时间。');
    if (this.phase !== 'business' || seconds === 0) return;
    var total = this.remainder + Math.min(seconds, this.sim.limit + 1);
    var steps = Math.floor((total + 1e-9) / 0.025);
    this.remainder = Math.max(0, total - steps * 0.025);
    if (steps && this.sim.advance(steps * 0.025)) {
      var result = this.sim.result();
      this.cash = money(this.cash + result.income);
      this.carry = result.carry;
      this.prep_carry = R.clone(this.sim.end_prep || {});
      var record = R.clone(result);
      record.day = this.day;
      this.history.push(record);
      this.phase = 'settlement';
      this.remainder = 0;
    }
  };

  P.next_day = function () {
    this.day += 1;
    this.phase = 'prep';
    this.freeLeft = this.hasRelic('bargain_badge') ? 2 : 1;
    this.free = true;
    this.refreshes = 0;
    this.sim = null;
    this.remainder = 0;
    this.pendingRelic = null;
    this.freeUpgradePending = false;
    if ([5, 9, 13].indexOf(this.day) >= 0) {
      this.focus = this.rng.int(3);
      this.cycleBoss = Events.rollBoss(this.usedBosses, this.rng);
      this.usedBosses.push(this.cycleBoss);
    }
    if (C.RENTS[this.day]) {
      this.dayEvent = this.cycleBoss;
    } else {
      this.dayEvent = Events.rollDaily(this.dayEvent, this.rng);
    }
    this.roll(false, true);
  };

  P.view = function () {
    var data = {};
    FIELDS.forEach(function (k) { data[k] = R.clone(this[k]); }, this);
    data.caps = C.CAPS[this.store].slice();
    data.rent = C.RENTS[this.day] || null;
    data.expand = this.store < 6 ? C.EXPAND[this.store + 1] : null;
    data.next_caps = this.store < 6 ? C.CAPS[this.store + 1].slice() : null;
    data.refresh_fee = this.refreshFee();
    data.shop_prices = this.shop.map(function (id) { return id ? this.cardPrice(id) : null; }, this);
    data.event_info = R.clone(this.currentEvent());
    data.boss_info = R.clone(Events.get(this.cycleBoss));
    data.relic_infos = this.relics.map(function (id) { return R.clone(Relics.get(id)); }).filter(Boolean);
    var covered = { '纯茶': false, '奶茶': false, '果茶': false };
    (this.active['饮品'] || []).forEach(function (id) {
      var line = CAT[id] && CAT[id].line;
      if (line && Object.prototype.hasOwnProperty.call(covered, line)) covered[line] = true;
    });
    data.covered_lines = covered;
    var activeSet = {};
    KINDS.forEach(function (k) {
      (this.active[k] || []).forEach(function (id) { activeSet[id] = true; });
    }, this);
    data.bench_count = Object.keys(this.owned).filter(function (id) { return !activeSet[id]; }).length;
    var mk = R.market_for(this.day, this.focus);
    data.focus_share = Math.round((mk.line_weights[this.focus] || 0.5) * 100);
    if (this.pendingRelic) {
      data.pending_relic_infos = this.pendingRelic.map(function (id) { return R.clone(Relics.get(id)); }).filter(Boolean);
    }
    if (this.pending) {
      data.option_changes = {};
      this.pending.options.forEach(function (uid) {
        data.option_changes[uid] = R.preview_changes(this.pending.card, this.selected[this.pending.card] || [], uid);
      }, this);
    }
    var selected = [];
    Object.keys(this.selected).forEach(function (id) { selected = selected.concat(this.selected[id]); }, this);
    var params = R.parameters(selected);
    var efficiency = this.active['设备'].reduce(function (n, id) {
      return n + CAT[id].ordinary_growth[this.owned[id] - 1];
    }.bind(this), 0);
    data.current_stats = {};
    Object.keys(this.owned).forEach(function (id) {
      var card = CAT[id],
          growth = card.ordinary_growth[this.owned[id] - 1],
          p = params[id] || {},
          effective = {};
      Object.keys(p).forEach(function (k) { effective[k] = R.effective_value(id, k, p); });
      var current = { level: this.owned[id], params: effective };
      if (card.kind === '饮品') {
        current.sale = growth + (this.hasRelic('refresh_gold') ? 0.5 * this.refreshTotal : 0);
        current.seconds = card.seconds * (p.time_mult === undefined ? 1 : p.time_mult) / (1 + efficiency);
      } else if (card.kind === '员工') {
        current.normal_time = growth + (p.normal_time || 0);
      } else {
        current.efficiency = growth;
      }
      data.current_stats[id] = current;
    }, this);

    if (this.sim) {
      var s = this.sim;
      data.business = {
        elapsed: s.time,
        limit: s.limit,
        normal_limit: s.normal_limit,
        carry_ratio: s.carry_ratio,
        income: s.stats.income,
        remaining: s.customers.length - s.processed + s.active(),
        waiting: s.customers.length - s.processed,
        lines: {},
        receipts: R.clone(s.receipts),
        events: R.clone(s.events.slice(-30)),
        overtime: s.time >= s.normal_limit
      };
      Object.keys(s.lines).forEach(function (id) {
        var l = s.lines[id];
        data.business.lines[id] = {
          id: id,
          level: l.level,
          progress: l.orders.length ? Math.min(1, l.work / l.duration) : 0,
          prep: l.prep,
          prepCap: s.cap(l),
          prepReductionPct: Math.round(l.prep * (10 + s.p(l, 'prep_reduction') * 100)),
          sugar: l.sugar,
          sugarProgress: l.sugar_progress || 0,
          haste: l.haste,
          idle: l.idle,
          ready: l.ready,
          orders: l.orders.map(function (o) {
            var req = s.required_grade(o.customer);
            var eff = l.level + s.extra_quality(o.customer, l, o.cups) + s.staff_quality(o.customer, o.saved);
            return {
              id: o.customer.id,
              drink: id,
              cups: o.cups,
              done: o.done,
              student: o.customer.student,
              milk: o.customer.milk,
              grade: req,
              lineLevel: l.level,
              effGrade: eff,
              gradeOk: eff >= req,
              flavorOk: (CAT[id].line === '奶茶') === o.customer.milk,
              estQuality: o.quality
            };
          })
        };
      });
    }
    return data;
  };

  P.toJSON = function () {
    var data = {
      schema: 3,
      fingerprint: root.MINITOOL_FINGERPRINT,
      rng: this.rng.toJSON(),
      sim: this.sim ? this.sim.toJSON() : null
    };
    FIELDS.forEach(function (k) { data[k] = R.clone(this[k]); }, this);
    return data;
  };

  function validate(data) {
    var bad = '存档数据版本已更新或已损坏，请重新开店。';
    requireOK(plain(data) && data.schema === 3 && data.fingerprint === root.MINITOOL_FINGERPRINT, bad);
    requireOK(integer(data.day, 1, 16) && integer(data.store, 1, 6) && finite(data.cash) && data.cash >= 0, bad);
    requireOK(['prep', 'business', 'settlement', 'rent', 'reward', 'won', 'lost'].indexOf(data.phase) >= 0, bad);
    requireOK(plain(data.owned) && plain(data.active) && plain(data.selected) && Array.isArray(data.history), bad);
    requireOK(Array.isArray(data.shop) && data.shop.length === 4 && Array.isArray(data.locked) && data.locked.length === 4, bad);
    requireOK(plain(data.rng) && integer(data.rng.state, 1, 2147483646), bad);
    requireOK(Array.isArray(data.relics) && data.relics.every(function (id) { return !!Relics.get(id); }), bad);
    requireOK(data.pendingRelic === null || (Array.isArray(data.pendingRelic) && data.pendingRelic.length > 0), bad);
    requireOK((data.phase === 'prep' && !data.sim) || (data.phase !== 'prep' && (plain(data.sim) || data.phase === 'reward' || data.phase === 'won' || data.phase === 'lost')), bad);
    if (data.sim) {
      requireOK(plain(data.sim.lines) && Array.isArray(data.sim.customers) && Array.isArray(data.sim.receipts), bad);
    }
  }

  Game.fromJSON = function (catalog, payload) {
    validate(payload);
    var game = Object.create(P);
    FIELDS.forEach(function (k) { game[k] = R.clone(payload[k]); }, this);
    if (!Array.isArray(game.relics)) game.relics = [];
    if (!Array.isArray(game.usedBosses)) game.usedBosses = [];
    if (typeof game.freeLeft !== 'number') game.freeLeft = game.free ? 1 : 0;
    if (typeof game.refreshTotal !== 'number') game.refreshTotal = 0;
    if (!game.dayEvent) game.dayEvent = Events.OPENING.id;
    if (!game.cycleBoss) game.cycleBoss = Events.BOSS[0].id;
    game.rng = R.Rng.fromJSON(payload.rng);
    game.sim = payload.sim ? Sim.fromJSON(payload.sim) : null;
    return game;
  };

  root.MinitoolGame = { Game: Game, constants: C };
}(typeof window !== 'undefined' ? window : globalThis));
