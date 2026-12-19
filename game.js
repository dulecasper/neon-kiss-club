const BOSS_EMAIL = "dulecasper@gmail.com";

let lang = "sr";
let currency = "EUR";
let leagueDay = 1;
let currentRotation = 0;
let selectedTargetPlayer = null;
let activeDmPlayer = null;
let lastActivityTime = Date.now();
let authMode = "login";

let currentUser = null;
let players = new Array();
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
  document.getElementById("afkCountdown").textContent = `AFK: ${min}:${sec < 10 ? "0" : ""}${sec}`;

  if (idleMs >= 15 * 60 * 1000) {
    alert(lang === "sr"
      ? "Izbačeni ste sa stola zbog 15 minuta neaktivnosti kako bi ušli drugi igrači."
      : "You were removed from the table due to 15 minutes of inactivity.");
    location.reload();
  }
}, 1000);

["click", "keydown", "mousemove"].forEach(evt => window.addEventListener(evt, resetAfkTimer));

document.getElementById("tabAuthLogin").addEventListener("click", () => {
  authMode = "login";
  document.getElementById("tabAuthLogin").classList.add("active");
  document.getElementById("tabAuthRegister").classList.remove("active");
  document.getElementById("registerFields").classList.add("hidden");
  document.getElementById("btnEnterClub").textContent = "UĐI U KLUB";
});

document.getElementById("tabAuthRegister").addEventListener("click", () => {
  authMode = "register";
  document.getElementById("tabAuthRegister").classList.add("active");
  document.getElementById("tabAuthLogin").classList.remove("active");
  document.getElementById("registerFields").classList.remove("hidden");
  document.getElementById("btnEnterClub").textContent = "REGISTRUJ SE I UĐI (+3.000 🪙)";
});

document.getElementById("btnEnterClub").addEventListener("click", () => {
  const email = document.getElementById("inputEmail").value.trim().toLowerCase();
  const password = document.getElementById("inputPassword").value.trim();

  if (!email || !password) {
    alert("Unesite email i lozinku!");
    return;
  }

  let savedAccounts = JSON.parse(localStorage.getItem("nkc_accounts") || "{}");
  const isBoss = email === BOSS_EMAIL.toLowerCase();

  if (authMode === "register") {
    const nick = document.getElementById("inputNick").value.trim();
    const gender = document.getElementById("inputGender").value;
    if (!nick) {
      alert("Unesite svoj nadimak za klub!");
      return;
    }
    if (savedAccounts[email]) {
      alert("Nalog sa ovim email-om već postoji! Prebacite na karticu Prijava.");
      return;
    }
    savedAccounts[email] = {
      email,
      password,
      name: nick,
      gender,
      rankId: isBoss ? 12 : 1,
      coins: isBoss ? "INF" : 3000,
      points: isBoss ? "INF" : 0,
      frame: isBoss ? "frame-royal-boss" : "frame-default",
      clan: "VELVET",
      lastBonusDate: ""
    };
    localStorage.setItem("nkc_accounts", JSON.stringify(savedAccounts));
  } else {
    if (!savedAccounts[email]) {
      if (isBoss) {
        savedAccounts[email] = {
          email,
          password,
          name: "BOSS",
          gender: "M",
          rankId: 12,
          coins: "INF",
          points: "INF",
          frame: "frame-royal-boss",
          clan: "VELVET",
          lastBonusDate: ""
        };
        localStorage.setItem("nkc_accounts", JSON.stringify(savedAccounts));
      } else {
        alert("Nalog nije pronađen! Kliknite na karticu 'Registracija' da napravite nalog.");
        return;
      }
    } else if (savedAccounts[email].password !== password) {
      alert("Pogrešna lozinka!");
      return;
    }
  }

  const acc = savedAccounts[email];
  currentUser = {
    id: "me",
    email: acc.email,
    name: acc.name,
    gender: acc.gender,
    avatar: isBoss ? "👑" : (acc.gender === "F" ? "💃" : "🕺"),
    rankId: isBoss ? 12 : acc.rankId,
    coins: isBoss ? Infinity : Number(acc.coins),
    points: isBoss ? Infinity : Number(acc.points),
    frame: acc.frame,
    clan: acc.clan,
    contribution: 0
  };

  if (!isBoss) {
    const today = new Date().toDateString();
    if (acc.lastBonusDate !== today) {
      acc.lastBonusDate = today;
      currentUser.coins += 1000;
      acc.coins = currentUser.coins;
      localStorage.setItem("nkc_accounts", JSON.stringify(savedAccounts));
      addSystemMsg(`🎁 Dobrodošli ${currentUser.name}! Dodeljeno +1.000 dnevnih novčića!`);
    } else {
      addSystemMsg(`🎉 Dobrodošli nazad u Neon Kiss Club, ${currentUser.name}!`);
    }
  } else {
    document.getElementById("btnBossPanel").classList.remove("hidden");
    addSystemMsg(`👑 BOSS ${currentUser.name} je ušao za sto!`);
  }

  players = [currentUser, ...JSON.parse(JSON.stringify(INITIAL_BOTS))];
  document.getElementById("loginModal").classList.remove("active");
  updateHeaderUI();
  renderTableSeats();
  renderShop();
  renderFrames();
  renderLeague();
});

