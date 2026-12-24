// === NEON KISS CLUB - FULLSCREEN MOBILE GAME ROOM (DEO 1/2) ===
(function buildFullscreenGameRoom() {
  const style = document.createElement("style");
  style.id = "fullscreenGameRoomCSS";
  style.textContent = [
    "html, body { margin:0 !important; padding:0 !important; width:100% !important; height:100% !important; overflow:hidden !important; background: radial-gradient(circle at 50% 35%, rgba(30,95,160,0.45) 0%, rgba(10,25,58,0.82) 60%, rgba(5,11,28,0.97) 100%) !important; font-family:'Segoe UI',system-ui,sans-serif !important; color:#fff !important; }",
    "header, .club-header, .chat-panel, .right-panel, aside, #chatSection { display:none !important; }",
    "main, .game-container, .club-layout, .app-container { display:block !important; width:100vw !important; height:100vh !important; max-width:100vw !important; margin:0 !important; padding:0 !important; background:transparent !important; border:none !important; box-shadow:none !important; }",
    "#nkTopHud { position:fixed !important; top:0 !important; left:0 !important; right:0 !important; z-index:100 !important; padding:8px 12px !important; display:flex !important; flex-direction:column !important; gap:6px !important; pointer-events:none !important; }",
    "#nkTopHud * { pointer-events:auto !important; }",
    ".nk-hud-row1 { display:flex !important; align-items:center !important; justify-content:space-between !important; gap:6px !important; }",
    ".nk-coin-pill { display:inline-flex !important; align-items:center !important; gap:6px !important; background:rgba(12,22,48,0.85) !important; border:1px solid rgba(255,215,0,0.45) !important; border-radius:20px !important; padding:4px 6px 4px 10px !important; font-weight:800 !important; font-size:0.85rem !important; color:#ffd700 !important; }",
    ".nk-plus-btn { background:linear-gradient(135deg,#00e676,#00c853) !important; color:#052010 !important; border:none !important; border-radius:50% !important; width:22px !important; height:22px !important; font-weight:900 !important; font-size:1rem !important; cursor:pointer !important; display:inline-flex !important; align-items:center !important; justify-content:center !important; }",
    ".nk-badges-group { display:flex !important; align-items:center !important; gap:6px !important; }",
    ".nk-stat-card { background:rgba(14,26,56,0.85) !important; border:1px solid rgba(255,255,255,0.16) !important; border-radius:12px !important; padding:3px 9px !important; text-align:center !important; font-size:0.72rem !important; font-weight:800 !important; line-height:1.15 !important; cursor:pointer !important; }",
    ".nk-stat-card small { display:block !important; font-size:0.6rem !important; opacity:0.75 !important; font-weight:600 !important; }",
    ".nk-events-bar { align-self:center !important; background:linear-gradient(90deg,rgba(66,39,138,0.9),rgba(142,45,198,0.9)) !important; border:1px solid rgba(255,255,255,0.22) !important; border-radius:20px !important; padding:4px 16px !important; font-size:0.78rem !important; font-weight:800 !important; color:#fff !important; cursor:pointer !important; display:inline-flex !important; align-items:center !important; gap:8px !important; }",
    ".table-arena { position:fixed !important; top:72px !important; bottom:64px !important; left:0 !important; right:0 !important; width:100% !important; max-width:100% !important; margin:0 !important; padding:0 !important; background:transparent !important; border:none !important; box-shadow:none !important; }",
    ".room-info { position:fixed !important; bottom:14px !important; left:12px !important; z-index:90 !important; background:rgba(10,18,40,0.75) !important; border:1px solid rgba(255,255,255,0.14) !important; border-radius:16px !important; padding:4px 10px !important; font-size:0.7rem !important; margin:0 !important; }",
    ".table-circle { position:relative !important; width:100% !important; height:100% !important; max-width:680px !important; margin:0 auto !important; background:transparent !important; border:none !important; box-shadow:none !important; }",
    ".bottle-wrapper { position:absolute !important; top:44% !important; left:50% !important; margin-left:-26px !important; margin-top:-55px !important; z-index:20 !important; }",
    "#btnSpin.btn-spin, .action-bar { position:absolute !important; top:63% !important; left:50% !important; transform:translateX(-50%) !important; z-index:25 !important; background:linear-gradient(135deg,#7c4dff,#651fff) !important; border:1px solid rgba(255,255,255,0.3) !important; border-radius:24px !important; padding:9px 22px !important; font-size:0.88rem !important; font-weight:800 !important; color:#fff !important; white-space:nowrap !important; }",
    ".seat { position:absolute !important; width:72px !important; height:84px !important; transform:translate(-50%,-50%) !important; display:flex !important; flex-direction:column !important; align-items:center !important; background:transparent !important; border:none !important; padding:0 !important; z-index:15 !important; cursor:pointer !important; }",
    ".seat-avatar-box { position:relative !important; width:64px !important; height:64px !important; border-radius:14px !important; background:rgba(14,28,60,0.8) !important; border:2px solid rgba(140,195,255,0.5) !important; display:flex !important; align-items:center !important; justify-content:center !important; overflow:hidden !important; font-size:1.85rem !important; }",
    ".seat.target-active .seat-avatar-box { border-color:#ffd700 !important; box-shadow:0 0 20px rgba(255,215,0,0.9) !important; }",
    ".seat-avatar-box img { width:100% !important; height:100% !important; object-fit:cover !important; }",
    ".seat-crown-badge { position:absolute !important; top:-6px !important; right:-6px !important; background:linear-gradient(135deg,#ffd700,#ff9800) !important; color:#1a0b2e !important; font-size:0.62rem !important; font-weight:900 !important; padding:1px 5px !important; border-radius:8px !important; z-index:5 !important; }",
    ".seat-name-tag { margin-top:3px !important; background:rgba(8,16,36,0.85) !important; border:1px solid rgba(255,255,255,0.16) !important; border-radius:8px !important; padding:1px 6px !important; font-size:0.66rem !important; font-weight:700 !important; color:#fff !important; max-width:74px !important; white-space:nowrap !important; overflow:hidden !important; text-overflow:ellipsis !important; }",
    "#nkBottomDock { position:fixed !important; bottom:12px !important; right:12px !important; z-index:120 !important; display:flex !important; align-items:center !important; gap:10px !important; }",
    ".nk-dock-btn { width:46px !important; height:46px !important; border-radius:14px !important; background:rgba(14,26,56,0.9) !important; border:1px solid rgba(255,255,255,0.22) !important; color:#fff !important; font-size:1.3rem !important; display:flex !important; align-items:center !important; justify-content:center !important; cursor:pointer !important; }",
    "#nkDrawerChat { position:fixed !important; bottom:66px !important; right:12px !important; left:12px !important; max-width:460px !important; margin-left:auto !important; height:250px !important; z-index:115 !important; background:rgba(10,18,42,0.95) !important; border:1px solid rgba(255,255,255,0.2) !important; border-radius:18px !important; display:none !important; flex-direction:column !important; overflow:hidden !important; }",
    "#nkDrawerChat.open { display:flex !important; }",
    "#nkDrawerMessages { flex:1 !important; overflow-y:auto !important; padding:8px 10px !important; background:#ffffff !important; color:#111 !important; font-size:0.82rem !important; }",
    ".nk-drawer-input-row { display:flex !important; gap:6px !important; padding:6px 8px !important; background:#101c3d !important; }",
    ".nk-drawer-input-row input { flex:1 !important; border-radius:16px !important; border:1px solid rgba(255,255,255,0.2) !important; background:rgba(255,255,255,0.1) !important; color:#fff !important; padding:6px 12px !important; }",
    ".nk-drawer-input-row button { border-radius:16px !important; border:none !important; background:#ff2a85 !important; color:#fff !important; padding:6px 14px !important; font-weight:800 !important; cursor:pointer !important; }",
    "#nkQuickMenu { position:fixed !important; bottom:66px !important; right:12px !important; z-index:125 !important; background:rgba(12,22,48,0.96) !important; border:1px solid rgba(255,215,0,0.35) !important; border-radius:16px !important; padding:8px !important; display:none !important; flex-direction:column !important; gap:6px !important; min-width:170px !important; }",
    "#nkQuickMenu.open { display:flex !important; }",
    "#nkQuickMenu button { background:rgba(255,255,255,0.08) !important; border:1px solid rgba(255,255,255,0.12) !important; color:#fff !important; padding:8px 12px !important; border-radius:10px !important; text-align:left !important; font-weight:700 !important; cursor:pointer !important; }"
  ].join("\n");
  document.head.appendChild(style);
  const topHud = document.createElement("div");
  topHud.id = "nkTopHud";
  topHud.innerHTML = [
    '<div class="nk-hud-row1">',
      '<div class="nk-coin-pill" id="nkHudCoinsBtn">',
        '<span>🪙 <span id="nkHudCoinsVal">0</span></span>',
        '<button type="button" class="nk-plus-btn" id="nkHudAddCoins">+</button>',
      '</div>',
      '<div class="nk-badges-group">',
        '<div class="nk-stat-card" id="nkHudProfileBtn" style="border-color:#ffd700;color:#ffd700;">👤 Profil<small id="nkHudRankName">Igrač</small></div>',
        '<div class="nk-stat-card" id="nkHudPointsBtn" style="color:#00f0ff;">⭐ <span id="nkHudPointsVal">0</span><small>Poeni</small></div>',
        '<div class="nk-stat-card" id="nkHudShopBtn" style="color:#ff6ec7;">💎 VIP<small>Prodavnica</small></div>',
      '</div>',
    '</div>',
    '<div class="nk-events-bar" id="nkHudEventsBtn">',
      '<span>🏆 Događaji &amp; Liga</span>',
      '<span style="color:#ffd700;" id="nkHudTimer">02:00:00</span>',
      '<span>›</span>',
    '</div>'
  ].join("");
  document.body.appendChild(topHud);

  const bottomDock = document.createElement("div");
  bottomDock.id = "nkBottomDock";
  bottomDock.innerHTML = [
    '<button type="button" class="nk-dock-btn" id="nkDockGift" title="Pokloni">🎁</button>',
    '<button type="button" class="nk-dock-btn" id="nkDockChat" title="Čet">💬</button>',
    '<button type="button" class="nk-dock-btn" id="nkDockMenu" title="Meni">⊞</button>'
  ].join("");
  document.body.appendChild(bottomDock);

  const drawerChat = document.createElement("div");
  drawerChat.id = "nkDrawerChat";
  drawerChat.innerHTML = [
    '<div style="padding:6px 12px;background:#14244b;font-weight:800;font-size:0.8rem;display:flex;justify-content:space-between;align-items:center;">',
      '<span>💬 Javni Čet Kluba</span>',
      '<span id="nkCloseChat" style="cursor:pointer;padding:2px 6px;">✕</span>',
    '</div>',
    '<div id="nkDrawerMessages"></div>',
    '<div class="nk-drawer-input-row">',
      '<input type="text" id="nkDrawerInput" placeholder="Napiši poruku u klubu...">',
      '<button type="button" id="nkDrawerSend">➤</button>',
    '</div>'
  ].join("");
  document.body.appendChild(drawerChat);

  const quickMenu = document.createElement("div");
  quickMenu.id = "nkQuickMenu";
  quickMenu.innerHTML = [
    '<button type="button" id="nkMenuFrames">🖼️ Ramovi</button>',
    '<button type="button" id="nkMenuMembers">👥 Članovi</button>',
    '<button type="button" id="nkMenuSlots">🎰 Voćkice</button>',
    '<button type="button" id="nkMenuBoss">👑 BOSS Panel</button>',
    '<button type="button" id="nkMenuLang">🌐 SR / EN</button>',
    '<button type="button" id="nkMenuLogout" style="color:#ff6b6b;">🚪 Odjavi se</button>'
  ].join("");
  document.body.appendChild(quickMenu);

  document.getElementById("nkHudAddCoins").onclick = () => document.getElementById("btnShop")?.click();
  document.getElementById("nkHudShopBtn").onclick = () => document.getElementById("btnShop")?.click();
  document.getElementById("nkHudProfileBtn").onclick = () => {
    if (typeof openPlayerProfile === "function" && typeof currentUser !== "undefined") openPlayerProfile(currentUser);
  };
  document.getElementById("nkHudEventsBtn").onclick = () => document.querySelector(".league-banner")?.click();

  document.getElementById("nkDockGift").onclick = () => document.getElementById("btnOpenGiftMenu")?.click();
  document.getElementById("nkDockChat").onclick = () => {
    quickMenu.classList.remove("open");
    drawerChat.classList.toggle("open");
    syncDrawerMessages();
  };
  document.getElementById("nkCloseChat").onclick = () => drawerChat.classList.remove("open");

  document.getElementById("nkDockMenu").onclick = () => {
    drawerChat.classList.remove("open");
    quickMenu.classList.toggle("open");
  };

  document.getElementById("nkMenuFrames").onclick = () => { quickMenu.classList.remove("open"); document.getElementById("btnFrames")?.click(); };
  document.getElementById("nkMenuMembers").onclick = () => { quickMenu.classList.remove("open"); document.getElementById("btnMembers")?.click(); };
  document.getElementById("nkMenuSlots").onclick = () => { quickMenu.classList.remove("open"); document.getElementById("btnSlots")?.click(); };
  document.getElementById("nkMenuBoss").onclick = () => { quickMenu.classList.remove("open"); document.getElementById("btnBossPanel")?.click(); };
  document.getElementById("nkMenuLang").onclick = () => { quickMenu.classList.remove("open"); document.getElementById("btnLang")?.click(); };
  document.getElementById("nkMenuLogout").onclick = () => { quickMenu.classList.remove("open"); document.getElementById("btnLogout")?.click(); };

  function sendFromDrawer() {
    const inp = document.getElementById("nkDrawerInput");
    const pubInp = document.getElementById("publicInput");
    const pubBtn = document.getElementById("btnSendPublic");
    if (inp && pubInp && pubBtn && inp.value.trim()) {
      pubInp.value = inp.value;
      inp.value = "";
      pubBtn.click();
      setTimeout(syncDrawerMessages, 300);
    }
  }
  document.getElementById("nkDrawerSend").onclick = sendFromDrawer;
  document.getElementById("nkDrawerInput").addEventListener("keydown", e => {
    if (e.key === "Enter") sendFromDrawer();
  });

  function syncDrawerMessages() {
    const src = document.getElementById("publicMessages");
    const dst = document.getElementById("nkDrawerMessages");
    if (src && dst && dst.innerHTML !== src.innerHTML) {
      dst.innerHTML = src.innerHTML;
      dst.scrollTop = dst.scrollHeight;
    }
  }

  const EDGE_POSITIONS = [
    { x: 13, y: 11 }, { x: 38, y: 11 }, { x: 62, y: 11 }, { x: 87, y: 11 },
    { x: 11, y: 37 }, { x: 89, y: 37 },
    { x: 11, y: 63 }, { x: 89, y: 63 },
    { x: 26, y: 88 }, { x: 74, y: 88 }
  ];

  window.renderTableSeats = function() {
    const container = document.getElementById("seatsContainer");
    if (!container || typeof players === "undefined") return;
    container.innerHTML = "";

    for (let idx = 0; idx < 10; idx++) {
      const pos = EDGE_POSITIONS[idx];
      const p = players[idx];
      const seat = document.createElement("div");
      seat.style.left = pos.x + "%";
      seat.style.top = pos.y + "%";

      if (p) {
        const isTarget = typeof selectedTargetPlayer !== "undefined" && selectedTargetPlayer && selectedTargetPlayer.id === p.id;
        seat.className = "seat" + (isTarget ? " target-active" : "");

        const rId = Number(p.rankId) || 1;
        const pLow = (p.name || "").trim().toLowerCase();
        const isBoss = rId === 99 || p.isBoss || pLow === "boss" || pLow === "duki";

        let badge = "";
        if (isBoss) badge = '<span class="seat-crown-badge">👑 BOSS</span>';
        else if (rId === 15) badge = '<span class="seat-crown-badge" style="background:#00e5ff;">🛡️ MOD</span>';
        else if (rId >= 7) badge = '<span class="seat-crown-badge">VIP ' + (rId - 4) + '</span>';

        const avatarContent = ((p.photo && p.photo.startsWith("data:")) || (p.photo && p.photo.startsWith("http")))
          ? '<img src="' + p.photo + '" alt="' + p.name + '">'
          : '<span>' + (p.avatar || "😎") + '</span>';

        seat.innerHTML = '<div class="seat-avatar-box">' + avatarContent + '</div>' + badge + '<div class="seat-name-tag" style="' + (isBoss ? "color:#ffd700;border-color:#ffd700;" : "") + '">' + p.name + '</div>';
        seat.onclick = () => { if (typeof openPlayerProfile === "function") openPlayerProfile(p); };
      } else {
        seat.className = "seat seat-empty";
        seat.innerHTML = '<div class="seat-avatar-box" style="background:rgba(255,255,255,0.08) !important;border:1px dashed rgba(255,255,255,0.28) !important;color:rgba(255,255,255,0.45);font-size:1.5rem;">+</div>';
      }
      container.appendChild(seat);
    }
  };

  setInterval(() => {
    if (typeof currentUser !== "undefined" && currentUser) {
      const cEl = document.getElementById("nkHudCoinsVal");
      const pEl = document.getElementById("nkHudPointsVal");
      const rEl = document.getElementById("nkHudRankName");
      if (cEl) cEl.textContent = currentUser.coins === Infinity ? "∞" : (currentUser.coins || 0);
      if (pEl) pEl.textContent = currentUser.points === Infinity ? "∞" : (currentUser.points || 0);
      if (rEl && typeof getRankLabel === "function") rEl.textContent = getRankLabel(currentUser.rankId || 1, currentUser.gender || "M");
    }
    const oldTimer = document.getElementById("leagueTimer");
    const newTimer = document.getElementById("nkHudTimer");
    if (oldTimer && newTimer) newTimer.textContent = oldTimer.textContent;
    if (drawerChat.classList.contains("open")) syncDrawerMessages();
  }, 800);

  setTimeout(() => { if (typeof renderTableSeats === "function") renderTableSeats(); }, 400);
})();
// === DORADA FULLSCREEN SOBE (PLAŽA SA SRCEM U PESKU PREKO CELOG EKRANA) ===
(function polishModernRoom() {
  const fixStyle = document.createElement("style");
  fixStyle.textContent = [
    "html, body { background: linear-gradient(180deg, rgba(10,16,34,0.22) 0%, rgba(10,16,34,0.32) 65%, rgba(6,10,24,0.68) 100%), url('view-beach-sand-summertime-with-message-written-it.jpg') center center / cover no-repeat fixed !important; }",
    ".no-neon-box, .no-neon-box::before, .no-neon-box::after { background: transparent !important; background-image: none !important; border: none !important; outline: none !important; box-shadow: none !important; }",
    ".bottle-wrapper::before, .bottle-wrapper::after, .lips-bg, .table-center, .center-logo, .table-watermark { display: none !important; opacity: 0 !important; }",
        ".table-circle > *:not(#seatsContainer):not(.bottle-wrapper):not(#btnSpin):not(.action-bar) { display: none !important; }",
    ".bottle-wrapper > *:not(#bottle):not(.bottle), img[src*='kiss_115205'] { display: none !important; opacity: 0 !important; }",
    "#bottleWrapper, #bottleWrapper::before, #bottleWrapper::after, #bottle, #bottle::before, #bottle::after, #tableCircle::before, #tableCircle::after { background: transparent !important; background-image: none !important; box-shadow: none !important; border: none !important; clip-path: none !important; content: none !important; }",

    ".room-info, #roomInfo { position: fixed !important; bottom: 56px !important; left: 14px !important; top: auto !important; z-index: 95 !important; background: rgba(8,16,38,0.78) !important; border: 1px solid rgba(255,255,255,0.15) !important; padding: 5px 12px !important; border-radius: 14px !important; font-size: 0.75rem !important; }",
    "#musicBar, .music-controls, #btnMusicToggle { bottom: 12px !important; left: 12px !important; z-index: 96 !important; }",
    ".seat { opacity: 1 !important; filter: none !important; }",
    ".seat-avatar-box { background: rgba(14, 28, 60, 0.85) !important; border: 2px solid rgba(110, 190, 255, 0.85) !important; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.65) !important; }"
  ].join("\n");
  document.head.appendChild(fixStyle);

  function stripPinkBorder() {
    let el = document.getElementById("seatsContainer");
    while (el && el !== document.body) {
      el.classList.add("no-neon-box");
      el.style.setProperty("border", "none", "important");
      el.style.setProperty("box-shadow", "none", "important");
      el.style.setProperty("background", "transparent", "important");
      el = el.parentElement;
    }
  }
  stripPinkBorder();
  setInterval(stripPinkBorder, 1000);
})();
setInterval(() => {
  document.querySelectorAll("*").forEach(el => {
    const bg = getComputedStyle(el).backgroundImage || "";
    if (bg.includes("kiss_115205")) el.style.setProperty("background-image", "none", "important");
  });
}, 800);
// === KRUPNIJI PORTRETI IGRAČA ZA STOLOM (88x88px KAO NA REFERENTNOJ SLICI) ===
(function enlargePlayerSeats() {
  const bigSeatsStyle = document.createElement("style");
  bigSeatsStyle.textContent = [
    ".seat { width: 96px !important; height: 108px !important; }",
    ".seat-avatar-box { width: 88px !important; height: 88px !important; border-radius: 18px !important; font-size: 2.6rem !important; border-width: 2.5px !important; }",
    ".seat-avatar-box img { border-radius: 15px !important; }",
    ".seat-crown-badge { font-size: 0.72rem !important; padding: 2px 7px !important; top: -8px !important; right: -6px !important; }",
    ".seat-name-tag { font-size: 0.76rem !important; padding: 2px 8px !important; max-width: 96px !important; margin-top: 4px !important; }"
  ].join("\n");
  document.head.appendChild(bigSeatsStyle);
})();
// === PRAVI RELJEFNI 3D VIP RAMOVI (DETALJNA SVG GRAVURA SA KRUNOM I DRAGULJIMA) ===
(function addSculpted3DFrames() {
  const css = document.createElement("style");
  css.textContent = [
    ".seat { overflow: visible !important; }",
    ".nk-svg-frame { position: absolute !important; top: -22px !important; left: -12px !important; width: 112px !important; height: 116px !important; pointer-events: none !important; z-index: 25 !important; filter: drop-shadow(0 4px 8px rgba(0,0,0,0.85)); }"
  ].join("\n");
  document.head.appendChild(css);

  function buildFrameSVG(theme) {
    const palettes = {
      gold: { c1: "#fff6b3", c2: "#ffd700", c3: "#b8860b", c4: "#5c3d00", gem: "#ff1744", gem2: "#00e5ff" },
      diamond: { c1: "#e0f7fa", c2: "#00e5ff", c3: "#00838f", c4: "#00363a", gem: "#2979ff", gem2: "#ffffff" },
      royal: { c1: "#f3e5f5", c2: "#e040fb", c3: "#7b1fa2", c4: "#311b92", gem: "#ff4081", gem2: "#ffd700" },
      emerald: { c1: "#e8f5e9", c2: "#00e676", c3: "#00897b", c4: "#004d40", gem: "#ffd700", gem2: "#00e5ff" }
    };
    const p = palettes[theme] || palettes.gold;
    const gid = "g_" + theme + "_" + Math.floor(Math.random() * 9999);

    return '<svg class="nk-svg-frame" viewBox="0 0 120 124" fill="none" xmlns="http://w3.org">' +
      '<defs>' +
        '<linearGradient id="' + gid + '" x1="0" y1="0" x2="120" y2="124" gradientUnits="userSpaceOnUse">' +
          '<stop offset="0%" stop-color="' + p.c1 + '"/>' +
          '<stop offset="35%" stop-color="' + p.c2 + '"/>' +
          '<stop offset="70%" stop-color="' + p.c3 + '"/>' +
          '<stop offset="100%" stop-color="' + p.c4 + '"/>' +
        '</linearGradient>' +
      '</defs>' +
      /* Spoljašnji reljefni metalni okvir */
      '<rect x="14" y="22" width="92" height="92" rx="18" stroke="url(#' + gid + ')" stroke-width="6.5"/>' +
      '<rect x="18" y="26" width="84" height="84" rx="14" stroke="' + p.c4 + '" stroke-width="1.5"/>' +
      /* Bočna krila / filigran ornamenti */
      '<path d="M14 52 C4 52, 4 68, 14 68 C7 64, 7 56, 14 52 Z" fill="url(#' + gid + ')"/>' +
      '<path d="M106 52 C116 52, 116 68, 106 68 C113 64, 113 56, 106 52 Z" fill="url(#' + gid + ')"/>' +
      /* 4 ugaona reljefna štita sa draguljima */
      '<polygon points="15,19 25,23 19,33 11,25" fill="url(#' + gid + ')" stroke="' + p.c4 + '" stroke-width="1"/>' +
      '<circle cx="17" cy="25" r="2.8" fill="' + p.gem2 + '"/>' +
      '<polygon points="105,19 95,23 101,33 109,25" fill="url(#' + gid + ')" stroke="' + p.c4 + '" stroke-width="1"/>' +
      '<circle cx="103" cy="25" r="2.8" fill="' + p.gem2 + '"/>' +
      '<polygon points="15,117 25,113 19,103 11,111" fill="url(#' + gid + ')" stroke="' + p.c4 + '" stroke-width="1"/>' +
      '<circle cx="17" cy="111" r="2.8" fill="' + p.gem2 + '"/>' +
      '<polygon points="105,117 95,113 101,103 109,111" fill="url(#' + gid + ')" stroke="' + p.c4 + '" stroke-width="1"/>' +
      '<circle cx="103" cy="111" r="2.8" fill="' + p.gem2 + '"/>' +
      /* Velika 3D kraljevska kruna na vrhu */
      '<path d="M36 23 L32 9 L47 16 L60 4 L73 16 L88 9 L84 23 Z" fill="url(#' + gid + ')" stroke="' + p.c4 + '" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<rect x="36" y="20" width="48" height="5" rx="2.5" fill="url(#' + gid + ')" stroke="' + p.c4 + '" stroke-width="1"/>' +
      '<circle cx="32" cy="8" r="2.2" fill="' + p.c1 + '"/>' +
      '<circle cx="60" cy="3.5" r="2.8" fill="' + p.c1 + '"/>' +
      '<circle cx="88" cy="8" r="2.2" fill="' + p.c1 + '"/>' +
      '<polygon points="60,11 63.5,15.5 60,20 56.5,15.5" fill="' + p.gem + '"/>' +
      '<circle cx="46" cy="16.5" r="2" fill="' + p.gem2 + '"/>' +
      '<circle cx="74" cy="16.5" r="2" fill="' + p.gem2 + '"/>' +
      /* Donji centralni dragulj */
      '<polygon points="60,110 65,115 60,120 55,115" fill="url(#' + gid + ')" stroke="' + p.c4 + '" stroke-width="1"/>' +
      '<circle cx="60" cy="115" r="2.3" fill="' + p.gem + '"/>' +
    '</svg>';
  }

  const prevRender = window.renderTableSeats;
  window.renderTableSeats = function() {
    if (typeof prevRender === "function") prevRender();
    const container = document.getElementById("seatsContainer");
    if (!container || typeof players === "undefined") return;

    const seatEls = container.querySelectorAll(".seat");
    seatEls.forEach((seat, idx) => {
      const p = players[idx];
      if (!p || seat.classList.contains("seat-empty")) return;
      const box = seat.querySelector(".seat-avatar-box");
      if (!box) return;

      const rId = Number(p.rankId) || 1;
      const pLow = (p.name || "").trim().toLowerCase();
      const isBoss = rId === 99 || p.isBoss || pLow === "boss" || pLow === "duki";

      let theme = "";
      if (isBoss || rId >= 13) theme = "gold";
      else if (rId === 15 || rId >= 11) theme = "diamond";
      else if (rId >= 9) theme = "royal";
      else if (rId >= 6) theme = "emerald";

      if (theme && !seat.querySelector(".nk-svg-frame")) {
        box.style.border = "none";
        const oldBadge = seat.querySelector(".seat-crown-badge");
        if (oldBadge && !isBoss) oldBadge.style.display = "none";
        seat.insertAdjacentHTML("beforeend", buildFrameSVG(theme));
      }
    });
  };

  setTimeout(() => { if (typeof renderTableSeats === "function") renderTableSeats(); }, 500);
})();
// === PRAVI 3D VIP RAM SA KRILIMA (download.webp + AUTOMATSKO UKLANJANJE SIVE POZADINE) ===
(function attachRealWingedFrame() {
  const css = document.createElement("style");
  css.textContent = [
    ".seat { overflow: visible !important; }",
    ".nk-real-frame-img { position: absolute !important; top: -24px !important; left: -24px !important; width: 136px !important; height: 136px !important; pointer-events: none !important; z-index: 26 !important; object-fit: contain !important; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.85)); }"
  ].join("\n");
  document.head.appendChild(css);

  let cleanFrameDataUrl = null;

  const rawImg = new Image();
  rawImg.crossOrigin = "anonymous";
  rawImg.onload = function() {
    const c = document.createElement("canvas");
    c.width = rawImg.width;
    c.height = rawImg.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(rawImg, 0, 0);
    const imgData = ctx.getImageData(0, 0, c.width, c.height);
    const d = imgData.data;

    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const sat = maxC - minC;
      if (sat < 24 && maxC > 110) {
        d[i + 3] = 0;
      }
    }
    ctx.putImageData(imgData, 0, 0);
    cleanFrameDataUrl = c.toDataURL("image/png");
    if (typeof renderTableSeats === "function") renderTableSeats();
  };
  rawImg.src = "download.webp?v=1";

  const prevRender = window.renderTableSeats;
  window.renderTableSeats = function() {
    if (typeof prevRender === "function") prevRender();
    if (!cleanFrameDataUrl) return;
    const container = document.getElementById("seatsContainer");
    if (!container || typeof players === "undefined") return;

    container.querySelectorAll(".seat").forEach((seat, idx) => {
      const p = players[idx];
      if (!p || seat.classList.contains("seat-empty")) return;
      const box = seat.querySelector(".seat-avatar-box");
      if (!box) return;

      const rId = Number(p.rankId) || 1;
      const pLow = (p.name || "").trim().toLowerCase();
      const isBoss = rId === 99 || p.isBoss || pLow === "boss" || pLow === "duki";

      if (isBoss) {

        box.style.setProperty("border-radius", "50%", "important");
        box.style.setProperty("border", "none", "important");
        const innerImg = box.querySelector("img");
        if (innerImg) innerImg.style.setProperty("border-radius", "50%", "important");

        if (!seat.querySelector(".nk-real-frame-img")) {
          const fImg = document.createElement("img");
          fImg.className = "nk-real-frame-img";
          fImg.src = cleanFrameDataUrl;
          seat.appendChild(fImg);
        }
      }
    });
  };
})();

