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
  const afkEl = document.getElementById("afkCountdown");

    const uName = (currentUser.name || "").trim().toLowerCase();
  if (Number(currentUser.rankId) === 99 || currentUser.isBoss || currentUser.role === "boss" || uName === "boss" || uName === "duki") {
    if (afkEl) afkEl.textContent = "👑 BOSS (Bez AFK)";
    return;
  }


  const idleMs = Date.now() - lastActivityTime;
  const remainingSec = Math.max(0, Math.floor((15 * 60 * 1000 - idleMs) / 1000));
  const min = Math.floor(remainingSec / 60);
  const sec = remainingSec % 60;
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

  players = [currentUser];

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
  if (currentUser.rankId !== 99 && currentUser.storageKey) {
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
  const myGender = (currentUser && currentUser.gender) ? currentUser.gender : "M";
  const oppositePlayers = players.filter(p => p.id !== "me" && p.gender !== myGender);
  const pool = oppositePlayers.length > 0 ? oppositePlayers : players.filter(p => p.id !== "me");
  if (pool.length === 0) return;

  const target = pool[Math.floor(Math.random() * pool.length)];
  const targetIndex = players.findIndex(p => p.id === target.id);
  const targetAngle = targetIndex * (360 / players.length);
  const delta = ((targetAngle - (currentRotation % 360)) + 360) % 360;
  currentRotation += 1440 + delta;
  document.getElementById("bottleWrapper").style.transform = "rotate(" + currentRotation + "deg)";
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("giftTray").classList.add("hidden");
  setTimeout(() => {
    selectedTargetPlayer = target;
    renderTableSeats();
    document.getElementById("actionBar").classList.remove("hidden");
    document.getElementById("actionPrompt").innerHTML = "Flaša je pokazala na: <strong>" + target.name + "</strong>";
  }, 3300);
};


