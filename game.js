const BOSS_SECRET_CODE = "skafiskafnjak";

let lang = "sr";

  window.onerror = function(msg, url, line) { alert("GREŠKA: " + msg + " (Fajl: " + url + ", Red: " + line + ")"); };


let currency = "EUR";
let leagueDay = 1;
let currentRotation = 0;
let selectedTargetPlayer = null;
let activeDmPlayer = null;
let lastActivityTime = Date.now();

let currentUser = null;
let players = [];
let clans = JSON.parse(JSON.stringify(INITIAL_CLANS));
let dmHistory = {};

function getRankLabel(rankId, gender) {
  const r = RANKS.find(x => x.id === rankId) || RANKS[0];
  if (lang === "en") return r.en;
  return gender === "F" ? r.srF : r.srM;
}

function resetAfkTimer() {
  lastActivityTime = Date.now();
  const el = document.getElementById("afkCountdown");
  if (el) el.textContent = lang === "sr" ? "Aktivan" : "Active";
}

setInterval(() => {
  if (!currentUser) return;
  const idleMs = Date.now() - lastActivityTime;
  const remainingSec = Math.max(0, Math.floor((15 * 60 * 1000 - idleMs) / 1000));
  const min = Math.floor(remainingSec / 60);
  const sec = remainingSec % 60;
  const afkEl = document.getElementById("afkCountdown");
  if (afkEl) afkEl.textContent = "AFK: " + min + ":" + (sec < 10 ? "0" : "") + sec;
  if (idleMs >= 15 * 60 * 1000) {
    alert("Izbačeni ste sa stola zbog 15 minuta neaktivnosti.");
    location.reload();
  }
}, 1000);

window.addEventListener("click", resetAfkTimer);
window.addEventListener("keydown", resetAfkTimer);

// Prijava preko Google naloga
window.handleGoogleLogin = function(response) {
  try {
    const base64Url = response.credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    const googleUser = JSON.parse(jsonPayload);

    const nick = (googleUser.given_name || googleUser.name || "GoogleIgrač").slice(0, 16);
    const gender = document.getElementById("inputGender").value || "M";
    const key = "google_" + googleUser.email.toLowerCase();

    let accounts = JSON.parse(localStorage.getItem("nkc_users") || "{}");
    if (!accounts[key]) {
      accounts[key] = {
        name: nick,
        gender: gender,
        password: "GOOGLE_AUTH",
        rankId: 1,
        coins: 3000,
        points: 0,
        frame: "frame-default",
        clan: "VELVET",
        lastBonus: ""
      };
      localStorage.setItem("nkc_users", JSON.stringify(accounts));
    }

    finishLogin(accounts[key], key, false);
  } catch (err) {
    alert("Greška pri Google prijavi. Pokušaj ponovo.");
  }
};

function enterClub(isBossMode) {
  const nick = document.getElementById("inputNick").value.trim() || (isBossMode ? "BOSS" : "Igrač");
  const gender = document.getElementById("inputGender").value;
  const pass = document.getElementById("inputPassword").value.trim();

  if (isBossMode && pass !== BOSS_SECRET_CODE) {
    alert("Unesi tvoju BOSS lozinku (" + BOSS_SECRET_CODE + ") u polje Lozinka!");
    return;
  }

  let accounts = JSON.parse(localStorage.getItem("nkc_users") || "{}");
  const key = nick.toLowerCase();

  if (!isBossMode) {
    if (!pass) {
      alert("Upiši lozinku po želji da bi sačuvao svoj nalog!");
      return;
    }
    if (accounts.hasOwnProperty(key)) {
      if (accounts[key].password !== pass) {
        alert("Pogrešna lozinka za ovaj nadimak!");
        return;
      }
    } else {
      accounts[key] = {
        name: nick,
        gender: gender,
        password: pass,
        rankId: 1,
        coins: 3000,
        points: 0,
        frame: "frame-default",
        clan: "VELVET",
        lastBonus: ""
      };
      localStorage.setItem("nkc_users", JSON.stringify(accounts));
    }
  }

  finishLogin(accounts[key], key, isBossMode, nick, gender);
}

