(function() {
  const MEMBER_FRAMES = [
    { id: "none", name: "Osnovni okvir", rank: 1 },
    { id: "gold", name: "🏆 Barokni Zlatni", rank: 6 },
    { id: "royal", name: "👑 Kraljevski Tron", rank: 7 },
    { id: "queen", name: "🌹 Kraljica & Ruže", rank: 8 }
  ];
  const BOSS_FRAME = { id: "boss", name: "🐉 BOSS Carski Zmaj", rank: 16 };
  const texCache = {};

  function create3DFrameTexture(type) {
    if (!type || type === "none") return "";
    if (texCache[type]) return texCache[type];

    const c = document.createElement("canvas");
    c.width = 240; c.height = 240;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 240, 240);

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawCrown(cx, cy, scale, col1, col2) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.shadowColor = "rgba(0,0,0,0.8)";
      ctx.shadowBlur = 8;
      const g = ctx.createLinearGradient(-35, -25, 35, 10);
      g.addColorStop(0, col1); g.addColorStop(0.5, "#fff9c4"); g.addColorStop(1, col2);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(-32, 10); ctx.lineTo(-38, -16); ctx.lineTo(-16, -2);
      ctx.lineTo(0, -24); ctx.lineTo(16, -2); ctx.lineTo(38, -16); ctx.lineTo(32, 10);
      ctx.closePath(); ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = "#4a2c00"; ctx.stroke();
      [-38, 0, 38].forEach((px, i) => {
        ctx.fillStyle = i === 1 ? "#ff1744" : "#00e5ff";
        ctx.beginPath(); ctx.arc(px, i === 1 ? -26 : -18, 4.5, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    }

    function drawGem(x, y, r, mainCol) {
      ctx.save();
      ctx.shadowColor = mainCol; ctx.shadowBlur = 10;
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.4, mainCol); g.addColorStop(1, "#1a001a");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = "#ffd700"; ctx.stroke();
      ctx.restore();
    }

    function drawWings(col1, col2) {
      [-1, 1].forEach(dir => {
        ctx.save();
        ctx.translate(120 + dir * 92, 120);
        ctx.scale(dir, 1);
        ctx.shadowColor = "rgba(0,0,0,0.75)"; ctx.shadowBlur = 8;
        for (let i = 0; i < 4; i++) {
          const g = ctx.createLinearGradient(0, -40 + i * 15, 36, 20 + i * 15);
          g.addColorStop(0, col1); g.addColorStop(1, col2);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(-4, -20 + i * 16);
          ctx.quadraticCurveTo(38, -42 + i * 12, 32 - i * 4, -8 + i * 16);
          ctx.quadraticCurveTo(15, 2 + i * 15, -4, -4 + i * 16);
          ctx.fill();
        }
        ctx.restore();
      });
    }

    ctx.shadowColor = "rgba(0,0,0,0.85)";
    ctx.shadowBlur = 12;

    if (type === "gold") {
      const g = ctx.createLinearGradient(20, 20, 220, 220);
      g.addColorStop(0, "#fff59d"); g.addColorStop(0.3, "#ffb300"); g.addColorStop(0.7, "#ff6f00"); g.addColorStop(1, "#ffd54f");
      roundRect(28, 28, 184, 184, 34); ctx.lineWidth = 16; ctx.strokeStyle = g; ctx.stroke();
      roundRect(22, 22, 196, 196, 38); ctx.lineWidth = 3; ctx.strokeStyle = "#5d3a00"; ctx.stroke();
      [[32, 32], [208, 32], [32, 208], [208, 208]].forEach(p => drawGem(p[0], p[1], 10, "#ff1744"));
      drawCrown(120, 24, 0.85, "#ffd700", "#ff8f00");
    } else if (type === "royal") {
      drawWings("#aa00ff", "#ffd700");
      const g = ctx.createLinearGradient(20, 20, 220, 220);
      g.addColorStop(0, "#ea80fc"); g.addColorStop(0.5, "#7b1fa2"); g.addColorStop(1, "#ffd700");
      roundRect(28, 28, 184, 184, 34); ctx.lineWidth = 16; ctx.strokeStyle = g; ctx.stroke();
      roundRect(35, 35, 170, 170, 28); ctx.lineWidth = 3; ctx.strokeStyle = "#ffd700"; ctx.stroke();
      [[32, 32], [208, 32], [32, 208], [208, 208]].forEach(p => drawGem(p[0], p[1], 10, "#00e5ff"));
      drawCrown(120, 22, 1.05, "#ffd700", "#aa00ff");
    } else if (type === "queen") {
      drawWings("#f8bbd0", "#ff4081");
      const g = ctx.createLinearGradient(20, 20, 220, 220);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.4, "#f48fb1"); g.addColorStop(0.8, "#ec407a"); g.addColorStop(1, "#fce4ec");
      roundRect(28, 28, 184, 184, 34); ctx.lineWidth = 15; ctx.strokeStyle = g; ctx.stroke();
      [[30, 30], [210, 30], [30, 210], [210, 210], [26, 120], [214, 120]].forEach(p => drawGem(p[0], p[1], 11, "#ff1744"));
      drawCrown(120, 22, 0.95, "#fce4ec", "#ff4081");
    } else if (type === "boss") {
      drawWings("#ff1744", "#ffd700");
      const g = ctx.createLinearGradient(20, 20, 220, 220);
      g.addColorStop(0, "#ffd700"); g.addColorStop(0.35, "#d50000"); g.addColorStop(0.7, "#ff6d00"); g.addColorStop(1, "#ffd700");
      roundRect(28, 28, 184, 184, 34); ctx.lineWidth = 18; ctx.strokeStyle = g; ctx.stroke();
      roundRect(20, 20, 200, 200, 40); ctx.lineWidth = 3.5; ctx.strokeStyle = "#ffd700"; ctx.stroke();
      [[30, 30], [210, 30], [30, 210], [210, 210], [120, 212]].forEach(p => drawGem(p[0], p[1], 11, "#ff1744"));
      drawCrown(120, 20, 1.2, "#ffd700", "#ff1744");
    }

    texCache[type] = c.toDataURL("image/png");
    return texCache[type];
  }

  function applyTexture(container, type) {
    const old = container.querySelector(".nkc-png-frame");
    if (old) old.remove();
    const src = create3DFrameTexture(type);
    if (!src) return;
    const el = document.createElement("img");
    el.src = src;
    el.className = "nkc-png-frame";
    el.style.cssText = "position:absolute;inset:-16px;width:calc(100% + 32px);height:calc(100% + 32px);object-fit:contain;pointer-events:none;z-index:4;";
    container.appendChild(el);
  }

  function openFramesModal() {
    const box = document.getElementById("framesList") || document.querySelector("#framesModal .frames-grid, #framesModal .shop-grid");
    if (!box || !currentUser) return;
    const isBoss = currentUser.coins === Infinity || currentUser.rankId === 16;
    const list = isBoss ? [BOSS_FRAME, ...MEMBER_FRAMES] : MEMBER_FRAMES;
    box.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:12px;margin-top:10px;";
    box.innerHTML = "";

    list.forEach(fr => {
      const unlocked = isBoss || (Number(currentUser.rankId) || 1) >= fr.rank;
      const active = (currentUser.frame || (isBoss ? "boss" : "none")) === fr.id;
      const card = document.createElement("div");
      card.style.cssText = `background:rgba(255,255,255,0.06);border:2px solid ${active ? "#00e676" : "#334155"};border-radius:14px;padding:12px;text-align:center;opacity:${unlocked ? 1 : 0.65};`;
      card.innerHTML = `
        <div class="fr-prev" style="position:relative;width:68px;height:68px;border-radius:14px;background:#16213e;margin:12px auto 16px;display:flex;align-items:center;justify-content:center;font-size:2rem;">
          ${isBoss ? "👑" : "😎"}
        </div>
        <div style="font-weight:bold;font-size:0.86rem;color:#fff;margin-bottom:4px;">${fr.name}</div>
        <div style="font-size:0.74rem;color:#ffd740;margin-bottom:8px;">${fr.id === "boss" ? "Ekskluzivno za BOSS-a" : (fr.rank === 1 ? "Za sve" : "Prelaskom na Nivo " + fr.rank)}</div>
        <button type="button" style="width:100%;padding:7px;border:none;border-radius:9px;font-weight:bold;cursor:pointer;background:${active ? "#00c853" : (unlocked ? "#00b0ff" : "#475569")};color:#fff;">
          ${active ? "✅ Aktiviran" : (unlocked ? "Stavi okvir" : "🔒 Nivo " + fr.rank)}
        </button>`;
      applyTexture(card.querySelector(".fr-prev"), fr.id);
      card.querySelector("button").onclick = async () => {
        if (!unlocked) return alert("Otključava se prelaskom na Nivo " + fr.rank + "!");
        currentUser.frame = fr.id;
        if (typeof DB_URL !== "undefined" && myDbKey) {
          await fetch(`${DB_URL}/players/${myDbKey}/frame.json`, { method: "PUT", body: JSON.stringify(fr.id) }).catch(() => {});
        }
        openFramesModal();
        if (typeof renderTableSeats === "function") renderTableSeats();
      };
      box.appendChild(card);
    });
  }

  const btn = document.getElementById("btnFrames");
  if (btn) btn.addEventListener("click", () => setTimeout(openFramesModal, 50));

  const origRender = renderTableSeats;
  renderTableSeats = function() {
    origRender();
    document.querySelectorAll(".kiss-grid-seat.occupied").forEach((slot, idx) => {
      const p = players[idx];
      if (!p) return;
      const isBoss = p.coins === Infinity || p.coins === "INF" || p.rankId === 16;
      const fid = isBoss ? "boss" : (p.frame || "none");
      applyTexture(slot, fid);
    });
  };
  if (typeof currentUser !== "undefined" && currentUser) renderTableSeats();
})();