// === JEDINSTVEN RASPORED ZA TABLET + TELEFON / APLIKACIJU ===
(function unifiedResponsiveSeats() {
  const uCSS = document.createElement("style");
  uCSS.textContent = [
    ".nk-svg-frame { display: none !important; }",
    ".table-circle { max-width: 100vw !important; width: 100vw !important; }",
    ".seat-name-tag { margin-top: 14px !important; z-index: 30 !important; position: relative !important; }",
    "@media (orientation: portrait), (max-width: 650px) {",
      "  .table-arena { top: 68px !important; bottom: 58px !important; }",
      "  .seat { width: 62px !important; height: 76px !important; }",
      "  .seat-avatar-box { width: 54px !important; height: 54px !important; border-radius: 12px !important; font-size: 1.55rem !important; border: 2px solid rgba(130, 190, 255, 0.65) !important; }",
      "  .nk-real-frame-img { top: -16px !important; left: -16px !important; width: 86px !important; height: 86px !important; }",
      "  .seat-name-tag { font-size: 0.6rem !important; padding: 1px 4px !important; max-width: 64px !important; margin-top: 8px !important; }",
      "  .bottle-wrapper { top: 48% !important; }",
      "  #btnSpin.btn-spin, .action-bar { top: 64% !important; padding: 8px 18px !important; font-size: 0.82rem !important; }",
      "  .room-info, #roomInfo { bottom: 60px !important; left: 10px !important; right: 10px !important; font-size: 0.66rem !important; padding: 4px 8px !important; }",
    "}"
  ].join("\n");
  document.head.appendChild(uCSS);

  const TABLET_POS = [
    { x: 11, y: 9  }, { x: 37, y: 9  }, { x: 63, y: 9  }, { x: 89, y: 9  },
    { x: 8,  y: 38 }, { x: 92, y: 38 },
    { x: 8,  y: 67 }, { x: 92, y: 67 },
    { x: 25, y: 89 }, { x: 75, y: 89 }
  ];

  const PHONE_POS = [
    { x: 12, y: 7  }, { x: 37, y: 7  }, { x: 63, y: 7  }, { x: 88, y: 7  },
    { x: 11, y: 36 }, { x: 89, y: 36 },
    { x: 11, y: 67 }, { x: 89, y: 67 },
    { x: 26, y: 88 }, { x: 74, y: 88 }
  ];

  const prevRender = window.renderTableSeats;
  window.renderTableSeats = function() {
    if (typeof prevRender === "function") prevRender();
    document.querySelectorAll(".nk-svg-frame").forEach(el => el.remove());

    const isPhone = window.innerHeight > window.innerWidth || window.innerWidth <= 650;
    const activePos = isPhone ? PHONE_POS : TABLET_POS;
    const container = document.getElementById("seatsContainer");
    if (!container) return;

    container.querySelectorAll(".seat").forEach((seat, idx) => {
      if (activePos[idx]) {
        seat.style.left = activePos[idx].x + "%";
        seat.style.top = activePos[idx].y + "%";
      }
    });
  };

  setTimeout(() => { if (typeof renderTableSeats === "function") renderTableSeats(); }, 500);
  window.addEventListener("resize", () => { if (typeof renderTableSeats === "function") renderTableSeats(); });
})();
// === POPRAVKA BAGOVA: RASPORED STOLA, OKVIRA, ČLANOVA I VOĆKICA ===
(function fixLayoutAndModals() {
  const patchStyle = document.createElement("style");
  patchStyle.textContent = [
    /* 1. Sakrij stari žuti bedž da ne viri iza novog 3D okvira */
    ".seat-crown-badge { display: none !important; }",
    /* 2. Razdvoj flašu i dugme ZAVRTI FLAŠU */
    ".bottle-wrapper { top: 37% !important; }",
    "#btnSpin.btn-spin, .action-bar { top: 69% !important; }",
    /* 3. Bolja pozicija donjeg status bara */
    ".room-info, #roomInfo { bottom: 64px !important; left: 12px !important; z-index: 95 !important; }",
    /* 4. Podigni sve modale (Članovi, Voćkice, Ramovi, BOSS) iznad nove sobe */
    ".modal, .modal-backdrop, .overlay, #membersModal, #fruitRouletteModal, [id*='Modal'], [id*='modal'] { z-index: 99999 !important; }"
  ].join("\n");
  document.head.appendChild(patchStyle);

  function bindMenuFixes() {
    const btnMembers = document.getElementById("nkMenuMembers");
    const btnSlots = document.getElementById("nkMenuSlots");

    // 1. Poveži ČLANOVE na pravo dugme #btnOpenMembers (učitava sve registrovane iz baze)
    if (btnMembers) {
      btnMembers.onclick = () => {
        document.getElementById("nkQuickMenu")?.classList.remove("open");
        const realMembersBtn = document.getElementById("btnOpenMembers");
        if (realMembersBtn) {
          realMembersBtn.click();
        } else {
          // Ako dugme još nije ubačeno, pronađi ga po tekstu
          const fallback = Array.from(document.querySelectorAll("button")).find(
            b => b.id !== "nkMenuMembers" && /članovi|clanovi|members/i.test(b.textContent)
          );
          if (fallback) fallback.click();
        }
      };
    }

    // 2. Poveži VOĆKICE na pravo dugme iz fruit-roulette.js (koje pokreće buildRouletteModal)
    if (btnSlots) {
      btnSlots.onclick = () => {
        document.getElementById("nkQuickMenu")?.classList.remove("open");
        const realFruitBtn =
          document.getElementById("btnOpenFruitRoulette") ||
          document.getElementById("btnFruitRoulette") ||
          document.getElementById("btnRoulette") ||
          Array.from(document.querySelectorAll("button")).find(
            b => b.id !== "nkMenuSlots" && /voćkice|vockice|rulet|roulette|slots/i.test(b.textContent)
          );

        if (realFruitBtn) {
          realFruitBtn.click();
        } else {
          const modal = document.getElementById("fruitRouletteModal");
          if (modal) modal.style.setProperty("display", "flex", "important");
        }
      };
    }
  }

  bindMenuFixes();
  setTimeout(bindMenuFixes, 800);
  setTimeout(bindMenuFixes, 2000);
})();
// === PRIKAZ PROFILNIH SLIKA ZA STOLOM (I ZA TEBE I ZA SVE ČLANOVE) ===
(function enableTableProfilePhotos() {
  const memberPhotosCache = {};

  // Učitaj slike svih članova iz /members/ baze da ih vide i ostali za stolom
  function refreshMemberPhotos() {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    fetch(DB_URL + "/members.json")
      .then(r => r.json())
      .then(data => {
        if (!data) return;
        Object.keys(data).forEach(k => {
          const m = data[k];
          if (m && m.photoUrl) {
            memberPhotosCache[k.toLowerCase()] = m.photoUrl;
            if (m.name) memberPhotosCache[m.name.trim().toLowerCase()] = m.photoUrl;
          }
        });
        if (typeof renderTableSeats === "function") renderTableSeats();
      })
      .catch(() => {});
  }

  refreshMemberPhotos();
  setInterval(refreshMemberPhotos, 15000);

  // Obavesti sto čim se učita nova slika u localStorage (kada korisnik otpremi sliku u profilu)
  const origSetItem = localStorage.setItem;
  localStorage.setItem = function(key, val) {
    origSetItem.apply(this, arguments);
    if (String(key).startsWith("nkc_custom_pic_") && val) {
      if (typeof currentUser !== "undefined" && currentUser) {
        currentUser.photoUrl = val;
        if (currentUser.name) memberPhotosCache[currentUser.name.trim().toLowerCase()] = val;
      }
      if (typeof renderTableSeats === "function") renderTableSeats();
    }
  };

  // Omotaj renderTableSeats da uvek prikaže sliku umesto emojija ako igrač ima photoUrl
  function wrapRenderSeatsWithPhotos() {
    if (typeof window.renderTableSeats !== "function" || window.renderTableSeats._photoWrapped) return;
    const prevRender = window.renderTableSeats;

    window.renderTableSeats = function() {
      prevRender.apply(this, arguments);

      const container = document.getElementById("seatsContainer");
      if (!container || typeof players === "undefined") return;

      const seatEls = container.querySelectorAll(".seat");
      seatEls.forEach((seat, idx) => {
        const p = players[idx];
        if (!p || seat.classList.contains("seat-empty")) return;
        const box = seat.querySelector(".seat-avatar-box");
        if (!box) return;

        const nameKey = (p.name || "").trim().toLowerCase();
        const isMe = typeof currentUser !== "undefined" && currentUser &&
          ((p.id && p.id === currentUser.id) || nameKey === (currentUser.name || "").trim().toLowerCase());

        let photo = p.photoUrl || memberPhotosCache[nameKey] || "";
        if (isMe && currentUser) {
          const localPic = currentUser.storageKey ? localStorage.getItem("nkc_custom_pic_" + currentUser.storageKey) : "";
          photo = currentUser.photoUrl || localPic || photo;
          if (photo && !currentUser.photoUrl) currentUser.photoUrl = photo;
        }

        if (photo && (photo.startsWith("data:image") || photo.startsWith("http"))) {
          box.innerHTML = '<img src="' + photo + '" alt="' + (p.name || "") + '" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;">';
        }
      });
    };
    window.renderTableSeats._photoWrapped = true;
    window.renderTableSeats();
  }

  wrapRenderSeatsWithPhotos();
  setTimeout(wrapRenderSeatsWithPhotos, 600);
  setTimeout(wrapRenderSeatsWithPhotos, 1800);
})();
// === SAKRIJ POENE RANGA I NOVČIĆE U CELOM MODALU PROFILA (VIDI IH SAMO BOSS I VLASNIK) ===
(function hideOtherPlayersCoinsEverywhere() {
  function isRealBoss() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    return currentUser.coins === Infinity || currentUser.isBoss === true || Number(currentUser.rankId) === 99;
  }

  function scrubModalStats() {
    if (typeof currentUser === "undefined" || !currentUser) return;
    if (isRealBoss()) return; // BOSS vidi sve

    // Pronađi modal profila koji je trenutno otvoren (onaj u kom piše "Pošalji privatnu poruku" ili "Poeni ranga")
    const modals = document.querySelectorAll(".modal, [id*='Modal'], [id*='modal'], [class*='modal']");
    modals.forEach(modal => {
      const style = getComputedStyle(modal);
      if (style.display === "none" || style.visibility === "hidden") return;

      const modalText = (modal.textContent || "").toLowerCase();
      if (!modalText.includes("poeni ranga") && !modalText.includes("novčići") && !modalText.includes("novcici")) return;

      // Proveri da li običan igrač gleda svoj sopstveni profil
      const myName = (currentUser.name || "").trim().toLowerCase();
      const heading = modal.querySelector("h2, h3, .modal-title, #profName, #playerModalName");
      const openedName = (heading ? heading.textContent : "").trim().toLowerCase();
      if (myName && openedName && openedName === myName) return;

      // Sakrij male kartice koje sadrže "Poeni ranga" ili "Novčići"
      modal.querySelectorAll("div").forEach(box => {
        const t = (box.textContent || "").toLowerCase();
        const isTargetStat = t.includes("poeni ranga") || t.includes("novčići") || t.includes("novcici");
        // Nemoj sakriti veliki roditeljski kontejner u kom su i poljupci/pokloni/dugmad
        const isParentContainer =
          t.includes("dobijeni poljupci") ||
          t.includes("dobijeni pokloni") ||
          t.includes("pošalji privatnu poruku");

        if (isTargetStat && !isParentContainer) {
          box.style.setProperty("display", "none", "important");
        }
      });
    });
  }

  // Prati promene na celoj stranici čim se otvori profil drugog igrača
  const observer = new MutationObserver(() => scrubModalStats());
  observer.observe(document.body, { childList: true, subtree: true, attributes: true });
  setInterval(scrubModalStats, 300);
})();
// === PRESRETNI FIREBASE I STOLICE: OBRIŠI DUPLI ZAPIS MOG NALOGA SA SERVERA I EKRANA ===
(function interceptAndCleanDuplicateMe() {
  const origFetch = window.fetch;

  window.fetch = async function(input, init) {
    const res = await origFetch.apply(this, arguments);
    try {
      const url = typeof input === "string" ? input : (input && input.url) || "";
      const method = (init && init.method ? init.method : "GET").toUpperCase();

      // Kada igra čita listu igrača iz Firebase-a (GET .../players.json ili .../seats.json)
      if (method === "GET" && url.includes(".json") && /players|seats|online|room/i.test(url)) {
        const clone = res.clone();
        const data = await clone.json();

        if (data && typeof data === "object" && typeof currentUser !== "undefined" && currentUser) {
          const myName = (currentUser.name || "").trim().toLowerCase();
          const baseUrl = url.split("?")[0].replace(/\.json$/, "");

          const matchingKeys = Object.keys(data).filter(k => {
            const item = data[k];
            if (!item || typeof item !== "object") return false;
            const itemName = (item.name || "").trim().toLowerCase();
            return myName && itemName === myName;
          });

          // Ako u bazi postoje 2 ili više zapisa sa mojim imenom (npr. dva BOSS-a) -> zadrži najnoviji, obriši ostale!
          if (matchingKeys.length > 1) {
            matchingKeys.sort((a, b) => {
              const tA = Number(data[a].lastSeen || data[a].joinedAt || data[a].updatedAt || 0);
              const tB = Number(data[b].lastSeen || data[b].joinedAt || data[b].updatedAt || 0);
              return tB - tA;
            });

            const keysToDelete = matchingKeys.slice(1);
            keysToDelete.forEach(badKey => {
              delete data[badKey];
              origFetch(baseUrl + "/" + encodeURIComponent(badKey) + ".json", { method: "DELETE" }).catch(() => {});
            });

            // Vrati očišćenu listu igri da se odmah nacrta samo 1 BOSS!
            return new Response(JSON.stringify(data), {
              status: res.status,
              statusText: res.statusText,
              headers: res.headers
            });
          }
        }
      }
    } catch (e) {}
    return res;
  };
})();
// === BOSS BRZE KOMANDE KLIKOM NA IGRAČA ZA STOLOM (POKLON, NOVČIĆI, KICK, IP BAN) ===
(function addBossQuickSeatControls() {
  function isBossLoggedIn() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    const low = String(currentUser.name || "").trim().toLowerCase();
    return Boolean(
      currentUser.isBoss === true ||
      currentUser.coins === Infinity ||
      Number(currentUser.rankId) === 99 ||
      low === "boss" ||
      low === "duki"
    );
  }

  function makeSafeKey(name) {
    return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
  }

  function makeSafeIpKey(ip) {
    return String(ip || "").trim().replace(/[^a-zA-Z0-9]/g, "_");
  }

  function getOpenedTargetPlayer() {
    const nameEl = document.getElementById("profName");
    if (!nameEl) return null;
    // Skini rank bedž i uzmi čisto ime igrača iz naslova profila
    const clone = nameEl.cloneNode(true);
    clone.querySelectorAll("svg, span, img").forEach(el => el.remove());
    const cleanName = (clone.textContent || nameEl.textContent || "").trim();
    if (!cleanName) return null;

    if (Array.isArray(players)) {
      const found = players.find(pl => pl && pl.name && pl.name.trim().toLowerCase() === cleanName.toLowerCase());
      if (found) return found;
    }
    return { name: cleanName, id: "", storageKey: makeSafeKey(cleanName) };
  }

  function injectBossButtonsIntoProfile() {
    if (!isBossLoggedIn()) return;
    const modal = document.getElementById("profileModal");
    const actions = document.getElementById("profActions");
    if (!modal || !actions || !modal.classList.contains("active")) return;

    // Ako u #profActions piše "Ubaci sliku iz galerije", to je tvoj sopstveni profil -> ne ubacuj
    if (/ubaci sliku|ukloni sliku/i.test(actions.textContent || "")) return;
    if (document.getElementById("nkBossSeatActions")) return;

    const p = getOpenedTargetPlayer();
    if (!p || !p.name) return;

    const myName = (currentUser.name || "").trim().toLowerCase();
    if (p.name.trim().toLowerCase() === myName) return;

    const bossBox = document.createElement("div");
    bossBox.id = "nkBossSeatActions";
    bossBox.style.cssText =
      "margin-top:12px;padding:10px;border-radius:12px;background:rgba(255,215,0,0.1);border:1px solid rgba(255,215,0,0.45);display:flex;flex-direction:column;gap:8px;";

    const title = document.createElement("div");
    title.textContent = "👑 BOSS Kontrole: " + p.name;
    title.style.cssText = "font-size:0.8rem;font-weight:800;color:#ffd700;text-align:center;";
    bossBox.appendChild(title);

    // 1. POŠALJI POKLON
    const giftBtn = document.createElement("button");
    giftBtn.type = "button";
    giftBtn.textContent = "🎁 Pošalji poklon igraču";
    giftBtn.style.cssText =
      "width:100%;padding:9px;border:none;border-radius:10px;background:linear-gradient(135deg,#ff4081,#c51162);color:#fff;font-weight:700;cursor:pointer;";
    giftBtn.onclick = () => {
      modal.classList.remove("active");
      window.selectedGiftTarget = p;
      if (typeof window.openGiftModal === "function") return window.openGiftModal(p);
      if (typeof window.openGiftsModal === "function") return window.openGiftsModal(p);
      document.getElementById("nkQuickGift")?.click() || document.getElementById("btnOpenGifts")?.click();
    };
    bossBox.appendChild(giftBtn);

    // 2. POŠALJI NOVČIĆE
    const coinsBtn = document.createElement("button");
    coinsBtn.type = "button";
    coinsBtn.textContent = "🪙 Pošalji novčiće (+1000)";
    coinsBtn.style.cssText =
      "width:100%;padding:9px;border:none;border-radius:10px;background:linear-gradient(135deg,#ffd700,#ff8f00);color:#1a1000;font-weight:800;cursor:pointer;";
    coinsBtn.onclick = async () => {
      const amountStr = prompt("Koliko novčića šalješ igraču " + p.name + "?", "1000");
      const amount = Number(amountStr);
      if (!amount || isNaN(amount)) return;

      const targetKey = p.storageKey || makeSafeKey(p.name);
      if (typeof DB_URL !== "undefined" && DB_URL) {
        try {
          const mRes = await fetch(DB_URL + "/members/" + encodeURIComponent(targetKey) + "/coins.json");
          const curCoins = Number(await mRes.json()) || Number(p.coins) || 0;
          const newCoins = curCoins + amount;

          await fetch(DB_URL + "/members/" + encodeURIComponent(targetKey) + "/coins.json", {
            method: "PUT",
            body: JSON.stringify(newCoins)
          });
          if (p.id && p.id !== "me") {
            await fetch(DB_URL + "/players/" + encodeURIComponent(p.id) + "/coins.json", {
              method: "PUT",
              body: JSON.stringify(newCoins)
            });
          }
          p.coins = newCoins;
          alert("✅ Poslato +" + amount + " novčića igraču " + p.name + "!");
        } catch (err) {
          alert("Greška pri slanju novčića.");
        }
      }
    };
    bossBox.appendChild(coinsBtn);

    // 3. KICK SA STOLA
    const kickBtn = document.createElement("button");
    kickBtn.type = "button";
    kickBtn.textContent = "👢 Izbaci sa stola (Kick)";
    kickBtn.style.cssText =
      "width:100%;padding:9px;border:none;border-radius:10px;background:rgba(255,152,0,0.9);color:#fff;font-weight:700;cursor:pointer;";
    kickBtn.onclick = async () => {
      if (!confirm("Izbaciti igrača " + p.name + " sa stola?")) return;
      if (typeof DB_URL !== "undefined" && DB_URL && p.id && p.id !== "me") {
        await fetch(DB_URL + "/players/" + encodeURIComponent(p.id) + ".json", { method: "DELETE" }).catch(() => {});
      }
      modal.classList.remove("active");
      alert("👢 Igrač " + p.name + " je izbačen sa stola.");
    };
    bossBox.appendChild(kickBtn);

    // 4. TRAJNI BAN + IP BAN
    const banBtn = document.createElement("button");
    banBtn.type = "button";
    banBtn.textContent = "🚫 BANUJ + IP ADRESU";
    banBtn.style.cssText =
      "width:100%;padding:10px;border:none;border-radius:10px;background:linear-gradient(135deg,#ff1744,#b71c1c);color:#fff;font-weight:800;cursor:pointer;";
    banBtn.onclick = async () => {
      if (!confirm("⚠️ TRAJNO banovati igrača " + p.name + " i njegovu IP adresu?")) return;
      if (typeof DB_URL === "undefined" || !DB_URL) return;

      const safeKey = makeSafeKey(p.name);
      try {
        let targetIp = p.ip || "";
        if (!targetIp) {
          const ipRes = await fetch(DB_URL + "/user_ips/" + encodeURIComponent(safeKey) + ".json");
          const ipData = await ipRes.json();
          if (ipData && ipData.ip) targetIp = ipData.ip;
          else if (typeof ipData === "string") targetIp = ipData;
        }

        await fetch(DB_URL + "/bans/" + encodeURIComponent(safeKey) + ".json", {
          method: "PUT",
          body: JSON.stringify({
            name: p.name,
            ip: targetIp || "",
            active: true,
            permanent: true,
            until: Date.now() + 100 * 365 * 24 * 60 * 60 * 1000,
            bannedAt: Date.now(),
            by: currentUser.name || "BOSS"
          })
        });

        if (targetIp) {
          const safeIp = makeSafeIpKey(targetIp);
          await fetch(DB_URL + "/banned_ips/" + encodeURIComponent(safeIp) + ".json", {
            method: "PUT",
            body: JSON.stringify({
              ip: targetIp,
              name: p.name,
              active: true,
              permanent: true,
              bannedAt: Date.now()
            })
          });
        }

        if (p.id && p.id !== "me") {
          await fetch(DB_URL + "/players/" + encodeURIComponent(p.id) + ".json", { method: "DELETE" });
        }

        modal.classList.remove("active");
        alert("🚫 Igrač " + p.name + (targetIp ? " (IP: " + targetIp + ")" : "") + " je trajno banovan!");
      } catch (err) {
        alert("Greška pri banovanju igrača.");
      }
    };
    bossBox.appendChild(banBtn);

    actions.appendChild(bossBox);
  }

  const obs = new MutationObserver(() => injectBossButtonsIntoProfile());
  obs.observe(document.body, { childList: true, subtree: true, attributes: true });
  setInterval(injectBossButtonsIntoProfile, 300);
})();
// === 3D BRAON I ZLATNE CIPELICE (PRODAVNICA + KRUPNA ANIMACIJA ŠUTIRANJA + IZBACIVANJE IZ SOBE) ===
(function initShoesSystem() {
  const SHOE_PACK_REWARDS = {
    mini:  { normal: 3,   gold: 0 },
    std:   { normal: 8,   gold: 0 },
    pop:   { normal: 18,  gold: 0 },
    pro:   { normal: 40,  gold: 1 },
    mega:  { normal: 75,  gold: 3 },
    kings: { normal: 120, gold: 6 }
  };

  function isBossUser() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    const low = String(currentUser.name || "").trim().toLowerCase();
    return Boolean(
      currentUser.isBoss === true ||
      currentUser.coins === Infinity ||
      Number(currentUser.rankId) === 99 ||
      low === "boss" ||
      low === "duki"
    );
  }

  function makeSafeKey(name) {
    return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
  }

  // 3D SVG ikonica cipelice (braon ili zlatna, identična referenci sa belim đonom i pertlama)
  function getShoeSVG(type, sizePx) {
    const isGold = type === "gold";
    const id = "shoe_" + type + "_" + Math.floor(Math.random() * 99999);
    const cTop = isGold ? "#fff59d" : "#ff9e40";
    const cMid = isGold ? "#ffd700" : "#d86c1f";
    const cDark = isGold ? "#b28704" : "#8d3b08";
    const cOut = isGold ? "#5c4300" : "#4a1c03";
    const sole = isGold ? "#fffde7" : "#f5f5f5";

    return (
      '<svg width="' + sizePx + '" height="' + sizePx + '" viewBox="0 0 120 120" fill="none" xmlns="http://w3.org" style="display:inline-block;vertical-align:middle;filter:drop-shadow(0 6px 10px rgba(0,0,0,0.65));">' +
        '<defs>' +
          '<linearGradient id="' + id + '" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="' + cTop + '"/>' +
            '<stop offset="50%" stop-color="' + cMid + '"/>' +
            '<stop offset="100%" stop-color="' + cDark + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        /* Đon (beli zaobljeni) */
        '<path d="M16 84 C16 78, 104 78, 106 86 C108 94, 96 98, 62 98 C28 98, 16 93, 16 84 Z" fill="' + sole + '" stroke="' + cOut + '" stroke-width="3.5"/>' +
        '<path d="M18 87 Q60 92 104 87" stroke="#cfd8dc" stroke-width="2.5" stroke-linecap="round"/>' +
        /* Glavni deo čizmice-cipele */
        '<path d="M24 82 L26 36 C26 30, 34 27, 44 28 L56 30 C60 31, 61 42, 65 50 C72 56, 96 58, 102 68 C105 74, 104 81, 100 83 C76 86, 42 86, 24 82 Z" fill="url(#' + id + ')" stroke="' + cOut + '" stroke-width="3.5" stroke-linejoin="round"/>' +
        /* Gornji mekani rub oko članka */
        '<path d="M25 35 C25 28, 58 28, 58 35 C58 41, 25 41, 25 35 Z" fill="' + cTop + '" stroke="' + cOut + '" stroke-width="3"/>' +
        /* Ojačanje na prstima (kapica) */
        '<path d="M76 58 C90 60, 101 65, 102 76 C92 79, 80 78, 74 71 C71 67, 72 61, 76 58 Z" fill="' + cTop + '" fill-opacity="0.45"/>' +
        /* Pertle (3 bele linije) */
        '<path d="M56 44 L67 42" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M59 52 L71 50" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M64 60 L76 57" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>' +
        (isGold
          ? '<circle cx="88" cy="40" r="3" fill="#fff9c4"/><path d="M88 32 L88 48 M80 40 L96 40" stroke="#fff9c4" stroke-width="2" stroke-linecap="round"/>'
          : '') +
      '</svg>'
    );
  }

  // Stilovi za krupnu animaciju šutiranja i tresenje avatara
  const animCss = document.createElement("style");
  animCss.textContent = [
    "@keyframes nkShoeKickFly {",
    "  0%   { transform: translate(-50%, -50%) scale(0.35) rotate(-55deg); opacity: 0; }",
    "  30%  { transform: translate(-50%, -50%) scale(1.25) rotate(-32deg); opacity: 1; }",
    "  55%  { transform: translate(-50%, -50%) scale(1.35) rotate(18deg); opacity: 1; }",
    "  75%  { transform: translate(-50%, -50%) scale(1.15) rotate(-6deg); opacity: 1; }",
    "  100% { transform: translate(-50%, -50%) scale(0.5) rotate(25deg); opacity: 0; }",
    "}",
    "@keyframes nkSeatKickedShake {",
    "  0%, 100% { transform: translate(0, 0) rotate(0deg); }",
    "  20% { transform: translate(16px, -10px) rotate(14deg) scale(1.08); }",
    "  40% { transform: translate(-14px, 8px) rotate(-12deg); }",
    "  60% { transform: translate(12px, -6px) rotate(9deg); }",
    "  80% { transform: translate(-8px, 4px) rotate(-5deg); }",
    "}",
    ".nk-flying-shoe-fx { position: fixed; z-index: 100000; pointer-events: none; animation: nkShoeKickFly 1.15s cubic-bezier(.22,1.25,.36,1) forwards; }",
    ".nk-seat-kicked { animation: nkSeatKickedShake 0.65s ease-in-out; }"
  ].join("\n");
  document.head.appendChild(animCss);

  // Inicijalizacija stanja cipelica za trenutnog korisnika
  function ensureUserShoes() {
    if (typeof currentUser === "undefined" || !currentUser) return { normal: 0, gold: 0 };
    if (isBossUser()) {
      currentUser.normalShoes = Infinity;
      currentUser.goldShoes = Infinity;
      return { normal: Infinity, gold: Infinity };
    }
    const sKey = currentUser.storageKey || makeSafeKey(currentUser.name);
    if (typeof currentUser.normalShoes !== "number") {
      currentUser.normalShoes = Number(localStorage.getItem("nkc_shoes_norm_" + sKey)) || 0;
    }
    if (typeof currentUser.goldShoes !== "number") {
      currentUser.goldShoes = Number(localStorage.getItem("nkc_shoes_gold_" + sKey)) || 0;
    }
    return { normal: currentUser.normalShoes, gold: currentUser.goldShoes };
  }

  function saveUserShoes() {
    if (typeof currentUser === "undefined" || !currentUser || isBossUser()) return;
    const sKey = currentUser.storageKey || makeSafeKey(currentUser.name);
    localStorage.setItem("nkc_shoes_norm_" + sKey, String(currentUser.normalShoes || 0));
    localStorage.setItem("nkc_shoes_gold_" + sKey, String(currentUser.goldShoes || 0));
    if (typeof DB_URL !== "undefined" && DB_URL && sKey) {
      fetch(DB_URL + "/members/" + encodeURIComponent(sKey) + "/shoes.json", {
        method: "PUT",
        body: JSON.stringify({ normal: currentUser.normalShoes || 0, gold: currentUser.goldShoes || 0 })
      }).catch(() => {});
    }
  }

    // Krupna animacija gde cipelica POLETI od bacača, preleti preko stola i ŠUTNE metu!
    // Zvučni efekat šutiranja (fijuk leta + snažan udarac "BUM!")
  function playShoeKickSound(type) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});

      const now = ctx.currentTime;

      // 1. Fijuk cipelice kroz vazduh (0.0s -> 0.45s)
      const whooshOsc = ctx.createOscillator();
      const whooshGain = ctx.createGain();
      whooshOsc.type = "sine";
      whooshOsc.frequency.setValueAtTime(520, now);
      whooshOsc.frequency.exponentialRampToValueAtTime(160, now + 0.45);
      whooshGain.gain.setValueAtTime(0.01, now);
      whooshGain.gain.linearRampToValueAtTime(0.18, now + 0.2);
      whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      whooshOsc.connect(whooshGain);
      whooshGain.connect(ctx.destination);
      whooshOsc.start(now);
      whooshOsc.stop(now + 0.5);

      // 2. Snažan udarac u trenutku pogotka (na 0.52s)
      const hitTime = now + 0.52;
      const punchOsc = ctx.createOscillator();
      const punchGain = ctx.createGain();
      punchOsc.type = "triangle";
      punchOsc.frequency.setValueAtTime(190, hitTime);
      punchOsc.frequency.exponentialRampToValueAtTime(42, hitTime + 0.28);
      punchGain.gain.setValueAtTime(0.55, hitTime);
      punchGain.gain.exponentialRampToValueAtTime(0.001, hitTime + 0.32);
      punchOsc.connect(punchGain);
      punchGain.connect(ctx.destination);
      punchOsc.start(hitTime);
      punchOsc.stop(hitTime + 0.34);

      // 3. Ako je Zlatna cipelica -> dodaj i kraljevski zlatni odjek
      if (type === "gold") {
        const chimeOsc = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chimeOsc.type = "sine";
        chimeOsc.frequency.setValueAtTime(880, hitTime + 0.05);
        chimeOsc.frequency.exponentialRampToValueAtTime(1320, hitTime + 0.45);
        chimeGain.gain.setValueAtTime(0.25, hitTime + 0.05);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, hitTime + 0.5);
        chimeOsc.connect(chimeGain);
        chimeGain.connect(ctx.destination);
        chimeOsc.start(hitTime + 0.05);
        chimeOsc.stop(hitTime + 0.52);
      }
    } catch (e) {}
  }

  function playShoeKickAnimation(targetName, type, fromName) {
    let startX = window.innerWidth / 2;
    let startY = window.innerHeight / 2;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let targetSeat = null;

    const cleanTarget = String(targetName || "").trim().toLowerCase();
    const cleanFrom = String(fromName || "").trim().toLowerCase();

    document.querySelectorAll("#seatsContainer .seat").forEach(seat => {
      const nm = seat.querySelector(".seat-name-tag");
      if (!nm) return;
      const seatName = nm.textContent.trim().toLowerCase();
      const r = seat.getBoundingClientRect();

      if (seatName === cleanTarget) {
        targetSeat = seat;
        targetX = r.left + r.width / 2;
        targetY = r.top + r.height / 2;
      }
      if (cleanFrom && seatName === cleanFrom) {
        startX = r.left + r.width / 2;
        startY = r.top + r.height / 2;
      }
    });

    // Ako su početna i krajnja tačka iste, kreni sa suprotne strane stola
    if (Math.abs(startX - targetX) < 20 && Math.abs(startY - targetY) < 20) {
      startX = window.innerWidth - targetX;
      startY = window.innerHeight - targetY;
    }

    const dx = targetX - startX;
    const dy = targetY - startY;
    const faceLeft = dx < 0;

    const fx = document.createElement("div");
    fx.style.cssText =
      "position:fixed;left:" + startX + "px;top:" + startY + "px;z-index:100000;pointer-events:none;" +
      "transform:translate(-50%,-50%) scale(0.45);opacity:0;";
    fx.innerHTML =
      '<div style="transform:' + (faceLeft ? "scaleX(-1)" : "scaleX(1)") + ';">' +
        getShoeSVG(type, 132) +
      "</div>";
    document.body.appendChild(fx);

    // 1. Faza: Kreni od bacača, porasti i zaleti se preko stola prema meti
    requestAnimationFrame(() => {
      fx.style.transition = "transform 0.55s cubic-bezier(.18,.89,.32,1.15), opacity 0.15s ease-out";
      fx.style.opacity = "1";
      fx.style.transform =
        "translate(calc(-50% + " + (dx * 0.88) + "px), calc(-50% + " + (dy * 0.88) + "px)) scale(1.25) rotate(" + (faceLeft ? "22deg" : "-22deg") + ")";
    });

    // 2. Faza: Zamah i snažan ŠUT u igrača + tekst eksplozije
    setTimeout(() => {
      fx.style.transition = "transform 0.16s ease-in";
      fx.style.transform =
        "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(1.42) rotate(" + (faceLeft ? "-26deg" : "26deg") + ")";

      const hitLabel = document.createElement("div");
      hitLabel.textContent = type === "gold" ? "💥 IZBAČEN!" : "💥 ŠUT OPOMENE!";
      hitLabel.style.cssText =
        "position:fixed;left:" + targetX + "px;top:" + (targetY - 58) + "px;transform:translate(-50%,-50%) scale(0.7);" +
        "z-index:100001;pointer-events:none;font-weight:900;font-size:1.05rem;white-space:nowrap;" +
        "color:" + (type === "gold" ? "#ffd700" : "#ff9100") + ";text-shadow:0 2px 8px #000;" +
        "transition:transform 0.35s ease-out, opacity 0.4s ease-out;";
      document.body.appendChild(hitLabel);
      requestAnimationFrame(() => {
        hitLabel.style.transform = "translate(-50%,-85%) scale(1.15)";
      });
      setTimeout(() => { hitLabel.style.opacity = "0"; }, 650);
      setTimeout(() => hitLabel.remove(), 1100);

      if (targetSeat) {
        targetSeat.classList.remove("nk-seat-kicked");
        void targetSeat.offsetWidth;
        targetSeat.classList.add("nk-seat-kicked");
      }
    }, 540);

    // 3. Faza: Odbijanje i nestanak posle šuta
    setTimeout(() => {
      fx.style.transition = "transform 0.35s ease-out, opacity 0.35s ease-out";
      fx.style.opacity = "0";
      fx.style.transform =
        "translate(calc(-50% + " + (dx + (faceLeft ? 35 : -35)) + "px), calc(-50% + " + (dy - 30) + "px)) scale(0.6) rotate(" + (faceLeft ? "15deg" : "-15deg") + ")";
    }, 760);

    setTimeout(() => fx.remove(), 1150);
  }


  // Slanje efekta u Firebase tako da svi u sobi vide šutiranje uživo (i da Zlatna izbaci igrača iz sobe)
  let lastHandledKickId = "";
  async function triggerShoeAttack(targetPlayer, type) {
    const shoes = ensureUserShoes();
    const field = type === "gold" ? "goldShoes" : "normalShoes";

    if (!isBossUser()) {
      if ((shoes[type] || 0) <= 0) {
        alert(
          type === "gold"
            ? "Nemaš Zlatnih cipelica! Kupi paket Pro Club, Mega Rich ili King's Vault u prodavnici."
            : "Nemaš Običnih cipelica! Kupi paket u Klub Prodavnici."
        );
        return;
      }
      currentUser[field] = Math.max(0, (currentUser[field] || 0) - 1);
      saveUserShoes();
    }

    const eventId = "kick_" + Date.now() + "_" + Math.floor(Math.random() * 9999);
    lastHandledKickId = eventId;

    playShoeKickAnimation(targetPlayer.name, type, currentUser.name);

    if (typeof addSystemMsg === "function") {
      addSystemMsg(
        type === "gold"
          ? "👢✨ " + currentUser.name + " je ZLATNOM CIPELICOM izbacio igrača " + targetPlayer.name + " iz sobe!"
          : "👟 " + currentUser.name + " je šutnuo cipelicom igrača " + targetPlayer.name + " kao opomenu!"
      );
    }

    if (typeof DB_URL !== "undefined" && DB_URL) {
      // Upiši događaj u bazu da svi za stolom vide animaciju (i da pogođeni bude izbačen ako je zlatna)
      await fetch(DB_URL + "/last_shoe_kick.json", {
        method: "PUT",
        body: JSON.stringify({
          id: eventId,
          from: currentUser.name,
          to: targetPlayer.name,
          type: type,
          ts: Date.now()
        })
      }).catch(() => {});

      // Ako je ZLATNA cipelica -> obriši igrača iz trenutne sobe (/players/)
      if (type === "gold" && targetPlayer.id && targetPlayer.id !== "me") {
        await fetch(DB_URL + "/players/" + encodeURIComponent(targetPlayer.id) + ".json", {
          method: "DELETE"
        }).catch(() => {});
      }
    }
  }

  // Osluškuj šutiranje uživo za sve igrače u sobi
  setInterval(() => {
    if (typeof DB_URL === "undefined" || !DB_URL || typeof currentUser === "undefined" || !currentUser) return;
    fetch(DB_URL + "/last_shoe_kick.json")
      .then(r => r.json())
      .then(ev => {
        if (!ev || !ev.id || ev.id === lastHandledKickId) return;

        if (Date.now() - Number(ev.ts || 0) > 8000) {
          lastHandledKickId = ev.id;
          return;
        }
        lastHandledKickId = ev.id;
        playShoeKickAnimation(ev.to, ev.type || "normal", ev.from);


        // Ako sam JA pogođen zlatnom cipelicom (i nisam BOSS) -> izbaci me iz ove sobe!
        const amITarget = String(ev.to || "").trim().toLowerCase() === String(currentUser.name || "").trim().toLowerCase();
        if (ev.type === "gold" && amITarget && !isBossUser()) {
          setTimeout(() => {
            alert("👢✨ Izbačeni ste iz ove sobe Zlatnom cipelicom od strane igrača " + ev.from + "!");
            location.reload();
          }, 900);
        }
      })
      .catch(() => {});
  }, 1500);

  // 1. DOPUNI PRODAVNICU (renderShop) SA CIPELICAMA UZ PAKETE
  function patchShopWithShoes() {
    if (typeof window.renderShop !== "function" || window.renderShop._shoesPatched) return;
    const origRenderShop = window.renderShop;

    window.renderShop = function() {
      origRenderShop.apply(this, arguments);
      ensureUserShoes();

      const coinList = document.getElementById("coinList");
      if (!coinList || typeof COIN_PACKAGES === "undefined") return;

      const cards = coinList.querySelectorAll(".shop-card");
      COIN_PACKAGES.forEach((pkg, idx) => {
        const card = cards[idx];
        const reward = SHOE_PACK_REWARDS[pkg.id];
        if (!card || !reward) return;

        const labelDiv = card.querySelector("div");
        if (labelDiv && !labelDiv.querySelector(".nk-shoe-bonus-tag")) {
          const tag = document.createElement("div");
          tag.className = "nk-shoe-bonus-tag";
          tag.style.cssText = "margin-top:4px;font-size:0.82rem;color:#ffd54f;display:flex;align-items:center;gap:8px;flex-wrap:wrap;";
          tag.innerHTML =
            "+ " + getShoeSVG("normal", 22) + " <b>" + reward.normal + "</b> običnih" +
            (reward.gold > 0 ? " + " + getShoeSVG("gold", 22) + " <b>" + reward.gold + "</b> zlatnih" : "");
          labelDiv.appendChild(tag);
        }

        const btn = card.querySelector("button");
        if (btn && !btn._shoeBuyBound) {
          const prevClick = btn.onclick;
          btn.onclick = function() {
            if (typeof prevClick === "function") prevClick.apply(this, arguments);
            if (!isBossUser()) {
              currentUser.normalShoes = (Number(currentUser.normalShoes) || 0) + reward.normal;
              currentUser.goldShoes = (Number(currentUser.goldShoes) || 0) + reward.gold;
              saveUserShoes();
            }
          };
          btn._shoeBuyBound = true;
        }
      });
    };
    window.renderShop._shoesPatched = true;
  }

  // 2. DODAJ DUGMIĆE ZA ŠUTIRANJE I ZLATNU CIPELICU KADA DODIRNEŠ IGRAČA ZA STOLOM
  function injectShoeButtonsInProfile() {
    const modal = document.getElementById("profileModal");
    const actions = document.getElementById("profActions");
    if (!modal || !actions || !modal.classList.contains("active")) return;
    if (/ubaci sliku|ukloni sliku/i.test(actions.textContent || "")) return;
    if (document.getElementById("nkShoeActionRow")) return;

    const nameEl = document.getElementById("profName");
    if (!nameEl) return;
    const clone = nameEl.cloneNode(true);
    clone.querySelectorAll("svg, span, img").forEach(el => el.remove());
    const targetName = (clone.textContent || "").trim();
    if (!targetName || targetName.toLowerCase() === String(currentUser?.name || "").trim().toLowerCase()) return;

    let targetPlayer = { name: targetName, id: "" };
    if (Array.isArray(players)) {
      const found = players.find(pl => pl && pl.name && pl.name.trim().toLowerCase() === targetName.toLowerCase());
      if (found) targetPlayer = found;
    }

    const shoes = ensureUserShoes();
    const normTxt = isBossUser() ? "∞" : shoes.normal;
    const goldTxt = isBossUser() ? "∞" : shoes.gold;

    const row = document.createElement("div");
    row.id = "nkShoeActionRow";
    row.style.cssText = "display:flex;gap:8px;margin-top:8px;width:100%;";

    const btnNorm = document.createElement("button");
    btnNorm.type = "button";
    btnNorm.style.cssText =
      "flex:1;padding:8px 6px;border:none;border-radius:10px;background:linear-gradient(135deg,#e65100,#bf360c);color:#fff;font-weight:700;font-size:0.78rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;";
    btnNorm.innerHTML = getShoeSVG("normal", 22) + " Šutni (" + normTxt + ")";
    btnNorm.onclick = () => {
      modal.classList.remove("active");
      triggerShoeAttack(targetPlayer, "normal");
    };

    const btnGold = document.createElement("button");
    btnGold.type = "button";
    btnGold.style.cssText =
      "flex:1;padding:8px 6px;border:none;border-radius:10px;background:linear-gradient(135deg,#ffd700,#ff8f00);color:#1a1000;font-weight:800;font-size:0.78rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;";
    btnGold.innerHTML = getShoeSVG("gold", 22) + " Izbaci (" + goldTxt + ")";
    btnGold.onclick = () => {
      modal.classList.remove("active");
      triggerShoeAttack(targetPlayer, "gold");
    };

    row.appendChild(btnNorm);
    row.appendChild(btnGold);

    const bossBox = document.getElementById("nkBossSeatActions");
    if (bossBox) actions.insertBefore(row, bossBox);
    else actions.appendChild(row);
  }

  patchShopWithShoes();
  setTimeout(patchShopWithShoes, 800);
  const obs = new MutationObserver(() => injectShoeButtonsInProfile());
  obs.observe(document.body, { childList: true, subtree: true, attributes: true });
  setInterval(() => {
    patchShopWithShoes();
    injectShoeButtonsInProfile();
  }, 400);
})();
// === SAKRIJ SISTEMSKE PORUKE IZ ČETA (ULAZAK U SOBU, IZLAZAK, ŠUTIRANJE CIPELICOM) ===
(function cleanChatSystemSpam() {
  const BLOCKED_CHAT_PATTERNS = /šutnuo cipelicom|sutnuo cipelicom|zlatnom cipelicom|ušao je u sobu|usao je u sobu|ušla je u sobu|usla je u sobu|pridružio se|pridruzio se|napustio sobu|izašao iz sobe|izasao iz sobe|izbačen iz sobe|izbacen iz sobe/i;

  // 1. Presretni addSystemMsg funkciju da te poruke uopšte ne upisuje u čet
  function wrapSystemMsg() {
    if (typeof window.addSystemMsg !== "function" || window.addSystemMsg._filtered) return;
    const origAddSys = window.addSystemMsg;
    window.addSystemMsg = function(text) {
      if (BLOCKED_CHAT_PATTERNS.test(String(text || ""))) return;
      return origAddSys.apply(this, arguments);
    };
    window.addSystemMsg._filtered = true;
  }

  // 2. Ukloni ako se neka od tih poruka ipak pojavi u starom ili novom četu
  function purgeChatNodes() {
    document.querySelectorAll("#chatMessages > div, #chatMessages p, .chat-msg, .sys-msg, [id*='Chat'] div").forEach(el => {
      if (el.children.length <= 2) {
        const txt = (el.textContent || "").trim();
        if (txt && txt.length < 180 && BLOCKED_CHAT_PATTERNS.test(txt)) {
          el.style.display = "none";
        }
      }
    });
  }

  wrapSystemMsg();
  purgeChatNodes();
  setInterval(() => {
    wrapSystemMsg();
    purgeChatNodes();
  }, 500);
})();
// === DUGME INBOX ODMAH UZ PROFIL ===
(function addTopHudInboxButton() {
  function findProfileButton() {
    return (
      document.getElementById("nkHudProfile") ||
      Array.from(document.querySelectorAll("button, a, div")).find(el => {
        if (el.id === "nkHudInbox") return false;
        const rect = el.getBoundingClientRect();
        return (
          rect.width > 18 &&
          rect.width < 260 &&
          rect.height > 14 &&
          rect.height < 95 &&
          rect.top >= 0 &&
          rect.top < 150 &&
          /profil|profile/i.test(el.textContent || "")
        );
      })
    );
  }

  function injectInboxBtn() {
    const profBtn = findProfileButton();
    let inboxBtn = document.getElementById("nkHudInbox");

    if (inboxBtn && profBtn && profBtn.parentElement && inboxBtn.parentElement !== profBtn.parentElement) {
      profBtn.parentElement.insertBefore(inboxBtn, profBtn);
      return;
    }
    if (inboxBtn || !profBtn || !profBtn.parentElement) return;

    const isMobile = window.innerWidth <= 650;
    inboxBtn = document.createElement("button");
    inboxBtn.type = "button";
    inboxBtn.id = "nkHudInbox";
    inboxBtn.style.cssText =
      "position:relative;display:inline-flex;align-items:center;justify-content:center;gap:5px;" +
      (isMobile ? "padding:6px 8px;" : "padding:6px 11px;margin-left:auto;") +
      "border-radius:12px;background:rgba(14,24,52,0.92);border:1px solid rgba(0,240,255,0.55);" +
      "color:#fff;font-size:0.78rem;font-weight:700;cursor:pointer;margin-right:4px;flex-shrink:0;z-index:9999;";

    inboxBtn.innerHTML =
      '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" stroke-width="2.2">' +
        '<rect x="2" y="4" width="20" height="16" rx="3"/>' +
        '<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>' +
      "</svg>" +
      (isMobile ? "" : "<span>Inbox</span>") +
      '<span id="nkInboxBadge" style="display:none;position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:#ff1744;color:#fff;font-size:0.72rem;font-weight:900;line-height:19px;text-align:center;">0</span>';

    inboxBtn.onclick = () => {
      if (typeof window.openMessengerPage === "function") {
        window.openMessengerPage(null);
      } else {
        document.getElementById("btnEnv")?.click();
      }
    };

    profBtn.parentElement.insertBefore(inboxBtn, profBtn);
  }

  function syncUnreadBadge() {
    const oldBadge = document.getElementById("envBadge");
    const newBadge = document.getElementById("nkInboxBadge");
    if (!newBadge || !oldBadge) return;
    const txt = (oldBadge.textContent || "").trim();
    const visible = oldBadge.style.display !== "none" && txt !== "" && txt !== "0";
    newBadge.textContent = txt || "0";
    newBadge.style.display = visible ? "inline-block" : "none";
  }

  injectInboxBtn();
  setInterval(() => {
    injectInboxBtn();
    syncUnreadBadge();
  }, 400);
})();
// === AUTOMATSKO OTKLJUČAVANJE ZVUKA NA PRVI DODIR EKRANA (BEZ BLOKIRANJA U CHROME-U) ===
(function autoUnlockGameAudio() {
  const createdContexts = [];
  const OrigAudioCtx = window.AudioContext || window.webkitAudioContext;

  // Prati sve AudioContext objekte koje igrica napravi
  if (OrigAudioCtx && !OrigAudioCtx._wrappedForUnlock) {
    function WrappedAudioContext() {
      const ctx = new OrigAudioCtx(...arguments);
      createdContexts.push(ctx);
      return ctx;
    }
    WrappedAudioContext.prototype = OrigAudioCtx.prototype;
    WrappedAudioContext._wrappedForUnlock = true;
    window.AudioContext = WrappedAudioContext;
    if (window.webkitAudioContext) window.webkitAudioContext = WrappedAudioContext;
  }

  function unlockAllAudio() {
    createdContexts.forEach(ctx => {
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
    });

    // Otključaj i HTML <audio> elemente jednim nečujnim impulsom
    document.querySelectorAll("audio").forEach(a => {
      if (a.paused && a.dataset.unlocked !== "1") {
        a.dataset.unlocked = "1";
      }
    });
  }

  ["touchstart", "touchend", "mousedown", "click", "keydown"].forEach(evt => {
    window.addEventListener(evt, unlockAllAudio, { passive: true });
  });
})();
  // Glasan i čist zvuk šutiranja prilagođen zvučnicima telefona i tableta
  let sharedKickAudioCtx = null;
  function getSharedAudioCtx() {
    if (!sharedKickAudioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) sharedKickAudioCtx = new Ctx();
    }
    if (sharedKickAudioCtx && sharedKickAudioCtx.state === "suspended") {
      sharedKickAudioCtx.resume().catch(() => {});
    }
    return sharedKickAudioCtx;
  }

  // Otključaj ga čim korisnik dodirne dugme za šutiranje
  document.addEventListener("touchstart", getSharedAudioCtx, { passive: true });
  document.addEventListener("click", getSharedAudioCtx, { passive: true });

  function playShoeKickSound(type) {
    try {
      const ctx = getSharedAudioCtx();
      if (!ctx) return;

      const now = ctx.currentTime;

      // 1. Glasni fijuk leta (900 Hz -> 260 Hz)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sawtooth";
      osc1.frequency.setValueAtTime(900, now);
      osc1.frequency.exponentialRampToValueAtTime(260, now + 0.42);
      gain1.gain.setValueAtTime(0.01, now);
      gain1.gain.linearRampToValueAtTime(0.35, now + 0.15);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.46);

      // 2. Glasan udarac "PLJAS / BUM!" u trenutku pogotka (0.48s)
      const hitAt = now + 0.48;
      const bufferSize = ctx.sampleRate * 0.25;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.06));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.85, hitAt);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, hitAt + 0.24);
      noise.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(hitAt);

      // 3. Dodatni zvučni udarac (520 Hz -> 140 Hz)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "square";
      osc2.frequency.setValueAtTime(520, hitAt);
      osc2.frequency.exponentialRampToValueAtTime(140, hitAt + 0.22);
      gain2.gain.setValueAtTime(0.45, hitAt);
      gain2.gain.exponentialRampToValueAtTime(0.001, hitAt + 0.25);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(hitAt);
      osc2.stop(hitAt + 0.26);

      // 4. Zlatni fanfare ton ako je Zlatna cipelica
      if (type === "gold") {
        const osc3 = ctx.createOscillator();
        const gain3 = ctx.createGain();
        osc3.type = "triangle";
        osc3.frequency.setValueAtTime(1046, hitAt + 0.05);
        osc3.frequency.setValueAtTime(1318, hitAt + 0.16);
        osc3.frequency.setValueAtTime(1568, hitAt + 0.27);
        gain3.gain.setValueAtTime(0.45, hitAt + 0.05);
        gain3.gain.exponentialRampToValueAtTime(0.001, hitAt + 0.55);
        osc3.connect(gain3);
        gain3.connect(ctx.destination);
        osc3.start(hitAt + 0.05);
        osc3.stop(hitAt + 0.56);
      }
    } catch (e) {}
  }
