(function (root) {
  'use strict';
  var P = root.MinitoolSimulation.Sim.prototype;
  function own(dict, key, fallback) { return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback; }
  function has(sim, id) { return sim.equipment.indexOf(id) >= 0; }
  function others(sim, line) { return sim.busy().filter(function (other) { return other.id !== line.id; }); }
  P.sp = function (cid, key, fallback) {
    if (fallback === undefined) fallback = 0;
    return this.params[cid] ? own(this.params[cid], key, fallback) : fallback;
  };
  P.gear_init = function () {
    this.gear_clocks = {};
    this.next_pulse = this.sp('pulse', 'first_pulse_time', 6);
    this.last_pulse_done = false;
    var self = this;
    Object.keys(this.lines).forEach(function (id) {
      var line = self.lines[id];
      if (has(self, 'cooler')) {
        line.ready = Math.trunc(self.sp('cooler', 'open_ready'));
        line.flags.cold_progress = 0;
        line.flags.cold_deep_time = 0;
      }
    });
  };
  P.weakest = function (lines) {
    if (!lines.length) return null;
    return lines.reduce(function (best, line) {
      var rate = line.work / Math.max(0.001, line.duration);
      var bestRate = best.work / Math.max(0.001, best.duration);
      return rate < bestRate || (rate === bestRate && line.orders[0].customer.id < best.orders[0].customer.id) ? line : best;
    }, lines[0]);
  };
  P.ready_cap = function () { return this.sp('cooler', 'double_ready') || this.sp('cooler', 'open_ready') >= 2 ? 2 : 1; };
  P.cold_gain = function (line, amount) {
    var progress = (line.flags.cold_progress || 0) + amount;
    while (progress >= 3 && line.ready < this.ready_cap()) { line.ready += 1; progress -= 3; }
    line.flags.cold_progress = Math.min(3, progress);
  };
  P.gear_start = function (line, order, from_idle, ancestors) {
    var charge, haste, self = this;
    if (has(this, 'batch')) {
      charge = 0; haste = 0;
      if (order.done >= 1) {
        charge = 0.8 + this.sp('batch', 'repeat_charge');
        haste += this.sp('batch', 'repeat_haste');
        if (this.active() >= 5) charge += this.sp('batch', 'full_repeat_charge');
      }
      if (order.done >= 2) charge += this.sp('batch', 'third_charge');
      if (order.cups > 1) {
        if (order.done === 0) haste += this.sp('batch', 'multi_first_haste');
        if (order.done === order.cups - 1) charge += this.sp('batch', 'multi_tail_charge');
      }
      this.effect(line, 'charge', charge, 'batch', ancestors);
      this.effect(line, 'haste', haste, 'batch', ancestors);
    }
    if (has(this, 'starter') && order.cups === 1) {
      charge = this.sp('starter', 'single_charge');
      if (from_idle) charge += this.sp('starter', 'idle_single_charge');
      if (this.active() >= 5) charge += this.sp('starter', 'full_single_charge');
      if (!line.counters.first_single) {
        line.counters.first_single = 1;
        charge += this.sp('starter', 'first_single_charge');
      }
      this.effect(line, 'charge', charge, 'starter', ancestors);
      this.effect(line, 'haste', 0.8 + this.sp('starter', 'single_haste'), 'starter', ancestors);
    }
    if (has(this, 'cooler') && from_idle) {
      charge = this.sp('cooler', 'idle_start_charge'); haste = 0;
      if (line.ready) {
        line.ready -= 1;
        charge += 1 + this.sp('cooler', 'ready_charge');
        haste = this.sp('cooler', 'ready_haste');
        var deep = line.flags.deep_ready;
        delete line.flags.deep_ready;
        if (deep) charge += this.sp('cooler', 'deep_cold_charge');
        if (line.remaining >= 2) haste += this.sp('cooler', 'ready_multi_haste');
        line.flags.rearm_pending = true;
      } else if (this.sp('cooler', 'partial_cold')) charge += Math.min(1, (line.flags.cold_progress || 0) / 3);
      line.flags.cold_progress = 0;
      line.flags.cold_deep_time = 0;
      if (!line.counters.first_idle_start) {
        line.counters.first_idle_start = 1;
        charge += this.sp('cooler', 'first_idle_start_charge');
      }
      this.effect(line, 'charge', charge, 'cooler', ancestors);
      this.effect(line, 'haste', haste, 'cooler', ancestors);
    }
    if (has(this, 'linkage') && from_idle) {
      var peers = others(this, line);
      peers.forEach(function (other) { self.effect(other, 'charge', self.sp('linkage', 'idle_start_other_charge'), 'linkage', ancestors); });
      if (peers.length === 2) {
        this.effect(line, 'charge', this.sp('linkage', 'third_line_start_charge'), 'linkage', ancestors);
        [line].concat(peers).forEach(function (other) { self.effect(other, 'charge', self.sp('linkage', 'third_line_all_charge'), 'linkage', ancestors); });
      }
    }
  };
  P.gear_arrival = function (line, was_busy, ancestors) {
    if (!has(this, 'shaker')) return;
    if (line.remaining >= 3 && !line.flags.shaker_queue) {
      line.flags.shaker_queue = true;
      this.effect(line, 'haste', this.sp('shaker', 'queue_first_haste'), 'shaker', ancestors);
      this.effect(line, 'charge', this.sp('shaker', 'queue_first_charge'), 'shaker', ancestors);
    }
    if (was_busy) {
      var charge = this.sp('shaker', 'arrival_charge');
      if ((line.counters.shaker_storm || 0) < this.sp('shaker', 'limited_arrival_cap')) {
        charge += this.sp('shaker', 'limited_arrival_charge');
        line.counters.shaker_storm = (line.counters.shaker_storm || 0) + 1;
      }
      if (line.remaining >= 3) charge += this.sp('shaker', 'deep_arrival_charge');
      this.effect(line, 'charge', charge, 'shaker', ancestors);
      if (line.haste > 0) this.effect(line, 'haste', this.sp('shaker', 'hasted_arrival_haste'), 'shaker', ancestors);
    }
  };
  P.gear_modify = function (line, kind, value, source, ancestors) {
    if (!has(this, 'shaker')) return value;
    if (kind === 'charge' && source !== 'shaker' && line.haste > 0) value *= 1 + this.sp('shaker', 'hasted_charge_bonus');
    if (kind === 'haste' && this.sp('shaker', 'haste_overflow_convert')) {
      var excess = Math.min(value, Math.max(0, line.haste + value - 3));
      if (excess && !ancestors.has('shaker')) {
        var parents = source === 'shaker' ? ancestors : new Set(ancestors).add(source);
        this.effect(line, 'charge', excess * 0.5, 'shaker', parents);
        value -= excess;
      }
    }
    return value;
  };
  P.gear_react = function (line, kind, value, source, path) {
    if (value <= 0) return;
    if (has(this, 'shaker') && source !== 'shaker' && kind === 'charge' && line.haste > 0) {
      var copied = Math.min(value, this.sp('shaker', 'charge_haste_copy_cap'));
      if (this.sp('shaker', 'charge_haste_copy')) this.effect(line, 'haste', copied, 'shaker', path);
    }
    if (!has(this, 'linkage') || path.has('linkage')) return;
    var peers = others(this, line), self = this;
    if (!peers.length) return;
    var key = kind === 'charge' ? 'link_charge_share' : 'link_haste_share';
    var ratio = this.sp('linkage', kind === 'charge' ? 'charge_share' : 'haste_share');
    var cap = this.sp('linkage', kind === 'charge' ? 'charge_share_cap' : 'haste_share_cap');
    if (ratio && this.time - own(this.gear_clocks, key, -100) >= 2) {
      this.gear_clocks[key] = this.time;
      peers.forEach(function (other) { self.effect(other, kind, Math.min(value * ratio, cap), 'linkage', path); });
    }
    if (kind === 'haste' && this.sp('linkage', 'haste_other_charge') && this.time - own(this.gear_clocks, 'haste_help', -100) >= 2) {
      this.gear_clocks.haste_help = this.time;
      this.effect(this.weakest(peers), 'charge', this.sp('linkage', 'haste_other_charge'), 'linkage', path);
    }
  };
  P.gear_cup = function (line, order, completed, remaining, was_hasted, ancestors) {
    var haste, charge, self = this;
    if (has(this, 'shaker') && remaining) {
      haste = 0.8 + this.sp('shaker', 'cup_haste');
      if (line.remaining >= 3) haste += this.sp('shaker', 'deep_cup_haste');
      if (was_hasted) haste += this.sp('shaker', 'hasted_cup_haste');
      line.counters.hasted_chain = was_hasted ? (line.counters.hasted_chain || 0) + 1 : 0;
      charge = 0;
      if (line.counters.hasted_chain >= 2 && !line.flags.two_hasted_proc) {
        line.flags.two_hasted_proc = true;
        charge = this.sp('shaker', 'two_hasted_cups_charge');
      }
      if (was_hasted && ancestors.size && !ancestors.has('shaker')) haste += this.sp('shaker', 'charged_cup_haste');
      this.effect(line, 'haste', haste, 'shaker', ancestors);
      this.effect(line, 'charge', charge, 'shaker', ancestors);
    }
    if (has(this, 'linkage')) {
      var peers = others(this, line);
      var targets = this.sp('linkage', 'single_link_base') && peers.length ? [this.weakest(peers)] : peers;
      var busyCount = peers.length + (remaining ? 1 : 0);
      charge = this.sp('linkage', 'single_link_base', 0.2) + this.sp('linkage', 'link_charge');
      if (busyCount >= 3) charge += this.sp('linkage', 'three_line_charge');
      if (busyCount === 2) charge += this.sp('linkage', 'two_line_charge');
      var weak = this.weakest(targets);
      targets.forEach(function (other) {
        var amount = charge + (other === weak ? self.sp('linkage', 'weak_extra_charge') : 0);
        var duration = self.sp('linkage', 'link_haste');
        if (busyCount >= 3) duration += self.sp('linkage', 'three_line_link_haste');
        self.effect(other, 'charge', amount, 'linkage', ancestors);
        self.effect(other, 'haste', duration, 'linkage', ancestors);
      });
      if (completed) peers.forEach(function (other) {
        self.effect(other, 'charge', self.sp('linkage', 'order_other_charge'), 'linkage', ancestors);
        self.effect(other, 'haste', self.sp('linkage', 'order_other_haste'), 'linkage', ancestors);
      });
    }
    if (completed && remaining) {
      if (order.cups > 1 && has(this, 'batch')) {
        this.effect(line, 'charge', this.sp('batch', 'multi_order_charge'), 'batch', ancestors);
        this.effect(line, 'haste', this.sp('batch', 'multi_order_haste'), 'batch', ancestors);
      }
      if (order.cups === 1 && has(this, 'starter')) {
        this.effect(line, 'charge', this.sp('starter', 'single_order_charge'), 'starter', ancestors);
        this.effect(line, 'haste', this.sp('starter', 'single_order_haste'), 'starter', ancestors);
      }
    }
  };
  P.gear_idle = function (line, old_haste, unused_work, ancestors) {
    if (has(this, 'cooler')) {
      var credit = this.sp('cooler', 'idle_cold_progress') + old_haste * this.sp('cooler', 'idle_haste_to_cold');
      credit += Math.min(unused_work, this.sp('cooler', 'idle_charge_to_cold_cap'));
      this.cold_gain(line, credit);
      var cap = this.sp('cooler', 'rearm_ready_cap');
      var pending = line.flags.rearm_pending;
      delete line.flags.rearm_pending;
      if (pending && (line.counters.rearmed || 0) < cap) {
        line.ready = Math.min(this.ready_cap(), line.ready + 1);
        line.counters.rearmed = (line.counters.rearmed || 0) + 1;
      }
    }
    if (has(this, 'linkage')) {
      var peers = others(this, line), self = this;
      peers.forEach(function (other) {
        self.effect(other, 'charge', self.sp('linkage', 'idle_other_charge'), 'linkage', ancestors);
        self.effect(other, 'haste', self.sp('linkage', 'idle_other_haste'), 'linkage', ancestors);
      });
      if (peers.length) {
        var amount = Math.min(old_haste * this.sp('linkage', 'idle_haste_transfer'), this.sp('linkage', 'idle_haste_transfer_cap'));
        this.effect(this.weakest(peers), 'haste', amount, 'linkage', ancestors);
      }
    }
    ['shaker_queue', 'two_hasted_proc', 'shaker_recovered'].forEach(function (key) { delete line.flags[key]; });
    line.counters.hasted_chain = 0;
    line.counters.shaker_storm = 0;
  };
  P.gear_haste_end = function (line) {
    if (has(this, 'shaker') && !line.flags.shaker_recovered) {
      if (this.sp('shaker', 'haste_end_charge')) line.flags.shaker_recovered = true;
      this.effect(line, 'charge', this.sp('shaker', 'haste_end_charge'), 'shaker', new Set());
    }
  };
  P.emit_pulse = function () {
    var targets = this.busy().slice(), self = this;
    targets.forEach(function (line) {
      var haste = 1 + self.sp('pulse', 'pulse_haste');
      var charge = self.sp('pulse', 'pulse_charge');
      if (targets.length >= 2) haste += self.sp('pulse', 'two_line_pulse_haste');
      if (targets.length >= 3) {
        haste += self.sp('pulse', 'three_line_pulse_haste');
        charge += self.sp('pulse', 'three_line_pulse_charge');
      }
      if (line.remaining >= 3) charge += self.sp('pulse', 'deep_pulse_charge');
      if (self.normal_limit - self.time <= 5) charge += self.sp('pulse', 'late_pulse_charge');
      self.effect(line, 'haste', haste, 'pulse', new Set());
      self.effect(line, 'charge', charge, 'pulse', new Set());
    });
  };
  P.gear_tick = function (dt) {
    if (has(this, 'pulse')) {
      if (this.time + 1e-8 >= this.next_pulse) {
        this.next_pulse += this.sp('pulse', 'pulse_interval', 6);
        this.emit_pulse();
      }
      if (this.sp('pulse', 'last_pulse') && !this.last_pulse_done && this.normal_limit - this.time <= 3) {
        this.last_pulse_done = true;
        this.emit_pulse();
      }
    }
    if (has(this, 'cooler')) {
      var self = this;
      Object.keys(this.lines).forEach(function (id) {
        var line = self.lines[id];
        if (!line.orders.length) {
          if (!line.ready) self.cold_gain(line, dt);
          else {
            line.flags.cold_deep_time = (line.flags.cold_deep_time || 0) + dt;
            if (line.flags.cold_deep_time >= 3) {
              line.flags.deep_ready = true;
              if (self.sp('cooler', 'double_ready')) {
                line.ready = Math.min(2, line.ready + 1);
                line.flags.cold_deep_time = 0;
              }
            }
          }
        }
      });
    }
  };
}(typeof window !== 'undefined' ? window : this));
