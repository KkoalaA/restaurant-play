(function (root) {
  'use strict';
  var P = root.MinitoolSimulation.Sim.prototype;
  var EVENT_RULES = {
    event_cup_self_charge: ['cup', 'always', 'self', 'charge'],
    event_order_self_haste: ['order', 'always', 'self', 'haste'],
    event_order_self_charge: ['order', 'always', 'self', 'charge'],
    event_order_other_charge: ['order', 'always', 'other', 'charge'],
    event_single_order_self_haste: ['order', 'single', 'self', 'haste'],
    event_student_order_self_haste: ['order', 'student', 'self', 'haste'],
    event_saved_order_self_haste: ['order', 'saved', 'self', 'haste'],
    event_addon_order_self_haste: ['order', 'addon', 'self', 'haste'],
    event_perfect_order_self_haste: ['order', 'perfect', 'self', 'haste'],
    event_perfect_order_self_charge: ['order', 'perfect', 'self', 'charge'],
    event_fruit_order_self_prep: ['order', 'fruit', 'self', 'prep'],
    event_fruit_order_other_haste: ['order', 'fruit', 'other', 'haste'],
    event_cup_other_fruit_prep: ['cup', 'always', 'other_fruit', 'prep'],
    event_start_order_self_haste: ['start', 'first_cup', 'self', 'haste'],
    event_idle_start_self_haste: ['start', 'idle_start', 'self', 'haste']
  };
  P.keyword_event = function (event, line, order, ancestors, resources, from_idle) {
    var self = this;
    resources = resources === true;
    Object.keys(this.params).forEach(function (cid) {
      if ((self.lines[cid] && cid !== line.id) || ancestors.has(cid)) return;
      var params = self.params[cid];
      Object.keys(params).forEach(function (key) {
        var value = params[key], rule = EVENT_RULES[key];
        if (!rule || value <= 0 || rule[0] !== event || (rule[3] === 'prep') !== resources) return;
        var condition = rule[1];
        var eligible = condition === 'always' ||
          (condition === 'single' && order.cups === 1) ||
          (condition === 'student' && order.customer.student) ||
          (condition === 'saved' && order.saved) ||
          (condition === 'addon' && order.addon === cid) ||
          (condition === 'perfect' && order.quality === 'perfect') ||
          (condition === 'fruit' && self.catalog[line.id].line === '果茶') ||
          (condition === 'first_cup' && order.done === 0) ||
          (condition === 'idle_start' && from_idle);
        if (!eligible) return;
        var pool = rule[2] === 'other_fruit' ? Object.keys(self.lines).map(function (id) { return self.lines[id]; }) : self.busy();
        var targets = rule[2] === 'self' ? [line] : pool.filter(function (actual) { return actual.id !== line.id; });
        if (rule[2] === 'other_fruit') targets = targets.filter(function (actual) { return self.catalog[actual.id].line === '果茶'; });
        targets.forEach(function (actual) {
          var applied;
          if (rule[3] === 'prep') {
            var before = actual.prep;
            self.gain_prep(actual, Math.trunc(value));
            applied = actual.prep - before;
          } else {
            applied = actual.orders.length ? value : 0;
            self.effect(actual, rule[3], value, cid, ancestors);
          }
          if (applied) self.keyword_trace.push({ source: cid, key: key, event: event, target: actual.id, value: applied });
        });
      });
    });
  };
  root.MinitoolSimulation.EVENT_RULES = EVENT_RULES;
}(typeof window !== 'undefined' ? window : this));