// === REAL-TIME SINHRONIZACIJA CIPELICA ZA SVE IGRAČE (FIREBASE SDK + AUTO-URL) ===
(function syncShoeKicksRealtime() {
  let cachedDbUrl = (typeof DB_URL !== "undefined" && DB_URL) ? DB_URL : "";

  function findFirebaseUrl() {
    if (cachedDbUrl) return cachedDbUrl;
    try {
      if (window.firebase && typeof firebase.app === "function") {
        const u = firebase.app().options && firebase.app().options.databaseURL;
        if (u) { cachedDbUrl = u.replace(/\/$/, ""); return cachedDbUrl; }
      }
    } catch (e) {}
    try {
      const entries = performance.getEntriesByType("resource") || [];
      for (let i = 0; i < entries.length; i++) {
        const m = String(entries[i].name || "").match(/^(https:\/\/[^\/]+(?:firebaseio\.com|firebasedatabase\.app))/i);
        if (m) { cachedDbUrl = m[1]; return cachedDbUrl; }
      }
    } catch (e) {}
    return "";
  }

  let audioCtx = null;
  function playKickBeep(isGold) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(850, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.45);
      gain.gain.setValueAtTime(0.45, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.52);

      if (isGold) {
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(1200, now + 0.25);
        osc2.frequency.setValueAtTime(1600, now + 0.4);
        gain2.gain.setValueAtTime(0.45, now + 0.25);
        gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.start(now + 0.25);
        osc2.stop(now + 0.66);
      }
    } catch (e) {}
  }

  function runShoeVisual(targetName, fromName, isGold) {
    let startX = window.innerWidth / 2;
    let startY = window.innerHeight / 2;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let targetSeat = null;

    const cleanTarget = String(targetName || "").trim().toLowerCase();
    const cleanFrom = String(fromName || "").trim().toLowerCase();

    document.querySelectorAll("#seatsContainer .seat").forEach(seat => {
      const nm = seat.querySelector(".seat-name-tag");
      if (!nm) return;
      const seatName = nm.textContent.trim().toLowerCase();
      const r = seat.getBoundingClientRect();
      if (seatName === cleanTarget) {
        targetSeat = seat;
        targetX = r.left + r.width / 2;
        targetY = r.top + r.height / 2;
      }
      if (cleanFrom && seatName === cleanFrom) {
        startX = r.left + r.width / 2;
        startY = r.top + r.height / 2;
      }
    });

    if (Math.abs(startX - targetX) < 20 && Math.abs(startY - targetY) < 20) {
      startX = window.innerWidth - targetX;
      startY = window.innerHeight - targetY;
    }

    const dx = targetX - startX;
    const dy = targetY - startY;
    const faceLeft = dx < 0;

    const cTop = isGold ? "#fff59d" : "#ff9e40";
    const cMid = isGold ? "#ffd700" : "#d86c1f";
    const cOut = isGold ? "#5c4300" : "#4a1c03";
    const sole = isGold ? "#fffde7" : "#f5f5f5";

    const fx = document.createElement("div");
    fx.style.cssText =
      "position:fixed;left:" + startX + "px;top:" + startY + "px;z-index:100000;pointer-events:none;" +
      "transform:translate(-50%,-50%) scale(0.45);opacity:0;";
    fx.innerHTML =
      '<div style="transform:' + (faceLeft ? "scaleX(-1)" : "scaleX(1)") + ';">' +
        '<svg width="132" height="132" viewBox="0 0 120 120" fill="none">' +
          '<path d="M16 84 C16 78, 104 78, 106 86 C108 94, 96 98, 62 98 C28 98, 16 93, 16 84 Z" fill="' + sole + '" stroke="' + cOut + '" stroke-width="3.5"/>' +
          '<path d="M24 82 L26 36 C26 30, 34 27, 44 28 L56 30 C60 31, 61 42, 65 50 C72 56, 96 58, 102 68 C105 74, 104 81, 100 83 C76 86, 42 86, 24 82 Z" fill="' + cMid + '" stroke="' + cOut + '" stroke-width="3.5"/>' +
          '<path d="M25 35 C25 28, 58 28, 58 35 C58 41, 25 41, 25 35 Z" fill="' + cTop + '" stroke="' + cOut + '" stroke-width="3"/>' +
          '<path d="M56 44 L67 42 M59 52 L71 50 M64 60 L76 57" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
        "</svg>" +
      "</div>";
    document.body.appendChild(fx);

    requestAnimationFrame(() => {
      fx.style.transition = "transform 0.55s cubic-bezier(.18,.89,.32,1.15), opacity 0.15s ease-out";
      fx.style.opacity = "1";
      fx.style.transform =
        "translate(calc(-50% + " + (dx * 0.88) + "px), calc(-50% + " + (dy * 0.88) + "px)) scale(1.25) rotate(" + (faceLeft ? "22deg" : "-22deg") + ")";
    });

    setTimeout(() => {
      fx.style.transition = "transform 0.16s ease-in";
      fx.style.transform =
        "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(1.42) rotate(" + (faceLeft ? "-26deg" : "26deg") + ")";
      if (targetSeat) {
        targetSeat.classList.remove("nk-seat-kicked");
        void targetSeat.offsetWidth;
        targetSeat.classList.add("nk-seat-kicked");
      }
    }, 540);

    setTimeout(() => {
      fx.style.transition = "transform 0.35s ease-out, opacity 0.35s ease-out";
      fx.style.opacity = "0";
    }, 760);
    setTimeout(() => fx.remove(), 1150);
  }

  function handleIncomingKick(ev) {
    if (!ev || !ev.id) return;
    const lastId = sessionStorage.getItem("nk_last_seen_kick") || "";
    if (ev.id === lastId) return;
    sessionStorage.setItem("nk_last_seen_kick", ev.id);

    if (Date.now() - Number(ev.ts || 0) > 15000) return;

    const isGold = ev.type === "gold";
    playKickBeep(isGold);
    runShoeVisual(ev.to, ev.from, isGold);

    const myName = (typeof currentUser !== "undefined" && currentUser && currentUser.name)
      ? String(currentUser.name).trim().toLowerCase()
      : "";
    const isBoss = typeof currentUser !== "undefined" && currentUser &&
      (currentUser.isBoss === true || currentUser.coins === Infinity || Number(currentUser.rankId) === 99 || myName === "boss" || myName === "duki");

    if (isGold && myName && String(ev.to || "").trim().toLowerCase() === myName && !isBoss) {
      setTimeout(() => {
        alert("👢✨ Izbačeni ste iz ove sobe Zlatnom cipelicom od strane igrača " + ev.from + "!");
        location.reload();
      }, 950);
    }
  }

  // Pošalji događaj u bazu čim se klikne na dugme "Šutni" ili "Izbaci"
  document.addEventListener("click", function(e) {
    const btn = e.target.closest("#nkShoeActionRow button");
    if (!btn) return;

    const isGold = /izbaci/i.test(btn.textContent || "");
    playKickBeep(isGold);

    const nameEl = document.getElementById("profName");
    let targetName = "";
    if (nameEl) {
      const cl = nameEl.cloneNode(true);
      cl.querySelectorAll("svg, span, img").forEach(x => x.remove());
      targetName = (cl.textContent || "").trim();
    }
    if (!targetName) return;

    const senderName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "BOSS";
    const evObj = {
      id: "sk_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
      from: senderName,
      to: targetName,
      type: isGold ? "gold" : "normal",
      ts: Date.now()
    };
    sessionStorage.setItem("nk_last_seen_kick", evObj.id);

    // 1. Pokušaj preko Firebase SDK-a
    try {
      if (window.firebase && typeof firebase.database === "function") {
        firebase.database().ref("shared_shoe_kick").set(evObj);
      }
    } catch (err) {}

    // 2. Pokušaj preko REST URL-a iz baze
    const dbBase = findFirebaseUrl();
    if (dbBase) {
      fetch(dbBase + "/shared_shoe_kick.json", {
        method: "PUT",
        body: JSON.stringify(evObj)
      }).catch(() => {});
    }
  }, true);

  // Slušaj dolazne udarce preko Firebase SDK-a (instant real-time)
  let sdkBound = false;
  function bindSdkListener() {
    if (sdkBound) return;
    try {
      if (window.firebase && typeof firebase.database === "function") {
        firebase.database().ref("shared_shoe_kick").on("value", snap => {
          handleIncomingKick(snap.val());
        });
        sdkBound = true;
      }
    } catch (err) {}
  }

  bindSdkListener();
  setInterval(() => {
    bindSdkListener();
    const dbBase = findFirebaseUrl();
    if (dbBase) {
      fetch(dbBase + "/shared_shoe_kick.json?t=" + Date.now())
        .then(r => r.json())
        .then(handleIncomingKick)
        .catch(() => {});
    }
  }, 1000);
})();
// === AUTOMATSKI KISS KISS KRUG (MIN. 3 IGRAČA + 10s LICITACIJA 20-40-60-80-100 + AUTO FLAŠA + 💋 / 💔) ===
(function initAutoKissKissSystem() {
  return;
  const CLICK_PRICES =[20, 40, 60, 80, 100];
  let currentRoundId = "";
  let myClicksThisRound = 0;
  let lastRoundAnimId = "";
  let turnIndex = 0;
  let isMasterRunning = false;

  const style = document.createElement("style");
  style.textContent = [
    "#btnSpin { display: none !important; }",
    "@keyframes nkHeartPop { 0% { transform: translate(-50%,-50%) scale(0.3); opacity: 0; } 35% { transform: translate(-50%,-50%) scale(1.25); opacity: 1; } 80% { transform: translate(-50%,-50%) scale(1.1); opacity: 1; } 100% { transform: translate(-50%,-50%) scale(0.7); opacity: 0; } }",
    ".nk-center-fx { position: fixed; left: 50%; top: 50%; z-index: 100005; pointer-events: none; animation: nkHeartPop 1.8s ease-out forwards; }"
  ].join("\n");
  document.head.appendChild(style);

  function ensureKissBanner() {
    let banner = document.getElementById("nkKissRoundBanner");
    if (banner) return banner;
    banner = document.createElement("div");
    banner.id = "nkKissRoundBanner";
        banner.style.cssText =
      "display:none;position:fixed;bottom:74px;left:50%;transform:translateX(-50%);z-index:9500;" +
      "width:min(92vw,340px);padding:8px 12px;border-radius:14px;box-sizing:border-box;" +
      "background:linear-gradient(135deg,rgba(20,8,38,0.94),rgba(55,10,48,0.94));" +
      "border:1.5px solid rgba(255,64,129,0.75);box-shadow:0 6px 20px rgba(0,0,0,0.7);" +
      "color:#fff;text-align:center;backdrop-filter:blur(8px);";
    banner.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
        '<div id="nkKissTurnTitle" style="font-size:0.82rem;font-weight:800;color:#ff80ab;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">💋 Spreman za okretanje...</div>' +
        '<div id="nkKissTimerRow" style="font-size:0.78rem;color:#ffd54f;font-weight:700;white-space:nowrap;">10s</div>' +
      '</div>' +
      '<button id="nkBoostChanceBtn" type="button" style="width:100%;padding:7px 10px;border:none;border-radius:10px;background:linear-gradient(135deg,#ff4081,#ff9100);color:#fff;font-weight:800;font-size:0.82rem;cursor:pointer;">🔥 Povećaj šansu</button>' +
      '<div id="nkLeaderInfo" style="margin-top:5px;font-size:0.72rem;color:#b2ebf2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Još niko nije ponudio šansu!</div>';

    return banner;
  }

  function showCenterEmoji(emoji, sizePx) {
    const el = document.createElement("div");
    el.className = "nk-center-fx";
    el.style.fontSize = (sizePx || 120) + "px";
    el.style.filter = "drop-shadow(0 6px 18px rgba(0,0,0,0.75))";
    el.textContent = emoji;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1850);
  }

  function wireRejectButton() {
    const actionBar = document.getElementById("actionBar");
    if (!actionBar || actionBar._nkRejectWired) return;
    actionBar.querySelectorAll("button").forEach(b => {
      if (/odbij|skip|ne|preskoči|preskoci/i.test(b.textContent || "")) {
        b.onclick = function(ev) {
          ev.stopPropagation();
          actionBar.classList.add("hidden");
          actionBar.style.display = "none";
          showCenterEmoji("💔", 130);
          if (typeof DB_URL !== "undefined") {
            fetch(DB_URL + "/kiss_round_result.json", {
              method: "PUT",
              body: JSON.stringify({ id: "res_" + Date.now(), result: "REJECT", ts: Date.now() })
            }).catch(() => {});
          }
        };
      }
    });
    actionBar._nkRejectWired = true;
  }

  document.addEventListener("click", async function(e) {
    const boostBtn = e.target.closest("#nkBoostChanceBtn");
    if (!boostBtn || typeof DB_URL === "undefined" || typeof currentUser === "undefined" || !currentUser) return;
    if (!currentRoundId || myClicksThisRound >= 5) return;

    const cost = CLICK_PRICES[myClicksThisRound] || 100;
    const isBoss = currentUser.coins === Infinity || currentUser.isBoss === true || Number(currentUser.rankId) === 99;

    if (!isBoss && Number(currentUser.coins || 0) < cost) {
      alert("Nemaš dovoljno novčića (" + cost + " 🪙) za ovaj klik!");
      return;
    }

    if (!isBoss) {
      currentUser.coins = Number(currentUser.coins || 0) - cost;
      if (typeof updateHeaderUI === "function") updateHeaderUI();
      if (typeof myDbKey !== "undefined" && myDbKey) {
        fetch(DB_URL + "/players/" + myDbKey + "/coins.json", {
          method: "PUT",
          body: JSON.stringify(currentUser.coins)
        }).catch(() => {});
      }
    }

    myClicksThisRound++;
    const myId = (typeof myDbKey !== "undefined" && myDbKey) ? myDbKey : (currentUser.storageKey || currentUser.name);

    await fetch(DB_URL + "/kiss_round/bids/" + encodeURIComponent(myId) + ".json", {
      method: "PUT",
      body: JSON.stringify({
        id: myId,
        name: currentUser.name,
        clicks: myClicksThisRound,
        totalSpent: CLICK_PRICES.slice(0, myClicksThisRound).reduce((a, b) => a + b, 0),
        ts: Date.now()
      })
    }).catch(() => {});

    showCenterEmoji("💖", 65);
  });

  async function runCoordinatorTick() {
    // POKREĆE SE SAMO AKO SU NAJMANJE 3 IGRAČA ZA STOLOM
    if (typeof DB_URL === "undefined" || !Array.isArray(players) || players.length < 3) {
      const b = document.getElementById("nkKissRoundBanner");
      if (b) b.style.display = "none";
      return;
    }

    const activePlayers = players.filter(p => p && p.name);
    if (activePlayers.length < 3) return;

    const sortedIds = activePlayers
      .map(p => (p.id === "me" && typeof myDbKey !== "undefined" && myDbKey) ? myDbKey : String(p.id || p.name))
      .sort();
    const myRealId = (typeof myDbKey !== "undefined" && myDbKey) ? myDbKey : String(currentUser?.name || "");
    const amICoordinator = sortedIds[0] === myRealId;

    const rRes = await fetch(DB_URL + "/kiss_round.json?t=" + Date.now()).then(r => r.json()).catch(() => null);
    const now = Date.now();

    if (amICoordinator && !isMasterRunning && (!rRes || (rRes.phase === "DONE" && now - Number(rRes.doneAt || 0) > 3500) || (now - Number(rRes.startedAt || 0) > 26000))) {
      isMasterRunning = true;
      const spinner = activePlayers[turnIndex % activePlayers.length];
      turnIndex++;
      const spinnerId = (spinner.id === "me" && typeof myDbKey !== "undefined" && myDbKey) ? myDbKey : (spinner.id || spinner.name);
      const newRound = {
        roundId: "rnd_" + now + "_" + Math.floor(Math.random() * 9999),
                phase: "BIDDING",
        spinnerId: spinnerId,
        spinnerName: spinner.name,
        spinnerGender: spinner.gender || "M",
        startedAt: now,
        endsAt: now + 10000

      };
      await fetch(DB_URL + "/kiss_round.json", {
        method: "PUT",
        body: JSON.stringify(newRound)
      }).catch(() => {});
      isMasterRunning = false;
      return;
    }

    if (!rRes || !rRes.roundId) return;

    // FAZA 1: 10 SEKUNDI ZA POVEĆANJE ŠANSE
    if (rRes.phase === "BIDDING") {
      if (currentRoundId !== rRes.roundId) {
        currentRoundId = rRes.roundId;
        myClicksThisRound = 0;
      }

      const secLeft = Math.max(0, Math.ceil((Number(rRes.endsAt) - now) / 1000));
      const banner = ensureKissBanner();
      banner.style.display = "block";
      document.getElementById("nkKissTurnTitle").textContent = "💋 " + rRes.spinnerName + " se sledeći ljubi!";
      document.getElementById("nkKissTimerRow").textContent = "⏳ " + secLeft + "s • Povećaj šansu za poljubac!";

      const amISpinner = String(rRes.spinnerName || "").trim().toLowerCase() === String(currentUser?.name || "").trim().toLowerCase();
      const boostBtn = document.getElementById("nkBoostChanceBtn");

      if (amISpinner) {
        boostBtn.disabled = true;
        boostBtn.style.opacity = "0.65";
        boostBtn.textContent = "🍾 Tvoja flaša se uskoro okreće...";
      } else if (myClicksThisRound >= 5) {
        boostBtn.disabled = true;
        boostBtn.style.opacity = "0.75";
        boostBtn.textContent = "✅ MAX ŠANSA DOSTIGNUTA [5/5]";
      } else {
        boostBtn.disabled = false;
        boostBtn.style.opacity = "1";
        const nextPrice = CLICK_PRICES[myClicksThisRound] || 100;
        boostBtn.textContent = "💖 Povećaj šansu (" + nextPrice + " 🪙) [" + myClicksThisRound + "/5]";
      }

            const spinGender = rRes.spinnerGender || (activePlayers.find(p => String(p.name).trim().toLowerCase() === String(rRes.spinnerName || "").trim().toLowerCase())?.gender) || "M";
      const bidObj = rRes.bids || {};
      const validBids = Object.values(bidObj).filter(b => {
        if (!b || !b.name) return false;
        const bLow = String(b.name).trim().toLowerCase();
        if (bLow === String(rRes.spinnerName || "").trim().toLowerCase()) return false;
        const pObj = activePlayers.find(p => String(p.name).trim().toLowerCase() === bLow);
        return pObj && pObj.gender !== spinGender;
      });
      validBids.sort((a, b) => (Number(b.clicks) - Number(a.clicks)) || (Number(a.ts) - Number(b.ts)));

      const leaderEl = document.getElementById("nkLeaderInfo");
      if (validBids.length > 0) {
        leaderEl.textContent = "🔥 Najveća šansa: " + validBids[0].name + " (" + validBids[0].clicks + "x)";
      } else {
        leaderEl.textContent = "Još niko suprotnog pola nije ponudio šansu!";
      }

      if (amICoordinator && now >= Number(rRes.endsAt)) {
        const oppCandidates = activePlayers.filter(p => String(p.name).trim().toLowerCase() !== String(rRes.spinnerName || "").trim().toLowerCase() && p.gender !== spinGender);
        const candidates = oppCandidates.length > 0 ? oppCandidates : activePlayers.filter(p => String(p.name).trim().toLowerCase() !== String(rRes.spinnerName || "").trim().toLowerCase());
        let winner = candidates[Math.floor(Math.random() * candidates.length)] || activePlayers[0];
        if (validBids.length > 0) {
          const topBidName = String(validBids[0].name).trim().toLowerCase();
          const matchedWinner = candidates.find(p => String(p.name).trim().toLowerCase() === topBidName);
          if (matchedWinner) winner = matchedWinner;
        }


        const winId = (winner.id === "me" && typeof myDbKey !== "undefined" && myDbKey) ? myDbKey : (winner.id || winner.name);
        await fetch(DB_URL + "/kiss_round.json", {
          method: "PATCH",
          body: JSON.stringify({
            phase: "SPINNING",
            winnerId: winId,
            winnerName: winner.name,
            spunAt: now
          })
        }).catch(() => {});
      }
    }

    // FAZA 2: AUTOMATSKO VRTENJE FLAŠE KA POBEDNIKU
    if (rRes.phase === "SPINNING") {
      const banner = document.getElementById("nkKissRoundBanner");
      if (banner) banner.style.display = "none";

      if (lastRoundAnimId !== rRes.roundId) {
        lastRoundAnimId = rRes.roundId;

              const targetIndex = activePlayers.findIndex(p => String(p.name).trim().toLowerCase() === String(rRes.winnerName || "").trim().toLowerCase());
      const targetPlayer = targetIndex !== -1 ? activePlayers[targetIndex] : activePlayers[0];

      if (targetIndex !== -1 && typeof currentRotation !== "undefined") {
        let targetAngle = targetIndex * (360 / activePlayers.length);
        const seats = document.querySelectorAll("#seatsContainer .seat");
        if (seats[targetIndex]) {
          const sx = parseFloat(seats[targetIndex].style.left) || 50;
          const sy = parseFloat(seats[targetIndex].style.top) || 50;
          targetAngle = (Math.atan2(sy - 50, sx - 50) * 180 / Math.PI) + 90;
        }
        const normTarget = ((targetAngle % 360) + 360) % 360;
        const normCurr = ((currentRotation % 360) + 360) % 360;
        const delta = ((normTarget - normCurr) + 360) % 360;
        currentRotation += 1440 + delta;
        const bw = document.getElementById("bottleWrapper");
        if (bw) bw.style.transform = "rotate(" + currentRotation + "deg)";
      }


        setTimeout(() => {
          const myLow = String(currentUser?.name || "").trim().toLowerCase();
          const spinLow = String(rRes.spinnerName || "").trim().toLowerCase();
          const winLow = String(rRes.winnerName || "").trim().toLowerCase();

          if (myLow === spinLow || myLow === winLow) {
            const partner = myLow === spinLow
              ? targetPlayer
              : activePlayers.find(p => String(p.name).trim().toLowerCase() === spinLow) || targetPlayer;
            if (typeof selectedTargetPlayer !== "undefined") selectedTargetPlayer = partner;

                      const actionBar = document.getElementById("actionBar");
          const promptEl = document.getElementById("actionPrompt");
          const btnKiss = document.getElementById("btnKiss");
          if (actionBar && promptEl) {
            actionBar.classList.remove("hidden");
            actionBar.style.display = "block";
            promptEl.innerHTML = "💋 <b>" + rRes.spinnerName + "</b> & <b>" + rRes.winnerName + "</b> — poljubac?";
            if (btnKiss) {
              btnKiss.style.display = "inline-block";
              btnKiss.onclick = function() {
                actionBar.classList.add("hidden");
                actionBar.style.display = "none";
                if (typeof DB_URL !== "undefined") {
                  fetch(DB_URL + "/kiss_round_result.json", {
                    method: "PUT",
                    body: JSON.stringify({
                      id: "res_" + Date.now(),
                      result: "KISS",
                      fromName: rRes.spinnerName,
                      toName: rRes.winnerName,
                      ts: Date.now()
                    })
                  }).catch(() => {});
                }
              };
            }
                     wireRejectButton();
        }
      }
   }, 3300);


      if (amICoordinator && now - Number(rRes.spunAt || now) > 11000) {
        const actionBar = document.getElementById("actionBar");
        if (actionBar) {
          actionBar.classList.add("hidden");
          actionBar.style.display = "none";
        }
         fetch(DB_URL + "/kiss_round.json", {
          method: "PATCH",
          body: JSON.stringify({ phase: "DONE", doneAt: now })
        }).catch(() => {});
      }
    }
  }
  }
  
          function flyKissBetweenPlayers(fromName, toName) {
    const seats = Array.from(document.querySelectorAll("#seatsContainer .seat"));
    const findSeat = (name) => seats.find(s => {
      const tag = s.querySelector(".seat-name, .seat-name-tag");
      return tag && tag.textContent.trim().toLowerCase().includes(String(name || "").trim().toLowerCase());
    });
    const fromSeat = findSeat(fromName);
    const toSeat = findSeat(toName);
    if (!fromSeat || !toSeat) {
      showCenterEmoji("💋", 130);
      return;
    }
    const r1 = fromSeat.getBoundingClientRect();
    const r2 = toSeat.getBoundingClientRect();
    const startX = r1.left + r1.width / 2;
    const startY = r1.top + r1.height / 2;
    const endX = r2.left + r2.width / 2;
    const endY = r2.top + r2.height / 2;

    const kissEl = document.createElement("div");
    kissEl.textContent = "💋";
    kissEl.style.cssText = `
      position: fixed;
      left: ${startX}px;
      top: ${startY}px;
      transform: translate(-50%, -50%) scale(0.6);
      font-size: 54px;
      z-index: 100010;
      pointer-events: none;
      filter: drop-shadow(0 0 18px rgba(255, 64, 129, 0.95));
      transition: left 1.15s cubic-bezier(0.22, 1, 0.36, 1), top 1.15s cubic-bezier(0.22, 1, 0.36, 1), transform 1.15s ease;
    `;
    document.body.appendChild(kissEl);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        kissEl.style.left = `${endX}px`;
        kissEl.style.top = `${endY}px`;
        kissEl.style.transform = "translate(-50%, -50%) scale(1.45)";
      });
    });

    setTimeout(() => {
      kissEl.textContent = "💖";
      kissEl.style.transform = "translate(-50%, -50%) scale(1.9)";
      kissEl.style.opacity = "0";
      kissEl.style.transition = "transform 0.45s ease, opacity 0.45s ease";
      setTimeout(() => kissEl.remove(), 460);
    }, 1150);
  }

  let lastResId = "";
  setInterval(() => {
    runCoordinatorTick();
    if (typeof DB_URL !== "undefined") {
      fetch(DB_URL + "/kiss_round_result.json?t=" + Date.now())
        .then(r => r.json())
        .then(res => {
          if (!res || !res.id || res.id === lastResId) return;
          lastResId = res.id;
          if (Date.now() - Number(res.ts || 0) > 8000) return;
          if (res.result === "REJECT") {
            showCenterEmoji("💔", 130);
          } else if (res.result === "KISS") {
            flyKissBetweenPlayers(res.fromName, res.toName);
          }
        })
        .catch(() => {});
    }
  }, 1000);
})();



