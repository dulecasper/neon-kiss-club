// === LIVE SYNC (FLAŠA, POKLONI SA SKIDANJEM NOVCA, VEĆE IKONE I PROŠIRENI PROFIL) ===
let lastHandledEventId = "";

// 1. Povećanje krugova, slika i 3D bedževa direktno pri crtanju stola
const origRenderSeatsBig = renderTableSeats;
renderTableSeats = function() {
  origRenderSeatsBig();
  const table = document.getElementById("tableCircle");
  if (table) {
    table.style.width = "480px";
    table.style.height = "480px";
    table.style.maxWidth = "92vw";
    table.style.maxHeight = "92vw";
  }
  document.querySelectorAll(".seat").forEach(seat => {
    seat.style.width = "125px";
  });
  document.querySelectorAll(".avatar-ring").forEach(ring => {
    ring.style.width = "88px";
    ring.style.height = "88px";
    ring.style.fontSize = "2.8rem";
    ring.style.borderWidth = "4px";
    ring.style.boxShadow = "0 0 20px rgba(255, 42, 133, 0.85)";
  });
  document.querySelectorAll(".seat-name").forEach(n => {
    n.style.fontSize = "1rem";
    n.style.fontWeight = "800";
    n.style.marginTop = "6px";
  });
  document.querySelectorAll(".seat-rank").forEach(r => {
    r.style.fontSize = "0.9rem";
    r.style.padding = "4px 10px";
    r.style.marginTop = "4px";
  });
  document.querySelectorAll(".seat-rank svg").forEach(svg => {
    svg.setAttribute("width", "38");
    svg.setAttribute("height", "38");
    svg.style.width = "38px";
    svg.style.height = "38px";
  });
  const bottle = document.getElementById("bottle");
  if (bottle) bottle.style.fontSize = "4.6rem";
};
if (currentUser) renderTableSeats();

// 2. Vrtenje flaše uživo
document.getElementById("btnSpin").onclick = async function() {
  const otherPlayers = players.filter(p => p.id !== "me");
  if (otherPlayers.length === 0) {
    alert("Sačekaj da uđe još bar jedan igrač za sto!");
    return;
  }
  const target = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
  const targetDbId = target.id;
  const targetIndex = players.findIndex(p => p.id === targetDbId);
  const targetAngle = targetIndex * (360 / players.length);
  currentRotation += 1440 + (targetAngle - (currentRotation % 360));

  document.getElementById("bottleWrapper").style.transform = "rotate(" + currentRotation + "deg)";
  const actionBar = document.getElementById("actionBar");
  const giftTray = document.getElementById("giftTray");
  actionBar.classList.add("hidden");
  actionBar.style.display = "none";
  giftTray.classList.add("hidden");

  if (typeof DB_URL !== "undefined") {
    fetch(DB_URL + "/room_event.json", {
      method: "PUT",
      body: JSON.stringify({
        eventId: "spin_" + Date.now() + "_" + Math.random(),
        type: "SPIN",
        fromId: myDbKey,
        fromName: currentUser.name,
        targetId: targetDbId,
        targetName: target.name,
        time: Date.now()
      })
    }).catch(() => {});
  }

  setTimeout(() => {
    selectedTargetPlayer = target;
    renderTableSeats();
    actionBar.classList.remove("hidden");
    actionBar.style.display = "block";
    document.getElementById("actionPrompt").innerHTML =
      "Flaša je pokazala na: <strong>" + target.name + "</strong> (" + getRankLabel(target.rankId, target.gender) + ")";

    const btnKiss = document.getElementById("btnKiss");
    btnKiss.style.display = (currentUser.gender === target.gender) ? "none" : "inline-block";
  }, 3300);
};

// 3. Poljubac uživo + upis poena u bazu
document.getElementById("btnKiss").onclick = async function() {
  if (!selectedTargetPlayer) return;
  if (currentUser.gender === selectedTargetPlayer.gender) {
    alert("Igrači istog pola ne mogu da se poljube!");
    return;
  }

  triggerViberKissAnimation("💋");
  if (currentUser.points !== Infinity) {
    currentUser.points += 50;
    checkAutoRankUp();
    if (typeof DB_URL !== "undefined" && myDbKey) {
      await fetch(DB_URL + "/players/" + myDbKey + ".json", {
        method: "PATCH",
        body: JSON.stringify({ points: currentUser.points, rankId: currentUser.rankId })
      }).catch(() => {});
    }
  }
  if (leagueDay === 2 && currentUser.rankId !== 12) addClanLeaguePoints(currentUser.clan, 100);

  if (typeof DB_URL !== "undefined") {
    const targetDbId = selectedTargetPlayer.id;
    fetch(DB_URL + "/players/" + targetDbId + "/kissesReceived.json")
      .then(r => r.json())
      .then(cnt => {
        fetch(DB_URL + "/players/" + targetDbId + "/kissesReceived.json", {
          method: "PUT",
          body: JSON.stringify((Number(cnt) || 0) + 1)
        });
      }).catch(() => {});

    fetch(DB_URL + "/room_event.json", {
      method: "PUT",
      body: JSON.stringify({
        eventId: "kiss_" + Date.now() + "_" + Math.random(),
        type: "ANIM",
        emoji: "💋",
        fromId: myDbKey,
        time: Date.now()
      })
    }).catch(() => {});

    sendLiveMessage("SYSTEM", "💋 " + currentUser.name + " i " + selectedTargetPlayer.name + " su se poljubili!");
  }

  updateHeaderUI();
  renderTableSeats();
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("actionBar").style.display = "none";
};

