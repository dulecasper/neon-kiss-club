// === TEMA: KISS KISS STIL (KVADRATNA MREŽA OD 10 MESTA, LUKSUZNI RAMOVI, NOĆNA POZADINA) ===

// 1. Dodajemo luksuzni CSS dizajn inspirisan slikom
(function injectKissThemeCSS() {
  if (document.getElementById("kissThemeStyle")) return;
  const style = document.createElement("style");
  style.id = "kissThemeStyle";
  style.textContent = `
    body, .game-screen {
      background: radial-gradient(circle at 50% 20%, #1a3a6c 0%, #0b1938 45%, #050b1a 100%) !important;
      color: #fff !important;
      font-family: 'Segoe UI', Roboto, sans-serif !important;
    }

    /* Gornja traka sa novčićima i dugmićima */
    .top-bar {
      background: rgba(8, 18, 42, 0.85) !important;
      border-bottom: 1px solid rgba(100, 180, 255, 0.25) !important;
      backdrop-filter: blur(8px);
    }

    /* Pretvaramo okrugli sto u pravougaonu arenu sa 10 kvadratnih slotova (4 gore, 2 sredina, 4 dole) */
    .table-circle {
      width: 100% !important;
      max-width: 440px !important;
      height: 410px !important;
      border-radius: 22px !important;
      border: 1px solid rgba(120, 190, 255, 0.25) !important;
      background: radial-gradient(circle at 50% 45%, rgba(45, 110, 185, 0.35), rgba(8, 18, 45, 0.85)) !important;
      box-shadow: 0 0 35px rgba(0, 140, 255, 0.25) !important;
      margin: 10px auto !important;
      position: relative !important;
    }

    /* Kvadratni slotovi igrača kao na slici */
    .kiss-grid-seat {
      position: absolute !important;
      width: 78px !important;
      height: 78px !important;
      transform: translate(-50%, -50%) !important;
      border-radius: 16px !important;
      background: rgba(255, 255, 255, 0.08) !important;
      border: 2px solid rgba(150, 200, 255, 0.3) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      transition: transform 0.2s, box-shadow 0.2s !important;
      box-shadow: 0 4px 12px rgba(0,0,0,0.5) !important;
    }

    .kiss-grid-seat.occupied {
      border: 3px solid #ffd700 !important;
      box-shadow: 0 0 14px rgba(255, 215, 0, 0.6), inset 0 0 8px rgba(255, 42, 133, 0.5) !important;
      background: #101c3d !important;
    }

    .kiss-grid-seat.selected-target {
      border: 3px solid #ff2a85 !important;
      box-shadow: 0 0 22px #ff2a85 !important;
      transform: translate(-50%, -50%) scale(1.06) !important;
    }

    .kiss-slot-img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      border-radius: 13px !important;
      display: block !important;
    }

    .kiss-slot-emoji {
      font-size: 2.3rem !important;
    }

    .kiss-slot-plus {
      font-size: 2rem !important;
      color: rgba(255, 255, 255, 0.35) !important;
      font-weight: 300 !important;
    }

    /* Oznaka imena i bedža preko donje ivice slike */
    .kiss-slot-tag {
      position: absolute !important;
      bottom: -10px !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      background: linear-gradient(90deg, #1b0b3b, #4a1259) !important;
      border: 1px solid #ffd700 !important;
      border-radius: 10px !important;
      padding: 1px 6px !important;
      font-size: 0.68rem !important;
      font-weight: 800 !important;
      color: #fff !important;
      white-space: nowrap !important;
      display: flex !important;
      align-items: center !important;
      gap: 2px !important;
      z-index: 5 !important;
      box-shadow: 0 2px 6px rgba(0,0,0,0.8) !important;
    }

    .kiss-slot-tag svg {
      width: 16px !important;
      height: 16px !important;
    }

    /* Dugme "Povećajte šanse" u centru */
    .btn-boost-chance {
      background: linear-gradient(180deg, #8b46ff, #5b1fd6) !important;
      color: #fff !important;
      border: 1px solid #c59bff !important;
      border-radius: 20px !important;
      padding: 6px 14px !important;
      font-size: 0.78rem !important;
      font-weight: 700 !important;
      cursor: pointer !important;
      margin-top: 6px !important;
      box-shadow: 0 3px 10px rgba(123, 47, 247, 0.5) !important;
    }

    /* Poruke u četu u stilu kartica sa slike */
    .chat-box {
      background: rgba(8, 16, 38, 0.82) !important;
      border: 1px solid rgba(100, 180, 255, 0.25) !important;
      border-radius: 16px !important;
    }
    .sys-msg {
      background: linear-gradient(90deg, rgba(255, 42, 133, 0.25), rgba(123, 47, 247, 0.25)) !important;
      border-left: 3px solid #ffd700 !important;
      padding: 6px 10px !important;
      border-radius: 8px !important;
      margin: 4px 0 !important;
      color: #ffe6f2 !important;
    }
  `;
  document.head.appendChild(style);
})();

