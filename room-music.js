// === ROOM MUSIC PLAYER (VIP 8+ DJ SA ZAKLJUCAVANJEM PESME) ===
(function () {
  let lastMusicId = "";
  let currentMusicData = null;
  let isPanelOpen = false;
  let isSongActive = false;
  const LOCK_DURATION_MS = 4 * 60 * 1000; // 4 minuta zakljucavanja po pesmi

  function getMyId() {
    if (typeof myDbKey !== "undefined" && myDbKey) return String(myDbKey);
    if (typeof currentUser !== "undefined" && currentUser) {
      return String(currentUser.storageKey || currentUser.id || currentUser.name || "");
    }
    return "";
  }

  function isBoss() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    return Number(currentUser.rankId) === 99;
  }

  function canControlMusic() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    if (isBoss()) return true;

    const rId = Number(currentUser.rankId || 0);
    const vipNum = Number(currentUser.vip || currentUser.vipLevel || 0);
    if (vipNum >= 8) return true;

    let label = "";
    if (typeof getRankLabel === "function") {
      try {
        label = String(getRankLabel(rId) || "").toUpperCase();
      } catch (e) {}
    }

    if (label) {
      if (label.includes("MODERATOR") || label.includes("BOSS") || label.includes("VLASNIK")) return true;
      const vipMatch = label.match(/VIP\s*(\d+)/);
      if (vipMatch) return Number(vipMatch[1]) >= 8;
    }

    return rId >= 12;
  }

  function isLockedByAnotherDj() {
    if (!currentMusicData || !currentMusicData.active) return false;
    if (isBoss()) return false; // BOSS moze uvek da promeni ili zaustavi

    const myId = getMyId();
    if (myId && currentMusicData.djId && String(currentMusicData.djId) === myId) {
      return false; // Onaj ko je pustio pesmu moze sam da je zaustavi ili promeni
    }

    const elapsed = Date.now() - Number(currentMusicData.updatedAt || 0);
    return elapsed < LOCK_DURATION_MS;
  }

  function getRemainingLockText() {
    if (!currentMusicData || !currentMusicData.updatedAt) return "";
    const leftMs = Math.max(0, LOCK_DURATION_MS - (Date.now() - Number(currentMusicData.updatedAt)));
    const totalSec = Math.ceil(leftMs / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return min + "m " + (sec < 10 ? "0" : "") + sec + "s";
  }

  function parseMusicUrl(rawUrl) {
    const url = (rawUrl || "").trim();
    if (!url) return null;

    // 1. YouTube
    const ytMatch = url.match(
      /(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([a-zA-Z0-9_-]{11})/
    );
    if (ytMatch && ytMatch[1]) {
      const vid = ytMatch[1];
      return {
        platform: "youtube",
        embedUrl:
          "https://youtube.com" +
          vid +
          "?autoplay=1&loop=1&playlist=" +
          vid +
          "&playsinline=1&enablejsapi=1"
      };
    }

    // 2. Spotify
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
      "position:fixed;bottom:14px;left:14px;z-index:9998;display:none;flex-direction:column;gap:8px;max-width:310px;font-family:inherit;";

    dock.innerHTML = `
      <div id="nkMusicPlayerBox" style="display:none;background:rgba(15,10,30,0.95);border:1px solid #ff2a85;border-radius:14px;padding:10px;box-shadow:0 0 20px rgba(255,42,133,0.45);color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px;">
          <span id="nkMusicNowPlaying" style="color:#ff85c0;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:210px;">🎵 Nema aktivne pesme</span>
          <button id="nkMusicCloseBtn" style="background:none;border:none;color:#fff;font-size:16px;cursor:pointer;padding:0 4px;">✕</button>
        </div>

        <div id="nkMusicEmbedWrap" style="width:100%;border-radius:10px;overflow:hidden;background:#000;margin-bottom:6px;display:none;"></div>

        <button id="nkMusicUnmuteBtn" style="display:none;width:100%;padding:8px;margin-bottom:6px;border:none;border-radius:8px;background:linear-gradient(90deg,#00f5d4,#00bbf9);color:#090514;font-weight:800;font-size:12px;cursor:pointer;">
          🔊 UKLJUČI ZVUK PESME
        </button>

        <div id="nkMusicLockNotice" style="display:none;padding:8px;border-radius:8px;background:rgba(255,42,133,0.15);border:1px solid rgba(255,42,133,0.4);color:#ffd6e7;font-size:11px;text-align:center;"></div>

        <div id="nkMusicDjControls" style="display:none;flex-direction:column;gap:6px;">
          <input id="nkMusicUrlInput" type="text" placeholder="Nalepi YouTube ili Spotify link..." style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid #ff2a85;background:#1b1236;color:#fff;font-size:12px;outline:none;" />
          <div style="display:flex;gap:6px;">
            <button id="nkMusicPlayBtn" style="flex:1;padding:8px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff2a85,#9d4edd);color:#fff;font-weight:700;font-size:12px;cursor:pointer;">▶ Pusti svima</button>
            <button id="nkMusicStopBtn" style="padding:8px 10px;border:1px solid #ff4d4d;border-radius:8px;background:rgba(255,77,77,0.15);color:#ff8080;font-weight:700;font-size:12px;cursor:pointer;">⏹ Stop</button>
          </div>
        </div>
      </div>

      <button id="nkMusicToggleBtn" style="display:none;align-self:flex-start;padding:9px 14px;border-radius:999px;border:1px solid #ff2a85;background:rgba(20,12,40,0.92);color:#fff;font-weight:700;font-size:13px;cursor:pointer;box-shadow:0 0 15px rgba(255,42,133,0.5);align-items:center;gap:6px;">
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

    document.getElementById("nkMusicUnmuteBtn").onclick = function () {
      const iframe = document.getElementById("nkMusicIframe");
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage('{"event":"command","func":"unMute","args":""}', "*");
        iframe.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', "*");
      }
      this.style.display = "none";
    };

    document.getElementById("nkMusicPlayBtn").onclick = async function () {
      if (!canControlMusic()) return;
      if (isLockedByAnotherDj()) {
        alert("Sačekajte da se završi trenutna pesma (" + getRemainingLockText() + ")!");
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
        djId: getMyId(),
        djName: (currentUser && currentUser.name) || "VIP DJ",
        active: true,
        updatedAt: Date.now()
      };

      lastMusicId = payload.musicId;
      currentMusicData = payload;
      applyMusicState(payload, true);
      input.value = "";

      await fetch(DB_URL + "/room_music.json", {
        method: "PUT",
        body: JSON.stringify(payload)
      }).catch(() => {});
    };

    document.getElementById("nkMusicStopBtn").onclick = async function () {
      if (!canControlMusic() || typeof DB_URL === "undefined") return;
      if (isLockedByAnotherDj()) {
        alert("Ne možete zaustaviti tuđu pesmu dok ne istekne vreme (" + getRemainingLockText() + ")!");
        return;
      }

      const payload = {
        musicId: "stop_" + Date.now(),
        active: false,
        updatedAt: Date.now()
      };

      lastMusicId = payload.musicId;
      currentMusicData = payload;
      applyMusicState(payload, true);

      await fetch(DB_URL + "/room_music.json", {
        method: "PUT",
        body: JSON.stringify(payload)
      }).catch(() => {});
    };
  }

  function updatePanelVisibility() {
    const dock = document.getElementById("nkMusicDock");
    const box = document.getElementById("nkMusicPlayerBox");
    const djControls = document.getElementById("nkMusicDjControls");
    const lockNotice = document.getElementById("nkMusicLockNotice");
    const toggleBtn = document.getElementById("nkMusicToggleBtn");
    if (!dock || !box) return;

    const isVip8Plus = canControlMusic();
    const locked = isLockedByAnotherDj();

    toggleBtn.style.display = isVip8Plus ? "flex" : "none";

    if (isVip8Plus) {
      if (locked) {
        djControls.style.display = "none";
        lockNotice.style.display = "block";
        lockNotice.innerHTML =
          "🔒 Trenutno pušta <b>" +
          ((currentMusicData && currentMusicData.djName) || "DJ") +
          "</b><br>Sledeća promena za: <b>" +
          getRemainingLockText() +
          "</b>";
      } else {
        djControls.style.display = "flex";
        lockNotice.style.display = "none";
      }
    } else {
      djControls.style.display = "none";
      lockNotice.style.display = "none";
    }

