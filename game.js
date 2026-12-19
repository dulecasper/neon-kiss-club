const BOSS_SECRET_CODE = "skafiskafnjak";

let lang = "sr";
let currency = "EUR";
let leagueDay = 1;
let currentRotation = 0;
let selectedTargetPlayer = null;
let activeDmPlayer = null;
let lastActivityTime = Date.now();

let currentUser = null;
let players = new Array();
let clans = JSON.parse(JSON.stringify(INITIAL_CLANS));
let dmHistory = {};

function getRankLabel(rankId, gender) {
  const r = RANKS.find(x => x.id === rankId) || RANKS.at(0);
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
  document.getElementById("afkCountdown").textContent = "AFK: " + min + ":" + (sec < 10 ? "0" : "") + sec;
  if (idleMs >= 15 * 60 * 1000) {
    alert("Izbačeni ste sa stola zbog 15 minuta neaktivnosti.");
    location.reload();
  }
}, 1000);

window.addEventListener("click", resetAfkTimer);
window.addEventListener("keydown", resetAfkTimer);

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

  const saved = accounts[key];
  currentUser = {
    id: "me",
    name: isBossMode ? nick : saved.name,
    gender: isBossMode ? gender : saved.gender,
    avatar: isBossMode ? "👑" : ((isBossMode ? gender : saved.gender) === "F" ? "💃" : "🕺"),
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
      localStorage.setItem("nkc_users", JSON.stringify(accounts));
      addSystemMsg("🎁 Dobrodošli " + currentUser.name + "! Dodeljeno 3.000 + 1.000 dnevnih novčića!");
    } else {
      addSystemMsg("🎉 Dobrodošli nazad, " + currentUser.name + "!");
    }
  } else {
    document.getElementById("btnBossPanel").classList.remove("hidden");
    addSystemMsg("👑 BOSS " + currentUser.name + " je ušao za sto!");
  }

  players = new Array(currentUser).concat(JSON.parse(JSON.stringify(INITIAL_BOTS)));
  document.getElementById("loginModal").classList.remove("active");
  updateHeaderUI();
  renderTableSeats();
  renderShop();
  renderFrames();
  renderLeague();
}

document.getElementById("btnEnterMember").onclick = function() { enterClub(false); };
document.getElementById("btnEnterBoss").onclick = function() { enterClub(true); };

function updateHeaderUI() {
  if (!currentUser) return;
  document.getElementById("userCoins").textContent = currentUser.coins === Infinity ? "∞" : currentUser.coins.toLocaleString();
  document.getElementById("userPoints").textContent = currentUser.points === Infinity ? "∞" : currentUser.points.toLocaleString();
  if (currentUser.rankId !== 12) {
    let accounts = JSON.parse(localStorage.getItem("nkc_users") || "{}");
    const key = currentUser.name.toLowerCase();
    if (accounts[key]) {
      accounts[key].coins = currentUser.coins;
      accounts[key].points = currentUser.points;
      accounts[key].rankId = currentUser.rankId;
      accounts[key].frame = currentUser.frame;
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
    seat.onclick = function() { openPlayerProfile(p); };
    container.appendChild(seat);
  });
}

document.getElementById("btnSpin").onclick = function() {
  const otherPlayers = players.filter(p => p.id !== "me");
  const target = otherPlayers.at(Math.floor(Math.random() * otherPlayers.length));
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
    document.getElementById("actionPrompt").textContent = "Flaša je pokazala na: " + target.name + " (" + getRankLabel(target.rankId, target.gender) + ")";
  }, 3300);
};

document.getElementById("btnKiss").onclick = function() {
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

document.getElementById("btnOpenGiftMenu").onclick = function() {
  const tray = document.getElementById("giftTray");
  tray.classList.toggle("hidden");
  tray.innerHTML = "";
  GIFTS.forEach(g => {
    const btn = document.createElement("button");
    btn.className = "gift-item-btn";
    btn.textContent = g.icon + " " + (lang === "sr" ? g.sr : g.en) + " (" + g.cost + " 🪙)";
    btn.onclick = function() { sendGift(g); };
    tray.appendChild(btn);
  });
};

function sendGift(gift) {
  if (!selectedTargetPlayer) return;
  if (currentUser.coins !== Infinity && currentUser.coins < gift.cost) { alert("Nemate dovoljno novčića!"); return; }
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

document.getElementById("btnSkip").onclick = function() {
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
