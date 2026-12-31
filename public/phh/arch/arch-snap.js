// Hút dính khi xếp đồ (Doanh Tạo Kiến Trúc). Hàm thuần, không đụng tới DOM:
// nhận danh sách khối đã đặt + khối sắp đặt, trả về vị trí nên đặt.
//  - Tường / cổng / rào (khối dài): nối đầu thẳng hàng, bẻ góc chữ L / chữ T, hoặc tựa đầu vào
//    công trình. Hướng do người chơi chọn (phím R), không tự xoay.
//  - Khối khác: mặt nào áp được từ 2 ô trở lên thì trượt 1 ô cho khít.
//  - Trỏ vào chỗ đã có đồ: trượt ra ô trống gần nhất còn chạm vào đồ bên cạnh.
(function (root) {
  var RADIUS = 2;
  var STEP_COST = 1.5;

  function fp(piece, flipped) {
    return flipped ? { w: piece.h, h: piece.w } : { w: piece.w, h: piece.h };
  }

  function resolveSnap(input) {
    var n = input.gridSize;
    var piece = input.piece;
    var occ = new Map();
    for (var i = 0; i < input.items.length; i++) {
      var it = input.items[i];
      if (it.uid === input.ignoreUid) continue;
      for (var dx = 0; dx < it.w; dx++) {
        for (var dy = 0; dy < it.h; dy++) occ.set((it.x + dx) + ',' + (it.y + dy), it);
      }
    }

    function fits(x, y, f) {
      if (x < 0 || y < 0 || x + f.w > n || y + f.h > n) return false;
      for (var dx = 0; dx < f.w; dx++) {
        for (var dy = 0; dy < f.h; dy++) if (occ.has((x + dx) + ',' + (y + dy))) return false;
      }
      return true;
    }

    // Điểm dính của một vị trí: càng cao càng "khít".
    function links(x, y, f) {
      var score = 0;
      var cells = [];
      var seen = new Set();
      function touch(cx, cy, value) {
        var o = occ.get(cx + ',' + cy);
        if (!o) return;
        var v = typeof value === 'function' ? value(o) : value;
        if (v <= 0) return;
        cells.push({ x: cx, y: cy });
        if (typeof value === 'function') {
          if (seen.has(o.uid)) return;
          seen.add(o.uid);
        }
        score += v;
      }
      if (piece.linear && f.w !== f.h) {
        var alongX = f.w > f.h;
        var endValue = function (o) {
          if (!o.linear || o.w === o.h) return 3;
          var oAlongX = o.w > o.h;
          if (oAlongX !== alongX) return 6;
          var sameLine = alongX ? (o.y === y && o.h === f.h) : (o.x === x && o.w === f.w);
          return sameLine ? 10 : 0;
        };
        // Tường vuông góc chạm đầu vào sườn khối này: góc chữ L / chữ T
        var sideValue = function (o) {
          return o.linear && o.w !== o.h && (o.w > o.h) !== alongX ? 6 : 0;
        };
        var len = alongX ? f.w : f.h;
        for (var s = 0; s < len; s++) {
          if (alongX) { touch(x + s, y - 1, sideValue); touch(x + s, y + f.h, sideValue); }
          else { touch(x - 1, y + s, sideValue); touch(x + f.w, y + s, sideValue); }
        }
        var side = alongX ? f.h : f.w;
        for (var j = 0; j < side; j++) {
          if (alongX) { touch(x - 1, y + j, endValue); touch(x + f.w, y + j, endValue); }
          else { touch(x + j, y - 1, endValue); touch(x + j, y + f.h, endValue); }
        }
      } else {
        for (var a = 0; a < f.w; a++) { touch(x + a, y - 1, 1); touch(x + a, y + f.h, 1); }
        for (var b = 0; b < f.h; b++) { touch(x - 1, y + b, 1); touch(x + f.w, y + b, 1); }
      }
      return { score: score, cells: cells };
    }

    function best(flipped) {
      var f = fp(piece, flipped);
      var top = null;
      for (var dx = -RADIUS; dx <= RADIUS; dx++) {
        for (var dy = -RADIUS; dy <= RADIUS; dy++) {
          var x = input.x + dx, y = input.y + dy;
          if (!fits(x, y, f)) continue;
          var l = links(x, y, f);
          var dist = Math.abs(dx) + Math.abs(dy);
          var total = l.score - dist * STEP_COST;
          var isBase = dist === 0;
          if (!top || total > top.total || (total === top.total && dist < top.dist)) {
            top = { x: x, y: y, flipped: flipped, total: total, dist: dist, links: l.cells, score: l.score, isBase: isBase };
          }
        }
      }
      return top;
    }

    var baseF = fp(piece, input.flipped);
    var baseOk = fits(input.x, input.y, baseF);
    var plain = { x: input.x, y: input.y, flipped: input.flipped, ok: baseOk, snapped: false, links: baseOk ? links(input.x, input.y, baseF).cells : [] };
    if (input.enabled === false) return plain;

    var pick = best(input.flipped);
    // Chỉ rời vị trí con trỏ khi chỗ mới thật sự dính vào thứ gì đó.
    if (pick && !pick.isBase && pick.score <= 0) pick = null;
    if (pick && !pick.isBase && baseOk && pick.total <= links(input.x, input.y, baseF).score) pick = null;
    if (pick && pick.isBase && pick.score <= 0) pick = null;

    if (!pick) return plain;
    return { x: pick.x, y: pick.y, flipped: pick.flipped, ok: true, snapped: !pick.isBase, links: pick.links };
  }

  root.PHH_ARCH_SNAP = { resolveSnap: resolveSnap };
})(typeof window !== 'undefined' ? window : globalThis);
