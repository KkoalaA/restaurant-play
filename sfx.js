(function (global) {
  'use strict';

  var STORAGE_KEY = 'tea-pwa-sfx';
  var ctx = null;
  var enabled = true;
  try {
    var saved = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
    if (saved === '0') enabled = false;
  } catch (e) {
    enabled = true;
  }

  function ensureCtx() {
    if (!enabled) return null;
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      try { ctx = new AC(); } catch (e) { return null; }
    }
    if (ctx.state === 'suspended') {
      try { ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  function tone(freq, delay, duration, peak, type, endFreq) {
    var c = ensureCtx();
    if (!c) return;
    try {
      var t0 = c.currentTime + (delay || 0);
      var osc = c.createOscillator();
      var gain = c.createGain();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(peak || 0.08, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.03);
    } catch (e) {}
  }

  var api = {
    isMuted: function () { return !enabled; },
    unlock: function () { ensureCtx(); },
    toggleMute: function () {
      enabled = !enabled;
      try { global.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0'); } catch (e) {}
      if (enabled) api.playClick();
      return !enabled;
    },
    playClick: function () {
      tone(520, 0, 0.055, 0.05, 'triangle', 640);
    },
    playBuy: function () {
      tone(523.25, 0, 0.08, 0.075, 'triangle');
      tone(783.99, 0.055, 0.12, 0.07, 'sine');
    },
    playRefresh: function () {
      tone(380, 0, 0.07, 0.055, 'square', 680);
      tone(560, 0.05, 0.09, 0.045, 'triangle', 820);
    },
    playCup: function () {
      tone(660, 0, 0.06, 0.045, 'sine', 880);
    },
    playCharge: function () {
      tone(740, 0, 0.07, 0.038, 'triangle', 1100);
    },
    playHaste: function () {
      tone(587.33, 0, 0.09, 0.04, 'sawtooth', 987.77);
    },
    playOrder: function (quality, crit) {
      if (crit) {
        tone(523.25, 0, 0.09, 0.08, 'triangle');
        tone(783.99, 0.05, 0.1, 0.08, 'triangle');
        tone(1046.5, 0.1, 0.16, 0.09, 'sine');
        tone(1318.5, 0.15, 0.22, 0.07, 'sine');
        return;
      }
      if (quality === 'perfect') {
        tone(659.25, 0, 0.09, 0.07, 'triangle');
        tone(880, 0.055, 0.11, 0.07, 'triangle');
        tone(1174.66, 0.11, 0.18, 0.065, 'sine');
      } else if (quality === 'satisfied') {
        tone(587.33, 0, 0.08, 0.06, 'triangle');
        tone(880, 0.05, 0.13, 0.06, 'sine');
      } else {
        tone(523.25, 0, 0.09, 0.055, 'sine');
      }
    },
    playUpgrade: function () {
      tone(440, 0, 0.09, 0.075, 'triangle');
      tone(554.37, 0.07, 0.09, 0.075, 'triangle');
      tone(659.25, 0.14, 0.12, 0.08, 'triangle');
      tone(880, 0.22, 0.28, 0.085, 'sine');
    },
    playRelic: function () {
      tone(392, 0, 0.1, 0.08, 'triangle');
      tone(523.25, 0.07, 0.1, 0.08, 'triangle');
      tone(659.25, 0.14, 0.1, 0.085, 'triangle');
      tone(783.99, 0.21, 0.12, 0.09, 'sine');
      tone(1046.5, 0.28, 0.34, 0.09, 'sine');
    },
    playRentPaid: function () {
      tone(523.25, 0, 0.09, 0.075, 'triangle');
      tone(659.25, 0.08, 0.1, 0.075, 'triangle');
      tone(783.99, 0.16, 0.18, 0.08, 'sine');
    },
    playFail: function () {
      tone(330, 0, 0.18, 0.07, 'sawtooth', 260);
      tone(240, 0.16, 0.3, 0.07, 'triangle', 150);
    }
  };

  global.TeaSfx = api;
}(typeof window !== 'undefined' ? window : globalThis));