// 4. Slanje poklona sa PRAVIM SKIDANJEM NOVČIĆA U BAZI
sendGift = async function(gift) {
  if (!selectedTargetPlayer) return;
  if (currentUser.coins !== Infinity && currentUser.coins < gift.cost) {
    alert("Nemate dovoljno novčića!");
    return;
  }
  if (currentUser.coins !== Infinity) {
    currentUser.coins -= gift.cost;
    currentUser.points += Math.floor(gift.cost / 5);
    checkAutoRankUp();
    if (typeof DB_URL !== "undefined" && myDbKey) {
      await fetch(DB_URL + "/players/" + myDbKey + ".json", {
        method: "PATCH",
        body: JSON.stringify({
          coins: currentUser.coins,
          points: currentUser.points,
          rankId: currentUser.rankId
        })
      }).catch(() => {});
    }
  }

  triggerViberKissAnimation(gift.icon);
  if (leagueDay === 1 && currentUser.rankId !== 12) addClanLeaguePoints(currentUser.clan, gift.leaguePts);

  if (typeof DB_URL !== "undefined") {
    const targetDbId = selectedTargetPlayer.id;
    fetch(DB_URL + "/players/" + targetDbId + "/giftsReceived.json")
      .then(r => r.json())
      .then(cnt => {
        fetch(DB_URL + "/players/" + targetDbId + "/giftsReceived.json", {
          method: "PUT",
          body: JSON.stringify((Number(cnt) || 0) + 1)
        });
      }).catch(() => {});

    fetch(DB_URL + "/room_event.json", {
      method: "PUT",
      body: JSON.stringify({
        eventId: "gift_" + Date.now() + "_" + Math.random(),
        type: "ANIM",
        emoji: gift.icon,
        fromId: myDbKey,
        time: Date.now()
      })
    }).catch(() => {});

    sendLiveMessage("SYSTEM", "🎁 " + currentUser.name + " šalje " + gift.icon + " igraču " + selectedTargetPlayer.name + "!");
  }

  updateHeaderUI();
  renderTableSeats();
  document.getElementById("giftTray").classList.add("hidden");
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("actionBar").style.display = "none";
};

// 5. Osluškivanje tuđeg vrtenja flaše i animacija uživo (Real-Time Stream bez opterećenja baze)
function handleIncomingRoomEvent(ev) {
  if (!currentUser || !ev || !ev.eventId || ev.eventId === lastHandledEventId) return;
  if (Date.now() - ev.time > 12000) return;
  lastHandledEventId = ev.eventId;
  if (ev.fromId === myDbKey) return;

  if (ev.type === "SPIN") {
    const targetIndex = players.findIndex(p => (p.id === "me" ? myDbKey : p.id) === ev.targetId);
    if (targetIndex !== -1) {
      const targetAngle = targetIndex * (360 / players.length);
      currentRotation += 1440 + (targetAngle - (currentRotation % 360));
      document.getElementById("bottleWrapper").style.transform = "rotate(" + currentRotation + "deg)";
    }
    addSystemMsg("🍾 " + ev.fromName + " vrti flašu ka igraču " + ev.targetName + "!");
  } else if (ev.type === "ANIM" && ev.emoji) {
    triggerViberKissAnimation(ev.emoji);
  }
}