function saveCurrentUserProgress() {
  if (!currentUser || !currentUser.email || currentUser.rankId === 12) return;
  let savedAccounts = JSON.parse(localStorage.getItem("nkc_accounts") || "{}");
  if (savedAccounts[currentUser.email]) {
    savedAccounts[currentUser.email].coins = currentUser.coins;
    savedAccounts[currentUser.email].points = currentUser.points;
    savedAccounts[currentUser.email].rankId = currentUser.rankId;
    savedAccounts[currentUser.email].frame = currentUser.frame;
    localStorage.setItem("nkc_accounts", JSON.stringify(savedAccounts));
  }
}

function updateHeaderUI() {
  if (!currentUser) return;
  document.getElementById("userCoins").textContent = currentUser.coins === Infinity ? "∞" : currentUser.coins.toLocaleString();
  document.getElementById("userPoints").textContent = currentUser.points === Infinity ? "∞" : currentUser.points.toLocaleString();
  saveCurrentUserProgress();
}

function renderTableSeats() {
  const container = document.getElementById("seatsContainer");
  container.innerHTML = "";
  const total = players.length;

  players.forEach((p, idx) => {
    const angle = (idx / total) * 2 * Math.PI - Math.PI / 2;
    const radius = 44;
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);

    const seat = document.createElement("div");
    seat.className = "seat" + (selectedTargetPlayer && selectedTargetPlayer.id === p.id ? " selected-target" : "");
    seat.style.left = `${x}%`;
    seat.style.top = `${y}%`;

    let rankClass = "seat-rank";
    if (p.rankId === 12) rankClass += " rank-boss";
    else if (p.rankId === 11) rankClass += " rank-mod";
    else if (p.rankId >= 5) rankClass += " rank-vip";

    seat.innerHTML = `
      <div class="avatar-ring ${p.frame}">${p.avatar}</div>
      <div class="seat-name">[${p.clan}] ${p.name}</div>
      <div class="${rankClass}">${getRankLabel(p.rankId, p.gender)}</div>
    `;
    seat.addEventListener("click", () => openPlayerProfile(p));
    container.appendChild(seat);
  });
}

document.getElementById("btnSpin").addEventListener("click", () => {
  const otherPlayers = players.filter(p => p.id !== "me");
  const target = otherPlayers[Math.floor(Math.random() * otherPlayers.length)];
  const targetIndex = players.findIndex(p => p.id === target.id);

  const sliceAngle = 360 / players.length;
  const targetAngle = targetIndex * sliceAngle;
  currentRotation += 1440 + (targetAngle - (currentRotation % 360));

  document.getElementById("bottleWrapper").style.transform = `rotate(${currentRotation}deg)`;
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("giftTray").classList.add("hidden");

  setTimeout(() => {
    selectedTargetPlayer = target;
    renderTableSeats();
    document.getElementById("actionBar").classList.remove("hidden");
    document.getElementById("actionPrompt").innerHTML =
      lang === "sr"
        ? `Flaša je pokazala na: <strong>${target.name}</strong> (${getRankLabel(target.rankId, target.gender)})`
        : `Bottle pointed at: <strong>${target.name}</strong> (${getRankLabel(target.rankId, target.gender)})`;
  }, 3300);
});

document.getElementById("btnKiss").addEventListener("click", () => {
  if (!selectedTargetPlayer) return;
  triggerViberKissAnimation("💋");

  if (currentUser.points !== Infinity) {
    currentUser.points += 50;
    checkAutoRankUp();
  }
  if (leagueDay === 2 && currentUser.rankId !== 12) {
    addClanLeaguePoints(currentUser.clan, 100);
  }

  addSystemMsg(`💋 ${currentUser.name} i ${selectedTargetPlayer.name} su se poljubili!`);
  updateHeaderUI();
  renderTableSeats();
  document.getElementById("actionBar").classList.add("hidden");
});

function triggerViberKissAnimation(emoji) {
  const layer = document.getElementById("kissAnimationLayer");
  for (let i = 0; i < 5; i++) {
    const el = document.createElement("div");
    el.className = "flying-kiss";
    el.textContent = emoji;
    el.style.left = `${42 + Math.random() * 16}%`;
    el.style.animationDelay = `${i * 0.12}s`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 2000);
  }
}

document.getElementById("btnOpenGiftMenu").addEventListener("click", () => {
  const tray = document.getElementById("giftTray");
  tray.classList.toggle("hidden");
  tray.innerHTML = "";

  GIFTS.forEach(g => {
    const btn = document.createElement("button");
    btn.className = "gift-item-btn";
    btn.textContent = `${g.icon} ${lang === "sr" ? g.sr : g.en} (${g.cost} 🪙)`;
    btn.addEventListener("click", () => sendGift(g));
    tray.appendChild(btn);
  });