function finishLogin(saved, storageKey, isBossMode, fallbackNick, fallbackGender) {
  let accounts = JSON.parse(localStorage.getItem("nkc_users") || "{}");
  const name = isBossMode ? (fallbackNick || "BOSS") : saved.name;
  const gender = isBossMode ? (fallbackGender || "M") : saved.gender;

  currentUser = {
    id: "me",
    storageKey: storageKey,
    name: name,
    gender: gender,
    avatar: isBossMode ? "👑" : (gender === "F" ? "💃" : "🕺"),
    rankId: isBossMode ? 12 : saved.rankId,
    coins: isBossMode ? Infinity : Number(saved.coins),
    points: isBossMode ? Infinity : Number(saved.points),
    frame: isBossMode ? "frame-royal-boss" : saved.frame,
    clan: "VELVET",
    contribution: 0
  };

  if (!isBossMode) {
    const today = new Date().toDateString();
    if (saved.lastBonus !== today) {
      saved.lastBonus = today;
      currentUser.coins += 1000;
      saved.coins = currentUser.coins;
      accounts[storageKey] = saved;
      localStorage.setItem("nkc_users", JSON.stringify(accounts));
      addSystemMsg("🎁 Dobrodošli " + currentUser.name + "! Dodeljeno 3.000 + 1.000 dnevnih novčića!");
    } else {
      addSystemMsg("🎉 Dobrodošli nazad, " + currentUser.name + "!");
    }
  } else {
    document.getElementById("btnBossPanel").classList.remove("hidden");
    addSystemMsg("👑 BOSS " + currentUser.name + " je ušao za sto!");
  }

  players = [currentUser].concat(JSON.parse(JSON.stringify(INITIAL_BOTS)));
  document.getElementById("loginModal").classList.remove("active");
  updateHeaderUI();
  renderTableSeats();
  renderShop();
  renderFrames();
  renderLeague();
}

document.getElementById("btnEnterMember").onclick = () => enterClub(false);
document.getElementById("btnEnterBoss").onclick = () => enterClub(true);

function updateHeaderUI() {
  if (!currentUser) return;
  document.getElementById("userCoins").textContent = currentUser.coins === Infinity ? "∞" : currentUser.coins.toLocaleString();
  document.getElementById("userPoints").textContent = currentUser.points === Infinity ? "∞" : currentUser.points.toLocaleString();
  if (currentUser.rankId !== 12 && currentUser.storageKey) {
    let accounts = JSON.parse(localStorage.getItem("nkc_users") || "{}");
    if (accounts[currentUser.storageKey]) {
      accounts[currentUser.storageKey].coins = currentUser.coins;
      accounts[currentUser.storageKey].points = currentUser.points;
      accounts[currentUser.storageKey].rankId = currentUser.rankId;
      accounts[currentUser.storageKey].frame = currentUser.frame;
      localStorage.setItem("nkc_users", JSON.stringify(accounts));
    }
  }
}

function renderTableSeats() {
  const container = document.getElementById("seatsContainer");
  container.innerHTML = "";
  const total = players.length;
  players.forEach((p, idx) => {
    const angle = (idx / total) * 2 * Math.PI - Math.PI / 2;
    const x = 50 + 44 * Math.cos(angle);
    const y = 50 + 44 * Math.sin(angle);
    const seat = document.createElement("div");
    seat.className = "seat" + (selectedTargetPlayer && selectedTargetPlayer.id === p.id ? " selected-target" : "");
    seat.style.left = x + "%";
    seat.style.top = y + "%";

    const ring = document.createElement("div");
    ring.className = "avatar-ring " + p.frame;
    ring.textContent = p.avatar;

    const nameEl = document.createElement("div");
    nameEl.className = "seat-name";
    nameEl.textContent = "(" + p.clan + ") " + p.name;

    const rankEl = document.createElement("div");
    rankEl.className = "seat-rank";
    if (p.rankId === 12) rankEl.classList.add("rank-boss");
    else if (p.rankId === 11) rankEl.classList.add("rank-mod");
    else if (p.rankId >= 5) rankEl.classList.add("rank-vip");
    rankEl.textContent = getRankLabel(p.rankId, p.gender);

    seat.appendChild(ring);
    seat.appendChild(nameEl);
    seat.appendChild(rankEl);
    seat.onclick = () => openPlayerProfile(p);
    container.appendChild(seat);
  });
}

