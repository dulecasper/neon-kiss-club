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

