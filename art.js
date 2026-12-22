/* Talking Cells — generated specimen illustrations (canvas).
   You never need to edit this file. */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function makeNoise(r) {
    var p = new Float32Array(65536);
    for (var i = 0; i < 65536; i++) p[i] = r();
    return function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      var g = function (a, b) { return p[((b & 255) << 8) | (a & 255)]; };
      var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
      return (g(xi, yi) * (1 - u) + g(xi + 1, yi) * u) * (1 - v) + (g(xi, yi + 1) * (1 - u) + g(xi + 1, yi + 1) * u) * v;
    };
  }
  function ground(c, w, h) {
    c.globalCompositeOperation = 'source-over';
    c.shadowBlur = 0;
    var g = c.createRadialGradient(w * .5, h * .45, 0, w * .5, h * .5, Math.max(w, h) * .8);
    g.addColorStop(0, '#0e1d15'); g.addColorStop(1, '#030705');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  function dust(c, w, h, r, n) {
    var sz = Math.max(1, w / 560);
    for (var i = 0; i < n; i++) {
      c.fillStyle = 'hsla(' + (120 + r() * 40) + ',40%,80%,' + (.05 + r() * .25) + ')';
      c.fillRect(r() * w, r() * h, sz, sz);
    }
  }
  function vignette(c, w, h) {
    c.globalCompositeOperation = 'source-over'; c.shadowBlur = 0;
    var g = c.createRadialGradient(w / 2, h / 2, Math.min(w, h) * .25, w / 2, h / 2, Math.max(w, h) * .75);
    g.addColorStop(0, 'rgba(3,7,5,0)'); g.addColorStop(1, 'rgba(3,7,5,.7)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  function glowDot(c, x, y, rad, hue, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, 'hsla(' + hue + ',55%,82%,' + a + ')');
    g.addColorStop(.4, 'hsla(' + hue + ',50%,55%,' + (a * .35) + ')');
    g.addColorStop(1, 'hsla(' + hue + ',50%,40%,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, rad, 0, 6.2832); c.fill();
  }

  var ART = {
    neuro: function (c, w, h, s) {
      var r = rng(s * 101 + 7), S0 = Math.min(w, h), soma = [];
      ground(c, w, h); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      var N = Math.max(3, Math.round(w * h / (S0 * S0) * 3.4));
      for (var n = 0; n < N; n++) {
        (function () {
          var x = w * (.12 + .76 * r()), y = h * (.12 + .76 * r()), hue = 128 + r() * 38;
          var base = S0 * (.11 + .07 * r()), arms = 4 + Math.floor(r() * 4);
          var br = function (x0, y0, a, len, wd, d) {
            if (d <= 0 || len < S0 * .012) return;
            var bend = (r() - .5) * .9, ex = x0 + Math.cos(a) * len, ey = y0 + Math.sin(a) * len;
            var cx = x0 + Math.cos(a + bend) * len * .5, cy = y0 + Math.sin(a + bend) * len * .5;
            c.strokeStyle = 'hsla(' + hue + ',45%,' + (55 + d * 4) + '%,' + (.12 + d * .05) + ')';
            c.lineWidth = Math.max(.6, wd);
            c.shadowColor = 'hsla(' + hue + ',70%,60%,.5)'; c.shadowBlur = 6;
            c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke();
            if (d === 1) { c.shadowBlur = 0; glowDot(c, ex, ey, Math.max(2, wd * 4), hue, .5); }
            var k = 2 + (r() < .35 ? 1 : 0);
            for (var i = 0; i < k; i++) br(ex, ey, a + (i - (k - 1) / 2) * (.55 + r() * .5) + (r() - .5) * .3, len * (.68 + r() * .12), wd * .72, d - 1);
          };
          for (var k = 0; k < arms; k++) br(x, y, k / arms * 6.283 + r(), base, S0 * .007, 5);
          c.shadowBlur = 0;
          glowDot(c, x, y, S0 * (.045 + .02 * r()), hue, .95);
          soma.push({ x: x, y: y, hue: hue });
        })();
      }
      c.shadowBlur = 0; c.lineWidth = Math.max(.6, S0 * .0025);
      for (var i = 0; i < soma.length - 1; i++) {
        var a = soma[i], b = soma[i + 1];
        c.strokeStyle = 'hsla(' + a.hue + ',40%,70%,.18)';
        c.beginPath(); c.moveTo(a.x, a.y);
        c.bezierCurveTo(a.x + (r() - .5) * w * .5, a.y + (r() - .5) * h * .5, b.x + (r() - .5) * w * .5, b.y + (r() - .5) * h * .5, b.x, b.y);
        c.stroke();
      }
      dust(c, w, h, r, 220); vignette(c, w, h);
    },

    dna: function (c, w, h, s) {
      var r = rng(s * 37 + 3), S0 = Math.min(w, h);
      ground(c, w, h); c.globalCompositeOperation = 'lighter';
      for (var i = 0; i < 14; i++) glowDot(c, r() * w, r() * h, S0 * (.04 + .09 * r()), 125 + r() * 30, .08 + r() * .08);
      var ang = -.55 + (r() - .5) * .25, cx = w / 2, cy = h / 2, L = Math.hypot(w, h) * 1.15;
      var ux = Math.cos(ang), uy = Math.sin(ang), px = -uy, py = ux;
      var N = Math.floor(L / (S0 * .012)), amp = S0 * .13, turns = L / (S0 * .6), pts = [];
      for (var k = 0; k <= N; k++) {
        var t = k / N, d = (t - .5) * L, ph = t * turns * 6.2832;
        var ox = cx + ux * d, oy = cy + uy * d, sn = Math.sin(ph), cs = Math.cos(ph);
        pts.push({ x1: ox + px * amp * sn, y1: oy + py * amp * sn, z1: cs, x2: ox - px * amp * sn, y2: oy - py * amp * sn, z2: -cs });
      }
      c.lineCap = 'round';
      for (var j = 0; j < pts.length; j += 3) {
        var p = pts[j], g = c.createLinearGradient(p.x1, p.y1, p.x2, p.y2);
        g.addColorStop(0, 'hsla(' + (140 - p.z1 * 12) + ',40%,' + (50 + p.z1 * 18) + '%,.28)');
        g.addColorStop(1, 'hsla(' + (140 + p.z1 * 12) + ',40%,' + (50 - p.z1 * 18) + '%,.28)');
        c.strokeStyle = g; c.lineWidth = Math.max(1, S0 * .004);
        c.beginPath(); c.moveTo(p.x1, p.y1); c.lineTo(p.x2, p.y2); c.stroke();
      }
      [1, 2].forEach(function (st) {
        c.beginPath();
        for (var m = 0; m < pts.length; m++) { var q = pts[m]; c[m ? 'lineTo' : 'moveTo'](q['x' + st], q['y' + st]); }
        c.strokeStyle = 'hsla(140,35%,62%,.22)'; c.lineWidth = Math.max(1, S0 * .005); c.stroke();
      });
      var sp = [];
      pts.forEach(function (q) { sp.push({ x: q.x1, y: q.y1, z: q.z1 }); sp.push({ x: q.x2, y: q.y2, z: q.z2 }); });
      sp.sort(function (a, b) { return a.z - b.z; });
      sp.forEach(function (q) {
        var t = (q.z + 1) / 2, rad = S0 * .0125 * (.65 + .8 * t);
        var g = c.createRadialGradient(q.x - rad * .3, q.y - rad * .3, 0, q.x, q.y, rad * 1.7);
        g.addColorStop(0, 'hsla(' + (100 + 30 * (1 - t)) + ',' + (30 + 15 * (1 - t)) + '%,' + (62 + 26 * t) + '%,' + (.35 + .6 * t) + ')');
        g.addColorStop(.55, 'hsla(140,40%,45%,' + (.18 + .3 * t) + ')');
        g.addColorStop(1, 'hsla(140,40%,35%,0)');
        c.fillStyle = g; c.beginPath(); c.arc(q.x, q.y, rad * 1.7, 0, 6.2832); c.fill();
      });
      dust(c, w, h, r, 160); vignette(c, w, h);
    },

    cells: function (c, w, h, s) {
      var r = rng(s * 53 + 11), S0 = Math.min(w, h);
      ground(c, w, h); c.globalCompositeOperation = 'lighter';
      var n = Math.round(w * h / (S0 * S0) * 34) + 18, P = [];
      for (var i = 0; i < n; i++) P.push({ x: r() * w, y: r() * h, r: S0 * (.05 + .05 * r()) });
      for (var it = 0; it < 22; it++) for (var a = 0; a < n; a++) for (var b = a + 1; b < n; b++) {
        var A = P[a], B = P[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1, m = (A.r + B.r) * .86;
        if (d < m) { var f = (m - d) / 2 / d; A.x -= dx * f; A.y -= dy * f; B.x += dx * f; B.y += dy * f; }
      }
      P.forEach(function (p) {
        var hue = 125 + r() * 45, pts = 28, ph = r() * 6;
        c.beginPath();
        for (var k = 0; k <= pts; k++) {
          var t = k / pts * 6.2832, rr = p.r * (.93 + .06 * Math.sin(t * 3 + ph) + .03 * Math.sin(t * 7 + ph * 2));
          c[k ? 'lineTo' : 'moveTo'](p.x + Math.cos(t) * rr, p.y + Math.sin(t) * rr);
        }
        var g = c.createRadialGradient(p.x, p.y, p.r * .2, p.x, p.y, p.r);
        g.addColorStop(0, 'hsla(' + hue + ',40%,50%,.03)'); g.addColorStop(1, 'hsla(' + hue + ',45%,60%,.2)');
        c.fillStyle = g; c.fill();
        c.strokeStyle = 'hsla(' + hue + ',45%,68%,.36)'; c.lineWidth = Math.max(1, S0 * .003); c.stroke();
        var nx = p.x + (r() - .5) * p.r * .3, ny = p.y + (r() - .5) * p.r * .3, nr = p.r * (.34 + .12 * r());
        glowDot(c, nx, ny, nr * 1.5, hue + 15, .5);
        for (var q = 0; q < 26; q++) {
          var aa = r() * 6.2832, dd = Math.sqrt(r()) * nr;
          c.fillStyle = 'hsla(' + (hue + 20) + ',50%,85%,' + (.25 + r() * .4) + ')';
          c.fillRect(nx + Math.cos(aa) * dd, ny + Math.sin(aa) * dd, Math.max(1, S0 * .004), Math.max(1, S0 * .004));
        }
        glowDot(c, nx + nr * .2, ny - nr * .1, nr * .35, hue + 25, .8);
      });
      dust(c, w, h, r, 120); vignette(c, w, h);
    },

    micro: function (c, w, h, s) {
      var r = rng(s * 71 + 5), S0 = Math.min(w, h);
      ground(c, w, h); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      var rods = Math.round(w * h / (S0 * S0) * 34) + 22, i;
      for (i = 0; i < rods; i++) {
        var z = r(), x = r() * w, y = r() * h, len = S0 * (.05 + .06 * r()) * (.7 + .5 * z), rw = len * .17, a = r() * 6.2832, hue = 118 + r() * 50;
        c.save(); c.translate(x, y); c.rotate(a);
        c.shadowColor = 'hsla(' + hue + ',70%,60%,' + (.3 + .4 * z) + ')'; c.shadowBlur = 3 + (1 - z) * S0 * .035;
        c.beginPath(); c.arc(-len / 2 + rw, 0, rw, Math.PI / 2, Math.PI * 1.5); c.arc(len / 2 - rw, 0, rw, -Math.PI / 2, Math.PI / 2); c.closePath();
        c.fillStyle = 'hsla(' + hue + ',40%,55%,' + (.08 + .18 * z) + ')'; c.fill();
        c.strokeStyle = 'hsla(' + hue + ',50%,76%,' + (.2 + .55 * z) + ')'; c.lineWidth = Math.max(1, rw * .22); c.stroke();
        c.shadowBlur = 0;
        for (var g = 0; g < 4; g++) { c.fillStyle = 'hsla(' + hue + ',60%,88%,' + (.2 + .4 * z) + ')'; c.beginPath(); c.arc((r() - .5) * len * .6, (r() - .5) * rw, Math.max(.8, rw * .18), 0, 6.2832); c.fill(); }
        if (z > .55 && r() < .35) {
          c.strokeStyle = 'hsla(' + hue + ',50%,80%,.35)'; c.lineWidth = Math.max(.7, rw * .1);
          c.beginPath(); c.moveTo(len / 2, 0);
          for (var f = 1; f <= 20; f++) c.lineTo(len / 2 + f * S0 * .006, Math.sin(f * .7) * rw * .9);
          c.stroke();
        }
        c.restore();
      }
      for (i = 0; i < 6; i++) {
        var sx = r() * w, sy = r() * h, dir = r() * 6.2832, rr = S0 * (.012 + .008 * r()), cnt = 8 + Math.floor(r() * 7), hu = 125 + r() * 30;
        for (var k = 0; k < cnt; k++) {
          dir += (r() - .5) * .35; sx += Math.cos(dir) * rr * 1.7; sy += Math.sin(dir) * rr * 1.7;
          c.shadowColor = 'hsla(' + hu + ',70%,60%,.5)'; c.shadowBlur = 6;
          c.strokeStyle = 'hsla(' + hu + ',50%,78%,.55)'; c.fillStyle = 'hsla(' + hu + ',40%,55%,.14)'; c.lineWidth = Math.max(1, rr * .22);
          c.beginPath(); c.arc(sx, sy, rr, 0, 6.2832); c.fill(); c.stroke();
        }
      }
      c.shadowBlur = 0; dust(c, w, h, r, 200); vignette(c, w, h);
    },

    vessels: function (c, w, h, s) {
      var r = rng(s * 29 + 13), S0 = Math.min(w, h);
      ground(c, w, h); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      var tree = function (x, y, a, len, wd, d, hue) {
        if (d <= 0 || len < 3) return;
        var ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len, bend = (r() - .5) * .25;
        var cx = x + Math.cos(a + bend) * len * .5, cy = y + Math.sin(a + bend) * len * .5;
        c.strokeStyle = 'hsla(' + hue + ',32%,' + (58 + d * 3) + '%,' + (.16 + d * .045) + ')';
        c.lineWidth = Math.max(.7, wd); c.shadowColor = 'hsla(' + hue + ',60%,60%,.45)'; c.shadowBlur = 5;
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(cx, cy, ex, ey); c.stroke();
        if (d === 1) {
          c.shadowBlur = 0;
          for (var q = 0; q < 5; q++) glowDot(c, ex + (r() - .5) * S0 * .02, ey + (r() - .5) * S0 * .02, S0 * .008 + r() * S0 * .006, hue + 10, .5);
          return;
        }
        var sp = .3 + r() * .35;
        tree(ex, ey, a - sp, len * (.72 + r() * .08), wd * .72, d - 1, hue);
        tree(ex, ey, a + sp * (.8 + r() * .4), len * (.72 + r() * .08), wd * .72, d - 1, hue);
      };
      var tx = w / 2, ty0 = h * .98, ty1 = h * .66;
      c.strokeStyle = 'hsla(95,30%,78%,.5)'; c.lineWidth = S0 * .018; c.shadowColor = 'hsla(120,60%,60%,.5)'; c.shadowBlur = 8;
      c.beginPath(); c.moveTo(tx, ty0); c.lineTo(tx, ty1); c.stroke();
      tree(tx, ty1, -Math.PI / 2 - .75, S0 * .26, S0 * .014, 9, 130);
      tree(tx, ty1, -Math.PI / 2 + .75, S0 * .26, S0 * .014, 9, 118);
      c.shadowBlur = 0; dust(c, w, h, r, 150); vignette(c, w, h);
    },

    tree: function (c, w, h, s) {
      var r = rng(s * 83 + 1), S0 = Math.min(w, h), cx = w / 2, cy = h / 2, R = S0 * .46;
      ground(c, w, h); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      var labels = ['375 Ma', '250 Ma', '125 Ma', 'today'];
      c.font = Math.max(9, S0 * .022) + 'px "DM Mono", monospace'; c.textAlign = 'left';
      for (var k = 1; k <= 4; k++) {
        c.strokeStyle = 'hsla(130,25%,60%,.12)'; c.lineWidth = 1;
        c.beginPath(); c.arc(cx, cy, R * k / 4, 0, 6.2832); c.stroke();
        c.fillStyle = 'hsla(120,20%,75%,.5)';
        c.fillText(labels[k - 1], cx + Math.cos(-.78) * R * k / 4 + 4, cy + Math.sin(-.78) * R * k / 4 - 4);
      }
      var maxD = 7;
      var grow = function (a0, a1, r0, d, hue) {
        var am = (a0 + a1) / 2, last = d >= maxD, r1 = last ? R : r0 + (R - r0) * (.22 + r() * .3);
        c.strokeStyle = 'hsla(' + hue + ',40%,' + (62 + (maxD - d) * 2) + '%,' + (.3 + (maxD - d) * .06) + ')';
        c.lineWidth = Math.max(.8, S0 * .005 * (1 - d / (maxD + 2)) + .4);
        c.shadowColor = 'hsla(' + hue + ',60%,60%,.4)'; c.shadowBlur = 4;
        c.beginPath(); c.moveTo(cx + Math.cos(am) * r0, cy + Math.sin(am) * r0); c.lineTo(cx + Math.cos(am) * r1, cy + Math.sin(am) * r1); c.stroke();
        if (last) { c.shadowBlur = 0; glowDot(c, cx + Math.cos(am) * r1, cy + Math.sin(am) * r1, S0 * .014, hue, .75); return; }
        var kids = d < 2 ? 2 : (r() < .3 ? 3 : 2), wts = [], tot = 0, i;
        for (i = 0; i < kids; i++) { var wv = .5 + r(); wts.push(wv); tot += wv; }
        var cur = a0;
        for (i = 0; i < kids; i++) {
          var span = (a1 - a0) * wts[i] / tot, b0 = cur, b1 = cur + span, bm = (b0 + b1) / 2; cur = b1;
          c.beginPath(); c.arc(cx, cy, r1, Math.min(am, bm), Math.max(am, bm)); c.stroke();
          grow(b0, b1, r1, d + 1, hue + (r() - .5) * 10);
        }
      };
      grow(-Math.PI, Math.PI, 0, 0, 135);
      c.shadowBlur = 0; dust(c, w, h, r, 140); vignette(c, w, h);
    },

    flow: function (c, w, h, s) {
      var r = rng(s * 59 + 17), S0 = Math.min(w, h), nz = makeNoise(r);
      ground(c, w, h); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      var N = Math.round(w * h / 520), cx = w * (.4 + .2 * r()), cy = h * (.4 + .2 * r()), k = 3.2 / S0;
      for (var i = 0; i < N; i++) {
        var x = r() * w, y = r() * h, hue = r() < .12 ? 85 : 120 + r() * 40;
        c.strokeStyle = 'hsla(' + hue + ',' + (r() < .12 ? 25 : 40) + '%,' + (60 + r() * 20) + '%,' + (.07 + r() * .2) + ')';
        c.lineWidth = Math.max(.6, S0 * (.0012 + r() * .0016));
        c.beginPath(); c.moveTo(x, y);
        var steps = 50 + Math.floor(r() * 70), st = S0 * .005;
        for (var j = 0; j < steps; j++) {
          var ang = nz(x * k, y * k) * 6.2832 * 1.3, dx = x - cx, dy = y - cy, dd = Math.hypot(dx, dy);
          var mix = Math.exp(-Math.pow(dd / (S0 * .42), 2)), va = Math.atan2(dy, dx) + Math.PI / 2;
          var vx = Math.cos(ang) * (1 - mix) + Math.cos(va) * mix, vy = Math.sin(ang) * (1 - mix) + Math.sin(va) * mix;
          x += vx * st; y += vy * st; c.lineTo(x, y);
          if (x < -20 || y < -20 || x > w + 20 || y > h + 20) break;
        }
        c.stroke();
      }
      glowDot(c, cx, cy, S0 * .09, 130, .35);
      dust(c, w, h, r, 120); vignette(c, w, h);
    },

    waves: function (c, w, h, s) {
      var r = rng(s * 43 + 9), S0 = Math.min(w, h), nz = makeNoise(r), rows = 28;
      ground(c, w, h);
      for (var row = 0; row < rows; row++) {
        var t = row / (rows - 1), y0 = h * .16 + t * h * .74, f = 1.6 + t * 9, amp = S0 * (.2 - t * .1);
        var ph = r() * 10, pts = [];
        c.beginPath();
        for (var x = -4; x <= w + 4; x += Math.max(2, w / 220)) {
          var u = x / w, env = Math.exp(-Math.pow((u - (.5 + (r() - .5) * 0)) / .26, 2)) * (.55 + .8 * nz(row * .6, u * 4));
          var v = Math.sin(u * f * 6.2832 + ph) * .6 + Math.sin(u * f * 2.3 * 6.2832 + ph * 1.7) * .3 + (nz(u * 30 + row, row) - .5) * .4;
          var y = y0 - env * amp * v;
          pts.push([x, y]);
        }
        c.moveTo(pts[0][0], pts[0][1]);
        for (var q = 1; q < pts.length; q++) c.lineTo(pts[q][0], pts[q][1]);
        c.lineTo(w + 4, h + 10); c.lineTo(-4, h + 10); c.closePath();
        c.fillStyle = '#050a07'; c.fill();
        c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
        for (var m = 1; m < pts.length; m++) c.lineTo(pts[m][0], pts[m][1]);
        c.strokeStyle = 'hsla(' + (118 + t * 30) + ',' + (25 + t * 12) + '%,' + (45 + t * 38) + '%,' + (.55 + t * .4) + ')';
        c.lineWidth = Math.max(1, S0 * .004); c.stroke();
      }
      dust(c, w, h, r, 100); vignette(c, w, h);
    }
  };
  ART.bloom = function (c, w, h, s) {
    var r = rng(s * 19 + 2), S0 = Math.min(w, h), cx = w / 2, cy = h * .52;
    ground(c, w, h); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
    var layers = 5, hue = 118 + r() * 25, i, k;
    for (i = 0; i < layers; i++) {
      var n = 9 + i * 3, R = S0 * (.12 + i * .075), rot = r() * 6.2832, wid = .21 - i * .018;
      for (k = 0; k < n; k++) {
        var a = rot + k / n * 6.2832, tipx = cx + Math.cos(a) * R * 1.55, tipy = cy + Math.sin(a) * R * 1.55;
        var lx = cx + Math.cos(a - wid) * R * .75, ly = cy + Math.sin(a - wid) * R * .75, rx = cx + Math.cos(a + wid) * R * .75, ry = cy + Math.sin(a + wid) * R * .75;
        c.beginPath(); c.moveTo(cx + Math.cos(a) * R * .12, cy + Math.sin(a) * R * .12);
        c.quadraticCurveTo(lx, ly, tipx, tipy); c.quadraticCurveTo(rx, ry, cx + Math.cos(a) * R * .12, cy + Math.sin(a) * R * .12);
        var g = c.createRadialGradient(cx, cy, R * .1, cx, cy, R * 1.55);
        g.addColorStop(0, 'hsla(' + (hue + 25) + ',35%,70%,.04)'); g.addColorStop(1, 'hsla(' + (hue + i * 4) + ',45%,66%,' + (.13 + i * .015) + ')');
        c.fillStyle = g; c.fill();
        c.strokeStyle = 'hsla(' + (hue + i * 4) + ',45%,78%,' + (.22 + i * .03) + ')'; c.lineWidth = Math.max(.8, S0 * .0025); c.stroke();
        c.beginPath(); c.moveTo(cx + Math.cos(a) * R * .15, cy + Math.sin(a) * R * .15); c.lineTo(tipx * .97 + cx * .03, tipy * .97 + cy * .03);
        c.strokeStyle = 'hsla(' + (hue + 15) + ',40%,80%,.12)'; c.lineWidth = 1; c.stroke();
      }
    }
    for (i = 0; i < 260; i++) {
      var ang = i * 2.39996, rr = Math.sqrt(i) * S0 * .0105;
      glowDot(c, cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, S0 * .008, 85 + (i % 7) * 4, .6);
    }
    c.strokeStyle = 'hsla(110,30%,60%,.3)'; c.lineWidth = S0 * .008; c.beginPath(); c.moveTo(cx, cy + S0 * .2); c.bezierCurveTo(cx + S0 * .03, h * .8, cx - S0 * .04, h * .9, cx, h * 1.02); c.stroke();
    dust(c, w, h, r, 160); vignette(c, w, h);
  };
  var UNIT = { bloom: '1 cm', neuro: '50 µm', dna: '2 nm', cells: '20 µm', micro: '5 µm', vessels: '2 cm', tree: '125 Ma', flow: '', waves: '1 s' };

  /* art(item, extraClass, ratio, withScale) -> HTML */
  function art(o, cls, ratio, scale) {
    var st = ratio ? ' style="aspect-ratio:' + ratio + '"' : '';
    var kind = ART[o.art] ? o.art : 'neuro';
    if (o.image) return '<div class="art ' + (cls || '') + '"' + st + '><img src="' + esc(o.image) + '" alt="' + esc(o.title || o.name || '') + '" loading="lazy"></div>';
    var sc = scale && UNIT[kind] ? '<span class="scale"><i></i>' + UNIT[kind] + '</span>' : '';
    return '<div class="art ' + (cls || '') + '"' + st + ' data-kind="' + kind + '" data-seed="' + (+o.seed || 1) + '"><canvas role="img" aria-label="Generated illustration"></canvas>' + sc + '</div>';
  }
  function hydrateArt() {
    $$('.art[data-kind]').forEach(function (el) {
      var cv = el.querySelector('canvas'); if (!cv) return;
      var cw = el.clientWidth, ch = el.clientHeight; if (!cw || !ch) return;
      var key = el.dataset.kind + el.dataset.seed + Math.round(cw / 24) + 'x' + Math.round(ch / 24);
      if (el.dataset.done === key) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.round(cw * dpr), H = Math.round(ch * dpr);
      if (W > 1100) { H = Math.round(H * 1100 / W); W = 1100; }
      cv.width = W; cv.height = H;
      try { ART[el.dataset.kind](cv.getContext('2d'), W, H, +el.dataset.seed || 1); } catch (e) { console.error(e); }
      el.dataset.done = key;
    });
  }

  window.DEArt = { art: art, hydrateArt: hydrateArt, ART: ART };
})();