(function startRoomEventStream() {
  if (typeof DB_URL === "undefined") return;
  try {
    const es = new EventSource(DB_URL + "/room_event.json");
    const onData = (e) => {
      try {
        const parsed = JSON.parse(e.data);
        if (parsed && parsed.data) handleIncomingRoomEvent(parsed.data);
      } catch (_) {}
    };
    es.addEventListener("put", onData);
    es.addEventListener("patch", onData);
    es.onerror = () => {
      es.close();
      setTimeout(startRoomEventStream, 5000);
    };
  } catch (_) {}
})();

}, 2000);
// === SKLANJANJE OZNAKE KLANA ISPRED IMENA ZA STOLOM (OSTaje U PROFILU) ===
const origRenderWithoutClan = renderTableSeats;
renderTableSeats = function() {
  origRenderWithoutClan();
  document.querySelectorAll(".seat-name").forEach(el => {
    el.textContent = el.textContent.replace(/^\([^)]+\)\s*/, "");
  });
};
if (currentUser) renderTableSeats();
  // === NOVI SISTEM RANGOVA (1-5 NA POENE PO +5000, VIP 2-10 CENE U EUR/RSD, LEGENDARY & MISTIK POENIMA) ===
  RANKS.length = 0;
  RANKS.push(
    { id: 1,  srM: "Novajlija",    srF: "Novajlija",    en: "Newcomer",  minPoints: 0,        buyable: false },
    { id: 2,  srM: "Napredni",     srF: "Napredna",     en: "Advanced",  minPoints: 5000,     buyable: false },
    { id: 3,  srM: "Zvezda kluba", srF: "Zvezda kluba", en: "Club Star", minPoints: 10000,    buyable: false },
    { id: 4,  srM: "Osvajač",      srF: "Osvajačica",   en: "Conqueror", minPoints: 15000,    buyable: false },
    { id: 5,  srM: "VIP 1",        srF: "VIP 1",        en: "VIP 1",     minPoints: 20000,    buyable: false },
    { id: 6,  srM: "VIP 2",        srF: "VIP 2",        en: "VIP 2",     minPoints: 999999,   buyable: true, eur: 25,  rsd: 2950 },
    { id: 7,  srM: "VIP 3",        srF: "VIP 3",        en: "VIP 3",     minPoints: 999999,   buyable: true, eur: 50,  rsd: 5900 },
    { id: 8,  srM: "VIP 4",        srF: "VIP 4",        en: "VIP 4",     minPoints: 999999,   buyable: true, eur: 75,  rsd: 8800 },
    { id: 9,  srM: "VIP 5",        srF: "VIP 5",        en: "VIP 5",     minPoints: 999999,   buyable: true, eur: 125, rsd: 14700 },
    { id: 10, srM: "VIP 6",        srF: "VIP 6",        en: "VIP 6",     minPoints: 999999,   buyable: true, eur: 175, rsd: 20500 },
    { id: 11, srM: "VIP 7",        srF: "VIP 7",        en: "VIP 7",     minPoints: 999999,   buyable: true, eur: 200, rsd: 23500 },
    { id: 12, srM: "VIP 8",        srF: "VIP 8",        en: "VIP 8",     minPoints: 999999,   buyable: true, eur: 250, rsd: 29300 },
    { id: 13, srM: "VIP 9",        srF: "VIP 9",        en: "VIP 9",     minPoints: 999999,   buyable: true, eur: 370, rsd: 43400 },
    { id: 14, srM: "VIP 10",       srF: "VIP 10",       en: "VIP 10",    minPoints: 999999,   buyable: true, eur: 500, rsd: 58600 },
    
        { id: 15, srM: "MODERATOR",    srF: "MODERATOR",    en: "MODERATOR", minPoints: 999999,   buyable: false },
    { id: 16, srM: "BOSS",         srF: "BOSS",         en: "BOSS",      minPoints: Infinity, buyable: false },
    { id: 17, srM: "Legendary",    srF: "Legendary",    en: "Legendary", minPoints: 5000000,  buyable: false },
    { id: 18, srM: "Mistik",       srF: "Mistik",       en: "Mistik",    minPoints: 10000000, buyable: false }
  );

  // Automatsko napredovanje poenima (rangovi 2-5, kao i Legendary 17 i Mistik 18)
  checkAutoRankUp = function() {
    if (!currentUser || currentUser.rankId === 15 || currentUser.rankId === 16) return;
    const autoRanks = new Array(18, 17, 5, 4, 3, 2);


    for (const r of autoRanks) {
      const rankObj = RANKS.find(x => x.id === r);
      if (rankObj && currentUser.points >= rankObj.minPoints && currentUser.rankId < r) {
        currentUser.rankId = r;
        addSystemMsg("⭐ " + currentUser.name + " je napredovao u rang: " + getRankLabel(r, currentUser.gender) + "!");
        break;
      }
    }
  };

  // Ažuriranje BOSS naloga da uvek ima ID 99 (najviši rang)
  if (currentUser && (currentUser.rankId === 12 || currentUser.coins === Infinity)) {
    currentUser.rankId = 99;
  }
  const origFinishLoginRank16 = finishLogin;
  finishLogin = function(saved, storageKey, isBossMode, fallbackNick, fallbackGender) {
    origFinishLoginRank16(saved, storageKey, isBossMode, fallbackNick, fallbackGender);
    if (isBossMode && currentUser) {
      currentUser.rankId = 99;
      renderTableSeats();
    }
  };

  // Novi 3D bedževi za sve rangove + Legendary (16) i Mistik (17) + BOSS (99)
  getRankBadgeSVG = function(rankId) {
    const styles = {
      1:  { c1: "#cd7f32", c2: "#8c4a19", rim: "#f3b072", stars: "★",   wings: false, crown: false },
      2:  { c1: "#d88a3c", c2: "#7c3f11", rim: "#ffd09b", stars: "★★",  wings: false, crown: false },
      3:  { c1: "#e69c4c", c2: "#6e350c", rim: "#ffe1ba", stars: "★★★", wings: false, crown: false },
      4:  { c1: "#d9e2ec", c2: "#627d98", rim: "#ffffff", stars: "★",   wings: true,  crown: false },
      5:  { c1: "#ffd700", c2: "#b8860b", rim: "#fff6a9", stars: "V1",  wings: true,  crown: true },
      6:  { c1: "#ffdf33", c2: "#a67600", rim: "#fff9c4", stars: "V2",  wings: true,  crown: true },
      7:  { c1: "#ffe666", c2: "#996b00", rim: "#ffffff", stars: "V3",  wings: true,  crown: true },
      8:  { c1: "#00f0ff", c2: "#006699", rim: "#b3faff", stars: "V4",  wings: true,  crown: true },
      9:  { c1: "#00d4ff", c2: "#004c80", rim: "#99f0ff", stars: "V5",  wings: true,  crown: true },
      10: { c1: "#ff2a85", c2: "#80003a", rim: "#ff99c8", stars: "V6",  wings: true,  crown: true },
      11: { c1: "#ff0066", c2: "#660029", rim: "#ff80b3", stars: "V7",  wings: true,  crown: true },
      12: { c1: "#b84dff", c2: "#4b0082", rim: "#e8c2ff", stars: "V8",  wings: true,  crown: true },
      13: { c1: "#9d00ff", c2: "#330066", rim: "#d999ff", stars: "V9",  wings: true,  crown: true },
      14: { c1: "#ffae00", c2: "#662200", rim: "#fff099", stars: "V10", wings: true,  crown: true },
      15: { c1: "#00e676", c2: "#005c2e", rim: "#a5ffcf", stars: "⚔️",  wings: true,  crown: true },
      16: { c1: "#ff9900", c2: "#b31b00", rim: "#ffe066", stars: "🔥",  wings: true,  crown: true, cls: "rank-badge-legendary" },
      17: { c1: "#00ffaa", c2: "#5b00b8", rim: "#80ffea", stars: "🔮",  wings: true,  crown: true, cls: "rank-badge-mistik" },
      99: { c1: "#ff1744", c2: "#5e0013", rim: "#ffd700", stars: "👑",  wings: true,  crown: true }
    };
    const s = styles[rankId] || styles[1];
    const gid = "bg_" + rankId + "_" + Math.floor(Math.random() * 9999);
    const w = rankId === 99 ? 38 : (rankId === 17 ? 34 : (rankId === 16 ? 32 : 30));
    const h = rankId === 99 ? 38 : (rankId === 17 ? 34 : (rankId === 16 ? 32 : 30));
    const badgeClass = s.cls ? ` class="${s.cls}"` : "";

    return `<svg${badgeClass} width="${w}" height="${h}" viewBox="0 0 64 64" style="vertical-align:middle;margin-right:5px;">
      <defs>
        <linearGradient id="${gid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${s.c1}"/>
          <stop offset="100%" stop-color="${s.c2}"/>
        </linearGradient>
      </defs>
      ${s.wings ? `<path d="M12 24 L2 18 L6 30 L2 36 L14 38 Z M52 24 L62 18 L58 30 L62 36 L50 38 Z" fill="${s.rim}" opacity="0.9"/>` : ""}
      <polygon points="32,8 52,18 48,46 32,58 16,46 12,18" fill="url(#${gid})" stroke="${s.rim}" stroke-width="3"/>
      <polygon points="32,14 46,22 43,43 32,52 21,43 18,22" fill="none" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1.5"/>
      ${s.crown ? `<polygon points="22,10 26,3 32,8 38,3 42,10" fill="#ffd700" stroke="#fff" stroke-width="1"/>` : ""}
      <text x="32" y="38" text-anchor="middle" fill="#ffffff" font-size="${rankId === 99 ? 18 : 13}" font-weight="900">${s.stars}</text>
    </svg>`;
  };

  // Ispravka napomene u Prodavnici
  const shopNote = document.querySelector("#shopModal .tiny-note");
  if (shopNote) {
    shopNote.textContent = "* Prvih 5 rangova (do VIP 1), kao i Legendary i Mistik, osvajaju se isključivo igranjem (poenima).";
  }


