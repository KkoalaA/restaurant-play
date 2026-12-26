(function (root) {
  'use strict';
  var P = root.MinitoolSimulation.Sim.prototype;
  function family(sim, line) { return sim.catalog[line.id].line; }
  function own(dict, key, fallback) { return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback; }
  P.MIXER_BASE_HASTE = 0.6;
  P.ENTHUSIAST_BASE_HASTE = 0.8;
  P.staff_init = function (days_carry) {
    this.staff_counts = {};
    this.staff_device_seen = new Set();
    this.prep_redirecting = false;
    this.previous_carry = days_carry;
    this.end_prep = {};
    var self = this;
    Object.keys(this.params).forEach(function (id) { self.limit += self.params[id].normal_time || 0; });
    if (days_carry > 0) this.limit += this.sp('veteran', 'carry_time');
    if (days_carry >= 5) this.limit += this.sp('veteran', 'carry5_time');
    var fruitCount = Object.keys(this.lines).filter(function (id) { return family(self, self.lines[id]) === '果茶'; }).length;
    if (fruitCount >= 2) this.limit += this.sp('prep', 'two_fruit_time');
    this.normal_limit = this.limit;
    this.limit += (this.staff.indexOf('veteran') >= 0 ? 1 : 0) + this.sp('veteran', 'overtime') + (this.hasRelic('overtime_neon') ? 4 : 0);
    this.carry_ratio = Math.max(0.5, this.sp('veteran', 'carry_ratio'));
    this.late_staff_done = false;
    this.overtime_staff_done = false;
  };
  P.band = function (cid, key, ordinal) {
    return this.sp(cid, key, []).reduce(function (sum, pair) { return sum + (ordinal <= pair[0] ? pair[1] : 0); }, 0);
  };
  P.required_grade = function (customer) {
    var delta = (this.ev && this.ev.gradeAdd ? this.ev.gradeAdd : 0) - (this.hasRelic('vip_tip') ? 1 : 0);
    return Math.max(1, customer.grade + delta - (customer.source === 'promoter' ? this.sp('promoter', 'guest_grade_reduce') : 0));
  };
  P.staff_quality = function (customer, saved) {
    return customer.student ? this.sp('student', 'student_quality') : 0;
  };
  P.recommend = function (customer) { return false; };
  P.staff_addon = function (customer, order) {
    order.flags.original_cups = order.cups;
    if (order.cups >= 4) return;
    var salesCount = this.staff_counts.sales_addon || 0;
    var studentCount = this.staff_counts.student_addon || 0;
    var available = this.staff.indexOf('sales') >= 0;
    var guarantee = (this.staff_counts.guarantee_earned || 0) > (this.staff_counts.guarantee_used || 0);
    var head = this.sp('sales', 'first_addon_guaranteed') && salesCount === 0;
    var chance = Math.min(1, 0.2 + this.sp('sales', 'addon_chance') + (order.cups === 1 ? this.sp('sales', 'single_addon_chance') : 0));
    var salesSuccess = available && (guarantee || head || customer.rolls[7] < chance);
    var studentSuccess = this.staff.indexOf('student') >= 0 && customer.student && customer.rolls[6] < this.sp('student', 'student_addon');
    if (salesSuccess) {
      order.addon = 'sales';
      this.staff_counts.sales_addon = salesCount + 1;
      if (guarantee) this.staff_counts.guarantee_used = (this.staff_counts.guarantee_used || 0) + 1;
    } else if (studentSuccess) {
      order.addon = 'student';
      this.staff_counts.student_addon = studentCount + 1;
    }
    if (order.addon) {
      order.cups += 1;
      this.stats.addons += 1;
    } else if (this.hasRelic('twin_cup') && order.flags.original_cups === 1 && customer.rolls[5] < 0.25) {
      order.cups += 1;
      order.flags.twin_cup = true;
      this.stats.addons += 1;
    }
  };
  P.staff_admitted = function (line, order) {
    if (family(this, line) === '果茶') this.gain_prep(line, this.band('prep', 'fruit_arrival_prep_band', line.counters.admitted || 0));
  };
  P.staff_start = function (line, order, ancestors) {
    if (this.staff.indexOf('student') >= 0 && order.customer.student) {
      var charge = 0.5 + this.sp('student', 'student_charge');
      if (order.cups > 1 && order.done === order.cups - 1) charge += this.sp('student', 'student_multi_tail_charge');
      this.effect(line, 'charge', charge, 'student', ancestors);
    }
    if (order.customer.source === 'promoter' && order.done === 0) this.effect(line, 'charge', this.sp('promoter', 'guest_first_charge'), 'promoter', ancestors);
    if (order.addon === 'sales' && order.done === order.cups - 1) this.effect(line, 'charge', this.sp('sales', 'addon_charge'), 'sales', ancestors);
  };
  P.staff_cup_price = function (line, order) {
    var extra = order.customer.student && line.haste > 0 ? this.sp('student', 'student_hasted_price') : 0;
    if (order.addon === 'sales' && order.done === order.cups - 1) {
      extra += this.sp('sales', 'addon_price');
      if (order.flags.original_cups === 2) extra += this.sp('sales', 'original_two_addon_price');
    }
    return extra;
  };
  P.staff_redirect = function (line, overflow) {
    if (!overflow || this.prep_redirecting || !this.sp('prep', 'redirect_prep')) return;
    if (this.time - own(this.staff_counts, 'last_redirect', -100) < 2) return;
    var self = this;
    var others = Object.keys(this.lines).map(function (id) { return self.lines[id]; }).filter(function (other) {
      return other.id !== line.id && family(self, other) === '果茶' && other.prep < self.cap(other);
    });
    if (!others.length) return;
    others.sort(function (a, b) { return a.prep / self.cap(a) - b.prep / self.cap(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
    this.staff_counts.last_redirect = this.time;
    this.prep_redirecting = true;
    this.gain_prep(others[0], this.sp('prep', 'redirect_prep'));
    this.prep_redirecting = false;
  };
  P.staff_cup = function (line, order, ancestors) {
    order.flags.rhythm_due = this.staff.indexOf('mixer') >= 0 && this.stats.cups % 3 === 0 && !ancestors.has('mixer');
    var self = this;
    if (order.flags.rhythm_due) {
      Object.keys(this.lines).forEach(function (id) {
        var target = self.lines[id];
        if (family(self, target) === '果茶') self.gain_prep(target, Math.trunc(self.sp('mixer', 'rhythm_fruit_prep')));
      });
    }
    if (family(this, line) === '果茶' && line.flags.full_at_start && !line.flags.prep_first_full) {
      line.flags.prep_first_full = true;
      this.busy().slice().forEach(function (other) {
        if (other.id !== line.id) self.effect(other, 'charge', self.sp('prep', 'first_full_other_charge'), 'prep', ancestors);
      });
    }
  };
  P.staff_after_cup = function (line, order, completed, ancestors) {
    var due = order.flags.rhythm_due;
    delete order.flags.rhythm_due;
    var self = this;
    if (due) {
      this.stats.mixer += 1;
      this.busy().slice().forEach(function (other) {
        var charge = self.sp('mixer', 'rhythm_charge');
        var haste = self.MIXER_BASE_HASTE + self.sp('mixer', 'rhythm_haste');
        if (family(self, other) === '纯茶') charge += self.sp('mixer', 'rhythm_tea_charge');
        if (family(self, other) === '奶茶') haste += self.sp('mixer', 'rhythm_milk_haste');
        self.effect(other, 'charge', charge, 'mixer', ancestors);
        self.effect(other, 'haste', haste, 'mixer', ancestors);
      });
    }
    if (completed && this.staff.indexOf('enthusiast') >= 0) this.effect(line, 'haste', this.ENTHUSIAST_BASE_HASTE, 'enthusiast', ancestors);
  };
  P.staff_order_reward = function (line, order) {
    var reward = this.normal_limit - this.time <= 5 ? this.sp('veteran', 'late_order_cash') : 0;
    var perfect = this.staff_counts.perfect || 0;
    var normal = this.staff_counts.normal || 0;
    if (order.quality === 'perfect') {
      reward += this.sp('service', 'perfect_tip');
      reward += this.sp('service', 'service_ladder', []).reduce(function (sum, pair) { return sum + Math.min(Math.floor(perfect / pair[0]), pair[1]); }, 0);
      if (!perfect) reward += this.sp('service', 'first_perfect_tip');
      if (order.cups > 1) reward += this.sp('service', 'perfect_multi_tip');
      if (order.customer.student) reward += this.sp('student', 'student_perfect_cash');
      this.staff_counts.perfect = perfect + 1;
    } else if (order.quality === 'satisfied') reward += this.sp('service', 'satisfied_tip');
    else {
      reward += this.band('service', 'normal_tip_band', normal + 1);
      this.staff_counts.normal = normal + 1;
    }
    reward += this.sp('enthusiast', 'all_order_tip');
    if (order.customer.source === 'promoter') {
      reward += this.sp('promoter', 'guest_order_cash');
      if (!(this.staff_counts.guest_completed || 0)) reward += this.sp('promoter', 'first_guest_cash');
      this.staff_counts.guest_completed = (this.staff_counts.guest_completed || 0) + 1;
    }
    return reward;
  };
  P.staff_order = function (line, order, remaining, ancestors) {
    var self = this;
    if (family(this, line) === '果茶') {
      this.gain_prep(line, this.band('prep', 'fruit_order_prep_band', line.counters.completed || 0));
      if (line.prep >= this.cap(line)) this.busy().slice().forEach(function (other) {
        if (other.id !== line.id) self.effect(other, 'charge', self.sp('prep', 'full_fruit_order_other_charge'), 'prep', ancestors);
      });
    }
    if (order.customer.student && order.cups > 1) this.busy().slice().forEach(function (other) {
      if (other.id !== line.id && other.orders[0].customer.student) self.effect(other, 'haste', self.sp('student', 'student_order_other_haste'), 'student', ancestors);
    });
    var original = (this.staff_counts.counted_completed || 0) + 1;
    this.staff_counts.counted_completed = original;
    var step = this.sp('sales', 'sales_guarantee_step', 999);
    this.staff_counts.guarantee_earned = Math.floor(original / step);
    if (this.time >= this.normal_limit) return;
    if (order.customer.student && order.quality !== 'normal') {
      var count = this.staff_counts.student_referred || 0;
      if (count < this.sp('student', 'student_refer_cap') && this.rng.random() < this.sp('student', 'student_refer')) {
        this.staff_counts.student_referred = count + 1;
        this.add_customer('student');
      }
    }
    if (order.quality === 'perfect') {
      var referred = this.staff_counts.guests_referred || 0;
      if (referred < this.sp('promoter', 'guest_refer_cap') && this.rng.random() < this.sp('promoter', 'guest_refer')) {
        this.staff_counts.guests_referred = referred + 1;
        this.add_customer('promoter');
      }
      var spare = this.staff_counts.spare_guests || 0;
      if (this.normal_limit - this.time >= 10 && spare < this.sp('promoter', 'spare_guest_cap')) {
        this.staff_counts.spare_guests = spare + 1;
        this.add_customer('promoter');
      }
    }
    step = this.sp('promoter', 'completed_guest_step', 999);
    var desired = Math.min(Math.floor(original / step), this.sp('promoter', 'completed_guest_cap'));
    var guests = this.staff_counts.completed_guests || 0;
    while (guests < desired) { this.add_customer('promoter'); guests += 1; }
    this.staff_counts.completed_guests = guests;
  };
  P.staff_tick = function () {
    var self = this;
    if (!this.late_staff_done && this.normal_limit - this.time <= 5) {
      this.late_staff_done = true;
      this.busy().slice().forEach(function (line) { self.effect(line, 'haste', self.sp('veteran', 'late_all_haste'), 'veteran', new Set()); });
    }
    if (!this.overtime_staff_done && this.time >= this.normal_limit) {
      this.overtime_staff_done = true;
      this.busy().slice().forEach(function (line) { self.effect(line, 'charge', self.sp('veteran', 'overtime_charge'), 'veteran', new Set()); });
    }
  };
  P.staff_close = function (left) {
    var bonus = Math.min(Math.floor(left / 3) * this.sp('veteran', 'left_cash_rate'), this.sp('veteran', 'left_cash_cap'));
    this.stats.income += bonus;
    this.stats.closing_income += bonus;
    var self = this;
    Object.keys(this.lines).forEach(function (id) {
      var line = self.lines[id];
      if (family(self, line) === '果茶') {
        self.end_prep[line.id] = self.hasRelic('fruit_vault') ? line.prep : Math.min(line.prep, self.sp('prep', 'fruit_carry_cap'));
      }
    });
  };
}(typeof window !== 'undefined' ? window : this));