// 2. Koordinate za 10 kvadratnih slotova (4 gore, 2 levo/desno u sredini, 4 dole)
const KISS_SLOTS_POS = [
  { x: 14, y: 15 }, { x: 38, y: 15 }, { x: 62, y: 15 }, { x: 86, y: 15 }, // Gornji red (4 mesta)
  { x: 86, y: 50 },                                                       // Desno sredina (1 mesto)
  { x: 86, y: 85 }, { x: 62, y: 85 }, { x: 38, y: 85 }, { x: 14, y: 85 }, // Donji red (4 mesta)
  { x: 14, y: 50 }                                                        // Levo sredina (1 mesto)
];

// 3. Novo crtanje 10 kvadratnih slotova + prazna "+" mesta
renderTableSeats = function() {
  const container = document.getElementById("seatsContainer");
  if (!container) return;
  container.innerHTML = "";

  for (let idx = 0; idx < 10; idx++) {
    const pos = KISS_SLOTS_POS[idx];
    const p = players[idx];

    const slot = document.createElement("div");
    slot.className = "kiss-grid-seat" + (p ? " occupied" : "") + (p && selectedTargetPlayer && selectedTargetPlayer.id === p.id ? " selected-target" : "");
    slot.style.left = pos.x + "%";
    slot.style.top = pos.y + "%";

    if (p) {
      if (p.photoUrl) {
        const img = document.createElement("img");
        img.src = p.photoUrl;
        img.className = "kiss-slot-img";
        slot.appendChild(img);
      } else {
        const em = document.createElement("div");
      if (p.photoUrl && (p.photoUrl.startsWith("http") || p.photoUrl.startsWith("data:"))) {
  const img = document.createElement("img");
  img.src = p.photoUrl;
  img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:12px;";
  slot.appendChild(img);
} else {
  em.className = "kiss-slot-emoji";
  em.textContent = p.rankId === 16 ? "👑" : (p.avatar || (p.gender === "F" ? "💃" : "🕺"));
  slot.appendChild(em);
}
  
      }

      const tag = document.createElement("div");
      tag.className = "kiss-slot-tag";
      const badge = typeof getRankBadgeSVG === "function" ? getRankBadgeSVG(p.rankId) : "";
      tag.innerHTML = `${badge}<span>${p.name}</span>`;
      slot.appendChild(tag);

      slot.onclick = () => openPlayerProfile(p);
    } else {
      const plus = document.createElement("div");
      plus.className = "kiss-slot-plus";
      plus.textContent = "+";
      slot.appendChild(plus);
    }

    container.appendChild(slot);
  }

  // Dodaj dugme "Povećajte šanse ⬆️" u centar ispod dugmeta za flašu
  const centerEl = document.querySelector(".table-center");
  if (centerEl && !document.getElementById("btnBoostChance")) {
    const boostBtn = document.createElement("button");
    boostBtn.type = "button";
    boostBtn.id = "btnBoostChance";
    boostBtn.className = "btn-boost-chance";
    boostBtn.innerHTML = "Povećajte šanse ⬆️ 1";
    boostBtn.onclick = function() {
      if (currentUser && currentUser.coins !== Infinity && currentUser.coins < 50) {
        alert("Potrebno je 50 novčića za povećanje šanse!");
        return;
      }
      if (currentUser && currentUser.coins !== Infinity) {
        currentUser.coins -= 50;
        updateHeaderUI();
      }
      if (typeof sendLiveMessage === "function") {
        sendLiveMessage("SYSTEM", "⬆️ " + currentUser.name + " je povećao svoje šanse za sledeći krug!");
      }
    };
    centerEl.appendChild(boostBtn);
  }
};

// 4. Prilagođavanje ugla flaše novim kvadratnim pozicijama
calculateBottleAngle = function(targetIndex, totalPlayers, prevRotation) {
  const pos = KISS_SLOTS_POS[targetIndex] || { x: 50, y: 15 };
  const dx = pos.x - 50;
  const dy = pos.y - 50;
  const rad = Math.atan2(dy, dx);
  const degFromRight = rad * (180 / Math.PI);
  // Emotikon 🍾 na 0° gleda ulevo (180°), pa podešavamo tačan ugao ka slotu
  const desiredMod = (degFromRight + 180 + 360) % 360;
  const currentMod = ((prevRotation % 360) + 360) % 360;
  let delta = desiredMod - currentMod;
  if (delta <= 0) delta += 360;
  return prevRotation + 1440 + delta;
};