// Upis kupljenog VIP ranga direktno u Firebase bazu
const origRenderShopVIP = renderShop;
renderShop = function() {
  origRenderShopVIP();
      

  const rankBtns = document.querySelectorAll("#rankPackagesList .shop-card button");
  const buyableRanks = RANKS.filter(r => r.buyable);
  rankBtns.forEach((btn, idx) => {
    const r = buyableRanks[idx];
    if (!r) return;
    btn.onclick = async function() {
      if (currentUser.rankId < r.id) currentUser.rankId = r.id;
      updateHeaderUI();
      renderTableSeats();
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        await fetch(DB_URL + "/players/" + myDbKey + "/rankId.json", {
          method: "PUT",
          body: JSON.stringify(currentUser.rankId)
        }).catch(() => {});
      }
      if (typeof sendLiveMessage === "function") {
        sendLiveMessage("SYSTEM", "👑 " + currentUser.name + " je otključao rang: " + getRankLabel(r.id, currentUser.gender) + "!");
      }
    };
  });
  // === UPIS KOMPLETNOG BOSS PROFILA (ID 16) U BAZU ZA DRUGE IGRAČE ===
const origUpdateHeaderBoss16 = updateHeaderUI;
updateHeaderUI = function() {
  origUpdateHeaderBoss16();
  const bossBtn = document.getElementById("btnBossPanel");
  if (bossBtn && currentUser && (currentUser.rankId === 16 || currentUser.coins === Infinity)) {
    bossBtn.classList.remove("hidden");
  }
};

