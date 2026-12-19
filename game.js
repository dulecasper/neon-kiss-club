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
  document.getElementById("afkCountdown").textContent = lang === "sr" ? "Aktivan" : "Active";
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

document.getElementById("btnEnterClub").addEventListener("click", () => {
  const nick = document.getElementById("inputNick").value.trim() || "Igrač";
  const gender = document.getElementById("inputGender").value;
  const role = document.getElementById("inputRole").value;

  const isBoss = role === "BOSS";
  currentUser = {
    id: "me",
    name: nick,
    gender,
    avatar: isBoss ? "👑" : (gender === "F" ? "💃" : "🕺"),
    rankId: isBoss ? 12 : 1,
    coins: isBoss ? Infinity : 3000,
    points: isBoss ? Infinity : 0,
    frame: isBoss ? "frame-royal-boss" : "frame-default",
    clan: "VELVET",
    contribution: 0
  };

  if (!isBoss) {
    const today = new Date().toDateString();
    const lastBonus = localStorage.getItem("nkc_daily_bonus");
    if (lastBonus !== today) {
      localStorage.setItem("nkc_daily_bonus", today);
      currentUser.coins += 1000;
      addSystemMsg(`🎁 Dobrodošli! Dodeljeno 3.000 + 1.000 dnevnih novčića!`);
    } else {
      addSystemMsg(`🎉 Dobrodošli u Neon Kiss Club! Početni bonus: 3.000 novčića.`);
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

function updateHeaderUI() {
  if (!currentUser) return;
  document.getElementById("userCoins").textContent = currentUser.coins === Infinity ? "∞" : currentUser.coins.toLocaleString();
  document.getElementById("userPoints").textContent = currentUser.points === Infinity ? "∞" : currentUser.points.toLocaleString();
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
});

function sendGift(gift) {
  if (!selectedTargetPlayer) return;
  if (currentUser.coins !== Infinity && currentUser.coins < gift.cost) {
    alert(lang === "sr" ? "Nemate dovoljno novčića!" : "Not enough coins!");
    return;
  }
  if (currentUser.coins !== Infinity) {
    currentUser.coins -= gift.cost;
    currentUser.points += Math.floor(gift.cost / 5);
    checkAutoRankUp();
  }

  triggerViberKissAnimation(gift.icon);

  if (leagueDay === 1 && currentUser.rankId !== 12) {
    addClanLeaguePoints(currentUser.clan, gift.leaguePts);
  }

  addSystemMsg(`🎁 ${currentUser.name} šalje ${gift.icon} (${lang === "sr" ? gift.sr : gift.en}) igraču ${selectedTargetPlayer.name}!`);
  updateHeaderUI();
  renderTableSeats();
  document.getElementById("giftTray").classList.add("hidden");
  document.getElementById("actionBar").classList.add("hidden");
}

document.getElementById("btnSkip").addEventListener("click", () => {
  document.getElementById("actionBar").classList.add("hidden");
  document.getElementById("giftTray").classList.add("hidden");
});

function checkAutoRankUp() {
  if (currentUser.rankId >= 4) return;
  for (let r = 4; r >= 2; r--) {
    const rankObj = RANKS.find(x => x.id === r);
    if (currentUser.points >= rankObj.minPoints && currentUser.rankId < r) {
      currentUser.rankId = r;
      addSystemMsg(`⭐ ${currentUser.name} je napredovao u rang: ${getRankLabel(r, currentUser.gender)}!`);
      break;
    }
  }
}

function openPlayerProfile(p) {
  const modal = document.getElementById("profileModal");
  document.getElementById("profName").textContent = `${p.avatar} [${p.clan}] ${p.name}`;
  document.getElementById("profDetails").innerHTML = `
    <p><strong>Rang:</strong> ${getRankLabel(p.rankId, p.gender)}</p>
    <p><strong>Poeni:</strong> ${p.points === Infinity ? "∞" : p.points}</p>
    <p><strong>Doprinos klanu u ligi:</strong> ${p.contribution} pts</p>
  `;

  const actions = document.getElementById("profActions");
  actions.innerHTML = "";

  if (p.id !== "me") {
    const dmBtn = document.createElement("button");
    dmBtn.className = "btn-neon-cyan full-width";
    dmBtn.textContent = "🔒 Otvori Privatni Čet (DM)";
    dmBtn.onclick = () => {
      modal.classList.remove("active");
      openDmWith(p);
    };
    actions.appendChild(dmBtn);

    const giftBtn = document.createElement("button");
    giftBtn.className = "btn-neon-pink full-width";
    giftBtn.textContent = "🎁 Pošalji Poklon";
    giftBtn.onclick = () => {
      selectedTargetPlayer = p;
      modal.classList.remove("active");
      document.getElementById("btnOpenGiftMenu").click();
    };
    actions.appendChild(giftBtn);

    if ((currentUser.rankId === 11 || currentUser.rankId === 12) && p.rankId !== 12) {
      const kickBtn = document.createElement("button");
      kickBtn.className = "btn-muted full-width";
      kickBtn.textContent = "🚫 Izbaci iz sobe (Mod/BOSS)";
      kickBtn.onclick = () => {
        players = players.filter(x => x.id !== p.id);
        addSystemMsg(`🚫 ${p.name} je udaljen iz sobe od strane ${currentUser.name}.`);
        renderTableSeats();
        modal.classList.remove("active");
      };
      actions.appendChild(kickBtn);