document.getElementById("btnSpin").onclick = () => {
  const otherPlayers = players.filter(p => p.id !== "me");
  const target = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
  const targetIndex = players.findIndex(p => p.id === target.id);
  const targetAngle = targetIndex * (360 / players.length);
  currentRotation += 1440 + (targetAngle - (currentRotation % 360));
  document.getElementById("bottleWrapper").style.transform = "rotate(" + currentRotation + "deg)";
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("giftTray").classList.add("hidden");
  setTimeout(() => {
    selectedTargetPlayer = target;
    renderTableSeats();
    document.getElementById("actionBar").classList.remove("hidden");
    document.getElementById("actionPrompt").innerHTML = "Flaša je pokazala na: <strong>" + target.name + "</strong> (" + getRankLabel(target.rankId, target.gender) + ")";
  }, 3300);
};

document.getElementById("btnKiss").onclick = () => {
  if (!selectedTargetPlayer) return;
  triggerViberKissAnimation("💋");
  if (currentUser.points !== Infinity) {
    currentUser.points += 50;
    checkAutoRankUp();
  }
  if (leagueDay === 2 && currentUser.rankId !== 12) addClanLeaguePoints(currentUser.clan, 100);
  addSystemMsg("💋 " + currentUser.name + " i " + selectedTargetPlayer.name + " su se poljubili!");
  updateHeaderUI();
  renderTableSeats();
  document.getElementById("actionBar").classList.add("hidden");
};

function triggerViberKissAnimation(emoji) {
  const layer = document.getElementById("kissAnimationLayer");
  for (let i = 0; i < 5; i++) {
    const el = document.createElement("div");
    el.className = "flying-kiss";
    el.textContent = emoji;
    el.style.left = (42 + Math.random() * 16) + "%";
    el.style.animationDelay = (i * 0.12) + "s";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 2000);
  }
}

document.getElementById("btnOpenGiftMenu").onclick = () => {
  const tray = document.getElementById("giftTray");
  tray.classList.toggle("hidden");
  tray.innerHTML = "";
  GIFTS.forEach(g => {
    const btn = document.createElement("button");
    btn.className = "gift-item-btn";
    btn.textContent = g.icon + " " + (lang === "sr" ? g.sr : g.en) + " (" + g.cost + " 🪙)";
    btn.onclick = () => sendGift(g);
    tray.appendChild(btn);
  });
};

function sendGift(gift) {
  if (!selectedTargetPlayer) return;
  if (currentUser.coins !== Infinity && currentUser.coins < gift.cost) {
    alert("Nemate dovoljno novčića!");
    return;
  }
  if (currentUser.coins !== Infinity) {
    currentUser.coins -= gift.cost;
    currentUser.points += Math.floor(gift.cost / 5);
    checkAutoRankUp();
  }
  triggerViberKissAnimation(gift.icon);
  if (leagueDay === 1 && currentUser.rankId !== 12) addClanLeaguePoints(currentUser.clan, gift.leaguePts);
  addSystemMsg("🎁 " + currentUser.name + " šalje " + gift.icon + " igraču " + selectedTargetPlayer.name + "!");
  updateHeaderUI();
  renderTableSeats();
  document.getElementById("giftTray").classList.add("hidden");
  document.getElementById("actionBar").classList.add("hidden");
}

document.getElementById("btnSkip").onclick = () => {
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("giftTray").classList.add("hidden");
};

function checkAutoRankUp() {
  if (currentUser.rankId >= 4) return;
  for (let r = 4; r >= 2; r--) {
    const rankObj = RANKS.find(x => x.id === r);
    if (currentUser.points >= rankObj.minPoints && currentUser.rankId < r) {
      currentUser.rankId = r;
      addSystemMsg("⭐ " + currentUser.name + " je napredovao u rang: " + getRankLabel(r, currentUser.gender) + "!");
      break;
    }
  }
}

