/* jshint esversion: 11 */
(function buildAuthenticKissKissRoom() {
  "use strict";

  const style = document.createElement("style");
  style.id = "authenticKissKissRoomCSS";
  style.textContent = `
    /* Kada je prijava otvorena, sakrivamo novi Kiss Kiss HUD da ne smeta */
    body.kk-auth-open header.top-bar,
    body.kk-auth-open #kkFloatingFeed,
    body.kk-auth-open #kkExpandArrow,
    body.kk-auth-open #kkBottomDock,
    body.kk-auth-open #kkGridDrawer {
      display: none !important;
    }

    header.top-bar .brand,
    header.top-bar .top-controls,
    header.top-bar .league-banner,
    .room-info,
    #btnSpin,
    #roomMusicBtn, .room-music-btn, [id*="musicBtn"], [class*="music-btn"], button[onclick*="music"] {
      display: none !important;
    }

    header.top-bar {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 920 !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 6px !important;
      padding: 6px 8px !important;
      background: linear-gradient(180deg, rgba(14, 9, 26, 0.96) 75%, rgba(14, 9, 26, 0)) !important;
      border: none !important;
    }
    .kk-top-row1 {
      display: grid !important;
      grid-template-columns: 1.15fr 1fr 1.05fr 1fr !important;
      gap: 5px !important;
      width: 100% !important;
    }
    .kk-hud-pill {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      background: rgba(26, 17, 44, 0.92) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      border-radius: 20px !important;
      padding: 4px 8px !important;
      color: #fff !important;
      font-size: 11px !important;
      font-weight: 700 !important;
      cursor: pointer !important;
      min-width: 0 !important;
    }
    .kk-hud-pill-center {
      flex-direction: column !important;
      justify-content: center !important;
      text-align: center !important;
      line-height: 1.15 !important;
    }
    .kk-hud-league {
      background: linear-gradient(180deg, #4c2889, #2c1654) !important;
      border-color: rgba(167, 139, 250, 0.45) !important;
    }
    .kk-plus-btn { color: #fbbf24 !important; font-size: 15px !important; font-weight: 900 !important; line-height: 1 !important; }
    .kk-sub-timer { font-size: 9px !important; color: #cbd5e1 !important; font-weight: 600 !important; }
    .kk-red-badge { background: #e11d48 !important; color: #fff !important; font-size: 9px !important; padding: 1px 6px !important; border-radius: 8px !important; margin-top: 1px !important; }

    .kk-top-row2 {
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
      width: 100% !important;
    }
    .kk-events-btn {
      background: rgba(34, 22, 58, 0.94) !important;
      border: 1px solid rgba(255, 255, 255, 0.2) !important;
      border-radius: 16px !important;
      padding: 6px 10px !important;
      color: #fff !important;
      font-size: 11px !important;
      font-weight: 700 !important;
      white-space: nowrap !important;
      cursor: pointer !important;
      flex-shrink: 0 !important;
    }
    .kk-album-bar {
      flex: 1 !important;
      min-width: 0 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      background: linear-gradient(90deg, #3b1d7a, #7c3aed, #4c1d95) !important;
      border: 1px solid rgba(255, 255, 255, 0.25) !important;
      border-radius: 16px !important;
      padding: 5px 10px !important;
      color: #fff !important;
      font-size: 11px !important;
      font-weight: 700 !important;
      cursor: pointer !important;
    }
    .kk-album-timer { background: #e11d48 !important; padding: 2px 7px !important; border-radius: 10px !important; font-size: 10px !important; flex-shrink: 0 !important; }
    .kk-power-btn {
      width: 34px !important;
      height: 34px !important;
      border-radius: 50% !important;
      background: rgba(24, 15, 42, 0.94) !important;
      border: 1.5px solid rgba(255, 255, 255, 0.25) !important;
      color: #fff !important;
      font-size: 15px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      flex-shrink: 0 !important;
    }

    main.club-layout { position: fixed !important; inset: 0 !important; display: block !important; padding: 0 !important; margin: 0 !important; overflow: hidden !important; }
    section.table-arena { position: fixed !important; top: 86px !important; bottom: 168px !important; left: 0 !important; right: 0 !important; width: 100% !important; height: auto !important; margin: 0 !important; padding: 0 !important; }
    #tableCircle { position: relative !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; border-radius: 0 !important; border: none !important; box-shadow: none !important; background: transparent !important; }
    #bottleWrapper { position: absolute !important; top: 47% !important; left: 50% !important; transform: translate(-50%, -50%) scale(1.15) !important; z-index: 30 !important; }
    #kkTableStatus { position: absolute !important; top: 62% !important; left: 50% !important; transform: translate(-50%, -50%) !important; color: #fff !important; font-size: 11px !important; font-weight: 700 !important; text-align: center !important; text-shadow: 0 1px 6px rgba(0, 0, 0, 0.95) !important; pointer-events: none !important; z-index: 25 !important; }

    #seatsContainer { position: absolute !important; inset: 0 !important; pointer-events: none !important; }
    #seatsContainer .seat { position: absolute !important; transform: translate(-50%, -50%) !important; width: 72px !important; height: 82px !important; pointer-events: auto !important; display: flex !important; flex-direction: column !important; align-items: center !important; justify-content: center !important; margin: 0 !important; }
    #seatsContainer .seat .seat-avatar-box,
    #seatsContainer .seat .avatar-box { width: 66px !important; height: 66px !important; border-radius: 14px !important; border: 2.5px solid #f5b942 !important; background: rgba(22, 14, 38, 0.78) !important; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65), inset 0 0 8px rgba(255, 215, 0, 0.28) !important; overflow: hidden !important; }

    /* Tacan raspored 3 - 2 - 2 - 3 */
    #seatsContainer .seat:nth-of-type(1)  { left: 22% !important; top: 12% !important; }
    #seatsContainer .seat:nth-of-type(2)  { left: 50% !important; top: 12% !important; }
    #seatsContainer .seat:nth-of-type(3)  { left: 78% !important; top: 12% !important; }
    #seatsContainer .seat:nth-of-type(4)  { left: 13% !important; top: 38% !important; }
    #seatsContainer .seat:nth-of-type(5)  { left: 87% !important; top: 38% !important; }
    #seatsContainer .seat:nth-of-type(6)  { left: 13% !important; top: 64% !important; }
    #seatsContainer .seat:nth-of-type(7)  { left: 87% !important; top: 64% !important; }
    #seatsContainer .seat:nth-of-type(8)  { left: 22% !important; top: 90% !important; }
    #seatsContainer .seat:nth-of-type(9)  { left: 50% !important; top: 90% !important; }
    #seatsContainer .seat:nth-of-type(10) { left: 78% !important; top: 90% !important; }
    #kkFloatingFeed { position: fixed !important; left: 8px !important; right: 48px !important; bottom: 58px !important; z-index: 930 !important; display: flex !important; flex-direction: column !important; gap: 4px !important; max-height: 112px !important; overflow: hidden !important; pointer-events: none !important; }
    .kk-chat-card { pointer-events: auto !important; display: flex !important; align-items: flex-start !important; gap: 7px !important; background: rgba(20, 14, 34, 0.84) !important; border: 1px solid rgba(255, 195, 90, 0.25) !important; border-radius: 12px !important; padding: 5px 9px !important; color: #fff !important; font-size: 11px !important; }
    .kk-chat-ava { width: 28px !important; height: 28px !important; border-radius: 7px !important; border: 1.5px solid #f5b942 !important; background: #2e1a47 !important; flex-shrink: 0 !important; }
    .kk-chat-body { flex: 1 !important; min-width: 0 !important; }
    .kk-chat-header { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 4px !important; margin-bottom: 1px !important; }
    .kk-chat-name { color: #fbbf24 !important; font-weight: 700 !important; font-size: 11px !important; }
    .kk-chat-lvl { background: #16a34a !important; color: #fff !important; font-size: 9px !important; font-weight: 800 !important; padding: 0 5px !important; border-radius: 5px !important; margin-left: 4px !important; }
    .kk-chat-time { color: #94a3b8 !important; font-size: 9px !important; }
    .kk-chat-text { color: #f8fafc !important; font-size: 11px !important; line-height: 1.25 !important; }
    #kkExpandArrow { position: fixed !important; right: 8px !important; bottom: 126px !important; z-index: 940 !important; width: 34px !important; height: 30px !important; border-radius: 10px !important; background: rgba(20, 14, 34, 0.88) !important; border: 1px solid rgba(255, 255, 255, 0.2) !important; color: #fff !important; font-size: 14px !important; font-weight: 900 !important; cursor: pointer !important; }

    #kkBottomDock { position: fixed !important; left: 8px !important; right: 8px !important; bottom: 8px !important; z-index: 950 !important; display: flex !important; align-items: center !important; gap: 7px !important; background: rgba(14, 10, 24, 0.95) !important; padding: 5px 8px !important; border-radius: 26px !important; border: 1px solid rgba(255, 255, 255, 0.14) !important; }
    .kk-input-wrap { flex: 1 !important; display: flex !important; align-items: center !important; background: rgba(255, 255, 255, 0.1) !important; border-radius: 20px !important; padding: 0 10px !important; min-width: 0 !important; }
    #kkInputBox { flex: 1 !important; min-width: 0 !important; background: transparent !important; border: none !important; outline: none !important; color: #fff !important; padding: 8px 4px !important; font-size: 13px !important; }
    #kkEmojiToggle { background: transparent !important; border: none !important; color: #e2e8f0 !important; font-size: 17px !important; cursor: pointer !important; padding: 2px !important; }
    .kk-dock-icon { position: relative !important; width: 38px !important; height: 38px !important; border-radius: 50% !important; border: none !important; background: rgba(34, 22, 56, 0.92) !important; color: #fff !important; font-size: 18px !important; display: flex !important; align-items: center !important; justify-content: center !important; cursor: pointer !important; flex-shrink: 0 !important; }
    #kkDockGift { background: linear-gradient(135deg, #e11d48, #f59e0b) !important; }
    .kk-unread-dot { position: absolute !important; top: -2px !important; right: -2px !important; background: #e11d48 !important; color: #fff !important; font-size: 9px !important; font-weight: 800 !important; padding: 1px 5px !important; border-radius: 10px !important; }

    #kkGridDrawer { position: fixed !important; right: 8px !important; bottom: 58px !important; z-index: 990 !important; width: 200px !important; background: rgba(18, 12, 34, 0.97) !important; border: 1.5px solid #f5b942 !important; border-radius: 16px !important; padding: 8px !important; display: none !important; flex-direction: column !important; gap: 6px !important; box-shadow: 0 10px 28px rgba(0, 0, 0, 0.85) !important; }
    #kkGridDrawer.open { display: flex !important; }
    .kk-drawer-btn { width: 100% !important; text-align: left !important; padding: 8px 11px !important; border-radius: 10px !important; border: 1px solid rgba(255, 255, 255, 0.12) !important; background: rgba(255, 255, 255, 0.08) !important; color: #fff !important; font-size: 12px !important; font-weight: 600 !important; cursor: pointer !important; }

    aside.chat-panel:not(.kk-open) { display: none !important; }
    aside.chat-panel.kk-open { position: fixed !important; left: 8px !important; right: 8px !important; bottom: 58px !important; max-height: 55vh !important; background: rgba(16, 11, 30, 0.96) !important; border: 1.5px solid #f5b942 !important; border-radius: 18px !important; padding: 10px !important; z-index: 980 !important; display: flex !important; flex-direction: column !important; }
    #actionBar { position: fixed !important; left: 50% !important; top: 50% !important; transform: translate(-50%, -50%) !important; z-index: 970 !important; background: rgba(18, 11, 34, 0.95) !important; border: 2px solid #f5b942 !important; border-radius: 20px !important; padding: 12px 16px !important; }
  `;
  document.head.appendChild(style);

  function buildUI() {
    const header = document.querySelector("header.top-bar");
    if (header && !document.getElementById("kkTopRow1")) {
      const r1 = document.createElement("div");
      r1.id = "kkTopRow1";
      r1.className = "kk-top-row1";
      r1.innerHTML = `
        <div id="kkPillCoins" class="kk-hud-pill"><span>🪙 <b id="kkValCoins">0</b></span><span class="kk-plus-btn">+</span></div>
        <div id="kkPillHearts" class="kk-hud-pill kk-hud-pill-center"><span>💖 <b id="kkValKisses">0</b></span><span class="kk-sub-timer">Profil</span></div>
        <div id="kkPillResults" class="kk-hud-pill kk-hud-pill-center kk-hud-league"><span>👑</span><span>Rezultati</span></div>
        <div id="kkPillVip" class="kk-hud-pill kk-hud-pill-center"><span>💎 VIP</span><span class="kk-red-badge">Ramovi</span></div>
      `;

      const r2 = document.createElement("div");
      r2.id = "kkTopRow2";
      r2.className = "kk-top-row2";
      r2.innerHTML = `
        <button id="kkBtnEvents" class="kk-events-btn" type="button">Događaji ›</button>
        <div id="kkBtnAlbum" class="kk-album-bar"><span>📖 Album</span><span id="kkAlbumTimer" class="kk-album-timer">8d 16č</span></div>
        <button id="kkBtnPower" class="kk-power-btn" type="button" title="Odjavi se">⏻</button>
      `;

      header.appendChild(r1);
      header.appendChild(r2);

      document.getElementById("kkPillCoins").onclick = () => document.getElementById("btnShop")?.click();
      document.getElementById("kkPillHearts").onclick = () => document.getElementById("btnProfile")?.click();
      document.getElementById("kkPillResults").onclick = () => document.querySelector(".league-banner")?.click();
      document.getElementById("kkPillVip").onclick = () => document.getElementById("btnFrames")?.click();
      document.getElementById("kkBtnEvents").onclick = () => document.querySelector(".league-banner")?.click();
      document.getElementById("kkBtnAlbum").onclick = () => document.getElementById("btnFrames")?.click();
      document.getElementById("kkBtnPower").onclick = () => document.getElementById("btnLogout")?.click();

      // Tajnih 5 klikova na krunu "Rezultati" aktivira originalni BOSS klik na brand
      let bossClicks = 0, bossTimer = null;
      document.getElementById("kkPillResults").addEventListener("click", () => {
        bossClicks++;
        clearTimeout(bossTimer);
        bossTimer = setTimeout(() => { bossClicks = 0; }, 1800);
        if (bossClicks >= 5) {
          bossClicks = 0;
          const brandTarget = document.querySelector("header.top-bar .brand h1, header.top-bar .brand");
          if (brandTarget) {
            for (let i = 0; i < 5; i++) brandTarget.click();
          }
        }
      });
    }

    const circle = document.getElementById("tableCircle");
    if (circle && !document.getElementById("kkTableStatus")) {
      const st = document.createElement("div");
      st.id = "kkTableStatus";
      st.textContent = "Sačekajte, igrači se pripremaju...";
      circle.appendChild(st);
    }

    if (!document.getElementById("kkFloatingFeed")) {
      const feed = document.createElement("div");
      feed.id = "kkFloatingFeed";
      document.body.appendChild(feed);
    }
    if (!document.getElementById("kkExpandArrow")) {
      const arr = document.createElement("button");
      arr.id = "kkExpandArrow";
      arr.type = "button";
      arr.textContent = "^";
      arr.onclick = () => document.querySelector("aside.chat-panel")?.classList.toggle("kk-open");
      document.body.appendChild(arr);
    }

    if (!document.getElementById("kkBottomDock")) {
      const dock = document.createElement("div");
      dock.id = "kkBottomDock";
      dock.innerHTML = `
        <div class="kk-input-wrap">
          <input id="kkInputBox" type="text" placeholder="Poruka" maxlength="140" />
          <button id="kkEmojiToggle" type="button" title="Pošalji">😊</button>
        </div>
        <button id="kkDockGift" class="kk-dock-icon" type="button" title="Pokloni">🎁</button>
              <button id="kkDockChat" class="kk-dock-icon" type="button" title="Privatne poruke">✉️<span id="kkUnreadDot" class="kk-unread-dot" style="display:none;"></span></button>

        <button id="kkDockGrid" class="kk-dock-icon" type="button" title="Više opcija">⊞</button>
      `;
      document.body.appendChild(dock);

      const inp = document.getElementById("kkInputBox");
      const sendMsg = () => {
        const txt = inp.value.trim();
        if (!txt) return;
        const pubInp = document.getElementById("publicInput");
        const pubBtn = document.getElementById("btnSendPublic");
        if (pubInp && pubBtn) {
          pubInp.value = txt;
          pubBtn.click();
          inp.value = "";
        }
      };
      inp.addEventListener("keydown", e => { if (e.key === "Enter") sendMsg(); });
      document.getElementById("kkEmojiToggle").onclick = () => {
        if (inp.value.trim()) sendMsg();
        else { inp.value += "😘 "; inp.focus(); }
      };
      document.getElementById("kkDockGift").onclick = () => {
        (document.getElementById("btnOpenGiftMenu") || document.getElementById("btnShop"))?.click();
      };
          document.getElementById("kkDockChat").onclick = () => {
      if (typeof window.openMessengerPage === "function") {
        window.openMessengerPage(null);
      }
    };

      
      document.getElementById("kkDockGrid").onclick = () => {
        document.getElementById("kkGridDrawer")?.classList.toggle("open");
      };
    }

    if (!document.getElementById("kkGridDrawer")) {
      const drawer = document.createElement("div");
      drawer.id = "kkGridDrawer";
      [
        { label: "👥 Članovi", id: "btnMembers" },
        { label: "🎰 Voćkice", id: "btnSlots" },
        { label: "👑 BOSS Panel", id: "btnBossPanel" },
        { label: "🌐 Jezik (SR / EN)", id: "btnLang" }
      ].forEach(item => {
        const orig = document.getElementById(item.id);
        if (!orig) return;
                if (item.id === "btnBossPanel" && orig.classList.contains("hidden")) return;

        const b = document.createElement("button");
        b.type = "button";
        b.className = "kk-drawer-btn";
        b.textContent = item.label;
        b.onclick = () => { drawer.classList.remove("open"); orig.click(); };
        drawer.appendChild(b);
      });
      const musicOrig = document.querySelector("#roomMusicBtn, .room-music-btn, [id*='musicBtn'], [class*='music-btn'], button[onclick*='music']");
      if (musicOrig) {
        const mb = document.createElement("button");
        mb.type = "button";
        mb.className = "kk-drawer-btn";
        mb.textContent = "🎵 Muzika u sobi";
        mb.onclick = () => { drawer.classList.remove("open"); musicOrig.click(); };
        drawer.appendChild(mb);
      }
      document.body.appendChild(drawer);
    }
  }

    function syncData() {
    // Provera bilo kog otvorenog prozora za prijavu (po ID-ju ili tekstu na ekranu)
    const loginEl = document.querySelector("#loginModal, #authModal, #authOverlay, .auth-modal, .login-modal");
    const isAuthOpen = loginEl
      ? (window.getComputedStyle(loginEl).display !== "none" && !loginEl.classList.contains("hidden"))
      : document.body.innerText.includes("Prijavi se ili napravi nalog");

    document.body.classList.toggle("kk-auth-open", Boolean(isAuthOpen));

    // Tacan raspored 3 - 2 - 2 - 3 po indeksu stolice (bez treperenja)
    const gridPos = [
      ["22%", "12%"], ["50%", "12%"], ["78%", "12%"],
      ["13%", "38%"],                 ["87%", "38%"],
      ["13%", "64%"],                 ["87%", "64%"],
      ["22%", "90%"], ["50%", "90%"], ["78%", "90%"]
    ];
    document.querySelectorAll("#seatsContainer .seat").forEach((s, idx) => {
      if (gridPos[idx] && s.dataset.kkPos !== "1") {
        s.style.setProperty("left", gridPos[idx][0], "important");
        s.style.setProperty("top", gridPos[idx][1], "important");
        s.dataset.kkPos = "1";
      }
    });

    const c = document.getElementById("userCoins");
    const k = document.getElementById("userKisses");
    const vc = document.getElementById("kkValCoins");
    const vk = document.getElementById("kkValKisses");
    if (c && vc) vc.textContent = c.textContent.trim();
    if (k && vk) vk.textContent = k.textContent.trim();

    const feed = document.getElementById("kkFloatingFeed");
    const pub = document.getElementById("publicMessages");
    if (!feed || !pub) return;
    const msgs = Array.from(pub.children).slice(-3);
    const sig = msgs.map(m => m.textContent).join("|");
    if (feed.dataset.sig === sig) return;
    feed.dataset.sig = sig;
    feed.innerHTML = "";
    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    msgs.forEach(m => {
      const raw = m.textContent.trim();
      if (!raw) return;
      const idx = raw.indexOf(":");
      const sender = idx > 0 ? raw.slice(0, idx).trim() : "Soba";
      const text = idx > 0 ? raw.slice(idx + 1).trim() : raw;
      const card = document.createElement("div");
      card.className = "kk-chat-card";
      card.innerHTML = `<div class="kk-chat-ava"></div><div class="kk-chat-body"><div class="kk-chat-header"><div><span class="kk-chat-name">${sender}</span><span class="kk-chat-lvl">6 niv.</span></div><span class="kk-chat-time">${timeStr}</span></div><div class="kk-chat-text">${text}</div></div>`;
      feed.appendChild(card);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildUI);
  else buildUI();
  syncData();
  setInterval(syncData, 600);
       // === FACEBOOK-STYLE LOBI / PROFIL PRE ULASKA U SOBU ===
  const fbCss = document.createElement("style");
  fbCss.textContent = `
    #nkFbLobby { position: fixed; inset: 0; z-index: 960; background: #f0f2f5; color: #1c1e21; overflow-y: auto; font-family: system-ui, sans-serif; display: flex; flex-direction: column; }
    body.kk-auth-open #nkFbLobby, #nkFbLobby.hidden { display: none !important; }
    .modal, .modal-overlay, [id*="Modal"], [id*="modal"] { z-index: 5000 !important; }
    .nk-fb-nav { position: sticky; top: 0; z-index: 10; background: #fff; padding: 10px 14px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 2px 6px rgba(0,0,0,0.08); }
    .nk-fb-logo { font-size: 19px; font-weight: 900; color: #e11d48; display: flex; align-items: center; gap: 6px; }
    .nk-fb-card { max-width: 680px; width: 100%; margin: 0 auto 14px; background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,0.1); border-radius: 0 0 14px 14px; overflow: hidden; }
    .nk-fb-cover { position: relative; height: 185px; background: linear-gradient(135deg, #4c1d95, #be185d, #1e1b4b); background-size: cover; background-position: center; cursor: pointer; }
    .nk-fb-info { padding: 0 16px 18px; position: relative; }
    .nk-fb-ava-row { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-top: -46px; }
    .nk-fb-ava { width: 96px; height: 96px; border-radius: 50%; border: 4px solid #fff; background: #2e1065; background-size: cover; background-position: center; box-shadow: 0 3px 10px rgba(0,0,0,0.2); cursor: pointer; flex-shrink: 0; }
    .nk-fb-stats { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .nk-fb-pill { display: inline-flex; align-items: center; gap: 6px; background: #f0f2f5; border: 1px solid #dcdfe6; border-radius: 20px; padding: 6px 12px; font-size: 13px; font-weight: 800; color: #1c1e21; }
    .nk-fb-plus { background: #16a34a; color: #fff; border: none; border-radius: 50%; width: 22px; height: 22px; font-weight: 900; font-size: 15px; cursor: pointer; line-height: 1; }
    .nk-fb-name { font-size: 21px; font-weight: 800; margin: 8px 0 2px; }
    .nk-fb-sub { font-size: 12px; color: #65676b; margin-bottom: 14px; }
    .nk-fb-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .nk-fb-enter { grid-column: 1 / -1; background: linear-gradient(90deg, #e11d48, #9333ea); color: #fff; border: none; border-radius: 10px; padding: 13px; font-size: 15px; font-weight: 800; cursor: pointer; box-shadow: 0 4px 12px rgba(225,29,72,0.35); }
    .nk-fb-sec-btn { width: 100%; background: #e4e6eb; color: #050505; border: none; border-radius: 10px; padding: 11px; font-size: 13px; font-weight: 700; cursor: pointer; }
  `;
  document.head.appendChild(fbCss);

  const fbLobby = document.createElement("div");
  fbLobby.id = "nkFbLobby";
  fbLobby.innerHTML = `
    <div class="nk-fb-nav">
      <div class="nk-fb-logo">💋 Neon Kiss Club</div>
      <button id="nkFbLogout" class="nk-fb-sec-btn" style="width:auto;padding:6px 12px;">Odjavi se</button>
    </div>
    <div class="nk-fb-card">
      <div id="nkFbCover" class="nk-fb-cover" title="Klikni da promeniš naslovnu sliku"></div>
      <div class="nk-fb-info">
        <div class="nk-fb-ava-row">
          <div id="nkFbAva" class="nk-fb-ava" title="Klikni da promeniš profilnu sliku"></div>
          <div class="nk-fb-stats">
            <div class="nk-fb-pill" title="Vidljivo samo tebi">🪙 <span id="nkFbCoins">0</span> <button id="nkFbShopPlus" class="nk-fb-plus" type="button">+</button></div>
            <div class="nk-fb-pill">💖 <span id="nkFbHearts">0</span> turnir srca</div>
          </div>
        </div>
        <div id="nkFbUserName" class="nk-fb-name">Igrač</div>
        <div class="nk-fb-sub">🔒 Novčići su sakriveni od drugih igrača</div>
        <div class="nk-fb-actions">
          <button id="nkFbEnterRoom" class="nk-fb-enter" type="button">🍾 Uđi u sobu sa flašom</button>
          <button id="nkFbShopBtn" class="nk-fb-sec-btn" type="button">🛍️ Prodavnica</button>
          <button id="nkFbLeagueBtn" class="nk-fb-sec-btn" type="button">🏆 Turniri i Liga</button>
        </div>
      </div>
                <div style="margin-top:8px;">
            <button id="nkFbGalleryBtn" style="width:100%; padding:10px; border-radius:10px; border:1px solid #e2e8f0; background:#f1f5f9; color:#0f172a; font-weight:800; font-size:0.9rem; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
              🖼️ Galerija slika i GIF-ova
            </button>
          </div>

          <div id="nkFbGalleryBox" style="display:none; margin-top:10px; padding:12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-weight:800; font-size:0.9rem; color:#0f172a;">Moja galerija (klikni za profilnu)</span>
              <button id="nkFbAddPhotoBtn" style="background:linear-gradient(90deg,#ff007f,#7928ca); color:#fff; border:none; padding:6px 12px; border-radius:8px; font-weight:700; font-size:0.8rem; cursor:pointer;">+ Dodaj sliku / GIF</button>
            </div>
            <div id="nkFbGalleryGrid" style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px;"></div>
          </div>

            <div id="lobby-friends-section" style="margin-top:14px; padding:12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; text-align:left; color:#1e293b;">
        <div style="font-weight:800; font-size:0.95rem; margin-bottom:8px; color:#be185d;">💖 Zahtevi za prijateljstvo</div>
        <div id="lobby-friend-requests"><p style="color:#64748b; font-size:13px; margin:0;">Nema novih zahteva.</p></div>
        <div style="font-weight:800; font-size:0.95rem; margin:12px 0 6px; color:#0f172a; border-top:1px solid #e2e8f0; padding-top:10px;">👥 Moji prijatelji</div>
        <div id="lobby-friends-list"><p style="color:#64748b; font-size:13px; margin:0;">Lista prijatelja je prazna.</p></div>
      </div>

    </div>
  `;
  document.body.appendChild(fbLobby);

  const getUName = () => {
    if (typeof currentUser !== "undefined" && currentUser && currentUser.name) return currentUser.name;
    return (document.getElementById("userName")?.textContent || "guest").trim();
  };

  function loadSavedPhotos() {
    const key = getUName();
    const sc = localStorage.getItem("nk_fb_cover_" + key);
    const sa = localStorage.getItem("nk_fb_ava_" + key);
    if (sc) document.getElementById("nkFbCover").style.backgroundImage = `url(${sc})`;
    if (sa) document.getElementById("nkFbAva").style.backgroundImage = `url(${sa})`;
  }
  loadSavedPhotos();

  function pickImage(prefix, targetId) {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "image/*";
    inp.onchange = e => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        localStorage.setItem(prefix + getUName(), ev.target.result);
        document.getElementById(targetId).style.backgroundImage = `url(${ev.target.result})`;
      };
      r.readAsDataURL(f);
    };
    inp.click();
  }

  document.getElementById("nkFbCover").onclick = () => pickImage("nk_fb_cover_", "nkFbCover");
  document.getElementById("nkFbAva").onclick = () => pickImage("nk_fb_ava_", "nkFbAva");
  document.getElementById("nkFbShopPlus").onclick = e => {
    e.stopPropagation();
    document.getElementById("btnShop")?.click();
  };
  document.getElementById("nkFbShopBtn").onclick = () => document.getElementById("btnShop")?.click();
  document.getElementById("nkFbLeagueBtn").onclick = () => document.querySelector(".league-banner")?.click();
  document.getElementById("nkFbLogout").onclick = () => document.getElementById("btnLogout")?.click();
  document.getElementById("nkFbEnterRoom").onclick = () => fbLobby.classList.add("hidden");
  // === GALERIJA SLIKA I GIF-OVA POVEZANA SA FIREBASE BAZOM ===
  const FB_DB = "https://neon-kiss-club-2-default-rtdb.firebaseio.com/";



  async function renderFbGallery() {
    const grid = document.getElementById("nkFbGalleryGrid");
    if (!grid) return;
    const u = getUName();
    if (!u || u === "guest") return;

    grid.innerHTML = "<div style='grid-column:1/-1; font-size:12px; color:#64748b;'>Učitavanje galerije...</div>";

    try {
      const res = await fetch(`${FB_DB}/galleries/${encodeURIComponent(u)}.json`);
      const data = await res.json();
      grid.innerHTML = "";

      if (!data) {
        grid.innerHTML = "<div style='grid-column:1/-1; font-size:12px; color:#64748b;'>Nemaš još slika. Klikni + Dodaj sliku / GIF!</div>";
        return;
      }

      Object.keys(data).reverse().forEach(key => {
        const picUrl = data[key];
        const item = document.createElement("div");
        item.style.cssText = "position:relative; aspect-ratio:1/1; border-radius:10px; overflow:hidden; border:2px solid #cbd5e1; cursor:pointer; background:#0f172a;";
        item.innerHTML = `
          <img src="${picUrl}" style="width:100%; height:100%; object-fit:cover; display:block;">
          <span class="del-pic" style="position:absolute; top:2px; right:2px; background:rgba(0,0,0,0.7); color:#fff; font-size:11px; padding:1px 5px; border-radius:6px;">✕</span>
        `;

        // Klik na sliku je postavlja kao glavnu svuda (Lobi + Sto + Cet + Baza)
        item.onclick = async (e) => {
          if (e.target.classList.contains("del-pic")) {
            e.stopPropagation();
            await fetch(`${FB_DB}/galleries/${encodeURIComponent(u)}/${key}.json`, { method: "DELETE" });
            renderFbGallery();
            return;
          }
          localStorage.setItem("nk_fb_ava_" + u, picUrl);
          localStorage.setItem("nkc_my_saved_photo", picUrl);
          if (document.getElementById("nkFbAva")) {
            document.getElementById("nkFbAva").style.backgroundImage = `url("${picUrl}")`;
          }
          await fetch(`${FB_DB}/activeAvatars/${encodeURIComponent(u)}.json`, {
            method: "PUT",
            body: JSON.stringify(picUrl)
          });
          alert("✅ Slika je postavljena kao glavna!");
        };

        grid.appendChild(item);
      });
    } catch (err) {
      grid.innerHTML = "<div style='grid-column:1/-1; font-size:12px; color:#ef4444;'>Greška pri učitavanju galerije.</div>";
    }
  }

  document.getElementById("nkFbGalleryBtn").onclick = () => {
    const box = document.getElementById("nkFbGalleryBox");
    const isHidden = box.style.display === "none";
    box.style.display = isHidden ? "block" : "none";
    if (isHidden) renderFbGallery();
  };

  document.getElementById("nkFbAddPhotoBtn").onclick = () => {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "image/*";
    inp.onchange = (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const u = getUName();
      const reader = new FileReader();
      reader.onload = async (ev) => {
        let finalUrl = ev.target.result;

        const uploadToFirebase = async (urlToSave) => {
          await fetch(`${FB_DB}/galleries/${encodeURIComponent(u)}.json`, {
            method: "POST",
            body: JSON.stringify(urlToSave)
          });
          localStorage.setItem("nk_fb_ava_" + u, urlToSave);
          localStorage.setItem("nkc_my_saved_photo", urlToSave);
          if (document.getElementById("nkFbAva")) {
            document.getElementById("nkFbAva").style.backgroundImage = `url("${urlToSave}")`;
          }
          await fetch(`${FB_DB}/activeAvatars/${encodeURIComponent(u)}.json`, {
            method: "PUT",
            body: JSON.stringify(urlToSave)
          });
          renderFbGallery();
        };

        if (f.type === "image/gif") {
          uploadToFirebase(finalUrl);
        } else {
          const img = new Image();
          img.onload = () => {
            const c = document.createElement("canvas");
            c.width = 220; c.height = 220;
            const ctx = c.getContext("2d");
            const min = Math.min(img.width, img.height);
            ctx.drawImage(img, (img.width - min)/2, (img.height - min)/2, min, min, 0, 0, 220, 220);
            uploadToFirebase(c.toDataURL("image/jpeg", 0.85));
          };
          img.src = finalUrl;
        }
      };
      reader.readAsDataURL(f);
    };
    inp.click();
  };

  // Automatski povuci aktivne slike iz Firebase-a za tebe i sve igrace
  setInterval(async () => {
    try {
      const res = await fetch(`${FB_DB}/activeAvatars.json`);
      const allAvas = await res.json();
      if (!allAvas) return;
      const u = getUName();
      Object.keys(allAvas).forEach(player => {
        if (allAvas[player]) {
          localStorage.setItem("nk_fb_ava_" + player, allAvas[player]);
          if (player === u && document.getElementById("nkFbAva")) {
            document.getElementById("nkFbAva").style.backgroundImage = `url("${allAvas[player]}")`;
          }
        }
      });
    } catch (e) {}
  }, 4000);

  document.addEventListener("click", e => {
    if (e.target.closest(".close-modal, .modal-close, [id*='close'], [id*='Close']")) {
      const mod = e.target.closest(".modal, .modal-overlay, [id*='Modal'], [id*='modal']");
      if (mod) {
        mod.classList.add("hidden");
        mod.style.display = "";
      }
    }
    if (e.target.closest("#kkBtnPower")) {
      e.preventDefault();
      e.stopImmediatePropagation();
      fbLobby.classList.remove("hidden");
    }
  }, true);

      setInterval(() => {

    document.querySelectorAll("button, div, span, a").forEach(el => {
      if ((el.textContent || "").includes("Muzika u sobi") && el.offsetHeight > 0 && el.offsetHeight < 80) {
        const target = el.closest("button") || el;
        target.style.setProperty("display", "none", "important");
      }
    });


    const c = document.getElementById("userCoins")?.textContent.trim();
    const k = document.getElementById("userKisses")?.textContent.trim();
    const u = getUName();
    if (c) document.getElementById("nkFbCoins").textContent = c;
    if (k) document.getElementById("nkFbHearts").textContent = k;
    if (u && u !== "guest") {
      document.getElementById("nkFbUserName").textContent = u;
      if (!fbLobby.dataset.photosLoaded) {
        fbLobby.dataset.photosLoaded = "1";
        loadSavedPhotos();
      }
    }
  }, 600)
    // Tajni generator ikonice klikom na logo "Neon Kiss Club" u lobiju
  document.querySelector(".nk-fb-logo").onclick = () => {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 512, 512);
    g.addColorStop(0, "#4c1d95"); g.addColorStop(0.5, "#be185d"); g.addColorStop(1, "#1e1b4b");
    x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = "#f5b942"; x.lineWidth = 18; x.strokeRect(18, 18, 476, 476);
    x.textAlign = "center"; x.textBaseline = "middle";
    x.font = "205px serif"; x.fillText("💋", 256, 210);
    x.shadowColor = "#ff2d87"; x.shadowBlur = 18;
    x.fillStyle = "#ffffff"; x.font = "900 46px sans-serif"; x.fillText("NEON KISS", 256, 375);
    x.fillStyle = "#ffd166"; x.font = "800 30px sans-serif"; x.fillText("CLUB", 256, 425);
    const box = document.createElement("div");
    box.style = "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#fff;";
    box.innerHTML = `<img src="${c.toDataURL("image/png")}" style="width:260px;height:260px;border-radius:32px;box-shadow:0 0 25px #ff2d87"><p>Zadrži prst na slici -> Preuzmi sliku</p><button onclick="this.parentElement.remove()" style="padding:8px 18px;border-radius:12px;border:none;font-weight:700;">Zatvori</button>`;
    document.body.appendChild(box);
  };
  // === REALISTICNA 3D FLASA SA SVETLOSNIM SNOPOM (BEZ STOLA) ===
  const bottleCss = document.createElement("style");
  bottleCss.textContent = `
    #bottleWrapper {
      width: 110px !important;
      height: 110px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      filter: drop-shadow(0 12px 16px rgba(0, 0, 0, 0.8)) !important;
    }
    #bottle {
      width: 44px !important;
      height: 108px !important;
      background: none !important;
      border: none !important;
      box-shadow: none !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    #bottle svg {
      width: 100% !important;
      height: 100% !important;
      overflow: visible !important;
    }
    #kkTableStatus {
      top: 63% !important;
      background: rgba(14, 9, 28, 0.78) !important;
      border: 1px solid rgba(245, 185, 66, 0.32) !important;
      padding: 4px 14px !important;
      border-radius: 14px !important;
    }
  `;
  document.head.appendChild(bottleCss);

  function upgradeBottleDesign() {
    const bottleEl = document.getElementById("bottle");
    if (bottleEl && !bottleEl.dataset.kkUpgraded) {
      bottleEl.dataset.kkUpgraded = "1";
      bottleEl.innerHTML = `
        <svg viewBox="0 0 80 200" xmlns="http://w3.org">
          <defs>
            <linearGradient id="kkGlassGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1b4332"/>
              <stop offset="30%" stop-color="#40916c"/>
              <stop offset="55%" stop-color="#74c69d"/>
              <stop offset="85%" stop-color="#2d6a4f"/>
              <stop offset="100%" stop-color="#081c15"/>
            </linearGradient>
            <linearGradient id="kkGoldFoil" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#b45309"/>
              <stop offset="45%" stop-color="#fde047"/>
              <stop offset="100%" stop-color="#92400e"/>
            </linearGradient>
            <linearGradient id="kkBeam" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stop-color="rgba(255, 215, 100, 0.48)"/>
              <stop offset="100%" stop-color="rgba(255, 45, 135, 0)"/>
            </linearGradient>
          </defs>
          <polygon points="31,18 49,18 68,-45 12,-45" fill="url(#kkBeam)"/>
          <path d="M29,16 L51,16 L53,55 C64,68 68,82 68,102 L68,182 C68,191 61,196 52,196 L28,196 C19,196 12,191 12,182 L12,102 C12,82 16,68 27,55 Z" fill="url(#kkGlassGrad)" stroke="#a7f3d0" stroke-width="1.5"/>
          <rect x="28" y="8" width="24" height="36" rx="4" fill="url(#kkGoldFoil)"/>
          <rect x="26" y="42" width="28" height="6" rx="3" fill="#fef08a"/>
          <rect x="17" y="102" width="46" height="54" rx="8" fill="#180c2e" stroke="#f5b942" stroke-width="2"/>
          <text x="40" y="125" text-anchor="middle" font-size="16">💋</text>
          <text x="40" y="143" text-anchor="middle" fill="#fde047" font-family="sans-serif" font-weight="900" font-size="8">NEON KISS</text>
          <path d="M21,85 C19,105 19,155 21,180" stroke="rgba(255,255,255,0.45)" stroke-width="3.5" stroke-linecap="round" fill="none"/>
        </svg>
      `;
    }
  }
  upgradeBottleDesign();
  setInterval(upgradeBottleDesign, 1000);
  // === NOVI IDENTICAN KISS KISS CET SA ZLATNIM OKVIROM, PRAVIM NIVOOM I EMOTIKONIMA ===
const kissKissChatCss = document.createElement("style");
kissKissChatCss.textContent = `
  aside.chat-panel, #privateChatView, #publicChatView {
    display: none !important;
    visibility: hidden !important;
    pointer-events: none !important;
  }

  #kkFloatingFeed {
    display: flex !important;
    flex-direction: column !important;
    gap: 7px !important;
    height: 155px !important;
    max-height: 155px !important;
    overflow-y: auto !important;
    pointer-events: auto !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
    padding: 4px 6px !important;
  }
  #kkFloatingFeed::-webkit-scrollbar { display: none !important; }

  #kkFloatingFeed.expanded {
    height: 60vh !important;
    max-height: 60vh !important;
    background: rgba(14, 9, 28, 0.94) !important;
    border: 1.5px solid #f5b942 !important;
    border-radius: 16px !important;
    padding: 10px !important;
    z-index: 9999 !important;
  }

  .kk-chat-card {
    display: flex !important;
    align-items: flex-start !important;
    gap: 8px !important;
    background: transparent !important;
    border: none !important;
    padding: 0 !important;
    box-shadow: none !important;
  }

  .kk-chat-ava {
    width: 42px !important;
    height: 42px !important;
    min-width: 42px !important;
    border-radius: 8px !important;
    border: 1.5px solid #f6d365 !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6) !important;
    background-color: #221133 !important;
    background-size: cover !important;
    background-position: center !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 22px !important;
    margin-top: 2px !important;
    overflow: hidden !important;
  }

  .kk-chat-body {
    flex: 1 !important;
    position: relative !important;
    background: rgba(22, 13, 28, 0.82) !important;
    backdrop-filter: blur(6px) !important;
    border: 1px solid rgba(235, 178, 92, 0.55) !important;
    border-radius: 10px !important;
    padding: 5px 10px !important;
    box-shadow: inset 0 0 10px rgba(235, 178, 92, 0.08) !important;
    min-width: 0 !important;
  }

  .kk-corner-ornament {
    position: absolute !important;
    top: 2px !important;
    right: 6px !important;
    font-size: 12px !important;
    color: #f6d365 !important;
    opacity: 0.85 !important;
    pointer-events: none !important;
  }

  .kk-chat-name {
    font-size: 13px !important;
    font-weight: 700 !important;
    color: #f5c16c !important;
    margin-bottom: 3px !important;
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
  }

  .kk-badges-row {
    display: flex !important;
    align-items: center !important;
    flex-wrap: wrap !important;
    gap: 4px !important;
    margin-bottom: 4px !important;
  }

  .kk-badge-lvl {
    display: inline-flex !important;
    align-items: center !important;
    gap: 2px !important;
    background: linear-gradient(180deg, #b8f2ff 0%, #7cd4eb 100%) !important;
    color: #0e2a38 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    padding: 1px 6px !important;
    border-radius: 9px !important;
  }

  .kk-badge-rank {
    display: inline-flex !important;
    align-items: center !important;
    gap: 2px !important;
    background: linear-gradient(180deg, #ffe8b3 0%, #e6c27a 100%) !important;
    color: #3d2808 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    padding: 1px 6px !important;
    border-radius: 9px !important;
  }

  .kk-msg-footer {
    display: flex !important;
    align-items: flex-end !important;
    justify-content: space-between !important;
    gap: 6px !important;
  }

  .kk-chat-text {
    font-size: 13px !important;
    line-height: 1.35 !important;
    color: #ffffff !important;
    word-break: break-word !important;
  }

  .kk-chat-time {
    font-size: 10px !important;
    color: rgba(255, 255, 255, 0.5) !important;
    flex-shrink: 0 !important;
    margin-left: auto !important;
  }

  /* Veliki meni za emotikone */
  #kkEmojiPicker {
    display: none;
    position: fixed;
    bottom: 64px;
    left: 12px;
    right: 12px;
    max-width: 400px;
    margin: 0 auto;
    background: rgba(22, 13, 28, 0.97);
    backdrop-filter: blur(12px);
    border: 1.5px solid #f5b942;
    border-radius: 14px;
    padding: 10px;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
    box-shadow: 0 -6px 25px rgba(0, 0, 0, 0.85);
    z-index: 999999;
  }
  #kkEmojiPicker.active { display: grid !important; }
  .kk-emoji-btn {
    font-size: 22px;
    text-align: center;
    cursor: pointer;
    padding: 5px 2px;
    border-radius: 8px;
    user-select: none;
    transition: transform 0.12s;
  }
  .kk-emoji-btn:hover, .kk-emoji-btn:active {
    background: rgba(255, 255, 255, 0.15);
    transform: scale(1.25);
  }
`;
document.head.appendChild(kissKissChatCss);

// Pronalazi avatar (sliku ili ikonu) i pravi nivo igrača direktno sa stola ili iz baze
function getPlayerChatProfile(senderName) {
  let foundBg = "";
  let foundLvl = "";

  // 1. Uzmi sliku direktno sa sedista tog igraca za stolom (tamo gde se vec vidi!)
  document.querySelectorAll("#seatsContainer .seat").forEach(seat => {
    if ((seat.textContent || "").includes(senderName)) {
      const img = seat.querySelector("img");
      if (img && img.src) {
        foundBg = `url("${img.src}")`;
      }
      const lvlMatch = (seat.textContent || "").match(/(\d+)\s*(niv|lvl)/i);
      if (lvlMatch) foundLvl = lvlMatch[1];
    }
  });

  // 2. Ako nije nadjeno na stolu, proveri sacuvanu Facebook sliku ili profilnu sliku
  if (!foundBg) {
    const pic = localStorage.getItem("nk_fb_ava_" + senderName) ||
                localStorage.getItem("nk_fb_ava_BOSS") ||
                localStorage.getItem("nkc_my_saved_photo") ||
                (typeof currentUser !== "undefined" && currentUser ? currentUser.photoUrl : "");
    if (pic) foundBg = `url("${pic}")`;
  }

  return {
    bg: foundBg,
    icon: "👑",
    level: foundLvl || "1"
  };
}



// Osvežavanje poruka iz Firebase #publicMessages
setInterval(() => {
  const feed = document.getElementById("kkFloatingFeed");
  const pub = document.getElementById("publicMessages");
  if (!feed || !pub) return;

  const allMsgs = Array.from(pub.children).slice(-40);
  const sig = allMsgs.map(m => m.textContent).join("|");
  if (feed.dataset.scrollSig === sig) return;
  feed.dataset.scrollSig = sig;

  const wasAtBottom = (feed.scrollHeight - feed.scrollTop - feed.clientHeight) < 50;
  feed.innerHTML = "";

  const now = new Date();
  const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

  allMsgs.forEach(m => {
    const raw = m.textContent.trim();
    if (!raw) return;

    const idx = raw.indexOf(":");
    const sender = idx > 0 ? raw.slice(0, idx).trim() : "Soba";
    const text = idx > 0 ? raw.slice(idx + 1).trim() : raw;
    const isSystem = (sender === "Soba" || sender === "Sistem");

    const card = document.createElement("div");
    card.className = "kk-chat-card";

    const prof = isSystem ? { bg: "", icon: "💋", level: "" } : getPlayerChatProfile(sender);
    const avaStyle = prof.bg ? `style='background-image: ${prof.bg};'` : "";
    const avaContent = prof.bg ? "" : prof.icon;

    card.innerHTML = `
      <div class="kk-chat-ava" ${avaStyle}>${avaContent}</div>
      <div class="kk-chat-body">
        ${!isSystem ? '<span class="kk-corner-ornament">⚜️</span>' : ''}
        <div class="kk-chat-name">${sender}</div>
        ${!isSystem ? `
          <div class="kk-badges-row">
            <span class="kk-badge-lvl">👑 ${prof.level} niv.</span>
            <span class="kk-badge-rank">🛡️ 1</span>
            <span>💎</span>
          </div>
        ` : ''}
        <div class="kk-msg-footer">
          <div class="kk-chat-text">${text}</div>
          <span class="kk-chat-time">${timeStr}</span>
        </div>
      </div>
    `;
    feed.appendChild(card);
  });

  if (wasAtBottom) feed.scrollTop = feed.scrollHeight;
}, 500);
// === PRESRETANJE KLIKA ISKLJUCIVO NA IKONICU SMAJLIJA 😊 ===
(function initEmojiPicker() {
  const old = document.getElementById("kkEmojiPicker");
  if (old) old.remove();

  const emojis = [
    "💋","❤️","😍","😘","🔥","😈","👑",
    "😂","😎","🥰","🥂","🌹","💎","🎉",
    "🙈","😉","🥺","💔","✨","👏","🥳",
    "😜","🤩","🤗","😇","🤤","💯","💐",
    "🍾","🍫","🎶","💃","🕺","👀","⚡"
  ];

  const picker = document.createElement("div");
  picker.id = "kkEmojiPicker";
  picker.style.pointerEvents = "auto";

  emojis.forEach(em => {
    const span = document.createElement("span");
    span.className = "kk-emoji-btn";
    span.textContent = em;
    span.style.pointerEvents = "auto";
    
    const insertEmoji = (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const inputs = document.querySelectorAll("input[type='text']");
      let targetInput = null;
      inputs.forEach(inp => {
        if (inp.offsetParent !== null || (inp.placeholder && inp.placeholder.toLowerCase().includes("poruk"))) {
          targetInput = inp;
        }
      });
      if (!targetInput) targetInput = document.querySelector("#publicInput, #chatInput, input");
      if (targetInput) {
        targetInput.value = (targetInput.value || "") + em;
        targetInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
    };

    span.addEventListener("pointerdown", insertEmoji, true);
    picker.appendChild(span);
  });
  document.body.appendChild(picker);

  document.addEventListener("pointerdown", (e) => {
    // 1. Ako je kliknuto unutar prozora sa emotikonima, ne radi nista
    if (picker.contains(e.target)) return;

    // 2. Ako je kliknuto direktno na polje za kucanje teksta, zatvori emotikone i pusti tastaturu
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") {
      picker.classList.remove("active");
      return;
    }

    // 3. Proveri da li je kliknuto bas na malu ikonicu smajlija (ne na ceo omotac)
    const el = e.target;
    const txt = (el.textContent || "").trim();
    const isExactEmojiBtn = (el.children.length === 0 && (txt === "😊" || txt === "😀" || txt === "🙂")) ||
                            el.classList.contains("kk-sticker-icon");

    if (isExactEmojiBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      picker.classList.toggle("active");
      return;
    }

    // 4. Klik bilo gde drugde zatvara meni
    picker.classList.remove("active");
  }, true);
})();
// === AUTOMATSKO KOPIRANJE SLIKA SVIH IGRACA SA STOLA U CET ===
setInterval(() => {
  document.querySelectorAll(".kk-chat-card").forEach(card => {
    const nameEl = card.querySelector(".kk-chat-name");
    const avaEl = card.querySelector(".kk-chat-ava");
    if (!nameEl || !avaEl) return;

    const sender = nameEl.textContent.trim();
    if (!sender || sender === "Soba" || sender === "Sistem") return;

    // 1. Proveri sacuvanu sliku u telefonu
    let foundPic = localStorage.getItem("nk_fb_ava_" + sender) || "";
    if (!foundPic && sender === "BOSS") {
      foundPic = localStorage.getItem("nk_fb_ava_BOSS") || localStorage.getItem("nkc_my_saved_photo") || "";
    }

    // 2. Ako nema u memoriji telefona, nadji sliku tog igraca direktno na stolu!
    if (!foundPic) {
      document.querySelectorAll("div").forEach(box => {
        if (foundPic) return;
        if (box.closest(".kk-chat-card, #kkFloatingFeed")) return;
        // Trazi malu kutiju (sediste) koja sadrzi ime igraca i sliku <img>
        if (box.offsetWidth > 40 && box.offsetWidth < 180 && (box.textContent || "").includes(sender)) {
          const img = box.querySelector("img");
          if (img && img.src && !img.src.includes("bottle") && !img.src.includes("flasa")) {
            foundPic = img.src;
          }
        }
      });
    }

    if (foundPic && avaEl.dataset.appliedSrc !== foundPic) {
      avaEl.dataset.appliedSrc = foundPic;
      avaEl.textContent = "";
      avaEl.style.backgroundImage = `url("${foundPic}")`;
    }
  });
}, 600);








        

    
  // === UKLANJANJE BILO KOJE STRELICE ^ SA DESNE STRANE ===
  setInterval(() => {
    document.querySelectorAll("button, div").forEach(el => {
      const txt = (el.textContent || "").trim();
      if ((txt === "^" || txt === "▲" || txt === "⌃") && el.offsetWidth > 0 && el.offsetWidth < 60) {
        el.style.setProperty("display", "none", "important");
      }
    });
  }, 500);
  // === SKRACENI BANER ALBUM + BELA STRELICA ULEVO ZA POVRATAK U LOBI ===
  const hudFixRow2Css = document.createElement("style");
  hudFixRow2Css.textContent = `
    .kk-top-row2 {
      justify-content: space-between !important;
      gap: 8px !important;
    }
    .kk-album-bar {
      flex: 0 1 190px !important;
      max-width: 190px !important;
      margin-right: auto !important;
      height: 32px !important;
      background: linear-gradient(90deg, #431887, #7e22ce, #db2777) !important;
      border: 1px solid rgba(255, 255, 255, 0.3) !important;
      border-radius: 16px !important;
      padding: 4px 10px !important;
      box-shadow: 0 3px 10px rgba(126, 34, 206, 0.5) !important;
    }
    #kkBtnPower {
      width: 34px !important;
      height: 34px !important;
      border-radius: 50% !important;
      background: rgba(28, 16, 48, 0.94) !important;
      border: 1.5px solid rgba(255, 255, 255, 0.35) !important;
      color: #ffffff !important;
      font-size: 19px !important;
      font-weight: 900 !important;
      line-height: 1 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.6) !important;
    }
  `;
  document.head.appendChild(hudFixRow2Css);

  const backLobbyBtn = document.getElementById("kkBtnPower");
  if (backLobbyBtn) {
    backLobbyBtn.textContent = "←";
    backLobbyBtn.title = "Povratak u lobi";
  }
  // === KOMPAKTNO DUGME ZA NOVCICE + BELA STRELICA ← + FILTER ULAZAKA U CETU ===
  const compactHudAndChatCss = document.createElement("style");
  compactHudAndChatCss.textContent = `
    .kk-top-row1 {
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
    }
    #kkPillCoins {
      flex: 0 0 auto !important;
      width: auto !important;
      min-width: 92px !important;
      max-width: 130px !important;
      gap: 8px !important;
      padding: 4px 8px 4px 10px !important;
    }
    #kkPillHearts,
    #kkPillResults,
    #kkPillVip {
      flex: 1 1 0 !important;
      min-width: 0 !important;
    }
    #kkBtnPower {
      color: #ffffff !important;
      font-size: 18px !important;
      font-weight: 900 !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
  `;
  document.head.appendChild(compactHudAndChatCss);

  setInterval(() => {
    // 1. Postavlja belu strelicu ulevo na dugme za povratak u lobi
    const pwrBtn = document.getElementById("kkBtnPower");
    if (pwrBtn && pwrBtn.textContent.trim() !== "←") {
      pwrBtn.textContent = "←";
      pwrBtn.title = "Povratak u lobi";
    }

    // 2. Sakriva sistemske poruke "je ušao za sto" / "napustio sto" iz javnog ceta
    const feed = document.getElementById("kkFloatingFeed");
    if (feed) {
      feed.querySelectorAll(".kk-chat-card").forEach(card => {
        const txt = card.textContent || "";
        if (/ušao za sto|usao za sto|izašao iz sobe|napustio sto|joined the table|left the table/i.test(txt)) {
          card.style.setProperty("display", "none", "important");
        }
      });
    }
  }, 400);
  // === SPRECAVANJE GASENJA I IZBACIVANJA POSLE 15 MIN NEAKTIVNOSTI ===
  (function keepGameAlive() {
    // 1. Drzi ekran budnim na telefonu/tabletu dok je igra otvorena
    async function requestWake() {
      try {
        if ("wakeLock" in navigator && document.visibilityState === "visible") {
          await navigator.wakeLock.request("screen");
        }
      } catch (e) {}
    }
    requestWake();
    document.addEventListener("visibilitychange", requestWake);

    // 2. Svakih 30 sekundi simulira tihu aktivnost i osvezava prisustvo u bazi
    setInterval(() => {
      try {
        window.dispatchEvent(new Event("mousemove"));
        document.dispatchEvent(new Event("touchstart"));
        if (typeof lastActivityTime !== "undefined") window.lastActivityTime = Date.now();
        if (typeof updatePresence === "function") updatePresence();
        if (typeof sendHeartbeat === "function") sendHeartbeat();
      } catch (e) {}
    }, 30000);
  })();
    // === SIMETRICNO USKLADJENI SVI GORNJI DUGMICI ===
  const uniformTopHudCss = document.createElement("style");
  uniformTopHudCss.textContent = `
    header.top-bar {
      padding: 6px 8px 8px !important;
      gap: 6px !important;
    }
    /* Red 1: 4 potpuno jednake pilule po sirini i visini */
    .kk-top-row1 {
      display: grid !important;
      grid-template-columns: repeat(4, 1fr) !important;
      gap: 6px !important;
      width: 100% !important;
    }
    #kkPillCoins,
    #kkPillHearts,
    #kkPillResults,
    #kkPillVip {
      width: 100% !important;
      min-width: 0 !important;
      max-width: none !important;
      height: 36px !important;
      padding: 3px 8px !important;
      border-radius: 18px !important;
      box-sizing: border-box !important;
    }
    /* Red 2: uskladjena visina 34px i popunjena sredina bez rupe */
    .kk-top-row2 {
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
      width: 100% !important;
    }
    .kk-events-btn {
      flex: 0 0 auto !important;
      height: 34px !important;
      padding: 0 12px !important;
      border-radius: 17px !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    .kk-album-bar {
      flex: 1 1 auto !important;
      max-width: none !important;
      margin-right: 0 !important;
      height: 34px !important;
      padding: 0 12px !important;
      border-radius: 17px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
    }
    #kkBtnPower {
      flex: 0 0 34px !important;
      width: 34px !important;
      height: 34px !important;
      border-radius: 50% !important;
    }
  `;
  document.head.appendChild(uniformTopHudCss);
  // === SKRACENI BANER ALBUM + NEON KAPSULA AI PODRSKE ===
const fixBannerAndModalsCss = document.createElement("style");
fixBannerAndModalsCss.textContent = `
  .kk-album-bar {
    flex: 0 1 136px !important;
    max-width: 136px !important;
    padding: 4px 7px !important;
    font-size: 11px !important;
    margin-right: 6px !important;
  }
  .kk-album-bar .kk-album-timer {
    padding: 1px 5px !important;
    font-size: 10px !important;
  }
  @keyframes aiNeonPulse {
    0%, 100% { box-shadow: 0 0 8px rgba(255, 42, 133, 0.7), inset 0 0 6px rgba(255, 42, 133, 0.3); }
    50% { box-shadow: 0 0 16px rgba(255, 42, 133, 1), inset 0 0 10px rgba(147, 51, 234, 0.5); }
  }
  #kkTopAiSupportBtn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 11px 0 4px;
    border-radius: 999px;
    border: 1.5px solid #ff2a85;
    background: linear-gradient(135deg, #240b4c, #6b145a);
    color: #ffffff;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.2px;
    white-space: nowrap;
    cursor: pointer;
    flex: 0 0 auto;
    margin-right: auto;
    animation: aiNeonPulse 2.4s infinite ease-in-out;
  }
  #kkTopAiSupportBtn img {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid #f9a8d4;
  }
`;
document.head.appendChild(fixBannerAndModalsCss);

(function attachTopAiIcon() {
  const tryInsert = () => {
    const albumBar = document.getElementById("kkBtnAlbum") || document.querySelector(".kk-album-bar");
    if (albumBar && !document.getElementById("kkTopAiSupportBtn")) {
      const aiBtn = document.createElement("button");
      aiBtn.type = "button";
      aiBtn.id = "kkTopAiSupportBtn";
      aiBtn.innerHTML = `<img src="ai-icon.png" alt="AI"><span>AI Podrška</span>`;
      aiBtn.onclick = () => {
        if (typeof window.openAiSupport === "function") window.openAiSupport();
      };
      albumBar.insertAdjacentElement("afterend", aiBtn);
    }
  };
  setInterval(tryInsert, 1000);
})();



  // Ciscenje inline display stila sa svih modala pre svakog klika da bi ih originalni kod normalno otvarao
  document.addEventListener("click", e => {
    const trigger = e.target.closest("#kkPillCoins, #kkPillHearts, #kkPillResults, #kkPillVip, #kkBtnEvents, #kkBtnAlbum, #kkDockGift, #nkFbShopPlus, #nkFbShopBtn, #nkFbLeagueBtn");
    if (trigger) {
      document.querySelectorAll(".modal, .modal-overlay, [id*='Modal'], [id*='modal']").forEach(m => {
        m.style.removeProperty("display");
        m.style.removeProperty("visibility");
      });
    }
    if (e.target.closest(".close-modal, .modal-close, [id*='close'], [id*='Close']")) {
      const mod = e.target.closest(".modal, .modal-overlay, [id*='Modal'], [id*='modal']");
      if (mod) {
        mod.style.removeProperty("display");
        mod.classList.add("hidden");
      }
    }
  }, true);
  // === KONACNA POPRAVKA: OTVARANJE PROZORA NEOGRAICENO PUTA + KLIK NA AVATAR IGRACA ===
  const fixInteractionCss = document.createElement("style");
  fixInteractionCss.textContent = `
    #seatsContainer .seat,
    #seatsContainer .seat * {
      pointer-events: auto !important;
      cursor: pointer !important;
    }
    #kkFloatingFeed {
      pointer-events: none !important;
    }
    #kkFloatingFeed .kk-chat-card {
      pointer-events: auto !important;
    }
  `;
  document.head.appendChild(fixInteractionCss);

  // Uklanja zaglavljenu klasu .hidden sa svih modala pre otvaranja i pri zatvaranju
  document.addEventListener("click", e => {
    const opener = e.target.closest("#kkPillCoins, #kkPillHearts, #kkPillResults, #kkPillVip, #kkBtnEvents, #kkBtnAlbum, #kkDockGift, #nkFbShopPlus, #nkFbShopBtn, #nkFbLeagueBtn, #kkGridDrawer button");
    if (opener) {
      document.querySelectorAll(".modal, .modal-overlay, [id*='Modal'], [id*='modal']").forEach(m => {
        m.classList.remove("hidden");
        m.style.removeProperty("display");
      });
    }

    // Ako se klikne X na modalu, skidamo .active / .open / .show umesto dodavanja .hidden
    if (e.target.closest(".close-modal, .modal-close, [id*='close'], [id*='Close']")) {
      const mod = e.target.closest(".modal, .modal-overlay, [id*='Modal'], [id*='modal']");
      if (mod) {
        mod.classList.remove("active", "open", "show");
        mod.style.removeProperty("display");
      }
    }
  }, true);
  // === RESENJE ZA: SLIKE U LOBIJU + SAMO PORUKE IGRACA U CETU + KLIK NA SEDISTE + TITULE ===
  const fullFixCss = document.createElement("style");
  fullFixCss.textContent = `
    /* 1. Veca visina sedista da se lepo vide i ime i dodeljena titula (npr. Mistik) */
    #seatsContainer .seat {
      height: 106px !important;
      overflow: visible !important;
    }
    /* 2. Sakriva SVE poruke od "Soba" i "Sistem" - u cetu ostaju samo poruke igraca */
    .kk-chat-card[data-system="1"] {
      display: none !important;
    }
  `;
  document.head.appendChild(fullFixCss);

  // 3. Trajno cuvanje i vracanje naslovne i profilne slike u lobiju (nikad se ne gube)
  function restoreLobbyImages() {
    const u = (typeof currentUser !== "undefined" && currentUser?.name) || document.getElementById("userName")?.textContent?.trim() || "";
    const cov = document.getElementById("nkFbCover");
    const ava = document.getElementById("nkFbAva");
    if (!cov || !ava) return;

    const cData = (u && localStorage.getItem("nk_fb_cover_" + u)) || localStorage.getItem("nk_fb_cover_last");
    const aData = (u && localStorage.getItem("nk_fb_ava_" + u)) || localStorage.getItem("nk_fb_ava_last");
    if (cData && !cov.style.backgroundImage) cov.style.backgroundImage = `url("${cData}")`;
    if (aData && !ava.style.backgroundImage) ava.style.backgroundImage = `url("${aData}")`;
  }
  restoreLobbyImages();

  // Pamti i rezervnu kopiju slike cim je korisnik izabere
  const origSetItem = localStorage.setItem.bind(localStorage);
  localStorage.setItem = function (k, v) {
    origSetItem(k, v);
    if (k.startsWith("nk_fb_cover_") && k !== "nk_fb_cover_last") origSetItem("nk_fb_cover_last", v);
    if (k.startsWith("nk_fb_ava_") && k !== "nk_fb_ava_last") origSetItem("nk_fb_ava_last", v);
  };

  // 4. Klik na bilo koji deo zauzete stolice sigurno otvara profil / opcije tog igraca
  document.addEventListener("click", e => {
    const seat = e.target.closest("#seatsContainer .seat");
    if (seat && e.target !== seat) {
      if (typeof seat.onclick === "function") seat.onclick(e);
    }
  });

  setInterval(() => {
    restoreLobbyImages();

    // Oznaci i sakrij sve sistemske poruke ("Soba" / "Sistem") u javnom cetu
    document.querySelectorAll("#kkFloatingFeed .kk-chat-card").forEach(card => {
      const sender = (card.querySelector(".kk-chat-name")?.textContent || "").trim();
      if (sender === "Soba" || sender === "Sistem" || sender.startsWith("Soba")) {
        card.dataset.system = "1";
      }
    });
  }, 400);

  // === KOMPRESIJA SLIKA U LOBIJU (NIKAD NE NESTAJU) + KLIK NA PROFIL IGRACA ZA STOLOM ===
  function compressAndSaveImg(file, keyPrefix, targetEl) {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const maxW = 640;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        const smallData = c.toDataURL("image/jpeg", 0.78);
        const u = (typeof currentUser !== "undefined" && currentUser?.name) || document.getElementById("userName")?.textContent?.trim() || "guest";
        try {
          localStorage.setItem(keyPrefix + u, smallData);
          localStorage.setItem(keyPrefix + "last", smallData);
        } catch (err) {}
        if (targetEl) targetEl.style.backgroundImage = `url("${smallData}")`;
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  // Preusmeravamo izbor naslovne i profilne slike na kompresovano cuvanje
  const covEl = document.getElementById("nkFbCover");
  const avaEl = document.getElementById("nkFbAva");
  if (covEl) {
    covEl.onclick = () => {
      const inp = document.createElement("input");
      inp.type = "file"; inp.accept = "image/*";
      inp.onchange = e => { if (e.target.files?.[0]) compressAndSaveImg(e.target.files[0], "nk_fb_cover_", covEl); };
      inp.click();
    };
  }
  if (avaEl) {
    avaEl.onclick = () => {
      const inp = document.createElement("input");
      inp.type = "file"; inp.accept = "image/*";
      inp.onchange = e => { if (e.target.files?.[0]) compressAndSaveImg(e.target.files[0], "nk_fb_ava_", avaEl); };
      inp.click();
    };
  }

  // Klik na bilo kog igraca za stolom otvara njegov Kiss Kiss profil prozor
  const playerCardCss = document.createElement("style");
  playerCardCss.textContent = `
    #kkPlayerPopup {
      position: fixed; inset: 0; z-index: 6000;
      background: rgba(8, 5, 18, 0.78);
      display: none; align-items: center; justify-content: center;
    }
    #kkPlayerPopup.open { display: flex; }
    .kk-pp-box {
      width: 290px; background: linear-gradient(180deg, #241342, #120924);
      border: 2px solid #f5b942; border-radius: 20px; padding: 18px;
      text-align: center; color: #fff; box-shadow: 0 12px 35px rgba(0,0,0,0.85);
    }
    .kk-pp-ava {
      width: 84px; height: 84px; margin: 0 auto 10px; border-radius: 18px;
      border: 2.5px solid #f5b942; background: #1e1035; background-size: cover;
      background-position: center; display: flex; align-items: center; justify-content: center; font-size: 36px;
    }
    .kk-pp-name { font-size: 18px; font-weight: 800; color: #ffd166; margin-bottom: 4px; }
    .kk-pp-role { font-size: 12px; color: #c4b5fd; margin-bottom: 14px; }
    .kk-pp-btns { display: flex; flex-direction: column; gap: 8px; }
    .kk-pp-btn {
      padding: 10px; border-radius: 12px; border: none; font-size: 13px; font-weight: 700; cursor: pointer; color: #fff;
    }
  `;
  document.head.appendChild(playerCardCss);

  const pPopup = document.createElement("div");
  pPopup.id = "kkPlayerPopup";
  pPopup.innerHTML = `
    <div class="kk-pp-box">
      <div id="kkPpAva" class="kk-pp-ava">👑</div>
      <div id="kkPpName" class="kk-pp-name">Igrač</div>
      <div id="kkPpRole" class="kk-pp-role">Član kluba</div>
      <div class="kk-pp-btns">
        <button id="kkPpGift" class="kk-pp-btn" style="background:linear-gradient(90deg,#e11d48,#f59e0b);">🎁 Pošalji poklon</button>
        <button id="kkPpClose" class="kk-pp-btn" style="background:rgba(255,255,255,0.14);">Zatvori</button>
      </div>
    </div>
  `;
  document.body.appendChild(pPopup);
  document.getElementById("kkPpClose").onclick = () => pPopup.classList.remove("open");
  document.getElementById("kkPpGift").onclick = () => {
    pPopup.classList.remove("open");
    document.getElementById("btnShop")?.click();
  };

  document.addEventListener("pointerdown", e => {
    const seat = e.target.closest("#seatsContainer .seat");
    if (!seat) return;
    const rawTxt = (seat.textContent || "").replace(/\+/g, "").trim();
    if (!rawTxt) return; // Prazno mesto (+) ne otvara profil
    const lines = rawTxt.split("\n").map(s => s.trim()).filter(Boolean);
    const pName = lines[0] || "Igrač";
    const pRole = lines[1] || "Igrač za stolom";

    document.getElementById("kkPpName").textContent = pName;
    document.getElementById("kkPpRole").textContent = pRole;
    const ppAva = document.getElementById("kkPpAva");
    const img = seat.querySelector("img");
    const box = seat.querySelector(".seat-avatar-box, .avatar-box");
    if (img && img.src) { ppAva.style.backgroundImage = `url("${img.src}")`; ppAva.textContent = ""; }
    else if (box && box.style.backgroundImage) { ppAva.style.backgroundImage = box.style.backgroundImage; ppAva.textContent = ""; }
    else { ppAva.style.backgroundImage = ""; ppAva.textContent = seat.querySelector(".seat-avatar-box, .avatar-box")?.textContent?.trim() || "👤"; }

    pPopup.classList.add("open");
  }, true);
  // === NEUNISTIVO CUVANJE SLIKA (INDEXEDDB) + DIREKTAN DODIR NA IGRACA ===
  function saveImgDB(key, dataUrl) {
    try { localStorage.setItem(key, dataUrl); } catch (e) {}
    const req = indexedDB.open("NeonKissPhotosDB", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("pics");
    req.onsuccess = () => {
      const tx = req.result.transaction("pics", "readwrite");
      tx.objectStore("pics").put(dataUrl, key);
    };
  }
  function loadImgDB(key, cb) {
    const ls = localStorage.getItem(key);
    if (ls) cb(ls);
    const req = indexedDB.open("NeonKissPhotosDB", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("pics");
    req.onsuccess = () => {
      const tx = req.result.transaction("pics", "readonly");
      const getReq = tx.objectStore("pics").get(key);
      getReq.onsuccess = () => { if (getReq.result) cb(getReq.result); };
    };
  }

  // Ucitaj slike iz baze cim se stranica otvori i svake sekunde dok se ne prikazu
  setInterval(() => {
    const cov = document.getElementById("nkFbCover");
    const ava = document.getElementById("nkFbAva");
    if (cov && !cov.dataset.loadedDb) {
      loadImgDB("nk_cover_perm", url => { cov.style.backgroundImage = `url("${url}")`; cov.dataset.loadedDb = "1"; });
    }
    if (ava && !ava.dataset.loadedDb) {
      loadImgDB("nk_ava_perm", url => { ava.style.backgroundImage = `url("${url}")`; ava.dataset.loadedDb = "1"; });
    }
  }, 800);

  // Zameni klikove za izbor naslovne i profilne da upisuju u IndexedDB
  const cBox = document.getElementById("nkFbCover");
  const aBox = document.getElementById("nkFbAva");
  if (cBox) cBox.onclick = () => {
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*";
    i.onchange = e => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        const im = new Image();
        im.onload = () => {
          const cv = document.createElement("canvas");
          const sc = im.width > 640 ? 640 / im.width : 1;
          cv.width = im.width * sc; cv.height = im.height * sc;
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
          const d = cv.toDataURL("image/jpeg", 0.78);
          saveImgDB("nk_cover_perm", d);
          cBox.style.backgroundImage = `url("${d}")`;
        };
        im.src = ev.target.result;
      };
      r.readAsDataURL(f);
    };
    i.click();
  };
  if (aBox) aBox.onclick = () => {
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*";
    i.onchange = e => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        const im = new Image();
        im.onload = () => {
          const cv = document.createElement("canvas");
          const sc = im.width > 400 ? 400 / im.width : 1;
          cv.width = im.width * sc; cv.height = im.height * sc;
          cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
          const d = cv.toDataURL("image/jpeg", 0.8);
          saveImgDB("nk_ava_perm", d);
          aBox.style.backgroundImage = `url("${d}")`;
        };
        im.src = ev.target.result;
      };
      r.readAsDataURL(f);
    };
    i.click();
  };

  // Geometrijska provera dodira na bilo koju stolicu u sobi (radi 100% bez obzira na slojeve)
  document.addEventListener("click", e => {
    const lobby = document.getElementById("nkFbLobby");
    if (lobby && !lobby.classList.contains("hidden")) return;
    if (e.target.closest("header, #kkBottomDock, #kkFloatingFeed, #kkPlayerPopup, .modal")) return;

    const x = e.clientX, y = e.clientY;
    document.querySelectorAll("#seatsContainer .seat").forEach(seat => {
      const rect = seat.getBoundingClientRect();
      if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
        const cleanName = (seat.textContent || "").replace(/[+👑💎]/g, "").trim();
        if (!cleanName) return;
        const pop = document.getElementById("kkPlayerPopup");
        if (pop) {
          document.getElementById("kkPpName").textContent = cleanName;
          const ppAva = document.getElementById("kkPpAva");
          const img = seat.querySelector("img");
          if (img && img.src) { ppAva.style.backgroundImage = `url("${img.src}")`; ppAva.textContent = ""; }
          else { ppAva.style.backgroundImage = ""; ppAva.textContent = "👑"; }
          pop.classList.add("open");
        }
      }
    });
  }, true);
  // === DODIR NA IGRACA (TOUCH + CLICK) I VIDLJIVI TAJMERI NA TELEFONU ===
  const mobileFixCss = document.createElement("style");
  mobileFixCss.textContent = `
    @media (max-width: 600px) {
      #kkPillHearts, #kkPillVip, #kkPillResults {
        padding: 2px 4px !important;
        line-height: 1.05 !important;
      }
      #kkPillHearts span:first-child,
      #kkPillVip span:first-child {
        font-size: 10px !important;
      }
      .kk-sub-timer, .kk-red-badge {
        display: block !important;
        font-size: 8.5px !important;
        line-height: 1.05 !important;
        padding: 1px 4px !important;
        margin-top: 1px !important;
      }
    }
  `;
  document.head.appendChild(mobileFixCss);

  function handleSeatTouchOrClick(clientX, clientY) {
    const lobby = document.getElementById("nkFbLobby");
    if (lobby && !lobby.classList.contains("hidden")) return;
    const pop = document.getElementById("kkPlayerPopup");
    if (!pop || pop.classList.contains("open")) return;

    document.querySelectorAll("#seatsContainer .seat").forEach(seat => {
      const rect = seat.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
        const raw = (seat.innerText || seat.textContent || "").replace(/[+👑💎]/g, "").trim();
        if (!raw) return;
        const lines = raw.split("\n").map(s => s.trim()).filter(Boolean);
        document.getElementById("kkPpName").textContent = lines[0] || "Igrač";
        document.getElementById("kkPpRole").textContent = lines[1] || "Član kluba";

        const ppAva = document.getElementById("kkPpAva");
        const img = seat.querySelector("img");
        const box = seat.querySelector(".seat-avatar-box, .avatar-box");
        if (img && img.src) { ppAva.style.backgroundImage = `url("${img.src}")`; ppAva.textContent = ""; }
        else if (box && box.style.backgroundImage) { ppAva.style.backgroundImage = box.style.backgroundImage; ppAva.textContent = ""; }
        else { ppAva.style.backgroundImage = ""; ppAva.textContent = box?.innerText?.trim() || "👑"; }

        pop.classList.add("open");
      }
    });
  }

  document.addEventListener("touchend", e => {
    if (e.target.closest("header, #kkBottomDock, #kkFloatingFeed, #kkPlayerPopup, .modal")) return;
    const t = e.changedTouches?.[0];
    if (t) handleSeatTouchOrClick(t.clientX, t.clientY);
  }, { passive: true });
  // === TACNO POVEZIVANJE SA GAME.JS (PROFIL IGRACA + POENI + TRAJNE SLIKE) ===
  const exactGameFixCss = document.createElement("style");
  exactGameFixCss.textContent = `
    #kkPlayerPopup { display: none !important; }
    #seatsContainer {
      pointer-events: auto !important;
      z-index: 40 !important;
    }
    #seatsContainer .seat {
      pointer-events: auto !important;
      cursor: pointer !important;
      z-index: 45 !important;
    }
    #seatsContainer .seat .avatar-ring {
      width: 66px !important;
      height: 66px !important;
      border-radius: 14px !important;
      border: 2.5px solid #f5b942 !important;
      background: rgba(22, 14, 38, 0.82) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      font-size: 32px !important;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.7) !important;
    }
    #seatsContainer .seat .seat-name {
      font-size: 11px !important;
      font-weight: 800 !important;
      color: #fff !important;
      text-shadow: 0 1px 4px #000 !important;
      margin-top: 2px !important;
      white-space: nowrap !important;
    }
    #seatsContainer .seat .seat-rank {
      font-size: 9.5px !important;
      font-weight: 700 !important;
      color: #fde047 !important;
      text-shadow: 0 1px 4px #000 !important;
    }
  `;
  document.head.appendChild(exactGameFixCss);

  

  // Sinhronizuje prave poene (#userPoints iz game.js) i stalno cuva slike u lobiju
  setInterval(() => {
    const pts = document.getElementById("userPoints")?.textContent?.trim();
    if (pts) {
      const vk = document.getElementById("kkValKisses");
      const fk = document.getElementById("nkFbHearts");
      if (vk) vk.textContent = pts;
      if (fk) fk.textContent = pts;
    }

    const cov = document.getElementById("nkFbCover");
    const ava = document.getElementById("nkFbAva");
    const savedC = localStorage.getItem("nk_cover_perm") || localStorage.getItem("nk_fb_cover_last");
    const savedA = localStorage.getItem("nk_ava_perm") || localStorage.getItem("nk_fb_ava_last");
    if (cov && savedC && !cov.style.backgroundImage.includes("data:")) {
      cov.style.backgroundImage = `url("${savedC}")`;
    }
    if (ava && savedA && !ava.style.backgroundImage.includes("data:")) {
      ava.style.backgroundImage = `url("${savedA}")`;
    }
  }, 500);
  // === TRENUTNO OTVARANJE PROFILA NA DODIR (0ms) + RADI NEOGRAICENO PUTA ===
  let lastSeatTap = 0;
  document.addEventListener("pointerup", e => {
    const seat = e.target.closest("#seatsContainer .seat");
    if (!seat) return;
    const now = Date.now();
    if (now - lastSeatTap < 350) return; // Sprecava dupli okidac (pointerup + click)
    lastSeatTap = now;

    e.preventDefault();
    e.stopImmediatePropagation();

    const allSeats = Array.from(document.querySelectorAll("#seatsContainer .seat"));
    const idx = allSeats.indexOf(seat);
    if (idx >= 0 && typeof players !== "undefined" && players[idx] && typeof openPlayerProfile === "function") {
            // Ocisti i otvori iskljucivo profileModal
      const pm = document.getElementById("profileModal");
      if (pm) {
        pm.classList.remove("hidden");
        pm.style.display = "flex";
      }
      openPlayerProfile(players[idx]);

    }
  }, true);

  })();