document.getElementById("btnKiss").onclick = () => {
  if (!selectedTargetPlayer) return;
  triggerViberKissAnimation("💋");
  if (currentUser.points !== Infinity) {
    currentUser.points += 50;
    checkAutoRankUp();
  }
  if (leagueDay === 2 && currentUser.rankId !== 99) addClanLeaguePoints(currentUser.clan, 100);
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
  if (leagueDay === 1 && currentUser.rankId !== 99) addClanLeaguePoints(currentUser.clan, gift.leaguePts);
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
  if (currentUser.rankId >= 14) return;
  for (let r = 14; r >= 2; r--) {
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

function addPublicMsg(sender, text, color, rankId) {
  const list = document.getElementById("publicMessages");
  if (list) {
    list.style.background = "#ffffff";
    list.style.color = "#111111";
  }
  const div = document.createElement("div");
  div.className = "msg-item";

  const sLow = (sender || "").trim().toLowerCase();
  const rId = Number(rankId) || 1;
  const isBossMsg = color === "#d4a017" || rId === 99 || sLow === "boss" || sLow === "duki";

  // Određivanje VIP ikonice ispred imena
  let icon = "";
  if (isBossMsg) icon = "👑 ";
  else if (rId === 15) icon = "🛡️ ";
  else if (rId >= 12) icon = "💎 ";
  else if (rId >= 9) icon = "⭐ ";

  if (isBossMsg) {
    // Ekskluzivna kraljevsko zlatna kartica samo za BOSS-a
    div.style.cssText = "background:linear-gradient(90deg, #fff6d1, #ffeaa0) !important;border-left:4px solid #c59b08 !important;padding:6px 10px !important;border-radius:8px !important;margin:4px 0 !important;box-shadow:0 2px 6px rgba(197,155,8,0.25) !important;";
    div.innerHTML = `<strong style="color:#7a5200 !important;font-weight:900 !important;">${icon}${sender}:</strong> <span style="color:#8a5a00 !important;font-weight:900 !important;">${text}</span>`;
  } else {
    // Blagi VIP okvir za VIP 8+ i Moderatora
    if (rId >= 12) {
      div.style.cssText = "background:rgba(123,31,162,0.07) !important;border-left:3px solid #9c27b0 !important;padding:5px 8px !important;border-radius:6px !important;margin:3px 0 !important;";
    }
    const textStyle = color ? ` style="color:${color} !important;font-weight:700 !important;"` : ` style="color:#111111 !important;"`;
    div.innerHTML = `<strong style="color:#000 !important;">${icon}${sender}:</strong> <span${textStyle}>${text}</span>`;
  }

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

    RANKS.filter(r => r.buyable || r.id === 17 || r.id === 18).forEach(r => {
    const card = document.createElement("div");
    card.className = "shop-card";
    const badge = typeof getRankBadgeSVG === "function" ? getRankBadgeSVG(r.id) : "";
    const label = r.srM;

    if (r.buyable) {
      const price = currency === "EUR" ? r.eur.toFixed(2) + " €" : r.rsd + " din.";
      card.innerHTML = `<div>${badge}<strong>${label}</strong> <small style="opacity:0.75;">(${r.minPoints.toLocaleString()} pts)</small></div>` +
        `<button class='btn-neon-pink'>${price}</button>`;
      card.querySelector("button").onclick = () => {
        if (currentUser.rankId < r.id) currentUser.rankId = r.id;
        updateHeaderUI();
        renderTableSeats();
        addSystemMsg("👑 Otključan rang: " + label + "!");
      };
    } else {
      const borderCol = r.id === 17 ? "#00ffaa" : "#ff9900";
      card.style.border = `1px solid ${borderCol}`;
      card.innerHTML = `<div>${badge}<strong style="color:${borderCol};">${label}</strong> <small style="opacity:0.85;">(${r.minPoints.toLocaleString()} pts)</small></div>` +
        `<span style="font-size:0.78rem;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,0.08);color:${borderCol};font-weight:700;">🏆 Samo poenima</span>`;
    }
    rankList.appendChild(card);
  });
}

document.getElementById("btnShop").onclick = () => {
  renderShop();
  const modal = document.getElementById("shopModal");
  modal.classList.add("active");
  modal.style.cssText = "display:flex !important; position:fixed !important; inset:0 !important; width:100vw !important; height:100dvh !important; z-index:9999999 !important; background:#0d0f1a !important; padding:0 !important; margin:0 !important; overflow-y:auto !important; align-items:flex-start !important; justify-content:center !important;";
  const box = modal.querySelector(".modal-box");
  if (box) {
    box.style.cssText = "width:100% !important; max-width:100% !important; min-height:100dvh !important; margin:0 !important; border-radius:0 !important; border:none !important; padding:16px 18px 80px 18px !important; box-sizing:border-box !important; background:#0d0f1a !important;";
  }
  const header = modal.querySelector(".modal-header");
  if (header) {
    header.style.cssText = "position:sticky !important; top:0 !important; z-index:1000000 !important; background:#0d0f1a !important; padding:12px 0 !important; border-bottom:1px solid rgba(255,255,255,0.15) !important; display:flex !important; align-items:center !important; justify-content:space-between !important;";
  }
  const closeBtn = modal.querySelector(".close-modal");
  if (closeBtn) {
    closeBtn.style.cssText = "width:42px !important; height:42px !important; font-size:26px !important; background:#ff2e7e !important; color:#fff !important; border:none !important; border-radius:10px !important; cursor:pointer !important; display:flex !important; align-items:center !important; justify-content:center !important; flex-shrink:0 !important;";
  }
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

function applyLanguage() {
  const isEn = lang === "en";
  localStorage.setItem("nk_lang", lang);

  const pairs = [
    ["Moj Profil", "My Profile"],
    ["Prodavnica", "Shop"],
    ["Ramovi", "Frames"],
    ["Članovi", "Members"],
    ["Voćkice", "Slots"],
    ["Vockice", "Slots"],
    ["Odjavi se", "Logout"],
    ["ZAVRTI FLAŠU", "SPIN BOTTLE"],
    ["POLJUBI", "KISS"],
    ["Muzika u sobi", "Room Music"],
    ["Javni Čet", "Public Chat"],
    ["Na redu:", "Turn:"],
    ["Sto #", "Table #"],
    ["igrača uživo", "players live"],
    ["POKLONI", "GIFTS"],
    ["DAN ", "DAY "]
  ];

  document.querySelectorAll("button, span, div, h2, h3").forEach(el => {
    if (el.children.length > 0 && el.tagName !== "BUTTON") return;
    let txt = el.textContent;
    if (!txt) return;
    pairs.forEach(([sr, en]) => {
      const from = isEn ? sr : en;
      const to = isEn ? en : sr;
      if (txt.includes(from)) {
        txt = txt.replace(from, to);
        el.textContent = txt;
      }
    });
  });

  const inp = document.getElementById("chatInput") || document.querySelector("input[placeholder*='poruku'], input[placeholder*='message']");
  if (inp) inp.placeholder = isEn ? "Write a message in the club..." : "Napiši poruku u klubu...";

  if (typeof renderTableSeats === "function") renderTableSeats();
  if (typeof renderShop === "function") renderShop();
  if (typeof renderFrames === "function") renderFrames();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
}
const savedNkLang = localStorage.getItem("nk_lang");
if (savedNkLang === "en" || savedNkLang === "sr") { lang = savedNkLang; setTimeout(applyLanguage, 600); }
document.getElementById("btnLang").onclick = () => { lang = lang === "sr" ? "en" : "sr"; applyLanguage(); };
// KRAJ PREVODA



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
                if (now - p.lastSeen < 45000 || Number(p.rankId) === 99 || p.isBoss || (p.name || "").trim().toLowerCase() === "boss" || (p.name || "").trim().toLowerCase() === "duki") {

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
          list.style.background = "#ffffff";
          list.style.color = "#111111";
          list.innerHTML = "";
          keys.forEach(k => {
            const m = dataM[k];
            if (m.sender === "SYSTEM") {
              addSystemMsg(m.text);
              const lastSys = list.lastElementChild;
              if (lastSys && (m.text.includes("BOSS") || m.text.includes("VIP"))) {
                lastSys.style.cssText = "background:linear-gradient(90deg, #fff8dc, #ffecb3) !important;color:#8a5a00 !important;font-weight:800 !important;border:1px solid #d4af37 !important;border-radius:8px !important;padding:5px 8px !important;text-align:center !important;";
              }
            } else {
              addPublicMsg(m.sender, m.text, m.color || "", m.rankId || 1);
            }
          });
          lastMsgId = newestKey;
        }



    }
  } catch (e) {}
}

