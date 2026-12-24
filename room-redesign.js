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
        <button id="kkDockChat" class="kk-dock-icon" type="button" title="Privatne poruke">💬<span class="kk-unread-dot">1</span></button>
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
        document.querySelector("aside.chat-panel")?.classList.toggle("kk-open");
        document.getElementById("tabPrivate")?.click();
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
})();