setInterval(async () => {
  if (!currentUser) return;
  const sessionRaw = localStorage.getItem("nkc_active_session");
  const isBoss = (sessionRaw && JSON.parse(sessionRaw).isBossMode) || currentUser.coins === Infinity || currentUser.rankId === 16;
  if (isBoss) {
    currentUser.rankId = 16;
    const key = myDbKey || "boss_duki";
    myDbKey = key;
    await fetch(DB_URL + "/players/" + key + ".json", {
      method: "PATCH",
      body: JSON.stringify({
        id: key,
        name: currentUser.name,
        gender: currentUser.gender || "M",
        avatar: "👑",
        rankId: 16,
        coins: "INF",
        points: "INF",
        frame: currentUser.frame || "none",
        clan: currentUser.clan || "VELVET",
        photoUrl: currentUser.photoUrl || "",
        lastSeen: Date.now()
      })
    }).catch(() => {});
  }
}, 25000);


};

if (currentUser) renderTableSeats();

// === TRAJNO ZAKLJUČAVANJE BOSS RANGA NA 16 I ČIŠĆENJE DUPLIKATA ===
const origRenderSeatsLockBoss = renderTableSeats;
renderTableSeats = function() {
  players.forEach(p => {
    if (p.id === "me" && currentUser && currentUser.coins === Infinity) {
      p.rankId = 16;
    }
    if (p.coins === Infinity || p.coins === "INF") {
      p.rankId = 16;
    }
  });
  origRenderSeatsLockBoss();
};

if (currentUser && currentUser.coins === Infinity) {
  currentUser.rankId = 16;
  renderTableSeats();
}
// === PRECIZNO CENTRIRANJE GRLIĆA FLAŠE (🍾) NA IZABRANOG IGRAČA ===
function calculateBottleAngle(targetIndex, totalPlayers, prevRotation) {
  const seatAngle = (targetIndex / totalPlayers) * 360;
  // Emotikon 🍾 na 0° gleda ulevo (-90°), pa dodajemo +90° da na 0° gleda pravo gore (12 sati)
  const desiredMod = (seatAngle + 90) % 360;
  const currentMod = ((prevRotation % 360) + 360) % 360;
  let delta = desiredMod - currentMod;
  if (delta <= 0) delta += 360;
  return prevRotation + 1440 + delta;
}

document.getElementById("btnSpin").onclick = async function() {
  const otherPlayers = players.filter(p => p.id !== "me");
  if (otherPlayers.length === 0) {
    alert("Sačekaj da uđe još bar jedan igrač za sto!");
    return;
  }
  const target = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
  const targetDbId = target.id;
  const targetIndex = players.findIndex(p => p.id === targetDbId);

  currentRotation = calculateBottleAngle(targetIndex, players.length, currentRotation);
  document.getElementById("bottleWrapper").style.transform = "rotate(" + currentRotation + "deg)";

  const actionBar = document.getElementById("actionBar");
  const giftTray = document.getElementById("giftTray");
  actionBar.classList.add("hidden");
  actionBar.style.display = "none";
  giftTray.classList.add("hidden");

  if (typeof DB_URL !== "undefined") {
    fetch(DB_URL + "/room_event.json", {
      method: "PUT",
      body: JSON.stringify({
        eventId: "spin_" + Date.now() + "_" + Math.random(),
        type: "SPIN",
        fromId: myDbKey,
        fromName: currentUser.name,
        targetId: targetDbId,
        targetName: target.name,
        time: Date.now()
      })
    }).catch(() => {});
  }

  setTimeout(() => {
    selectedTargetPlayer = target;
    renderTableSeats();
    actionBar.classList.remove("hidden");
    actionBar.style.display = "block";
    document.getElementById("actionPrompt").innerHTML =
      "Flaša je pokazala na: <strong>" + target.name + "</strong> (" + getRankLabel(target.rankId, target.gender) + ")";

    const btnKiss = document.getElementById("btnKiss");
    btnKiss.style.display = (currentUser.gender === target.gender) ? "none" : "inline-block";
  }, 3300);
};
// === REDOSLED POTEZA ZA FLAŠU (DA NE MOGU DVOJE U ISTO VREME) ===
let currentTurnState = { holderId: null, holderName: "", status: "IDLE", updatedAt: 0 };

async function setRoomTurn(holderId, holderName, status) {
  if (typeof DB_URL === "undefined") return;
  const payload = {
    holderId: holderId,
    holderName: holderName,
    status: status,
    updatedAt: Date.now()
  };
  currentTurnState = payload;
  updateTurnButtonUI();
  await fetch(DB_URL + "/room_turn.json", {
    method: "PUT",
    body: JSON.stringify(payload)
  }).catch(() => {});
}