async function sendLiveMessage(sender, text, color, rankId) {
  try {
    await fetch(DB_URL + "/chat.json", {
      method: "POST",
      body: JSON.stringify({
        sender: sender,
        text: text,
        color: color || "",
        rankId: rankId || 1,
        time: Date.now()
      })
    });
    fetchLiveState();
  } catch (e) {}
}

document.getElementById("btnSendPublic").onclick = () => {
  const input = document.getElementById("publicInput");
  const txt = input.value.trim();
  if (!txt || !currentUser) return;
  input.value = "";

  const uName = (currentUser.name || "").trim().toLowerCase();
  const isBoss = Number(currentUser.rankId) === 99 || currentUser.isBoss || currentUser.role === "boss" || uName === "boss" || uName === "duki";
  const finalColor = isBoss ? "#d4a017" : (currentUser.chatColor || "");
  const finalRank = isBoss ? 99 : (Number(currentUser.rankId) || 1);

  sendLiveMessage(currentUser.name, txt, finalColor, finalRank);
};



window.addEventListener("beforeunload", () => {
  if (myDbKey && (!currentUser || currentUser.rankId !== 99)) {
    navigator.sendBeacon(DB_URL + "/players/" + myDbKey + ".json", "");
  }
});

// === LIVE BOSS PANEL (SAMO PRAVI BOSS MOŽE DA ŠALJE PARICE) ===
(function lockSendCoinsToBossOnly() {
  const checkBoss = () => {
    const isBoss = typeof currentUser !== "undefined" && currentUser && (
      Number(currentUser.rankId) === 16 ||
      currentUser.isBoss === true ||
      String(currentUser.name || "").trim().toUpperCase() === "BOSS"
    );
    const btn = document.getElementById("btnBossSendCoins");
    const card = btn ? btn.closest(".boss-card") : null;
    if (card) card.style.display = isBoss ? "" : "none";
  };
  setInterval(checkBoss, 1500);
})();

