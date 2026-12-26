(function (root) {
  'use strict';

  var OPENING_EVENT = {
    id: 'opening_day',
    name: '新店试营业',
    badge: '开张大吉',
    icon: '🎉',
    tone: 'good',
    summary: '街坊们来尝鲜，节奏平稳，先买下你的第一杯招牌茶。',
    shopMult: 1,
    priceMult: 1
  };

  var DAILY_EVENTS = [
    {
      id: 'group_buy',
      name: '午休团购潮',
      badge: '大单奇遇',
      icon: '📦',
      tone: 'wild',
      summary: '客流 -25%，但全员下单 2～3 杯大单！',
      demandMult: 0.75,
      cupWeights: [0, 0.45, 0.55]
    },
    {
      id: 'morning_rush',
      name: '赶时间早高峰',
      badge: '疾风奇遇',
      icon: '⚡',
      tone: 'wild',
      summary: '营业缩短 4 秒，但全店制作提速 +35%，全是小单！',
      limitDelta: -4,
      efficiencyAdd: 0.35,
      cupWeights: [0.85, 0.15, 0]
    },
    {
      id: 'food_blogger',
      name: '网红探店日',
      badge: '好评奇遇',
      icon: '📸',
      tone: 'wild',
      summary: '顾客等级要求 +1，但「完美」评价小费 ×3！',
      gradeAdd: 1,
      perfectBonusMult: 3
    },
    {
      id: 'wholesale_sale',
      name: '批发特卖日',
      badge: '抄底奇遇',
      icon: '🏷️',
      tone: 'good',
      summary: '今日货架全卡 7 折，但营业收入 ×0.85。',
      shopMult: 0.7,
      incomeMult: 0.85
    },
    {
      id: 'student_wave',
      name: '放学学生潮',
      badge: '客流奇遇',
      icon: '🎒',
      tone: 'good',
      summary: '客流 +20%，且 80% 顾客为学生！',
      demandMult: 1.2,
      studentShare: 0.8
    },
    {
      id: 'milk_craze',
      name: '奶茶狂热日',
      badge: '奶香奇遇',
      icon: '🧋',
      tone: 'good',
      summary: '70% 顾客点奶茶且偏奶香，奶茶每杯额外 +¥2！',
      lineWeights: [0.15, 0.70, 0.15],
      milkShare: 0.8,
      milkCupBonus: 2
    },
    {
      id: 'fresh_breeze',
      name: '清爽果茶节',
      badge: '果香奇遇',
      icon: '🍋',
      tone: 'good',
      summary: '60% 顾客点果茶且偏清爽，果茶开局自带 +2 份备料！',
      lineWeights: [0.25, 0.15, 0.60],
      milkShare: 0.2,
      fruitOpenPrep: 2
    },
    {
      id: 'calm_street',
      name: '暖阳街角日',
      badge: '好天气',
      icon: '☀️',
      tone: 'good',
      summary: '阳光正好，今日营业时间额外 +2 秒。',
      limitDelta: 2
    }
  ];

  var BOSS_EVENTS = [
    {
      id: 'boss_inspector',
      name: '食评家抽查',
      badge: '房租大考',
      icon: '🧐',
      tone: 'boss',
      summary: '大考：全员等级要求 +1；每交 1 笔「完美」评价额外赏 ¥6！',
      gradeAdd: 1,
      perfectFlatBonus: 6
    },
    {
      id: 'boss_rush_hour',
      name: '爆单高峰考',
      badge: '房租大考',
      icon: '🔥',
      tone: 'boss',
      summary: '大考：客流 +30% 且进店极快；今日完成 ≥12 单额外奖 ¥60！',
      demandMult: 1.3,
      arrivalGap: 0.15,
      rushGoalOrders: 12,
      rushGoalBonus: 60
    },
    {
      id: 'boss_big_orders',
      name: '团建大单考',
      badge: '房租大考',
      icon: '🏢',
      tone: 'boss',
      summary: '大考：多杯大单暴增；今日零漏单零超时额外奖 ¥50！',
      cupWeights: [0.15, 0.55, 0.3],
      cleanGoalBonus: 50
    },
    {
      id: 'boss_picky_flavor',
      name: '挑嘴美食节',
      badge: '房租大考',
      icon: '🍽️',
      tone: 'boss',
      summary: '大考：普通评价 -¥2，但满意 / 完美整单收入 ×1.25！',
      normalPenalty: 2,
      goodOrderMult: 1.25
    }
  ];

  var BY_ID = {};
  BY_ID[OPENING_EVENT.id] = OPENING_EVENT;
  DAILY_EVENTS.forEach(function (e) { BY_ID[e.id] = e; });
  BOSS_EVENTS.forEach(function (e) { BY_ID[e.id] = e; });

  function get(id) { return BY_ID[id] || OPENING_EVENT; }

  function rollDaily(prevId, rng) {
    var pool = DAILY_EVENTS.filter(function (e) { return e.id !== prevId; });
    return rng.choice(pool).id;
  }

  function rollBoss(usedIds, rng) {
    var used = {};
    (usedIds || []).forEach(function (id) { used[id] = true; });
    var pool = BOSS_EVENTS.filter(function (e) { return !used[e.id]; });
    if (!pool.length) pool = BOSS_EVENTS.slice();
    return rng.choice(pool).id;
  }

  root.MinitoolEvents = {
    OPENING: OPENING_EVENT,
    DAILY: DAILY_EVENTS,
    BOSS: BOSS_EVENTS,
    BY_ID: BY_ID,
    get: get,
    rollDaily: rollDaily,
    rollBoss: rollBoss
  };
}(typeof window !== 'undefined' ? window : globalThis));
