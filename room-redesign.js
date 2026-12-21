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
// === DORADA FULLSCREEN SOBE (100% BEZ ROZE OKVIRA + NOĆNI MOST I GRAD NA VODI) ===
(function polishModernRoom() {
  const fixStyle = document.createElement("style");
  fixStyle.textContent = [
    "html, body { background: #050d21 !important; }",
    /* Ubij roze okvir i pseudo-elemente na svim roditeljskim kontejnerima stola */
    ".no-neon-box, .no-neon-box::before, .no-neon-box::after { background: transparent !important; background-image: none !important; border: none !important; outline: none !important; box-shadow: none !important; }",
    /* Sredi natpis Sto #1 dole levo iznad dugmeta Muzika u sobi */
    ".room-info, #roomInfo { position: fixed !important; bottom: 56px !important; left: 14px !important; top: auto !important; z-index: 95 !important; background: rgba(8,16,38,0.78) !important; border: 1px solid rgba(255,255,255,0.15) !important; padding: 5px 12px !important; border-radius: 14px !important; font-size: 0.75rem !important; }",
    /* Jasni portreti igrača */
    ".seat { opacity: 1 !important; filter: none !important; }",
    ".seat-avatar-box { background: rgba(14, 28, 60, 0.85) !important; border: 2px solid rgba(110, 190, 255, 0.8) !important; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.65) !important; }"
  ].join("\n");
  document.head.appendChild(fixStyle);

  // 1. Nacrtaj noćnu scenu grada, mosta, vode i plutajućih lampiona u pozadini
  const bgCanvas = document.createElement("canvas");
  bgCanvas.id = "nkNightHarborBg";
  bgCanvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:0;pointer-events:none;";
  document.body.insertBefore(bgCanvas, document.body.firstChild);

  function drawNightBridgeScene() {
    const w = bgCanvas.width = window.innerWidth;
    const h = bgCanvas.height = window.innerHeight;
    const ctx = bgCanvas.getContext("2d");
    const horizon = h * 0.62;

    // Nebo
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#07132c");
    sky.addColorStop(0.55, "#123266");
    sky.addColorStop(1, "#1e508a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon);

    // Zvezdice
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    for (let i = 0; i < 55; i++) {
      const sx = (i * 197) % w;
      const sy = (i * 89) % (horizon * 0.75);
      ctx.fillRect(sx, sy, (i % 2) + 1, (i % 2) + 1);
    }

    // Voda / more
    const sea = ctx.createLinearGradient(0, horizon, 0, h);
    sea.addColorStop(0, "#133a6b");
    sea.addColorStop(0.5, "#0b2247");
    sea.addColorStop(1, "#051026");
    ctx.fillStyle = sea;
    ctx.fillRect(0, horizon, w, h - horizon);

    // Horizont grada u daljini
    ctx.fillStyle = "#081733";
    for (let x = 0; x < w; x += 26) {
      const bh = 18 + ((x * 13) % 42);
      ctx.fillRect(x, horizon - bh, 22, bh);
      ctx.fillStyle = "rgba(255, 215, 110, 0.35)";
      ctx.fillRect(x + 5, horizon - bh + 6, 3, 4);
      ctx.fillRect(x + 13, horizon - bh + 14, 3, 4);
      ctx.fillStyle = "#081733";
    }

    // Svetleći viseći most
    const p1 = w * 0.28, p2 = w * 0.72;
    const towerTop = horizon - h * 0.24;
    ctx.strokeStyle = "rgba(255, 220, 130, 0.75)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p1, horizon); ctx.lineTo(p1, towerTop);
    ctx.moveTo(p2, horizon); ctx.lineTo(p2, towerTop);
    ctx.stroke();

    // Glavni lukovi mosta i kolovoz
    ctx.strokeStyle = "rgba(255, 210, 110, 0.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, horizon - 14);
    ctx.lineTo(w, horizon - 14);
    ctx.moveTo(0, horizon - 20);
    ctx.quadraticCurveTo(p1 * 0.5, horizon - 18, p1, towerTop);
    ctx.quadraticCurveTo(w * 0.5, horizon - 16, p2, towerTop);
    ctx.quadraticCurveTo(p2 + (w - p2) * 0.5, horizon - 18, w, horizon - 20);
    ctx.stroke();

    // Odsjaj svetala u vodi
    for (let i = 0; i < 38; i++) {
      const rx = (i * 53) % w;
      const ry = horizon + 8 + ((i * 37) % (h - horizon - 15));
      ctx.fillStyle = i % 3 === 0 ? "rgba(255, 200, 90, 0.35)" : "rgba(100, 210, 255, 0.25)";
      ctx.fillRect(rx, ry, 18 + (i % 24), 2);
    }
  }
  drawNightBridgeScene();
  window.addEventListener("resize", drawNightBridgeScene);

  // 2. Ukloni roze okvir sa SVIH elemenata iznad #seatsContainer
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



