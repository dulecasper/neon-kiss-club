// === RASKOŠNI 3D GRAFIČKI OKVIRI (NIVO 6+ ZA ČLANOVE + EKSKLUZIVNI BOSS OKVIR) ===
(function setup3DGraphicFrames() {
  function buildSvgOverlay(type) {
    if (type === "baroque_gold") {
      return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);pointer-events:none;z-index:4;">
        <defs><linearGradient id="gBar" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff176"/><stop offset="50%" stop-color="#ffb300"/><stop offset="100%" stop-color="#8d5500"/></linearGradient></defs>
        <rect x="4" y="4" width="92" height="92" rx="16" fill="none" stroke="url(#gBar)" stroke-width="6"/>
        <circle cx="8" cy="8" r="5" fill="#ffd700" stroke="#5d3a00" stroke-width="1.5"/>
        <circle cx="92" cy="8" r="5" fill="#ffd700" stroke="#5d3a00" stroke-width="1.5"/>
        <circle cx="8" cy="92" r="5" fill="#ffd700" stroke="#5d3a00" stroke-width="1.5"/>
        <circle cx="92" cy="92" r="5" fill="#ffd700" stroke="#5d3a00" stroke-width="1.5"/>
        <path d="M35 4 Q50 -2 65 4 L58 10 L42 10 Z" fill="url(#gBar)"/>
      </svg>`;
    }
    if (type === "royal_purple") {
      return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-7px;width:calc(100% + 14px);height:calc(100% + 14px);pointer-events:none;z-index:4;">
        <rect x="5" y="6" width="90" height="88" rx="16" fill="none" stroke="#aa00ff" stroke-width="6"/>
        <rect x="5" y="6" width="90" height="88" rx="16" fill="none" stroke="#ffd700" stroke-width="2" stroke-dasharray="10 4"/>
        <polygon points="34,8 40,0 50,6 60,0 66,8" fill="#ffd700" stroke="#4a0072" stroke-width="1"/>
        <circle cx="10" cy="12" r="4.5" fill="#00e5ff" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="90" cy="12" r="4.5" fill="#00e5ff" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="10" cy="88" r="4.5" fill="#ea80fc" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="90" cy="88" r="4.5" fill="#ea80fc" stroke="#ffd700" stroke-width="1.5"/>
      </svg>`;
    }
    if (type === "diamond_sapphire") {
      return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-7px;width:calc(100% + 14px);height:calc(100% + 14px);pointer-events:none;z-index:4;">
        <rect x="5" y="5" width="90" height="90" rx="16" fill="none" stroke="#00b0ff" stroke-width="6"/>
        <rect x="5" y="5" width="90" height="90" rx="16" fill="none" stroke="#ffd700" stroke-width="2"/>
        <polygon points="50,0 55,6 50,12 45,6" fill="#84ffff" stroke="#fff" stroke-width="1"/>
        <polygon points="8,3 14,9 8,15 2,9" fill="#00e5ff" stroke="#ffd700" stroke-width="1"/>
        <polygon points="92,3 98,9 92,15 86,9" fill="#00e5ff" stroke="#ffd700" stroke-width="1"/>
        <polygon points="8,85 14,91 8,97 2,91" fill="#00e5ff" stroke="#ffd700" stroke-width="1"/>
        <polygon points="92,85 98,91 92,97 86,91" fill="#00e5ff" stroke="#ffd700" stroke-width="1"/>
      </svg>`;
    }
    if (type === "queen_roses") {
      return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-7px;width:calc(100% + 14px);height:calc(100% + 14px);pointer-events:none;z-index:4;">
        <rect x="5" y="6" width="90" height="88" rx="16" fill="none" stroke="#f8bbd0" stroke-width="6"/>
        <rect x="5" y="6" width="90" height="88" rx="16" fill="none" stroke="#ff1744" stroke-width="2"/>
        <circle cx="10" cy="10" r="5.5" fill="#ff1744" stroke="#fff" stroke-width="1"/>
        <circle cx="90" cy="10" r="5.5" fill="#ff1744" stroke="#fff" stroke-width="1"/>
        <circle cx="10" cy="90" r="5.5" fill="#ff4081" stroke="#fff" stroke-width="1"/>
        <circle cx="90" cy="90" r="5.5" fill="#ff4081" stroke="#fff" stroke-width="1"/>
        <polygon points="38,7 43,1 50,6 57,1 62,7" fill="#ffd700"/>
      </svg>`;
    }
    if (type === "imperial_crimson") {
      return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-8px;width:calc(100% + 16px);height:calc(100% + 16px);pointer-events:none;z-index:4;">
        <rect x="6" y="6" width="88" height="88" rx="16" fill="none" stroke="#b71c1c" stroke-width="7"/>
        <rect x="6" y="6" width="88" height="88" rx="16" fill="none" stroke="#ffd700" stroke-width="2.5"/>
        <path d="M2 30 L-3 22 L4 45 L-2 55 L6 62" fill="#ffd700"/>
        <path d="M98 30 L103 22 L96 45 L102 55 L94 62" fill="#ffd700"/>
        <circle cx="50" cy="5" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
      </svg>`;
    }
    if (type === "boss_supreme") {
      return `<svg viewBox="0 0 100 100" style="position:absolute;inset:-9px;width:calc(100% + 18px);height:calc(100% + 18px);pointer-events:none;z-index:4;filter:drop-shadow(0 0 6px #ffd700);">
        <rect x="6" y="7" width="88" height="86" rx="16" fill="none" stroke="#d50000" stroke-width="7"/>
        <rect x="6" y="7" width="88" height="86" rx="16" fill="none" stroke="#ffd700" stroke-width="3"/>
        <polygon points="30,8 37,0 50,6 63,0 70,8" fill="#ffd700" stroke="#b71c1c" stroke-width="1"/>
        <path d="M4 25 L-4 15 L2 42 L-4 58 L6 72" fill="#ffd700"/>
        <path d="M96 25 L104 15 L98 42 L104 58 L94 72" fill="#ffd700"/>
        <circle cx="10" cy="10" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="90" cy="10" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="10" cy="90" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
        <circle cx="90" cy="90" r="4.5" fill="#ff1744" stroke="#ffd700" stroke-width="1.5"/>
      </svg>`;
    }
    return "";
  }

  const MEMBER_FRAMES = [
    { id: "none",             name: "Osnovni okvir",          minRank: 1 },
    { id: "baroque_gold",     name: "🏆 Barokni Zlatni",      minRank: 6 },
    { id: "royal_purple",     name: "👑 Kraljevski Ljubičasti", minRank: 7 },
    { id: "diamond_sapphire", name: "💎 Dijamantski Safir",   minRank: 8 },
    { id: "queen_roses",      name: "🌹 Kraljica & Ruže",     minRank: 9 },
    { id: "imperial_crimson", name: "🦅 Carski Grb",          minRank: 10 }
  ];

  function getRankLabelShort(rId) {
    if (typeof RANKS !== "undefined") {
      const f = RANKS.find(x => x.id === rId);
      if (f) return f.srM;
    }
    return "Nivo " + rId;
  }

  window.render3DFramesGallery = function() {
    const listEl = document.getElementById("framesList") || document.querySelector("#framesModal .frames-grid, #framesModal .shop-grid");
    if (!listEl || typeof currentUser === "undefined" || !currentUser) return;

    const myRank = Number(currentUser.rankId) || 1;
    const isBoss = currentUser.coins === Infinity || myRank === 16;

    // Za BOSS-a prikazujemo samo njegov ekskluzivni okvir + osnovni, a za članove listu od Nivoa 6 do 10
    const availableList = isBoss
      ? [{ id: "boss_supreme", name: "👑 BOSS Carski Tron (Ekskluzivno)", minRank: 16 }, ...MEMBER_FRAMES]
      : MEMBER_FRAMES;

    listEl.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:12px;margin-top:10px;";
    listEl.innerHTML = "";

    availableList.forEach(fr => {
      const isUnlocked = isBoss || myRank >= fr.minRank;
      const isActive = (currentUser.frame || (isBoss ? "boss_supreme" : "none")) === fr.id;
      const reqTitle = getRankLabelShort(fr.minRank);

      const card = document.createElement("div");
      card.style.cssText = `background:rgba(255,255,255,${isUnlocked ? "0.07" : "0.03"});border:2px solid ${
        isActive ? "#00e676" : (isUnlocked ? "rgba(255,215,0,0.45)" : "rgba(255,255,255,0.12)")
      };border-radius:14px;padding:12px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;opacity:${isUnlocked ? "1" : "0.72"};`;

      const previewPic = currentUser.photoUrl
        ? `<img src="${currentUser.photoUrl}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;" />`
        : `<span style="font-size:2rem;">${isBoss ? "👑" : "😎"}</span>`;

      card.innerHTML = `
        <div style="position:relative;width:68px;height:68px;border-radius:14px;background:#16213e;display:flex;align-items:center;justify-content:center;margin:8px auto 12px;">
          ${previewPic}
          ${buildSvgOverlay(fr.id)}
        </div>
        <div style="font-weight:800;font-size:0.86rem;color:#fff;margin-bottom:4px;">${fr.name}</div>
        <div style="font-size:0.74rem;color:${isUnlocked ? "#00e676" : "#ffd740"};margin-bottom:8px;">
          ${fr.id === "boss_supreme" ? "Samo za vlasnika kluba" : (fr.minRank === 1 ? "Dostupno svima" : (isUnlocked ? `Otključano (${reqTitle})` : `🔒 Prelaskom na Nivo ${fr.minRank} (${reqTitle})`))}
        </div>
        <button type="button" style="width:100%;padding:7px;border-radius:9px;border:none;font-weight:800;font-size:0.8rem;cursor:${isUnlocked ? "pointer" : "not-allowed"};background:${
          isActive ? "#00c853" : (isUnlocked ? "#00b0ff" : "#334155")
        };color:#fff;">
          ${isActive ? "✅ Aktiviran" : (isUnlocked ? "Stavi okvir" : `🔒 Nivo ${fr.minRank}`)}
        </button>
      `;

      card.querySelector("button").onclick = async () => {
        if (!isUnlocked) {
          alert(`🔒 Ovaj 3D okvir se otključava prelaskom na Nivo ${fr.minRank} (${reqTitle})!`);
          return;
        }
        currentUser.frame = fr.id;
        if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
          await fetch(DB_URL + "/players/" + myDbKey + "/frame.json", {
            method: "PUT",
            body: JSON.stringify(fr.id)
          }).catch(() => {});
        }
        window.render3DFramesGallery();
        if (typeof renderTableSeats === "function") renderTableSeats();
      };

      listEl.appendChild(card);
    });
  };

  const btnFrames = document.getElementById("btnFrames");
  if (btnFrames) {
    btnFrames.addEventListener("click", () => setTimeout(window.render3DFramesGallery, 50));
  }

