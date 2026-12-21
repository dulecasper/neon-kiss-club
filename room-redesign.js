// === NEON KISS CLUB - OTVORENI DIZAJN SOBE, IZBOR SOBA I CIST MENI ===
(function () {
  const CLUB_ROOMS = [
    { id: "midnight", name: "🌌 Neon Ponoć", bg: "radial-gradient(circle at 50% 45%, rgba(255, 0, 127, 0.26) 0%, rgba(114, 9, 183, 0.22) 50%, #070512 95%)" },
    { id: "yacht", name: "🛥️ Zlatna Jahta", bg: "radial-gradient(circle at 50% 40%, rgba(255, 195, 0, 0.24) 0%, rgba(13, 27, 42, 0.88) 55%, #040811 95%)" },
    { id: "city", name: "🌆 Grad Svetlosti", bg: "radial-gradient(circle at 50% 45%, rgba(0, 245, 212, 0.22) 0%, rgba(58, 12, 163, 0.35) 52%, #060614 95%)" },
    { id: "crimson", name: "🔥 Crveni VIP", bg: "radial-gradient(circle at 50% 45%, rgba(230, 57, 70, 0.3) 0%, rgba(60, 9, 25, 0.68) 55%, #090206 95%)" },
    { id: "ocean", name: "🌊 Okean Mesečina", bg: "radial-gradient(circle at 50% 40%, rgba(72, 202, 228, 0.25) 0%, rgba(3, 4, 94, 0.68) 55%, #020312 95%)" }
  ];

  let currentRoomIdx = Number(localStorage.getItem("nk_room_theme_idx") || 0);
  if (currentRoomIdx < 0 || currentRoomIdx >= CLUB_ROOMS.length) currentRoomIdx = 0;

  function injectCleanStyles() {
    if (document.getElementById("nkRedesignStyles")) return;
    const style = document.createElement("style");
    style.id = "nkRedesignStyles";
    style.textContent = `
      .nk-hidden-top { display: none !important; }
      .top-bar {
        padding: 4px 12px !important;
        min-height: 44px !important;
        max-height: 50px !important;
        background: rgba(8, 6, 20, 0.92) !important;
        backdrop-filter: blur(12px) !important;
        border-bottom: 1px solid rgba(255, 42, 133, 0.28) !important;
        gap: 8px !important;
        flex-wrap: nowrap !important;
        align-items: center !important;
      }
      .top-bar .brand h1 { font-size: 13px !important; margin: 0 !important; }
      .top-bar .top-controls { gap: 6px !important; }
      .table-arena {
        position: relative !important;
        padding: 6px 10px !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: flex-start !important;
        transition: background 0.4s ease !important;
      }
      #tableCircle, .table-circle {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        margin: 4px auto 0 auto !important;
        padding: 4px !important;
        transform: scale(0.92);
        transform-origin: top center;
      }
      #tableCircle::before, .table-circle::before {
        opacity: 0.2 !important;
        width: 170px !important;
        height: 170px !important;
      }
      .seat, .player-seat {
        border-radius: 16px !important;
        background: rgba(15, 11, 32, 0.72) !important;
        backdrop-filter: blur(6px) !important;
        border: 1px solid rgba(255, 255, 255, 0.16) !important;
      }
      #nkRoomSwitcherBar {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: rgba(14, 10, 32, 0.88);
        border: 1px solid rgba(255, 42, 133, 0.45);
        border-radius: 999px;
        padding: 2px 10px;
        margin: 0 auto;
      }
      #nkRoomSwitcherBar button {
        background: none; border: none; color: #fff; font-weight: 700; font-size: 12px; cursor: pointer; padding: 2px 6px;
      }
      #nkHubMenuOverlay {
        display: none; position: fixed; inset: 0; background: rgba(5, 3, 15, 0.82); backdrop-filter: blur(8px);
        z-index: 9999; align-items: center; justify-content: center; padding: 16px;
      }
      #nkHubMenuBox {
        width: 100%; max-width: 360px; background: linear-gradient(160deg, #161030 0%, #0b081c 100%);
        border: 1px solid #ff2a85; border-radius: 20px; padding: 16px; box-shadow: 0 0 30px rgba(255, 42, 133, 0.45); color: #fff;
      }
      #nkHubGrid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px; }
      .nk-hub-item {
        display: flex; align-items: center; justify-content: center; gap: 6px; padding: 12px 10px; border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.15); background: rgba(255, 255, 255, 0.07); color: #fff; font-weight: 700; font-size: 13px; cursor: pointer;
      }
      .nk-hub-item:hover { border-color: #ff2a85; background: rgba(255, 42, 133, 0.2); }
    `;
    document.head.appendChild(style);
  }

  function applyRoomTheme(idx) {
    currentRoomIdx = (idx + CLUB_ROOMS.length) % CLUB_ROOMS.length;
    localStorage.setItem("nk_room_theme_idx", String(currentRoomIdx));
    const room = CLUB_ROOMS[currentRoomIdx];
    const arena = document.querySelector(".table-arena");
    if (arena) arena.style.background = room.bg;
    const label = document.getElementById("nkCurrentRoomName");
    if (label) label.textContent = room.name;
  }

  function setupRoomSwitcher() {
    const arena = document.querySelector(".table-arena");
    if (!arena || document.getElementById("nkRoomSwitcherBar")) return;

    const bar = document.createElement("div");
    bar.id = "nkRoomSwitcherBar";
    bar.innerHTML =
      '<button id="nkPrevRoom" title="Prethodna soba">◀</button>' +
      '<span id="nkCurrentRoomName" style="font-size:12px;font-weight:800;color:#fff;min-width:120px;text-align:center;"></span>' +
      '<button id="nkNextRoom" title="Sledeća soba">▶</button>';

    const arenaHeader = arena.querySelector(".arena-header, .table-header") || arena.firstElementChild;
    if (arenaHeader && arenaHeader.id !== "tableCircle") arenaHeader.appendChild(bar);
    else arena.insertBefore(bar, arena.firstChild);

    document.getElementById("nkPrevRoom").onclick = function () { applyRoomTheme(currentRoomIdx - 1); };
    document.getElementById("nkNextRoom").onclick = function () { applyRoomTheme(currentRoomIdx + 1); };
    applyRoomTheme(currentRoomIdx);
  }

  function setupCleanTopMenu() {
    const topBar = document.querySelector(".top-bar");
    if (!topBar || document.getElementById("nkOpenHubBtn")) return;

    const overlay = document.createElement("div");
    overlay.id = "nkHubMenuOverlay";
    overlay.innerHTML =
      '<div id="nkHubMenuBox">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-weight:800;font-size:15px;color:#ff85c0;">✨ MENI KLUBA</span>' +
          '<button id="nkCloseHubBtn" style="background:none;border:none;color:#fff;font-size:18px;cursor:pointer;">✕</button>' +
        '</div>' +
        '<div id="nkHubGrid"></div>' +
      '</div>';
    document.body.appendChild(overlay);

    overlay.onclick = function (e) { if (e.target === overlay) overlay.style.display = "none"; };
    document.getElementById("nkCloseHubBtn").onclick = function () { overlay.style.display = "none"; };

    const menuItems = [
      { id: "btnProfile", label: "👤 Moj Profil" },
      { id: "btnShop", label: "🛍️ Prodavnica" },
      { id: "btnFrames", label: "🖼️ Ramovi" },
      { id: "btnMembers", label: "👥 Članovi" },
      { id: "btnRoulette", label: "🍒 Voćkice" },
      { id: "btnFreeCoins", label: "🎁 +1000 Novčića" },
      { id: "btnBossPanel", label: "👑 BOSS Panel", bossOnly: true },
      { id: "btnLang", label: "🌐 Jezik (SR/EN)" },
      { id: "btnLogout", label: "🚪 Odjavi se" }
    ];

    const grid = document.getElementById("nkHubGrid");
    menuItems.forEach(function (item) {
      const origBtn = document.getElementById(item.id);
      if (!origBtn) return;

      origBtn.classList.add("nk-hidden-top");
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "nk-hub-item";
      tile.textContent = item.label;
      if (item.bossOnly) {
        tile.id = "nkHubBossTile";
        tile.style.borderColor = "#ffb703";
        tile.style.color = "#ffd166";
      }
      tile.onclick = function () { overlay.style.display = "none"; origBtn.click(); };
      grid.appendChild(tile);
    });

    // Sakrij i ostala suvisna dugmad iz gornje trake po tekstu
    topBar.querySelectorAll("button").forEach(function (b) {
      const t = (b.textContent || "").trim();
      if (t.includes("+1000") || t.includes("Moj Profil") || t.includes("Članovi") || t.includes("Voćkice") || t.includes("Vockice") || t === "") {
        b.classList.add("nk-hidden-top");
      }
    });

    const hubBtn = document.createElement("button");
    hubBtn.id = "nkOpenHubBtn";
    hubBtn.type = "button";
    hubBtn.innerHTML = "⊞ Meni";
    hubBtn.style.cssText =
      "margin-left:auto;padding:7px 14px;border-radius:12px;border:1px solid #00f5d4;background:rgba(0,245,212,0.16);color:#fff;font-weight:800;font-size:13px;cursor:pointer;";
    hubBtn.onclick = function () {
      const origBoss = document.getElementById("btnBossPanel");
      const hubBoss = document.getElementById("nkHubBossTile");
      if (origBoss && hubBoss) hubBoss.style.display = origBoss.classList.contains("hidden") ? "none" : "flex";
      overlay.style.display = "flex";
    };
    topBar.appendChild(hubBtn);
  }

  window.addEventListener("load", function () {
    injectCleanStyles();
    setupRoomSwitcher();
    setupCleanTopMenu();
    setTimeout(setupCleanTopMenu, 800);
  });
})();
// KRAJ ROOM-REDESIGN
