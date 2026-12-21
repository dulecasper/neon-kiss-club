// === ROOM MUSIC PLAYER (VIP 8+ / MODERATOR / BOSS) ===
(function () {
  let lastMusicId = "";
  let isPanelOpen = false;

  function canControlMusic() {
    if (typeof currentUser === "undefined" || !currentUser) return false;

    const rId = Number(currentUser.rankId || 0);
    const vipNum = Number(currentUser.vip || currentUser.vipLevel || 0);
    if (vipNum >= 8) return true;

    if (typeof RANKS !== "undefined" && Array.isArray(RANKS)) {
      const rankObj = RANKS.find((r) => Number(r.id) === rId);
      if (rankObj) {
        const label = String(rankObj.en || rankObj.srM || "").toUpperCase();
        if (label.includes("MODERATOR") || label.includes("BOSS")) return true;
        const vipMatch = label.match(/VIP\s*(\d+)/);
        if (vipMatch && Number(vipMatch[1]) >= 8) return true;
      }
    }

    return rId >= 11;
  }

  function parseMusicUrl(rawUrl) {
    const url = (rawUrl || "").trim();
    if (!url) return null;

    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    if (ytMatch && ytMatch[1]) {
      return {
        platform: "youtube",
        embedUrl:
          "https://youtube.com" +
          ytMatch[1] +
          "?autoplay=1&loop=1&playlist=" +
          ytMatch[1] +
          "&playsinline=1"
      };
    }

    const spMatch = url.match(
      /open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|playlist|album)\/([a-zA-Z0-9]+)/
    );
    if (spMatch && spMatch[1] && spMatch[2]) {
      return {
        platform: "spotify",
        embedUrl:
          "https://spotify.com" +
          spMatch[1] +
          "/" +
          spMatch[2] +
          "?utm_source=generator&theme=0"
      };
    }

    return null;
  }

  function createMusicUI() {
    if (document.getElementById("nkMusicDock")) return;

    const dock = document.createElement("div");
    dock.id = "nkMusicDock";
    dock.style.cssText =
      "position:fixed;bottom:14px;left:14px;z-index:9998;display:flex;flex-direction:column;gap:8px;max-width:310px;font-family:inherit;";

    dock.innerHTML = `
      <div id="nkMusicPlayerBox" style="display:none;background:rgba(15,10,30,0.95);border:1px solid #ff2a85;border-radius:14px;padding:10px;box-shadow:0 0 20px rgba(255,42,133,0.45);color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px;">
          <span id="nkMusicNowPlaying" style="color:#ff85c0;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:210px;">🎵 Nema aktivne pesme</span>
          <button id="nkMusicCloseBtn" style="background:none;border:none;color:#fff;font-size:16px;cursor:pointer;padding:0 4px;">✕</button>
        </div>

        <div id="nkMusicEmbedWrap" style="width:100%;border-radius:10px;overflow:hidden;background:#000;margin-bottom:8px;display:none;"></div>

        <div id="nkMusicDjControls" style="display:none;flex-direction:column;gap:6px;">
          <input id="nkMusicUrlInput" type="text" placeholder="Nalepi YouTube ili Spotify link..." style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #ff2a85;background:#1b1236;color:#fff;font-size:12px;outline:none;" />
          <div style="display:flex;gap:6px;">
            <button id="nkMusicPlayBtn" style="flex:1;padding:8px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff2a85,#9d4edd);color:#fff;font-weight:700;font-size:12px;cursor:pointer;">▶ Pusti svima</button>
            <button id="nkMusicStopBtn" style="padding:8px 10px;border:1px solid #ff4d4d;border-radius:8px;background:rgba(255,77,77,0.15);color:#ff8080;font-weight:700;font-size:12px;cursor:pointer;">⏹ Stop</button>
          </div>
        </div>

        <div id="nkMusicVipHint" style="display:none;font-size:11px;color:#bbb;text-align:center;padding-top:2px;">
          🔒 Samo <b>VIP 8+</b> može menjati muziku u sobi
        </div>
      </div>

      <button id="nkMusicToggleBtn" style="align-self:flex-start;padding:9px 14px;border-radius:999px;border:1px solid #ff2a85;background:rgba(20,12,40,0.92);color:#fff;font-weight:700;font-size:13px;cursor:pointer;box-shadow:0 0 15px rgba(255,42,133,0.5);display:flex;align-items:center;gap:6px;">
        <span>🎵</span><span id="nkMusicBtnLabel">Muzika u sobi</span>
      </button>
    `;

    document.body.appendChild(dock);

    document.getElementById("nkMusicToggleBtn").onclick = function () {
      isPanelOpen = !isPanelOpen;
      updatePanelVisibility();
    };

    document.getElementById("nkMusicCloseBtn").onclick = function () {
      isPanelOpen = false;
      updatePanelVisibility();
    };

    document.getElementById("nkMusicPlayBtn").onclick = async function () {
      if (!canControlMusic()) {
        alert("Samo igrači od VIP 8 nivoa naviše mogu da puštaju muziku u sobi!");
        return;
      }
      const input = document.getElementById("nkMusicUrlInput");
      const parsed = parseMusicUrl(input.value);
      if (!parsed) {
        alert("Unesite ispravan YouTube ili Spotify link!");
        return;
      }
      if (typeof DB_URL === "undefined") return;

      const payload = {
        musicId: "mus_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        platform: parsed.platform,
        embedUrl: parsed.embedUrl,
        djName: (currentUser && currentUser.name) || "VIP DJ",
        active: true,
        updatedAt: Date.now()
      };

      await fetch(DB_URL + "/room_music.json", {
        method: "PUT",
        body: JSON.stringify(payload)
      }).catch(() => {});

      input.value = "";
      applyMusicState(payload);
    };

    document.getElementById("nkMusicStopBtn").onclick = async function () {
      if (!canControlMusic() || typeof DB_URL === "undefined") return;

      const payload = {
        musicId: "stop_" + Date.now(),
        active: false,
        updatedAt: Date.now()
      };

      await fetch(DB_URL + "/room_music.json", {
        method: "PUT",
        body: JSON.stringify(payload)
      }).catch(() => {});

      applyMusicState(payload);
    };
  }

  function updatePanelVisibility() {
    const box = document.getElementById("nkMusicPlayerBox");
    const djControls = document.getElementById("nkMusicDjControls");
    const vipHint = document.getElementById("nkMusicVipHint");
    if (!box) return;

    box.style.display = isPanelOpen ? "block" : "none";
    if (canControlMusic()) {
      djControls.style.display = "flex";
      vipHint.style.display = "none";
    } else {
      djControls.style.display = "none";
      vipHint.style.display = "block";
    }
  }

  function applyMusicState(data) {
    const wrap = document.getElementById("nkMusicEmbedWrap");
    const nowText = document.getElementById("nkMusicNowPlaying");
    const btnLabel = document.getElementById("nkMusicBtnLabel");
    if (!wrap || !nowText) return;

    if (!data || !data.active || !data.embedUrl) {
      wrap.innerHTML = "";
      wrap.style.display = "none";
      nowText.textContent = "🎵 Nema aktivne pesme";
      if (btnLabel) btnLabel.textContent = "Muzika u sobi";
      return;
    }

    const height = data.platform === "spotify" ? "80" : "155";
    wrap.style.display = "block";
    wrap.innerHTML = `<iframe src="${data.embedUrl}" width="100%" height="${height}" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    nowText.textContent = "🎧 DJ: " + (data.djName || "VIP");
    if (btnLabel) btnLabel.textContent = "Svira (" + (data.djName || "VIP") + ")";

    isPanelOpen = true;
    updatePanelVisibility();
  }

  async function pollRoomMusic() {
    if (typeof DB_URL === "undefined") return;
    try {
      const res = await fetch(DB_URL + "/room_music.json");
      const data = await res.json();
      if (data && data.musicId && data.musicId !== lastMusicId) {
        lastMusicId = data.musicId;
        applyMusicState(data);
      }
    } catch (e) {}
  }

  window.addEventListener("load", function () {
    createMusicUI();
    updatePanelVisibility();
    pollRoomMusic();
    setInterval(pollRoomMusic, 3500);
  });
})();