function advanceTurnToNext(preferredPlayer) {
  if (!players || players.length === 0) return;
  let nextPlayer = preferredPlayer;
  if (!nextPlayer) {
    const myIdx = players.findIndex(p => p.id === "me");
    nextPlayer = players[(myIdx + 1) % players.length];
  }
  const nextDbId = nextPlayer.id === "me" ? myDbKey : nextPlayer.id;
  setRoomTurn(nextDbId, nextPlayer.name, "IDLE");
}

function updateTurnButtonUI() {
  const spinBtn = document.getElementById("btnSpin");
  if (!spinBtn || !currentUser || !myDbKey) return;

  const isMyTurn = !currentTurnState.holderId || currentTurnState.holderId === myDbKey;

  if (currentTurnState.status === "SPINNING") {
    spinBtn.disabled = true;
    spinBtn.style.opacity = "0.5";
    spinBtn.textContent = "🍾 Flaša se vrti...";
  } else if (isMyTurn) {
    spinBtn.disabled = false;
    spinBtn.style.opacity = "1";
    spinBtn.textContent = "🍾 ZAVRTI FLAŠU";
  } else {
    spinBtn.disabled = true;
    spinBtn.style.opacity = "0.5";
    spinBtn.textContent = "⏳ Na redu: " + (currentTurnState.holderName || "drugi igrač");
  }
}

// Zaključavanje flaše pri kliku na ZAVRTI FLAŠU
const origBtnSpinTurn = document.getElementById("btnSpin").onclick;
document.getElementById("btnSpin").onclick = async function(e) {
  if (currentTurnState.holderId && currentTurnState.holderId !== myDbKey && (Date.now() - currentTurnState.updatedAt < 20000)) {
    alert("Sačekaj svoj red! Trenutno igra: " + currentTurnState.holderName);
    return;
  }
  const otherPlayers = players.filter(p => p.id !== "me");
  if (otherPlayers.length === 0) {
    alert("Sačekaj da uđe još bar jedan igrač za sto!");
    return;
  }

  await setRoomTurn(myDbKey, currentUser.name, "SPINNING");
  if (typeof origBtnSpinTurn === "function") {
    origBtnSpinTurn.call(this, e);
  }
  setTimeout(() => {
    setRoomTurn(myDbKey, currentUser.name, "ACTION");
  }, 3300);
};

// Prebacivanje reda na sledećeg igrača posle poljupca, poklona ili preskakanja
const origBtnKissTurn = document.getElementById("btnKiss").onclick;
document.getElementById("btnKiss").onclick = async function(e) {
  const targetForNext = selectedTargetPlayer;
  if (typeof origBtnKissTurn === "function") await origBtnKissTurn.call(this, e);
  advanceTurnToNext(targetForNext);
};

const origSendGiftTurn = sendGift;
sendGift = async function(gift) {
  const targetForNext = selectedTargetPlayer;
  await origSendGiftTurn(gift);
  advanceTurnToNext(targetForNext);
};

document.getElementById("btnSkip").onclick = function() {
  const targetForNext = selectedTargetPlayer;
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("actionBar").style.display = "none";
  document.getElementById("giftTray").classList.add("hidden");
  advanceTurnToNext(targetForNext);
};