if (currentUser) renderTableSeats();
// === ČET: VIDLJIVIH ZADNJIH 9 PORUKA + LISTANJE UNAZAD ===
(function setupScrollableChat9() {
  const chatCss = document.createElement("style");
  chatCss.textContent = `
    #publicMessages {
      max-height: 245px !important;
      overflow-y: auto !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 4px !important;
      padding-right: 4px !important;
      scroll-behavior: smooth !important;
    }
    #publicMessages::-webkit-scrollbar {
      width: 5px;
    }
    #publicMessages::-webkit-scrollbar-thumb {
      background: rgba(255, 42, 133, 0.7);
      border-radius: 10px;
    }
  `;
  document.head.appendChild(chatCss);

  // Automatsko spuštanje na najnoviju poruku osim ako korisnik lista unazad
  const listEl = document.getElementById("publicMessages");
  if (listEl) {
    const observer = new MutationObserver(() => {
      const isNearBottom = (listEl.scrollHeight - listEl.scrollTop - listEl.clientHeight) < 80;
      if (isNearBottom) {
        listEl.scrollTop = listEl.scrollHeight;
      }
    });
    observer.observe(listEl, { childList: true });
  }
})();
// === ŽIVI SAT ZA ODBROJAVANJE DNEVNIH NOVČIĆA (24H) + UPIS U BAZU ===
(function fixDailyBonusTimer() {
  const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 sata
  const BONUS_AMOUNT = 200;

  function getBonusStorageKey() {
    if (!currentUser) return "nkc_last_bonus_guest";
    return "nkc_last_bonus_" + (currentUser.storageKey || currentUser.name);
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  function updateDailyButton() {
    const btn = document.getElementById("btnDailyBonus") || document.querySelector("[id*='Daily'], [id*='Bonus']");
    if (!btn || !currentUser) return;

    const lastClaim = Number(localStorage.getItem(getBonusStorageKey()) || 0);
    const elapsed = Date.now() - lastClaim;
    const remaining = COOLDOWN_MS - elapsed;

    if (remaining <= 0) {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.style.cursor = "pointer";
      btn.textContent = `🎁 Dnevni bonus (+${BONUS_AMOUNT} 🪙)`;
    } else {
      btn.disabled = true;
      btn.style.opacity = "0.75";
      btn.style.cursor = "not-allowed";
      btn.textContent = `⏳ Bonus za: ${formatCountdown(remaining)}`;
    }
  }

  // Povezivanje klika na dugme za dnevne novčiće
  setTimeout(() => {
    const btn = document.getElementById("btnDailyBonus") || document.querySelector("[id*='Daily'], [id*='Bonus']");
    if (btn) {
      btn.onclick = async function() {
        const lastClaim = Number(localStorage.getItem(getBonusStorageKey()) || 0);
        if (Date.now() - lastClaim < COOLDOWN_MS) return;

        localStorage.setItem(getBonusStorageKey(), String(Date.now()));
        if (currentUser.coins !== Infinity) {
          currentUser.coins = (Number(currentUser.coins) || 0) + BONUS_AMOUNT;
          updateHeaderUI();
          if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
            await fetch(DB_URL + "/players/" + myDbKey + "/coins.json", {
              method: "PUT",
              body: JSON.stringify(currentUser.coins)
            }).catch(() => {});
          }
        }
        if (typeof sendLiveMessage === "function") {
          sendLiveMessage("SYSTEM", `🎁 ${currentUser.name} je preuzeo dnevni bonus od +${BONUS_AMOUNT} 🪙!`);
        }
        updateDailyButton();
      };
    }
  }, 600);

  // Odbrojavanje svake sekunde
  setInterval(updateDailyButton, 1000);
})();