document.getElementById("btnBossSendCoins").onclick = async () => {
  const isBoss = typeof currentUser !== "undefined" && currentUser && (
    Number(currentUser.rankId) === 16 ||
    currentUser.isBoss === true ||
    String(currentUser.name || "").trim().toUpperCase() === "BOSS"
  );
  if (!isBoss) {
    alert("Samo BOSS može da šalje novčiće!");
    return;
  }

  const targetId = document.getElementById("bossTargetCoins").value;
  const amount = Number(document.getElementById("bossCoinAmount").value);
  const target = players.find(p => p.id === targetId);
  if (!target || amount === 0) {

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
document.getElementById("btnBossRemoveCoins").onclick = async () => {
  const isBoss = typeof currentUser !== "undefined" && currentUser && (
    Number(currentUser.rankId) === 16 ||
    currentUser.isBoss === true ||
    String(currentUser.name || "").trim().toUpperCase() === "BOSS"
  );
  if (!isBoss) {
    alert("Samo BOSS može da skida novčiće!");
    return;
  }
  const targetId = document.getElementById("bossTargetCoins").value;
  const amount = Math.abs(Number(document.getElementById("bossCoinAmount").value));
  const target = players.find(p => p.id === targetId);
  if (!target || !amount || amount <= 0) {
    alert("Izaberi igrača i upiši cifru!");
    return;
  }
  if (target.id === "me") {
    if (currentUser.coins !== Infinity) currentUser.coins = Math.max(0, currentUser.coins - amount);
    updateHeaderUI();
  } else {
    const res = await fetch(DB_URL + "/players/" + target.id + "/coins.json");
    const curCoins = await res.json();
    const newCoins = Math.max(0, (Number(curCoins) || 0) - amount);
    await fetch(DB_URL + "/players/" + target.id + "/coins.json", {
      method: "PUT",
      body: JSON.stringify(newCoins)
    });
    const memberKey = String(target.name || "").trim().toLowerCase().replace(/[^a-z0-9_]/g, "");
    if (memberKey) {
      await fetch(DB_URL + "/members/" + memberKey + "/coins.json", {
        method: "PUT",
        body: JSON.stringify(newCoins)
      });
    }
  }
  document.getElementById("bossCoinAmount").value = "";
  alert("✅ Skinuto " + amount.toLocaleString() + " novčića igraču " + target.name + "!");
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
// === 3D GEJMING BEDŽEVI PO RANGOVIMA + LEGENDARY & MISTIK + BOSS GRB ===
function getRankBadgeSVG(rankId) {
  const styles = {
    1:  { c1: "#cd7f32", c2: "#8c4a19", rim: "#f3b072", stars: "★",   wings: false, crown: false },
    2:  { c1: "#d88a3c", c2: "#7c3f11", rim: "#ffd09b", stars: "★★",  wings: false, crown: false },
    3:  { c1: "#e69c4c", c2: "#6e350c", rim: "#ffe1ba", stars: "★★★", wings: false, crown: false },
    4:  { c1: "#d9e2ec", c2: "#627d98", rim: "#ffffff", stars: "★",   wings: true,  crown: false },
    5:  { c1: "#ffd700", c2: "#b8860b", rim: "#fff6a9", stars: "★",   wings: true,  crown: false },
    6:  { c1: "#ffdf33", c2: "#a67600", rim: "#fff9c4", stars: "★★",  wings: true,  crown: false },
    7:  { c1: "#ffe666", c2: "#996b00", rim: "#ffffff", stars: "★★★", wings: true,  crown: false },
    8:  { c1: "#00f0ff", c2: "#006699", rim: "#b3faff", stars: "♦",   wings: true,  crown: true },
    9:  { c1: "#ff2a85", c2: "#80003a", rim: "#ff99c8", stars: "♦♦",  wings: true,  crown: true },
    10: { c1: "#b84dff", c2: "#4b0082", rim: "#e8c2ff", stars: "👑",  wings: true,  crown: true },
    11: { c1: "#00d4ff", c2: "#003d66", rim: "#99ebff", stars: "💎",  wings: true,  crown: true },
    12: { c1: "#ff3399", c2: "#660033", rim: "#ffb3d9", stars: "💎",  wings: true,  crown: true },
    13: { c1: "#9d4edd", c2: "#240046", rim: "#e0aaff", stars: "⚡",  wings: true,  crown: true },
    14: { c1: "#ffd166", c2: "#7f4f24", rim: "#fff3b0", stars: "👑",  wings: true,  crown: true },
    15: { c1: "#00e676", c2: "#005c2e", rim: "#a5ffcf", stars: "⚔️",  wings: true,  crown: false },
    16: { c1: "#ff9900", c2: "#b31b00", rim: "#ffe066", stars: "🔥",  wings: true,  crown: true, badgeClass: "rank-badge-legendary" },
    17: { c1: "#00ffaa", c2: "#5b00b8", rim: "#80ffea", stars: "🔮",  wings: true,  crown: true, badgeClass: "rank-badge-mistik" },
    99: { c1: "#ff1744", c2: "#5e0013", rim: "#ffd700", stars: "👑",  wings: true,  crown: true }
  };
  const s = styles[rankId] || styles[1];
  const gid = "bg_" + rankId + "_" + Math.floor(Math.random() * 9999);
  const w = rankId === 99 ? 34 : (rankId === 17 ? 32 : (rankId === 16 ? 30 : 26));
  const h = rankId === 99 ? 34 : (rankId === 17 ? 32 : (rankId === 16 ? 30 : 26));
  const extraClass = s.badgeClass ? ` class="${s.badgeClass}"` : "";

  return `<svg${extraClass} width="${w}" height="${h}" viewBox="0 0 64 64" style="vertical-align:middle;margin-right:4px;">
    <defs>
      <linearGradient id="${gid}" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="${s.c1}"/>
        <stop offset="100%" stop-color="${s.c2}"/>
      </linearGradient>
    </defs>
    ${s.wings ? `<path d="M12 24 L2 18 L6 30 L2 36 L14 38 Z M52 24 L62 18 L58 30 L62 36 L50 38 Z" fill="${s.rim}" opacity="0.85"/>` : ""}
    <polygon points="32,8 52,18 48,46 32,58 16,46 12,18" fill="url(#${gid})" stroke="${s.rim}" stroke-width="3"/>
    <polygon points="32,14 46,22 43,43 32,52 21,43 18,22" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.5"/>
    ${s.crown ? `<polygon points="22,10 26,3 32,8 38,3 42,10" fill="#ffd700" stroke="#fff" stroke-width="1"/>` : ""}
    <text x="32" y="38" text-anchor="middle" fill="#ffffff" font-size="${rankId === 99 ? 18 : 14}" font-weight="900">${s.stars}</text>
  </svg>`;
}


getRankLabel = function(rankId, gender) {
  const r = RANKS.find(x => x.id === rankId) || RANKS[0];
  if (lang === "en") return r.en;
  return gender === "F" ? r.srF : r.srM;
};

renderTableSeats = function() {
  const container = document.getElementById("seatsContainer");
  if (!container) return;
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
    ring.style.overflow = "hidden";

    if (p.photoUrl) {
      const img = document.createElement("img");
      img.src = p.photoUrl;
      img.alt = p.name;
      img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;";
      ring.appendChild(img);
    } else {
      ring.innerHTML = p.rankId === 12 ? getRankBadgeSVG(12) : (p.avatar || (p.gender === "F" ? "💃" : "🕺"));
    }

    const nameEl = document.createElement("div");
    nameEl.className = "seat-name";
    nameEl.textContent = "(" + p.clan + ") " + p.name;

    const rankEl = document.createElement("div");
    rankEl.className = "seat-rank";
    rankEl.style.cssText = "display:flex;align-items:center;justify-content:center;gap:2px;";
    if (p.rankId === 12) rankEl.classList.add("rank-boss");
    else if (p.rankId === 11) rankEl.classList.add("rank-mod");
    else if (p.rankId >= 5) rankEl.classList.add("rank-vip");
    rankEl.innerHTML = getRankBadgeSVG(p.rankId) + "<span>" + getRankLabel(p.rankId, p.gender) + "</span>";

    seat.appendChild(ring);
    seat.appendChild(nameEl);
    seat.appendChild(rankEl);
    seat.onclick = () => openPlayerProfile(p);
    container.appendChild(seat);
  });
};

if (currentUser) renderTableSeats();
// === PROFIL IGRAČA SA UBACIVANJEM SLIKE IZ GALERIJE ===
openPlayerProfile = function(p) {
  const isMe = (p.id === "me" || (myDbKey && p.id === myDbKey));
  const target = isMe ? currentUser : p;

  document.getElementById("profName").innerHTML = getRankBadgeSVG(target.rankId) + " " + target.name + " [" + target.clan + "]";

  let avatarPreview = "";
  if (target.photoUrl) {
    avatarPreview = `<img src="${target.photoUrl}" style="width:96px;height:96px;border-radius:50%;object-fit:cover;border:3px solid #ff2a85;display:block;margin:0 auto 12px;" />`;
  } else {
    avatarPreview = `<div style="width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,0.08);border:3px solid #ff2a85;display:flex;align-items:center;justify-content:center;font-size:2.4rem;margin:0 auto 12px;">${target.rankId === 12 ? getRankBadgeSVG(12) : (target.avatar || "😎")}</div>`;
  }

  document.getElementById("profDetails").innerHTML =
    avatarPreview +
    "<p style='text-align:center;'><strong>Rang:</strong> " + getRankLabel(target.rankId, target.gender) + "</p>" +
    "<p style='text-align:center;'><strong>Poeni:</strong> " + (target.points === Infinity ? "∞" : Number(target.points).toLocaleString()) + " ⭐</p>" +
    "<p style='text-align:center;'><strong>Novčići:</strong> " + (target.coins === Infinity ? "∞" : Number(target.coins).toLocaleString()) + " 🪙</p>";

  const actions = document.getElementById("profActions");
  actions.innerHTML = "";

  if (isMe) {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.style.display = "none";

    const uploadBtn = document.createElement("button");
    uploadBtn.type = "button";
    uploadBtn.className = "btn-neon-pink full-width";
    uploadBtn.style.marginTop = "10px";
    uploadBtn.textContent = "📷 Ubaci sliku iz galerije";
    uploadBtn.onclick = () => fileInput.click();

    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = async () => {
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

          if (myDbKey) {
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

    actions.appendChild(fileInput);
    actions.appendChild(uploadBtn);

    if (currentUser.photoUrl) {
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-muted full-width";
      removeBtn.style.marginTop = "8px";
      removeBtn.textContent = "🗑️ Ukloni sliku";
      removeBtn.onclick = async () => {
        currentUser.photoUrl = "";
        if (currentUser.storageKey) {
          localStorage.removeItem("nkc_custom_pic_" + currentUser.storageKey);
        }
        renderTableSeats();
        openPlayerProfile(currentUser);
        if (myDbKey) {
          try {
            await fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
              method: "PUT",
              body: JSON.stringify("")
            });
          } catch (err) {}
        }
      };
      actions.appendChild(removeBtn);
    }
  } else {
    const dmBtn = document.createElement("button");
    dmBtn.type = "button";
    dmBtn.className = "btn-neon-cyan full-width";
    dmBtn.style.marginTop = "10px";
    dmBtn.textContent = "🔒 Pošalji privatnu poruku (DM)";
    dmBtn.onclick = () => {
      document.getElementById("profileModal").classList.remove("active");
      openPrivateChat(target);
    };
    actions.appendChild(dmBtn);
  }

  document.getElementById("profileModal").classList.add("active");
};

// Učitavanje sačuvane slike iz galerije pri ponovnom ulasku ili osvežavanju
const origFinishLoginCustomPic = finishLogin;
finishLogin = function(saved, storageKey, isBossMode, fallbackNick, fallbackGender) {
  origFinishLoginCustomPic(saved, storageKey, isBossMode, fallbackNick, fallbackGender);
  if (storageKey) {
    const savedCustomPic = localStorage.getItem("nkc_custom_pic_" + storageKey);
    if (savedCustomPic) {
      currentUser.photoUrl = savedCustomPic;
      renderTableSeats();
      if (myDbKey) {
        fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
          method: "PUT",
          body: JSON.stringify(savedCustomPic)
        }).catch(() => {});
      }
    }
  }
};
setInterval(() => {
  const wb = document.querySelector(".wallet-box");
  if (!wb) return;
  const cVal = document.getElementById("userCoins")?.textContent || wb.children[0]?.textContent?.trim() || "0";
  const pVal = document.getElementById("userPoints")?.textContent || wb.children[1]?.textContent?.trim() || "0";
  if (wb.children[0] && wb.children[0].querySelector("svg")) {
    wb.children[0].innerHTML = `🪙 <span id="userCoins">${cVal}</span>`;
    wb.children[0].style.cssText = "display:inline-flex;align-items:center;gap:5px;color:#ffd700;font-weight:900;font-size:1rem;";
  }
  if (wb.children[1] && wb.children[1].querySelector("svg")) {
    wb.children[1].innerHTML = `⭐ <span id="userPoints">${pVal}</span>`;
    wb.children[1].style.cssText = "display:inline-flex;align-items:center;gap:5px;color:#00f0ff;font-weight:900;font-size:1rem;";
  }
}, 1000);