// === POPRAVKA: UČITAJ AKTIVNE IGRAČE IZ BAZE / STOLICA DA BI SE FLAŠA AUTOMATSKI VRTELA KAD JE 3+ IGRAČA ===
const syncActiveSeatPlayers = function() {

  const seatNodes = Array.from(document.querySelectorAll("#seatsContainer .seat")).filter(s => {
    const nm = s.querySelector(".seat-name, .seat-name-tag");
    const txt = nm ? nm.textContent.trim() : "";
    return txt && !/slobodno|prazno|\+/i.test(txt);
  });

  if (seatNodes.length >= 3 && (typeof window.players === "undefined" || !Array.isArray(window.players) || window.players.length < 3)) {
    window.players = seatNodes.map((s, idx) => {
      const nm = s.querySelector(".seat-name, .seat-name-tag");
      const name = nm ? nm.textContent.trim() : ("Igrač " + (idx + 1));
      return {
        id: s.dataset.playerId || name.toLowerCase().replace(/[^a-z0-9]/g, "_"),
        name: name,
        seatIndex: idx
      };
    });
  }
}
syncActiveSeatPlayers();
setInterval(syncActiveSeatPlayers, 1000);




// === SAMOSTALNI AUTOMATSKI KISS KISS KRUG (MIN. 3 IGRAČA + 10s LICITACIJA 20-40-60-80-100 + AUTO FLAŠA + 💋 / 💔) ===
(function standaloneKissKissEngine() {
  return;
  const PRICES = new Array(20, 40, 60, 80, 100);


  let roundId = "";
  let myClicks = 0;
  let spunRoundId = "";
  let turnIdx = 0;
  let busy = false;
  let rotAngle = 0;

  function getSeatedPlayers() {
    const list = [];
    document.querySelectorAll("#seatsContainer > div, #seatsContainer .seat").forEach((seat, idx) => {
      const nmEl = seat.querySelector(".seat-name, .seat-name-tag, span, div");
      const raw = seat.textContent || "";
      const name = (nmEl ? nmEl.textContent : raw).trim().split("\n")[0].trim();
      const hasAvatar = Boolean(seat.querySelector("img"));
      if (hasAvatar && name && !/slobodno|prazno|\+/i.test(name)) {
        list.push({ name, seatIndex: idx, seatEl: seat });
      }
    });
    return list;
  }

  function showEmojiBurst(emoji, px) {
    const el = document.createElement("div");
    el.style.cssText =
      "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(0.3);z-index:100009;pointer-events:none;" +
      "font-size:" + (px || 125) + "px;filter:drop-shadow(0 6px 18px rgba(0,0,0,0.8));transition:all 0.45s ease-out;opacity:0;";
    el.textContent = emoji;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translate(-50%,-50%) scale(1.15)";
    });
    setTimeout(() => { el.style.opacity = "0"; }, 1350);
    setTimeout(() => el.remove(), 1850);
  }

  function getBanner() {
    let b = document.getElementById("nkAutoKissBox");
    if (b) return b;
    b = document.createElement("div");
    b.id = "nkAutoKissBox";
    b.style.cssText =
      "display:none;position:fixed;top:62px;left:50%;transform:translateX(-50%);z-index:9600;" +
      "width:92%;max-width:410px;padding:10px 14px;border-radius:16px;" +
      "background:linear-gradient(135deg,rgba(24,8,44,0.96),rgba(68,10,58,0.96));" +
      "border:1.5px solid #ff4081;box-shadow:0 8px 24px rgba(0,0,0,0.7);color:#fff;text-align:center;";
    b.innerHTML =
      '<div id="nkAkTitle" style="font-size:0.95rem;font-weight:800;color:#ff80ab;">💋 Spremamo rundu...</div>' +
      '<div id="nkAkTimer" style="font-size:0.8rem;color:#ffd54f;margin:3px 0 8px;font-weight:700;">⏳ 10s</div>' +
      '<button id="nkAkBoostBtn" type="button" style="width:100%;padding:9px 12px;border:none;border-radius:12px;background:linear-gradient(135deg,#ff4081,#f50057);color:#fff;font-weight:800;font-size:0.86rem;cursor:pointer;">💖 Povećaj šansu (20 🪙) [0/5]</button>' +
      '<div id="nkAkLeader" style="margin-top:6px;font-size:0.75rem;color:#b2ebf2;">Još niko nije ponudio šansu</div>';
    document.body.appendChild(b);
    return b;
  }

  document.addEventListener("click", async function(e) {
    const btn = e.target.closest("#nkAkBoostBtn");
    if (!btn || typeof DB_URL === "undefined" || !roundId || myClicks >= 5) return;

    const myName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "";
    if (!myName) return;

    const cost = PRICES[myClicks] || 100;
    const isBoss = currentUser.coins === Infinity || currentUser.isBoss === true || Number(currentUser.rankId) === 99;

    if (!isBoss && Number(currentUser.coins || 0) < cost) {
      alert("Nemaš dovoljno novčića (" + cost + " 🪙)!");
      return;
    }

    if (!isBoss) {
      currentUser.coins = Number(currentUser.coins || 0) - cost;
      if (typeof updateHeaderUI === "function") updateHeaderUI();
      if (typeof myDbKey !== "undefined" && myDbKey) {
        fetch(DB_URL + "/players/" + myDbKey + "/coins.json", {
          method: "PUT",
          body: JSON.stringify(currentUser.coins)
        }).catch(() => {});
      }
    }

    myClicks++;
    const safeKey = myName.trim().toLowerCase().replace(/[^a-z0-9]/g, "_");
    await fetch(DB_URL + "/auto_kiss_round/bids/" + safeKey + ".json", {
      method: "PUT",
      body: JSON.stringify({ name: myName, clicks: myClicks, ts: Date.now() })
    }).catch(() => {});

    showEmojiBurst("💖", 68);
  });

  async function tickAutoKiss() {
    if (typeof DB_URL === "undefined") return;
    const seated = getSeatedPlayers();
    if (seated.length < 3) {
      const b = document.getElementById("nkAutoKissBox");
      if (b) b.style.display = "none";
      return;
    }

    const myName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name.trim() : "";
    const sortedNames = seated.map(s => s.name.toLowerCase()).sort();
    const amILeader = myName && sortedNames[0] === myName.toLowerCase();

    const r = await fetch(DB_URL + "/auto_kiss_round.json?t=" + Date.now()).then(x => x.json()).catch(() => null);
    const now = Date.now();

    if (amILeader && !busy && (!r || (r.phase === "DONE" && now - Number(r.doneAt || 0) > 3500) || (now - Number(r.startedAt || 0) > 26000))) {
      busy = true;
      const spinner = seated[turnIdx % seated.length];
      turnIdx++;
      await fetch(DB_URL + "/auto_kiss_round.json", {
        method: "PUT",
        body: JSON.stringify({
          roundId: "akr_" + now + "_" + Math.floor(Math.random() * 9999),
          phase: "BIDDING",
          spinnerName: spinner.name,
          startedAt: now,
          endsAt: now + 10000
        })
      }).catch(() => {});
      busy = false;
      return;
    }

    if (!r || !r.roundId) return;

    if (r.phase === "BIDDING") {
      if (roundId !== r.roundId) {
        roundId = r.roundId;
        myClicks = 0;
      }

      const secLeft = Math.max(0, Math.ceil((Number(r.endsAt) - now) / 1000));
      const box = getBanner();
      box.style.display = "block";
      document.getElementById("nkAkTitle").textContent = "💋 " + r.spinnerName + " se sledeći ljubi!";
      document.getElementById("nkAkTimer").textContent = "⏳ " + secLeft + "s • Povećaj šansu za poljubac!";

      const isMeSpinner = myName.toLowerCase() === String(r.spinnerName || "").trim().toLowerCase();
      const btn = document.getElementById("nkAkBoostBtn");
      if (isMeSpinner) {
        btn.disabled = true;
        btn.style.opacity = "0.65";
        btn.textContent = "🍾 Tvoja flaša se uskoro okreće...";
      } else if (myClicks >= 5) {
        btn.disabled = true;
        btn.style.opacity = "0.75";
        btn.textContent = "✅ MAX ŠANSA [5/5]";
      } else {
        btn.disabled = false;
        btn.style.opacity = "1";
        btn.textContent = "💖 Povećaj šansu (" + (PRICES[myClicks] || 100) + " 🪙) [" + myClicks + "/5]";
      }

      const bids = Object.values(r.bids || {}).filter(b => b && b.name && b.name.toLowerCase() !== String(r.spinnerName || "").toLowerCase());
      bids.sort((a, b) => (Number(b.clicks) - Number(a.clicks)) || (Number(a.ts) - Number(b.ts)));
      document.getElementById("nkAkLeader").textContent =
        bids.length > 0 ? ("🔥 Najveća šansa: " + bids[0].name + " (" + bids[0].clicks + "/5 💖)") : "Još niko nije ponudio šansu!";

      if (amILeader && now >= Number(r.endsAt)) {
        const others = seated.filter(s => s.name.toLowerCase() !== String(r.spinnerName || "").trim().toLowerCase());
        let winner = others[Math.floor(Math.random() * others.length)] || seated[0];
        if (bids.length > 0) {
          const top = others.find(s => s.name.toLowerCase() === String(bids[0].name).trim().toLowerCase());
          if (top) winner = top;
        }
        await fetch(DB_URL + "/auto_kiss_round.json", {
          method: "PATCH",
          body: JSON.stringify({ phase: "SPINNING", winnerName: winner.name, spunAt: now })
        }).catch(() => {});
      }
    }

    if (r.phase === "SPINNING") {
      const box = document.getElementById("nkAutoKissBox");
      if (box) box.style.display = "none";

      if (spunRoundId !== r.roundId) {
        spunRoundId = r.roundId;
        const winSeat = seated.find(s => s.name.toLowerCase() === String(r.winnerName || "").trim().toLowerCase()) || seated[0];
        const totalSeats = document.querySelectorAll("#seatsContainer .seat").length || seated.length;
        const targetAngle = winSeat.seatIndex * (360 / totalSeats);
        rotAngle += 1440 + (targetAngle - (rotAngle % 360));

        const bw = document.getElementById("bottleWrapper");
        if (bw) {
          bw.style.transition = "transform 3.2s cubic-bezier(0.15, 0.85, 0.25, 1)";
          bw.style.transform = "rotate(" + rotAngle + "deg)";
        }

        setTimeout(() => {
          const myLow = myName.toLowerCase();
          const spinLow = String(r.spinnerName || "").trim().toLowerCase();
          const winLow = String(r.winnerName || "").trim().toLowerCase();
          if (myLow === spinLow || myLow === winLow) {
            const partnerName = myLow === spinLow ? r.winnerName : r.spinnerName;
            if (typeof players !== "undefined" && Array.isArray(players)) {
              const pObj = players.find(pl => pl && pl.name && pl.name.trim().toLowerCase() === partnerName.toLowerCase());
              if (pObj && typeof selectedTargetPlayer !== "undefined") selectedTargetPlayer = pObj;
            }
            const actionBar = document.getElementById("actionBar");
            const promptEl = document.getElementById("actionPrompt");
            const btnKiss = document.getElementById("btnKiss");
            if (actionBar && promptEl) {
              actionBar.classList.remove("hidden");
              actionBar.style.display = "block";
              promptEl.innerHTML = "💋 <b>" + r.spinnerName + "</b> & <b>" + r.winnerName + "</b> — Poljubac?";
              if (btnKiss) btnKiss.style.display = "inline-block";
              actionBar.querySelectorAll("button").forEach(b => {
                if (/odbij|skip|ne|preskoči|preskoci/i.test(b.textContent || "")) {
                  b.onclick = function(ev) {
                    ev.stopPropagation();

                  actionBar.classList.add("hidden");
                    actionBar.style.display = "none";
                    showEmojiBurst("💔", 130);
                    fetch(DB_URL + "/auto_kiss_reject.json", {
                      method: "PUT",
                      body: JSON.stringify({ id: "rej_" + Date.now(), ts: Date.now() })
                    }).catch(() => {});
                  };
                }
              });
            }
          }
        }, 3300);
      }

      if (amILeader && now - Number(r.spunAt || now) > 11000) {
        const actionBar = document.getElementById("actionBar");
        if (actionBar) {
          actionBar.classList.add("hidden");
          actionBar.style.display = "none";
        }
        await fetch(DB_URL + "/auto_kiss_round.json", {
          method: "PATCH",
          body: JSON.stringify({ phase: "DONE", doneAt: now })
        }).catch(() => {});
      }
    }
  }

  let lastRejId = "";
  setInterval(() => {
    tickAutoKiss();
    if (typeof DB_URL !== "undefined") {
      fetch(DB_URL + "/auto_kiss_reject.json?t=" + Date.now())
        .then(x => x.json())
        .then(rej => {
          if (!rej || !rej.id || rej.id === lastRejId) return;
          lastRejId = rej.id;
          if (Date.now() - Number(rej.ts || 0) < 8000) showEmojiBurst("💔", 130);
        })
        .catch(() => {});
    }
  }, 1000);
})();

