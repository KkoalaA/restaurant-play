(function (root) {
  'use strict';
  var catalog = root.MINITOOL_CATALOG, CAT = {}, upgrades = {}, INFO = {};
  catalog.cards.forEach(function (card) {
    CAT[card.id] = card; INFO[card.id] = {};
    card.upgrades.forEach(function (u) {
      upgrades[u.id] = {card: card.id, upgrade: u};
      Object.keys(u.stat_info).forEach(function (key) { INFO[card.id][key] = u.stat_info[key]; });
    });
  });
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function round_seconds(value) { return Math.floor(value + 0.5 + 1e-9); }
  // Explicit serializable RNG. Random tapes are solely for Python differential QA.
  function Rng(seed) { this.state = (Math.abs(Math.floor(Number(seed) || 1)) % 2147483646) + 1; this.tape = null; this.tapeIndex = 0; }
  Rng.prototype.random = function () {
    if (this.tape) {
      if (this.tapeIndex >= this.tape.length) throw Error('Differential random tape exhausted');
      return this.tape[this.tapeIndex++];
    }
    this.state = (this.state * 48271) % 2147483647;
    return this.state / 2147483647;
  };
  Rng.prototype.int = function (max) { return Math.floor(this.random() * max); };
  Rng.prototype.randrange = function (max) { return this.int(max); };
  Rng.prototype.randint = function (low, high) { return low + this.int(high - low + 1); };
  Rng.prototype.choice = function (values) { if (!values.length) throw Error('Empty random choice'); return values[this.int(values.length)]; };
  Rng.prototype.weighted = function (values, weights) {
    var sum = weights.reduce(function (n, w) { return n + w; }, 0), roll = this.random() * sum;
    for (var i = 0; i < weights.length; i += 1) { roll -= weights[i]; if (roll < 0) return values[i]; }
    return values[values.length - 1];
  };
  Rng.prototype.choices = function (values, weights, count) {
    var result = []; for (var i = 0; i < (count || 1); i += 1) result.push(this.weighted(values, weights)); return result;
  };
  Rng.prototype.sample = function (values, count) { var pool = values.slice(), out = []; while (pool.length && out.length < count) out.push(pool.splice(this.int(pool.length), 1)[0]); return out; };
  Rng.prototype.toJSON = function () { return {state: this.state, tape: this.tape, tapeIndex: this.tapeIndex}; };
  Rng.fromJSON = function (payload) { var rng = new Rng(1); rng.state = payload.state; rng.tape = payload.tape || null; rng.tapeIndex = payload.tapeIndex || 0; return rng; };
  function parameters(selected) {
    var grouped = {};
    selected.forEach(function(uid) { if (!upgrades[uid]) throw Error('Unknown upgrade: ' + uid); });
    selected.slice().sort(function (a, b) { return upgrades[a].upgrade.level - upgrades[b].upgrade.level; }).forEach(function (uid) {
      var entry = upgrades[uid]; if (!entry) throw Error('Unknown upgrade: ' + uid);
      var u = entry.upgrade, p = grouped[entry.card] || (grouped[entry.card] = {});
      Object.keys(u.spec).forEach(function (key) {
        var info = INFO[entry.card][key], base = Object.prototype.hasOwnProperty.call(p, key) ? p[key] : info.base;
        if (info.mode === 'min') p[key] = Math.min(base, u.spec[key]);
        else if (info.mode === 'max') p[key] = Math.max(base, u.spec[key]);
        else p[key] = (p[key] || 0) + u.spec[key];
      });
    });
    return grouped;
  }
  function effective_value(cid, key, params) {
    var info = INFO[cid][key], has = Object.prototype.hasOwnProperty.call(params, key);
    var value = info.mode === 'add' ? info.base + (params[key] || 0) : (has ? params[key] : info.base);
    if (key === 'open_prep' || key === 'fruit_open_prep') value = Math.min(3, value);
    if (info.unit === '%' && /chance|refer|addon/.test(key)) value = Math.min(1, value);
    return value;
  }
  function preview_changes(cid, selected, uid) {
    var entry = upgrades[uid]; if (!entry || entry.card !== cid) throw Error('Unknown upgrade');
    var lower = selected.filter(function (id) { return upgrades[id].card === cid && upgrades[id].upgrade.level < entry.upgrade.level; });
    var before = parameters(lower)[cid] || {}, after = parameters(lower.concat([uid]))[cid] || {};
    return Object.keys(entry.upgrade.spec).map(function (key) { var info = clone(INFO[cid][key]); info.key = key; info.before = effective_value(cid, key, before); info.after = effective_value(cid, key, after); return info; });
  }
  var COUNTS = [7,8,10,11,14,16,18,20,22,24,26,28,30,32,34,36];
  var RENTS = {4:130,8:340,12:720,16:1650};
  function market_for(day, focus) {
    var main = day <= 4 ? [0.85,0.65,0.5,0.4][day-1] : 0.5;
    var weights = [(1-main)/2,(1-main)/2,(1-main)/2]; weights[focus] = main;
    return {line_weights: weights, grade_range: day < 3 ? [1,1] : day <= 4 ? [2,3] : day <= 8 ? [3,5] : day <= 12 ? [5,8] : [8,11], cup_weights: day === 1 ? [0.92,0.08,0] : day <= 3 ? [0.8,0.18,0.02] : day <= 8 ? [0.6,0.3,0.1] : [0.5,0.35,0.15], arrival_gap: 0.25, student_share: 0.3, milk_share: 0.5};
  }
  var specKeys = {};
  Object.keys(upgrades).forEach(function(uid) { Object.keys(upgrades[uid].upgrade.spec).forEach(function(key) { specKeys[key] = true; }); });
  root.MinitoolRules = {CAT: CAT, INFO: INFO, upgrades: upgrades, parameters: parameters, preview_changes: preview_changes, effective_value: effective_value, round_seconds: round_seconds, clone: clone, Rng: Rng, RATING_BONUS: {normal:0,satisfied:1,perfect:2}, market_for: market_for, constants: {KINDS:['饮品','员工','设备'], CAPS:[null,[1,1,1],[2,1,1],[2,2,1],[3,2,2],[4,3,2],[5,3,3]], EXPAND:[0,0,50,80,150,250,400], COUNTS:COUNTS, RENTS:RENTS, SUPPORTED_SPEC_KEYS:Object.keys(specKeys).sort()}};
}(typeof window !== 'undefined' ? window : this));