function openPlayerProfile(p) {
  document.getElementById("profName").textContent = p.avatar + " " + p.name + " [" + p.clan + "]";
  document.getElementById("profDetails").innerHTML =
    "<p><strong>Rang:</strong> " + getRankLabel(p.rankId, p.gender) + "</p>" +
    "<p><strong>Poeni:</strong> " + (p.points === Infinity ? "∞" : p.points) + " ⭐</p>";

  const actions = document.getElementById("profActions");
  actions.innerHTML = "";
  if (p.id !== "me") {
    const dmBtn = document.createElement("button");
    dmBtn.className = "btn-neon-cyan full-width";
    dmBtn.textContent = "🔒 Pošalji privatnu poruku (DM)";
    dmBtn.onclick = () => {
      document.getElementById("profileModal").classList.remove("active");
      openPrivateChat(p);
    };
    actions.appendChild(dmBtn);
  }
  document.getElementById("profileModal").classList.add("active");
}

function addSystemMsg(text) {
  const list = document.getElementById("publicMessages");
  if (!list) return;
  const div = document.createElement("div");
  div.className = "msg-item system-msg";
  div.textContent = text;
  list.appendChild(div);
  list.scrollTop = list.scrollHeight;
}

function addPublicMsg(sender, text) {
  const list = document.getElementById("publicMessages");
  const div = document.createElement("div");
  div.className = "msg-item";
  div.innerHTML = "<strong>" + sender + ":</strong> " + text;
  list.appendChild(div);
  list.scrollTop = list.scrollHeight;
}

document.getElementById("btnSendPublic").onclick = () => {
  const input = document.getElementById("publicInput");
  const txt = input.value.trim();
  if (!txt || !currentUser) return;
  addPublicMsg(currentUser.name, txt);
  input.value = "";
};

document.getElementById("publicInput").addEventListener("keydown", e => {
  if (e.key === "Enter") document.getElementById("btnSendPublic").click();
});

document.getElementById("tabPublic").onclick = () => {
  document.getElementById("tabPublic").classList.add("active");
  document.getElementById("tabPrivate").classList.remove("active");
  document.getElementById("publicChatView").classList.add("active");
  document.getElementById("privateChatView").classList.remove("active");
};

document.getElementById("tabPrivate").onclick = () => {
  document.getElementById("tabPrivate").classList.add("active");
  document.getElementById("tabPublic").classList.remove("active");
  document.getElementById("privateChatView").classList.add("active");
  document.getElementById("publicChatView").classList.remove("active");
};

function openPrivateChat(p) {
  activeDmPlayer = p;
  document.getElementById("tabPrivate").click();
  document.getElementById("dmTargetLabel").textContent = "Privatni čet sa: " + p.name;
  document.getElementById("privateInput").disabled = false;
  document.getElementById("btnSendPrivate").disabled = false;
  renderPrivateMessages();
}

function renderPrivateMessages() {
  const list = document.getElementById("privateMessages");
  list.innerHTML = "";
  if (!activeDmPlayer) return;
  const msgs = dmHistory[activeDmPlayer.id] || [];
  msgs.forEach(m => {
    const div = document.createElement("div");
    div.className = "msg-item";
    div.innerHTML = "<strong>" + m.sender + ":</strong> " + m.text;
    list.appendChild(div);
  });
  list.scrollTop = list.scrollHeight;
}

document.getElementById("btnSendPrivate").onclick = () => {
  if (!activeDmPlayer || !currentUser) return;
  const input = document.getElementById("privateInput");
  const txt = input.value.trim();
  if (!txt) return;
  if (!dmHistory[activeDmPlayer.id]) dmHistory[activeDmPlayer.id] = [];
  dmHistory[activeDmPlayer.id].push({ sender: currentUser.name, text: txt });
  input.value = "";
  renderPrivateMessages();
  setTimeout(() => {
    dmHistory[activeDmPlayer.id].push({ sender: activeDmPlayer.name, text: "💋 Ćao " + currentUser.name + "!" });
    renderPrivateMessages();
  }, 1000);
};

