(function (global) {
  'use strict';

  var catalog = global.MINITOOL_CATALOG;
  var Game = global.MinitoolGame.Game;
  var Relics = global.MinitoolRelics;
  var Events = global.MinitoolEvents;
  var SAVE_KEY = 'street-tea-pwa-v1';

  var liveGame = null;

  function buildView(game) {
    return game.view();
  }

  function loadRaw() {
    var local = global.localStorage;
    if (!local) return null;
    return local.getItem(SAVE_KEY);
  }

  function save(gameOrState) {
    try {
      var local = global.localStorage;
      if (!local) return false;
      var g = liveGame || (gameOrState && gameOrState._save ? Game.fromJSON(catalog, gameOrState._save) : null);
      if (!g) return false;
      local.setItem(SAVE_KEY, JSON.stringify(g.toJSON()));
      return true;
    } catch (e) {
      return false;
    }
  }

  function load() {
    return new Promise(function (resolve) {
      try {
        var raw = loadRaw();
        if (!raw) {
          liveGame = new Game(catalog);
          save(liveGame);
          resolve(buildView(liveGame));
          return;
        }
        var parsed = JSON.parse(raw);
        liveGame = Game.fromJSON(catalog, parsed);
        resolve(buildView(liveGame));
      } catch (e) {
        // Older schema or corrupted save: start cleanly on a fresh run.
        liveGame = new Game(catalog);
        save(liveGame);
        resolve(buildView(liveGame));
      }
    });
  }

  function command(state, action, arg) {
    arg = arg || {};
    if (action === 'new') {
      liveGame = new Game(catalog);
      save(liveGame);
      return buildView(liveGame);
    }
    if (!liveGame) {
      liveGame = new Game(catalog);
    }
    if (action === 'buy' && arg.id && arg.slot === undefined) {
      arg.slot = liveGame.shop.indexOf(arg.id);
    }
    liveGame.command(action, arg);
    save(liveGame);
    return buildView(liveGame);
  }

  function tick(state, seconds) {
    if (!liveGame) return state;
    if (liveGame.phase !== 'business' || !(seconds > 0)) return buildView(liveGame);
    var prevPhase = liveGame.phase;
    liveGame.tick(seconds);
    if (liveGame.phase !== prevPhase) save(liveGame);
    return buildView(liveGame);
  }

  global.MiniGameCore = {
    catalog: catalog,
    relics: Relics ? Relics.LIST : [],
    events: Events ? { opening: Events.OPENING, daily: Events.DAILY, boss: Events.BOSS } : {},
    constants: global.MinitoolGame.constants,
    load: load,
    save: save,
    command: command,
    tick: tick,
    tickLive: tick
  };
}(typeof window !== 'undefined' ? window : globalThis));