// === POPRAVKA: AUTO-DETEKCIJA BAZE + PREPOZNAVANJE SVIH 3+ IGRAČA (I BEZ SLIKE) ===
(function fixAutoKissDbAndSeats() {
  

  let foundDbUrl = "";
  let fetchingCfg = false;

  function getDbUrl() {
    if (foundDbUrl) return foundDbUrl;
    if (typeof DB_URL !== "undefined" && DB_URL) { foundDbUrl = DB_URL; return foundDbUrl; }
    if (!fetchingCfg) {
      fetchingCfg = true;
      Promise.all([
        fetch("firebase-config.js").then(r => r.text()).catch(() => ""),
        fetch("game.js").then(r => r.text()).catch(() => ""),
        fetch("live-sync.js").then(r => r.text()).catch(() => "")
      ]).then(texts => {
        const all = texts.join("\n");
        const m = all.match(/https:\/\/[a-z0-9\-]+\.(?:firebaseio\.com|firebasedatabase\.app)/i);
        if (m) foundDbUrl = m[0];
      });
    }
    return foundDbUrl;
  }


    function getSeatedNow() {
    if (typeof players !== "undefined" && Array.isArray(players) && players.length > 0) {
      return players.filter(p => p && p.name).map((p, i) => ({ name: p.name.trim(), seatIndex: i }));
    }
    const list = [];
    document.querySelectorAll("#seatsContainer > div, #seatsContainer .seat").forEach((seat, idx) => {
      const raw = (seat.innerText || seat.textContent || "").trim();
      const firstLine = raw.split("\n").map(x => x.trim()).filter(Boolean)[0] || "";
      if (firstLine && firstLine !== "+" && !/slobodno|prazno/i.test(firstLine)) {
        list.push({ name: firstLine, seatIndex: idx, seatEl: seat });
      }
    });
    return list;
  }


  const PRICES = new Array(20, 40, 60, 80, 100);
  let roundId = "";
  let myClicks = 0;
  let spunRoundId = "";
  let turnIdx = 0;
  let busy = false;
  let rotAngle = 0;

  function showBurst(emoji, px) {
    const el = document.createElement("div");
    el.style.cssText =
      "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(0.3);z-index:100009;pointer-events:none;" +
      "font-size:" + (px || 125) + "px;filter:drop-shadow(0 6px 18px rgba(0,0,0,0.8));transition:all 0.45s ease-out;opacity:0;";
    el.textContent = emoji;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "translate(-50%,-50%) scale(1.15)";
    });
    setTimeout(() => { el.style.opacity = "0"; }, 1350);
    setTimeout(() => el.remove(), 1850);
  }

  function ensureBox() {
    let b = document.getElementById("nkAutoKissBox2");
    if (b) return b;
    b = document.createElement("div");
    b.id = "nkAutoKissBox2";
    b.style.cssText =
      "display:none;position:fixed;top:98px;left:50%;transform:translateX(-50%);z-index:9600;" +
      "width:92%;max-width:410px;padding:10px 14px;border-radius:16px;" +
      "background:linear-gradient(135deg,rgba(24,8,44,0.96),rgba(68,10,58,0.96));" +
      "border:1.5px solid #ff4081;box-shadow:0 8px 24px rgba(0,0,0,0.7);color:#fff;text-align:center;";
    b.innerHTML =
      '<div id="nkAkTitle2" style="font-size:0.95rem;font-weight:800;color:#ff80ab;">💋 Spremamo rundu...</div>' +
      '<div id="nkAkTimer2" style="font-size:0.8rem;color:#ffd54f;margin:3px 0 8px;font-weight:700;">⏳ 10s</div>' +
      '<button id="nkAkBoostBtn2" type="button" style="width:100%;padding:9px 12px;border:none;border-radius:12px;background:linear-gradient(135deg,#ff4081,#f50057);color:#fff;font-weight:800;font-size:0.86rem;cursor:pointer;">💖 Povećaj šansu (20 🪙) [0/5]</button>' +
      '<div id="nkAkLeader2" style="margin-top:6px;font-size:0.75rem;color:#b2ebf2;">Još niko nije ponudio šansu</div>';
    document.body.appendChild(b);
    return b;
  }

  document.addEventListener("click", async function(e) {
    const btn = e.target.closest("#nkAkBoostBtn2");
    const db = getDbUrl();
    if (!btn || !db || !roundId || myClicks >= 5) return;

    const myName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "";
    if (!myName) return;

    const cost = PRICES[myClicks] || 100;
    const isBoss = currentUser.coins === Infinity || currentUser.isBoss === true || Number(currentUser.rankId) === 99;
    if (!isBoss && Number(currentUser.coins || 0) < cost) {
      alert("Nemaš dovoljno novčića (" + cost + " 🪙)!");
      return;
    }

    if (!isBoss) {
      currentUser.coins = Number(currentUser.coins || 0) - cost;
      if (typeof updateHeaderUI === "function") updateHeaderUI();
    }

    myClicks++;
    const safeKey = myName.trim().toLowerCase().replace(/[^a-z0-9]/g, "_");
    await fetch(db + "/auto_kiss_round2/bids/" + safeKey + ".json", {
      method: "PUT",
      body: JSON.stringify({ name: myName, clicks: myClicks, ts: Date.now() })
    }).catch(() => {});

    showBurst("💖", 68);
  });

  async function loopRound() {
    const db = getDbUrl();
    if (!db) return;

    const seated = getSeatedNow();
    if (seated.length < 3) {
      const b = document.getElementById("nkAutoKissBox2");
      if (b) b.style.display = "none";
      return;
    }

    const myName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name.trim() : "";
    const sortedNames = seated.map(s => s.name.toLowerCase()).sort();
    const amILeader = myName && sortedNames[0] === myName.toLowerCase();

    const r = await fetch(db + "/auto_kiss_round2.json?t=" + Date.now()).then(x => x.json()).catch(() => null);
    const now = Date.now();

    if (amILeader && !busy && (!r || (r.phase === "DONE" && now - Number(r.doneAt || 0) > 3500) || (now - Number(r.startedAt || 0) > 26000))) {
      busy = true;
      const spinner = seated[turnIdx % seated.length];
      turnIdx++;
      await fetch(db + "/auto_kiss_round2.json", {
        method: "PUT",
        body: JSON.stringify({
          roundId: "akr2_" + now + "_" + Math.floor(Math.random() * 9999),
          phase: "BIDDING",
          spinnerName: spinner.name,
          startedAt: now,
          endsAt: now + 10000
        })
      }).catch(() => {});
      busy = false;
      return;
    }

    if (!r || !r.roundId) return;

    if (r.phase === "BIDDING") {
      if (roundId !== r.roundId) {
        roundId = r.roundId;
        myClicks = 0;
      }
      const secLeft = Math.max(0, Math.ceil((Number(r.endsAt) - now) / 1000));
      const box = ensureBox();
      box.style.display = "block";
      document.getElementById("nkAkTitle2").textContent = "💋 " + r.spinnerName + " se sledeći ljubi!";
      document.getElementById("nkAkTimer2").textContent = "⏳ " + secLeft + "s • Povećaj šansu za poljubac!";

      const isMeSpinner = myName.toLowerCase() === String(r.spinnerName || "").trim().toLowerCase();
      const btn = document.getElementById("nkAkBoostBtn2");
      if (isMeSpinner) {
        btn.disabled = true;
        btn.style.opacity = "0.65";
        btn.textContent = "🍾 Tvoja flaša se uskoro okreće...";
      } else if (myClicks >= 5) {
        btn.disabled = true;
        btn.style.opacity = "0.75";
        btn.textContent = "✅ MAX ŠANSA [5/5]";
      } else {
        btn.disabled = false;
        btn.style.opacity = "1";
        btn.textContent = "💖 Povećaj šansu (" + (PRICES[myClicks] || 100) + " 🪙) [" + myClicks + "/5]";
      }

      const bids = Object.values(r.bids || {}).filter(b => b && b.name && b.name.toLowerCase() !== String(r.spinnerName || "").toLowerCase());
      bids.sort((a, b) => (Number(b.clicks) - Number(a.clicks)) || (Number(a.ts) - Number(b.ts)));
      document.getElementById("nkAkLeader2").textContent =
        bids.length > 0 ? ("🔥 Najveća šansa: " + bids[0].name + " (" + bids[0].clicks + "/5 💖)") : "Još niko nije ponudio šansu!";

      if (amILeader && now >= Number(r.endsAt)) {
        const others = seated.filter(s => s.name.toLowerCase() !== String(r.spinnerName || "").trim().toLowerCase());
        let winner = others[Math.floor(Math.random() * others.length)] || seated[0];
        if (bids.length > 0) {
          const top = others.find(s => s.name.toLowerCase() === String(bids[0].name).trim().toLowerCase());
          if (top) winner = top;
        }
        await fetch(db + "/auto_kiss_round2.json", {
          method: "PATCH",
          body: JSON.stringify({ phase: "SPINNING", winnerName: winner.name, spunAt: now })
        }).catch(() => {});
      }
    }

    if (r.phase === "SPINNING") {
      const box = document.getElementById("nkAutoKissBox2");
      if (box) box.style.display = "none";

      if (spunRoundId !== r.roundId) {
        spunRoundId = r.roundId;
        const winSeat = seated.find(s => s.name.toLowerCase() === String(r.winnerName || "").trim().toLowerCase()) || seated[0];
        const totalSeats = document.querySelectorAll("#seatsContainer .seat").length || seated.length;
        const targetAngle = winSeat.seatIndex * (360 / totalSeats);
        rotAngle += 1440 + (targetAngle - (rotAngle % 360));

        const bw = document.getElementById("bottleWrapper");
        if (bw) {
          bw.style.transition = "transform 3.2s cubic-bezier(0.15, 0.85, 0.25, 1)";
          bw.style.transform = "rotate(" + rotAngle + "deg)";
        }

        setTimeout(() => {
          const myLow = myName.toLowerCase();
          const spinLow = String(r.spinnerName || "").trim().toLowerCase();
          const winLow = String(r.winnerName || "").trim().toLowerCase();
          if (myLow === spinLow || myLow === winLow) {
            const actionBar = document.getElementById("actionBar");
            const promptEl = document.getElementById("actionPrompt");
            const btnKiss = document.getElementById("btnKiss");
            if (actionBar && promptEl) {
              actionBar.classList.remove("hidden");
              actionBar.style.display = "block";
              promptEl.innerHTML = "💋 <b>" + r.spinnerName + "</b> & <b>" + r.winnerName + "</b> — Poljubac?";
              if (btnKiss) btnKiss.style.display = "inline-block";
              actionBar.querySelectorAll("button").forEach(b => {
                if (/odbij|skip|ne|preskoči|preskoci/i.test(b.textContent || "")) {
                  b.onclick = function(ev) {
                    ev.stopPropagation();
                    actionBar.classList.add("hidden");
                    actionBar.style.display = "none";
                    showBurst("💔", 130);
                    fetch(db + "/auto_kiss_reject2.json", {
                      method: "PUT",
                      body: JSON.stringify({ id: "rej2_" + Date.now(), ts: Date.now() })
                    }).catch(() => {});
                  };
                }
              });
            }
          }
        }, 3300);
      }

      if (amILeader && now - Number(r.spunAt || now) > 11000) {
        const actionBar = document.getElementById("actionBar");
        if (actionBar) {
          actionBar.classList.add("hidden");
          actionBar.style.display = "none";
        }
        await fetch(db + "/auto_kiss_round2.json", {
          method: "PATCH",
          body: JSON.stringify({ phase: "DONE", doneAt: now })
        }).catch(() => {});
      }
    }
  }

  let lastRej = "";
  setInterval(() => {
    loopRound();
    const db = getDbUrl();
    if (db) {
      fetch(db + "/auto_kiss_reject2.json?t=" + Date.now())
        .then(x => x.json())
        .then(rej => {
          if (!rej || !rej.id || rej.id === lastRej) return;
          lastRej = rej.id;
          if (Date.now() - Number(rej.ts || 0) < 8000) showBurst("💔", 130);
        })
        .catch(() => {});
    }
  }, 1000);
})();
// === DIREKTNI START KISS KISS RUNDE ČIM SU 3+ IGRAČA ZA STOLOM ===
(function kickStartAutoKissRound() {
  let dbCache = "";
  function resolveDb() {
    if (dbCache) return Promise.resolve(dbCache);
    if (typeof DB_URL !== "undefined" && DB_URL) { dbCache = DB_URL; return Promise.resolve(dbCache); }
    return Promise.all([
      fetch("firebase-config.js").then(r => r.text()).catch(() => ""),
      fetch("game.js").then(r => r.text()).catch(() => ""),
      fetch("live-sync.js").then(r => r.text()).catch(() => "")
    ]).then(txts => {
      const m = txts.join("\n").match(/https:\/\/[a-z0-9\-]+\.(?:firebaseio\.com|firebasedatabase\.app)/i);
      if (m) dbCache = m[0];
      return dbCache;
    });
  }

  let idx = 0;
  setInterval(async () => {
    const db = await resolveDb();
    if (!db) return;

    const names = [];
    document.querySelectorAll("#seatsContainer > div, #seatsContainer .seat").forEach(s => {
      const line = (s.innerText || s.textContent || "").trim().split("\n").map(x => x.trim()).filter(Boolean)[0] || "";
      if (line && line !== "+" && !/slobodno|prazno/i.test(line)) names.push(line);
    });
    if (names.length < 3) return;

    const r = await fetch(db + "/auto_kiss_round2.json?t=" + Date.now()).then(x => x.json()).catch(() => null);
    const now = Date.now();
    if (!r || !r.roundId || (r.phase === "DONE" && now - Number(r.doneAt || 0) > 3000) || (now - Number(r.startedAt || 0) > 25000)) {
      const spinnerName = names[idx % names.length];
      idx++;
      await fetch(db + "/auto_kiss_round2.json", {
        method: "PUT",
        body: JSON.stringify({
          roundId: "akr2_" + now + "_" + Math.floor(Math.random() * 9999),
          phase: "BIDDING",
          spinnerName: spinnerName,
          startedAt: now,
          endsAt: now + 10000
        })
      }).catch(() => {});
    }
  }, 2000);
})();
// === TRENUTNI KISS KISS BANER + AUTO FLAŠA (BEZ ČEKANJA NA BAZU, MIN. 3 IGRAČA) ===
(function instantKissKissRunner() {
  let liveDbUrl = "";

  // Uhvati Firebase URL iz bilo kog XHR ili fetch poziva u realnom vremenu
  const origXhrOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url) {
    const u = String(url || "");
    if (!liveDbUrl && (u.includes("firebaseio.com") || u.includes("firebasedatabase.app"))) {
      const m = u.match(/^(https:\/\/[^\/]+(?:firebaseio\.com|firebasedatabase\.app))/i);
      if (m) liveDbUrl = m[1];
    }
    return origXhrOpen.apply(this, arguments);
  };

  const origFetch = window.fetch;
  window.fetch = function(input) {
    const u = typeof input === "string" ? input : (input && input.url) || "";
    if (!liveDbUrl && (u.includes("firebaseio.com") || u.includes("firebasedatabase.app"))) {
      const m = u.match(/^(https:\/\/[^\/]+(?:firebaseio\.com|firebasedatabase\.app))/i);
      if (m) liveDbUrl = m[1];
    }
    return origFetch.apply(this, arguments);
  };

  const PRICES = new Array(20, 40, 60, 80, 100);
  let phase = "IDLE"; // IDLE | BIDDING | SPINNING | CHOICE
  let endsAt = 0;
  let spinnerIdx = 0;
  let currentSpinner = "";
  let currentWinner = "";
  let bids = {}; // { name: clicks }
  let myClicks = 0;
  let rot = 0;

  function getTablePlayers() {
    const res = [];
    document.querySelectorAll("#seatsContainer > div, #seatsContainer .seat").forEach((seat, idx) => {
      const lines = (seat.innerText || seat.textContent || "").split("\n").map(s => s.trim()).filter(Boolean);
      const name = lines[0] || "";
      if (name && name !== "+" && !/slobodno|prazno/i.test(name)) {
        res.push({ name, seatIndex: idx, el: seat });
      }
    });
    return res;
  }

  function showCenterIcon(icon, size) {
    const d = document.createElement("div");
    d.style.cssText =
      "position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(0.4);z-index:100020;pointer-events:none;" +
      "font-size:" + (size || 130) + "px;filter:drop-shadow(0 6px 20px rgba(0,0,0,0.85));transition:all 0.4s ease-out;opacity:0;";
    d.textContent = icon;
    document.body.appendChild(d);
    requestAnimationFrame(() => {
      d.style.opacity = "1";
      d.style.transform = "translate(-50%,-50%) scale(1.15)";
    });
    setTimeout(() => { d.style.opacity = "0"; }, 1400);
    setTimeout(() => d.remove(), 1850);
  }

  function getBannerEl() {
    let box = document.getElementById("nkLiveKissBanner");
    if (box) return box;
    box = document.createElement("div");
    box.id = "nkLiveKissBanner";
    box.style.cssText =
      "display:none;position:fixed;top:96px;left:50%;transform:translateX(-50%);z-index:9900;" +
      "width:92%;max-width:410px;padding:11px 14px;border-radius:16px;" +
      "background:linear-gradient(135deg,rgba(26,9,48,0.96),rgba(72,11,60,0.96));" +
      "border:1.5px solid #ff4081;box-shadow:0 8px 25px rgba(0,0,0,0.75);color:#fff;text-align:center;";
    box.innerHTML =
      '<div id="nkLkbTitle" style="font-size:0.96rem;font-weight:800;color:#ff80ab;">💋 Spremamo rundu...</div>' +
      '<div id="nkLkbTimer" style="font-size:0.82rem;color:#ffd54f;margin:3px 0 8px;font-weight:700;">⏳ 10s</div>' +
      '<button id="nkLkbBtn" type="button" style="width:100%;padding:9px 12px;border:none;border-radius:12px;background:linear-gradient(135deg,#ff4081,#f50057);color:#fff;font-weight:800;font-size:0.86rem;cursor:pointer;">💖 Povećaj šansu (20 🪙) [0/5]</button>' +
      '<div id="nkLkbLead" style="margin-top:6px;font-size:0.76rem;color:#b2ebf2;">Još niko nije ponudio šansu!</div>';
    document.body.appendChild(box);
    return box;
  }

  document.addEventListener("click", function(e) {
    const btn = e.target.closest("#nkLkbBtn");
    if (!btn || phase !== "BIDDING" || myClicks >= 5) return;

    const myName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "BOSS";
    const cost = PRICES[myClicks] || 100;
    const isBoss = typeof currentUser !== "undefined" && currentUser &&
      (currentUser.coins === Infinity || currentUser.isBoss === true || Number(currentUser.rankId) === 99 || /boss/i.test(myName));

    if (!isBoss && typeof currentUser !== "undefined" && Number(currentUser.coins || 0) < cost) {
      alert("Nemaš dovoljno novčića (" + cost + " 🪙)!");
      return;
    }

    if (!isBoss && typeof currentUser !== "undefined") {
      currentUser.coins = Number(currentUser.coins || 0) - cost;
      if (typeof updateHeaderUI === "function") updateHeaderUI();
    }

    myClicks++;
    bids[myName] = myClicks;
    showCenterIcon("💖", 65);
  });

  function startNewRound(seated) {
    const sp = seated[spinnerIdx % seated.length];
    spinnerIdx++;
    currentSpinner = sp.name;
    currentWinner = "";
    bids = {};
    myClicks = 0;
    phase = "BIDDING";
    endsAt = Date.now() + 10000;
  }

  setInterval(() => {
    const seated = getTablePlayers();
    const box = getBannerEl();

    if (seated.length < 3) {
      box.style.display = "none";
      phase = "IDLE";
      return;
    }

    const now = Date.now();
    if (phase === "IDLE") {
      startNewRound(seated);
    }

    if (phase === "BIDDING") {
      const sec = Math.max(0, Math.ceil((endsAt - now) / 1000));
      box.style.display = "block";
      document.getElementById("nkLkbTitle").textContent = "💋 " + currentSpinner + " se sledeći ljubi!";
      document.getElementById("nkLkbTimer").textContent = "⏳ " + sec + "s • Povećaj šansu za poljubac!";

      const btn = document.getElementById("nkLkbBtn");
      if (myClicks >= 5) {
        btn.disabled = true;
        btn.textContent = "✅ MAX ŠANSA [5/5]";
      } else {
        btn.disabled = false;
        btn.textContent = "💖 Povećaj šansu (" + (PRICES[myClicks] || 100) + " 🪙) [" + myClicks + "/5]";
      }

      const entries = Object.entries(bids).sort((a, b) => b[1] - a[1]);
      document.getElementById("nkLkbLead").textContent =
        entries.length > 0 ? ("🔥 Najveća šansa: " + entries[0][0] + " (" + entries[0][1] + "/5 💖)") : "Još niko nije ponudio šansu!";

      if (now >= endsAt) {
        phase = "SPINNING";
        box.style.display = "none";

        const others = seated.filter(s => s.name.toLowerCase() !== currentSpinner.toLowerCase());
        let winObj = others[Math.floor(Math.random() * others.length)] || seated[0];
        if (entries.length > 0) {
          const topMatch = others.find(s => s.name.toLowerCase() === entries[0][0].toLowerCase());
          if (topMatch) winObj = topMatch;
        }
        currentWinner = winObj.name;

        const totalSeats = document.querySelectorAll("#seatsContainer > div, #seatsContainer .seat").length || seated.length;
        const angle = winObj.seatIndex * (360 / totalSeats);
        rot += 1440 + (angle - (rot % 360));
        const bw = document.getElementById("bottleWrapper");
        if (bw) {
          bw.style.transition = "transform 3.2s cubic-bezier(0.15, 0.85, 0.25, 1)";
          bw.style.transform = "rotate(" + rot + "deg)";
        }

        setTimeout(() => {
          phase = "CHOICE";
          const actionBar = document.getElementById("actionBar");
          const promptEl = document.getElementById("actionPrompt");
          const btnKiss = document.getElementById("btnKiss");
          if (actionBar && promptEl) {
            actionBar.classList.remove("hidden");
            actionBar.style.display = "block";
            promptEl.innerHTML = "💋 <b>" + currentSpinner + "</b> & <b>" + currentWinner + "</b> — Poljubac?";
            if (btnKiss) btnKiss.style.display = "inline-block";
            actionBar.querySelectorAll("button").forEach(b => {
              if (/odbij|skip|ne|preskoči|preskoci/i.test(b.textContent || "")) {
                b.onclick = function(ev) {
                  ev.stopPropagation();
                  actionBar.classList.add("hidden");
                  actionBar.style.display = "none";
                  showCenterIcon("💔", 130);
                  setTimeout(() => startNewRound(getTablePlayers()), 2000);
                };
              }
            });
          }
          setTimeout(() => {
            if (phase === "CHOICE") {
              if (actionBar) { actionBar.classList.add("hidden"); actionBar.style.display = "none"; }
              startNewRound(getTablePlayers());
            }
          }, 8000);
        }, 3300);
      }
    }
  }, 400);
})();
// === SISTEM ZA DVE SOBE ZA FLAŠU (STO #1 I STO #2 + PREBACIVANJE ZLATNOM CIPELICOM) ===
(function initMultiRoomSystem() {
  const ROOMS = {
    room1: { id: "room1", label: "Sto #1", fullName: "🍾 Sto #1 — Glavni Klub" },
    room2: { id: "room2", label: "Sto #2", fullName: "🥂 Sto #2 — VIP Salon" }
  };

  // Trenutna soba igrača (pamti se u sessionStorage)
  window.currentRoomId = sessionStorage.getItem("nkc_active_room") || "room1";
  if (!ROOMS[window.currentRoomId]) window.currentRoomId = "room1";

  // Preusmeri Firebase putanje (/players, /chat, /room_event) prema aktivnoj sobi!
  // Sto #1 koristi originalne putanje (/players, /chat) da ostane 100% kompatibilan,
  // dok Sto #2 koristi /rooms/room2/players, /rooms/room2/chat itd.
  const origFetch = window.fetch;
  window.fetch = function(input, init) {
    let url = typeof input === "string" ? input : (input && input.url) || "";
    if (window.currentRoomId === "room2" && (url.includes("firebaseio.com") || url.includes("firebasedatabase.app"))) {
      url = url
        .replace(/\/players(\/|\.json)/, "/rooms/room2/players$1")
        .replace(/\/chat(\/|\.json)/, "/rooms/room2/chat$1")
        .replace(/\/room_event\.json/, "/rooms/room2/room_event.json")
        .replace(/\/auto_kiss_round2(\/|\.json)/, "/rooms/room2/auto_kiss_round2$1")
        .replace(/\/auto_kiss_reject2\.json/, "/rooms/room2/auto_kiss_reject2.json");

      if (typeof input === "string") {
        input = url;
      } else if (input && input.url) {
        input = new Request(url, input);
      }
    }
    return origFetch.apply(this, [input, init]);
  };

  // Prebacivanje u drugu sobu
  window.switchBottleRoom = async function(targetRoomId) {
    if (!ROOMS[targetRoomId] || targetRoomId === window.currentRoomId) return;

    // Obriši igrača iz stare sobe pre prelaska
    try {
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        const oldPath = window.currentRoomId === "room2"
          ? DB_URL + "/rooms/room2/players/" + myDbKey + ".json"
          : DB_URL + "/players/" + myDbKey + ".json";
        await origFetch(oldPath, { method: "DELETE" }).catch(() => {});
      }
    } catch (e) {}

    sessionStorage.setItem("nkc_active_room", targetRoomId);
    location.reload();
  };

  // Dugme i prozor za izbor soba (Sto #1 / Sto #2)
  function ensureRoomSwitcherUI() {
    if (document.getElementById("nkRoomSwitchBtn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "nkRoomSwitchBtn";
    btn.style.cssText = [
      "position: fixed;",
      "left: 12px;",
      "bottom: 54px;",
      "z-index: 9800;",
      "display: inline-flex;",
      "align-items: center;",
      "gap: 6px;",
      "padding: 7px 12px;",
      "border-radius: 12px;",
      "background: linear-gradient(135deg, rgba(16,28,62,0.94), rgba(45,14,68,0.94));",
      "border: 1px solid rgba(0,240,255,0.55);",
      "color: #fff;",
      "font-size: 0.78rem;",
      "font-weight: 800;",
      "cursor: pointer;",
      "box-shadow: 0 4px 14px rgba(0,0,0,0.6);"
    ].join(" ");
    btn.innerHTML = "🚪 " + ROOMS[window.currentRoomId].label + " <span style='color:#00f0ff;font-size:0.7rem;'>▼ Promeni sobu</span>";
    btn.onclick = openRoomPickerModal;
    document.body.appendChild(btn);
  }

  async function openRoomPickerModal() {
    let modal = document.getElementById("nkRoomPickerModal");
    if (modal) modal.remove();

    let count1 = 0;
    let count2 = 0;
    try {
      if (typeof DB_URL !== "undefined") {
        const [p1, p2] = await Promise.all([
          origFetch(DB_URL + "/players.json?t=" + Date.now()).then(r => r.json()).catch(() => null),
          origFetch(DB_URL + "/rooms/room2/players.json?t=" + Date.now()).then(r => r.json()).catch(() => null)
        ]);
        count1 = p1 ? Object.keys(p1).length : 0;
        count2 = p2 ? Object.keys(p2).length : 0;
      }
    } catch (e) {}

    modal = document.createElement("div");
    modal.id = "nkRoomPickerModal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:100050;background:rgba(4,8,20,0.82);backdrop-filter:blur(6px);" +
      "display:flex;align-items:center;justify-content:center;padding:16px;";

    const isR1 = window.currentRoomId === "room1";
    modal.innerHTML =
      '<div style="width:100%;max-width:360px;background:linear-gradient(160deg,#101935,#1f1038);border:1.5px solid #00f0ff;border-radius:18px;padding:18px;color:#fff;box-shadow:0 12px 32px rgba(0,0,0,0.8);">' +
        '<div style="font-size:1.05rem;font-weight:900;text-align:center;color:#00f0ff;margin-bottom:4px;">🍾 Izaberi sobu za igru</div>' +
        '<div style="font-size:0.78rem;text-align:center;color:#b0bec5;margin-bottom:14px;">Svaka soba ima svoj sto, flašu i poseban čet</div>' +

        '<button type="button" id="pickRoom1Btn" style="width:100%;padding:12px;margin-bottom:10px;border-radius:12px;border:1.5px solid ' + (isR1 ? "#00e676" : "rgba(255,255,255,0.2)") + ';background:' + (isR1 ? "rgba(0,230,118,0.16)" : "rgba(255,255,255,0.06)") + ';color:#fff;text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center;">' +
          '<div><div style="font-weight:800;font-size:0.92rem;">🍾 Sto #1 — Glavni Klub</div><div style="font-size:0.75rem;color:#90caf9;">' + (isR1 ? "✅ Trenutno si u ovoj sobi" : "Dodirni da uđeš u Sto #1") + '</div></div>' +
          '<span style="font-weight:900;color:#ffd54f;font-size:0.85rem;">' + count1 + '/10</span>' +
        '</button>' +

        '<button type="button" id="pickRoom2Btn" style="width:100%;padding:12px;margin-bottom:14px;border-radius:12px;border:1.5px solid ' + (!isR1 ? "#00e676" : "rgba(255,255,255,0.2)") + ';background:' + (!isR1 ? "rgba(0,230,118,0.16)" : "rgba(255,255,255,0.06)") + ';color:#fff;text-align:left;cursor:pointer;display:flex;justify-content:space-between;align-items:center;">' +
          '<div><div style="font-weight:800;font-size:0.92rem;">🥂 Sto #2 — VIP Salon</div><div style="font-size:0.75rem;color:#90caf9;">' + (!isR1 ? "✅ Trenutno si u ovoj sobi" : "Dodirni da uđeš u Sto #2") + '</div></div>' +
          '<span style="font-weight:900;color:#ffd54f;font-size:0.85rem;">' + count2 + '/10</span>' +
        '</button>' +

        '<button type="button" id="closeRoomPickerBtn" style="width:100%;padding:9px;border:none;border-radius:10px;background:rgba(255,255,255,0.12);color:#fff;font-weight:700;cursor:pointer;">Zatvori</button>' +
      '</div>';

    document.body.appendChild(modal);
    document.getElementById("pickRoom1Btn").onclick = () => window.switchBottleRoom("room1");
    document.getElementById("pickRoom2Btn").onclick = () => window.switchBottleRoom("room2");
    document.getElementById("closeRoomPickerBtn").onclick = () => modal.remove();
    modal.onclick = (ev) => { if (ev.target === modal) modal.remove(); };
  }

  // Ažuriraj i tekst u donjoj statusnoj traci da piše "Sto #2" kad si u drugoj sobi
  function syncRoomLabelText() {
    ensureRoomSwitcherUI();
    if (window.currentRoomId === "room2") {
      document.querySelectorAll("div, span").forEach(el => {
        if (el.children.length === 0 && /Sto #1\s*\(/.test(el.textContent || "")) {
          el.textContent = el.textContent.replace("Sto #1", "Sto #2");
        }
      });
    }
  }

  ensureRoomSwitcherUI();
  setInterval(syncRoomLabelText, 800);
})();
// === LOBI (GLAVNI HOL SA IZBOROM SOBA) + ZLATNA CIPELICA IZBACUJE U LOBI ===
(function initClubLobbyAndGoldKick() {
  // Proveri da li igrač treba da krene u Lobiju (po ulasku ili posle izbacivanja Zlatnom cipelicom)
  let inLobby = sessionStorage.getItem("nkc_entered_room") !== "1";
  let kickReasonMsg = sessionStorage.getItem("nkc_gold_kicked_msg") || "";
  if (kickReasonMsg) {
    sessionStorage.removeItem("nkc_gold_kicked_msg");
    inLobby = true;
  }

  // Funkcija koja šalje igrača u Lobi i briše ga sa stola
  window.sendToClubLobby = async function(reasonText) {
    try {
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        const path = window.currentRoomId === "room2"
          ? DB_URL + "/rooms/room2/players/" + myDbKey + ".json"
          : DB_URL + "/players/" + myDbKey + ".json";
        await fetch(path, { method: "DELETE" }).catch(() => {});
      }
    } catch (e) {}

    sessionStorage.removeItem("nkc_entered_room");
    if (reasonText) {
      sessionStorage.setItem("nkc_gold_kicked_msg", reasonText);
    }
    location.reload();
  };

  // Presretni Zlatnu cipelicu iz /room_event.json -> umesto običnog reload-a šalje igrača u Lobi!
  let handledGoldLobbyEv = "";
  setInterval(() => {
    if (typeof DB_URL === "undefined" || typeof currentUser === "undefined" || !currentUser) return;
    fetch(DB_URL + "/room_event.json?t=" + Date.now())
      .then(r => r.json())
      .then(ev => {
        if (!ev || ev.type !== "SHOE_KICK" || ev.shoeType !== "gold" || !ev.eventId) return;
        if (ev.eventId === handledGoldLobbyEv) return;
        handledGoldLobbyEv = ev.eventId;

        if (Date.now() - Number(ev.time || 0) > 14000) return;

        const myName = String(currentUser.name || "").trim().toLowerCase();
        const targetName = String(ev.targetName || "").trim().toLowerCase();
        const isBoss = currentUser.isBoss === true || currentUser.coins === Infinity || Number(currentUser.rankId) === 99 || myName === "boss" || myName === "duki";

        if (myName && myName === targetName && !isBoss) {
          setTimeout(() => {
            window.sendToClubLobby("👢✨ Izbačen/a si u Lobi Zlatnom cipelicom od strane igrača " + (ev.fromName || "BOSS") + "!");
          }, 900);
        }
      })
      .catch(() => {});
  }, 900);

  // Preusmeri donje levo dugme "Promeni sobu" da otvara Lobi
  function hookLobbyButton() {
    const btn = document.getElementById("nkRoomSwitchBtn");
    if (btn && !btn._lobbyHooked) {
      btn.innerHTML = "🏛️ Lobi • " + (window.currentRoomId === "room2" ? "Sto #2" : "Sto #1");
      btn.onclick = () => window.sendToClubLobby("");
      btn._lobbyHooked = true;
    }
  }
  setInterval(hookLobbyButton, 600);

  // Nacrtaj pun ekran Lobija kada je igrač u Lobiju
  async function renderClubLobby() {
    if (!inLobby) return;
    if (document.getElementById("nkClubLobbyScreen")) return;

    const lobby = document.createElement("div");
    lobby.id = "nkClubLobbyScreen";
    lobby.style.cssText =
      "position:fixed;inset:0;z-index:100200;" +
      "background:radial-gradient(circle at top,#1d1042 0%,#090d1e 65%,#040610 100%);" +
      "display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;color:#fff;overflow-y:auto;";

    lobby.innerHTML =
      '<div style="width:100%;max-width:420px;text-align:center;">' +
        '<div style="font-size:2.1rem;margin-bottom:4px;">💋</div>' +
        '<h1 style="margin:0;font-size:1.45rem;font-weight:900;letter-spacing:0.5px;background:linear-gradient(90deg,#00f0ff,#ff4081);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">NEON KISS CLUB</h1>' +
        '<div style="font-size:0.82rem;color:#b0bec5;margin:4px 0 16px;">Dobrodošli u Lobi • Izaberite sto za igru</div>' +

        (kickReasonMsg
          ? '<div style="margin-bottom:14px;padding:10px 12px;border-radius:12px;background:rgba(255,23,68,0.18);border:1px solid #ff5252;color:#ffd54f;font-size:0.82rem;font-weight:700;">' + kickReasonMsg + '</div>'
          : '') +

        '<div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px;">' +
          // SOBA 1
          '<div style="padding:15px;border-radius:18px;background:linear-gradient(145deg,rgba(18,32,68,0.95),rgba(32,16,58,0.95));border:1.5px solid rgba(0,240,255,0.55);box-shadow:0 8px 24px rgba(0,0,0,0.55);text-align:left;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
              '<span style="font-size:1.05rem;font-weight:900;color:#fff;">🍾 Sto #1 — Glavni Klub</span>' +
              '<span id="nkLobbyCount1" style="padding:3px 9px;border-radius:10px;background:rgba(0,230,118,0.18);border:1px solid #00e676;color:#00e676;font-size:0.78rem;font-weight:800;">Učitavanje...</span>' +
            '</div>' +
            '<div style="font-size:0.78rem;color:#b0bec5;margin-bottom:12px;">Glavna sala za druženje, flert i vrtenje flaše</div>' +
            '<button type="button" id="nkEnterRoom1Btn" style="width:100%;padding:11px;border:none;border-radius:12px;background:linear-gradient(135deg,#00e5ff,#00b0ff);color:#061024;font-weight:900;font-size:0.9rem;cursor:pointer;">🚀 UĐI ZA STO #1</button>' +
          '</div>' +

          // SOBA 2
          '<div style="padding:15px;border-radius:18px;background:linear-gradient(145deg,rgba(46,14,56,0.95),rgba(20,18,54,0.95));border:1.5px solid rgba(255,64,129,0.65);box-shadow:0 8px 24px rgba(0,0,0,0.55);text-align:left;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
              '<span style="font-size:1.05rem;font-weight:900;color:#fff;">🥂 Sto #2 — VIP Salon</span>' +
              '<span id="nkLobbyCount2" style="padding:3px 9px;border-radius:10px;background:rgba(255,64,129,0.2);border:1px solid #ff80ab;color:#ff80ab;font-size:0.78rem;font-weight:800;">Učitavanje...</span>' +
            '</div>' +
            '<div style="font-size:0.78rem;color:#b0bec5;margin-bottom:12px;">Druga soba za ekipu i nove runde poljubaca</div>' +
            '<button type="button" id="nkEnterRoom2Btn" style="width:100%;padding:11px;border:none;border-radius:12px;background:linear-gradient(135deg,#ff4081,#f50057);color:#fff;font-weight:900;font-size:0.9rem;cursor:pointer;">✨ UĐI ZA STO #2</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(lobby);

    function enterSelectedRoom(rmId) {
      sessionStorage.setItem("nkc_active_room", rmId);
      sessionStorage.setItem("nkc_entered_room", "1");
      location.reload();
    }

    document.getElementById("nkEnterRoom1Btn").onclick = () => enterSelectedRoom("room1");
    document.getElementById("nkEnterRoom2Btn").onclick = () => enterSelectedRoom("room2");

    // Učitaj uživo broj igrača u obe sobe
    async function refreshLobbyCounts() {
      if (typeof DB_URL === "undefined") return;
      try {
        const [p1, p2] = await Promise.all([
          fetch(DB_URL + "/players.json?t=" + Date.now()).then(r => r.json()).catch(() => null),
          fetch(DB_URL + "/rooms/room2/players.json?t=" + Date.now()).then(r => r.json()).catch(() => null)
        ]);
        const c1 = p1 ? Object.keys(p1).length : 0;
        const c2 = p2 ? Object.keys(p2).length : 0;
        const el1 = document.getElementById("nkLobbyCount1");
        const el2 = document.getElementById("nkLobbyCount2");
        if (el1) el1.textContent = "👥 " + c1 + "/10 igrača";
        if (el2) el2.textContent = "👥 " + c2 + "/10 igrača";
      } catch (e) {}
    }

    refreshLobbyCounts();
    setInterval(refreshLobbyCounts, 2500);
  }
  setInterval(() => {
    const loginEl = document.getElementById("loginScreen") || document.getElementById("authScreen");
    const isLoginVisible = loginEl && loginEl.style.display !== "none" && !loginEl.classList.contains("hidden");
    const hasUser = typeof currentUser !== "undefined" && currentUser && currentUser.name;

    if (!isLoginVisible && hasUser) {
      renderClubLobby();
    }
  }, 300);
})();
// === NOVI BELI NEONKISS LOBI (NASLOVNA SLIKA, PROFILNA, NOVČIĆI +, POENI ⭐, SOBE) ===
(function overrideWithNeonKissWhiteLobby() {
  let inLobby = sessionStorage.getItem("nkc_entered_room") !== "1";
  let kickReasonMsg = sessionStorage.getItem("nkc_gold_kicked_msg") || "";
  if (kickReasonMsg) {
    sessionStorage.removeItem("nkc_gold_kicked_msg");
    inLobby = true;
  }

  window.sendToClubLobby = async function(reasonText) {
    try {
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        const path = window.currentRoomId === "room2"
          ? DB_URL + "/rooms/room2/players/" + myDbKey + ".json"
          : DB_URL + "/players/" + myDbKey + ".json";
        await fetch(path, { method: "DELETE" }).catch(() => {});
      }
    } catch (e) {}

    sessionStorage.removeItem("nkc_entered_room");
    if (reasonText) sessionStorage.setItem("nkc_gold_kicked_msg", reasonText);
    location.reload();
  };

  function compressCover(file) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, 900 / img.width);
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function showWhiteLobby() {
    if (!inLobby) return;
    // Ukloni stari tamni lobi ako se pojavio
    const oldLobby = document.getElementById("nkClubLobbyScreen");
    if (oldLobby) oldLobby.remove();
    if (document.getElementById("nkWhiteLobbyScreen")) return;

    const user = (typeof currentUser !== "undefined" && currentUser) ? currentUser : { name: "Igrač", coins: 0, points: 0 };
    const uKey = String(user.storageKey || user.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
    const savedCover = localStorage.getItem("nkc_cover_" + uKey) || "";
    const avatarSrc = user.photo || user.avatarUrl || "";
    const isBoss = user.coins === Infinity || user.isBoss === true || Number(user.rankId) === 99;
    const coinsText = isBoss ? "∞" : Number(user.coins || 0).toLocaleString("sr-RS");
    const pointsText = Number(user.points || user.kisses || 0).toLocaleString("sr-RS");

    const screen = document.createElement("div");
    screen.id = "nkWhiteLobbyScreen";
    screen.style.cssText =
      "position:fixed;inset:0;z-index:100500;background:#f5f6fa;color:#1e1e2f;" +
      "overflow-y:auto;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";

    screen.innerHTML =
      '<div style="position:sticky;top:0;z-index:20;background:#ffffff;border-bottom:1px solid #eceef4;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 2px 8px rgba(0,0,0,0.04);">' +
        '<div style="font-size:1.2rem;font-weight:900;background:linear-gradient(90deg,#e91e63,#8e24aa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">💋 NeonKiss Club <span style="font-size:0.78rem;color:#788292;-webkit-text-fill-color:#788292;font-weight:700;">• Lobi</span></div>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<button type="button" id="nkWlInboxBtn" style="position:relative;border:1px solid #eceef4;background:#fff0f5;color:#d81b60;width:38px;height:38px;border-radius:50%;font-size:1.05rem;cursor:pointer;display:flex;align-items:center;justify-content:center;">💌' +
            '<span id="nkWlInboxDot" style="display:none;position:absolute;top:-3px;right:-3px;background:#e91e63;color:#fff;font-size:0.68rem;font-weight:900;padding:1px 5px;border-radius:10px;">0</span>' +
          '</button>' +
          '<button type="button" id="nkWlProfileBtn" style="border:1px solid #eceef4;background:#f5f6fa;color:#1e1e2f;padding:8px 13px;border-radius:20px;font-size:0.82rem;font-weight:700;cursor:pointer;">👤 Profil</button>' +
        '</div>' +
      '</div>' +

      '<div style="max-width:680px;margin:0 auto;padding-bottom:32px;">' +
        '<div style="background:#ffffff;box-shadow:0 2px 10px rgba(0,0,0,0.06);border-radius:0 0 18px 18px;overflow:hidden;margin-bottom:14px;">' +
          '<div id="nkWlCoverBox" style="position:relative;height:185px;background:' + (savedCover ? 'url(' + savedCover + ') center/cover no-repeat' : 'linear-gradient(135deg,#e91e63,#ab47bc,#5c6bc0)') + ';">' +
            '<label for="nkWlCoverInput" style="position:absolute;right:12px;bottom:12px;background:rgba(255,255,255,0.94);color:#1e1e2f;padding:7px 12px;border-radius:10px;font-size:0.78rem;font-weight:700;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.18);display:inline-flex;align-items:center;gap:5px;">📷 Promeni naslovnu</label>' +
            '<input type="file" id="nkWlCoverInput" accept="image/*" style="display:none;" />' +
          '</div>' +

          '<div style="padding:0 18px 18px;position:relative;">' +
            '<div style="display:flex;flex-wrap:wrap;align-items:flex-end;gap:14px;margin-top:-46px;">' +
              '<div id="nkWlAvatarWrap" style="width:104px;height:104px;border-radius:50%;border:4px solid #ffffff;background:#f5f6fa;box-shadow:0 3px 10px rgba(0,0,0,0.16);overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:2.6rem;flex-shrink:0;cursor:pointer;">' +
                (avatarSrc ? '<img src="' + avatarSrc + '" style="width:100%;height:100%;object-fit:cover;" />' : '<span>' + (user.avatar || "😎") + '</span>') +
              '</div>' +

              '<div style="flex:1;min-width:210px;padding-top:50px;">' +
                '<div style="font-size:1.32rem;font-weight:900;color:#1e1e2f;line-height:1.2;">' + (user.name || "Igrač") + '</div>' +
                '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:8px;">' +
                  '<div style="display:inline-flex;align-items:center;gap:6px;background:#fff0f5;border:1px solid #f8bbd0;padding:5px 8px 5px 11px;border-radius:20px;">' +
                    '<span style="font-size:1.05rem;">🪙</span>' +
                    '<span id="nkWlCoinsVal" style="font-weight:800;font-size:0.9rem;color:#880e4f;">' + coinsText + '</span>' +
                    '<button type="button" id="nkWlAddCoinsBtn" style="width:24px;height:24px;border-radius:50%;border:none;background:linear-gradient(135deg,#e91e63,#c2185b);color:#fff;font-size:1rem;font-weight:900;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;">+</button>' +
                  '</div>' +
                  '<div style="display:inline-flex;align-items:center;gap:6px;background:#fff8e1;border:1px solid #ffe082;padding:5px 12px;border-radius:20px;">' +
                    '<span style="font-size:1.05rem;">⭐</span>' +
                    '<span id="nkWlPointsVal" style="font-weight:800;font-size:0.9rem;color:#b26a00;">' + pointsText + '</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        (kickReasonMsg ? '<div style="margin:0 12px 14px;padding:12px 14px;border-radius:12px;background:#ffebee;border:1px solid #ef5350;color:#c62828;font-size:0.86rem;font-weight:700;">' + kickReasonMsg + '</div>' : '') +

        '<div style="padding:0 12px;display:flex;flex-direction:column;gap:12px;">' +
          '<div style="font-size:0.95rem;font-weight:800;color:#5c667a;padding:0 4px;">🍾 Izaberi sto za igru</div>' +

          '<div style="background:#ffffff;border-radius:14px;padding:16px;box-shadow:0 2px 8px rgba(0,0,0,0.05);border:1px solid #eceef4;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
              '<span style="font-size:1.05rem;font-weight:900;color:#1e1e2f;">🍾 Sto #1 — Glavni Klub</span>' +
              '<span id="nkWlCount1" style="padding:3px 10px;border-radius:12px;background:#e8f5e9;color:#2e7d32;font-size:0.78rem;font-weight:800;">👥 0/10</span>' +
            '</div>' +
            '<div style="font-size:0.82rem;color:#5c667a;margin-bottom:12px;">Glavna soba za upoznavanje, flert, cipelice i vrtenje flaše.</div>' +
            '<button type="button" id="nkWlJoinRoom1" style="width:100%;padding:11px;border:none;border-radius:10px;background:linear-gradient(135deg,#e91e63,#c2185b);color:#fff;font-weight:800;font-size:0.92rem;cursor:pointer;">🚀 Uđi za Sto #1</button>' +
          '</div>' +

          '<div style="background:#ffffff;border-radius:14px;padding:16px;box-shadow:0 2px 8px rgba(0,0,0,0.05);border:1px solid #eceef4;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
              '<span style="font-size:1.05rem;font-weight:900;color:#1e1e2f;">🥂 Sto #2 — VIP Salon</span>' +
              '<span id="nkWlCount2" style="padding:3px 10px;border-radius:12px;background:#f3e5f5;color:#7b1fa2;font-size:0.78rem;font-weight:800;">👥 0/10</span>' +
            '</div>' +
            '<div style="font-size:0.82rem;color:#5c667a;margin-bottom:12px;">Druga soba sa posebnom flašom i posebnim četom za novu ekipu.</div>' +
            '<button type="button" id="nkWlJoinRoom2" style="width:100%;padding:11px;border:none;border-radius:10px;background:linear-gradient(135deg,#8e24aa,#5e35b1);color:#fff;font-weight:800;font-size:0.92rem;cursor:pointer;">✨ Uđi za Sto #2</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(screen);

    document.getElementById("nkWlCoverInput").onchange = async function(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const dataUrl = await compressCover(file);
      try { localStorage.setItem("nkc_cover_" + uKey, dataUrl); } catch (err) {}
      document.getElementById("nkWlCoverBox").style.background = "url(" + dataUrl + ") center/cover no-repeat";
    };

    document.getElementById("nkWlAddCoinsBtn").onclick = () => {
      const shopBtn = document.getElementById("btnShop") ||
        Array.from(document.querySelectorAll("button, div")).find(el => /prodavnica|shop|vip/i.test(el.textContent || "") && el.id !== "nkWlAddCoinsBtn");
      if (shopBtn) shopBtn.click();
    };

    document.getElementById("nkWlProfileBtn").onclick = () => {
      if (typeof openProfileModal === "function") openProfileModal(currentUser);
      else document.getElementById("nkHudProfile")?.click();
    };
    document.getElementById("nkWlAvatarWrap").onclick = () => {
      if (typeof openProfileModal === "function") openProfileModal(currentUser);
    };
    document.getElementById("nkWlInboxBtn").onclick = () => {
      if (typeof window.openMessengerPage === "function") window.openMessengerPage(null);
      else document.getElementById("btnEnv")?.click();
    };

    function enterRoom(rmId) {
      sessionStorage.setItem("nkc_active_room", rmId);
      sessionStorage.setItem("nkc_entered_room", "1");
      location.reload();
    }
    document.getElementById("nkWlJoinRoom1").onclick = () => enterRoom("room1");
    document.getElementById("nkWlJoinRoom2").onclick = () => enterRoom("room2");
  }

  setInterval(async () => {
    const loginEl = document.getElementById("loginScreen") || document.getElementById("authScreen");
    const isLoginVisible = loginEl && loginEl.style.display !== "none" && !loginEl.classList.contains("hidden");
    const hasUser = typeof currentUser !== "undefined" && currentUser && currentUser.name;
    if (!isLoginVisible && hasUser) {
      showWhiteLobby();
    }

    if (document.getElementById("nkWhiteLobbyScreen") && typeof DB_URL !== "undefined") {
      try {
        const [p1, p2] = await Promise.all([
          fetch(DB_URL + "/players.json?t=" + Date.now()).then(r => r.json()).catch(() => null),
          fetch(DB_URL + "/rooms/room2/players.json?t=" + Date.now()).then(r => r.json()).catch(() => null)
        ]);
        const el1 = document.getElementById("nkWlCount1");
        const el2 = document.getElementById("nkWlCount2");
        if (el1) el1.textContent = "👥 " + (p1 ? Object.keys(p1).length : 0) + "/10";
        if (el2) el2.textContent = "👥 " + (p2 ? Object.keys(p2).length : 0) + "/10";
      } catch (e) {}
    }
  }, 600);
})();
// === LOBI DORADA: VEĆI NATPIS NEONKISS CLUB, KRUPNIJE IKONE PORUKA I PROFILA + SR/ENG PREVOD ===
(function enhanceWhiteLobbyHeaderAndLang() {
  window.nkcLang = localStorage.getItem("nkc_lang") || "sr";

  const DICT = {
    sr: {
      lobbyTag: "• Lobi",
      profile: "Profil",
      changeCover: "📷 Promeni naslovnu",
      chooseTable: "🍾 Izaberi sto za igru",
      room1Title: "🍾 Sto #1 — Glavni Klub",
      room1Desc: "Glavna soba za upoznavanje, flert, cipelice i vrtenje flaše.",
      room1Btn: "🚀 Uđi za Sto #1",
      room2Title: "🥂 Sto #2 — VIP Salon",
      room2Desc: "Druga soba sa posebnom flašom i posebnim četom za novu ekipu.",
      room2Btn: "✨ Uđi za Sto #2",
      playersWord: "igrača"
    },
    en: {
      lobbyTag: "• Lobby",
      profile: "Profile",
      changeCover: "📷 Change cover",
      chooseTable: "🍾 Choose a game table",
      room1Title: "🍾 Table #1 — Main Club",
      room1Desc: "Main room for meeting people, flirting, shoe kicks, and spinning the bottle.",
      room1Btn: "🚀 Join Table #1",
      room2Title: "🥂 Table #2 — VIP Lounge",
      room2Desc: "Second room with a separate bottle and private room chat.",
      room2Btn: "✨ Join Table #2",
      playersWord: "players"
    }
  };

  function applyLobbyLanguage() {
    const lobby = document.getElementById("nkWhiteLobbyScreen");
    if (!lobby) return;

    const t = DICT[window.nkcLang] || DICT.sr;

    // 1. Povećaj natpis "NeonKiss Club"
    const topBar = lobby.firstElementChild;
    if (topBar) {
      topBar.style.padding = "12px 16px";
      const brandEl = topBar.firstElementChild;
      if (brandEl) {
        brandEl.style.fontSize = "1.48rem";
        brandEl.style.letterSpacing = "-0.3px";
        brandEl.innerHTML =
          '💋 NeonKiss Club <span style="font-size:0.86rem;color:#788292;-webkit-text-fill-color:#788292;font-weight:700;">' +
          t.lobbyTag +
          "</span>";
      }

      // 2. Ubaci SR / ENG dugme u desnu grupu pored poruka i profila
      const rightGroup = topBar.lastElementChild;
      if (rightGroup && !document.getElementById("nkWlLangBtn")) {
        const langBtn = document.createElement("button");
        langBtn.type = "button";
        langBtn.id = "nkWlLangBtn";
        langBtn.style.cssText =
          "border:1px solid #e0e3eb;background:#f5f6fa;color:#1e1e2f;padding:8px 12px;" +
          "border-radius:20px;font-size:0.86rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;";
        langBtn.onclick = function(e) {
          e.stopPropagation();
          window.nkcLang = window.nkcLang === "sr" ? "en" : "sr";
          localStorage.setItem("nkc_lang", window.nkcLang);
          applyLobbyLanguage();
        };
        rightGroup.insertBefore(langBtn, rightGroup.firstChild);
      }

      const langBtn = document.getElementById("nkWlLangBtn");
      if (langBtn) {
        langBtn.innerHTML = window.nkcLang === "sr" ? "🇷🇸 SR / 🇬🇧 EN" : "🇬🇧 EN / 🇷🇸 SR";
      }
    }

    // 3. Povećaj ikonu za privatne poruke (💌)
    const inboxBtn = document.getElementById("nkWlInboxBtn");
    if (inboxBtn) {
      inboxBtn.style.width = "46px";
      inboxBtn.style.height = "46px";
      inboxBtn.style.fontSize = "1.42rem";
    }

    // 4. Povećaj ikonu i dugme za Profil
    const profBtn = document.getElementById("nkWlProfileBtn");
    if (profBtn) {
      profBtn.style.padding = "10px 16px";
      profBtn.style.fontSize = "0.96rem";
      profBtn.innerHTML = '<span style="font-size:1.2rem;margin-right:4px;">👤</span>' + t.profile;
    }

    // 5. Prevedi tekstove u Lobiju
    const coverLbl = lobby.querySelector("label[for='nkWlCoverInput']");
    if (coverLbl) coverLbl.textContent = t.changeCover;

    const r1Btn = document.getElementById("nkWlJoinRoom1");
    if (r1Btn) {
      r1Btn.textContent = t.room1Btn;
      const card1 = r1Btn.parentElement;
      if (card1) {
        const title1 = card1.querySelector("span");
        if (title1) title1.textContent = t.room1Title;
        const desc1 = card1.children[1];
        if (desc1) desc1.textContent = t.room1Desc;
      }
    }

    const r2Btn = document.getElementById("nkWlJoinRoom2");
    if (r2Btn) {
      r2Btn.textContent = t.room2Btn;
      const card2 = r2Btn.parentElement;
      if (card2) {
        const title2 = card2.querySelector("span");
        if (title2) title2.textContent = t.room2Title;
        const desc2 = card2.children[1];
        if (desc2) desc2.textContent = t.room2Desc;
      }
    }

    lobby.querySelectorAll("div").forEach(d => {
      if (d.children.length === 0 && /Izaberi sto za igru|Choose a game table/i.test(d.textContent || "")) {
        d.textContent = t.chooseTable;
      }
    });
  }

  applyLobbyLanguage();
  setInterval(applyLobbyLanguage, 600);
})();
// === FINALNO POVEZIVANJE SVIH DUGMIĆA I SLIKA U LOBIJU (100% RADI NA TABLETU I TELEFONU) ===
(function connectAllLobbyControls() {
  // Dodaj CSS pravilo da svi modali (Profil, Inbox, Prodavnica) uvek idu IZNAD Lobija
  const st = document.createElement("style");
  st.textContent = [
    "#nkWhiteLobbyScreen { z-index: 5000 !important; }",
    ".modal, .modal-overlay, [id*='Modal'], [id*='modal'], [id*='messenger'], [id*='Messenger'], [id*='shop'], [id*='Shop'], [id*='profile'], [id*='Profile'] { z-index: 999999 !important; }"
  ].join("\n");
  document.head.appendChild(st);

  function compressPhoto(file, maxW) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, maxW / img.width);
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.8));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function setupDirectFileOverlays() {
    const lobby = document.getElementById("nkWhiteLobbyScreen");
    if (!lobby) return;

    const user = (typeof currentUser !== "undefined" && currentUser) ? currentUser : {};
    const uKey = String(user.storageKey || user.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");

    // 1. NASLOVNA SLIKA (COVER) -> providan <input type="file"> direktno preko dugmeta!
    const coverLbl = lobby.querySelector("label[for='nkWlCoverInput']");
    if (coverLbl && !coverLbl._directOverlay) {
      coverLbl._directOverlay = true;
      coverLbl.removeAttribute("for");
      coverLbl.style.position = "absolute";
      coverLbl.style.overflow = "hidden";

      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = "image/*";
      inp.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;z-index:5;";
      inp.onchange = async function(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const dataUrl = await compressPhoto(file, 900);
        try { localStorage.setItem("nkc_cover_" + uKey, dataUrl); } catch (err) {}
        const box = document.getElementById("nkWlCoverBox");
        if (box) box.style.background = "url(" + dataUrl + ") center/cover no-repeat";
      };
      coverLbl.appendChild(inp);
    }

    // 2. PROFILNA SLIKA (AVATAR) -> providan <input type="file"> direktno preko okrugle slike!
    const avWrap = document.getElementById("nkWlAvatarWrap");
    if (avWrap && !avWrap._directOverlay) {
      avWrap._directOverlay = true;
      avWrap.style.position = "relative";

      const inpAv = document.createElement("input");
      inpAv.type = "file";
      inpAv.accept = "image/*";
      inpAv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;z-index:10;";
      inpAv.onchange = async function(e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const dataUrl = await compressPhoto(file, 360);
        if (typeof currentUser !== "undefined" && currentUser) {
          currentUser.photo = dataUrl;
          currentUser.avatarUrl = dataUrl;
          try {
            if (currentUser.storageKey) {
              const saved = JSON.parse(localStorage.getItem(currentUser.storageKey) || "{}");
              saved.photo = dataUrl;
              saved.avatarUrl = dataUrl;
              localStorage.setItem(currentUser.storageKey, JSON.stringify(saved));
            }
          } catch (err) {}
          if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
            fetch(DB_URL + "/players/" + myDbKey + "/photo.json", {
              method: "PUT",
              body: JSON.stringify(dataUrl)
            }).catch(() => {});
          }
        }
        avWrap.innerHTML = '<img src="' + dataUrl + '" style="width:100%;height:100%;object-fit:cover;" />';
        avWrap.appendChild(inpAv);
      };
      avWrap.appendChild(inpAv);
    }
  }

  // Direktno hvatanje klikova u fazi "capture" za +, Poruke, Profil i Jezik
  document.addEventListener("click", function(e) {
    // Dugme "+" pored novčića -> otvara #btnShop
    if (e.target.closest("#nkWlAddCoinsBtn")) {
      e.stopImmediatePropagation();
      const shopBtn = document.getElementById("btnShop");
      if (shopBtn) shopBtn.click();
      return;
    }

    // Dugme "💌" Poruke -> otvara Inbox / Messenger
    if (e.target.closest("#nkWlInboxBtn")) {
      e.stopImmediatePropagation();
      if (typeof window.openMessengerPage === "function") {
        window.openMessengerPage(null);
      } else {
        const b = document.getElementById("nkHudInbox") || document.getElementById("btnEnv");
        if (b) b.click();
      }
      return;
    }

    // Dugme "👤 Profil" -> otvara Profil igrača
    if (e.target.closest("#nkWlProfileBtn")) {
      e.stopImmediatePropagation();
      const profBtn = document.getElementById("nkHudProfile");
      if (profBtn) {
        profBtn.click();
      } else if (typeof openProfileModal === "function" && typeof currentUser !== "undefined") {
        openProfileModal(currentUser);
      }
      return;
    }

    // Dugme "SR / EN" -> prebaci i glavni jezik igrice (#btnLang)
    if (e.target.closest("#nkWlLangBtn")) {
      const mainLang = document.getElementById("btnLang");
      if (mainLang) mainLang.click();
    }
  }, true);

  setupDirectFileOverlays();
  setInterval(setupDirectFileOverlays, 500);
})();
// === ZAUSTAVI BLINKANJE: TRAJNO SAKRIJ STARI TAMNI LOBI ===
(function stopLobbyFlicker() {
  const s = document.createElement("style");
  s.textContent = "#nkClubLobbyScreen { display: none !important; visibility: hidden !important; pointer-events: none !important; }";
  document.head.appendChild(s);
})();
// === DUGME "🖼️ SLIKE" U LOBIJU + GALERIJA ZA UBACIVANJE I PREGLED SLIKA ===
(function initLobbyPhotoGallery() {
  function compressGalleryPhoto(file, maxW) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, maxW / img.width);
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function getUserStorageInfo() {
    const user = (typeof currentUser !== "undefined" && currentUser) ? currentUser : { name: "Igrač" };
    const uKey = String(user.storageKey || user.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
    return { user, uKey, lsKey: "nkc_gallery_" + uKey };
  }

  function loadUserPhotos() {
    const { user, lsKey } = getUserStorageInfo();
    try {
      const arr = JSON.parse(localStorage.getItem(lsKey) || "[]");
      if (Array.isArray(arr)) return arr;
    } catch (e) {}
    return Array.isArray(user.gallery) ? user.gallery : [];
  }

  function saveUserPhotos(photos) {
    const { user, lsKey } = getUserStorageInfo();
    try { localStorage.setItem(lsKey, JSON.stringify(photos)); } catch (e) {}
    if (user) {
      user.gallery = photos;
      try {
        if (user.storageKey) {
          const saved = JSON.parse(localStorage.getItem(user.storageKey) || "{}");
          saved.gallery = photos;
          localStorage.setItem(user.storageKey, JSON.stringify(saved));
        }
      } catch (e) {}
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        fetch(DB_URL + "/players/" + myDbKey + "/gallery.json", {
          method: "PUT",
          body: JSON.stringify(photos)
        }).catch(() => {});
      }
    }
  }

  function openLobbyPhotosModal() {
    let modal = document.getElementById("nkLobbyPhotosModal");
    if (modal) modal.remove();

    const isEn = window.nkcLang === "en";
    const photos = loadUserPhotos();

    modal = document.createElement("div");
    modal.id = "nkLobbyPhotosModal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:1000000;background:rgba(15,18,30,0.75);backdrop-filter:blur(6px);" +
      "display:flex;align-items:center;justify-content:center;padding:14px;";

    modal.innerHTML =
      '<div style="width:100%;max-width:460px;max-height:86vh;background:#ffffff;border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 14px 36px rgba(0,0,0,0.35);color:#1e1e2f;">' +
        '<div style="padding:14px 16px;border-bottom:1px solid #eceef4;display:flex;align-items:center;justify-content:space-between;">' +
          '<div style="font-size:1.05rem;font-weight:900;color:#e91e63;">🖼️ ' + (isEn ? "My Photos" : "Moje slike") + ' (' + photos.length + ')</div>' +
          '<button type="button" id="nkClosePhotosModal" style="border:none;background:#f5f6fa;color:#1e1e2f;width:32px;height:32px;border-radius:50%;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +

        '<div style="padding:12px 16px;border-bottom:1px solid #eceef4;background:#fff8fb;">' +
          '<div id="nkAddPhotoWrap" style="position:relative;width:100%;padding:11px;border-radius:12px;background:linear-gradient(135deg,#e91e63,#c2185b);color:#fff;font-weight:800;font-size:0.9rem;text-align:center;cursor:pointer;box-shadow:0 3px 10px rgba(233,30,99,0.3);overflow:hidden;">' +
            '➕ ' + (isEn ? "Upload New Photo" : "Ubaci novu sliku") +
            '<input type="file" id="nkGalleryFileInp" accept="image/*" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;z-index:5;" />' +
          '</div>' +
        '</div>' +

        '<div id="nkPhotosGrid" style="padding:14px;overflow-y:auto;display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">' +
          (photos.length === 0
            ? '<div style="grid-column:1/-1;text-align:center;padding:28px 10px;color:#788292;font-size:0.86rem;">' +
                (isEn ? "No photos yet. Tap the button above to add your first photo!" : "Još nemaš ubačenih slika. Dodirni dugme iznad da dodaš prvu sliku!") +
              '</div>'
            : photos.map((src, idx) =>
                '<div style="position:relative;border-radius:12px;overflow:hidden;border:1px solid #eceef4;background:#f5f6fa;aspect-ratio:1/1;">' +
                  '<img src="' + src + '" data-idx="' + idx + '" class="nk-gal-thumb" style="width:100%;height:100%;object-fit:cover;cursor:pointer;" />' +
                  '<div style="position:absolute;bottom:6px;left:6px;right:6px;display:flex;justify-content:space-between;gap:4px;">' +
                    '<button type="button" data-setav="' + idx + '" style="flex:1;padding:5px 6px;border:none;border-radius:8px;background:rgba(255,255,255,0.92);color:#1e1e2f;font-size:0.7rem;font-weight:800;cursor:pointer;">👤 ' + (isEn ? "Avatar" : "Profilna") + '</button>' +
                    '<button type="button" data-del="' + idx + '" style="padding:5px 8px;border:none;border-radius:8px;background:rgba(229,57,53,0.92);color:#fff;font-size:0.72rem;font-weight:800;cursor:pointer;">🗑️</button>' +
                  '</div>' +
                '</div>'
              ).join('')
          ) +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    document.getElementById("nkClosePhotosModal").onclick = () => modal.remove();
    modal.onclick = ev => { if (ev.target === modal) modal.remove(); };

    // Dodavanje nove slike
    document.getElementById("nkGalleryFileInp").onchange = async function(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const dataUrl = await compressGalleryPhoto(file, 650);
      const list = loadUserPhotos();
      list.unshift(dataUrl);
      if (list.length > 12) list.pop();
      saveUserPhotos(list);
      openLobbyPhotosModal();
    };

    // Postavljanje slike kao profilne
    modal.querySelectorAll("[data-setav]").forEach(btn => {
      btn.onclick = function() {
        const idx = Number(btn.getAttribute("data-setav"));
        const list = loadUserPhotos();
        const chosen = list[idx];
        if (!chosen) return;
        if (typeof currentUser !== "undefined" && currentUser) {
          currentUser.photo = chosen;
          currentUser.avatarUrl = chosen;
          try {
            if (currentUser.storageKey) {
              const saved = JSON.parse(localStorage.getItem(currentUser.storageKey) || "{}");
              saved.photo = chosen;
              saved.avatarUrl = chosen;
              localStorage.setItem(currentUser.storageKey, JSON.stringify(saved));
            }
          } catch (err) {}
          if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
            fetch(DB_URL + "/players/" + myDbKey + "/photo.json", {
              method: "PUT",
              body: JSON.stringify(chosen)
            }).catch(() => {});
          }
        }
        const avWrap = document.getElementById("nkWlAvatarWrap");
        if (avWrap) {
          const inp = avWrap.querySelector("input");
          avWrap.innerHTML = '<img src="' + chosen + '" style="width:100%;height:100%;object-fit:cover;" />';
          if (inp) avWrap.appendChild(inp);
        }
        alert(isEn ? "Profile photo updated!" : "Profilna slika je uspešno postavljena!");
      };
    });

    // Brisanje slike
    modal.querySelectorAll("[data-del]").forEach(btn => {
      btn.onclick = function() {
        const idx = Number(btn.getAttribute("data-del"));
        const list = loadUserPhotos();
        list.splice(idx, 1);
        saveUserPhotos(list);
        openLobbyPhotosModal();
      };
    });

    // Pregled slike preko celog ekrana
    modal.querySelectorAll(".nk-gal-thumb").forEach(img => {
      img.onclick = function() {
        const full = document.createElement("div");
        full.style.cssText = "position:fixed;inset:0;z-index:1000005;background:rgba(0,0,0,0.92);display:flex;align-items:center;justify-content:center;padding:16px;";
        full.innerHTML = '<img src="' + img.src + '" style="max-width:100%;max-height:92vh;border-radius:12px;" />';
        full.onclick = () => full.remove();
        document.body.appendChild(full);
      };
    });
  }

  // Pretvori dugme #nkWlProfileBtn u dugme "🖼️ Slike" i prikaži ga
  function syncPhotosButtonInLobby() {
    const lobby = document.getElementById("nkWhiteLobbyScreen");
    if (!lobby) return;
    const btn = document.getElementById("nkWlProfileBtn");
    if (!btn) return;

    const isEn = window.nkcLang === "en";
    const count = loadUserPhotos().length;
    btn.style.setProperty("display", "inline-flex", "important");
    btn.style.alignItems = "center";
    btn.style.gap = "5px";
    btn.style.background = "#fff0f5";
    btn.style.border = "1px solid #f8bbd0";
    btn.style.color = "#c2185b";
    btn.style.padding = "9px 14px";
    btn.style.fontSize = "0.92rem";
    btn.innerHTML = '<span style="font-size:1.15rem;">🖼️</span>' + (isEn ? "Photos" : "Slike") + " (" + count + ")";

    if (!btn._photosWired) {
      btn._photosWired = true;
      btn.addEventListener("click", function(e) {
        e.stopImmediatePropagation();
        openLobbyPhotosModal();
      }, true);
    }
  }

  syncPhotosButtonInLobby();
  setInterval(syncPhotosButtonInLobby, 500);
})();
// === ZAMENA STAROG DUGMETA POTPUNO NOVIM DUGMETOM "🖼️ SLIKE" (BEZ MEŠANJA) ===
(function replaceOldBtnWithCleanGalleryBtn() {
  const hideOld = document.createElement("style");
  hideOld.textContent = "#nkWlProfileBtn { display: none !important; visibility: hidden !important; pointer-events: none !important; }";
  document.head.appendChild(hideOld);

  function ensureCleanGalleryBtn() {
    const lobby = document.getElementById("nkWhiteLobbyScreen");
    if (!lobby) return;
    const oldBtn = document.getElementById("nkWlProfileBtn");
    if (!oldBtn || !oldBtn.parentElement) return;

    let newBtn = document.getElementById("nkWlCleanGalleryBtn");
    if (!newBtn) {
      newBtn = document.createElement("button");
      newBtn.type = "button";
      newBtn.id = "nkWlCleanGalleryBtn";
      newBtn.style.cssText =
        "display:inline-flex;align-items:center;gap:6px;background:#fff0f5;border:1px solid #f8bbd0;" +
        "color:#c2185b;padding:9px 15px;border-radius:20px;font-size:0.95rem;font-weight:800;cursor:pointer;";
      newBtn.onclick = function(e) {
        e.stopPropagation();
        oldBtn.click();
      };
      oldBtn.parentElement.appendChild(newBtn);
    }

    const user = (typeof currentUser !== "undefined" && currentUser) ? currentUser : { name: "Igrač" };
    const uKey = String(user.storageKey || user.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
    let count = 0;
    try {
      const arr = JSON.parse(localStorage.getItem("nkc_gallery_" + uKey) || "[]");
      if (Array.isArray(arr)) count = arr.length;
    } catch (e) {}

    const isEn = window.nkcLang === "en";
    newBtn.innerHTML = '<span style="font-size:1.18rem;">🖼️</span> ' + (isEn ? "Photos" : "Slike") + " (" + count + ")";
  }

  ensureCleanGalleryBtn();
  setInterval(ensureCleanGalleryBtn, 400);
})();
// === ZAKLJUČANE PARICE I SLIKE NA PROFILU + NOVI STATUS: "👑 ZLATNI NEON STATUS" ===
(function initGoldenNeonStatusAndPrivacy() {
  const GOLD_NEON_POINTS_REQ = 5000;
  const GOLD_NEON_COIN_PRICE = 1500;

  function isOwnerBoss(u) {
    if (!u) return false;
    const nm = String(u.name || "").trim().toLowerCase();
    return u.isBoss === true || u.coins === Infinity || Number(u.rankId) === 99 || nm === "boss" || nm === "duki";
  }

  // Proveri da li igrač ima aktivan Zlatni Neon Status (ili je BOSS)
  window.hasGoldenNeonStatus = function(u) {
    const usr = u || (typeof currentUser !== "undefined" ? currentUser : null);
    if (!usr) return false;
    if (isOwnerBoss(usr)) return true;
    const pts = Number(usr.points || usr.kisses || 0);
    if (pts >= GOLD_NEON_POINTS_REQ) return true;
    const uKey = String(usr.storageKey || usr.name || "").toLowerCase().replace(/[^a-z0-9]/g, "_");
    const exp = Number(localStorage.getItem("nkc_gold_neon_exp_" + uKey) || usr.goldNeonUntil || 0);
    return exp > Date.now();
  };

  // Dnevni bonus cipelica za Zlatni Neon Status (15 običnih + 5 zlatnih svaki dan!)
  function grantDailyGoldenNeonShoes() {
    if (typeof currentUser === "undefined" || !currentUser || !currentUser.name) return;
    if (!window.hasGoldenNeonStatus(currentUser) || isOwnerBoss(currentUser)) return;

    const today = new Date().toISOString().slice(0, 10);
    const uKey = String(currentUser.storageKey || currentUser.name).toLowerCase().replace(/[^a-z0-9]/g, "_");
    const lastDay = localStorage.getItem("nkc_gn_shoes_day_" + uKey);
    if (lastDay === today) return;

    localStorage.setItem("nkc_gn_shoes_day_" + uKey, today);
    const invKey = "nk_shoes_inv_" + uKey;
    let inv = { normal: 3, gold: 0, day: today };
    try {
      const old = JSON.parse(localStorage.getItem(invKey) || "null");
      if (old) inv = old;
    } catch (e) {}

    inv.normal = Math.max(Number(inv.normal || 0), 15);
    inv.gold = Math.max(Number(inv.gold || 0), 5);
    inv.day = today;
    try { localStorage.setItem(invKey, JSON.stringify(inv)); } catch (e) {}
  }

  // Prozor za kupovinu ili pregled Zlatnog Neon Statusa
  window.openGoldenNeonModal = function() {
    let m = document.getElementById("nkGoldenNeonModal");
    if (m) m.remove();

    const user = (typeof currentUser !== "undefined" && currentUser) ? currentUser : { name: "Igrač", coins: 0, points: 0 };
    const active = window.hasGoldenNeonStatus(user);
    const pts = Number(user.points || user.kisses || 0);

    m = document.createElement("div");
    m.id = "nkGoldenNeonModal";
    m.style.cssText =
      "position:fixed;inset:0;z-index:1000010;background:rgba(10,12,24,0.8);backdrop-filter:blur(6px);" +
      "display:flex;align-items:center;justify-content:center;padding:16px;";

    m.innerHTML =
      '<div style="width:100%;max-width:410px;background:linear-gradient(160deg,#fffdf5,#fff4d6);border:2px solid #ffb300;border-radius:20px;padding:20px;color:#2c1e00;box-shadow:0 14px 36px rgba(0,0,0,0.4);">' +
        '<div style="text-align:center;font-size:2.2rem;margin-bottom:4px;">👑</div>' +
        '<div style="text-align:center;font-size:1.25rem;font-weight:900;color:#b26a00;">Zlatni Neon Status</div>' +
        '<div style="text-align:center;font-size:0.82rem;color:#6d4c00;margin:4px 0 14px;">' +
          (active ? "✅ Status je AKTIVAN na tvom profilu!" : "Otključaj ekskluzivne VIP privilegije u klubu") +
        '</div>' +

        '<div style="background:#ffffff;border:1px solid #ffe082;border-radius:14px;padding:12px 14px;margin-bottom:14px;font-size:0.85rem;line-height:1.6;">' +
          '<div>👁️ <b>Vidiš ko ti je gledao profil</b> (lista posetilaca)</div>' +
          '<div>🖼️ <b>Otključavaš i gledaš tuđe slike</b> na profilima</div>' +
          '<div>👢 <b>Dnevno dobijaš 15 običnih + 5 zlatnih cipelica</b></div>' +
          '<div>👑 <b>Zlatna kruna</b> pored tvog imena u Lobiju i sobama</div>' +
        '</div>' +

        '<div style="font-size:0.8rem;color:#5d4037;text-align:center;margin-bottom:12px;">' +
          '⭐ Osvaja se besplatno na <b>' + GOLD_NEON_POINTS_REQ + ' poena</b> (tvoji poeni: <b>' + pts + '</b>)' +
        '</div>' +

        (active
          ? '<button type="button" id="nkCloseGnBtn" style="width:100%;padding:11px;border:none;border-radius:12px;background:linear-gradient(135deg,#ffb300,#fb8c00);color:#fff;font-weight:900;font-size:0.92rem;cursor:pointer;">✨ Super, zatvori</button>'
          : '<button type="button" id="nkBuyGnCoinsBtn" style="width:100%;padding:12px;margin-bottom:8px;border:none;border-radius:12px;background:linear-gradient(135deg,#ffb300,#f57c00);color:#fff;font-weight:900;font-size:0.92rem;cursor:pointer;box-shadow:0 4px 12px rgba(245,124,0,0.35);">👑 Kupi Zlatni Neon (' + GOLD_NEON_COIN_PRICE + ' 🪙 / 30 dana)</button>' +
            '<button type="button" id="nkCloseGnBtn" style="width:100%;padding:9px;border:none;border-radius:10px;background:rgba(0,0,0,0.08);color:#4e342e;font-weight:700;cursor:pointer;">Zatvori</button>'
        ) +
      '</div>';

    document.body.appendChild(m);
    document.getElementById("nkCloseGnBtn").onclick = () => m.remove();
    m.onclick = ev => { if (ev.target === m) m.remove(); };

    const buyBtn = document.getElementById("nkBuyGnCoinsBtn");
    if (buyBtn) {
      buyBtn.onclick = function() {
        if (Number(user.coins || 0) < GOLD_NEON_COIN_PRICE) {
          alert("Nemaš dovoljno novčića (" + GOLD_NEON_COIN_PRICE + " 🪙) za Zlatni Neon Status!");
          return;
        }
        user.coins = Number(user.coins || 0) - GOLD_NEON_COIN_PRICE;
        const uKey = String(user.storageKey || user.name || "").toLowerCase().replace(/[^a-z0-9]/g, "_");
        const until = Date.now() + 30 * 24 * 60 * 60 * 1000;
        user.goldNeonUntil = until;
        try { localStorage.setItem("nkc_gold_neon_exp_" + uKey, String(until)); } catch (e) {}

        if (typeof updateHeaderUI === "function") updateHeaderUI();
        if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
          fetch(DB_URL + "/players/" + myDbKey + ".json", {
            method: "PATCH",
            body: JSON.stringify({ coins: user.coins, goldNeonUntil: until })
          }).catch(() => {});
        }
        grantDailyGoldenNeonShoes();
        m.remove();
        alert("👑 Čestitamo! Aktiviran je Zlatni Neon Status (15 običnih + 5 zlatnih cipelica dnevno)!");
      };
    }
  };

  // Dodaj dugme "👑 Zlatni Neon" u Lobi pored novčića i zvezdice
  function injectGoldenNeonBadgeInLobby() {
    const ptsBadge = document.getElementById("nkWlPointsVal");
    if (!ptsBadge || !ptsBadge.parentElement || !ptsBadge.parentElement.parentElement) return;
    const row = ptsBadge.parentElement.parentElement;

    let gnPill = document.getElementById("nkWlGoldNeonPill");
    if (!gnPill) {
      gnPill = document.createElement("button");
      gnPill.type = "button";
      gnPill.id = "nkWlGoldNeonPill";
      gnPill.style.cssText =
        "display:inline-flex;align-items:center;gap:5px;background:linear-gradient(135deg,#fff8e1,#ffecb3);" +
        "border:1.5px solid #ffb300;padding:5px 11px;border-radius:20px;font-size:0.82rem;font-weight:900;" +
        "color:#995c00;cursor:pointer;box-shadow:0 2px 6px rgba(255,179,0,0.22);";
      gnPill.onclick = () => window.openGoldenNeonModal();
      row.appendChild(gnPill);
    }

    const active = window.hasGoldenNeonStatus();
    gnPill.innerHTML = active ? "👑 Zlatni Neon ✅" : "👑 Zlatni Neon";
  }

  // Zabeleži ko je gledao profil i zaštiti parice + slike kad se otvori tuđi profil
  function protectProfileModalPrivacy() {
    const profModal = document.getElementById("profileModal");
    if (!profModal || profModal.classList.contains("hidden") || profModal.style.display === "none") return;

    const nameEl = document.getElementById("profName");
    if (!nameEl) return;
    const cl = nameEl.cloneNode(true);
    cl.querySelectorAll("svg, span, img, button").forEach(x => x.remove());
    const viewedName = (cl.textContent || "").trim();
    if (!viewedName) return;

    const me = (typeof currentUser !== "undefined" && currentUser) ? currentUser : {};
    const myName = String(me.name || "").trim();
    const isSelf = myName && myName.toLowerCase() === viewedName.toLowerCase();
    const iAmBoss = isOwnerBoss(me);
    const iHaveGoldNeon = window.hasGoldenNeonStatus(me);

    // 1. Zabeleži posetu profilu u Firebase (ako gledaš tuđi profil)
    const visitSig = viewedName + "_" + myName;
    if (!isSelf && myName && profModal._lastVisitSig !== visitSig && typeof DB_URL !== "undefined") {
      profModal._lastVisitSig = visitSig;
      const targetKey = viewedName.toLowerCase().replace(/[^a-z0-9]/g, "_");
      fetch(DB_URL + "/profile_views/" + targetKey + "/" + Date.now() + ".json", {
        method: "PUT",
        body: JSON.stringify({ viewer: myName, time: Date.now() })
      }).catch(() => {});
    }

    // 2. Zaključaj PARICE na tuđem profilu (vidi samo vlasnik tog profila i ti kao BOSS)
    profModal.querySelectorAll("div, span, p, b, strong").forEach(el => {
      if (el.children.length === 0 && /novči|coins|🪙/i.test(el.textContent || "") && /\d+|∞/.test(el.textContent || "")) {
        if (!isSelf && !iAmBoss) {
          el.textContent = "🪙 🔒 Zaključano";
        }
      }
    });

    // 3. Zaključaj SLIKE na tuđem profilu (vidi vlasnik profila, BOSS i Zlatni Neon Status)
    const canSeePhotos = isSelf || iAmBoss || iHaveGoldNeon;
    let lockBox = document.getElementById("nkProfilePhotosPrivacyBox");
    if (!lockBox) {
      lockBox = document.createElement("div");
      lockBox.id = "nkProfilePhotosPrivacyBox";
      lockBox.style.cssText = "margin-top:10px;padding:10px 12px;border-radius:12px;text-align:center;font-size:0.8rem;";
      const bodyTarget = profModal.querySelector(".modal-content, .profile-card") || profModal;
      bodyTarget.appendChild(lockBox);
    }
        if (!canSeePhotos) {
      profModal.querySelectorAll("img").forEach(img => {
        if (!img.closest("#profAvatar") && img.id !== "profAvatar") {
          img.style.filter = "blur(14px)";
        }
      });
      lockBox.style.background = "rgba(255,179,0,0.14)";
      lockBox.style.border = "1px solid rgba(255,179,0,0.5)";
      lockBox.style.color = "#ffd54f";
      lockBox.innerHTML =
        "🔒 <b>Slike i novčići su zaključani.</b><br>" +
        "Aktiviraj <b>👑 Zlatni Neon Status</b> da bi video tuđe slike!";
    } else {
      profModal.querySelectorAll("img").forEach(img => { img.style.filter = ""; });

      if (isSelf && (iHaveGoldNeon || iAmBoss) && typeof DB_URL !== "undefined") {
        const myKey = myName.toLowerCase().replace(/[^a-z0-9]/g, "_");
        if (!lockBox._loadedViews) {
          lockBox._loadedViews = true;
          fetch(DB_URL + "/profile_views/" + myKey + ".json?t=" + Date.now())
            .then(r => r.json())
            .then(data => {
              const list = data ? Object.values(data).reverse().slice(0, 6) : new Array();
              lockBox.style.background = "rgba(255,215,0,0.12)";
              lockBox.style.border = "1px solid rgba(255,215,0,0.45)";
              lockBox.style.color = "#fff8e1";
              lockBox.innerHTML = list.length > 0
                ? ("👁️ <b>Ko ti je gledao profil:</b> " + list.map(v => v.viewer).join(", "))
                : "👁️ <b>Ko ti je gledao profil:</b> Još niko nije posetio tvoj profil.";
            })
            .catch(() => {});
        }
      } else {
        lockBox.innerHTML = "";
      }
    }
  }

  grantDailyGoldenNeonShoes();
  setInterval(() => {
    grantDailyGoldenNeonShoes();
    injectGoldenNeonBadgeInLobby();
    protectProfileModalPrivacy();
  }, 700);
})();
// === TRAJNO FIKSIRANJE GORNJE TRAKE LOBIJA (NULA POMERANJA) ===
(function freezeLobbyTopBar() {
  const css = document.createElement("style");
  css.textContent = [
    "#nkWhiteLobbyScreen > div:first-child { position: relative !important; height: 64px !important; padding: 0 16px !important; display: block !important; }",
    "#nkWhiteLobbyScreen > div:first-child > div:first-child { position: absolute !important; left: 16px !important; top: 50% !important; transform: translateY(-50%) !important; max-width: calc(100% - 295px) !important; }",
    "#nkWhiteLobbyScreen > div:first-child > div:last-child { position: absolute !important; right: 16px !important; top: 50% !important; transform: translateY(-50%) !important; display: flex !important; align-items: center !important; gap: 8px !important; margin: 0 !important; }",
    "#nkWlLangBtn { position: static !important; width: 106px !important; height: 40px !important; padding: 0 !important; margin: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; }",
    "#nkWlInboxBtn { position: relative !important; width: 42px !important; height: 42px !important; padding: 0 !important; margin: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; }",
    "#nkWlCleanGalleryBtn { position: static !important; width: 112px !important; height: 40px !important; padding: 0 !important; margin: 0 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; }"
  ].join("\n");
  document.head.appendChild(css);
})();
// === POTPUNO STATIČNA GORNJA TRAKA LOBIJA (NULA POMERANJA) ===
(function buildRockSolidLobbyHeader() {
  const st = document.createElement("style");
  st.textContent = [
    "#nkWhiteLobbyScreen > div:first-child { display: none !important; }",
    "#nkWhiteLobbyScreen { padding-top: 66px !important; }",
    "#nkSolidTopHeader { position: fixed; top: 0; left: 0; right: 0; height: 64px; z-index: 999999; background: #ffffff; border-bottom: 1px solid #eceef4; box-shadow: 0 2px 8px rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: space-between; padding: 0 14px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }",
    "#nkSolidBrand { font-size: 1.35rem; font-weight: 900; background: linear-gradient(90deg, #e91e63, #8e24aa); -webkit-background-clip: text; -webkit-text-fill-color: transparent; white-space: nowrap; }",
    "#nkSolidActions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }",
    "#nkSolidLang { width: 102px; height: 40px; border-radius: 20px; border: 1px solid #e0e3eb; background: #f5f6fa; color: #1e1e2f; font-size: 0.84rem; font-weight: 800; cursor: pointer; }",
    "#nkSolidInbox { position: relative; width: 44px; height: 44px; border-radius: 50%; border: 1px solid #eceef4; background: #fff0f5; color: #d81b60; font-size: 1.35rem; cursor: pointer; display: flex; align-items: center; justify-content: center; }",
    "#nkSolidPhotos { width: 112px; height: 40px; border-radius: 20px; border: 1px solid #f8bbd0; background: #fff0f5; color: #c2185b; font-size: 0.9rem; font-weight: 800; cursor: pointer; }"
  ].join("\n");
  document.head.appendChild(st);

  function renderSolidHeader() {
    const lobby = document.getElementById("nkWhiteLobbyScreen");
    let hdr = document.getElementById("nkSolidTopHeader");

    if (!lobby || lobby.style.display === "none") {
      if (hdr) hdr.style.display = "none";
      return;
    }

    if (!hdr) {
      hdr = document.createElement("div");
      hdr.id = "nkSolidTopHeader";
      hdr.innerHTML =
        '<div id="nkSolidBrand">💋 NeonKiss Club</div>' +
        '<div id="nkSolidActions">' +
          '<button type="button" id="nkSolidLang">🇷🇸 SR / 🇬🇧 EN</button>' +
          '<button type="button" id="nkSolidInbox">💌</button>' +
          '<button type="button" id="nkSolidPhotos">🖼️ Slike</button>' +
        '</div>';
      document.body.appendChild(hdr);

      document.getElementById("nkSolidLang").onclick = function() {
        window.nkcLang = window.nkcLang === "sr" ? "en" : "sr";
        localStorage.setItem("nkc_lang", window.nkcLang);
        const mainLang = document.getElementById("btnLang");
        if (mainLang) mainLang.click();
        updateSolidTexts();
      };

      document.getElementById("nkSolidInbox").onclick = function() {
        if (typeof window.openMessengerPage === "function") {
          window.openMessengerPage(null);
        } else {
          const b = document.getElementById("nkHudInbox") || document.getElementById("btnEnv");
          if (b) b.click();
        }
      };

      document.getElementById("nkSolidPhotos").onclick = function() {
        const oldBtn = document.getElementById("nkWlProfileBtn");
        if (oldBtn) oldBtn.click();
      };
    }

    hdr.style.display = "flex";
    updateSolidTexts();
  }

  function updateSolidTexts() {
    const isEn = window.nkcLang === "en";
    const langEl = document.getElementById("nkSolidLang");
    if (langEl) langEl.textContent = isEn ? "🇬🇧 EN / 🇷🇸 SR" : "🇷🇸 SR / 🇬🇧 EN";

    const user = (typeof currentUser !== "undefined" && currentUser) ? currentUser : { name: "Igrač" };
    const uKey = String(user.storageKey || user.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
    let count = 0;
    try {
      const arr = JSON.parse(localStorage.getItem("nkc_gallery_" + uKey) || "[]");
      if (Array.isArray(arr)) count = arr.length;
    } catch (e) {}

    const phEl = document.getElementById("nkSolidPhotos");
    if (phEl) phEl.textContent = "🖼️ " + (isEn ? "Photos" : "Slike") + " (" + count + ")";
  }

  renderSolidHeader();
  setInterval(renderSolidHeader, 600);
})();
// === DIREKTNO "+" ZA GALERIJU SLIKA (BEZ PLUS-A NA PROFILNOJ SLICI) ===
(function directGalleryPlusFix() {
  // Ukloni plus sa profilne slike ako postoji
  const hideAvPlus = document.createElement("style");
  hideAvPlus.textContent = "#nkWlAvatarPlusBadge { display: none !important; }";
  document.head.appendChild(hideAvPlus);

  function compressGalImg(file) {
    return new Promise(resolve => {
      const reader = new FileReader();
      reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, 650 / img.width);
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function getGalKey() {
    const user = (typeof currentUser !== "undefined" && currentUser) ? currentUser : { name: "Igrač" };
    const uKey = String(user.storageKey || user.name || "guest").toLowerCase().replace(/[^a-z0-9]/g, "_");
    return { user, uKey, lsKey: "nkc_gallery_" + uKey };
  }

  function readGal() {
    const { user, lsKey } = getGalKey();
    try {
      const arr = JSON.parse(localStorage.getItem(lsKey) || "[]");
      if (Array.isArray(arr)) return arr;
    } catch (e) {}
    return Array.isArray(user.gallery) ? user.gallery : new Array();
  }

  function writeGal(list) {
    const { user, lsKey } = getGalKey();
    try { localStorage.setItem(lsKey, JSON.stringify(list)); } catch (e) {}
    if (user) {
      user.gallery = list;
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        fetch(DB_URL + "/players/" + myDbKey + "/gallery.json", {
          method: "PUT",
          body: JSON.stringify(list)
        }).catch(() => {});
      }
    }
  }

  window.openCleanGalleryWithPlus = function() {
    let modal = document.getElementById("nkCleanGalModal");
    if (modal) modal.remove();

    const isEn = window.nkcLang === "en";
    const photos = readGal();

    modal = document.createElement("div");
    modal.id = "nkCleanGalModal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:1000020;background:rgba(15,18,30,0.78);backdrop-filter:blur(6px);" +
      "display:flex;align-items:center;justify-content:center;padding:14px;";

    modal.innerHTML =
      '<div style="width:100%;max-width:460px;max-height:86vh;background:#ffffff;border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 14px 36px rgba(0,0,0,0.35);color:#1e1e2f;">' +
        '<div style="padding:14px 16px;border-bottom:1px solid #eceef4;display:flex;align-items:center;justify-content:space-between;">' +
          '<div style="font-size:1.05rem;font-weight:900;color:#e91e63;">🖼️ ' + (isEn ? "My Gallery" : "Moja galerija") + ' (' + photos.length + ')</div>' +
          '<button type="button" id="nkCloseCleanGal" style="border:none;background:#f5f6fa;color:#1e1e2f;width:34px;height:34px;border-radius:50%;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +

        '<div style="padding:14px;overflow-y:auto;display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">' +
          // VELIKA "+" KARTICA U GALERIJI ZA DODAVANJE SLIKA
          '<div style="position:relative;border-radius:12px;border:2px dashed #e91e63;background:#fff0f5;aspect-ratio:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#c2185b;cursor:pointer;overflow:hidden;">' +
            '<div style="font-size:2.6rem;font-weight:900;line-height:1;">+</div>' +
            '<div style="font-size:0.8rem;font-weight:800;margin-top:6px;">' + (isEn ? "Add Photo" : "Dodaj sliku") + '</div>' +
            '<input type="file" id="nkCleanGalInp" accept="image/*" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;z-index:10;" />' +
          '</div>' +

          photos.map((src, idx) =>
            '<div style="position:relative;border-radius:12px;overflow:hidden;border:1px solid #eceef4;background:#f5f6fa;aspect-ratio:1/1;">' +
              '<img src="' + src + '" class="nk-cgal-img" style="width:100%;height:100%;object-fit:cover;cursor:pointer;" />' +
              '<button type="button" data-delgal="' + idx + '" style="position:absolute;top:6px;right:6px;width:28px;height:28px;border:none;border-radius:50%;background:rgba(229,57,53,0.92);color:#fff;font-size:0.8rem;font-weight:900;cursor:pointer;">🗑️</button>' +
            '</div>'
          ).join('') +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);

    document.getElementById("nkCloseCleanGal").onclick = () => modal.remove();
    modal.onclick = ev => { if (ev.target === modal) modal.remove(); };

    document.getElementById("nkCleanGalInp").onchange = async function(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const dataUrl = await compressGalImg(file);
      const list = readGal();
      list.unshift(dataUrl);
      if (list.length > 15) list.pop();
      writeGal(list);
      window.openCleanGalleryWithPlus();
    };

    modal.querySelectorAll("[data-delgal]").forEach(btn => {
      btn.onclick = function() {
        const idx = Number(btn.getAttribute("data-delgal"));
        const list = readGal();
        list.splice(idx, 1);
        writeGal(list);
        window.openCleanGalleryWithPlus();
      };
    });

    modal.querySelectorAll(".nk-cgal-img").forEach(img => {
      img.onclick = function() {
        const full = document.createElement("div");
        full.style.cssText = "position:fixed;inset:0;z-index:1000030;background:rgba(0,0,0,0.92);display:flex;align-items:center;justify-content:center;padding:16px;";
        full.innerHTML = '<img src="' + img.src + '" style="max-width:100%;max-height:92vh;border-radius:12px;" />';
        full.onclick = () => full.remove();
        document.body.appendChild(full);
      };
    });
  };

  // Poveži dugme "🖼️ Slike" gore da direktno otvara ovu galeriju sa "+" karticom
  document.addEventListener("click", function(e) {
    if (e.target.closest("#nkSolidPhotos") || e.target.closest("#nkWlCleanGalleryBtn")) {
      e.stopImmediatePropagation();
      window.openCleanGalleryWithPlus();
    }
  }, true);
})();
// === DUGME ZA PREVOD U JEDNOM REDU + SAKRIJ DONJE DUGMIĆE SOBE DOK SI U LOBIJU ===
(function polishLobbyLangAndBottomButtons() {
  const css = document.createElement("style");
  css.textContent = [
    "#nkSolidLang { width: 128px !important; white-space: nowrap !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; padding: 0 8px !important; }",
    "body:has(#nkWhiteLobbyScreen) #nkRoomSwitchBtn, body:has(#nkWhiteLobbyScreen) #nkMusicToggleBtn, body:has(#nkWhiteLobbyScreen) [id*='music'], body:has(#nkWhiteLobbyScreen) [id*='Music'] { display: none !important; }"
  ].join("\n");
  document.head.appendChild(css);
})();

// === PRIVREMENI TEST: UKLJUČI 2 POSTOJEĆA BOTA IZ INITIAL_BOTS KAD SI SAM U SOBI ===
(function enableInitialBotsForTest() {
  setInterval(() => {
    if (typeof players === "undefined" || typeof INITIAL_BOTS === "undefined" || !Array.isArray(INITIAL_BOTS)) return;
    const realPlayers = players.filter(p => !String(p.id || "").startsWith("bot"));

    // Ako je samo 1 pravi igrač za stolom, ubaci prva 2 bota iz INITIAL_BOTS
    if (realPlayers.length === 1 && players.length < 3) {
      INITIAL_BOTS.slice(0, 2).forEach((b, i) => {
        const botId = b.id || ("bot_test_" + i);
        if (!players.some(p => p.id === botId)) {
          players.push(Object.assign({}, b, { id: botId }));
        }
      });
      if (typeof renderTableSeats === "function") renderTableSeats();
    }
    // Čim uđe drugi pravi igrač, skloni botove sa stola
    else if (realPlayers.length >= 2 && players.some(p => String(p.id || "").startsWith("bot"))) {
      for (let i = players.length - 1; i >= 0; i--) {
        if (String(players[i].id || "").startsWith("bot")) players.splice(i, 1);
      }
      if (typeof renderTableSeats === "function") renderTableSeats();
    }
  }, 1500);
  // ============================================================================
// === AUTENTIČNI KISS KISS SISTEM (3s NAJAVA -> 8s ŠANSA -> 3.2s FLAŠA -> 5s ODLUKA) ===
// ============================================================================
(function initAuthenticKissKiss() {
  let kkHandledAnimRound = "";
  let kkHandledResultId = "";
  let kkTurnIndex = 0;

  function normGender(g) {
    const s = String(g || "").trim().toLowerCase();
    if (s.startsWith("z") || s.startsWith("ž") || s === "f" || s === "female") return "F";
    return "M";
  }

    function getTablePlayers() {
    const seen = new Set();
    const result = [];
    if (typeof players !== "undefined" && Array.isArray(players)) {
      players.forEach(p => {
        if (!p || !p.name) return;
        const key = String(p.name).trim().toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        result.push(p);
      });
    }
    if (result.length < 3) {
      document.querySelectorAll("#seatsContainer .seat").forEach((s, idx) => {
        const tag = s.querySelector(".seat-name, .seat-name-tag");
        const nm = tag ? tag.textContent.trim() : "";
        if (!nm || /slobodno|prazno|\+/i.test(nm)) return;
        const key = nm.toLowerCase();
        if (seen.has(key)) return;
        seen.add(key);
        result.push({ name: nm, gender: s.dataset.gender || "M", seatIndex: idx });
      });
    }
    // Sakrij staru ljubičastu pilulu "Na redu:" i staro dugme ZAVRTI FLAŠU kad su 3+ igrača
    if (result.length >= 3) {
      const spinBtn = document.getElementById("btnSpin");
      if (spinBtn) spinBtn.style.setProperty("display", "none", "important");
      document.querySelectorAll("div, span, p").forEach(el => {
        if (el.children.length === 0 && el.textContent && el.textContent.includes("Na redu:")) {
          const pill = el.closest("div") || el;
          pill.style.setProperty("display", "none", "important");
        }
      });
    }
    return result;
  }


  function ensureKissKissUI() {
    let box = document.getElementById("kkAuthenticBox");
    if (box) return box;

    const style = document.createElement("style");
    style.textContent =
      "#kkAuthenticBox {" +
        "display: none;" +
        "position: fixed !important;" +
        "top: auto !important;" +
        "bottom: 72px !important;" +
        "left: 50% !important;" +
        "transform: translateX(-50%) !important;" +
        "z-index: 9800 !important;" +
        "width: min(92vw, 350px) !important;" +
        "padding: 9px 12px !important;" +
        "border-radius: 16px !important;" +
        "box-sizing: border-box !important;" +
        "background: linear-gradient(135deg, rgba(18, 7, 36, 0.96), rgba(58, 10, 50, 0.96)) !important;" +
        "border: 1.5px solid rgba(255, 64, 129, 0.85) !important;" +
        "box-shadow: 0 8px 28px rgba(0, 0, 0, 0.8), 0 0 16px rgba(255, 64, 129, 0.35) !important;" +
        "color: #fff !important;" +
        "text-align: center !important;" +
        "backdrop-filter: blur(10px) !important;" +
      "}" +
      ".kk-top-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 5px; }" +
      ".kk-title { font-size: 0.83rem; font-weight: 800; color: #ff80ab; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }" +
      ".kk-timer { font-size: 0.78rem; font-weight: 800; color: #ffd54f; background: rgba(255, 213, 79, 0.16); padding: 2px 8px; border-radius: 99px; white-space: nowrap; }" +
      ".kk-pair-row { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 5px 0; font-size: 0.83rem; font-weight: 700; }" +
      ".kk-pill { padding: 4px 10px; border-radius: 99px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.2); max-width: 125px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }" +
      ".kk-pill.accepted { border-color: #00e676; background: rgba(0, 230, 118, 0.2); color: #b9f6ca; }" +
      ".kk-btn-row { display: flex; gap: 8px; margin-top: 6px; }" +
      ".kk-btn { flex: 1; padding: 8px 10px; border: none; border-radius: 11px; font-size: 0.83rem; font-weight: 800; cursor: pointer; color: #fff; }" +
      ".kk-btn-kiss { background: linear-gradient(135deg, #ff1744, #ff4081); box-shadow: 0 4px 12px rgba(255, 23, 68, 0.45); }" +
      ".kk-btn-skip { background: rgba(255, 255, 255, 0.15); border: 1px solid rgba(255, 255, 255, 0.28); }" +
      ".kk-btn-boost { width: 100%; background: linear-gradient(135deg, #ff4081, #ff9100); }" +
      ".kk-sub { margin-top: 4px; font-size: 0.73rem; color: #b2ebf2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }";
    document.head.appendChild(style);

    box = document.createElement("div");
    box.id = "kkAuthenticBox";
    document.body.appendChild(box);
     const origSetDisplay = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, "display");
 new MutationObserver(() => {
   if (box.style.display === "block" && box.style.getPropertyPriority("display") !== "important") {
     box.style.setProperty("display", "block", "important");
   }
 }).observe(box, { attributes: true, attributeFilter: ["style"] });

    return box;
  }

  function playAuthenticKissCollision(name1, name2) {
    const seats = Array.from(document.querySelectorAll("#seatsContainer .seat"));
    const findSeat = (nm) => seats.find(s => {
      const tag = s.querySelector(".seat-name, .seat-name-tag");
      return tag && tag.textContent.trim().toLowerCase().includes(String(nm || "").trim().toLowerCase());
    });

    const s1 = findSeat(name1);
    const s2 = findSeat(name2);
    const midX = window.innerWidth / 2;
    const midY = window.innerHeight * 0.44;

    const r1 = s1 ? s1.getBoundingClientRect() : { left: midX - 90, top: midY, width: 0, height: 0 };
    const r2 = s2 ? s2.getBoundingClientRect() : { left: midX + 90, top: midY, width: 0, height: 0 };

    const k1 = document.createElement("div");
    const k2 = document.createElement("div");
    k1.textContent = "💋";
    k2.textContent = "💋";

    const baseCss =
      "position: fixed;" +
      "transform: translate(-50%, -50%) scale(0.7);" +
      "font-size: 50px;" +
      "z-index: 100020;" +
      "pointer-events: none;" +
      "filter: drop-shadow(0 0 18px rgba(255, 64, 129, 0.95));" +
      "transition: left 0.9s cubic-bezier(0.22, 1, 0.36, 1), top 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s ease;";
    k1.style.cssText = baseCss + "left:" + (r1.left + r1.width / 2) + "px;top:" + (r1.top + r1.height / 2) + "px;";
    k2.style.cssText = baseCss + "left:" + (r2.left + r2.width / 2) + "px;top:" + (r2.top + r2.height / 2) + "px;";

    document.body.appendChild(k1);
    document.body.appendChild(k2);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        k1.style.left = (midX - 16) + "px";
        k1.style.top = midY + "px";
        k1.style.transform = "translate(-50%, -50%) scale(1.3)";

        k2.style.left = (midX + 16) + "px";
        k2.style.top = midY + "px";
        k2.style.transform = "translate(-50%, -50%) scale(1.3)";
      });
    });

    setTimeout(() => {
      k1.remove();
      k2.remove();
      const burst = document.createElement("div");
      burst.textContent = "💖";
      burst.style.cssText =
        "position: fixed;" +
        "left: " + midX + "px;" +
        "top: " + midY + "px;" +
        "transform: translate(-50%, -50%) scale(0.5);" +
        "font-size: 92px;" +
        "z-index: 100025;" +
        "pointer-events: none;" +
        "filter: drop-shadow(0 0 26px rgba(255, 23, 68, 1));" +
        "transition: transform 0.5s cubic-bezier(0.17, 0.89, 0.32, 1.49), opacity 0.5s ease;";
      document.body.appendChild(burst);
      requestAnimationFrame(() => {
        burst.style.transform = "translate(-50%, -50%) scale(1.55)";
      });
      setTimeout(() => {
        burst.style.opacity = "0";
        setTimeout(() => burst.remove(), 450);
      }, 650);
    }, 900);
  }

  function showHeartBreak() {
    const midX = window.innerWidth / 2;
    const midY = window.innerHeight * 0.44;
    const hb = document.createElement("div");
    hb.textContent = "💔";
    hb.style.cssText =
      "position: fixed;" +
      "left: " + midX + "px;" +
      "top: " + midY + "px;" +
      "transform: translate(-50%, -50%) scale(0.6);" +
      "font-size: 84px;" +
      "z-index: 100025;" +
      "pointer-events: none;" +
      "transition: transform 0.45s ease, opacity 0.45s ease;";
    document.body.appendChild(hb);
    requestAnimationFrame(() => {
      hb.style.transform = "translate(-50%, -50%) scale(1.3)";
    });
    setTimeout(() => {
      hb.style.opacity = "0";
      setTimeout(() => hb.remove(), 450);
    }, 850);
  }
  
      async function tickKissKiss() {
    const dbUrl = (typeof DB_URL !== "undefined" && DB_URL) || window.DB_URL || window.FIREBASE_DB_URL || "https://firebasedatabase.app";
    const me = (typeof currentUser !== "undefined" && currentUser) || window.currentUser || { name: (document.querySelector("#headerUserName, .profile-name") || {}).textContent || "BOSS", gender: "M" };
    const list = getTablePlayers();
    const box = ensureKissKissUI();

    
     

    const oldBar = document.getElementById("actionBar");
    if (oldBar) oldBar.classList.add("hidden");

    if (list.length < 3) {
      box.style.display = "none";
      return;
    }

    const sorted = [...list].sort((a, b) => String(a.name).localeCompare(String(b.name)));
    const myLow = String(currentUser.name || "").trim().toLowerCase();
    const isCoordinator = String(sorted[0].name || "").trim().toLowerCase() === myLow;
    const now = Date.now();

    let state = null;
    try {
      const r = await fetch(DB_URL + "/kk_authentic.json?t=" + now);
      state = await r.json();
    } catch (_) {
      return;
    }

    // Pokreni novu rundu sa 3s najavom ako nema aktivne ili je zastarela
    if (!state || !state.roundId || now - Number(state.updatedAt || 0) > 25000) {
      if (isCoordinator) {
        const spinner = sorted[kkTurnIndex % sorted.length];
        kkTurnIndex++;
        const newState = {
          roundId: "kk_" + now,
          phase: "ANNOUNCE",
          spinnerName: spinner.name,
          spinnerGender: normGender(spinner.gender),
          endsAt: now + 3000,
          updatedAt: now,
          bids: {}
        };
        await fetch(DB_URL + "/kk_authentic.json", { method: "PUT", body: JSON.stringify(newState) }).catch(() => {});
      }
      return;
    }

    // === FAZA 1: NAJAVA KO JE SLEDEĆI NA REDU (3 SEKUNDE) ===
    if (state.phase === "ANNOUNCE") {
      const secLeft = Math.max(0, Math.ceil((Number(state.endsAt) - now) / 1000));
      box.style.display = "block";
      box.innerHTML =
        '<div class="kk-top-row">' +
          '<div class="kk-title">🍾 Sledeći na redu je: <b>' + state.spinnerName + '</b></div>' +
          '<div class="kk-timer">⏳ ' + secLeft + 's</div>' +
        '</div>' +
        '<div class="kk-sub">Pripremite se za povećanje šanse...</div>';

      if (isCoordinator && now >= Number(state.endsAt)) {
        await fetch(DB_URL + "/kk_authentic.json", {
          method: "PATCH",
          body: JSON.stringify({
            phase: "BIDDING",
            endsAt: now + 8000,
            updatedAt: now
          })
        }).catch(() => {});
      }
    }

    // === FAZA 2: POVEĆANJE ŠANSE ZA POLJUBAC - SUPROTNI POL (8 SEKUNDI) ===
    else if (state.phase === "BIDDING") {
      const secLeft = Math.max(0, Math.ceil((Number(state.endsAt) - now) / 1000));
      const spinLow = String(state.spinnerName || "").trim().toLowerCase();
      const spinGen = state.spinnerGender || "M";
      const myGen = normGender(currentUser.gender);
      const canBid = myLow !== spinLow && myGen !== spinGen;

      const bidsObj = state.bids || {};
      const validBids = Object.values(bidsObj).filter(b => b && b.name && normGender(b.gender) !== spinGen);
      validBids.sort((a, b) => Number(b.clicks || 0) - Number(a.clicks || 0));

      const topBidName = validBids.length > 0 ? validBids[0].name : "";
      const topBidClicks = validBids.length > 0 ? validBids[0].clicks : 0;

      box.style.display = "block";
      box.innerHTML =
        '<div class="kk-top-row">' +
          '<div class="kk-title">🔥 Povećaj šansu za <b>' + state.spinnerName + '</b></div>' +
          '<div class="kk-timer">⏳ ' + secLeft + 's</div>' +
        '</div>' +
        (canBid
          ? '<button id="kkBtnBoost" class="kk-btn kk-btn-boost" type="button">💋 Povećaj šansu za poljubac (20 🪙)</button>'
          : '<div class="kk-sub" style="margin-bottom:4px;color:#ffd54f;">' +
              (myLow === spinLow ? 'Uskoro vrtiš flašu!' : 'Samo suprotni pol može da poveća šansu') +
            '</div>') +
        '<div class="kk-sub">' +
          (validBids.length > 0
            ? '🔥 Najveća šansa: <b>' + topBidName + '</b> (' + topBidClicks + 'x)'
            : 'Niko još nije povećao šansu') +
        '</div>';

      const boostBtn = document.getElementById("kkBtnBoost");
      if (boostBtn) {
        boostBtn.onclick = async () => {
          const safeKey = myLow.replace(/[^a-z0-9]/g, "_");
          const prev = (bidsObj[safeKey] && Number(bidsObj[safeKey].clicks)) || 0;
          if (prev >= 5) return;
          if (typeof currentUser.coins === "number" && currentUser.coins >= 20) {
            currentUser.coins -= 20;
            if (typeof updateHeaderUI === "function") updateHeaderUI();
          }
          await fetch(DB_URL + "/kk_authentic/bids/" + safeKey + ".json", {
            method: "PUT",
            body: JSON.stringify({ name: currentUser.name, gender: myGen, clicks: prev + 1 })
          }).catch(() => {});
        };
      }

      if (isCoordinator && now >= Number(state.endsAt)) {
        const opposite = list.filter(p => String(p.name).trim().toLowerCase() !== spinLow && normGender(p.gender) !== spinGen);
        const pool = opposite.length > 0 ? opposite : list.filter(p => String(p.name).trim().toLowerCase() !== spinLow);
        let winner = pool[Math.floor(Math.random() * pool.length)] || list[0];
        if (validBids.length > 0) {
          const found = pool.find(p => String(p.name).trim().toLowerCase() === String(topBidName).trim().toLowerCase());
          if (found) winner = found;
        }
        await fetch(DB_URL + "/kk_authentic.json", {
          method: "PATCH",
          body: JSON.stringify({
            phase: "SPINNING",
            winnerName: winner.name,
            spunAt: now,
            endsAt: now + 8200,
            updatedAt: now,
            votes: {}
          })
        }).catch(() => {});
      }
    }

    // === FAZA 3 & 4: VRTENJE FLAŠE (3.2s) PA ODLUKA OBA IGRAČA (5 SEKUNDI) ===
    else if (state.phase === "SPINNING") {
      if (kkHandledAnimRound !== state.roundId) {
        kkHandledAnimRound = state.roundId;
        const targetIndex = list.findIndex(p => String(p.name).trim().toLowerCase() === String(state.winnerName || "").trim().toLowerCase());
        if (targetIndex !== -1 && typeof currentRotation !== "undefined") {
          let targetAngle = targetIndex * (360 / list.length);
          const seats = document.querySelectorAll("#seatsContainer .seat");
          if (seats[targetIndex]) {
            const sx = parseFloat(seats[targetIndex].style.left) || 50;
            const sy = parseFloat(seats[targetIndex].style.top) || 50;
            targetAngle = Math.atan2(sy - 50, sx - 50) * 180 / Math.PI;
          }
          const normTarget = ((targetAngle % 360) + 360) % 360;
          const normCurr = ((currentRotation % 360) + 360) % 360;
          const delta = ((normTarget - normCurr) + 360) % 360;
          currentRotation += 1440 + delta;
          const bw = document.getElementById("bottleWrapper");
          if (bw) bw.style.transform = "rotate(" + currentRotation + "deg)";
        }
      }

      const elapsed = now - Number(state.spunAt || now);
      if (elapsed < 3200) {
        box.style.display = "block";
        box.innerHTML =
          '<div class="kk-top-row">' +
            '<div class="kk-title">🍾 Flaša se vrti...</div>' +
            '<div class="kk-timer">✨</div>' +
          '</div>' +
          '<div class="kk-sub">Koga će izabrati za <b>' + state.spinnerName + '</b>?</div>';
        return;
      }

      const spinLow = String(state.spinnerName || "").trim().toLowerCase();
      const winLow = String(state.winnerName || "").trim().toLowerCase();
      const amIPair = (myLow === spinLow || myLow === winLow);
      const secLeft = Math.max(0, Math.ceil((Number(state.endsAt) - now) / 1000));

      const votes = state.votes || {};
      const v1 = votes.p1 || "";
      const v2 = votes.p2 || "";

      box.style.display = "block";
      box.innerHTML =
        '<div class="kk-top-row">' +
          '<div class="kk-title">💋 Poljubi ili Preskoči?</div>' +
          '<div class="kk-timer">⏳ ' + secLeft + 's</div>' +
        '</div>' +
        '<div class="kk-pair-row">' +
          '<div class="kk-pill ' + (v1 === "KISS" ? "accepted" : "") + '">' + (v1 === "KISS" ? "✅ " : "") + state.spinnerName + '</div>' +
          '<span>💞</span>' +
          '<div class="kk-pill ' + (v2 === "KISS" ? "accepted" : "") + '">' + (v2 === "KISS" ? "✅ " : "") + state.winnerName + '</div>' +
        '</div>' +
        (amIPair
          ? '<div class="kk-btn-row">' +
              '<button id="kkVoteKiss" class="kk-btn kk-btn-kiss" type="button">💋 Poljubi</button>' +
              '<button id="kkVoteSkip" class="kk-btn kk-btn-skip" type="button">❌ Preskoči</button>' +
            '</div>'
          : '<div class="kk-sub">Čeka se odluka oba igrača (5s)...</div>');

      const voteKissBtn = document.getElementById("kkVoteKiss");
      const voteSkipBtn = document.getElementById("kkVoteSkip");
      const slot = myLow === spinLow ? "p1" : "p2";

      if (voteKissBtn) {
        voteKissBtn.onclick = async () => {
          await fetch(DB_URL + "/kk_authentic/votes/" + slot + ".json", {
            method: "PUT",
            body: JSON.stringify("KISS")
          }).catch(() => {});
        };
      }
      if (voteSkipBtn) {
        voteSkipBtn.onclick = async () => {
          await fetch(DB_URL + "/kk_authentic/votes/" + slot + ".json", {
            method: "PUT",
            body: JSON.stringify("SKIP")
          }).catch(() => {});
        };
      }

      if (isCoordinator) {
        const bothKissed = (v1 === "KISS" && v2 === "KISS");
        const anyoneSkipped = (v1 === "SKIP" || v2 === "SKIP");
        const timedOut = (now >= Number(state.endsAt));

        if (bothKissed || anyoneSkipped || timedOut) {
                 await fetch(DB_URL + "/kk_authentic.json", {
         method: "PATCH",
         body: JSON.stringify({
           phase: "RESULT",
           outcome: bothKissed ? "KISS" : "NO_KISS",
           endsAt: now + 3000,
           updatedAt: now
         })
       }).catch(() => {});

        }
      }
    }

    // === FAZA 5: SUDAR POLJUBACA ILI ODBIJANJE (3 SEKUNDE) ===
    else if (state.phase === "RESULT") {
      if (kkHandledResultId !== state.roundId) {
        kkHandledResultId = state.roundId;
        if (state.outcome === "KISS") {
          playAuthenticKissCollision(state.spinnerName, state.winnerName);
          const spinLow = String(state.spinnerName || "").trim().toLowerCase();
          const winLow = String(state.winnerName || "").trim().toLowerCase();
          if (myLow === spinLow || myLow === winLow) {
            currentUser.points = (Number(currentUser.points) || 0) + 50;
            currentUser.kisses = (Number(currentUser.kisses) || 0) + 1;
            if (typeof updateHeaderUI === "function") updateHeaderUI();
          }
          if (typeof addSystemMsg === "function") {
            addSystemMsg("💋 " + state.spinnerName + " i " + state.winnerName + " su se poljubili! (+50 ⭐)");
          }
        } else {
          showHeartBreak();
        }
      }

      box.style.display = "block";
      box.innerHTML = state.outcome === "KISS"
        ? '<div class="kk-title" style="font-size:0.92rem;">💖 Poljubac uspeo! (+50 ⭐)</div><div class="kk-sub">' + state.spinnerName + ' & ' + state.winnerName + '</div>'
        : '<div class="kk-title" style="color:#ff8a80;">💔 Nema poljupca!</div><div class="kk-sub">Prelazimo na sledećeg igrača...</div>';

      if (isCoordinator && now >= Number(state.endsAt)) {
        const spinner = sorted[kkTurnIndex % sorted.length];
        kkTurnIndex++;
        const nextState = {
          roundId: "kk_" + now,
          phase: "ANNOUNCE",
          spinnerName: spinner.name,
          spinnerGender: normGender(spinner.gender),
          endsAt: now + 3000,
          updatedAt: now,
          bids: {}
        };
        await fetch(DB_URL + "/kk_authentic.json", { method: "PUT", body: JSON.stringify(nextState) }).catch(() => {});
      }
    }
  }

        setInterval(tickKissKiss, 750);
  // === KISS KISS VIZUELNA NADGRADNJA SOBE (HUD + 10 STOLICA + PLUTAJUCI CET) ===