// === ŽIVI SAT ZA ODBROJAVANJE DNEVNIH NOVČIĆA (24H) + UPIS U BAZU ===
(function fixDailyBonusTimer() {
  const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 sata
  const BONUS_AMOUNT = 200;

  function getBonusStorageKey() {
    if (!currentUser) return "nkc_last_bonus_guest";
    return "nkc_last_bonus_" + (currentUser.storageKey || currentUser.name);
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const s = String(totalSec % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  function updateDailyButton() {
    const btn = document.getElementById("btnDailyBonus") || document.querySelector("[id*='Daily'], [id*='Bonus']");
    if (!btn || !currentUser) return;

    const lastClaim = Number(localStorage.getItem(getBonusStorageKey()) || 0);
    const elapsed = Date.now() - lastClaim;
    const remaining = COOLDOWN_MS - elapsed;

    if (remaining <= 0) {
      btn.disabled = false;
      btn.style.opacity = "1";
      btn.style.cursor = "pointer";
      btn.textContent = `🎁 Dnevni bonus (+${BONUS_AMOUNT} 🪙)`;
    } else {
      btn.disabled = true;
      btn.style.opacity = "0.75";
      btn.style.cursor = "not-allowed";
      btn.textContent = `⏳ Bonus za: ${formatCountdown(remaining)}`;
    }
  }

  // Povezivanje klika na dugme za dnevne novčiće
  setTimeout(() => {
    const btn = document.getElementById("btnDailyBonus") || document.querySelector("[id*='Daily'], [id*='Bonus']");
    if (btn) {
      btn.onclick = async function() {
        const lastClaim = Number(localStorage.getItem(getBonusStorageKey()) || 0);
        if (Date.now() - lastClaim < COOLDOWN_MS) return;

        localStorage.setItem(getBonusStorageKey(), String(Date.now()));
        if (currentUser.coins !== Infinity) {
          currentUser.coins = (Number(currentUser.coins) || 0) + BONUS_AMOUNT;
          updateHeaderUI();
          if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
            await fetch(DB_URL + "/players/" + myDbKey + "/coins.json", {
              method: "PUT",
              body: JSON.stringify(currentUser.coins)
            }).catch(() => {});
          }
        }
        if (typeof sendLiveMessage === "function") {
          sendLiveMessage("SYSTEM", `🎁 ${currentUser.name} je preuzeo dnevni bonus od +${BONUS_AMOUNT} 🪙!`);
        }
        updateDailyButton();
      };
    }
  }, 600);

  // Odbrojavanje svake sekunde
  setInterval(updateDailyButton, 1000);
})();
// === DUGME ZA DNEVNE NOVČIĆE (24H SAT) U GORNJOJ TRACI + ŽIVI SAT LIGE ===
(function createLiveDailyBonusButton() {
  const COOLDOWN_MS = 24 * 60 * 60 * 1000;
  const BONUS_AMOUNT = 200;

  // 1. Napravi dugme za dnevne novčiće pored novčanika ako ne postoji
  const topControls = document.querySelector(".top-controls");
  if (topControls && !document.getElementById("btnDailyBonus")) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnDailyBonus";
    btn.style.cssText = "background:linear-gradient(90deg,#00c853,#009624);color:#fff;border:1px solid #a5ffcf;padding:6px 10px;border-radius:8px;font-weight:bold;font-size:0.82rem;cursor:pointer;";
    btn.textContent = "🎁 Dnevni bonus";
    topControls.insertBefore(btn, topControls.firstChild);
  }

  // 2. Odbrojavanje svake sekunde za dnevne novčiće + klik za preuzimanje
  setInterval(() => {
    const btn = document.getElementById("btnDailyBonus");
    if (!btn || !currentUser) return;

    const key = "nkc_last_bonus_" + (currentUser.storageKey || currentUser.name);
    const lastClaim = Number(localStorage.getItem(key) || 0);
    const remaining = COOLDOWN_MS - (Date.now() - lastClaim);

    if (remaining <= 0) {
      btn.disabled = false;
      btn.style.background = "linear-gradient(90deg,#00c853,#009624)";
      btn.style.cursor = "pointer";
      btn.textContent = `🎁 +${BONUS_AMOUNT} 🪙`;
      btn.onclick = async () => {
        if (Date.now() - Number(localStorage.getItem(key) || 0) < COOLDOWN_MS) return;
        localStorage.setItem(key, String(Date.now()));
        if (currentUser.coins !== Infinity) {
          currentUser.coins = (Number(currentUser.coins) || 0) + BONUS_AMOUNT;
          updateHeaderUI();
          if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
            await fetch(DB_URL + "/players/" + myDbKey + "/coins.json", {
              method: "PUT",
              body: JSON.stringify(currentUser.coins)
            }).catch(() => {});
          }
        }
        if (typeof sendLiveMessage === "function") {
          sendLiveMessage("SYSTEM", `🎁 ${currentUser.name} je preuzeo dnevni bonus od +${BONUS_AMOUNT} 🪙!`);
        }
      };
    } else {
      btn.disabled = true;
      btn.style.background = "rgba(255,255,255,0.12)";
      btn.style.cursor = "not-allowed";
      const totalSec = Math.floor(remaining / 1000);
      const h = String(Math.floor(totalSec / 3600)).padStart(2, "0");
      const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
      const s = String(totalSec % 60).padStart(2, "0");
      btn.textContent = `⏳ ${h}:${m}:${s}`;
    }

    // 3. Pokreni i sat za Ligu klanova (leagueTimer) do ponoći
    const leagueEl = document.getElementById("leagueTimer");
    if (leagueEl) {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
      const diff = Math.max(0, Math.floor((midnight - now) / 1000));
      const lh = String(Math.floor(diff / 3600)).padStart(2, "0");
      const lm = String(Math.floor((diff % 3600) / 60)).padStart(2, "0");
      const ls = String(diff % 60).padStart(2, "0");
      leagueEl.textContent = `${lh}:${lm}:${ls}`;
    }
  }, 1000);
})();
// === OTKLJUČAVANJE GIF FAJLOVA NA ANDROIDU + UNOS GIF LINKA ===
const origOpenProfForGif2 = openPlayerProfile;
openPlayerProfile = async function(p) {
  await origOpenProfForGif2(p);

  const actions = document.getElementById("profActions");
  const fileInput = actions ? actions.querySelector("input[type='file']") : null;
  if (!actions || !fileInput) return;

  // "*/*" tera Android tablet da otvori pravi menadžer fajlova gde se vide svi .gif fajlovi!
  fileInput.removeAttribute("accept");
  fileInput.setAttribute("accept", "*/*");

  fileInput.onchange = function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const isGif = file.type === "image/gif" || /\.gif$/i.test(file.name);

    if (isGif) {
      if (file.size > 2500000) {
        alert("GIF fajl je prevelik (maksimum je 2.5 MB). Izaberi manji GIF ili nalepi GIF link!");
        return;
      }
      const reader = new FileReader();
      reader.onload = async function(ev) {
        const gifDataUrl = ev.target.result;
        currentUser.photoUrl = gifDataUrl;
        if (currentUser.storageKey) {
          localStorage.setItem("nkc_custom_pic_" + currentUser.storageKey, gifDataUrl);
        }
        renderTableSeats();
        openPlayerProfile(currentUser);
        if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
          try {
            await fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
              method: "PUT",
              body: JSON.stringify(gifDataUrl)
            });
          } catch (err) {}
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    // Za obične slike (JPG/PNG)
    const reader = new FileReader();
    reader.onload = function(ev) {
      const img = new Image();
      img.onload = async function() {
        const canvas = document.createElement("canvas");
        const size = 180;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.8);
        currentUser.photoUrl = compressedDataUrl;
        if (currentUser.storageKey) {
          localStorage.setItem("nkc_custom_pic_" + currentUser.storageKey, compressedDataUrl);
        }
        renderTableSeats();
        openPlayerProfile(currentUser);
        if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
          try {
            await fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
              method: "PUT",
              body: JSON.stringify(compressedDataUrl)
            });
          } catch (err) {}
        }
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  // Dodaj i dugme za direktan GIF link (URL)
  if (!document.getElementById("btnSetGifUrl")) {
    const urlBtn = document.createElement("button");
    urlBtn.type = "button";
    urlBtn.id = "btnSetGifUrl";
    urlBtn.className = "btn-neon-cyan full-width";
    urlBtn.style.marginTop = "8px";
    urlBtn.textContent = "🎞️ Nalepi link od GIF-a (URL)";
    urlBtn.onclick = async function() {
      const url = prompt("Nalepi direktan link do GIF slike (završava se na .gif):");
      if (!url || !url.trim()) return;
      const cleanUrl = url.trim();
      currentUser.photoUrl = cleanUrl;
      if (currentUser.storageKey) {
        localStorage.setItem("nkc_custom_pic_" + currentUser.storageKey, cleanUrl);
      }
      renderTableSeats();
      openPlayerProfile(currentUser);
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        try {
          await fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
            method: "PUT",
            body: JSON.stringify(cleanUrl)
          });
        } catch (err) {}
      }
    };
    actions.insertBefore(urlBtn, actions.children[2] || null);
  }
};
// === OBAVEZNA 18+ PROVERA GODINA SA LINKOM KA PRAVILIMA KORIŠĆENJA ===
(function enforce18PlusGateWithTerms() {
  if (localStorage.getItem("nkc_underage_blocked") === "true") {
    document.body.innerHTML = `
      <div style="min-height:100vh;display:flex;align-items:center;justify-content:center;background:#090414;color:#fff;text-align:center;padding:24px;font-family:sans-serif;">
        <div style="max-width:400px;background:rgba(255,23,68,0.15);border:2px solid #ff1744;border-radius:18px;padding:24px;">
          <div style="font-size:3.5rem;margin-bottom:10px;">🔞</div>
          <h2 style="color:#ff1744;margin-bottom:10px;">Pristup zabranjen</h2>
          <p style="line-height:1.5;opacity:0.9;">Ovaj klub je namenjen isključivo punoletnim osobama (18+). Pristup maloletnim licima nije dozvoljen.</p>
        </div>
      </div>
    `;
    return;
  }

  if (localStorage.getItem("nkc_age_verified_18") === "true") return;

  const gate = document.createElement("div");
  gate.id = "ageGateOverlay";
  gate.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(6,8,22,0.97);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(10px);";
  gate.innerHTML = `
    <div style="max-width:410px;width:100%;background:linear-gradient(160deg,#161036,#2a0d3d);border:2px solid #ff2a85;border-radius:20px;padding:24px;text-align:center;color:#fff;box-shadow:0 0 30px rgba(255,42,133,0.5);">
      <div style="font-size:3.2rem;margin-bottom:6px;">🔞</div>
      <h2 style="margin:0 0 8px;color:#fff;">Potvrda punoletstva (18+)</h2>
      <p style="font-size:0.9rem;opacity:0.85;margin-bottom:16px;">Za ulazak u <strong>Neon Kiss Club</strong> moraš imati najmanje 18 godina. Unesi svoj datum rođenja:</p>
      
      <div style="display:flex;gap:8px;justify-content:center;margin-bottom:14px;">
        <input type="number" id="ageDay" placeholder="Dan" min="1" max="31" style="width:75px;padding:10px;border-radius:10px;border:1px solid #00f0ff;background:#0d0924;color:#fff;text-align:center;font-size:1rem;" />
        <input type="number" id="ageMonth" placeholder="Mesec" min="1" max="12" style="width:85px;padding:10px;border-radius:10px;border:1px solid #00f0ff;background:#0d0924;color:#fff;text-align:center;font-size:1rem;" />
        <input type="number" id="ageYear" placeholder="Godina" min="1930" max="2026" style="width:105px;padding:10px;border-radius:10px;border:1px solid #00f0ff;background:#0d0924;color:#fff;text-align:center;font-size:1rem;" />
      </div>

      <label style="display:flex;align-items:flex-start;gap:8px;text-align:left;font-size:0.82rem;opacity:0.9;margin-bottom:16px;cursor:pointer;">
        <input type="checkbox" id="ageConfirmCheck" style="margin-top:3px;transform:scale(1.2);" />
        <span>Potvrđujem pod punom odgovornošću da imam 18 ili više godina i prihvatam <a href="terms.html" target="_blank" style="color:#00f0ff;text-decoration:underline;">Pravila korišćenja (18+) i Politiku privatnosti</a>.</span>
      </label>

      <button type="button" id="btnVerifyAge" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(90deg,#ff2a85,#7b2ff7);color:#fff;font-weight:bold;font-size:1rem;cursor:pointer;box-shadow:0 0 15px rgba(255,42,133,0.6);">
        ✅ Potvrdi i uđi u klub
      </button>
    </div>
  `;
  document.body.appendChild(gate);

  document.getElementById("btnVerifyAge").onclick = function() {
    const d = parseInt(document.getElementById("ageDay").value, 10);
    const m = parseInt(document.getElementById("ageMonth").value, 10);
    const y = parseInt(document.getElementById("ageYear").value, 10);
    const checked = document.getElementById("ageConfirmCheck").checked;

    if (!d || !m || !y || d < 1 || d > 31 || m < 1 || m > 12 || y < 1930 || y > 2026) {
      alert("Unesi ispravan datum rođenja (Dan, Mesec, Godina)!");
      return;
    }
    if (!checked) {
      alert("Moraš štiklirati potvrdu da imaš 18 ili više godina!");
      return;
    }

    const today = new Date();
    let age = today.getFullYear() - y;
    const monthDiff = (today.getMonth() + 1) - m;
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
      age--;
    }

    if (age < 18) {
      localStorage.setItem("nkc_underage_blocked", "true");
      alert("🔞 Žao nam je, osobama mlađim od 18 godina ulaz u klub je zabranjen!");
      location.reload();
      return;
    }

    localStorage.setItem("nkc_age_verified_18", "true");
    gate.remove();
  };
})();
// === PRIORITET PRAVE SLIKE SA PROFILA IZNAD PODRAZUMEVANOG AVATARA ===
setInterval(async () => {
  if (typeof DB_URL === "undefined" || !Array.isArray(players)) return;
  try {
    const res = await fetch(DB_URL + "/players.json");
    const dbPlayers = await res.json();
    if (!dbPlayers) return;

    let changed = false;
    players.forEach(p => {
      const dbKey = (p.id === "me" && typeof myDbKey !== "undefined") ? myDbKey : p.id;
      const dbUser = dbPlayers[dbKey];
      const realPic = (p.id === "me" && currentUser && currentUser.photoUrl)
        ? currentUser.photoUrl
        : (dbUser && dbUser.photoUrl ? dbUser.photoUrl : "");

      if (realPic && p.photoUrl !== realPic) {
        p.photoUrl = realPic;
        if (p.id === "me" && currentUser) currentUser.photoUrl = realPic;
        changed = true;
      }
    });

    if (changed && typeof renderTableSeats === "function") {
      renderTableSeats();
    }
  } catch (e) {}
}, 2000);
// === TRAJNO PAMĆENJE SLIKA IGRAČA (ZAUSTAVLJA BLINKANJE AVATAR/SLIKA) ===
const savedMemberPhotos = {};

