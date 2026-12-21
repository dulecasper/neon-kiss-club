// === ROOM MUSIC PLAYER (VIP 8+ DJ + ZAKLJUCAVANJE 4 MIN) ===
(function () {
  let lastMusicId = "", currentMusicData = null, isPanelOpen = false, isSongActive = false;
  const LOCK_MS = 240000;

  function getMyId() {
    if (typeof myDbKey !== "undefined" && myDbKey) return String(myDbKey);
    return (typeof currentUser !== "undefined" && currentUser) ? String(currentUser.storageKey || currentUser.id || currentUser.name || "") : "";
  }
  function isBoss() {
    return typeof currentUser !== "undefined" && currentUser && Number(currentUser.rankId) === 99;
  }
  function canControlMusic() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    if (isBoss()) return true;
    const rId = Number(currentUser.rankId || 0);
    if (Number(currentUser.vip || currentUser.vipLevel || 0) >= 8 || rId >= 12) return true;
    if (typeof getRankLabel === "function") {
      try {
        const lbl = String(getRankLabel(rId) || "").toUpperCase();
        if (lbl.includes("MODERATOR") || lbl.includes("BOSS")) return true;
        const m = lbl.match(/VIP\s*(\d+)/);
        if (m) return Number(m[1]) >= 8;
      } catch (e) {}
    }
    return false;
  }
  function isLocked() {
    if (!currentMusicData || !currentMusicData.active || isBoss()) return false;
    if (getMyId() && String(currentMusicData.djId) === getMyId()) return false;
    return (Date.now() - Number(currentMusicData.updatedAt || 0)) < LOCK_MS;
  }
  function lockTimeText() {
    const left = Math.max(0, LOCK_MS - (Date.now() - Number((currentMusicData && currentMusicData.updatedAt) || 0)));
    const s = Math.ceil(left / 1000);
    return Math.floor(s / 60) + "m " + (s % 60 < 10 ? "0" : "") + (s % 60) + "s";
  }
  function parseMusicUrl(raw) {
    const url = (raw || "").trim();
    const yt = url.match(/(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([a-zA-Z0-9_-]{11})/);
        if (yt && yt[1]) return { platform: "youtube", embedUrl: "https://www." + "https://youtube.com" + yt[1] + "?autoplay=1&loop=1&playlist=" + yt[1] + "&playsinline=1&enablejsapi=1" };

        if (sp && sp[1] && sp[2]) return { platform: "spotify", embedUrl: "https://open." + "https://spotify.com" + sp[1] + "/" + sp[2] + "?utm_source=generator&theme=0" };

    if (sp && sp[1] && sp[2]) return { platform: "spotify", embedUrl: "https://spotify.com" + sp[1] + "/" + sp[2] + "?utm_source=generator&theme=0" };
    return null;
  }

  function createMusicUI() {
    if (document.getElementById("nkMusicDock")) return;
    const dock = document.createElement("div");
    dock.id = "nkMusicDock";
    dock.style.cssText = "position:fixed;bottom:14px;left:14px;z-index:9998;display:none;flex-direction:column;gap:8px;max-width:310px;font-family:inherit;";
    dock.innerHTML =
      '<div id="nkMusicPlayerBox" style="display:none;background:rgba(15,10,30,0.95);border:1px solid #ff2a85;border-radius:14px;padding:10px;box-shadow:0 0 20px rgba(255,42,133,0.45);color:#fff;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px;">' +
          '<span id="nkMusicNowPlaying" style="color:#ff85c0;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:210px;">🎵 Nema aktivne pesme</span>' +
          '<button id="nkMusicCloseBtn" style="background:none;border:none;color:#fff;font-size:16px;cursor:pointer;">✕</button>' +
        '</div>' +
        '<div id="nkMusicEmbedWrap" style="width:100%;border-radius:10px;overflow:hidden;background:#000;margin-bottom:6px;display:none;"></div>' +
        '<button id="nkMusicUnmuteBtn" style="display:none;width:100%;padding:8px;margin-bottom:6px;border:none;border-radius:8px;background:linear-gradient(90deg,#00f5d4,#00bbf9);color:#090514;font-weight:800;font-size:12px;cursor:pointer;">🔊 UKLJUČI ZVUK PESME</button>' +
        '<div id="nkMusicLockNotice" style="display:none;padding:8px;border-radius:8px;background:rgba(255,42,133,0.15);border:1px solid rgba(255,42,133,0.4);color:#ffd6e7;font-size:11px;text-align:center;"></div>' +
        '<div id="nkMusicDjControls" style="display:none;flex-direction:column;gap:6px;">' +
          '<input id="nkMusicUrlInput" type="text" placeholder="Nalepi YouTube ili Spotify link..." style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #ff2a85;background:#1b1236;color:#fff;font-size:12px;outline:none;" />' +
          '<div style="display:flex;gap:6px;">' +
            '<button id="nkMusicPlayBtn" style="flex:1;padding:8px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff2a85,#9d4edd);color:#fff;font-weight:700;font-size:12px;cursor:pointer;">▶ Pusti svima</button>' +
            '<button id="nkMusicStopBtn" style="padding:8px 10px;border:1px solid #ff4d4d;border-radius:8px;background:rgba(255,77,77,0.15);color:#ff8080;font-weight:700;font-size:12px;cursor:pointer;">⏹ Stop</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<button id="nkMusicToggleBtn" style="display:none;align-self:flex-start;padding:9px 14px;border-radius:999px;border:1px solid #ff2a85;background:rgba(20,12,40,0.92);color:#fff;font-weight:700;font-size:13px;cursor:pointer;box-shadow:0 0 15px rgba(255,42,133,0.5);align-items:center;gap:6px;">' +
        '<span>🎵</span><span id="nkMusicBtnLabel">Muzika u sobi</span>' +
      '</button>';
    document.body.appendChild(dock);

    document.getElementById("nkMusicToggleBtn").onclick = function () { isPanelOpen = !isPanelOpen; updateUI(); };
    document.getElementById("nkMusicCloseBtn").onclick = function () { isPanelOpen = false; updateUI(); };
    document.getElementById("nkMusicUnmuteBtn").onclick = function () {
      const f = document.getElementById("nkMusicFrame");
      if (f && f.contentWindow) {
        f.contentWindow.postMessage('{"event":"command","func":"unMute","args":""}', "*");
        f.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', "*");
      }
      this.style.display = "none";
    };
    document.getElementById("nkMusicPlayBtn").onclick = async function () {
      if (!canControlMusic() || typeof DB_URL === "undefined") return;
      if (isLocked()) return alert("Sačekajte kraj trenutne pesme (" + lockTimeText() + ")!");
      const inp = document.getElementById("nkMusicUrlInput");
      const parsed = parseMusicUrl(inp.value);
      if (!parsed) return alert("Unesite ispravan YouTube ili Spotify link!");
      const payload = { musicId: "mus_" + Date.now(), platform: parsed.platform, embedUrl: parsed.embedUrl, djId: getMyId(), djName: (currentUser && currentUser.name) || "VIP DJ", active: true, updatedAt: Date.now() };
      lastMusicId = payload.musicId; currentMusicData = payload; applyMusic(payload, true); inp.value = "";
      await fetch(DB_URL + "/room_music.json", { method: "PUT", body: JSON.stringify(payload) }).catch(function () {});
    };
    document.getElementById("nkMusicStopBtn").onclick = async function () {
      if (!canControlMusic() || typeof DB_URL === "undefined") return;
      if (isLocked()) return alert("Ne možete zaustaviti tuđu pesmu (" + lockTimeText() + ")!");
      const payload = { musicId: "stop_" + Date.now(), active: false, updatedAt: Date.now() };
      lastMusicId = payload.musicId; currentMusicData = payload; applyMusic(payload, true);
      await fetch(DB_URL + "/room_music.json", { method: "PUT", body: JSON.stringify(payload) }).catch(function () {});
    };
  }

  function updateUI() {
    const dock = document.getElementById("nkMusicDock"), box = document.getElementById("nkMusicPlayerBox");
    const dj = document.getElementById("nkMusicDjControls"), lock = document.getElementById("nkMusicLockNotice"), btn = document.getElementById("nkMusicToggleBtn");
    if (!dock || !box) return;
    const vip8 = canControlMusic();
    btn.style.display = vip8 ? "flex" : "none";
    if (vip8 && isLocked()) {
      dj.style.display = "none"; lock.style.display = "block";
      lock.innerHTML = "🔒 Pušta <b>" + ((currentMusicData && currentMusicData.djName) || "DJ") + "</b> (još <b>" + lockTimeText() + "</b>)";
    } else {
      dj.style.display = vip8 ? "flex" : "none"; lock.style.display = "none";
    }
    if (!vip8 && !isSongActive) { dock.style.display = "none"; box.style.display = "none"; return; }
    dock.style.display = "flex"; box.style.display = isPanelOpen ? "block" : "none";
  }

  function applyMusic(data, local) {
    currentMusicData = data;
    const wrap = document.getElementById("nkMusicEmbedWrap"), txt = document.getElementById("nkMusicNowPlaying");
    const lbl = document.getElementById("nkMusicBtnLabel"), unmute = document.getElementById("nkMusicUnmuteBtn");
    if (!wrap) return;
    if (!data || !data.active || !data.embedUrl) {
      isSongActive = false; wrap.innerHTML = ""; wrap.style.display = "none"; unmute.style.display = "none";
      txt.textContent = "🎵 Nema aktivne pesme"; lbl.textContent = "Muzika u sobi";
      if (!canControlMusic()) isPanelOpen = false;
      return updateUI();
    }
    isSongActive = true;
    let url = data.embedUrl;
    if (data.platform === "youtube" && !local) { url += "&mute=1"; unmute.style.display = "block"; }
    else { unmute.style.display = "none"; }
    wrap.innerHTML = "";
    const f = document.createElement("iframe");
    f.id = "nkMusicFrame"; f.src = url; f.style.width = "100%"; f.style.height = (data.platform === "spotify" ? "80" : "155") + "px"; f.style.border = "0";
    f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    f.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
    f.setAttribute("allowfullscreen", "true");
    wrap.appendChild(f); wrap.style.display = "block";
    txt.textContent = "🎧 DJ: " + (data.djName || "VIP"); lbl.textContent = "Svira (" + (data.djName || "VIP") + ")";
    isPanelOpen = true; updateUI();
  }

  async function poll() {
    updateUI();
    if (typeof DB_URL === "undefined") return;
    try {
      const data = await (await fetch(DB_URL + "/room_music.json")).json();
      if (data) {
        currentMusicData = data;
        if (data.musicId && data.musicId !== lastMusicId) {
          lastMusicId = data.musicId;
          applyMusic(data, false);
        }
      }
    } catch (e) {}
  }

  window.addEventListener("load", function () {
    createMusicUI();
    updateUI();
    poll();
    setInterval(poll, 1000);
  });
})();
// KRAJ ROOM-MUSIC
