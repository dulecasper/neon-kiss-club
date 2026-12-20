// === LUKSUZNI 3D RAMOVI ZA ČLANOVE (OTKLJUČAVAJU SE PRELASKOM NA NIVO 6 / VIP 2 PA NAVIŠE) ===
(function setupMemberLuxuryFrames() {
  window.MEMBER_FRAMES = [
    { id: "none",          name: "Osnovni okvir",       minRank: 1,  badge: "" },
    { id: "royal_crown",   name: "👑 Kraljevska Kruna", minRank: 6,  badge: "👑" },
    { id: "diamond_bling", name: "💎 Dijamantski Sjaj", minRank: 7,  badge: "💎" },
    { id: "imperial_gold", name: "🏆 Carsko Zlato",     minRank: 8,  badge: "✨" },
    { id: "angel_wings",   name: "🪽 Anđeoska Krila",   minRank: 9,  badge: "🪽" },
    { id: "dragon_flame",  name: "🔥 Zmajeva Vatra",    minRank: 10, badge: "🔥" }
  ];

  const style = document.createElement("style");
  style.textContent = `
    @keyframes framePulseGold {
      0%, 100% { box-shadow: 0 0 12px #ffd700, 0 0 24px #ff8f00, inset 0 0 10px #ffd700; }
      50% { box-shadow: 0 0 20px #fff59d, 0 0 34px #ff6f00, inset 0 0 14px #fff59d; }
    }
    @keyframes framePulseRoyal {
      0%, 100% { box-shadow: 0 0 14px #d500f9, 0 0 26px #ffd700; }
      50% { box-shadow: 0 0 22px #ea80fc, 0 0 36px #ffe57f; }
    }
    @keyframes framePulseDiamond {
      0%, 100% { box-shadow: 0 0 14px #00e5ff, 0 0 26px #2979ff; }
      50% { box-shadow: 0 0 24px #84ffff, 0 0 38px #82b1ff; }
    }
    @keyframes framePulseFire {
      0%, 100% { box-shadow: 0 0 14px #ff1744, 0 0 28px #ff9100; }
      50% { box-shadow: 0 0 24px #ff5252, 0 0 38px #ffd740; }
    }

    .lux-frame-royal_crown {
      border: 4px solid #ffd700 !important;
      outline: 3px solid #aa00ff !important;
      animation: framePulseRoyal 2.2s infinite ease-in-out !important;
    }
    .lux-frame-diamond_bling {
      border: 4px solid #84ffff !important;
      outline: 3px solid #00b0ff !important;
      animation: framePulseDiamond 2s infinite ease-in-out !important;
    }
    .lux-frame-imperial_gold {
      border: 4px solid #ffd700 !important;
      outline: 3px double #ffab00 !important;
      animation: framePulseGold 2.2s infinite ease-in-out !important;
    }
    .lux-frame-angel_wings {
      border: 4px solid #e0f7fa !important;
      outline: 3px solid #ffd700 !important;
      box-shadow: -10px 0 18px rgba(0, 229, 255, 0.7), 10px 0 18px rgba(0, 229, 255, 0.7) !important;
    }
    .lux-frame-dragon_flame {
      border: 4px solid #ff3d00 !important;
      outline: 3px solid #ffd600 !important;
      animation: framePulseFire 1.6s infinite ease-in-out !important;
    }
    .lux-frame-ornament {
      position: absolute;
      top: -15px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 1.35rem;
      filter: drop-shadow(0 2px 5px rgba(0,0,0,0.9));
      z-index: 6;
      pointer-events: none;
    }
  `;
  document.head.appendChild(style);

  function getRankName(rId) {
    if (typeof RANKS !== "undefined") {
      const r = RANKS.find(x => x.id === rId);
      if (r) return r.srM;
    }
    return "Nivo " + rId;
  }

  window.renderFramesGallery = function() {
    const listEl = document.getElementById("framesList") || document.querySelector("#framesModal .frames-grid, #framesModal .shop-grid");
    if (!listEl || typeof currentUser === "undefined" || !currentUser) return;

    const myRank = Number(currentUser.rankId) || 1;
    listEl.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:12px;margin-top:10px;";
    listEl.innerHTML = "";

    window.MEMBER_FRAMES.forEach(fr => {
      const isUnlocked = myRank >= fr.minRank;
      const isActive = (currentUser.frame || "none") === fr.id;
      const reqTitle = getRankName(fr.minRank);

      const card = document.createElement("div");
      card.style.cssText = `background:rgba(255,255,255,${isUnlocked ? "0.07" : "0.03"});border:2px solid ${
        isActive ? "#00e676" : (isUnlocked ? "rgba(255,215,0,0.45)" : "rgba(255,255,255,0.12)")
      };border-radius:14px;padding:12px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:space-between;opacity:${isUnlocked ? "1" : "0.72"};`;

      const previewPic = currentUser.photoUrl
        ? `<img src="${currentUser.photoUrl}" style="width:100%;height:100%;object-fit:cover;border-radius:12px;" />`
        : `<span style="font-size:2rem;">😎</span>`;

      card.innerHTML = `
        <div style="position:relative;width:68px;height:68px;border-radius:15px;background:#16213e;display:flex;align-items:center;justify-content:center;margin:8px auto 10px;" class="lux-frame-${fr.id}">
          ${fr.badge ? `<div class="lux-frame-ornament">${fr.badge}</div>` : ""}
          ${previewPic}
        </div>
        <div style="font-weight:800;font-size:0.88rem;color:#fff;margin-bottom:4px;">${fr.name}</div>
        <div style="font-size:0.74rem;color:${isUnlocked ? "#00e676" : "#ffd740"};margin-bottom:8px;">
          ${fr.minRank === 1 ? "Dostupno svima" : (isUnlocked ? `Otključano (${reqTitle})` : `🔒 Zahteva Nivo ${fr.minRank} (${reqTitle})`)}
        </div>
        <button type="button" style="width:100%;padding:7px;border-radius:9px;border:none;font-weight:800;font-size:0.8rem;cursor:${isUnlocked ? "pointer" : "not-allowed"};background:${
          isActive ? "#00c853" : (isUnlocked ? "#00b0ff" : "#334155")
        };color:#fff;">
          ${isActive ? "✅ Aktiviran" : (isUnlocked ? "Stavi ram" : `🔒 Nivo ${fr.minRank}`)}
        </button>
      `;

      card.querySelector("button").onclick = async () => {
        if (!isUnlocked) {
          alert(`🔒 Ovaj ram se dobija prelaskom na Nivo ${fr.minRank} (${reqTitle})!`);
          return;
        }
        currentUser.frame = fr.id;
        if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
          await fetch(DB_URL + "/players/" + myDbKey + "/frame.json", {
            method: "PUT",
            body: JSON.stringify(fr.id)
          }).catch(() => {});
        }
        window.renderFramesGallery();
        if (typeof renderTableSeats === "function") renderTableSeats();
      };

      listEl.appendChild(card);
    });
  };

  const btnFrames = document.getElementById("btnFrames");
  if (btnFrames) {
    btnFrames.addEventListener("click", () => setTimeout(window.renderFramesGallery, 50));
  }

  const origRenderSeatsFrames = renderTableSeats;
  renderTableSeats = function() {
    origRenderSeatsFrames();
    const occupiedSlots = document.querySelectorAll(".kiss-grid-seat.occupied");
    occupiedSlots.forEach((slot, idx) => {
      const p = players[idx];
      if (!p || !p.frame || p.frame === "none") return;

      const frObj = window.MEMBER_FRAMES.find(x => x.id === p.frame);
      if (!frObj) return;

      slot.classList.add("lux-frame-" + frObj.id);
      if (frObj.badge && !slot.querySelector(".lux-frame-ornament")) {
        const orn = document.createElement("div");
        orn.className = "lux-frame-ornament";
        orn.textContent = frObj.badge;
        slot.appendChild(orn);
      }
    });
  };

  if (typeof currentUser !== "undefined" && currentUser) renderTableSeats();
})();
