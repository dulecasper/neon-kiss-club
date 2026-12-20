(function() {
  const FRAMES = [
    { id: "none", name: "Osnovni okvir", rank: 1, c1: "transparent", c2: "transparent", crown: false },
    { id: "gold", name: "🏆 Barokni Zlatni", rank: 6, c1: "#ffb300", c2: "#fff176", crown: false },
    { id: "royal", name: "👑 Kraljevski Ljubičasti", rank: 7, c1: "#aa00ff", c2: "#ffd700", crown: true },
    { id: "sapphire", name: "💎 Dijamantski Safir", rank: 8, c1: "#00b0ff", c2: "#84ffff", crown: false },
    { id: "queen", name: "🌹 Kraljica & Ruže", rank: 9, c1: "#ff4081", c2: "#f8bbd0", crown: true },
    { id: "crimson", name: "🦅 Carski Grb", rank: 10, c1: "#b71c1c", c2: "#ffd700", crown: true }
  ];

  function getSvg(id) {
    if (id === "boss") {
      return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);pointer-events:none;z-index:4;filter:drop-shadow(0 0 6px #ffd700);">
        <rect x="6" y="7" width="88" height="86" rx="16" fill="none" stroke="#d50000" stroke-width="7"/>
        <rect x="6" y="7" width="88" height="86" rx="16" fill="none" stroke="#ffd700" stroke-width="3"/>
        <polygon points="30,8 37,0 50,6 63,0 70,8" fill="#ffd700"/>
        <circle cx="10" cy="10" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="90" cy="10" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="10" cy="90" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="90" cy="90" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
      </svg>`;
    }
    const f = FRAMES.find(x => x.id === id);
    if (!f || f.id === "none") return "";
    return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-7px;width:calc(100% + 14px);height:calc(100% + 14px);pointer-events:none;z-index:4;">
      <rect x="5" y="6" width="90" height="88" rx="16" fill="none" stroke="${f.c1}" stroke-width="6"/>
      <rect x="5" y="6" width="90" height="88" rx="16" fill="none" stroke="${f.c2}" stroke-width="2"/>
      ${f.crown ? '<polygon points="34,8 40,0 50,6 60,0 66,8" fill="#ffd700"/>' : ''}
      <circle cx="10" cy="10" r="4" fill="${f.c2}" stroke="${f.c1}" stroke-width="1.5"/>
      <circle cx="90" cy="10" r="4" fill="${f.c2}" stroke="${f.c1}" stroke-width="1.5"/>
    </svg>`;
  }

  function openFrames() {
    const box = document.getElementById("framesList") || document.querySelector("#framesModal .frames-grid, #framesModal .shop-grid");
    if (!box || !currentUser) return;
    const isBoss = currentUser.coins === Infinity || currentUser.rankId === 16;
    const list = isBoss ? [{ id: "boss", name: "👑 BOSS Carski Tron", rank: 16 }, ...FRAMES] : FRAMES;
    box.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-top:10px;";
    box.innerHTML = "";

    list.forEach(fr => {
      const unlocked = isBoss || (Number(currentUser.rankId) || 1) >= fr.rank;
      const active = (currentUser.frame || (isBoss ? "boss" : "none")) === fr.id;
      const card = document.createElement("div");
      card.style.cssText = `background:rgba(255,255,255,0.06);border:2px solid ${active ? "#00e676" : "#334155"};border-radius:12px;padding:10px;text-align:center;opacity:${unlocked ? 1 : 0.65};`;
      card.innerHTML = `
        <div style="position:relative;width:62px;height:62px;border-radius:14px;background:#16213e;margin:6px auto 10px;display:flex;align-items:center;justify-content:center;font-size:1.8rem;">
          ${isBoss ? "👑" : "😎"}${getSvg(fr.id)}
        </div>
        <div style="font-weight:bold;font-size:0.84rem;color:#fff;margin-bottom:4px;">${fr.name}</div>
        <div style="font-size:0.72rem;color:#ffd740;margin-bottom:6px;">${fr.id === "boss" ? "Ekskluzivno" : (fr.rank === 1 ? "Za sve" : "Od Nivoa " + fr.rank)}</div>
        <button type="button" style="width:100%;padding:6px;border:none;border-radius:8px;font-weight:bold;cursor:pointer;background:${active ? "#00c853" : (unlocked ? "#00b0ff" : "#475569")};color:#fff;">
          ${active ? "✅ Aktiviran" : (unlocked ? "Stavi" : "🔒 Nivo " + fr.rank)}
        </button>`;
      card.querySelector("button").onclick = async () => {
        if (!unlocked) return alert("Otključava se prelaskom na Nivo " + fr.rank + "!");
        currentUser.frame = fr.id;
        if (typeof DB_URL !== "undefined" && myDbKey) {
          await fetch(`${DB_URL}/players/${myDbKey}/frame.json`, { method: "PUT", body: JSON.stringify(fr.id) }).catch(() => {});
        }
        openFrames();
        if (typeof renderTableSeats === "function") renderTableSeats();
      };
      box.appendChild(card);
    });
  }

  const btn = document.getElementById("btnFrames");
  if (btn) btn.addEventListener("click", () => setTimeout(openFrames, 50));

  const origRender = renderTableSeats;
  renderTableSeats = function() {
    origRender();
    document.querySelectorAll(".kiss-grid-seat.occupied").forEach((slot, idx) => {
      const p = players[idx];
      if (!p) return;
      const isBoss = p.coins === Infinity || p.coins === "INF" || p.rankId === 16;
      const fid = isBoss ? "boss" : (p.frame || "none");
      const old = slot.querySelector(".nkc-svg-fr");
      if (old) old.remove();
      if (fid && fid !== "none") {
        const d = document.createElement("div");
        d.className = "nkc-svg-fr";
        d.innerHTML = getSvg(fid);
        slot.appendChild(d);
      }
    });
  };
  if (typeof currentUser !== "undefined" && currentUser) renderTableSeats();
})();
