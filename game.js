const BOSS_SECRET_CODE = "skafiskafnjak";

let lang = "sr";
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