const origRenderNoBlink = renderTableSeats;
renderTableSeats = function() {
  if (Array.isArray(players)) {
    players.forEach(p => {
      const key = (p.id === "me" && typeof myDbKey !== "undefined") ? myDbKey : p.id;
      if (p.photoUrl) {
        savedMemberPhotos[key] = p.photoUrl;
      } else if (savedMemberPhotos[key]) {
        p.photoUrl = savedMemberPhotos[key];
      }
      if (p.id === "me" && currentUser && currentUser.photoUrl) {
        p.photoUrl = currentUser.photoUrl;
        savedMemberPhotos[key] = currentUser.photoUrl;
      }
    });
  }
  origRenderNoBlink();
};
// === ZAKLJUČAVANJE IMENA "BOSS" ISPOD KRUNE I U FIREBASE BAZI ===
(function lockBossTitleUnderCrown() {
  function applyBossLabel() {
    if (typeof currentUser !== "undefined" && currentUser && (currentUser.rankId === 99 || currentUser.coins === Infinity)) {
      currentUser.name = "BOSS";
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        fetch(DB_URL + "/players/" + myDbKey + "/name.json", {
          method: "PUT",
          body: JSON.stringify("BOSS")
        }).catch(() => {});
      }
    }
    if (Array.isArray(players)) {
      players.forEach((p, idx) => {
        if (p.rankId === 99 || p.coins === Infinity || p.coins === "INF") {
          p.name = "BOSS";
          const slot = document.querySelectorAll(".kiss-grid-seat.occupied")[idx];
          const span = slot ? slot.querySelector(".kiss-slot-tag span") : null;
          if (span && span.textContent !== "BOSS") {
            span.textContent = "BOSS";
          }
        }
      });
    }
  }

  applyBossLabel();
  setInterval(applyBossLabel, 1500);
})();
// === OTVARANJE "MOJ PROFIL", "PRODAVNICA" I "RAMOVI" KAO POSEBNIH VELIKIH PROZORA ===
(function upgradeModalsToFullScreens() {
  const fullScreenStyle = document.createElement("style");
  fullScreenStyle.textContent = `
    #profileModal, #shopModal, #framesModal {
      padding: 10px !important;
      background: rgba(5, 8, 22, 0.96) !important;
      backdrop-filter: blur(10px) !important;
      z-index: 99985 !important;
    }

    #profileModal .modal-content,
    #shopModal .modal-content,
    #framesModal .modal-content {
      max-width: 820px !important;
      width: 100% !important;
      height: 94vh !important;
      max-height: 94vh !important;
      margin: 0 auto !important;
      border-radius: 18px !important;
      border: 1px solid #00f0ff !important;
      background: linear-gradient(180deg, #111827 0%, #090d16 100%) !important;
      display: flex !important;
      flex-direction: column !important;
      overflow-y: auto !important;
      padding: 16px !important;
      box-sizing: border-box !important;
      box-shadow: 0 0 30px rgba(0, 240, 255, 0.25) !important;
    }

    /* Uredno zaglavlje svakog prozora sa dugmetom "✖ Nazad za sto" */
    .nkc-fullscreen-bar {
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      padding-bottom: 12px !important;
      margin-bottom: 14px !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.15) !important;
      position: sticky !important;
      top: 0 !important;
      background: #111827 !important;
      z-index: 10 !important;
    }

    .nkc-fullscreen-title {
      font-size: 1.15rem !important;
      font-weight: 800 !important;
      color: #fff !important;
    }

    .nkc-fullscreen-close {
      background: #ff1744 !important;
      color: #fff !important;
      border: none !important;
      border-radius: 10px !important;
      padding: 7px 14px !important;
      font-weight: 800 !important;
      font-size: 0.85rem !important;
      cursor: pointer !important;
    }
  `;
  document.head.appendChild(fullScreenStyle);

  const modalConfigs = [
    { id: "profileModal", title: "👤 Profil igrača" },
    { id: "shopModal", title: "🛒 VIP & Novčići Prodavnica" },
    { id: "framesModal", title: "🖼️ Luksuzni Ramovi Avatara" }
  ];

  modalConfigs.forEach(cfg => {
    const modal = document.getElementById(cfg.id);
    if (!modal) return;
    const content = modal.querySelector(".modal-content");
    if (!content) return;

    // Sakrij staro malo X dugme ako postoji da ne duplira
    const oldClose = content.querySelector(".close-modal, .btn-close, [id*='close']");
    if (oldClose) oldClose.style.display = "none";

    // Dodaj veliko gornje zaglavlje sa dugmetom "✖ Nazad za sto"
    if (!content.querySelector(".nkc-fullscreen-bar")) {
      const topBar = document.createElement("div");
      topBar.className = "nkc-fullscreen-bar";
      topBar.innerHTML = `
        <span class="nkc-fullscreen-title">${cfg.title}</span>
        <button type="button" class="nkc-fullscreen-close">✖ Nazad za sto</button>
      `;
      topBar.querySelector(".nkc-fullscreen-close").onclick = () => {
        modal.classList.remove("active");
        modal.style.display = "";
      };
      content.insertBefore(topBar, content.firstChild);
    }
  });
})();
// === DNEVNI BONUS PODIGNUT NA 1.000 NOVČIĆA DNEVNO ===
(function setDailyBonusTo1000() {
  const COOLDOWN_MS = 24 * 60 * 60 * 1000;
  const NEW_BONUS = 1000;

  setInterval(() => {
    const btn = document.getElementById("btnDailyBonus");
    if (!btn || typeof currentUser === "undefined" || !currentUser) return;

    const key = "nkc_last_bonus_" + (currentUser.storageKey || currentUser.name);
    const lastClaim = Number(localStorage.getItem(key) || 0);
    const remaining = COOLDOWN_MS - (Date.now() - lastClaim);

    if (remaining <= 0) {
      btn.textContent = `🎁 +${NEW_BONUS} 🪙`;
      btn.onclick = async () => {
        if (Date.now() - Number(localStorage.getItem(key) || 0) < COOLDOWN_MS) return;
        localStorage.setItem(key, String(Date.now()));
        if (currentUser.coins !== Infinity) {
          currentUser.coins = (Number(currentUser.coins) || 0) + NEW_BONUS;
          if (typeof updateHeaderUI === "function") updateHeaderUI();
          if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
            await fetch(DB_URL + "/players/" + myDbKey + "/coins.json", {
              method: "PUT",
              body: JSON.stringify(currentUser.coins)
            }).catch(() => {});
          }
        }
        if (typeof sendLiveMessage === "function") {
          sendLiveMessage("SYSTEM", `🎁 ${currentUser.name} je preuzeo dnevni bonus od +${NEW_BONUS} 🪙!`);
        }
      };
    }
  }, 500);
})();
// === OBAVEZNO PRIKAZIVANJE 18+ PROZORA PRE SVAKE PRIJAVE / REGISTRACIJE ===
(function alwaysShow18GateBeforeLogin() {
  function showGateIfNotLoggedIn() {
    if (localStorage.getItem("nkc_underage_blocked") === "true") return;
    const isLogged = (typeof currentUser !== "undefined" && currentUser) || localStorage.getItem("nkc_active_session");
    if (isLogged) return;

    // Ako se 18+ prozor još nije prikazao u ovoj sesiji prijave, prikaži ga odmah preko ekrana za prijavu
    if (sessionStorage.getItem("nkc_session_18_ok") === "true") return;
    if (document.getElementById("ageGateOverlay")) return;

    const gate = document.createElement("div");
    gate.id = "ageGateOverlay";
    gate.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(6,8,22,0.97);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(10px);";
    gate.innerHTML = `
      <div style="max-width:410px;width:100%;background:linear-gradient(160deg,#161036,#2a0d3d);border:2px solid #ff2a85;border-radius:20px;padding:24px;text-align:center;color:#fff;box-shadow:0 0 30px rgba(255,42,133,0.5);">
        <div style="font-size:3.2rem;margin-bottom:6px;">🔞</div>
        <h2 style="margin:0 0 8px;color:#fff;">Potvrda punoletstva (18+)</h2>
        <p style="font-size:0.9rem;opacity:0.85;margin-bottom:16px;">Za ulazak u <strong>Neon Kiss Club</strong> moraš imati najmanje 18 godina. Unesi svoj datum rođenja:</p>
        
        <div style="display:flex;gap:8px;justify-content:center;margin-bottom:14px;">
          <input type="number" id="ageDay" placeholder="Dan" min="1" max="31" style="width:75px;padding:10px;border-radius:10px;border:1px solid #00f0ff;background:#0d0924;color:#fff;text-align:center;font-size:1rem;" />
          <input type="number" id="ageMonth" placeholder="Mesec" min="1" max="12" style="width:85px;padding:10px;border-radius:10px;border:1px solid #00f0ff;background:#0d0924;color:#fff;text-align:center;font-size:1rem;" />
          <input type="number" id="ageYear" placeholder="Godina" min="1930" max="2026" style="width:105px;padding:10px;border-radius:10px;border:1px solid #00f0ff;background:#0d0924;color:#fff;text-align:center;font-size:1rem;" />
        </div>

        <label style="display:flex;align-items:flex-start;gap:8px;text-align:left;font-size:0.82rem;opacity:0.9;margin-bottom:16px;cursor:pointer;">
          <input type="checkbox" id="ageConfirmCheck" style="margin-top:3px;transform:scale(1.2);" />
          <span>Potvrđujem pod punom odgovornošću da imam 18 ili više godina i prihvatam <a href="terms.html" target="_blank" style="color:#00f0ff;text-decoration:underline;">Pravila korišćenja (18+) i Politiku privatnosti</a>.</span>
        </label>

        <button type="button" id="btnVerifyAge" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(90deg,#ff2a85,#7b2ff7);color:#fff;font-weight:bold;font-size:1rem;cursor:pointer;box-shadow:0 0 15px rgba(255,42,133,0.6);">
          ✅ Potvrdi i nastavi na prijavu
        </button>
      </div>
    `;
    document.body.appendChild(gate);

    document.getElementById("btnVerifyAge").onclick = function() {
      const d = parseInt(document.getElementById("ageDay").value, 10);
      const m = parseInt(document.getElementById("ageMonth").value, 10);
      const y = parseInt(document.getElementById("ageYear").value, 10);
      const checked = document.getElementById("ageConfirmCheck").checked;

      if (!d || !m || !y || d < 1 || d > 31 || m < 1 || m > 12 || y < 1930 || y > 2026) {
        alert("Unesi ispravan datum rođenja (Dan, Mesec, Godina)!");
        return;
      }
      if (!checked) {
        alert("Moraš štiklirati potvrdu da imaš 18 ili više godina!");
        return;
      }

      const today = new Date();
      let age = today.getFullYear() - y;
      const monthDiff = (today.getMonth() + 1) - m;
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < d)) {
        age--;
      }

      if (age < 18) {
        localStorage.setItem("nkc_underage_blocked", "true");
        alert("🔞 Žao nam je, osobama mlađim od 18 godina ulaz u klub je zabranjen!");
        location.reload();
        return;
      }

      sessionStorage.setItem("nkc_session_18_ok", "true");
      localStorage.setItem("nkc_age_verified_18", "true");
      gate.remove();
    };
  }

  showGateIfNotLoggedIn();
  setInterval(showGateIfNotLoggedIn, 1000);
})();