function renderShop() {
  const coinList = document.getElementById("coinPackagesList");
  const rankList = document.getElementById("rankPackagesList");
  coinList.innerHTML = "";
  rankList.innerHTML = "";

  COIN_PACKAGES.forEach(pkg => {
    const price = currency === "EUR" ? pkg.eur.toFixed(2) + " €" : pkg.rsd + " din.";
    const card = document.createElement("div");
    card.className = "shop-card";
    card.innerHTML = "<div><strong>" + pkg.name + "</strong> (" + (pkg.coins + pkg.bonus).toLocaleString() + " 🪙)</div>" +
      "<button class='btn-neon-cyan'>" + price + "</button>";
    card.querySelector("button").onclick = () => {
      if (currentUser.coins !== Infinity) currentUser.coins += (pkg.coins + pkg.bonus);
      updateHeaderUI();
      addSystemMsg("🛒 Kupljen paket " + pkg.name + "!");
    };
    coinList.appendChild(card);
  });

  RANKS.filter(r => r.buyable).forEach(r => {
    const price = currency === "EUR" ? r.eur.toFixed(2) + " €" : r.rsd + " din.";
    const card = document.createElement("div");
    card.className = "shop-card";
    card.innerHTML = "<div><strong>" + getRankLabel(r.id, currentUser ? currentUser.gender : "M") + "</strong></div>" +
      "<button class='btn-neon-pink'>" + price + "</button>";
    card.querySelector("button").onclick = () => {
      if (currentUser.rankId < r.id) currentUser.rankId = r.id;
      updateHeaderUI();
      renderTableSeats();
      addSystemMsg("👑 Otključan rang: " + getRankLabel(r.id, currentUser.gender) + "!");
    };
    rankList.appendChild(card);
  });
}

document.getElementById("btnShop").onclick = () => {
  renderShop();
  document.getElementById("shopModal").classList.add("active");
};

document.getElementById("currEUR").onclick = () => {
  currency = "EUR";
  document.getElementById("currEUR").classList.add("active");
  document.getElementById("currRSD").classList.remove("active");
  renderShop();
};

document.getElementById("currRSD").onclick = () => {
  currency = "RSD";
  document.getElementById("currRSD").classList.add("active");
  document.getElementById("currEUR").classList.remove("active");
  renderShop();
};

function renderFrames() {
  const grid = document.getElementById("framesGrid");
  grid.innerHTML = "";
  FRAMES.forEach(f => {
    const card = document.createElement("div");
    card.className = "frame-card";
    const owned = currentUser && currentUser.frame === f.id;
    card.innerHTML = "<div class='avatar-ring " + f.id + "' style='margin:0 auto 8px;'>😎</div>" +
      "<div><strong>" + (lang === "sr" ? f.sr : f.en) + "</strong></div>" +
      "<button class='btn-neon-purple'>" + (owned ? "Aktivno" : (f.cost === 0 ? "Besplatno" : f.cost + " 🪙")) + "</button>";
    card.querySelector("button").onclick = () => {
      if (currentUser.coins !== Infinity && currentUser.coins < f.cost) {
        alert("Nemate dovoljno novčića!");
        return;
      }
      if (currentUser.coins !== Infinity) currentUser.coins -= f.cost;
      currentUser.frame = f.id;
      updateHeaderUI();
      renderTableSeats();
      renderFrames();
    };
    grid.appendChild(card);
  });
}

document.getElementById("btnFrames").onclick = () => {
  renderFrames();
  document.getElementById("framesModal").classList.add("active");
};

function addClanLeaguePoints(tag, pts) {
  const c = clans.find(x => x.tag === tag);
  if (c) c.points += pts;
  renderLeague();
}

function renderLeague() {
  const list = document.getElementById("clansLeaderboard");
  if (!list) return;
  list.innerHTML = "";
  const sorted = [...clans].sort((a, b) => b.points - a.points);
  sorted.forEach((c, idx) => {
    const row = document.createElement("div");
    row.className = "clan-row";
    row.innerHTML = "<span>#" + (idx + 1) + " <strong>[" + c.tag + "] " + c.name + "</strong></span><span>" + c.points.toLocaleString() + " pts</span>";
    list.appendChild(row);
  });
}

document.getElementById("btnOpenLeague").onclick = () => {
  renderLeague();
  document.getElementById("leagueModal").classList.add("active");
};

document.getElementById("btnToggleLeagueDay").onclick = () => {
  leagueDay = leagueDay === 1 ? 2 : 1;
  document.getElementById("leagueDayBadge").textContent = leagueDay === 1 ? "🏆 DAN 1: POKLONI" : "🏆 DAN 2: POLJUPCI";
};

