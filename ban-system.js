// === BOSS SISTEM ZA BANOVANJE + IP BAN (1 DAN, 2 DANA, 5 DANA, TRAJNI BAN) ===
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
    return Boolean(
      currentUser.isBoss ||
      currentUser.role === "boss" ||
      makeSafeKey(currentUser.name) === "boss" ||
      makeSafeKey(currentUser.name) === "duki"
    );
  }

  async function fetchVisitorIp() {
    if (cachedVisitorIp) return cachedVisitorIp;
    try {
      const res = await fetch("https://ipify.org");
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
        await fetch(`${DB_URL}/member_ips/${userKey}.json`, {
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
    if (ms <= 0) return "Istekao";
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    if (days > 0) return `${days}d ${hours}h ${mins}m`;
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins} min`;
  }

  async function applyIpBanForUser(memberName, banData) {
    if (typeof DB_URL === "undefined" || !DB_URL) return null;
    const userKey = makeSafeKey(memberName);
    let targetIp = null;

    try {
      const resIp = await fetch(`${DB_URL}/member_ips/${userKey}.json`);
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
      await fetch(`${DB_URL}/ip_bans/${ipKey}.json`, {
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
        await fetch(`${DB_URL}/ip_bans/${makeSafeIpKey(ipFromBan)}.json`, { method: "DELETE" });
      }
      const resIp = await fetch(`${DB_URL}/member_ips/${userKey}.json`);
      const ipInfo = await resIp.json();
      if (ipInfo && ipInfo.ip) {
        await fetch(`${DB_URL}/ip_bans/${makeSafeIpKey(ipInfo.ip)}.json`, { method: "DELETE" });
      }
    } catch (e) {}
  }

  async function checkIfBanned() {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    if (isBossUser()) return;

    await recordUserIp();
    const myIp = await fetchVisitorIp();

    if (myIp) {
      try {
        const ipKey = makeSafeIpKey(myIp);
        const resIpBan = await fetch(`${DB_URL}/ip_bans/${ipKey}.json`);
        if (resIpBan.ok) {
          const ipBan = await resIpBan.json();
          if (ipBan && ipBan.active) {
            if (!ipBan.permanent && ipBan.until && Date.now() >= Number(ipBan.until)) {
              await fetch(`${DB_URL}/ip_bans/${ipKey}.json`, { method: "DELETE" });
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
      const res = await fetch(`${DB_URL}/bans/${key}.json`);
      if (!res.ok) return;
      const ban = await res.json();

      if (!ban || !ban.active) {
        const oldScreen = document.getElementById("banLockScreen");
        if (oldScreen) oldScreen.remove();
        return;
      }

      if (!ban.permanent && ban.until && Date.now() >= Number(ban.until)) {
        await fetch(`${DB_URL}/bans/${key}.json`, { method: "DELETE" });
        await removeIpBanForUser(key, ban.ip);
        const oldScreen = document.getElementById("banLockScreen");
        if (oldScreen) oldScreen.remove();
        return;
      }

      if (myIp && !ban.ip) {
        ban.ip = myIp;
        await fetch(`${DB_URL}/bans/${key}.json`, {
          method: "PUT",
          body: JSON.stringify(ban)
        });
        await fetch(`${DB_URL}/ip_bans/${makeSafeIpKey(myIp)}.json`, {
          method: "PUT",
          body: JSON.stringify(Object.assign({}, ban, { ip: myIp, userKey: key }))
        });
      }

      kickAndShowBan(ban, false);
    } catch (e) {}
  }

  function kickAndShowBan(ban, isIpBan) {
    if (typeof myDbKey !== "undefined" && myDbKey) {
      fetch(`${DB_URL}/players/${myDbKey}.json`, { method: "DELETE" }).catch(() => {});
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

    const durationText = ban.permanent
      ? "TRAJNI IP BAN (Zauvek)"
      : "Preostalo vreme: " + formatRemaining(Number(ban.until) - Date.now());

    const ipLabel = (isIpBan || ban.ip)
      ? '<div style="font-size:0.8rem;color:#ff80ab;margin-top:6px;">Blokirana IP adresa: ' + (ban.ip || "Aktivna zastita") + '</div>'
      : "";

    screen.innerHTML =
      '<div style="max-width:420px;width:100%;background:rgba(20,5,15,0.96);border:2px solid #ff1744;border-radius:18px;padding:26px;box-shadow:0 0 35px rgba(255,23,68,0.5);">' +
        '<div style="font-size:3rem;margin-bottom:10px;">🚫</div>' +
        '<h2 style="color:#ff2a6d;margin:0 0 10px;font-size:1.5rem;">PRISTUP KLUBU JE ZABRANJEN</h2>' +
        '<p style="color:#ddd;font-size:0.95rem;margin-bottom:14px;">Nalog <strong>' + (ban.name || "Korisnik") + '</strong> je banovan iz kluba.</p>' +
        '<div style="background:rgba(255,30,86,0.15);border:1px solid #ff1e56;border-radius:12px;padding:12px;margin-bottom:18px;">' +
          '<div style="font-weight:bold;color:#ffd700;margin-bottom:6px;">' + durationText + '</div>' +
          '<div style="font-size:0.88rem;color:#ff9ebb;">Razlog: ' + (ban.reason || "Krsenje pravila kluba") + '</div>' +
          ipLabel +
        '</div>' +
        '<button type="button" onclick="localStorage.clear();location.reload();" style="background:#ff1744;color:#fff;border:none;padding:10px 20px;border-radius:10px;font-weight:bold;cursor:pointer;">Osvezi status</button>' +
      '</div>';
  }

  function injectBossBanControls() {
    const bossModalBox = document.querySelector("#bossModal .modal-box, #bossPanel .modal-box, #bossModal");
    if (!bossModalBox || document.getElementById("bossBanSection")) return;

    const targetContainer = bossModalBox.querySelector(".modal-box") || bossModalBox;
    const section = document.createElement("div");
    section.id = "bossBanSection";
    section.style.cssText = "margin-top:18px;padding:14px;border-radius:14px;background:rgba(255,23,68,0.08);border:1px solid rgba(255,23,68,0.4);";

    section.innerHTML =
      '<h3 style="margin:0 0 10px;color:#ff4d79;font-size:1.05rem;">IP Banovanje Clanova</h3>' +
      '<div style="display:flex;flex-direction:column;gap:8px;">' +
        '<select id="bossBanMemberSelect" style="padding:9px;border-radius:8px;background:#140b24;color:#fff;border:1px solid #ff007f;">' +
          '<option value="">-- Ucitavam spisak clanova... --</option>' +
        '</select>' +
        '<input type="text" id="bossBanReasonInput" placeholder="Razlog bana (npr. Vredjanje, spam...)" style="padding:9px;border-radius:8px;background:#140b24;color:#fff;border:1px solid rgba(255,255,255,0.2);">' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">' +
          '<button type="button" data-days="1" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:1px solid #ff9100;background:rgba(255,145,0,0.2);color:#fff;font-weight:bold;cursor:pointer;">IP Ban 1 Dan</button>' +
          '<button type="button" data-days="2" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:1px solid #ff5252;background:rgba(255,82,82,0.2);color:#fff;font-weight:bold;cursor:pointer;">IP Ban 2 Dana</button>' +
          '<button type="button" data-days="5" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:1px solid #ff1744;background:rgba(255,23,68,0.25);color:#fff;font-weight:bold;cursor:pointer;">IP Ban 5 Dana</button>' +
          '<button type="button" data-days="perm" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:1px solid #d50000;background:rgba(213,0,0,0.4);color:#fff;font-weight:bold;cursor:pointer;">Trajni IP Ban</button>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:14px;">' +