// === PAMETNI PROZOR ZA POKLONE (1x DO 100x) I LETENJE ===
(function initSmartGiftModal() {
  const GIFT_DB = (typeof DB_URL !== "undefined" && DB_URL) ? DB_URL : "https://neon-kiss-club-2-default-rtdb.firebaseio.com/";

  const style = document.createElement("style");
  style.textContent = `
    #giftTray, .gift-tray { display: none !important; visibility: hidden !important; pointer-events: none !important; }
    #kkGiftModal {
      display: none; position: fixed; bottom: 64px; left: 12px; right: 12px;
      max-width: 420px; margin: 0 auto; background: rgba(22, 13, 28, 0.97);
      backdrop-filter: blur(12px); border: 1.5px solid #f5b942; border-radius: 16px;
      padding: 12px; box-shadow: 0 -6px 25px rgba(0, 0, 0, 0.85); z-index: 999999; color: #fff;
    }
    #kkGiftModal.active { display: block !important; }
    .kk-gift-header { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 8px; padding-bottom: 6px; border-bottom: 1px solid rgba(235, 178, 92, 0.25); }
    .kk-gift-title { font-weight: 800; font-size: 13px; color: #f5c16c; }
    .kk-gift-prof-btn { background: rgba(255, 255, 255, 0.12); color: #fff; border: 1px solid #f5b942; border-radius: 8px; padding: 4px 10px; font-size: 11px; font-weight: 700; cursor: pointer; }
    .kk-qty-btns { display: flex; gap: 4px; margin-bottom: 10px; }
    .kk-qty-btn { flex: 1; background: rgba(255, 255, 255, 0.08); color: #fff; border: 1px solid rgba(235, 178, 92, 0.4); border-radius: 8px; padding: 5px 2px; font-size: 11px; font-weight: 800; cursor: pointer; text-align: center; }
    .kk-qty-btn.active { background: linear-gradient(180deg, #ffe8b3 0%, #f5b942 100%); color: #2b1804; border-color: #fff; }
    .kk-gift-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; max-height: 230px; overflow-y: auto; }
    .kk-gift-item { background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(235, 178, 92, 0.3); border-radius: 12px; padding: 8px 4px; text-align: center; cursor: pointer; user-select: none; }
    .kk-gift-icon { font-size: 24px; display: block; margin-bottom: 3px; }
    .kk-gift-name { font-size: 11px; font-weight: 700; color: #f1f5f9; display: block; }
    .kk-gift-cost { font-size: 10px; font-weight: 800; color: #ffd700; display: block; margin-top: 2px; }
  `;
  document.head.appendChild(style);

  const luxuryGifts = [
    { id: "g1", name: "Poljubac", icon: "💋", cost: 20, leaguePts: 0 },
    { id: "g2", name: "Šampanjac", icon: "🍾", cost: 20, leaguePts: 0 },
    { id: "g3", name: "Dijamant", icon: "💎", cost: 20, leaguePts: 0 },
    { id: "g4", name: "VIP Kruna", icon: "👑", cost: 20, leaguePts: 0 },
    { id: "g5", name: "Auto", icon: "🏎️", cost: 20, leaguePts: 0 },
    { id: "g6", name: "Jahta", icon: "🛥️", cost: 20, leaguePts: 0 },
    { id: "g7", name: "Avion", icon: "🛩️", cost: 20, leaguePts: 0 },
    { id: "g8", name: "Vatromet", icon: "🎆", cost: 20, leaguePts: 0 }
  ];

  let giftMode = "ALL";
  let targetPlayer = null;
  let selectedQty = 1;

  function flyGiftBurst(fromName, toName, iconHtml, qty) {
    function getSeatPos(name) {
      let rect = null;
      document.querySelectorAll("#seatsContainer .seat").forEach(seat => {
        if ((seat.textContent || "").includes(name)) rect = seat.getBoundingClientRect();
      });
      return (rect && rect.width > 0)
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    }
    const start = getSeatPos(fromName);
    const end = getSeatPos(toName);
    const visualCount = Math.min(25, Math.max(1, Number(qty) || 1));

    for (let i = 0; i < visualCount; i++) {
      setTimeout(() => {
        const flyer = document.createElement("div");
        flyer.innerHTML = iconHtml;
        const spreadX = (Math.random() - 0.5) * 34;
        const spreadY = (Math.random() - 0.5) * 34;
        flyer.style.cssText = `
          position: fixed; left: ${start.x}px; top: ${start.y}px;
          transform: translate(-50%, -50%) scale(0.7); font-size: 44px;
          z-index: 9999999; pointer-events: none;
          filter: drop-shadow(0 0 18px rgba(255, 215, 0, 0.9));
          transition: left 1.05s cubic-bezier(0.22, 1, 0.36, 1), top 1.05s cubic-bezier(0.22, 1, 0.36, 1), transform 1.05s ease-out, opacity 0.45s ease-in;
        `;
        document.body.appendChild(flyer);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            flyer.style.left = `${end.x + spreadX}px`;
            flyer.style.top = `${end.y + spreadY}px`;
            flyer.style.transform = "translate(-50%, -50%) scale(1.4)";
          });
        });
        setTimeout(() => { flyer.style.transform = "translate(-50%, -50%) scale(1.7)"; flyer.style.opacity = "0"; }, 1100);
        setTimeout(() => flyer.remove(), 1600);
      }, i * 75);
    }
  }
  function getOtherTablePlayers() {
    if (typeof players === "undefined" || !Array.isArray(players)) return [];
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "";
    return players.filter(p => p && p.id !== "me" && p.name && p.name !== myName);
  }

  const modal = document.createElement("div");
  modal.id = "kkGiftModal";
  modal.innerHTML = `
    <div class="kk-gift-header">
      <span class="kk-gift-title" id="kkGiftTitle">🎁 Poklon</span>
      <button class="kk-gift-prof-btn" id="kkGiftOpenProfileBtn" style="display:none;">👤 Profil</button>
    </div>
    <div class="kk-qty-btns">
      <button class="kk-qty-btn active" data-qty="1">1x</button>
      <button class="kk-qty-btn" data-qty="5">5x</button>
      <button class="kk-qty-btn" data-qty="10">10x</button>
      <button class="kk-qty-btn" data-qty="25">25x</button>
      <button class="kk-qty-btn" data-qty="50">50x</button>
      <button class="kk-qty-btn" data-qty="100">100x</button>
    </div>
    <div class="kk-gift-grid" id="kkGiftGrid"></div>
  `;
  document.body.appendChild(modal);

  modal.querySelectorAll(".kk-qty-btn").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      modal.querySelectorAll(".kk-qty-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedQty = Number(btn.dataset.qty) || 1;
      renderGiftGrid();
    };
  });

  document.getElementById("kkGiftOpenProfileBtn").onclick = (e) => {
    e.stopPropagation();
    modal.classList.remove("active");
    if (targetPlayer && typeof openPlayerProfile === "function") {
      const pm = document.getElementById("profileModal");
      if (pm) { pm.classList.remove("hidden"); pm.style.display = "flex"; }
      openPlayerProfile(targetPlayer);
    }
  };

  function renderGiftGrid() {
    const grid = document.getElementById("kkGiftGrid");
    const titleEl = document.getElementById("kkGiftTitle");
    const profBtn = document.getElementById("kkGiftOpenProfileBtn");
    grid.innerHTML = "";

    const others = getOtherTablePlayers();
    const targetCount = giftMode === "ALL" ? others.length : 1;

    if (giftMode === "SINGLE" && targetPlayer) {
      titleEl.textContent = `🎁 Poklon za: ${targetPlayer.name}`;
      profBtn.style.display = "inline-block";
    } else {
      titleEl.textContent = `🎁 Pošalji SVIMA za stolom (${others.length})`;
      profBtn.style.display = "none";
    }

    luxuryGifts.forEach(g => {
      const totalCost = g.cost * selectedQty * Math.max(1, targetCount);
      const card = document.createElement("div");
      card.className = "kk-gift-item";
      card.innerHTML = `
        <span class="kk-gift-icon">${g.icon}</span>
        <span class="kk-gift-name">${g.name} (${selectedQty}x)</span>
        <span class="kk-gift-cost">🪙 ${totalCost}</span>
      `;

      card.onclick = (e) => {
        e.stopPropagation();
        const recipients = (giftMode === "SINGLE" && targetPlayer) ? [targetPlayer] : getOtherTablePlayers();

        if (recipients.length === 0) {
          alert("Nema drugih igrača za stolom!");
          modal.classList.remove("active");
          return;
        }

        const totalRequired = g.cost * selectedQty * recipients.length;
        if (typeof currentUser !== "undefined" && currentUser && currentUser.coins !== Infinity) {
          if ((Number(currentUser.coins) || 0) < totalRequired) {
            alert(`Nemate dovoljno novčića! Potrebno je ${totalRequired} 🪙.`);
            modal.classList.remove("active");
            const shopBtn = document.getElementById("btnShop");
            if (shopBtn) shopBtn.click();
            return;
          }
        }

        const senderName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";

        recipients.forEach((rec, idx) => {
          setTimeout(() => window.flyGiftBurst(senderName, rec.name, g.icon, selectedQty), idx * 150);
          window.selectedTargetPlayer = rec;
          if (typeof selectedTargetPlayer !== "undefined") selectedTargetPlayer = rec;

          if (typeof sendGift === "function") {
            sendGift({
              ...g,
              name: selectedQty > 1 ? `${g.name} (${selectedQty}x)` : g.name,
              cost: g.cost * selectedQty,
              leaguePts: (g.leaguePts || 0) * selectedQty
            });
          }
        });

        fetch(`${GIFT_DB}/flyingGifts.json`, {
          method: "POST",
          body: JSON.stringify({
            from: senderName,
            to: giftMode === "ALL" ? "ALL" : recipients[0].name,
            icon: g.icon,
            qty: selectedQty,
            ts: Date.now()
          })
        }).catch(() => {});

        modal.classList.remove("active");
      };

      grid.appendChild(card);
    });
  }

  document.addEventListener("pointerdown", (e) => {
    if (modal.contains(e.target)) return;

    const seat = e.target.closest("#seatsContainer .seat");
    if (seat) {
      const allSeats = Array.from(document.querySelectorAll("#seatsContainer .seat"));
      const idx = allSeats.indexOf(seat);
      if (idx >= 0 && typeof players !== "undefined" && players[idx]) {
        const clickedPlayer = players[idx];
        const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "";
        if (clickedPlayer.id !== "me" && clickedPlayer.name !== myName) {
          e.preventDefault();
          e.stopImmediatePropagation();
          const emojiPicker = document.getElementById("kkEmojiPicker");
          if (emojiPicker) emojiPicker.classList.remove("active");
          giftMode = "SINGLE";
          targetPlayer = clickedPlayer;
          renderGiftGrid();
          modal.classList.add("active");
          return;
        }
      }
    }

    const btn = e.target.closest("button, div, span");
    const txt = btn ? (btn.textContent || "").trim() : "";
    const isGiftBtn = btn && (
      btn.id === "kkDockGift" ||
      btn.id === "btnOpenGiftMenu" ||
      (btn.children.length === 0 && txt === "🎁") ||
      txt.includes("Pošalji poklon")
    );

    if (isGiftBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const emojiPicker = document.getElementById("kkEmojiPicker");
      if (emojiPicker) emojiPicker.classList.remove("active");
      giftMode = "ALL";
      targetPlayer = null;
      renderGiftGrid();
      modal.classList.toggle("active");
      return;
    }

    modal.classList.remove("active");
  }, true);

  let lastTs = Date.now();
  setInterval(async () => {
    try {
      const res = await fetch(`${GIFT_DB}/flyingGifts.json?orderBy="$key"&limitToLast=1`);
      const data = await res.json();
      if (!data) return;
      const key = Object.keys(data)[0];
      const item = data[key];
      if (item && item.ts > lastTs) {
        lastTs = item.ts;
        const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "";
        if (item.from !== myName) {
          const q = item.qty || 1;
          if (item.to === "ALL") {
            const allTargets = (typeof players !== "undefined" && Array.isArray(players))
              ? players.filter(p => p && p.name && p.name !== item.from)
              : [];
            allTargets.forEach((p, idx) => {
              setTimeout(() => window.flyGiftBurst(item.from, p.name, item.icon, q), idx * 150);
            });
          } else {
            window.flyGiftBurst(item.from, item.to, item.icon, q);
          }
        }
      }
    } catch (e) {}
  }, 1200);
})();
// === KOMPLETAN KISS KISS CET, STABILNE SLIKE BEZ TREPTANJA I 3D BEDZEVI ===
(function initKissKissChatAndStableSeats() {
  const DB = (typeof DB_URL !== "undefined" && DB_URL) ? DB_URL : "https://neon-kiss-club-2-default-rtdb.firebaseio.com";
  const MODERATORS = [];

  window.getPlayerBadgeInfo = function(playerName, playerObj) {
    const clean = (playerName || "").replace(/👑/g, "").trim();
    if (!clean) return { src: "badges/rank1(Novice).jpg", type: "rank", title: "Novajlija" };

    if (clean.toUpperCase().includes("BOSS")) {
      return { src: "badges/boss(Tvoj carski BOSS grb).jpg", type: "boss", title: "BOSS" };
    }
    if (MODERATORS.some(m => m.toLowerCase() === clean.toLowerCase())) {
      return { src: "badges/mod (Moderator).jpg", type: "mod", title: "Moderator" };
    }

    let kisses = 0, extraPts = 0, explicitRankId = 0;
    if (playerObj) {
      kisses = Number(playerObj.kisses || 0);
      extraPts = Number(playerObj.xp || playerObj.leaguePts || playerObj.score || playerObj.points || 0);
      explicitRankId = Number(playerObj.rankId || 0);
    }
    if (!kisses && !extraPts && typeof currentUser !== "undefined" && currentUser && currentUser.name === clean) {
      kisses = Number(currentUser.kisses || 0);
      extraPts = Number(currentUser.xp || currentUser.leaguePts || currentUser.score || currentUser.points || 0);
      explicitRankId = Number(currentUser.rankId || 0);
    }

    const totalPoints = (kisses * 10) + extraPts;
    if (typeof RANKS !== "undefined" && Array.isArray(RANKS)) {
      let bestRank = RANKS[0];
      RANKS.forEach(r => {
        if (r.id === 15 || r.id === 99) return;
        if (totalPoints >= r.minPoints || (explicitRankId && r.id === explicitRankId)) {
          if (!bestRank || r.minPoints >= bestRank.minPoints) bestRank = r;
        }
      });
      if (bestRank && bestRank.badgeImg) {
        return { src: bestRank.badgeImg, type: (bestRank.id >= 5 && bestRank.id <= 14) ? "vip" : "rank", title: bestRank.srM };
      }
    }
    return { src: "badges/rank1(Novice).jpg", type: "rank", title: "Novajlija" };
  };

  window.findRealSeatElement = function(playerName) {
    if (!playerName) return null;
    const cleanName = playerName.replace(/👑/g, "").trim();
    let bestEl = null;
    document.querySelectorAll("div").forEach(el => {
      if (bestEl) return;
      if (el.closest("#kkKissChatBox, #kkFloatingFeed, #kkGiftModal, #profileModal, #kkFbLobby")) return;
      if (el.offsetWidth >= 45 && el.offsetWidth <= 170 && el.offsetHeight >= 45 && el.offsetHeight <= 190) {
        if ((el.textContent || "").includes(cleanName)) bestEl = el;
      }
    });
    return bestEl;
  };

  window.flyGiftBurst = function(fromName, toName, iconHtml, qty) {
    const sEl = window.findRealSeatElement(fromName);
    const eEl = window.findRealSeatElement(toName);
    const sR = sEl ? sEl.getBoundingClientRect() : null;
    const eR = eEl ? eEl.getBoundingClientRect() : null;
    const start = (sR && sR.width > 0) ? { x: sR.left + sR.width / 2, y: sR.top + sR.height / 2 } : { x: window.innerWidth / 2, y: window.innerHeight - 120 };
    const end = (eR && eR.width > 0) ? { x: eR.left + eR.width / 2, y: eR.top + eR.height / 2 } : { x: window.innerWidth / 2, y: 180 };
    const count = Math.min(25, Math.max(1, Number(qty) || 1));

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const flyer = document.createElement("div");
        flyer.textContent = iconHtml;
        const sx = (Math.random() - 0.5) * 30, sy = (Math.random() - 0.5) * 30;
        flyer.style.cssText = `position:fixed;left:${start.x}px;top:${start.y}px;transform:translate(-50%,-50%) scale(0.75);font-size:44px;z-index:9999999;pointer-events:none;filter:drop-shadow(0 0 18px rgba(255,215,0,0.95));transition:left 1.1s cubic-bezier(0.22,1,0.36,1),top 1.1s cubic-bezier(0.22,1,0.36,1),transform 1.1s ease-out,opacity 0.45s ease-in;`;
        document.body.appendChild(flyer);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          flyer.style.left = `${end.x + sx}px`;
          flyer.style.top = `${end.y + sy}px`;
          flyer.style.transform = "translate(-50%,-50%) scale(1.45)";
        }));
        setTimeout(() => { flyer.style.transform = "translate(-50%,-50%) scale(1.75)"; flyer.style.opacity = "0"; }, 1150);
        setTimeout(() => flyer.remove(), 1650);
      }, i * 80);
    }
  };
  const style = document.createElement("style");
  style.textContent = `
    #kkFloatingFeed, .kk-chat-feed { display: none !important; }
    #kkKissChatBox { position: fixed; bottom: 58px; left: 8px; right: 8px; max-width: 460px; margin: 0 auto; z-index: 9000; display: flex; flex-direction: column; }
    .kk-kc-top-bar { display: flex; justify-content: flex-end; margin-bottom: 4px; }
    .kk-kc-toggle { background: rgba(25,14,24,0.88); color: #fff; border: 1px solid rgba(235,178,92,0.6); border-radius: 8px; width: 32px; height: 24px; font-weight: 900; cursor: pointer; }
    .kk-kc-list { max-height: 185px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; scrollbar-width: none; }
    .kk-kc-list::-webkit-scrollbar { display: none; }
    #kkKissChatBox.minimized .kk-kc-list { max-height: 46px; overflow: hidden; }
    .kk-kc-row { display: flex; align-items: flex-start; gap: 8px; }
    .kk-kc-ava { width: 42px; height: 42px; border-radius: 10px; object-fit: cover; flex-shrink: 0; border: 1.5px solid #d4af37; background: #1e1024; }
    .kk-kc-card { flex: 1; background: linear-gradient(135deg, rgba(46,22,36,0.92), rgba(24,13,22,0.94)); border: 1px solid rgba(226,176,94,0.75); border-radius: 12px; padding: 6px 10px; min-width: 0; }
    .kk-kc-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 3px; }
    .kk-kc-user { display: flex; align-items: center; gap: 5px; font-weight: 800; font-size: 13px; color: #f6c467; }
    .kk-kc-badge { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; border: 1px solid #ffd700; }
    .kk-kc-body { display: flex; align-items: flex-end; justify-content: space-between; gap: 8px; }
    .kk-kc-text { color: #fff; font-size: 13.5px; line-height: 1.3; word-break: break-word; flex: 1; }
    .kk-kc-time { color: rgba(255,255,255,0.55); font-size: 11px; flex-shrink: 0; }
    .kk-kc-del { background: none; border: none; color: #ff6b6b; font-size: 13px; cursor: pointer; }
    .kk-stable-seat-badge { position: absolute; bottom: -13px; left: 50%; transform: translateX(-50%); width: 28px; height: 28px; object-fit: cover; border-radius: 50%; border: 1.5px solid #ffd700; pointer-events: none; z-index: 99; }
    .kk-stable-seat-badge.is-boss { width: 34px; height: 34px; bottom: -15px; border-width: 2px; }
  `;
  document.head.appendChild(style);

  const chatBox = document.createElement("div");
  chatBox.id = "kkKissChatBox";
  const topBar = document.createElement("div");
  topBar.className = "kk-kc-top-bar";
  const toggleBtn = document.createElement("button");
  toggleBtn.className = "kk-kc-toggle";
  toggleBtn.textContent = "⌄";
  topBar.appendChild(toggleBtn);
  const listEl = document.createElement("div");
  listEl.className = "kk-kc-list";
  listEl.id = "kkKcList";
  chatBox.appendChild(topBar);
  chatBox.appendChild(listEl);
  document.body.appendChild(chatBox);

  toggleBtn.onclick = () => {
    chatBox.classList.toggle("minimized");
    toggleBtn.textContent = chatBox.classList.contains("minimized") ? "⌃" : "⌄";
    listEl.scrollTop = listEl.scrollHeight;
  };
  let cachedAvatars = {};
  async function refreshAvatars() {
    try {
      const r = await fetch(`${DB}/activeAvatars.json`);
      const d = await r.json();
      if (d && typeof d === "object") cachedAvatars = d;
    } catch (e) {}
  }
  refreshAvatars();
  setInterval(refreshAvatars, 25000);

  function getAvatarFor(name) {
    const clean = (name || "").replace(/👑/g, "").trim();
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    if (clean === myName || clean.toUpperCase() === "BOSS") {
      const local = localStorage.getItem("nk_fb_ava_" + clean) || localStorage.getItem("nk_fb_ava_BOSS") || localStorage.getItem("nkc_my_saved_photo");
      if (local) return local;
    }
    return cachedAvatars[clean] || localStorage.getItem("nk_fb_ava_" + clean) || "badges/boss(Tvoj carski BOSS grb).jpg";
  }

  function formatTime(ts) {
    const d = ts ? new Date(ts) : new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  const renderedMsgIds = new Set();
  function appendChatMessage(id, msg) {
    if (!msg || !msg.text || renderedMsgIds.has(id)) return;
    renderedMsgIds.add(id);

    const sender = (msg.sender || msg.name || "Gost").replace(/👑/g, "").trim();
    const pList = (typeof players !== "undefined" && Array.isArray(players)) ? players : [];
    const pObj = pList.find(x => x && x.name === sender);
    const badge = window.getPlayerBadgeInfo(sender, pObj);
    const avaUrl = msg.avatar || getAvatarFor(sender);
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    const canDel = (myName.toUpperCase() === "BOSS") || MODERATORS.includes(myName);

    const row = document.createElement("div");
    row.className = "kk-kc-row";

    const ava = document.createElement("img");
    ava.className = "kk-kc-ava";
    ava.src = avaUrl;
    ava.onerror = () => { ava.src = "badges/rank1(Novice).jpg"; };

    const card = document.createElement("div");
    card.className = "kk-kc-card";

    const head = document.createElement("div");
    head.className = "kk-kc-head";

    const userWrap = document.createElement("div");
    userWrap.className = "kk-kc-user";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = sender;
    const badgeImg = document.createElement("img");
    badgeImg.className = "kk-kc-badge";
    badgeImg.src = badge.src;
    userWrap.appendChild(nameSpan);
    userWrap.appendChild(badgeImg);
    head.appendChild(userWrap);

    if (canDel) {
      const delBtn = document.createElement("button");
      delBtn.className = "kk-kc-del";
      delBtn.textContent = "✕";
      delBtn.onclick = () => {
        row.remove();
        fetch(`${DB}/roomChat/${id}.json`, { method: "DELETE" }).catch(() => {});
      };
      head.appendChild(delBtn);
    }

    const body = document.createElement("div");
    body.className = "kk-kc-body";
    const textDiv = document.createElement("div");
    textDiv.className = "kk-kc-text";
    textDiv.textContent = msg.text;
    const timeSpan = document.createElement("span");
    timeSpan.className = "kk-kc-time";
    timeSpan.textContent = formatTime(msg.ts);

    body.appendChild(textDiv);
    body.appendChild(timeSpan);
    card.appendChild(head);
    card.appendChild(body);
    row.appendChild(ava);
    row.appendChild(card);

    listEl.appendChild(row);
    while (listEl.children.length > 35) listEl.removeChild(listEl.firstChild);
    listEl.scrollTop = listEl.scrollHeight;
  }
  window.sendKissKissChat = function(rawText) {
    const txt = (rawText || "").trim();
    if (!txt) return;
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    const payload = { sender: myName, text: txt, avatar: getAvatarFor(myName), ts: Date.now() };
    appendChatMessage("loc_" + Date.now() + "_" + Math.random(), payload);

    fetch(`${DB}/roomChat.json`, {
      method: "POST",
      body: JSON.stringify(payload)
    }).catch(() => {});
  };

  setInterval(() => {
    const input = document.querySelector("#chatInput, input[placeholder*='Poruka'], input[placeholder*='poruku']");
    if (input && !input.dataset.kkBound) {
      input.dataset.kkBound = "1";
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopImmediatePropagation();
          const val = input.value;
          input.value = "";
          window.sendKissKissChat(val);
        }
      }, true);
    }
  }, 1500);

  setInterval(async () => {
    try {
      const r = await fetch(`${DB}/roomChat.json?orderBy="$key"&limitToLast=10`);
      const d = await r.json();
      if (!d || typeof d !== "object") return;
      Object.keys(d).forEach(k => appendChatMessage(k, d[k]));
    } catch (e) {}
  }, 3500);

  setInterval(() => {
    const gm = document.getElementById("kkGiftModal");
    const pm = document.getElementById("profileModal");
    if (gm && gm.classList.contains("active") && pm) {
      pm.classList.add("hidden");
      pm.style.display = "none";
    }

    const list = (typeof players !== "undefined" && Array.isArray(players)) ? players : [];
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    const allPlayers = list.some(p => p && p.name === myName) ? list : [...list, { name: myName }];

    allPlayers.forEach(p => {
      if (!p || !p.name) return;
      const seatEl = window.findRealSeatElement(p.name);
      if (!seatEl) return;

      const innerBox = seatEl.querySelector(".seat-avatar-box, .avatar-box, .seat-avatar") ||
                       Array.from(seatEl.querySelectorAll("div")).find(d => d.offsetWidth >= 36 && d.offsetWidth <= 95 && d.offsetHeight >= 36 && d.offsetHeight <= 95);
      if (!innerBox) return;

      if (getComputedStyle(innerBox).position === "static") innerBox.style.position = "relative";
      innerBox.style.overflow = "visible";

      const picUrl = getAvatarFor(p.name);
      let avaImg = innerBox.querySelector("img.kk-stable-ava");
      if (!avaImg) {
        innerBox.innerHTML = "";
        avaImg = document.createElement("img");
        avaImg.className = "kk-stable-ava";
        avaImg.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:10px;display:block;";
        avaImg.src = picUrl;
        avaImg.dataset.appliedSrc = picUrl;
        innerBox.appendChild(avaImg);
      } else if (avaImg.dataset.appliedSrc !== picUrl) {
        avaImg.src = picUrl;
        avaImg.dataset.appliedSrc = picUrl;
      }

      const info = window.getPlayerBadgeInfo(p.name, p);
      let badgeImg = innerBox.querySelector("img.kk-stable-seat-badge");
      if (!badgeImg) {
        badgeImg = document.createElement("img");
        badgeImg.className = `kk-stable-seat-badge is-${info.type}`;
        badgeImg.src = info.src;
        badgeImg.dataset.appliedBadge = info.src;
        innerBox.appendChild(badgeImg);
      } else if (badgeImg.dataset.appliedBadge !== info.src) {
        badgeImg.className = `kk-stable-seat-badge is-${info.type}`;
        badgeImg.src = info.src;
        badgeImg.dataset.appliedBadge = info.src;
      }
    });
  }, 800);
})();
// === KOMPLETAN KISS KISS CET (BEZ SPAM PORUKA SEDANJA) I CISTI 3D BEDZEVI ===
(function initKissKissChatAndStableSeats() {
  const DB = "https://neon-kiss-club-2-default-rtdb.firebaseio.com";
  const MODERATORS = [];

  for (let i = 1; i < 9999; i++) {
    clearInterval(i);
  }

  window.getPlayerBadgeInfo = function(playerName, playerObj) {
    const clean = (playerName || "").replace(/👑/g, "").trim();
    if (!clean) return { src: "badges/rank1(Novice).jpg", type: "rank", title: "Novajlija" };
    if (clean.toUpperCase().includes("BOSS")) return { src: "badges/boss(Tvoj carski BOSS grb).jpg", type: "boss", title: "BOSS" };
    if (MODERATORS.some(m => m.toLowerCase() === clean.toLowerCase())) return { src: "badges/mod (Moderator).jpg", type: "mod", title: "Moderator" };

    let kisses = 0, extraPts = 0, explicitRankId = 0;
    if (playerObj) {
      kisses = Number(playerObj.kisses || 0);
      extraPts = Number(playerObj.xp || playerObj.leaguePts || playerObj.score || playerObj.points || 0);
      explicitRankId = Number(playerObj.rankId || 0);
    }
    if (!kisses && !extraPts && typeof currentUser !== "undefined" && currentUser && currentUser.name === clean) {
      kisses = Number(currentUser.kisses || 0);
      extraPts = Number(currentUser.xp || currentUser.leaguePts || currentUser.score || currentUser.points || 0);
      explicitRankId = Number(currentUser.rankId || 0);
    }

    const totalPoints = (kisses * 10) + extraPts;
    if (typeof RANKS !== "undefined" && Array.isArray(RANKS)) {
      let bestRank = RANKS[0];
      RANKS.forEach(r => {
        if (r.id === 15 || r.id === 99) return;
        if (totalPoints >= r.minPoints || (explicitRankId && r.id === explicitRankId)) {
          if (!bestRank || r.minPoints >= bestRank.minPoints) bestRank = r;
        }
      });
      if (bestRank && bestRank.badgeImg) {
        return { src: bestRank.badgeImg, type: (bestRank.id >= 5 && bestRank.id <= 14) ? "vip" : "rank", title: bestRank.srM };
      }
    }
    return { src: "badges/rank1(Novice).jpg", type: "rank", title: "Novajlija" };
  };

  window.findRealSeatElement = function(playerName) {
    if (!playerName) return null;
    const cleanName = playerName.replace(/👑/g, "").trim();
    let bestEl = null;
    document.querySelectorAll("div").forEach(el => {
      if (bestEl) return;
      if (el.closest("#kkKissChatBox, #kkFloatingFeed, #kkGiftModal, #profileModal, #kkFbLobby")) return;
      if (el.offsetWidth >= 45 && el.offsetWidth <= 170 && el.offsetHeight >= 45 && el.offsetHeight <= 190) {
        if ((el.textContent || "").includes(cleanName)) bestEl = el;
      }
    });
    return bestEl;
  };

  window.flyGiftBurst = function(fromName, toName, iconHtml, qty) {
    const sEl = window.findRealSeatElement(fromName);
    const eEl = window.findRealSeatElement(toName);
    const sR = sEl ? sEl.getBoundingClientRect() : null;
    const eR = eEl ? eEl.getBoundingClientRect() : null;
    const start = (sR && sR.width > 0) ? { x: sR.left + sR.width / 2, y: sR.top + sR.height / 2 } : { x: window.innerWidth / 2, y: window.innerHeight - 120 };
    const end = (eR && eR.width > 0) ? { x: eR.left + eR.width / 2, y: eR.top + eR.height / 2 } : { x: window.innerWidth / 2, y: 180 };
    const count = Math.min(25, Math.max(1, Number(qty) || 1));

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const flyer = document.createElement("div");
        flyer.textContent = iconHtml;
        const sx = (Math.random() - 0.5) * 30, sy = (Math.random() - 0.5) * 30;
        flyer.style.cssText = `position:fixed;left:${start.x}px;top:${start.y}px;transform:translate(-50%,-50%) scale(0.75);font-size:44px;z-index:9999999;pointer-events:none;filter:drop-shadow(0 0 18px rgba(255,215,0,0.95));transition:left 1.1s cubic-bezier(0.22,1,0.36,1),top 1.1s cubic-bezier(0.22,1,0.36,1),transform 1.1s ease-out,opacity 0.45s ease-in;`;
        document.body.appendChild(flyer);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          flyer.style.left = `${end.x + sx}px`;
          flyer.style.top = `${end.y + sy}px`;
          flyer.style.transform = "translate(-50%,-50%) scale(1.45)";
        }));
        setTimeout(() => { flyer.style.transform = "translate(-50%,-50%) scale(1.75)"; flyer.style.opacity = "0"; }, 1150);
        setTimeout(() => flyer.remove(), 1650);
      }, i * 80);
    }
  };

  const oldBox = document.getElementById("kkKissChatBox");
  if (oldBox) oldBox.remove();

  const style = document.createElement("style");
  style.textContent = `
    #kkFloatingFeed, .kk-chat-feed { display: none !important; }
    #kkKissChatBox {
      position: fixed !important; bottom: 56px !important; left: 10px !important; right: auto !important;
      width: 390px !important; max-width: calc(100vw - 20px) !important; z-index: 9500 !important;
      display: flex !important; flex-direction: column !important; background: transparent !important;
    }
    .kk-kc-top-bar { display: flex !important; justify-content: flex-end !important; margin-bottom: 4px !important; }
    .kk-kc-toggle {
      background: rgba(25,14,24,0.92) !important; color: #ffd700 !important; border: 1px solid rgba(235,178,92,0.75) !important;
      border-radius: 8px !important; width: 32px !important; height: 24px !important; font-weight: 900 !important; cursor: pointer !important;
    }
    .kk-kc-list {
      max-height: 175px !important; overflow-y: auto !important; display: flex !important; flex-direction: column !important; gap: 6px !important; scrollbar-width: none !important;
    }
    .kk-kc-list::-webkit-scrollbar { display: none !important; }
    #kkKissChatBox.minimized .kk-kc-list { max-height: 0px !important; overflow: hidden !important; }
    .kk-kc-row { display: flex !important; align-items: flex-start !important; gap: 8px !important; }
    .kk-kc-ava {
      width: 40px !important; height: 40px !important; border-radius: 10px !important; object-fit: cover !important;
      flex-shrink: 0 !important; border: 1.5px solid #d4af37 !important; background: #1e1024 !important;
    }
    .kk-kc-card {
      flex: 1 !important; background: linear-gradient(135deg, rgba(46,22,36,0.94), rgba(24,13,22,0.96)) !important;
      border: 1px solid rgba(226,176,94,0.8) !important; border-radius: 12px !important; padding: 6px 10px !important; min-width: 0 !important;
    }
    .kk-kc-head { display: flex !important; align-items: center !important; justify-content: space-between !important; margin-bottom: 2px !important; }
    .kk-kc-user { display: flex !important; align-items: center !important; gap: 6px !important; font-weight: 800 !important; font-size: 13px !important; color: #f6c467 !important; }
    .kk-kc-badge { width: 20px !important; height: 20px !important; border-radius: 50% !important; object-fit: cover !important; border: 1px solid #ffd700 !important; }
    .kk-kc-body { display: flex !important; align-items: flex-end !important; justify-content: space-between !important; gap: 8px !important; }
    .kk-kc-text { color: #fff !important; font-size: 13px !important; line-height: 1.3 !important; word-break: break-word !important; flex: 1 !important; }
    .kk-kc-time { color: rgba(255,255,255,0.6) !important; font-size: 11px !important; flex-shrink: 0 !important; }
    .kk-kc-del { background: none !important; border: none !important; color: #ff6b6b !important; font-size: 13px !important; cursor: pointer !important; }
    .kk-stable-seat-badge {
      position: absolute !important; bottom: -6px !important; right: -6px !important; left: auto !important; transform: none !important;
      width: 24px !important; height: 24px !important; object-fit: cover !important; border-radius: 50% !important;
      border: 1.5px solid #ffd700 !important; box-shadow: 0 2px 5px rgba(0,0,0,0.95) !important; pointer-events: none !important; z-index: 99 !important;
    }
    .kk-stable-seat-badge.is-boss { width: 28px !important; height: 28px !important; bottom: -7px !important; right: -7px !important; border-width: 2px !important; }
  `;
  document.head.appendChild(style);

  const chatBox = document.createElement("div");
  chatBox.id = "kkKissChatBox";
  const topBar = document.createElement("div");
  topBar.className = "kk-kc-top-bar";
  const toggleBtn = document.createElement("button");
  toggleBtn.className = "kk-kc-toggle";
  toggleBtn.textContent = "⌄";
  topBar.appendChild(toggleBtn);
  const listEl = document.createElement("div");
  listEl.className = "kk-kc-list";
  listEl.id = "kkKcList";
  chatBox.appendChild(topBar);
  chatBox.appendChild(listEl);
  document.body.appendChild(chatBox);

  toggleBtn.onclick = () => {
    chatBox.classList.toggle("minimized");
    toggleBtn.textContent = chatBox.classList.contains("minimized") ? "⌃" : "⌄";
    listEl.scrollTop = listEl.scrollHeight;
  };

  let cachedAvatars = {};
  async function refreshAvatars() {
    try {
      const r = await fetch(`${DB}/activeAvatars.json`);
      const d = await r.json();
      if (d && typeof d === "object") cachedAvatars = d;
    } catch (e) {}
  }
  refreshAvatars();
  setInterval(refreshAvatars, 30000);

  function getAvatarFor(name) {
    const clean = (name || "").replace(/👑/g, "").trim();
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    if (clean === myName || clean.toUpperCase() === "BOSS") {
      const local = localStorage.getItem("nk_fb_ava_" + clean) || localStorage.getItem("nk_fb_ava_BOSS") || localStorage.getItem("nkc_my_saved_photo");
      if (local) return local;
    }
    return cachedAvatars[clean] || localStorage.getItem("nk_fb_ava_" + clean) || "badges/boss(Tvoj carski BOSS grb).jpg";
  }

  function formatTime(ts) {
    const d = ts ? new Date(ts) : new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
  function isSpamSystemMessage(txt) {
    const t = (txt || "").toLowerCase();
    return t.includes("seo za sto") || t.includes("sela za sto") || t.includes("ušao u") || t.includes("ušla u") || t.includes("napustio") || t.includes("napustila") || t.includes("joined") || t.includes("left the table");
  }

  const renderedMsgIds = new Set();
  function appendChatMessage(id, msg) {
    if (!msg || !msg.text || renderedMsgIds.has(id)) return;
    if (isSpamSystemMessage(msg.text)) return;
    renderedMsgIds.add(id);

    const sender = (msg.sender || msg.name || "Gost").replace(/👑/g, "").trim();
    const pList = (typeof players !== "undefined" && Array.isArray(players)) ? players : [];
    const pObj = pList.find(x => x && x.name === sender);
    const badge = window.getPlayerBadgeInfo(sender, pObj);
    const avaUrl = msg.avatar || getAvatarFor(sender);
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    const canDel = (myName.toUpperCase() === "BOSS") || MODERATORS.includes(myName);

    const row = document.createElement("div");
    row.className = "kk-kc-row";

    const ava = document.createElement("img");
    ava.className = "kk-kc-ava";
    ava.src = avaUrl;
    ava.onerror = () => { ava.src = "badges/rank1(Novice).jpg"; };

    const card = document.createElement("div");
    card.className = "kk-kc-card";

    const head = document.createElement("div");
    head.className = "kk-kc-head";

    const userWrap = document.createElement("div");
    userWrap.className = "kk-kc-user";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = sender;
    const badgeImg = document.createElement("img");
    badgeImg.className = "kk-kc-badge";
    badgeImg.src = badge.src;
    userWrap.appendChild(nameSpan);
    userWrap.appendChild(badgeImg);
    head.appendChild(userWrap);

    if (canDel) {
      const delBtn = document.createElement("button");
      delBtn.className = "kk-kc-del";
      delBtn.textContent = "✕";
      delBtn.onclick = () => {
        row.remove();
        fetch(`${DB}/roomChat/${id}.json`, { method: "DELETE" }).catch(() => {});
      };
      head.appendChild(delBtn);
    }

    const body = document.createElement("div");
    body.className = "kk-kc-body";
    const textDiv = document.createElement("div");
    textDiv.className = "kk-kc-text";
    textDiv.textContent = msg.text;
    const timeSpan = document.createElement("span");
    timeSpan.className = "kk-kc-time";
    timeSpan.textContent = formatTime(msg.ts);

    body.appendChild(textDiv);
    body.appendChild(timeSpan);
    card.appendChild(head);
    card.appendChild(body);
    row.appendChild(ava);
    row.appendChild(card);

    listEl.appendChild(row);
    while (listEl.children.length > 30) listEl.removeChild(listEl.firstChild);
    listEl.scrollTop = listEl.scrollHeight;
  }

  window.sendKissKissChat = function(rawText) {
    const txt = (rawText || "").trim();
    if (!txt || isSpamSystemMessage(txt)) return;
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    const payload = { sender: myName, text: txt, avatar: getAvatarFor(myName), ts: Date.now() };
    appendChatMessage("loc_" + Date.now() + "_" + Math.random(), payload);

    fetch(`${DB}/roomChat.json`, {
      method: "POST",
      body: JSON.stringify(payload)
    }).catch(() => {});
  };

  setInterval(() => {
    const input = document.querySelector("#chatInput, input[placeholder*='Poruka'], input[placeholder*='poruku']");
    if (input && !input.dataset.kkBound) {
      input.dataset.kkBound = "1";
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          e.stopImmediatePropagation();
          const val = input.value;
          input.value = "";
          window.sendKissKissChat(val);
        }
      }, true);
    }
  }, 1500);

  setInterval(async () => {
    try {
      const r = await fetch(`${DB}/roomChat.json?orderBy="$key"&limitToLast=10`);
      const d = await r.json();
      if (!d || typeof d !== "object") return;
      Object.keys(d).forEach(k => appendChatMessage(k, d[k]));
    } catch (e) {}
  }, 3500);

  setInterval(() => {
    const gm = document.getElementById("kkGiftModal");
    const pm = document.getElementById("profileModal");
    if (gm && gm.classList.contains("active") && pm) {
      pm.classList.add("hidden");
      pm.style.display = "none";
    }

    const list = (typeof players !== "undefined" && Array.isArray(players)) ? players : [];
    const myName = (typeof currentUser !== "undefined" && currentUser) ? currentUser.name : "BOSS";
    const allPlayers = list.some(p => p && p.name === myName) ? list : [...list, { name: myName }];

    allPlayers.forEach(p => {
      if (!p || !p.name) return;
      const seatEl = window.findRealSeatElement(p.name);
      if (!seatEl) return;

      const innerBox = seatEl.querySelector(".seat-avatar-box, .avatar-box, .seat-avatar") ||
                       Array.from(seatEl.querySelectorAll("div")).find(d => d.offsetWidth >= 36 && d.offsetWidth <= 95 && d.offsetHeight >= 36 && d.offsetHeight <= 95);
      if (!innerBox) return;

      if (getComputedStyle(innerBox).position === "static") innerBox.style.position = "relative";
      innerBox.style.overflow = "visible";

      const picUrl = getAvatarFor(p.name);
      let avaImg = innerBox.querySelector("img.kk-stable-ava");

      if (!avaImg) {
        Array.from(innerBox.children).forEach(ch => {
          if (!ch.classList.contains("kk-stable-seat-badge")) ch.style.display = "none";
        });
        avaImg = document.createElement("img");
        avaImg.className = "kk-stable-ava";
        avaImg.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:10px;z-index:10;pointer-events:none;";
        avaImg.src = picUrl;
        avaImg.dataset.appliedSrc = picUrl;
        innerBox.appendChild(avaImg);
      } else if (avaImg.dataset.appliedSrc !== picUrl) {
        avaImg.src = picUrl;
        avaImg.dataset.appliedSrc = picUrl;
      }

      const info = window.getPlayerBadgeInfo(p.name, p);
      let badgeImg = innerBox.querySelector("img.kk-stable-seat-badge");
      if (!badgeImg) {
        badgeImg = document.createElement("img");
        badgeImg.className = `kk-stable-seat-badge is-${info.type}`;
        badgeImg.src = info.src;
        badgeImg.dataset.appliedBadge = info.src;
        innerBox.appendChild(badgeImg);
      } else if (badgeImg.dataset.appliedBadge !== info.src) {
        badgeImg.className = `kk-stable-seat-badge is-${info.type}`;
        badgeImg.src = info.src;
        badgeImg.dataset.appliedBadge = info.src;
      }
    });
  }, 1200);
})();