// Sinhronizacija ko je na redu iz Firebase baze svake 1.5 sekunde
setInterval(async () => {
  if (!currentUser || !myDbKey || typeof DB_URL === "undefined") return;
  try {
    const res = await fetch(DB_URL + "/room_turn.json");
    const t = await res.json();
    if (!t || !t.holderId) {
      await setRoomTurn(myDbKey, currentUser.name, "IDLE");
      return;
    }
    const holderStillAtTable = players.some(p => (p.id === "me" ? myDbKey : p.id) === t.holderId);
    const timedOut = (Date.now() - t.updatedAt) > 20000;

    if (!holderStillAtTable || timedOut) {
      await setRoomTurn(myDbKey, currentUser.name, "IDLE");
    } else {
      currentTurnState = t;
      updateTurnButtonUI();
    }
  } catch (e) {}
}, 1500);
// === STRIKTNO PREBACIVANJE REDA U PRAVCU KAZALJKE NA SATU ===
advanceTurnToNext = function() {
  if (!players || players.length === 0) return;
  const myIdx = players.findIndex(p => p.id === "me" || (typeof myDbKey !== "undefined" && p.id === myDbKey));
  const currentIdx = myIdx === -1 ? 0 : myIdx;
  const nextIdx = (currentIdx + 1) % players.length;
  const nextPlayer = players[nextIdx];
  const nextDbId = nextPlayer.id === "me" ? myDbKey : nextPlayer.id;
  setRoomTurn(nextDbId, nextPlayer.name, "IDLE");
};
// === PREMEŠTANJE DUGMETA "ODJAVI SE" U GORNJI MENI IZNAD ČETA ===
(function moveLogoutAboveChat() {
  const btn = document.getElementById("btnLogout");
  const topControls = document.querySelector(".top-controls");
  if (!btn || !topControls) return;
  btn.style.cssText = "background:#ff2a85;color:#fff;border:1px solid #fff;padding:6px 10px;border-radius:8px;font-weight:bold;font-size:0.85rem;cursor:pointer;margin-left:4px;";
  topControls.appendChild(btn);
})();
// === OPTIMALNA VELIČINA SLIKA I BEDŽEVA ZA SVU DESETORICU IGRAČA ===
const origRenderOptimal10 = renderTableSeats;
renderTableSeats = function() {
  origRenderOptimal10();
  document.querySelectorAll(".seat").forEach(seat => {
    seat.style.width = "92px";
  });
  document.querySelectorAll(".avatar-ring").forEach(ring => {
    ring.style.width = "64px";
    ring.style.height = "64px";
    ring.style.fontSize = "2rem";
    ring.style.borderWidth = "3px";
  });
  document.querySelectorAll(".seat-name").forEach(n => {
    n.style.fontSize = "0.82rem";
    n.style.marginTop = "4px";
  });
  document.querySelectorAll(".seat-rank").forEach(r => {
    r.style.fontSize = "0.72rem";
    r.style.padding = "2px 6px";
    r.style.marginTop = "2px";
  });
  document.querySelectorAll(".seat-rank svg").forEach(svg => {
    svg.setAttribute("width", "24");
    svg.setAttribute("height", "24");
    svg.style.width = "24px";
    svg.style.height = "24px";
  });
};
if (currentUser) renderTableSeats();
// === LIVE SYNC CIPELICA PREKO /room_event.json I .seat-name (ZA SVE IGRAČE U SOBI) ===
(function syncShoeKicksViaRoomEvent() {
  let lastShoeEvId = "";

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

  function findSeatCoords(playerName) {
    const clean = String(playerName || "").trim().toLowerCase();
    if (!clean) return null;
    let found = null;
    document.querySelectorAll("#seatsContainer .seat").forEach(seat => {
      const nm = seat.querySelector(".seat-name, .seat-name-tag");
      if (!nm) return;
      const txt = nm.textContent.trim().toLowerCase();
      if (txt === clean || txt.includes(clean)) {
        const r = seat.getBoundingClientRect();
        found = { seat, x: r.left + r.width / 2, y: r.top + r.height / 2 };
      }
    });
    return found;
  }

  function runShoeVisual(targetName, fromName, isGold) {
    const targetInfo = findSeatCoords(targetName);
    const fromInfo = findSeatCoords(fromName);

    let targetX = targetInfo ? targetInfo.x : window.innerWidth / 2;
    let targetY = targetInfo ? targetInfo.y : window.innerHeight / 2;
    let startX = fromInfo ? fromInfo.x : window.innerWidth - targetX;
    let startY = fromInfo ? fromInfo.y : window.innerHeight - targetY;

    if (Math.abs(startX - targetX) < 25 && Math.abs(startY - targetY) < 25) {
      startX = window.innerWidth * 0.2;
      startY = window.innerHeight * 0.2;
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
        '<svg width="136" height="136" viewBox="0 0 120 120" fill="none">' +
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
        "translate(calc(-50% + " + (dx * 0.88) + "px), calc(-50% + " + (dy * 0.88) + "px)) scale(1.28) rotate(" + (faceLeft ? "22deg" : "-22deg") + ")";
    });

    setTimeout(() => {
      fx.style.transition = "transform 0.16s ease-in";
      fx.style.transform =
        "translate(calc(-50% + " + dx + "px), calc(-50% + " + dy + "px)) scale(1.45) rotate(" + (faceLeft ? "-26deg" : "26deg") + ")";
      if (targetInfo && targetInfo.seat) {
        targetInfo.seat.classList.remove("nk-seat-kicked");
        void targetInfo.seat.offsetWidth;
        targetInfo.seat.classList.add("nk-seat-kicked");
      }
    }, 540);

    setTimeout(() => {
      fx.style.transition = "transform 0.35s ease-out, opacity 0.35s ease-out";
      fx.style.opacity = "0";
    }, 760);
    setTimeout(() => fx.remove(), 1150);
  }

  // Pošalji kroz tvoj provereni kanal DB_URL + "/room_event.json"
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
    if (!targetName || typeof DB_URL === "undefined") return;

    const senderName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "BOSS";
    const evId = "shoe_" + Date.now() + "_" + Math.random();
    lastShoeEvId = evId;

    fetch(DB_URL + "/room_event.json", {
      method: "PUT",
      body: JSON.stringify({
        eventId: evId,
        type: "SHOE_KICK",
        shoeType: isGold ? "gold" : "normal",
        fromName: senderName,
        targetName: targetName,
        time: Date.now()
      })
    }).catch(() => {});
  }, true);

  // Čitaj /room_event.json svake sekunde za sve igrače u sobi
  setInterval(() => {
    if (typeof DB_URL === "undefined") return;
    fetch(DB_URL + "/room_event.json?t=" + Date.now())
      .then(r => r.json())
      .then(ev => {
        if (!ev || ev.type !== "SHOE_KICK" || !ev.eventId) return;
        if (ev.eventId === lastShoeEvId) return;
        lastShoeEvId = ev.eventId;

        if (Date.now() - Number(ev.time || 0) > 15000) return;

        const isGold = ev.shoeType === "gold";
        playKickBeep(isGold);
        runShoeVisual(ev.targetName, ev.fromName, isGold);

        const myName = (typeof currentUser !== "undefined" && currentUser && currentUser.name)
          ? String(currentUser.name).trim().toLowerCase()
          : "";
        const isBoss = typeof currentUser !== "undefined" && currentUser &&
          (currentUser.isBoss === true || currentUser.coins === Infinity || Number(currentUser.rankId) === 99 || myName === "boss" || myName === "duki");

        if (isGold && myName && String(ev.targetName || "").trim().toLowerCase() === myName && !isBoss) {
          setTimeout(() => {
            alert("👢✨ Izbačeni ste iz ove sobe Zlatnom cipelicom od strane igrača " + ev.fromName + "!");
            location.reload();
          }, 950);
        }
      })
      .catch(() => {});
  }, 1000);
})();
// === FULLSCREEN PRODAVNICA + ZATVARANJE NA X + SJAJ ZA LEGENDARY I MISTIK ===
(function fixShopAndNewRanks() {
  const st = document.createElement("style");
  st.textContent = `
    #shopModal.nk-shop-full {
      display: flex !important;
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      bottom: 0 !important;
      width: 100vw !important;
      height: 100dvh !important;
      z-index: 9999999 !important;
      background: #0d0f1a !important;
      margin: 0 !important;
      padding: 0 !important;
      overflow-y: auto !important;
      align-items: flex-start !important;
      justify-content: center !important;
    }
    #shopModal.nk-shop-full .modal-box {
      width: 100% !important;
      max-width: 100% !important;
      min-height: 100dvh !important;
      margin: 0 !important;
      border: none !important;
      border-radius: 0 !important;
      background: #0d0f1a !important;
      padding: 0 16px 80px 16px !important;
      box-sizing: border-box !important;
    }
    #shopModal.nk-shop-full .modal-header {
      position: sticky !important;
      top: 0 !important;
      z-index: 10000000 !important;
      background: #0d0f1a !important;
      padding: 14px 0 !important;
      margin: 0 0 12px 0 !important;
      border-bottom: 1px solid rgba(255,255,255,0.15) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
    }
    #shopModal.nk-shop-full .close-modal {
      width: 44px !important;
      height: 44px !important;
      font-size: 28px !important;
      background: #ff2e7e !important;
      color: #ffffff !important;
      border: none !important;
      border-radius: 10px !important;
      cursor: pointer !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      flex-shrink: 0 !important;
      pointer-events: auto !important;
    }
    @keyframes nkLegGlow {
      0%, 100% { filter: drop-shadow(0 0 4px #ff9900) drop-shadow(0 0 10px #ff3300); transform: scale(1); }
      50% { filter: drop-shadow(0 0 8px #ffd166) drop-shadow(0 0 18px #ff5500); transform: scale(1.08); }
    }
    @keyframes nkMisGlow {
      0%, 100% { filter: drop-shadow(0 0 5px #00ffaa) drop-shadow(0 0 12px #7b2cbf); transform: scale(1); }
      50% { filter: drop-shadow(0 0 10px #80ffea) drop-shadow(0 0 20px #b5179e); transform: scale(1.1); }
    }
    .rank-badge-legendary { animation: nkLegGlow 2.2s infinite ease-in-out; }
    .rank-badge-mistik { animation: nkMisGlow 2s infinite ease-in-out; }
  `;
  document.head.appendChild(st);

  // Ispravka imena za Legendary (16) i Mistik (17) svuda u aplikaciji
  if (typeof getRankLabel === "function") {
    const origGetRankLabel = getRankLabel;
    getRankLabel = function (rankId, gender) {
            if (Number(rankId) === 17) return "Legendary";
      if (Number(rankId) === 18) return "Mistik";

      return origGetRankLabel(rankId, gender);
    };
  }

  function closeShopClean() {
    const modal = document.getElementById("shopModal");
    if (!modal) return;
    modal.classList.remove("active", "nk-shop-full");
    modal.removeAttribute("style");
    modal.style.setProperty("display", "none", "important");
  }

  function openShopClean() {
    const modal = document.getElementById("shopModal");
    if (!modal) return;
    if (typeof renderShop === "function") renderShop();
    modal.removeAttribute("style");
    const box = modal.querySelector(".modal-box");
    const header = modal.querySelector(".modal-header");
    if (box) box.removeAttribute("style");
    if (header) header.removeAttribute("style");
    modal.classList.add("active", "nk-shop-full");
    modal.scrollTop = 0;
  }

  // Preuzmi dugme za otvaranje prodavnice i dugme X za zatvaranje
  const btnShop = document.getElementById("btnShop");
  if (btnShop) btnShop.onclick = openShopClean;

  document.addEventListener("click", function (e) {
    if (e.target.closest("#btnShop")) {
      e.preventDefault();
      e.stopPropagation();
      openShopClean();
    } else if (e.target.closest("#shopModal .close-modal") || e.target.closest("[data-close='shopModal']")) {
      e.preventDefault();
      e.stopPropagation();
      closeShopClean();
    }
  }, true);
})();