(function applyKissKissLook() {
  const kkStyle = document.createElement("style");
  kkStyle.id = "kissKissAuthenticLookCSS";
  kkStyle.textContent = [
    ".table-arena { top: 88px !important; bottom: 185px !important; }",
    ".seat { width: 84px !important; height: 96px !important; }",
    ".seat-avatar-box { width: 80px !important; height: 80px !important; border-radius: 16px !important; border: 2.5px solid #f5b942 !important; box-shadow: 0 4px 14px rgba(0,0,0,0.65), inset 0 0 10px rgba(255,215,0,0.35) !important; background: rgba(20,12,35,0.75) !important; }",
    ".seat-name-tag { font-size: 11px !important; font-weight: 700 !important; padding: 1px 7px !important; border-radius: 10px !important; background: rgba(15,10,30,0.88) !important; color: #ffd97d !important; margin-top: -8px !important; z-index: 5 !important; }",
    ".bottle-wrapper { top: 46% !important; transform: translate(-50%, -50%) scale(1.25) !important; }",
    "#btnSpin.btn-spin, .action-bar { top: 61% !important; }",
    "#nkTopHud { background: linear-gradient(180deg, rgba(14,8,28,0.92), rgba(14,8,28,0)) !important; padding: 6px 8px !important; }",
    ".nk-hud-row1 { gap: 5px !important; }",
    ".nk-coin-pill, .nk-stat-card { background: rgba(24,14,44,0.88) !important; border: 1.5px solid rgba(255,255,255,0.16) !important; border-radius: 20px !important; padding: 4px 9px !important; font-size: 12px !important; }",
    ".nk-events-bar { margin-top: 5px !important; border-radius: 16px !important; background: linear-gradient(90deg, #311b6b, #6c2bd9, #2b185a) !important; border: 1px solid rgba(255,255,255,0.22) !important; padding: 5px 12px !important; }",
    "#kkFloatingFeed { position: fixed !important; left: 8px !important; right: 8px !important; bottom: 58px !important; z-index: 950 !important; display: flex !important; flex-direction: column !important; gap: 4px !important; pointer-events: none !important; max-height: 132px !important; overflow: hidden !important; }",
    ".kk-feed-msg { pointer-events: auto !important; display: flex !important; align-items: flex-start !important; gap: 7px !important; background: rgba(18, 12, 32, 0.78) !important; backdrop-filter: blur(4px) !important; border: 1px solid rgba(255, 195, 90, 0.25) !important; border-radius: 12px !important; padding: 5px 9px !important; color: #fff !important; font-size: 12px !important; box-shadow: 0 2px 8px rgba(0,0,0,0.4) !important; }",
    ".kk-feed-ava { width: 30px !important; height: 30px !important; border-radius: 8px !important; border: 1.5px solid #f5b942 !important; object-fit: cover !important; flex-shrink: 0 !important; background: #2a194a !important; }",
    ".kk-feed-body { flex: 1 !important; min-width: 0 !important; }",
    ".kk-feed-top { display: flex !important; align-items: center !important; gap: 5px !important; font-size: 11px !important; font-weight: 700 !important; color: #ffcf5c !important; }",
    ".kk-lvl-badge { background: linear-gradient(90deg, #27ae60, #2ecc71) !important; color: #fff !important; font-size: 9px !important; padding: 1px 5px !important; border-radius: 6px !important; }",
    ".kk-feed-text { color: #f3f0ff !important; font-size: 12px !important; line-height: 1.25 !important; word-break: break-word !important; }",
    "#kkExpandChatBtn { position: fixed !important; right: 10px !important; bottom: 148px !important; z-index: 960 !important; width: 32px !important; height: 28px !important; border-radius: 10px !important; background: rgba(20,14,38,0.85) !important; border: 1px solid rgba(255,255,255,0.25) !important; color: #fff !important; font-weight: 900 !important; cursor: pointer !important; }",
    "#nkBottomDock { left: 8px !important; right: 8px !important; bottom: 8px !important; display: flex !important; align-items: center !important; gap: 6px !important; background: rgba(14, 10, 26, 0.92) !important; padding: 5px 8px !important; border-radius: 24px !important; border: 1px solid rgba(255,255,255,0.15) !important; }",
    "#kkQuickInput { flex: 1 !important; min-width: 0 !important; background: rgba(255,255,255,0.1) !important; border: none !important; outline: none !important; color: #fff !important; padding: 8px 12px !important; border-radius: 18px !important; font-size: 13px !important; }",
    "#kkQuickInput::placeholder { color: rgba(255,255,255,0.55) !important; }",
    ".nk-dock-btn { width: 38px !important; height: 38px !important; border-radius: 50% !important; flex-shrink: 0 !important; }",
    ".room-info { bottom: 192px !important; font-size: 11px !important; opacity: 0.85 !important; }"
  ].join("\n");
  document.head.appendChild(kkStyle);

  // 1. Raspored 10 stolica u Kiss Kiss pravougaonik (3 gore, 2 levo, 2 desno, 3 dole)
  const seatCoords = [
    { left: "17%", top: "13%" }, { left: "50%", top: "13%" }, { left: "83%", top: "13%" },
    { left: "15%", top: "39%" },                              { left: "85%", top: "39%" },
    { left: "15%", top: "64%" },                              { left: "85%", top: "64%" },
    { left: "17%", top: "89%" }, { left: "50%", top: "89%" }, { left: "83%", top: "89%" }
  ];

  function arrangeKissKissSeats() {
    const seats = document.querySelectorAll(".seat");
    seats.forEach((seat, i) => {
      if (seatCoords[i]) {
        seat.style.setProperty("left", seatCoords[i].left, "important");
        seat.style.setProperty("top", seatCoords[i].top, "important");
      }
    });
  }
  arrangeKissKissSeats();
  setInterval(arrangeKissKissSeats, 1200);

  // 2. Plutajuci feed poruka iznad donje trake
  const feed = document.createElement("div");
  feed.id = "kkFloatingFeed";
  document.body.appendChild(feed);

  const expandBtn = document.createElement("button");
  expandBtn.id = "kkExpandChatBtn";
  expandBtn.type = "button";
  expandBtn.textContent = "^";
  expandBtn.title = "Otvori ceo cet";
  expandBtn.onclick = function () {
    const chatBtn = document.getElementById("nkDockChat");
    if (chatBtn) chatBtn.click();
  };
  document.body.appendChild(expandBtn);

  // 3. Direktan unos poruke u donjoj traci
  const dock = document.getElementById("nkBottomDock");
  if (dock && !document.getElementById("kkQuickInput")) {
    const qInput = document.createElement("input");
    qInput.id = "kkQuickInput";
    qInput.type = "text";
    qInput.placeholder = "Poruka...";
    qInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && qInput.value.trim()) {
        const drawerInp = document.getElementById("nkDrawerInput");
        const drawerSend = document.getElementById("nkDrawerSend");
        if (drawerInp && drawerSend) {
          drawerInp.value = qInput.value.trim();
          drawerSend.click();
          qInput.value = "";
        }
      }
    });
    dock.insertBefore(qInput, dock.firstChild);
  }

  // 4. Sinhronizacija poslednje 3 poruke iz ceta u plutajuci feed
  function syncFloatingMessages() {
    const drawerMsgs = document.getElementById("nkDrawerMessages");
    if (!drawerMsgs) return;
    const items = Array.from(drawerMsgs.children).slice(-3);
    if (!items.length) return;
    const sig = items.map(el => el.textContent).join("|");
    if (feed.dataset.lastSig === sig) return;
    feed.dataset.lastSig = sig;
    feed.innerHTML = "";
    items.forEach(el => {
      const raw = el.textContent.trim();
      const parts = raw.split(":");
      const sender = parts.length > 1 ? parts[0].trim() : "Igrac";
      const msgText = parts.length > 1 ? parts.slice(1).join(":").trim() : raw;
      const row = document.createElement("div");
      row.className = "kk-feed-msg";
      row.innerHTML =
        '<div class="kk-feed-ava"></div>' +
        '<div class="kk-feed-body">' +
          '<div class="kk-feed-top"><span>' + sender + '</span><span class="kk-lvl-badge">6 niv.</span></div>' +
          '<div class="kk-feed-text">' + msgText + '</div>' +
        '</div>';
      feed.appendChild(row);
    });
  }
  setInterval(syncFloatingMessages, 900);
})();
  // ZAKLJUCAVANJE POZICIJA SEDISTA (sprecava stari kod da ih pomera)
  const fixedCoords = [
    ["26%", "10%"], ["50%", "10%"], ["74%", "10%"],
    ["13%", "37%"],                 ["87%", "37%"],
    ["13%", "65%"],                 ["87%", "65%"],
    ["26%", "90%"], ["50%", "90%"], ["74%", "90%"]
  ];
  document.querySelectorAll(".seat").forEach((seat, idx) => {
    if (!fixedCoords[idx]) return;
    const [fx, fy] = fixedCoords[idx];
    seat.style.setProperty("left", fx, "important");
    seat.style.setProperty("top", fy, "important");
    Object.defineProperty(seat.style, "left", { get: () => fx, set: () => {}, configurable: true });
    Object.defineProperty(seat.style, "top", { get: () => fy, set: () => {}, configurable: true });
  });

})();
})()











    
        



  
