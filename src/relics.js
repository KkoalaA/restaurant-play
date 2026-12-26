(function (root) {
  'use strict';

  var RELICS = [
    {
      id: 'haste_mint',
      name: '极速印钞机',
      icon: '🖨️',
      tag: '加速流',
      color: '#ff9d2e',
      summary: '加速状态下出杯每杯额外 +¥2，且 20% 概率暴击（本杯杯价 ×1.6）。'
    },
    {
      id: 'bulk_feast',
      name: '大单狂潮',
      icon: '🧺',
      tag: '大单流',
      color: '#f26b4e',
      summary: '2 杯及以上订单，每多 1 杯整单售价 +25%（2杯+25%，3杯+50%，4杯+75%）。'
    },
    {
      id: 'perfect_bell',
      name: '完美金铃',
      icon: '🔔',
      tag: '好评流',
      color: '#ffd452',
      summary: '「完美」评价奖金升为 ¥8（原 ¥2），且交单为全店制作中饮品充能 +0.5秒。'
    },
    {
      id: 'fruit_vault',
      name: '鲜果冷库',
      icon: '🧊',
      tag: '果茶流',
      color: '#9b6bff',
      summary: '果茶备料上限 +2（3→5），且每日打烊后保留全部备料到次日。'
    },
    {
      id: 'refresh_gold',
      name: '进货回扣',
      icon: '🪙',
      tag: '经济流',
      color: '#34b37e',
      summary: '每次商店刷新（含免费刷新），本局所有饮品每杯永久 +¥0.5。'
    },
    {
      id: 'overtime_neon',
      name: '深夜霓虹灯',
      icon: '🌙',
      tag: '加班流',
      color: '#5a6bff',
      summary: '打烊加班时长 +4秒，且加班期间交单总收入 ×1.5。'
    },
    {
      id: 'house_special',
      name: '霸王招牌',
      icon: '👑',
      tag: '万能流',
      color: '#ff70a6',
      summary: '顾客想点的品类未上阵时，60% 概率改点你等级最高的在阵饮品。'
    },
    {
      id: 'turbo_gear',
      name: '涡轮增压',
      icon: '⚙️',
      tag: '设备流',
      color: '#4ea8ff',
      summary: '所有设备触发的「充能」与「加速」效果 +40%。'
    },
    {
      id: 'vip_tip',
      name: '熟客打赏罐',
      icon: '🫙',
      tag: '好评流',
      color: '#ffbe3d',
      summary: '「满意 / 完美」评价额外获得 15% 小费（向上取整），且顾客等级要求 -1。'
    },
    {
      id: 'quick_open',
      name: '开门红礼炮',
      icon: '🧨',
      tag: '快手流',
      color: '#ff5c5c',
      summary: '每天前 3 位下单顾客的第一杯开做充能 +1.0秒，并获得 1.5秒 加速。'
    },
    {
      id: 'bargain_badge',
      name: '进货贵宾卡',
      icon: '🎟️',
      tag: '经济流',
      color: '#2abf9e',
      summary: '商店所有卡牌永久 8 折，每日免费刷新次数 +1。'
    },
    {
      id: 'twin_cup',
      name: '买一送半',
      icon: '🧋',
      tag: '大单流',
      color: '#e67e22',
      summary: '原本只买 1 杯的顾客有 25% 概率升为 2 杯，且该单每杯开做充能 +0.4秒。'
    }
  ];

  var BY_ID = {};
  RELICS.forEach(function (r) { BY_ID[r.id] = r; });

  function get(id) { return BY_ID[id] || null; }

  function rollChoices(owned, rng, count) {
    var ownedSet = {};
    (owned || []).forEach(function (id) { ownedSet[id] = true; });
    var pool = RELICS.filter(function (r) { return !ownedSet[r.id]; }).map(function (r) { return r.id; });
    return rng.sample(pool, Math.min(count || 3, pool.length));
  }

  root.MinitoolRelics = {
    LIST: RELICS,
    BY_ID: BY_ID,
    get: get,
    rollChoices: rollChoices
  };
}(typeof window !== 'undefined' ? window : globalThis));
