(function (root) {
  'use strict';
  var R = root.MinitoolRules;
  var CAT = R.CAT;
  var DT = 0.025;
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function own(obj, key, fallback) { return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : fallback; }
  function values(obj) { return Object.keys(obj).map(function (key) { return obj[key]; }); }
  function truth(value) { return Array.isArray(value) ? value.length > 0 : !!value; }
  function remaining(line) { return line.orders.reduce(function (n, order) { return n + order.cups - order.done; }, 0); }
  function attachLine(line) {
    Object.defineProperty(line, 'remaining', { configurable: true, enumerable: false, get: function () { return remaining(this); } });
    return line;
  }
  function makeLine(id, level) {
    return attachLine({ id: id, level: level, orders: [], work: 0, haste: 0, idle: 0, ready: 0, prep: 0,
      sugar_progress: 0, sugar: 0, syrup_cup: false, duration: 0, cup_bonus: 0, pending_aroma: false, counters: {}, flags: {} });
  }
  function makeOrder(customer, id, quality, saved) {
    return { customer: customer, drink: id, cups: customer.cups, done: 0, amount: 0, quality: quality,
      addon: '', devices: new Set(), mixed: false, saved: saved, flags: {} };
  }
  function randoms(rng) {
    var out = [];
    for (var i = 0; i < 8; i += 1) out.push(rng.random());
    return out;
  }
  function Sim(options) {
    options = options || {};
    var drinks = options.drinks || [];
    var staff = options.staff || [];
    var equipment = options.equipment || [];
    var level = options.level === undefined ? 1 : options.level;
    var days_carry = R.round_seconds(options.days_carry || 0);
    var selected = options.selected || [];
    this.catalog = CAT;
    this.card_levels = options.levels || {};
    this.relics = options.relics ? options.relics.slice() : [];
    this.relicSet = {};
    this.relics.forEach(function (id) { this.relicSet[id] = true; }, this);
    this.refresh_count = options.refresh_count || 0;
    this.event = options.event || null;
    this.ev = this.event;
    var baseMarket = clone(options.market || {});
    if (this.ev) {
      if (this.ev.cupWeights) baseMarket.cup_weights = this.ev.cupWeights.slice();
      if (this.ev.lineWeights) baseMarket.line_weights = this.ev.lineWeights.slice();
      if (this.ev.studentShare !== undefined) baseMarket.student_share = this.ev.studentShare;
      if (this.ev.milkShare !== undefined) baseMarket.milk_share = this.ev.milkShare;
      if (this.ev.arrivalGap !== undefined) baseMarket.arrival_gap = this.ev.arrivalGap;
    }
    this.market = baseMarket;
    this.isolate_market = options.isolate_market === undefined ? true : options.isolate_market;
    this.params = R.parameters(selected);
    this.keyword_trace = [];
    this.events = [];
    var nodes = {};
    var available = drinks.concat(staff, equipment);
    selected.forEach(function (uid) {
      var parts = uid.split('_'), tier = Number(parts[parts.length - 2]);
      var cid = parts.slice(0, -2).join('_');
      if (!CAT[cid] || available.indexOf(cid) < 0 || tier > own(this.card_levels, cid, level)) throw new Error('choice unavailable: ' + uid);
      var node = cid + '_' + tier;
      if (nodes[node]) throw new Error('multiple choices for one level');
      nodes[node] = true;
    }, this);
    this.lines = {};
    drinks.forEach(function (id) { this.lines[id] = makeLine(id, own(this.card_levels, id, level)); }, this);
    this.staff = staff.slice();
    this.equipment = equipment.slice();
    this.level = level;
    this.scene = options.scene || 'mixed';
    this.rng = new R.Rng(options.seed || 0);
    this.time = 0;
    var limitDelta = this.ev && this.ev.limitDelta ? this.ev.limitDelta : 0;
    this.limit = Math.max(12, 20 + limitDelta) + days_carry + staff.reduce(function (n, id) { return n + CAT[id].ordinary_growth[own(this.card_levels, id, level) - 1]; }.bind(this), 0);
    this.efficiency = (this.ev && this.ev.efficiencyAdd ? this.ev.efficiencyAdd : 0) + equipment.reduce(function (n, id) { return n + CAT[id].ordinary_growth[own(this.card_levels, id, level) - 1]; }.bind(this), 0);
    this.customers = [];
    this.processed = 0;
    this.receipts = [];
    this.stats = { cups: 0, orders: 0, income: 0, failed: 0, recommended: 0, addons: 0, charge: 0, haste: 0, proc: 0, max_depth: 0, mixer: 0, closing_income: 0 };
    this.finished = false;
    this.batch_depth = 0;
    this.flushing = false;
    this.pending = {};
    this.next_pulse = 6;
    this.added = 0;
    this.staff_init(days_carry);
    var baseDemand = options.demand === undefined ? 18 : options.demand;
    if (this.ev && this.ev.demandMult) baseDemand = Math.max(3, Math.round(baseDemand * this.ev.demandMult));
    if (options.customers) this.customers = clone(options.customers);
    else this.make_market(baseDemand);
    if (options.random_tape) { this.rng.tape = options.random_tape.slice(); this.rng.tape_index = 0; this.rng.tapeIndex = 0; }
    if (staff.indexOf('promoter') >= 0) for (var i = 0; i < 1 + Math.trunc(this.sp('promoter', 'open_guests')); i += 1) this.add_customer('promoter');
    values(this.lines).forEach(function (line) {
      if (staff.indexOf('prep') >= 0 && CAT[line.id].line === '果茶') {
        line.prep = 1 + this.sp('prep', 'fruit_open_prep');
        if (this.sp('prep', 'all_fruit_full')) line.prep = this.cap(line);
      }
      if (this.ev && this.ev.fruitOpenPrep && CAT[line.id].line === '果茶') {
        line.prep = Math.min(this.cap(line), line.prep + this.ev.fruitOpenPrep);
      }
      line.prep = Math.min(this.cap(line), line.prep + own(options.prep_carry || {}, line.id, 0));
      line.prep = Math.min(this.cap(line), line.prep + this.p(line, 'open_prep'));
      if (this.p(line, 'open_full_prep')) line.prep = this.cap(line);
      line.sugar_progress = Math.trunc(this.p(line, 'open_sugar_progress'));
      if (line.id === 'brown') {
        var portions = Math.floor(line.sugar_progress / 3);
        line.sugar_progress %= 3;
        line.sugar = Math.min(2, portions) * Math.trunc(this.p(line, 'syrup_uses', 1));
      }
    }, this);
    this.gear_init();
  }
  var P = Sim.prototype;
  P.hasRelic = function (id) { return !!(this.relicSet && this.relicSet[id]); };
  P.p = function (line, key, fallback) { return own(this.params[line.id] || {}, key, fallback === undefined ? 0 : fallback); };
  P.cap = function (line) { return 3 + (this.hasRelic('fruit_vault') ? 2 : 0) + Math.trunc(this.p(line, 'prep_cap')); };
  P.gain_prep = function (line, amount) {
    var overflow = Math.max(0, line.prep + amount - this.cap(line));
    line.prep = Math.min(this.cap(line), line.prep + amount);
    this.staff_redirect(line, overflow);
    return overflow;
  };
  P.extra_quality = function (customer, line, cups) {
    var bonus = (line.id === 'osmanthus' ? 1 : 0) + this.p(line, 'quality_add');
    if (cups > 1) bonus += this.p(line, 'multi_quality');
    if (!line.counters.admitted) bonus += this.p(line, 'first_quality');
    if (!line.orders.length && line.idle >= 3) bonus += this.p(line, 'idle_quality');
    return bonus;
  };
  P.make_market = function (n) {
    var choices = this.scene === 'orchard' ? ['果茶'] : ['纯茶', '奶茶', '果茶'];
    if (this.isolate_market && Object.keys(this.lines).length === 1) choices = [CAT[Object.keys(this.lines)[0]].line];
    for (var i = 0; i < n; i += 1) {
      var r = randoms(this.rng);
      var cups = this.scene === 'single' || this.scene === 'sparse' ? 1 : this.scene === 'bulk' ? 3 : 1 + (r[0] > .55 ? 1 : 0) + (r[0] > .88 ? 1 : 0);
      var arrival = this.scene === 'sparse' ? i * 2.5 : this.scene === 'waves' ? Math.floor(i / 3) * 7 : i * .25;
      var grade = this.scene === 'quality' ? this.level + 1 + (r[1] > .5 ? 1 : 0) : Math.max(1, this.level - Math.trunc(r[1] * 4));
      var line = choices[Math.min(choices.length - 1, Math.trunc(r[2] * choices.length))];
      if (this.scene === 'gap' && r[2] > .7) line = '未覆盖产品线';
      var customer = { id: i, arrival: arrival, cups: cups, line: line, grade: grade, student: r[3] < (this.scene === 'campus' ? .65 : .3), milk: r[4] < .5, rolls: r, source: '' };
      this.customers.push(this.market_override(customer, r, i));
    }
  };
  P.weighted_pick = function (items, weights, roll) {
    var threshold = 0;
    for (var i = 0; i < Math.min(items.length, weights.length); i += 1) { threshold += weights[i]; if (roll < threshold) return items[i]; }
    return items[items.length - 1];
  };
  Sim.weighted_pick = P.weighted_pick;
  P.market_override = function (customer, rolls, index) {
    var market = this.market;
    if (market.line_weights) customer.line = this.weighted_pick(['纯茶', '奶茶', '果茶'], market.line_weights, rolls[2]);
    if (market.cup_weights) customer.cups = this.weighted_pick([1, 2, 3], market.cup_weights, rolls[0]);
    if (market.grade_range) { var low = market.grade_range[0], high = market.grade_range[1]; customer.grade = low + Math.min(high - low, Math.trunc(rolls[1] * (high - low + 1))); }
    if (market.student_share !== undefined) customer.student = customer.source === 'student' || rolls[3] < market.student_share;
    if (this.ev && this.ev.milkShare !== undefined) {
      customer.milk = rolls[4] < this.ev.milkShare;
    } else {
      // Correlate flavor preference with drink line so customers behave intuitively
      customer.milk = rolls[4] < (customer.line === '奶茶' ? 0.75 : 0.25);
    }
    if (index !== undefined && market.arrival_gap !== undefined) customer.arrival = index * market.arrival_gap;
    return customer;
  };
  P.add_customer = function (source) {
    this.added += 1;
    var r = randoms(this.rng);
    var choices = this.scene === 'orchard' ? ['果茶'] : ['纯茶', '奶茶', '果茶'];
    if (this.isolate_market && Object.keys(this.lines).length === 1) choices = [CAT[Object.keys(this.lines)[0]].line];
    var cups = this.scene === 'single' || this.scene === 'sparse' ? 1 : this.scene === 'bulk' ? 3 : 1 + (r[0] > .55 ? 1 : 0) + (r[0] > .88 ? 1 : 0);
    var grade = this.scene === 'quality' ? this.level + 1 + (r[1] > .5 ? 1 : 0) : Math.max(1, this.level - Math.trunc(r[1] * 4));
    var customer = { id: 1000 + this.added, arrival: 0, cups: cups, line: choices[Math.trunc(r[2] * choices.length)], grade: grade,
      student: source === 'student' || r[3] < (this.scene === 'campus' ? .65 : .3), milk: r[4] < .5, rolls: r, source: source };
    this.customers.push(this.market_override(customer, r));
  };
  P.windowCap = function () { return Math.max(5, Object.keys(this.lines).length * 3); };
  P.active = function () { return values(this.lines).reduce(function (sum, line) { return sum + line.orders.length; }, 0); };
  P.busy = function () {
    return values(this.lines).filter(function (line) { return line.orders.length; }).sort(function (a, b) {
      return a.orders[0].customer.id - b.orders[0].customer.id || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
    });
  };
  P.rating = function (customer, line, saved, cups) {
    var grade = line.level + this.extra_quality(customer, line, cups === undefined ? customer.cups : cups) + this.staff_quality(customer, saved);
    var pass_grade = grade >= this.required_grade(customer);
    var pass_flavor = (CAT[line.id].line === '奶茶') === customer.milk;
    var result = pass_grade && pass_flavor ? 'perfect' : pass_grade || pass_flavor ? 'satisfied' : 'normal';
    return saved && result === 'perfect' ? 'satisfied' : result;
  };
  P.fill = function () {
    if (this.time >= this.normal_limit) return;
    var winCap = this.windowCap();
    var rank = { normal: 0, satisfied: 1, perfect: 2 };
    for (var idx = 0; idx < this.customers.length; idx += 1) {
      if (this.active() >= winCap) break;
      var customer = this.customers[idx];
      if (customer.handled) continue;
      if (customer.arrival > this.time + 1e-8) continue;
      var candidates = values(this.lines).filter(function (line) { return CAT[line.id].line === customer.line; });
      var saved = false;
      if (!candidates.length && this.recommend(customer)) { candidates = values(this.lines); saved = true; this.stats.recommended += 1; }
      if (!candidates.length && this.hasRelic('house_special') && this.rng.random() < 0.6) {
        var allLines = values(this.lines);
        var maxLv = allLines.reduce(function (m, l) { return Math.max(m, l.level); }, 0);
        candidates = allLines.filter(function (l) { return l.level === maxLv; });
        this.stats.recommended += 1;
      }
      if (!candidates.length) {
        this.stats.failed += 1;
        customer.handled = true;
        this.processed += 1;
        continue;
      }
      // Per-line queue cap (3 orders/line) so one slow line never starves idle drinks
      var open = candidates.filter(function (l) { return l.orders.length < 3; });
      if (!open.length) continue;
      var scores = open.map(function (l) { return { line: l, score: rank[this.rating(customer, l, saved)] }; }, this);
      var best = scores.reduce(function (m, x) { return Math.max(m, x.score); }, -1);
      var pool = scores.filter(function (x) { return x.score === best; }).map(function (x) { return x.line; });
      // Load-balance to an idle same-line drink within 1 rating tier if all best-rated are busy (2+)
      if (pool.every(function (l) { return l.orders.length >= 2; })) {
        var idleNear = scores.filter(function (x) { return x.line.orders.length === 0 && x.score >= best - 1; }).map(function (x) { return x.line; });
        if (idleNear.length) pool = idleNear;
      }
      var minRem = pool.reduce(function (m, l) { return Math.min(m, l.remaining); }, Infinity);
      var tied = pool.filter(function (l) { return l.remaining === minRem; });
      var line = tied[Math.min(tied.length - 1, Math.trunc(customer.rolls[6] * tied.length))];
      customer.handled = true;
      this.processed += 1;
      var order = makeOrder(customer, line.id, this.rating(customer, line, saved), saved);
      this.staff_addon(customer, order);
      order.quality = this.rating(customer, line, saved, order.cups);
      order.flags.first = !line.counters.admitted;
      order.flags.idle = line.idle >= 3 && !line.orders.length;
      order.flags.virtual_quality = line.level < this.required_grade(customer) && this.required_grade(customer) <= line.level + this.extra_quality(customer, line, order.cups) + this.staff_quality(customer, saved);
      line.counters.admitted = (line.counters.admitted || 0) + 1;
      this.staff_admitted(line, order);
      var empty = !line.orders.length;
      line.orders.push(order);
      if (empty) this.start(line, new Set(), true);
      this.gear_arrival(line, !empty, new Set());
      if (line.remaining >= 3 && !line.flags.queue_proc) {
        line.flags.queue_proc = true;
        this.effect(line, 'haste', this.p(line, 'queue_first_haste'), line.id, new Set());
        this.effect(line, 'charge', this.p(line, 'queue_first_charge'), line.id, new Set());
      }
    }
  };
  P.effect = function (line, kind, value, source, ancestors) {
    if (!line.orders.length || ancestors.has(source) || value <= 0) return;
    this.batch_depth += 1;
    var path = new Set(ancestors); path.add(source);
    value = this.gear_modify(line, kind, value, source, ancestors);
    if (this.hasRelic('turbo_gear') && CAT[source] && CAT[source].kind === '设备') value *= 1.4;
    if (kind === 'charge' && source !== line.id && line.haste > 0) value *= 1 + this.p(line, 'hasted_charge_bonus');
    this.events.push({ at: this.time, source: source, target: line.id, kind: kind, value: value });
    if (this.events.length > 100) this.events = this.events.slice(-100);
    this.stats.proc += 1;
    this.stats.max_depth = Math.max(this.stats.max_depth, path.size);
    if (kind === 'charge') { line.work += value; this.stats.charge += value; }
    else { line.haste += value; this.stats.haste += value; }
    this.gear_react(line, kind, value, source, path);
    if (!this.pending[line.id]) this.pending[line.id] = new Set();
    path.forEach(function (id) { this.pending[line.id].add(id); }, this);
    this.batch_depth -= 1;
    this.flush();
  };
  P.flush = function () {
    if (this.batch_depth || this.flushing) return;
    this.flushing = true;
    var count = 0;
    try {
      while (Object.keys(this.pending).length) {
        var ids = Object.keys(this.pending), cid = ids[ids.length - 1], path = this.pending[cid];
        delete this.pending[cid];
        this.drain(this.lines[cid], path);
        count += 1;
        if (count > 10000) throw new Error('event queue failed to terminate');
      }
    } finally { this.flushing = false; }
  };
  P.start = function (line, ancestors, from_idle) {
    if (!line.orders.length) return;
    this.batch_depth += 1;
    var order = line.orders[0];
    var free_syrup = line.id === 'brown' && this.p(line, 'open_syrup_cup') && !line.counters.started;
    line.syrup_cup = !!(line.id === 'brown' && (line.sugar > 0 || free_syrup));
    if (line.syrup_cup) { if (!free_syrup) line.sugar -= 1; line.counters.syrup_started = (line.counters.syrup_started || 0) + 1; }
    line.cup_bonus = line.id === 'jasmine' && line.pending_aroma && order.done === 0 ? 2 + this.p(line, 'aroma_price') : 0;
    line.counters.started = (line.counters.started || 0) + 1;
    if (line.id === 'jasmine' && order.done === 0) line.pending_aroma = false;
    var lemon = line.id === 'lemon' && line.prep >= this.p(line, 'spend_threshold', 3);
    line.flags.spent_this_cup = lemon;
    if (lemon) {
      var cost = this.p(line, 'spend_cost', Math.max(1, 2 - this.p(line, 'spend_reduction')));
      line.prep = Math.max(0, line.prep - cost); order.flags.spent = true; line.counters.spent = (line.counters.spent || 0) + 1;
    }
    line.flags.full_at_start = line.prep >= this.cap(line);
    var prep_factor = CAT[line.id].line === '果茶' ? 1 - line.prep * (.1 + this.p(line, 'prep_reduction')) : 1;
    if (prep_factor <= 0) throw new Error('prep reduction must leave positive production time');
    line.duration = CAT[line.id].seconds * prep_factor / (1 + this.efficiency) * this.p(line, 'time_mult', 1);
    if (line.id === 'tangerine' && order.done === order.cups - 1) this.effect(line, 'charge', .4 + this.p(line, 'tail_charge'), 'tangerine', ancestors);
    var charge = 0, haste = 0;
    if (lemon) {
      var amount = 1.2 + this.p(line, 'spend_charge');
      if (line.counters.spent === 1) amount += this.p(line, 'first_spend_charge');
      this.effect(line, 'charge', amount, 'lemon', ancestors);
      haste = this.p(line, 'spend_haste') + (order.cups > 1 ? this.p(line, 'spend_multi_haste') : 0) + (line.orders.length > 1 ? this.p(line, 'spend_queued_haste') : 0);
      this.effect(line, 'haste', haste, 'lemon', ancestors);
      this.busy().slice().forEach(function (other) { if (other.id !== line.id) this.effect(other, 'charge', this.p(line, 'spend_other_charge'), 'lemon', ancestors); }, this);
    }
    charge = 0; haste = 0;
    if (order.done === 0) {
      charge += this.p(line, 'start_order_charge'); haste += this.p(line, 'start_order_haste');
      if (order.cups > 1) { charge += this.p(line, 'multi_first_charge'); haste += this.p(line, 'multi_first_haste'); }
      if (line.prep >= 2) charge += this.p(line, 'two_prep_first_charge');
      if (line.flags.full_at_start) charge += this.p(line, 'full_prep_first_charge');
    }
    if (order.done >= 1) { charge += this.p(line, 'repeat_charge'); haste += this.p(line, 'repeat_haste'); }
    if (order.done === order.cups - 1) {
      if (this.active() >= 5) charge += this.p(line, 'full_window_tail_charge');
      if (this.normal_limit - this.time <= 5) charge += this.p(line, 'late_tail_charge');
      if (order.cups > 1) { charge += this.p(line, 'multi_tail_charge'); haste += this.p(line, 'multi_tail_haste'); }
    }
    if (line.syrup_cup) { charge += this.p(line, 'syrup_charge'); haste += this.p(line, 'syrup_haste'); }
    this.effect(line, 'charge', charge, line.id, ancestors);
    this.effect(line, 'haste', haste, line.id, ancestors);
    if (this.hasRelic('quick_open') && order.done === 0 && !order.flags.quick_open_used && (this.staff_counts.quick_open_count || 0) < 3) {
      this.staff_counts.quick_open_count = (this.staff_counts.quick_open_count || 0) + 1;
      order.flags.quick_open_used = true;
      this.effect(line, 'charge', 1.0, 'relic_quick_open', ancestors);
      this.effect(line, 'haste', 1.5, 'relic_quick_open', ancestors);
    }
    if (this.hasRelic('twin_cup') && order.flags.twin_cup) {
      this.effect(line, 'charge', 0.4, 'relic_twin_cup', ancestors);
    }
    this.staff_start(line, order, ancestors);
    this.gear_start(line, order, !!from_idle, ancestors);
    this.keyword_event('start', line, order, ancestors, false, !!from_idle);
    line.idle = 0;
    this.batch_depth -= 1;
    this.flush();
  };
  P.drain = function (line, ancestors) {
    if (!line.orders.length || line.work + 1e-9 < line.duration) return;
    line.work -= line.duration;
    this.complete_cup(line, ancestors);
    if (line.orders.length && line.work + 1e-9 >= line.duration) {
      if (!this.pending[line.id]) this.pending[line.id] = new Set();
      ancestors.forEach(function (id) { this.pending[line.id].add(id); }, this);
    }
  };
  P.complete_cup = function (line, ancestors) {
    this.batch_depth += 1;
    var order = line.orders[0], was_hasted = line.haste > 0;
    var sale = CAT[line.id].ordinary_growth[line.level - 1] + line.cup_bonus + this.staff_cup_price(line, order);
    sale += this.p(line, order.cups === 1 ? 'single_price' : 'multi_price');
    if (order.cups === 2) sale += this.p(line, 'two_cup_price');
    if (order.done === order.cups - 1) sale += this.p(line, 'tail_price') + (order.cups > 1 ? this.p(line, 'multi_tail_price') : 0);
    if (line.haste > 0) sale += this.p(line, 'hasted_price');
    if (line.remaining >= 3) sale += this.p(line, 'queue_price');
    if (order.customer.milk) sale += this.p(line, 'milk_price') + (order.quality === 'perfect' ? this.p(line, 'perfect_milk_price') : 0);
    if (line.level >= this.required_grade(order.customer)) sale += this.p(line, 'actual_quality_price');
    if (order.flags.virtual_quality) sale += this.p(line, 'virtual_quality_price');
    if (line.level - this.required_grade(order.customer) >= this.p(line, 'overquality_threshold', 999)) sale += this.p(line, 'overquality_price');
    if (order.flags.idle) sale += this.p(line, 'idle_order_price');
    if (line.flags.full_at_start) sale += (line.id === 'grape' ? 1 : 0) + this.p(line, 'full_prep_price') + (order.cups === 1 ? this.p(line, 'full_prep_single_price') : 0);
    if (line.flags.spent_this_cup) sale += this.p(line, 'spend_cup_price');
    if (line.id === 'pearl' && order.done >= 1) sale += 1 + this.p(line, 'repeat_price');
    if (line.id === 'cream' && order.customer.milk) sale += 1;
    if (line.syrup_cup) {
      sale += 3 + this.p(line, 'syrup_price');
      if (order.customer.milk) sale += this.p(line, 'syrup_milk_price');
      if (line.counters.syrup_started === 1) sale += this.p(line, 'first_syrup_price');
      order.flags.had_syrup = true;
    } else sale += this.p(line, 'nonsyrup_price');
    if (this.hasRelic('refresh_gold') && this.refresh_count > 0) sale += 0.5 * this.refresh_count;
    if (this.ev && this.ev.milkCupBonus && CAT[line.id].line === '奶茶') sale += this.ev.milkCupBonus;
    if (was_hasted && this.hasRelic('haste_mint')) {
      sale += 2;
      if (this.rng.random() < 0.20) {
        sale *= 1.6;
        order.flags.crit = true;
        this.events.push({ at: this.time, source: 'relic_haste_mint', target: line.id, kind: 'crit', value: Math.round(sale) });
        if (this.events.length > 100) this.events = this.events.slice(-100);
      }
    }
    order.amount += sale; order.done += 1; this.stats.cups += 1;
    if (CAT[line.id].line === '果茶') {
      var gained = 1 + this.p(line, 'cup_prep');
      if (order.flags.spent && order.done === 1) gained += this.p(line, 'spend_first_refund');
      var cup_overflow = this.gain_prep(line, gained);
      order.amount += Math.min(cup_overflow * this.p(line, 'overflow_price'), this.p(line, 'overflow_price_cap'));
    }
    if (line.id === 'brown') {
      line.sugar_progress += 1;
      if (line.sugar_progress === 3) { line.sugar_progress = 0; var uses = Math.trunc(this.p(line, 'syrup_uses', 1)); line.sugar = Math.min(2 * uses, line.sugar + uses); }
    }
    this.staff_cup(line, order, ancestors);
    var completed = order.done === order.cups;
    var perfectBellProc = false;
    if (completed) {
      line.counters.completed = (line.counters.completed || 0) + 1;
      var order_gained = this.p(line, 'order_prep') + (line.id === 'orange' ? 1 : 0);
      if (order.cups > 1) order_gained += this.p(line, 'multi_order_prep');
      if (order.flags.spent) order_gained += this.p(line, 'spend_order_refund');
      var overflow = this.gain_prep(line, order_gained);
      var ratingBonus = order.quality === 'perfect' && this.hasRelic('perfect_bell') ? 8 : R.RATING_BONUS[order.quality];
      if (order.quality === 'perfect' && this.ev && this.ev.perfectBonusMult) ratingBonus *= this.ev.perfectBonusMult;
      if (order.quality === 'perfect' && this.ev && this.ev.perfectFlatBonus) ratingBonus += this.ev.perfectFlatBonus;
      if (order.quality === 'normal' && this.ev && this.ev.normalPenalty) ratingBonus -= this.ev.normalPenalty;
      var reward = ratingBonus + this.p(line, 'order_cash') + Math.min(overflow * this.p(line, 'order_overflow_cash'), this.p(line, 'order_overflow_cap'));
      if (line.counters.completed >= 3) reward += this.p(line, 'third_order_cash');
      if (order.quality === 'perfect') {
        reward += this.p(line, 'perfect_cash');
        if (order.cups > 1) reward += this.p(line, 'perfect_multi_cash');
        if (order.flags.first) reward += this.p(line, 'first_perfect_cash');
      } else if (order.quality === 'satisfied') reward += this.p(line, 'satisfied_cash') + (order.cups > 1 ? this.p(line, 'satisfied_multi_cash') : 0);
      if (order.cups > 1) reward += this.p(line, 'multi_cash');
      if (line.prep >= this.cap(line)) { reward += this.p(line, 'full_prep_order_cash'); line.counters.full_paid = (line.counters.full_paid || 0) + 1; }
      if (line.orders.length === 1) reward += this.p(line, 'idle_order_cash') + Math.min(line.haste * this.p(line, 'idle_haste_cash_rate'), this.p(line, 'idle_haste_cash_cap'));
      if (this.staff.indexOf('service') >= 0 && order.quality === 'perfect') reward += 2;
      reward += this.staff_order_reward(line, order);
      var rawCupsAmount = order.amount;
      if (this.hasRelic('bulk_feast') && order.cups >= 2) rawCupsAmount *= 1 + 0.25 * (order.cups - 1);
      var subtotal = Math.max(0, rawCupsAmount + reward);
      if (order.quality !== 'normal' && this.ev && this.ev.goodOrderMult) subtotal *= this.ev.goodOrderMult;
      var inOvertime = this.time >= this.normal_limit;
      if (this.hasRelic('overtime_neon') && inOvertime) subtotal *= 1.5;
      if (this.ev && this.ev.incomeMult) subtotal *= this.ev.incomeMult;
      if (this.hasRelic('vip_tip') && order.quality !== 'normal') subtotal += Math.ceil(subtotal * 0.15);
      var finalTotal = Math.round(subtotal);
      var cleanCups = Math.round(order.amount);
      var cleanExtra = Math.round(finalTotal - cleanCups - ratingBonus);
      this.stats.income = Math.round(this.stats.income + finalTotal);
      this.stats.orders += 1;
      this.receipts.push({
        customer: order.customer.id,
        drink: line.id,
        cups: order.cups,
        amount: finalTotal,
        quality: order.quality,
        cups_amount: cleanCups,
        rating_bonus: ratingBonus,
        extra: cleanExtra,
        crit: !!order.flags.crit,
        overtime: !!(this.hasRelic('overtime_neon') && inOvertime)
      });
      line.orders.shift();
      if (line.id === 'jasmine') line.pending_aroma = true;
      perfectBellProc = order.quality === 'perfect' && this.hasRelic('perfect_bell') && !ancestors.has('relic_perfect_bell');
    }
    var has_remaining = !!line.orders.length;
    if (completed) { this.staff_order(line, order, has_remaining, ancestors); this.keyword_event('order', line, order, ancestors, true); }
    this.keyword_event('cup', line, order, ancestors, true);
    if (has_remaining) {
      this.start(line, ancestors);
      if (completed) {
        var charge = this.p(line, 'order_charge'), haste = this.p(line, 'order_haste');
        if (order.quality === 'satisfied') charge += this.p(line, 'satisfied_order_charge');
        if (order.quality === 'perfect') haste += this.p(line, 'perfect_order_haste');
        if (was_hasted) haste += this.p(line, 'hasted_order_haste');
        this.effect(line, 'charge', charge, line.id, ancestors);
        this.effect(line, 'haste', haste, line.id, ancestors);
      }
      if (line.prep >= this.cap(line)) this.effect(line, 'charge', this.p(line, 'full_prep_cup_charge'), line.id, ancestors);
    } else {
      var unused_external = ancestors.size && !ancestors.has('cooler') ? line.work : 0;
      this.gear_idle(line, line.haste, unused_external, ancestors);
      line.work = 0; line.haste = 0; line.idle = 0; delete line.flags.queue_proc;
      if (completed) this.gain_prep(line, this.p(line, 'idle_order_prep'));
    }
    if (perfectBellProc) {
      var self = this;
      this.busy().slice().forEach(function (other) {
        self.effect(other, 'charge', 0.5, 'relic_perfect_bell', ancestors);
      });
    }
    this.staff_after_cup(line, order, completed, ancestors);
    this.gear_cup(line, order, completed, has_remaining, was_hasted, ancestors);
    this.keyword_event('cup', line, order, ancestors);
    if (completed) this.keyword_event('order', line, order, ancestors);
    this.batch_depth -= 1;
  };
  P.advance = function (seconds) {
    var target = Math.min(this.limit, this.time + Math.max(0, seconds));
    while (this.time < target - 1e-8 && !this.finished) {
      this.fill();
      if (this.processed === this.customers.length && !this.active()) { this.finished = true; break; }
      if (this.time >= this.normal_limit && !this.active()) break;
      this.staff_tick(); this.gear_tick(DT);
      var step = Math.min(DT, this.limit - this.time, target - this.time);
      values(this.lines).forEach(function (line) {
        if (line.orders.length) {
          var old_haste = line.haste, boosted = Math.min(step, line.haste);
          line.haste = Math.max(0, line.haste - step);
          line.work += step + boosted * .5;
          if (!this.pending[line.id]) this.pending[line.id] = new Set();
          this.flush();
          if (old_haste > 0 && line.haste === 0 && line.orders.length) { this.effect(line, 'charge', this.p(line, 'haste_end_charge'), line.id, new Set()); this.gear_haste_end(line); }
        } else line.idle += step;
      }, this);
      this.time += step;
    }
    return this.finished || this.time >= this.limit - 1e-8 || (this.time >= this.normal_limit && !this.active());
  };
  P.run = function () { this.advance(this.limit + 1); return this.result(); };
  P.result = function () {
    if (this._result) return this._result;
    var left = this.finished ? Math.max(0, this.normal_limit - this.time) : 0;
    this.staff_close(left);
    values(this.lines).forEach(function (line) { var bonus = Math.min(line.sugar * this.p(line, 'sugar_close_cash'), this.p(line, 'sugar_close_cap')); this.stats.income += bonus; this.stats.closing_income += bonus; }, this);
    var timedOut = this.active();
    var unprocessed = this.customers.length - this.processed;
    var bossBonus = 0;
    if (this.ev && this.ev.rushGoalOrders && this.stats.orders >= this.ev.rushGoalOrders) {
      bossBonus = this.ev.rushGoalBonus || 0;
    } else if (this.ev && this.ev.cleanGoalBonus && this.stats.failed === 0 && timedOut === 0 && unprocessed === 0) {
      bossBonus = this.ev.cleanGoalBonus || 0;
    }
    if (bossBonus > 0) {
      this.stats.income = Math.round(this.stats.income + bossBonus);
      this.stats.closing_income = Math.round(this.stats.closing_income + bossBonus);
    } else {
      this.stats.income = Math.round(this.stats.income);
      this.stats.closing_income = Math.round(this.stats.closing_income);
    }
    var result = clone(this.stats);
    result.boss_bonus = bossBonus;
    result.elapsed = Math.round(this.time * 1000) / 1000;
    result.left = Math.round(left * 1000) / 1000;
    result.carry = R.round_seconds(left * this.carry_ratio);
    result.timed_out = timedOut; result.unprocessed = unprocessed;
    result.event_id = this.ev ? this.ev.id : null;
    this._result = result;
    return result;
  };
  function encode(value) {
    if (value instanceof Set) return { $set: Array.from(value) };
    if (Array.isArray(value)) return value.map(encode);
    if (value && typeof value === 'object') {
      var result = {};
      Object.keys(value).forEach(function (key) { if (typeof value[key] !== 'function') result[key] = encode(value[key]); });
      return result;
    }
    return value;
  }
  function decode(value) {
    if (Array.isArray(value)) return value.map(decode);
    if (value && typeof value === 'object') {
      if (value.$set) return new Set(value.$set);
      var result = {};
      Object.keys(value).forEach(function (key) { result[key] = decode(value[key]); });
      return result;
    }
    return value;
  }
  P.toJSON = function () {
    var result = {};
    Object.keys(this).forEach(function (key) { if (key !== 'catalog' && key !== 'ev') result[key] = encode(this[key]); }, this);
    result.schema = 3;
    return result;
  };
  Sim.fromJSON = function (payload) {
    var sim = Object.create(P), decoded = decode(payload);
    Object.keys(decoded).forEach(function (key) { if (key !== 'schema') sim[key] = decoded[key]; });
    sim.catalog = CAT;
    sim.ev = sim.event || null;
    sim.relicSet = {};
    (sim.relics || []).forEach(function (id) { sim.relicSet[id] = true; });
    (sim.customers || []).forEach(function (c, idx) {
      if (c.handled === undefined && idx < (sim.processed || 0)) c.handled = true;
    });
    values(sim.lines).forEach(attachLine);
    var rng = new R.Rng(0);
    Object.keys(sim.rng || {}).forEach(function (key) { rng[key] = sim.rng[key]; });
    sim.rng = rng;
    return sim;
  };
  root.MinitoolSimulation = { Sim: Sim, DT: DT };
}(typeof window !== 'undefined' ? window : this));