document.getElementById("btnSimulatePayout").onclick = () => {
  addSystemMsg("🏆 Liga je završena! Nagrade su podeljene top 3 klana!");
  document.getElementById("leagueModal").classList.remove("active");
};

document.getElementById("btnBossPanel").onclick = () => {
  const selCoins = document.getElementById("bossTargetCoins");
  const selRankUser = document.getElementById("bossTargetRankUser");
  const selRank = document.getElementById("bossSelectRank");
  selCoins.innerHTML = "";
  selRankUser.innerHTML = "";
  selRank.innerHTML = "";

  players.forEach(p => {
    selCoins.add(new Option(p.name + " [" + p.clan + "]", p.id));
    selRankUser.add(new Option(p.name + " [" + p.clan + "]", p.id));
  });

  RANKS.forEach(r => {
    selRank.add(new Option(r.srM, r.id));
  });

  document.getElementById("bossModal").classList.add("active");
};

document.getElementById("btnBossSendCoins").onclick = () => {
  const targetId = document.getElementById("bossTargetCoins").value;
  const amount = Number(document.getElementById("bossCoinAmount").value);
  const target = players.find(p => p.id === targetId);
  if (target && amount > 0) {
    if (target.coins !== Infinity) target.coins += amount;
    updateHeaderUI();
    addSystemMsg("👑 BOSS je poslao " + amount.toLocaleString() + " 🪙 igraču " + target.name + "!");
  }
};

document.getElementById("btnBossSetRank").onclick = () => {
  const targetId = document.getElementById("bossTargetRankUser").value;
  const rankId = Number(document.getElementById("bossSelectRank").value);
  const target = players.find(p => p.id === targetId);
  if (target) {
    target.rankId = rankId;
    updateHeaderUI();
    renderTableSeats();
    addSystemMsg("👑 BOSS je dodelio titulu " + getRankLabel(rankId, target.gender) + " igraču " + target.name + "!");
  }
};

document.getElementById("btnLang").onclick = () => {
  lang = lang === "sr" ? "en" : "sr";
  renderTableSeats();
  renderShop();
  renderFrames();
};

