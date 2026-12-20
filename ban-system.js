// === BOSS SISTEM ZA BANOVANJE + IP BAN (DEO 1) ===
(function () {
  let cachedVisitorIp = null;

  function makeSafeKey(name) {
    return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
  }

  function makeSafeIpKey(ip) {
    return String(ip || "").trim().replace(/[^a-zA-Z0-9]/g, "_");
  }

  function isBossUser() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    const safeName = makeSafeKey(currentUser.name);
    return Boolean(
      currentUser.isBoss ||
      currentUser.role === "boss" ||
      safeName === "boss" ||
      safeName === "duki"
    );
  }

  async function fetchVisitorIp() {
    if (cachedVisitorIp) return cachedVisitorIp;
    try {
      const ipServiceUrl = "https://" + "api.ipify.org?format=json";
      const res = await fetch(ipServiceUrl);
      const data = await res.json();
      if (data && data.ip) {
        cachedVisitorIp = String(data.ip).trim();
        localStorage.setItem("nkc_last_ip", cachedVisitorIp);
        return cachedVisitorIp;
      }
    } catch (e) {}
    return localStorage.getItem("nkc_last_ip") || null;
  }

  async function recordUserIp() {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    const ip = await fetchVisitorIp();
    if (!ip) return;

    if (typeof currentUser !== "undefined" && currentUser && currentUser.name) {
      const userKey = makeSafeKey(currentUser.name);
      if (!userKey) return;
      try {
        await fetch(DB_URL + "/member_ips/" + userKey + ".json", {
          method: "PUT",
          body: JSON.stringify({
            name: currentUser.name,
            ip: ip,
            isBoss: isBossUser(),
            updatedAt: Date.now()
          })
        });
      } catch (e) {}
    }
  }

  function formatRemaining(ms) {
    if (!(ms > 0)) return "Istekao";
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    if (days > 0) return days + "d " + hours + "h " + mins + "m";
    if (hours > 0) return hours + "h " + mins + "m";
    return mins + " min";
  }

  async function applyIpBanForUser(memberName, banData) {
    if (typeof DB_URL === "undefined" || !DB_URL) return null;
    const userKey = makeSafeKey(memberName);
    let targetIp = null;

    try {
      const resIp = await fetch(DB_URL + "/member_ips/" + userKey + ".json");
      const ipInfo = await resIp.json();
      if (ipInfo && ipInfo.ip && !ipInfo.isBoss) {
        targetIp = ipInfo.ip;
      }
    } catch (e) {}

    if (targetIp) {
      const ipKey = makeSafeIpKey(targetIp);
      const ipBanPayload = Object.assign({}, banData, {
        ip: targetIp,
        userKey: userKey
      });
      await fetch(DB_URL + "/ip_bans/" + ipKey + ".json", {
        method: "PUT",
        body: JSON.stringify(ipBanPayload)
      });
    }
    return targetIp;
  }

  async function removeIpBanForUser(userKey, ipFromBan) {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    try {
      if (ipFromBan) {
        await fetch(DB_URL + "/ip_bans/" + makeSafeIpKey(ipFromBan) + ".json", { method: "DELETE" });
      }
      const resIp = await fetch(DB_URL + "/member_ips/" + userKey + ".json");
      const ipInfo = await resIp.json();
      if (ipInfo && ipInfo.ip) {
        await fetch(DB_URL + "/ip_bans/" + makeSafeIpKey(ipInfo.ip) + ".json", { method: "DELETE" });
      }
    } catch (e) {}
  }
  // === PROVERA BANA I EKRAN ZABRANE (DEO 2) ===
  async function checkIfBanned() {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    if (isBossUser()) return;

    await recordUserIp();
    const myIp = await fetchVisitorIp();

    if (myIp) {
      try {
        const ipKey = makeSafeIpKey(myIp);
        const resIpBan = await fetch(DB_URL + "/ip_bans/" + ipKey + ".json");
        if (resIpBan.ok) {
          const ipBan = await resIpBan.json();
          if (ipBan && ipBan.active) {
            if (!ipBan.permanent && ipBan.until && Date.now() >= Number(ipBan.until)) {
              await fetch(DB_URL + "/ip_bans/" + ipKey + ".json", { method: "DELETE" });
            } else {
              kickAndShowBan(ipBan, true);
              return;
            }
          }
        }
      } catch (e) {}
    }

    if (typeof currentUser === "undefined" || !currentUser || !currentUser.name) return;
    const key = makeSafeKey(currentUser.name);
    if (!key) return;

    try {
      const res = await fetch(DB_URL + "/bans/" + key + ".json");
      if (!res.ok) return;
      const ban = await res.json();

      if (!ban || !ban.active) {
        const oldScreen = document.getElementById("banLockScreen");
        if (oldScreen) oldScreen.remove();
        return;
      }

      if (!ban.permanent && ban.until && Date.now() >= Number(ban.until)) {
        await fetch(DB_URL + "/bans/" + key + ".json", { method: "DELETE" });
        await removeIpBanForUser(key, ban.ip);
        const oldScreen = document.getElementById("banLockScreen");
        if (oldScreen) oldScreen.remove();
        return;
      }

      if (myIp && !ban.ip) {
        ban.ip = myIp;
        await fetch(DB_URL + "/bans/" + key + ".json", {
          method: "PUT",
          body: JSON.stringify(ban)
        });
        await fetch(DB_URL + "/ip_bans/" + makeSafeIpKey(myIp) + ".json", {
          method: "PUT",
          body: JSON.stringify(Object.assign({}, ban, { ip: myIp, userKey: key }))
        });
      }

      kickAndShowBan(ban, false);
    } catch (e) {}
  }

  function kickAndShowBan(ban, isIpBan) {
    if (typeof myDbKey !== "undefined" && myDbKey) {
      fetch(DB_URL + "/players/" + myDbKey + ".json", { method: "DELETE" }).catch(function () {});
    }
    showBanScreen(ban, isIpBan);
  }

  function showBanScreen(ban, isIpBan) {
    let screen = document.getElementById("banLockScreen");
    if (!screen) {
      screen = document.createElement("div");
      screen.id = "banLockScreen";
      screen.style.cssText = "position:fixed;inset:0;z-index:999999;background:radial-gradient(circle,#1a0618 0%,#05020a 100%);display:flex;align-items:center;justify-content:center;padding:20px;text-align:center;color:#fff;font-family:sans-serif;";
      document.body.appendChild(screen);
    }

    screen.textContent = "";

    const card = document.createElement("div");
    card.style.cssText = "max-width:420px;width:100%;background:rgba(20,5,15,0.96);border:2px solid #ff1744;border-radius:18px;padding:26px;box-shadow:0 0 35px rgba(255,23,68,0.5);";

    const iconDiv = document.createElement("div");
    iconDiv.style.cssText = "font-size:3rem;margin-bottom:10px;";
    iconDiv.textContent = "🚫";

    const title = document.createElement("h2");
    title.style.cssText = "color:#ff2a6d;margin:0 0 10px;font-size:1.5rem;";
    title.textContent = "PRISTUP KLUBU JE ZABRANJEN";

    const desc = document.createElement("p");
    desc.style.cssText = "color:#ddd;font-size:0.95rem;margin-bottom:14px;";
    desc.textContent = "Nalog " + (ban.name || "Korisnik") + " je banovan iz kluba.";

    const infoBox = document.createElement("div");
    infoBox.style.cssText = "background:rgba(255,30,86,0.15);border:1px solid #ff1e56;border-radius:12px;padding:12px;margin-bottom:18px;";

    const durDiv = document.createElement("div");
    durDiv.style.cssText = "font-weight:bold;color:#ffd700;margin-bottom:6px;";
    durDiv.textContent = ban.permanent
      ? "TRAJNI IP BAN (Zauvek)"
      : "Preostalo vreme: " + formatRemaining(Number(ban.until) - Date.now());

    const reasonDiv = document.createElement("div");
    reasonDiv.style.cssText = "font-size:0.88rem;color:#ff9ebb;";
    reasonDiv.textContent = "Razlog: " + (ban.reason || "Krsenje pravila kluba");

    infoBox.appendChild(durDiv);
    infoBox.appendChild(reasonDiv);

    if (isIpBan || ban.ip) {
      const ipDiv = document.createElement("div");
      ipDiv.style.cssText = "font-size:0.8rem;color:#ff80ab;margin-top:6px;";
      ipDiv.textContent = "Blokirana IP adresa: " + (ban.ip || "Aktivna zastita");
      infoBox.appendChild(ipDiv);
    }

    const reloadBtn = document.createElement("button");
    reloadBtn.type = "button";
    reloadBtn.style.cssText = "background:#ff1744;color:#fff;border:none;padding:10px 20px;border-radius:10px;font-weight:bold;cursor:pointer;";
    reloadBtn.textContent = "Osvezi status";
    reloadBtn.onclick = function () {
      localStorage.clear();
      location.reload();
    };

    card.appendChild(iconDiv);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(infoBox);
    card.appendChild(reloadBtn);
    screen.appendChild(card);
  }
  // === BOSS KONTROLE I LISTA IP BANOVA (DEO 3) ===
  function injectBossBanControls() {
    const bossModalBox = document.querySelector("#bossModal .modal-box, #bossPanel .modal-box, #bossModal");
    if (!bossModalBox || document.getElementById("bossBanSection")) return;

    const targetContainer = bossModalBox.querySelector(".modal-box") || bossModalBox;
    const section = document.createElement("div");
    section.id = "bossBanSection";
    section.style.cssText = "margin-top:18px;padding:14px;border-radius:14px;background:rgba(255,23,68,0.08);border:1px solid rgba(255,23,68,0.4);";

    const heading = document.createElement("h3");
    heading.style.cssText = "margin:0 0 10px;color:#ff4d79;font-size:1.05rem;";
    heading.textContent = "IP Banovanje Clanova";

    const formCol = document.createElement("div");
    formCol.style.cssText = "display:flex;flex-direction:column;gap:8px;";

    const select = document.createElement("select");
    select.id = "bossBanMemberSelect";
    select.style.cssText = "padding:9px;border-radius:8px;background:#140b24;color:#fff;border:1px solid #ff007f;";

    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "-- Ucitavam spisak clanova... --";
    select.appendChild(defaultOpt);

    const reasonInput = document.createElement("input");
    reasonInput.type = "text";
    reasonInput.id = "bossBanReasonInput";
    reasonInput.placeholder = "Razlog bana (npr. Vredjanje, spam...)";
    reasonInput.style.cssText = "padding:9px;border-radius:8px;background:#140b24;color:#fff;border:1px solid rgba(255,255,255,0.2);";

    const btnGrid = document.createElement("div");
    btnGrid.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;";

    const banConfigs = [
      { days: "1", label: "IP Ban 1 Dan", border: "#ff9100", bg: "rgba(255,145,0,0.2)" },
      { days: "2", label: "IP Ban 2 Dana", border: "#ff5252", bg: "rgba(255,82,82,0.2)" },
      { days: "5", label: "IP Ban 5 Dana", border: "#ff1744", bg: "rgba(255,23,68,0.25)" },
      { days: "perm", label: "Trajni IP Ban", border: "#d50000", bg: "rgba(213,0,0,0.4)" }
    ];

    banConfigs.forEach(function (cfg) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "boss-ban-btn";
      btn.textContent = cfg.label;
      btn.style.cssText = "padding:9px;border-radius:8px;border:1px solid " + cfg.border + ";background:" + cfg.bg + ";color:#fff;font-weight:bold;cursor:pointer;";

      btn.onclick = async function () {
        const memberName = select.value;
        if (!memberName) {
          alert("Izaberi clana sa liste!");
          return;
        }
        const reason = reasonInput.value.trim() ? reasonInput.value.trim() : "Krsenje pravila kluba";
        const key = makeSafeKey(memberName);
        const isPerm = cfg.days === "perm";
        const daysNum = isPerm ? 0 : Number(cfg.days);

        const banData = {
          active: true,
          name: memberName,
          permanent: isPerm,
          days: daysNum,
          until: isPerm ? null : Date.now() + daysNum * 24 * 60 * 60 * 1000,
          reason: reason,
          bannedAt: Date.now()
        };

        try {
          const bannedIp = await applyIpBanForUser(memberName, banData);
          if (bannedIp) banData.ip = bannedIp;

          await fetch(DB_URL + "/bans/" + key + ".json", {
            method: "PUT",
            body: JSON.stringify(banData)
          });

          const ipMsg = bannedIp ? " (IP: " + bannedIp + ")" : " (IP ce biti blokiran cim pokusa ulaz)";
          alert('Clan "' + memberName + '" je uspesno banovan (' + (isPerm ? "Trajno" : daysNum + " dana") + ")" + ipMsg + "!");
          reasonInput.value = "";
          refreshBossBanLists();
        } catch (e) {
          alert("Greska pri upisu bana u bazu.");
        }
      };

      btnGrid.appendChild(btn);
    });

    formCol.appendChild(select);
    formCol.appendChild(reasonInput);
    formCol.appendChild(btnGrid);

    const activeWrap = document.createElement("div");
    activeWrap.style.cssText = "margin-top:14px;";

    const activeTitle = document.createElement("div");
    activeTitle.style.cssText = "font-size:0.85rem;color:#ff9ebb;margin-bottom:6px;font-weight:bold;";
    activeTitle.textContent = "Aktivni IP banovi:";

    const activeList = document.createElement("div");
    activeList.id = "bossActiveBansList";
    activeList.style.cssText = "display:flex;flex-direction:column;gap:6px;max-height:160px;overflow-y:auto;";

    activeWrap.appendChild(activeTitle);
    activeWrap.appendChild(activeList);

    section.appendChild(heading);
    section.appendChild(formCol);
    section.appendChild(activeWrap);
    targetContainer.appendChild(section);

    document.addEventListener("click", function (e) {
      if (e.target && (e.target.id === "btnOpenBoss" || e.target.id === "btnBossPanel" || e.target.closest("#btnOpenBoss") || e.target.closest("#btnBossPanel"))) {
        setTimeout(refreshBossBanLists, 300);
      }
    });

    refreshBossBanLists();
  }

  async function refreshBossBanLists() {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    const select = document.getElementById("bossBanMemberSelect");
    const bansList = document.getElementById("bossActiveBansList");
    if (!select || !bansList) return;

    const names = new Set();
    const ipMap = {};

    try {
      const resIps = await fetch(DB_URL + "/member_ips.json");
      const ipsData = await resIps.json();
      if (ipsData && typeof ipsData === "object") {
        Object.keys(ipsData).forEach(function (k) {
          const v = ipsData[k];
          if (v && v.ip) ipMap[k] = v.ip;
        });
      }
    } catch (e) {}

    const endpoints = ["/members.json", "/players.json"];
    for (let i = 0; i < endpoints.length; i++) {
      try {
        const res = await fetch(DB_URL + endpoints[i]);
        const data = await res.json();
        if (data && typeof data === "object") {
          Object.values(data).forEach(function (p) {
            if (p && p.name && makeSafeKey(p.name) !== "boss" && makeSafeKey(p.name) !== "duki") {
              names.add(p.name);
            }
          });
        }
      } catch (e) {}
    }

    const sortedNames = Array.from(names).sort(function (a, b) {
      return a.localeCompare(b);
    });

    select.textContent = "";
    const firstOpt = document.createElement("option");
    firstOpt.value = "";
    firstOpt.textContent = "-- Izaberi clana za IP ban (" + sortedNames.length + ") --";
    select.appendChild(firstOpt);

    sortedNames.forEach(function (n) {
      const opt = document.createElement("option");
      opt.value = n;
      const ipTag = ipMap[makeSafeKey(n)] ? " [IP: " + ipMap[makeSafeKey(n)] + "]" : "";
      opt.textContent = n + ipTag;
      select.appendChild(opt);
    });

    try {
      const resBans = await fetch(DB_URL + "/bans.json");
      const bansData = await resBans.json();
      bansList.textContent = "";

      if (!bansData || typeof bansData !== "object") {
        const emptyMsg = document.createElement("span");
        emptyMsg.style.cssText = "font-size:0.8rem;opacity:0.6;";
        emptyMsg.textContent = "Nema banovanih clanova.";
        bansList.appendChild(emptyMsg);
        return;
      }

      const activeKeys = Object.keys(bansData).filter(function (k) {
        return bansData[k] && bansData[k].active;
      });

      if (activeKeys.length === 0) {
        const emptyMsg = document.createElement("span");
        emptyMsg.style.cssText = "font-size:0.8rem;opacity:0.6;";
        emptyMsg.textContent = "Nema banovanih clanova.";
        bansList.appendChild(emptyMsg);
        return;
      }

      activeKeys.forEach(function (key) {
        const b = bansData[key];
        const label = b.permanent ? "TRAJNO" : formatRemaining(Number(b.until) - Date.now());
        const ipTxt = b.ip ? " | IP: " + b.ip : "";

        const row = document.createElement("div");
        row.style.cssText = "display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.4);padding:6px 10px;border-radius:8px;font-size:0.82rem;";

        const infoSpan = document.createElement("span");
        infoSpan.textContent = (b.name || key) + " (" + label + ipTxt + ")";

        const unbanBtn = document.createElement("button");
        unbanBtn.type = "button";
        unbanBtn.style.cssText = "background:#00c853;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-weight:bold;cursor:pointer;";
        unbanBtn.textContent = "Odbanuj";
        unbanBtn.onclick = async function () {
          await fetch(DB_URL + "/bans/" + key + ".json", { method: "DELETE" });
          await removeIpBanForUser(key, b.ip);
          refreshBossBanLists();
        };

        row.appendChild(infoSpan);
        row.appendChild(unbanBtn);
        bansList.appendChild(row);
      });
    } catch (e) {}
  }

  function initBanSystem() {
    injectBossBanControls();
    checkIfBanned();
    setInterval(checkIfBanned, 7000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBanSystem);
  } else {
    initBanSystem();
  }
})();
