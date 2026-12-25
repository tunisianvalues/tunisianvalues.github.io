// ════════════════════════════════════════════════
// BOUSSOLE POLITIQUE — DARK OBSIDIAN LIQUID GLASS
// ════════════════════════════════════════════════
(function () {
  function mid(range) {
    return (range[0] + range[1]) / 2;
  }
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function isMobile() {
    return window.innerWidth < 640 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  }
  function safeColor(hex) {
    return window.tvAxisColor ? window.tvAxisColor(hex) : hex;
  }

  function pillTextColor(hex) {
    const rgb = hexToRgb(hex).split(",").map(Number);
    const luma = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
    return luma > 0.62 ? "#0b0d14" : "#ffffff";
  }

  function hexToRgb(hex) {
    let r = 0,
      g = 0,
      b = 0;
    hex = String(hex || "#94a3b8").replace("#", "");
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
      r = parseInt(hex.substring(0, 2), 16);
      g = parseInt(hex.substring(2, 4), 16);
      b = parseInt(hex.substring(4, 6), 16);
    }
    return `${r},${g},${b}`;
  }

  function resolveCollisions(items, minDist, ux, uy) {
    const userAvoidDist = minDist + 16;
    for (let it = 0; it < 300; it++) {
      let moved = false;
      for (let i = 0; i < items.length; i++) {
        const dxU = items[i].px - ux;
        const dyU = items[i].py - uy;
        const distU = Math.sqrt(dxU * dxU + dyU * dyU);
        if (distU < userAvoidDist && distU > 0.01) {
          const push = userAvoidDist - distU + 0.5;
          const nx = dxU / distU,
            ny = dyU / distU;
          items[i].px += nx * push;
          items[i].py += ny * push;
          moved = true;
        }
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i],
            b = items[j];
          const dx = b.px - a.px,
            dy = b.py - a.py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < minDist && dist > 0.01) {
            const push = (minDist - dist) / 2 + 0.5;
            const nx = dx / dist,
              ny = dy / dist;
            a.px -= nx * push;
            a.py -= ny * push;
            b.px += nx * push;
            b.py += ny * push;
            moved = true;
          }
        }
      }
      if (!moved) break;
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawPill(ctx, text, x, y, bgCol, fgCol, mobile, borderCol) {
    ctx.save();
    const fontSize = mobile ? 9 : 11;
    ctx.font = `600 ${fontSize}px Poppins, system-ui, sans-serif`;
    const metrics = ctx.measureText(text);
    const w = metrics.width + (mobile ? 18 : 24);
    const h = mobile ? 21 : 25;

    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = bgCol;
    roundRect(ctx, x - w / 2, y - h / 2, w, h, h / 2);
    ctx.fill();
    if (borderCol) {
      ctx.shadowBlur = 0;
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = fgCol;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillText(text, x, y + 0.5);
    ctx.restore();
  }

  function getTooltip(wrapperId, ttId) {
    const id = ttId || "compass-tooltip";
    let tt = document.getElementById(id);
    if (!tt) {
      tt = document.createElement("div");
      tt.id = id;
      tt.style.cssText =
        "position:absolute;z-index:50;pointer-events:none;transition:opacity 0.16s ease;background:rgba(22,26,40,0.96);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.16);color:#f8fafc;border-radius:9999px;box-shadow:0 12px 28px rgba(0,0,0,0.65);padding:6px 14px;font-family:Poppins,sans-serif;font-size:12px;font-weight:600;white-space:nowrap;opacity:0;transform:translate(-50%,-100%);margin-top:-12px;";
      const wrapper = document.getElementById(wrapperId || "compass-wrapper");
      if (wrapper) {
        wrapper.style.position = "relative";
        wrapper.appendChild(tt);
      }
    }
    return tt;
  }

  window.drawCompassOnCanvas = function (canvas, displayW, displayH, dpr, opts) {
    opts = opts || {};
    const mobile = isMobile() || displayW < 400;
    dpr = dpr || window.devicePixelRatio || 2;

    canvas.width = displayW * dpr;
    canvas.height = displayH * dpr;
    canvas.style.width = displayW + "px";
    canvas.style.height = displayH + "px";

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const W = displayW,
      H = displayH;
    const LOGO = mobile ? 22 : opts.compare ? 26 : 30,
      HALF = LOGO / 2,
      PAD = 3,
      CELL = LOGO + PAD * 2 + 5;
    const MARGIN = mobile ? 42 : 52;
    const gx = MARGIN,
      gy = MARGIN,
      gw = W - MARGIN * 2,
      gh = H - MARGIN * 2;
    const cx = gx + gw / 2,
      cy = gy + gh / 2;

    const INNER_PAD = LOGO + 10;
    const sX = (gw - 2 * INNER_PAD) / 200;
    const sY = (gh - 2 * INNER_PAD) / 200;

    const selX = opts.selX || document.getElementById("select-compass-x")?.value || "reli";
    const selY = opts.selY || document.getElementById("select-compass-y")?.value || "demo";

    const cfgX = axesConfig[selX];
    const cfgY = axesConfig[selY];
    const colXL = safeColor(cfgX.leftColor);
    const colXR = safeColor(cfgX.rightColor);
    const colYT = safeColor(cfgY.leftColor);
    const colYB = safeColor(cfgY.rightColor);

    const tr = (k, def) => (typeof window.TV !== "undefined" ? window.TV.tr(k) : def);

    const lblXLeft = tr("ax_" + selX + "_left", cfgX.leftLabel);
    const lblXRight = tr("ax_" + selX + "_right", cfgX.rightLabel);
    const lblYTop = tr("ax_" + selY + "_left", cfgY.leftLabel);
    const lblYBot = tr("ax_" + selY + "_right", cfgY.rightLabel);

    ctx.clearRect(0, 0, W, H);
    // Deep Obsidian outer canvas
    ctx.fillStyle = "#0D101B";
    roundRect(ctx, 0, 0, W, H, 18);
    ctx.fill();

    // Inner grid panel
    ctx.fillStyle = "#111524";
    roundRect(ctx, gx, gy, gw, gh, 14);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    roundRect(ctx, gx, gy, gw, gh, 14);
    ctx.clip();

    // Subtle glowing quadrant washes
    const cXL = hexToRgb(colXL),
      cXR = hexToRgb(colXR),
      cYT = hexToRgb(colYT),
      cYB = hexToRgb(colYB);
    const q1 = ctx.createRadialGradient(gx, gy, 10, gx, gy, gw * 0.72);
    q1.addColorStop(0, `rgba(${cXL},0.16)`);
    q1.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = q1;
    ctx.fillRect(gx, gy, gw / 2, gh / 2);

    const q2 = ctx.createRadialGradient(gx + gw, gy, 10, gx + gw, gy, gw * 0.72);
    q2.addColorStop(0, `rgba(${cXR},0.14)`);
    q2.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = q2;
    ctx.fillRect(cx, gy, gw / 2, gh / 2);

    const q3 = ctx.createRadialGradient(gx, gy + gh, 10, gx, gy + gh, gw * 0.72);
    q3.addColorStop(0, `rgba(${cYB},0.12)`);
    q3.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = q3;
    ctx.fillRect(gx, cy, gw / 2, gh / 2);

    const q4 = ctx.createRadialGradient(gx + gw, gy + gh, 10, gx + gw, gy + gh, gw * 0.72);
    q4.addColorStop(0, `rgba(${cYT},0.11)`);
    q4.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = q4;
    ctx.fillRect(cx, cy, gw / 2, gh / 2);

    // Faint white dashed grid
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    [-75, -50, -25, 25, 50, 75].forEach((v) => {
      const px = cx + v * sX,
        py = cy + v * sY;
      ctx.beginPath();
      ctx.moveTo(px, gy);
      ctx.lineTo(px, gy + gh);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(gx, py);
      ctx.lineTo(gx + gw, py);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Gradient axes
    ctx.lineWidth = 2;
    const gradX = ctx.createLinearGradient(gx, cy, gx + gw, cy);
    gradX.addColorStop(0, colXL);
    gradX.addColorStop(1, colXR);
    ctx.strokeStyle = gradX;
    ctx.beginPath();
    ctx.moveTo(gx, cy);
    ctx.lineTo(gx + gw, cy);
    ctx.stroke();

    const gradY = ctx.createLinearGradient(cx, gy, cx, gy + gh);
    gradY.addColorStop(0, colYT);
    gradY.addColorStop(1, colYB);
    ctx.strokeStyle = gradY;
    ctx.beginPath();
    ctx.moveTo(cx, gy);
    ctx.lineTo(cx, gy + gh);
    ctx.stroke();

    ctx.restore();

    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 1.25;
    roundRect(ctx, gx, gy, gw, gh, 14);
    ctx.stroke();

    const wallMinX = gx + HALF + PAD;
    const wallMaxX = gx + gw - HALF - PAD;
    const wallMinY = gy + HALF + PAD;
    const wallMaxY = gy + gh - HALF - PAD;

    const isCompare = Boolean(opts.compare && opts.vecA && opts.vecB);
    let userRawX = 0,
      userRawY = 0;
    if (opts.vecA) {
      userRawX = opts.vecA[selX] || 0;
      userRawY = opts.vecA[selY] || 0;
    } else if (typeof _uv !== "undefined") {
      userRawX = _uv[selX] || 0;
      userRawY = _uv[selY] || 0;
    }
    const ux = clamp(cx + userRawX * sX, wallMinX, wallMaxX);
    const uy = clamp(cy + userRawY * sY, wallMinY, wallMaxY);

    let bx = ux,
      by = uy;
    if (isCompare) {
      bx = clamp(cx + (opts.vecB[selX] || 0) * sX, wallMinX, wallMaxX);
      by = clamp(cy + (opts.vecB[selY] || 0) * sY, wallMinY, wallMaxY);
    }

    const useFullRef = opts.popReady !== undefined ? Boolean(opts.popReady) : (typeof window !== "undefined" && window._tvPopReady !== undefined ? Boolean(window._tvPopReady) : true);
    const items = ideologies.map((p) => {
      const rv = typeof getEntityRangeVector === "function" ? getEntityRangeVector(p, useFullRef) : p.range_vector;
      const valX = mid(rv[selX]),
        valY = mid(rv[selY]);
      return {
        party: p,
        origX: cx + valX * sX,
        origY: cy + valY * sY,
        px: cx + valX * sX,
        py: cy + valY * sY,
      };
    });

    resolveCollisions(items, CELL, ux, uy);
    items.forEach((it) => {
      it.px = clamp(it.px, wallMinX, wallMaxX);
      it.py = clamp(it.py, wallMinY, wallMaxY);
    });

    const ttWrapId = opts.tooltipWrapperId || "compass-wrapper";
    const ttId = opts.tooltipId || "compass-tooltip";
    canvas.__compassItems = items;
    canvas.__compassHitRadius = HALF + PAD;
    canvas.__compassTooltipWrapperId = ttWrapId;
    canvas.__compassTooltipId = ttId;

    if (!canvas.__hasTooltipEvents) {
      canvas.__hasTooltipEvents = true;
      canvas.addEventListener("mousemove", function (e) {
        const rect = this.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        let hit = null;
        const r = this.__compassHitRadius;
        if (this.__compassItems) {
          for (let i = this.__compassItems.length - 1; i >= 0; i--) {
            const it = this.__compassItems[i];
            if (Math.hypot(mx - it.px, my - it.py) < r) {
              hit = it;
              break;
            }
          }
        }
        const tt = getTooltip(this.__compassTooltipWrapperId, this.__compassTooltipId);
        if (hit) {
          this.style.cursor = "pointer";
          tt.textContent = hit.party.name;
          tt.style.left = mx + "px";
          tt.style.top = my - r + "px";
          tt.style.opacity = "1";
        } else {
          this.style.cursor = "default";
          tt.style.opacity = "0";
        }
      });
      canvas.addEventListener("mouseleave", function () {
        const tt = document.getElementById(this.__compassTooltipId || "compass-tooltip");
        if (tt) tt.style.opacity = "0";
      });
    }

    return new Promise((resolve) => {
      Promise.all(
        items.map(
          (it) =>
            new Promise((res) => {
              if (!it.party.image) return res({ ...it, img: null });
              const img = new Image();
              img.src = it.party.image;
              img.onload = () => res({ ...it, img });
              img.onerror = () => res({ ...it, img: null });
            }),
        ),
      ).then((loaded) => {
        loaded.forEach(({ px, py, origX, origY }) => {
          if (Math.hypot(px - origX, py - origY) > 6) {
            ctx.strokeStyle = "rgba(255,255,255,0.22)";
            ctx.lineWidth = 1.25;
            ctx.setLineDash([2, 3]);
            ctx.beginPath();
            ctx.moveTo(origX, origY);
            ctx.lineTo(px, py);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = "rgba(255,255,255,0.38)";
            ctx.beginPath();
            ctx.arc(origX, origY, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        if (isCompare) {
          ctx.save();
          ctx.globalAlpha = 0.56;
        }
        loaded.forEach(({ img, px, py, party }) => {
          const x0 = px - HALF - PAD;
          const y0 = py - HALF - PAD;
          const box = LOGO + PAD * 2;
          const rad = 8;
          const pal =
            img && typeof window.tvAnalyzeLogoImg === "function"
              ? window.tvAnalyzeLogoImg(img)
              : null;
          const rgb = pal ? pal.rgb : "203, 213, 225";
          const mode = pal ? pal.mode : "pearl";

          ctx.save();
          if (mode === "opaque") {
            ctx.shadowColor = `rgba(${rgb}, 0.72)`;
            ctx.shadowBlur = 14;
            ctx.shadowOffsetY = 0;
            ctx.fillStyle = "rgba(241, 245, 249, 0.85)";
            roundRect(ctx, x0, y0, box, box, rad);
            ctx.fill();
            ctx.shadowBlur = 0;

            if (img) {
              ctx.save();
              ctx.beginPath();
              roundRect(ctx, x0, y0, box, box, rad);
              ctx.clip();
              const ratio = Math.max(box / img.width, box / img.height);
              ctx.drawImage(
                img,
                px - (img.width * ratio) / 2,
                py - (img.height * ratio) / 2,
                img.width * ratio,
                img.height * ratio,
              );
              ctx.restore();
            }
            ctx.strokeStyle = `rgba(${rgb}, 0.75)`;
            ctx.lineWidth = 1.25;
            roundRect(ctx, x0 + 0.5, y0 + 0.5, box - 1, box - 1, rad);
            ctx.stroke();
          } else {
            // Neon halo behind the frosted pearl square
            ctx.shadowColor = `rgba(${rgb}, 0.78)`;
            ctx.shadowBlur = 16;
            ctx.shadowOffsetY = 0;
            const g = ctx.createRadialGradient(px, py - 2, box * 0.08, px, py, box * 0.76);
            g.addColorStop(0, "rgba(255, 255, 255, 0.96)");
            g.addColorStop(0.58, "rgba(248, 250, 252, 0.88)");
            g.addColorStop(1, `rgba(${rgb}, 0.42)`);
            ctx.fillStyle = g;
            roundRect(ctx, x0, y0, box, box, rad);
            ctx.fill();
            ctx.shadowBlur = 0;

            ctx.strokeStyle = `rgba(${rgb}, 0.78)`;
            ctx.lineWidth = 1.25;
            roundRect(ctx, x0 + 0.5, y0 + 0.5, box - 1, box - 1, rad);
            ctx.stroke();
          }

          if (mode !== "opaque") {
            ctx.beginPath();
            roundRect(ctx, px - HALF, py - HALF, LOGO, LOGO, 5);
            ctx.clip();
            if (img) {
              const ratio = Math.min(LOGO / img.width, LOGO / img.height);
              ctx.drawImage(
                img,
                px - (img.width * ratio) / 2,
                py - (img.height * ratio) / 2,
                img.width * ratio,
                img.height * ratio,
              );
            } else {
              ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
              ctx.fillRect(px - HALF, py - HALF, LOGO, LOGO);
              ctx.fillStyle = "#1e293b";
              ctx.font = `600 ${mobile ? 10 : 13}px Poppins, sans-serif`;
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(party.name.charAt(0), px, py + 0.5);
            }
          }
          ctx.restore();
        });
        if (isCompare) {
          ctx.restore();
        }

        // Connector line in comparative mode
        if (isCompare && Math.hypot(bx - ux, by - uy) > 2) {
          ctx.save();
          const lineGrad = ctx.createLinearGradient(ux, uy, bx, by);
          lineGrad.addColorStop(0, "rgba(244, 63, 94, 0.92)");
          lineGrad.addColorStop(1, "rgba(56, 189, 248, 0.92)");
          ctx.strokeStyle = lineGrad;
          ctx.lineWidth = mobile ? 2.5 : 3;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.moveTo(ux, uy);
          ctx.lineTo(bx, by);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Glowing crimson YOU / Profile A dot
        const youR = mobile ? 6.5 : 8.5;
        const gradUser = ctx.createRadialGradient(ux, uy, youR, ux, uy, youR * 4.4);
        gradUser.addColorStop(0, "rgba(225, 29, 72, 0.58)");
        gradUser.addColorStop(1, "rgba(225, 29, 72, 0)");
        ctx.fillStyle = gradUser;
        ctx.beginPath();
        ctx.arc(ux, uy, youR * 4.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = "rgba(225, 29, 72, 0.9)";
        ctx.shadowBlur = 14;
        ctx.fillStyle = "#e11d48";
        ctx.beginPath();
        ctx.arc(ux, uy, youR, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.2;
        ctx.stroke();

        // Glowing sky-blue Friend / Profile B dot
        if (isCompare) {
          const gradB = ctx.createRadialGradient(bx, by, youR, bx, by, youR * 4.4);
          gradB.addColorStop(0, "rgba(56, 189, 248, 0.58)");
          gradB.addColorStop(1, "rgba(56, 189, 248, 0)");
          ctx.fillStyle = gradB;
          ctx.beginPath();
          ctx.arc(bx, by, youR * 4.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.shadowColor = "rgba(56, 189, 248, 0.9)";
          ctx.shadowBlur = 14;
          ctx.fillStyle = "#0ea5e9";
          ctx.beginPath();
          ctx.arc(bx, by, youR, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }

        const labelA = (opts.labelA || tr("legend_you", "VOUS")).toString().slice(0, 14).toUpperCase();
        const labelB = (opts.labelB || tr("compare_friend_label", "AMI")).toString().slice(0, 14).toUpperCase();
        if (isCompare) {
          const closeY = Math.abs(uy - by) < 28 && Math.abs(ux - bx) < 90;
          const ayOffset = closeY && uy >= by ? 22 : -22;
          const byOffset = closeY && by > uy ? 22 : -22;
          drawPill(ctx, labelA, clamp(ux, 46, W - 46), clamp(uy + ayOffset, 18, H - 18), "#e11d48", "#ffffff", mobile, "rgba(255,255,255,0.32)");
          drawPill(ctx, labelB, clamp(bx, 46, W - 46), clamp(by + byOffset, 18, H - 18), "#0284c7", "#ffffff", mobile, "rgba(255,255,255,0.32)");
        } else {
          drawPill(ctx, labelA, ux, clamp(uy - 21, 18, H - 18), "#e11d48", "#ffffff", mobile, "rgba(255,255,255,0.28)");
        }

        // Axis edge pills
        drawPill(ctx, lblYTop, cx, gy - 1, colYT, pillTextColor(colYT), mobile, "rgba(255,255,255,0.18)");
        drawPill(ctx, lblYBot, cx, gy + gh + 1, colYB, pillTextColor(colYB), mobile, "rgba(255,255,255,0.18)");

        ctx.save();
        ctx.translate(gx - 1, cy);
        ctx.rotate(-Math.PI / 2);
        drawPill(ctx, lblXLeft, 0, 0, colXL, pillTextColor(colXL), mobile, "rgba(255,255,255,0.18)");
        ctx.restore();

        ctx.save();
        ctx.translate(gx + gw + 1, cy);
        ctx.rotate(Math.PI / 2);
        drawPill(ctx, lblXRight, 0, 0, colXR, pillTextColor(colXR), mobile, "rgba(255,255,255,0.18)");
        ctx.restore();

        resolve();
      });
    });
  };

  window.renderCompass = function () {
    const canvas = document.getElementById("compass-canvas");
    if (!canvas) return;
    const mobile = isMobile();
    const dpr = Math.max(window.devicePixelRatio || 1, 2);
    const container = canvas.parentElement;
    const maxW = mobile ? 360 : 580;
    const available = Math.max(260, container ? container.clientWidth : 580);
    const size = Math.min(available, maxW);
    window.drawCompassOnCanvas(canvas, size, size, dpr);
  };

  document.addEventListener("DOMContentLoaded", () => {
    const sx = document.getElementById("select-compass-x");
    const sy = document.getElementById("select-compass-y");
    const wrapper = document.getElementById("compass-wrapper");

    const updateWithFade = () => {
      if (wrapper) wrapper.style.opacity = "0.35";
      setTimeout(() => {
        window.renderCompass();
        if (wrapper) wrapper.style.opacity = "1";
      }, 120);
    };

    if (sx) sx.addEventListener("change", updateWithFade);
    if (sy) sy.addEventListener("change", updateWithFade);
  });

  document.addEventListener("tv:langchange", () => {
    const panel = document.getElementById("tab-panel-compass");
    if (panel && !panel.classList.contains("hidden")) window.renderCompass();
  });

  let _resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(_resizeTimer);
    _resizeTimer = setTimeout(function () {
      const panel = document.getElementById("tab-panel-compass");
      if (panel && !panel.classList.contains("hidden")) window.renderCompass();
    }, 200);
  });
})();