document.querySelectorAll(".close-modal").forEach(btn => {
  btn.onclick = () => {
    const targetModal = btn.getAttribute("data-close");
    document.getElementById(targetModal).classList.remove("active");
  };
});
(function addLogoutButton() {
  if (document.getElementById("btnLogout")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "btnLogout";
  btn.textContent = "🚪 Odjavi se";
  btn.style.cssText = "position:fixed;bottom:14px;right:14px;z-index:900;background:#ff2a85;color:#fff;border:2px solid #fff;padding:8px 14px;border-radius:10px;font-weight:bold;font-size:14px;box-shadow:0 0 12px #ff2a85;cursor:pointer;";
  btn.onclick = () => {
    if (confirm("Da li želiš da se odjaviš iz kluba?")) {
      location.reload();
    }
  };
  document.body.appendChild(btn);
})();
// === LIVE MULTIPLAYER POVEZIVANJE (BEZ BOTOVA) ===
const DB_URL = "https://" + "neon-kiss-club-default-rtdb.europe-west1.firebasedatabase.app";
let myDbKey = null;
let lastMsgId = "";

const origFinishLogin = finishLogin;
finishLogin = function(saved, storageKey, isBossMode, fallbackNick, fallbackGender) {
  origFinishLogin(saved, storageKey, isBossMode, fallbackNick, fallbackGender);
  players = [currentUser];
  renderTableSeats();
  joinLiveRoom();
};

async function joinLiveRoom() {
  if (!currentUser) return;
  myDbKey = (currentUser.storageKey || currentUser.name).replace(/[.#$\[\]]/g, "_");
  await syncMyPlayerToDb();
  sendLiveMessage("SYSTEM", "🚪 " + currentUser.name + " je ušao za sto!");
  setInterval(syncMyPlayerToDb, 10000);
  setInterval(fetchLiveState, 2500);
}

async function syncMyPlayerToDb() {
  if (!currentUser || !myDbKey) return;
  const payload = {
    id: myDbKey,
    name: currentUser.name,
    gender: currentUser.gender,
    avatar: currentUser.avatar,
    rankId: currentUser.rankId,
    coins: currentUser.coins === Infinity ? "INF" : currentUser.coins,
    points: currentUser.points === Infinity ? "INF" : currentUser.points,
    frame: currentUser.frame,
    clan: currentUser.clan,
    lastSeen: Date.now()
  };
  try {
    await fetch(DB_URL + "/players/" + myDbKey + ".json", {
      method: "PUT",
      body: JSON.stringify(payload)
    });
  } catch (e) {}
}

async function fetchLiveState() {
  try {
    const resP = await fetch(DB_URL + "/players.json");
    const dataP = await resP.json();
    if (dataP) {
      const now = Date.now();
      const liveList = [];
      for (const k in dataP) {
        const p = dataP[k];
        if (now - p.lastSeen < 45000) {
          liveList.push({
            id: k === myDbKey ? "me" : k,
            name: p.name,
            gender: p.gender,
            avatar: p.avatar,
            rankId: p.rankId,
            coins: p.coins === "INF" ? Infinity : p.coins,
            points: p.points === "INF" ? Infinity : p.points,
            frame: p.frame,
            clan: p.clan
          });
        } else {
          fetch(DB_URL + "/players/" + k + ".json", { method: "DELETE" });
        }
      }
      if (liveList.length > 0) {
        players = liveList;
        renderTableSeats();
        const statusEl = document.getElementById("roomStatusText");
        if (statusEl) statusEl.textContent = "Sto #1 (" + players.length + "/10 igrača uživo) • AFK: 15 min";
      }
    }

    const resM = await fetch(DB_URL + "/chat.json?orderBy=\"$key\"&limitToLast=15");
    const dataM = await resM.json();
    if (dataM) {
      const keys = Object.keys(dataM);
      const newestKey = keys[keys.length - 1];
      if (newestKey && newestKey !== lastMsgId) {
        const list = document.getElementById("publicMessages");
        list.innerHTML = "";
        keys.forEach(k => {
          const m = dataM[k];
          if (m.sender === "SYSTEM") addSystemMsg(m.text);
          else addPublicMsg(m.sender, m.text);
        });
        lastMsgId = newestKey;
      }
    }
  } catch (e) {}
}

async function sendLiveMessage(sender, text) {
  try {
    await fetch(DB_URL + "/chat.json", {
      method: "POST",
      body: JSON.stringify({ sender: sender, text: text, time: Date.now() })
    });
    fetchLiveState();
  } catch (e) {}
}

document.getElementById("btnSendPublic").onclick = () => {
  const input = document.getElementById("publicInput");
  const txt = input.value.trim();
  if (!txt || !currentUser) return;
  input.value = "";
  sendLiveMessage(currentUser.name, txt);
};

window.addEventListener("beforeunload", () => {
  if (myDbKey) navigator.sendBeacon(DB_URL + "/players/" + myDbKey + ".json", "");
});
// === LIVE BOSS PANEL (ISPRAVLJENO SLANJE PARICA UŽIVO) ===
document.getElementById("btnBossSendCoins").onclick = async () => {
  const targetId = document.getElementById("bossTargetCoins").value;
  const amount = Number(document.getElementById("bossCoinAmount").value);
  const target = players.find(p => p.id === targetId);
  if (!target || amount <= 0) {
    alert("Izaberi igrača i upiši iznos!");
    return;
  }

  if (target.id === "me") {
    if (currentUser.coins !== Infinity) currentUser.coins += amount;
    updateHeaderUI();
  } else {
    const res = await fetch(DB_URL + "/players/" + target.id + "/coins.json");
    const curCoins = await res.json();
    const newCoins = (Number(curCoins) || 0) + amount;
    await fetch(DB_URL + "/players/" + target.id + "/coins.json", {
      method: "PUT",
      body: JSON.stringify(newCoins)
    });
  }
  sendLiveMessage("SYSTEM", "👑 BOSS je poslao " + amount.toLocaleString() + " 🪙 igraču " + target.name + "!");
  document.getElementById("bossCoinAmount").value = "";
  alert("✅ Poslato " + amount.toLocaleString() + " novčića igraču " + target.name + "!");
};

document.getElementById("btnBossSetRank").onclick = async () => {
  const targetId = document.getElementById("bossTargetRankUser").value;
  const rankId = Number(document.getElementById("bossSelectRank").value);
  const target = players.find(p => p.id === targetId);
  if (!target) return;

  if (target.id === "me") {
    currentUser.rankId = rankId;
    updateHeaderUI();
    renderTableSeats();
  } else {
    await fetch(DB_URL + "/players/" + target.id + "/rankId.json", {
      method: "PUT",
      body: JSON.stringify(rankId)
    });
  }
  sendLiveMessage("SYSTEM", "👑 BOSS je dodelio titulu " + getRankLabel(rankId, target.gender) + " igraču " + target.name + "!");
  alert("✅ Dodeljena titula igraču " + target.name + "!");
};

setInterval(async () => {
  if (!currentUser || !myDbKey || currentUser.rankId === 12) return;
  try {
    const res = await fetch(DB_URL + "/players/" + myDbKey + ".json");
    const dbMe = await res.json();
    if (dbMe) {
      let changed = false;
      if (dbMe.coins !== undefined && dbMe.coins !== "INF" && Number(dbMe.coins) !== currentUser.coins) {
        currentUser.coins = Number(dbMe.coins);
        changed = true;
      }
      if (dbMe.rankId !== undefined && Number(dbMe.rankId) !== currentUser.rankId) {
        currentUser.rankId = Number(dbMe.rankId);
        changed = true;
      }
      if (changed) {
        updateHeaderUI();
        renderTableSeats();
      }
    }
  } catch (e) {}
}, 2500);
// === ČUVANJE SESIJE PRI OSVEŽAVANJU STRANICE (AUTO-LOGIN) ===
const origFinishLoginForSession = finishLogin;
finishLogin = function(saved, storageKey, isBossMode, fallbackNick, fallbackGender) {
  localStorage.setItem("nkc_active_session", JSON.stringify({
    saved: saved || null,
    storageKey: storageKey,
    isBossMode: isBossMode,
    fallbackNick: fallbackNick || "",
    fallbackGender: fallbackGender || "M"
  }));
  origFinishLoginForSession(saved, storageKey, isBossMode, fallbackNick, fallbackGender);
};

const logoutBtnEl = document.getElementById("btnLogout");
if (logoutBtnEl) {
  logoutBtnEl.onclick = async () => {
    if (confirm("Da li želiš da se odjaviš iz kluba?")) {
      localStorage.removeItem("nkc_active_session");
      if (myDbKey) {
        try {
          await fetch(DB_URL + "/players/" + myDbKey + ".json", { method: "DELETE" });
        } catch (e) {}
      }
      location.reload();
    }
  };
}

(function restoreSessionNow() {
  const sessionRaw = localStorage.getItem("nkc_active_session");
  if (!sessionRaw) return;
  try {
    const s = JSON.parse(sessionRaw);
    let freshSaved = s.saved;
    if (!s.isBossMode && s.storageKey) {
      const accounts = JSON.parse(localStorage.getItem("nkc_users") || "{}");
      if (accounts[s.storageKey]) freshSaved = accounts[s.storageKey];
    }
    finishLogin(freshSaved, s.storageKey, s.isBossMode, s.fallbackNick, s.fallbackGender);
  } catch (e) {
    localStorage.removeItem("nkc_active_session");
  }
})();
// === ZAŠTITA OD PREBRISAVANJA NOVČIĆA I RANGOVA ===
syncMyPlayerToDb = async function() {
  if (!currentUser || !myDbKey) return;
  try {
    const res = await fetch(DB_URL + "/players/" + myDbKey + ".json");
    const existing = await res.json();
    if (!existing) {
      await fetch(DB_URL + "/players/" + myDbKey + ".json", {
        method: "PUT",
        body: JSON.stringify({
          id: myDbKey,
          name: currentUser.name,
          gender: currentUser.gender,
          avatar: currentUser.avatar,
          rankId: currentUser.rankId,
          coins: currentUser.coins === Infinity ? "INF" : currentUser.coins,
          points: currentUser.points === Infinity ? "INF" : currentUser.points,
          frame: currentUser.frame,
          clan: currentUser.clan,
          lastSeen: Date.now()
        })
      });
    } else {
      await fetch(DB_URL + "/players/" + myDbKey + ".json", {
        method: "PATCH",
        body: JSON.stringify({ lastSeen: Date.now() })
      });
    }
  } catch (e) {}
};
