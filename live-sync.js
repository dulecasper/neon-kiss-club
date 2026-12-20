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

// 5. Osluškivanje tuđeg vrtenja flaše i animacija uživo
setInterval(async () => {
  if (!currentUser || typeof DB_URL === "undefined") return;
  try {
    const res = await fetch(DB_URL + "/room_event.json");
    const ev = await res.json();
    if (!ev || !ev.eventId || ev.eventId === lastHandledEventId) return;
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
  } catch (e) {}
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
// === NOVI SISTEM RANGOVA (1-5 NA POENE PO +5000, VIP 2-10 CENE U EUR/RSD, NOVI 3D BEDŽEVI) ===
RANKS.length = 0;
RANKS.push(
  { id: 1,  srM: "Novajlija",   srF: "Novajlija",   en: "Newcomer",      minPoints: 0,     buyable: false, eur: 0,   rsd: 0 },
  { id: 2,  srM: "Napredni",    srF: "Napredna",    en: "Advanced",      minPoints: 5000,  buyable: false, eur: 0,   rsd: 0 },
  { id: 3,  srM: "Zvezda kluba",srF: "Zvezda kluba",en: "Club Star",     minPoints: 10000, buyable: false, eur: 0,   rsd: 0 },
  { id: 4,  srM: "Osvajač",     srF: "Osvajačica",  en: "Conqueror",     minPoints: 15000, buyable: false, eur: 0,   rsd: 0 },
  { id: 5,  srM: "VIP 1",       srF: "VIP 1",       en: "VIP 1",         minPoints: 20000, buyable: false, eur: 0,   rsd: 0 },
  { id: 6,  srM: "VIP 2",       srF: "VIP 2",       en: "VIP 2",         minPoints: 999999, buyable: true, eur: 25,  rsd: 2950 },
  { id: 7,  srM: "VIP 3",       srF: "VIP 3",       en: "VIP 3",         minPoints: 999999, buyable: true, eur: 50,  rsd: 5900 },
  { id: 8,  srM: "VIP 4",       srF: "VIP 4",       en: "VIP 4",         minPoints: 999999, buyable: true, eur: 75,  rsd: 8800 },
  { id: 9,  srM: "VIP 5",       srF: "VIP 5",       en: "VIP 5",         minPoints: 999999, buyable: true, eur: 125, rsd: 14700 },
  { id: 10, srM: "VIP 6",       srF: "VIP 6",       en: "VIP 6",         minPoints: 999999, buyable: true, eur: 175, rsd: 20500 },
  { id: 11, srM: "VIP 7",       srF: "VIP 7",       en: "VIP 7",         minPoints: 999999, buyable: true, eur: 200, rsd: 23500 },
  { id: 12, srM: "VIP 8",       srF: "VIP 8",       en: "VIP 8",         minPoints: 999999, buyable: true, eur: 250, rsd: 29300 },
  { id: 13, srM: "VIP 9",       srF: "VIP 9",       en: "VIP 9",         minPoints: 999999, buyable: true, eur: 370, rsd: 43400 },
  { id: 14, srM: "VIP 10",      srF: "VIP 10",      en: "VIP 10",        minPoints: 999999, buyable: true, eur: 500, rsd: 58600 },
  { id: 15, srM: "MODERATOR",   srF: "MODERATOR",   en: "MODERATOR",     minPoints: 999999, buyable: false, eur: 0,  rsd: 0 },
  { id: 16, srM: "BOSS",        srF: "BOSS",        en: "BOSS",          minPoints: Infinity, buyable: false, eur: 0, rsd: 0 }
);

// Automatsko napredovanje do ranga 5 (VIP 1) na svakih +5000 poena
checkAutoRankUp = function() {
  if (!currentUser || currentUser.rankId >= 5) return;
  for (let r = 5; r >= 2; r--) {
    const rankObj = RANKS.find(x => x.id === r);
    if (rankObj && currentUser.points >= rankObj.minPoints && currentUser.rankId < r) {
      currentUser.rankId = r;
      addSystemMsg("⭐ " + currentUser.name + " je napredovao u rang: " + getRankLabel(r, currentUser.gender) + "!");
      break;
    }
  }
};

// Ažuriranje BOSS naloga da uvek ima ID 16 (najviši rang)
if (currentUser && (currentUser.rankId === 12 || currentUser.coins === Infinity)) {
  currentUser.rankId = 16;
}
const origFinishLoginRank16 = finishLogin;
finishLogin = function(saved, storageKey, isBossMode, fallbackNick, fallbackGender) {
  origFinishLoginRank16(saved, storageKey, isBossMode, fallbackNick, fallbackGender);
  if (isBossMode && currentUser) {
    currentUser.rankId = 16;
    renderTableSeats();
  }
};

// Novi 3D bedževi za svih 16 rangova
getRankBadgeSVG = function(rankId) {
  const styles = {
    1:  { c1: "#cd7f32", c2: "#8c4a19", rim: "#f3b072", stars: "★",   wings: false, crown: false },
    2:  { c1: "#d88a3c", c2: "#7c3f11", rim: "#ffd09b", stars: "★★",  wings: false, crown: false },
    3:  { c1: "#e69c4c", c2: "#6e350c", rim: "#ffe1ba", stars: "★★★", wings: false, crown: false },
    4:  { c1: "#d9e2ec", c2: "#627d98", rim: "#ffffff", stars: "★",   wings: true,  crown: false },
    5:  { c1: "#ffd700", c2: "#b8860b", rim: "#fff6a9", stars: "V1",  wings: true,  crown: false },
    6:  { c1: "#ffdf33", c2: "#a67600", rim: "#fff9c4", stars: "V2",  wings: true,  crown: false },
    7:  { c1: "#ffe666", c2: "#996b00", rim: "#ffffff", stars: "V3",  wings: true,  crown: false },
    8:  { c1: "#00f0ff", c2: "#006699", rim: "#b3faff", stars: "V4",  wings: true,  crown: true },
    9:  { c1: "#00d4ff", c2: "#004c80", rim: "#99f0ff", stars: "V5",  wings: true,  crown: true },
    10: { c1: "#ff2a85", c2: "#80003a", rim: "#ff99c8", stars: "V6",  wings: true,  crown: true },
    11: { c1: "#ff0066", c2: "#660029", rim: "#ff80b3", stars: "V7",  wings: true,  crown: true },
    12: { c1: "#b84dff", c2: "#4b0082", rim: "#e8c2ff", stars: "V8",  wings: true,  crown: true },
    13: { c1: "#9d00ff", c2: "#330066", rim: "#d999ff", stars: "V9",  wings: true,  crown: true },
    14: { c1: "#ffae00", c2: "#662200", rim: "#fff099", stars: "V10", wings: true,  crown: true },
    15: { c1: "#00e676", c2: "#005c2e", rim: "#a5ffcf", stars: "⚔️",  wings: true,  crown: false },
    16: { c1: "#ff1744", c2: "#5e0013", rim: "#ffd700", stars: "👑",  wings: true,  crown: true }
  };
  const s = styles[rankId] || styles[1];
  const gid = "bg_" + rankId + "_" + Math.floor(Math.random() * 9999);
  const w = rankId === 16 ? 38 : 30;
  const h = rankId === 16 ? 38 : 30;

  return `<svg width="${w}" height="${h}" viewBox="0 0 64 64" style="vertical-align:middle;margin-right:4px;filter:drop-shadow(0 0 4px ${s.rim});">
    <defs>
      <linearGradient id="${gid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${s.c1}"/>
        <stop offset="100%" stop-color="${s.c2}"/>
      </linearGradient>
    </defs>
    ${s.wings ? `<path d="M12 24 L2 18 L6 30 L2 36 L14 38 Z M52 24 L62 18 L58 30 L62 36 L50 38 Z" fill="${s.rim}" opacity="0.9"/>` : ""}
    <polygon points="32,8 52,18 48,46 32,58 16,46 12,18" fill="url(#${gid})" stroke="${s.rim}" stroke-width="3.5"/>
    <polygon points="32,14 46,22 43,43 32,52 21,43 18,22" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.5"/>
    ${s.crown ? `<polygon points="22,10 26,3 32,8 38,3 42,10" fill="#ffd700" stroke="#fff" stroke-width="1"/>` : ""}
    <text x="32" y="38" text-anchor="middle" fill="#ffffff" font-size="${rankId === 16 ? 18 : 13}" font-weight="bold" font-family="Arial">${s.stars}</text>
  </svg>`;
};

// Ispravka napomene u Prodavnici (prvih 5 rangova se osvaja igranjem)
const shopNote = document.querySelector("#shopModal .tiny-note");
if (shopNote) {
  shopNote.textContent = "* Prvih 5 rangova (do VIP 1) osvajaju se isključivo igranjem (po 5.000 poena).";
}

// Upis kupljenog VIP ranga direktno u Firebase bazu
const origRenderShopVIP = renderShop;
renderShop = function() {
  origRenderShopVIP();
      document.querySelectorAll("#rankPackagesList .shop-card").forEach(card => {
      if (card.innerHTML.includes("250")) card.innerHTML = card.innerHTML.replace(/BOSS/g, "VIP 8");
    });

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
}, 3000);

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
