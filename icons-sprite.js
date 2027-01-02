(function (global) {
  'use strict';

  var INK = '#1F1B16';

  function wrap(body, cls) {
    return (
      '<svg class="ui-ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" ' +
      'fill="none" stroke="' + INK + '" stroke-width="2.1" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      '</svg>'
    );
  }

  var UI = {
    help:
      '<circle cx="12" cy="12" r="9" fill="#FFCF48"/>' +
      '<path d="M9.4 9.2a2.7 2.7 0 0 1 5.2.8c0 1.8-2.6 2-2.6 3.7"/>' +
      '<circle cx="12" cy="17.2" r="1" fill="' + INK + '" stroke="none"/>',

    sound_on:
      '<path d="M4 9h4l5-4v14l-5-4H4z" fill="#FFCF48"/>' +
      '<path d="M16.5 8.5a4.5 4.5 0 0 1 0 7"/>' +
      '<path d="M19.2 6a8.2 8.2 0 0 1 0 12"/>',

    sound_off:
      '<path d="M4 9h4l5-4v14l-5-4H4z" fill="#EFE0BE"/>' +
      '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',

    menu:
      '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',

    close:
      '<path d="M6 6l12 12M18 6L6 18"/>',

    calendar:
      '<rect x="3.5" y="5.5" width="17" height="15" rx="3" fill="#FFFBF0"/>' +
      '<path d="M3.5 10h17" fill="none"/>' +
      '<path d="M3.5 8.5a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3V10h-17z" fill="#EC5F43"/>' +
      '<path d="M8 3.5v3M16 3.5v3"/>' +
      '<rect x="7.5" y="13" width="3.5" height="3.5" rx="0.8" fill="#FFCF48" stroke-width="1.5"/>',

    fire:
      '<path d="M12.5 3c1.8 3.2 5.5 5 5.5 10a6 6 0 1 1-12 0c0-2.6 1.5-4.8 3-6.2.1 1.8.8 2.8 1.9 3.2C10.5 7.4 11 4.8 12.5 3z" fill="#EC5F43"/>' +
      '<path d="M12 18.5a2.6 2.6 0 0 0 2.5-2.7c0-1.5-1.1-2.5-2.3-3.5-.7 1.3-2.7 2-2.7 3.7A2.5 2.5 0 0 0 12 18.5z" fill="#FFCF48" stroke-width="1.5"/>',

    lock:
      '<rect x="5" y="11" width="14" height="9.5" rx="2.5" fill="#FFCF48"/>' +
      '<path d="M8 11V8a4 4 0 0 1 8 0v3"/>' +
      '<circle cx="12" cy="15.8" r="1.4" fill="' + INK + '" stroke="none"/>',

    unlock:
      '<rect x="5" y="11" width="14" height="9.5" rx="2.5" fill="#FFFBF0"/>' +
      '<path d="M8 11V8a4 4 0 0 1 7.6-1.7"/>' +
      '<circle cx="12" cy="15.8" r="1.4" fill="' + INK + '" stroke="none"/>',

    bolt:
      '<path d="M13.5 2.5L5.5 13h5.5l-1 8.5L18.5 11H13l.5-8.5z" fill="#FFE93B"/>',

    star:
      '<path d="M12 2.8l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.4l6.2-.9z" fill="#FFCF48"/>',

    check:
      '<path d="M5 12.5l4.6 4.5L19 7.5" stroke-width="2.8"/>',

    warn:
      '<path d="M12 4L3 19.5h18z" fill="#FFE93B"/>' +
      '<path d="M12 9.5v4.5"/>' +
      '<circle cx="12" cy="16.8" r="1.1" fill="' + INK + '" stroke="none"/>',

    x_mark:
      '<circle cx="12" cy="12" r="9" fill="#F39686"/>' +
      '<path d="M8.5 8.5l7 7M15.5 8.5l-7 7"/>',

    moon:
      '<path d="M19.5 14.5A7.8 7.8 0 0 1 9.5 4.5a7.8 7.8 0 1 0 10 10z" fill="#FFCF48"/>' +
      '<circle cx="17.5" cy="6.5" r="1.2" fill="#FFFBF0" stroke-width="1.4"/>',

    coin:
      '<circle cx="12" cy="12" r="9" fill="#FFCF48"/>' +
      '<circle cx="12" cy="12" r="6" fill="#E89B22" stroke-width="1.5"/>' +
      '<path d="M9.6 8.8L12 11.8l2.4-3M9.5 12.6h5M9.5 15h5M12 12v4.3" stroke-width="1.8"/>',

    play:
      '<path d="M7 5l12 7-12 7z" fill="#FFFBF0"/>',

    refresh:
      '<path d="M20 11a8 8 0 0 0-14.2-4.6L4 8.2"/>' +
      '<path d="M4 4v4.5h4.5"/>' +
      '<path d="M4 13a8 8 0 0 0 14.2 4.6L20 15.8"/>' +
      '<path d="M20 20v-4.5h-4.5"/>',

    cup:
      '<path d="M6.5 8.5h11l-1.4 11.2a2 2 0 0 1-2 1.8H9.9a2 2 0 0 1-2-1.8z" fill="#F2A85B"/>' +
      '<path d="M5 8.5h14" stroke-width="2.4"/>' +
      '<path d="M12.5 8.5L14 3.5h2.2"/>' +
      '<circle cx="10.2" cy="17.5" r="1.1" fill="' + INK + '" stroke="none"/>' +
      '<circle cx="13.8" cy="17.5" r="1.1" fill="' + INK + '" stroke="none"/>' +
      '<circle cx="12" cy="14.7" r="1.1" fill="' + INK + '" stroke="none"/>',

    student:
      '<path d="M7 10.5a5 5 0 0 1 10 0v5.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" fill="#74C2E5"/>' +
      '<path d="M9.5 5.8a2.5 2.5 0 0 1 5 0"/>' +
      '<rect x="9" y="12.5" width="6" height="3.5" rx="1" fill="#FFCF48" stroke-width="1.5"/>',

    guest:
      '<circle cx="12" cy="8.5" r="3.8" fill="#F39686"/>' +
      '<path d="M5 19.5c0-3.6 3.1-6 7-6s7 2.4 7 6z" fill="#8CCB6E"/>',

    target:
      '<circle cx="12" cy="12" r="9" fill="#FFFBF0"/>' +
      '<circle cx="12" cy="12" r="5.5" fill="#EC5F43"/>' +
      '<circle cx="12" cy="12" r="2.2" fill="#FFCF48"/>',

    crit:
      '<path d="M12 2.5l2.2 4.8 5.3-1.4-2.1 4.9 4.2 3.1-5.1 1 .8 5.3-4.6-2.8-3.8 3.6.3-5.4-5.2-1.2 4.4-3-1.5-5.1 4.8 2z" fill="#FFE93B"/>' +
      '<path d="M12.5 8l-2.3 4.4h2.5l-.6 3.6 2.8-4.5h-2.6z" fill="#EC5F43" stroke-width="1.2"/>',

    chev_up: '<path d="M6.5 14.5l5.5-5.5 5.5 5.5"/>',
    chev_down: '<path d="M6.5 9.5l5.5 5.5 5.5-5.5"/>',
    arrow_right: '<path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5"/>',
    arrow_left: '<path d="M19 12H5M10.5 6.5L5 12l5.5 5.5"/>',
    pause:
      '<rect x="6" y="4.5" width="4.5" height="15" rx="1.5" fill="#FFCF48"/>' +
      '<rect x="13.5" y="4.5" width="4.5" height="15" rx="1.5" fill="#FFCF48"/>',

    settings:
      '<circle cx="12" cy="12" r="7.5" fill="#EFE0BE"/>' +
      '<path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7" stroke-width="2.4"/>' +
      '<circle cx="12" cy="12" r="3.4" fill="#FFCF48"/>',

    trophy:
      '<path d="M7.5 4.5h9v5.2a4.5 4.5 0 0 1-9 0z" fill="#FFCF48"/>' +
      '<path d="M7.5 6.5H5a2 2 0 0 0 0 4h2.6M16.5 6.5H19a2 2 0 0 1 0 4h-2.6"/>' +
      '<path d="M12 14.2V18M8.5 19.5h7" stroke-width="2.3"/>' +
      '<rect x="9" y="17.2" width="6" height="2.3" rx="0.8" fill="#E89B22" stroke-width="1.6"/>',

    book:
      '<path d="M5 4.8A2.3 2.3 0 0 1 7.3 2.5H19v16.8H7.3A2.3 2.3 0 0 0 5 21.5z" fill="#FFFBF0"/>' +
      '<path d="M5 19.3A2.2 2.2 0 0 1 7.2 17H19" fill="none"/>' +
      '<path d="M5 4.8v14.5" stroke-width="2.2"/>' +
      '<rect x="8.8" y="6.2" width="6.8" height="4.2" rx="1" fill="#8CCB6E" stroke-width="1.6"/>' +
      '<path d="M8.8 13.2h6.8" stroke-width="1.8"/>',

    home:
      '<path d="M4.5 9.5h15v10a1.8 1.8 0 0 1-1.8 1.8H6.3a1.8 1.8 0 0 1-1.8-1.8z" fill="#FFFBF0"/>' +
      '<path d="M3 9.5l2-5h14l2 5z" fill="#EC5F43"/>' +
      '<path d="M9.5 4.5L9 9.5M14.5 4.5l.5 5" stroke="#FFFBF0" stroke-width="1.8"/>' +
      '<rect x="9.5" y="14" width="5" height="7.3" rx="0.8" fill="#FFCF48" stroke-width="1.7"/>'
  };

  var RELICS = {
    haste_mint:
      '<rect x="4" y="8" width="16" height="8.5" rx="2" fill="#8CCB6E"/>' +
      '<path d="M7.5 8V4h9v4" fill="#FFFBF0"/>' +
      '<path d="M7.5 16.5V20h9v-3.5" fill="#FFCF48"/>' +
      '<path d="M10 12h4"/>',

    bulk_feast:
      '<path d="M4.5 11.5h15l-1.8 8a2 2 0 0 1-2 1.5H8.3a2 2 0 0 1-2-1.5z" fill="#F2A85B"/>' +
      '<path d="M7.5 11.5L10.5 5M16.5 11.5L13.5 5"/>' +
      '<circle cx="10" cy="15.5" r="1.4" fill="#FFFBF0" stroke-width="1.5"/>' +
      '<circle cx="14" cy="15.5" r="1.4" fill="#FFFBF0" stroke-width="1.5"/>',

    perfect_bell:
      '<path d="M6 16.5h12l-1.5-5a4.5 4.5 0 0 0-9 0z" fill="#FFCF48"/>' +
      '<path d="M4 16.5h16M10 19a2 2 0 0 0 4 0"/>' +
      '<path d="M12 4v2.2M5.2 6.8l1.6 1.6M18.8 6.8l-1.6 1.6"/>',

    fruit_vault:
      '<rect x="4.5" y="5" width="15" height="14" rx="3.5" fill="#74C2E5"/>' +
      '<path d="M9 9.5l6 5M15 9.5l-6 5" stroke="#FFFBF0" stroke-width="2"/>' +
      '<circle cx="17.5" cy="6.5" r="3" fill="#FFCF48"/>',

    refresh_gold:
      '<circle cx="12" cy="12" r="7" fill="#FFCF48"/>' +
      '<path d="M12 8.5v7M9.8 10.2h4.4" stroke-width="1.8"/>' +
      '<path d="M19.5 6.5v4h-4" stroke="#237D5E"/>' +
      '<path d="M4.5 17.5v-4h4" stroke="#237D5E"/>',

    overtime_neon:
      '<path d="M18.5 14.5A7.2 7.2 0 0 1 9.5 5.5a7.2 7.2 0 1 0 9 9z" fill="#B886DA"/>' +
      '<circle cx="17.5" cy="6" r="2" fill="#FFE93B"/>',

    house_special:
      '<path d="M3.5 17.5L5.5 7l4.5 4 2-5.5 2 5.5 4.5-4 2 10.5z" fill="#FFCF48"/>' +
      '<path d="M4 19.5h16"/>' +
      '<circle cx="12" cy="14" r="1.5" fill="#EC5F43" stroke-width="1.4"/>',

    turbo_gear:
      '<circle cx="12" cy="12" r="6.8" fill="#74C2E5"/>' +
      '<path d="M12 2.8v2.5M12 18.7v2.5M2.8 12h2.5M18.7 12h2.5M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8"/>' +
      '<path d="M12.8 8l-3 4.5h2.5l-.7 3.5 3-4.5h-2.5z" fill="#FFE93B" stroke-width="1.4"/>',

    vip_tip:
      '<rect x="6" y="7" width="12" height="13" rx="3.5" fill="#FFFBF0"/>' +
      '<rect x="7.5" y="4" width="9" height="3" rx="1" fill="#C88E52"/>' +
      '<circle cx="10.2" cy="15.2" r="2.2" fill="#FFCF48" stroke-width="1.5"/>' +
      '<circle cx="14.2" cy="13.2" r="2.2" fill="#FFCF48" stroke-width="1.5"/>',

    quick_open:
      '<rect x="7" y="8" width="10" height="11.5" rx="2" fill="#EC5F43"/>' +
      '<path d="M7 13h10" stroke="#FFCF48"/>' +
      '<path d="M12 8V4.5M8.5 5.5L6.5 3.5M15.5 5.5l2-2"/>',

    bargain_badge:
      '<path d="M3.5 7.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2.3a2.2 2.2 0 0 0 0 4.4v2.3a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-2.3a2.2 2.2 0 0 0 0-4.4z" fill="#F39686"/>' +
      '<path d="M12 9.2l.9 1.9 2.1.3-1.5 1.5.4 2.1-1.9-1-1.9 1 .4-2.1-1.5-1.5 2.1-.3z" fill="#FFCF48" stroke-width="1.3"/>',

    twin_cup:
      '<path d="M3.5 9.5h7l-.9 9.5a1.5 1.5 0 0 1-1.5 1.3H5.9A1.5 1.5 0 0 1 4.4 19z" fill="#F2A85B"/>' +
      '<path d="M13.5 9.5h7l-.9 9.5a1.5 1.5 0 0 1-1.5 1.3h-2.2a1.5 1.5 0 0 1-1.5-1.3z" fill="#8CCB6E"/>' +
      '<path d="M7 9.5L8.2 4.5M17 9.5l1.2-5"/>'
  };

  var EVENTS = {
    opening_day:
      '<path d="M4.5 19.5l5-12 7 7z" fill="#FFCF48"/>' +
      '<path d="M14 4.5l1 2.5M19 9l-2.5 1M18 4.5l-1.5 1.5" stroke="#EC5F43"/>',

    group_buy:
      '<path d="M4.5 8.5L12 4.5l7.5 4v7.5L12 20l-7.5-4z" fill="#C88E52"/>' +
      '<path d="M4.5 8.5L12 12.5l7.5-4M12 12.5V20"/>',

    morning_rush: UI.bolt,

    food_blogger:
      '<rect x="3.5" y="7.5" width="17" height="11.5" rx="2.5" fill="#F39686"/>' +
      '<path d="M8.5 7.5L10 5h4l1.5 2.5" fill="#FFFBF0"/>' +
      '<circle cx="12" cy="13.3" r="3.3" fill="#74C2E5"/>',

    wholesale_sale:
      '<path d="M4 12.5V5.5a1.5 1.5 0 0 1 1.5-1.5h7l7.5 7.5-7 7z" fill="#FFCF48"/>' +
      '<circle cx="8.2" cy="8.2" r="1.4" fill="#EC5F43" stroke-width="1.4"/>',

    student_wave: UI.student,

    milk_craze: UI.cup,

    fresh_breeze:
      '<circle cx="12" cy="12" r="8" fill="#FFE93B"/>' +
      '<circle cx="12" cy="12" r="4.5" fill="#FFFBF0" stroke-width="1.5"/>' +
      '<path d="M12 7.5v9M7.5 12h9" stroke-width="1.5"/>',

    calm_street:
      '<circle cx="12" cy="12" r="4.8" fill="#FFCF48"/>' +
      '<path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',

    boss_inspector:
      '<circle cx="10.5" cy="10.5" r="5.5" fill="#74C2E5"/>' +
      '<path d="M14.7 14.7L20 20" stroke-width="2.8"/>' +
      '<circle cx="10.5" cy="10.5" r="2.2" fill="#FFFBF0" stroke-width="1.4"/>',

    boss_rush_hour: UI.fire,

    boss_big_orders:
      '<rect x="5" y="4" width="14" height="16.5" rx="2" fill="#74C2E5"/>' +
      '<path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 20.5v-4.2h4v4.2" fill="#FFCF48"/>',

    boss_picky_flavor:
      '<circle cx="12" cy="12" r="6.5" fill="#FFFBF0"/>' +
      '<circle cx="12" cy="12" r="3" fill="#B886DA" stroke-width="1.4"/>' +
      '<path d="M3.5 7v10M20.5 7v10"/>'
  };

  var BURST_POINTS = (function () {
    var pts = [];
    var spikes = 14;
    var cx = 70, cy = 36;
    for (var i = 0; i < spikes * 2; i += 1) {
      var ang = (i * Math.PI) / spikes - Math.PI / 2;
      var outer = i % 2 === 0;
      var rx = outer ? 66 : 51;
      var ry = outer ? 32 : 22;
      var x = (cx + Math.cos(ang) * rx).toFixed(1);
      var y = (cy + Math.sin(ang) * ry).toFixed(1);
      pts.push(x + ',' + y);
    }
    return pts.join(' ');
  }());

  function burstBg(fill, cls) {
    var f = fill || '#FFE93B';
    return (
      '<svg class="burst-bg' + (cls ? ' ' + cls : '') + '" viewBox="0 0 140 76" preserveAspectRatio="none" aria-hidden="true">' +
        '<polygon points="' + BURST_POINTS + '" fill="' + INK + '" transform="translate(0, 4)"/>' +
        '<polygon points="' + BURST_POINTS + '" fill="' + f + '" stroke="' + INK + '" stroke-width="3.6" stroke-linejoin="miter" vector-effect="non-scaling-stroke"/>' +
      '</svg>'
    );
  }

  global.TeaIcons = {
    UI_KEYS: Object.keys(UI),
    RELIC_KEYS: Object.keys(RELICS),
    EVENT_KEYS: Object.keys(EVENTS),
    svg: function (name, cls) {
      return wrap(UI[name] || UI.star, cls);
    },
    relic: function (id, cls) {
      return wrap(RELICS[id] || UI.star, cls);
    },
    event: function (id, cls) {
      return wrap(EVENTS[id] || UI.fire, cls);
    },
    burstBg: burstBg
  };
}(window));
