// === BOSS SISTEM ZA BANOVANJE (1 DAN, 2 DANA, 5 DANA, TRAJNI BAN) ===
(function () {
  function makeSafeKey(name) {
    return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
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

  async function checkIfBanned() {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    if (typeof currentUser === "undefined" || !currentUser || !currentUser.name) return;
    if (currentUser.isBoss || currentUser.role === "boss" || makeSafeKey(currentUser.name) === "boss") return;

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
        const oldScreen = document.getElementById("banLockScreen");
        if (oldScreen) oldScreen.remove();
        return;
      }

      if (typeof myDbKey !== "undefined" && myDbKey) {
        fetch(`${DB_URL}/players/${myDbKey}.json`, { method: "DELETE" }).catch(() => {});
      }

      showBanScreen(ban);
    } catch (e) {}
  }

  function showBanScreen(ban) {
    let screen = document.getElementById("banLockScreen");
    if (!screen) {
      screen = document.createElement("div");
      screen.id = "banLockScreen";
      screen.style.cssText = "position:fixed;inset:0;z-index:999999;background:radial-gradient(circle at center,#2a0616 0%,#09030e 100%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:sans-serif;";
      document.body.appendChild(screen);
    }

    const durationText = ban.permanent
      ? "⛔ TRAJNI BAN (Zauvek)"
      : `⏳ Preostalo vreme: ${formatRemaining(Number(ban.until) - Date.now())}`;

    screen.innerHTML = `
      <div style="max-width:420px;width:100%;background:rgba(20,5,15,0.95);border:2px solid #ff1e56;border-radius:18px;padding:26px 20px;box-shadow:0 0 30px rgba(255,30,86,0.5);">
        <div style="font-size:3rem;margin-bottom:10px;">🔨</div>
        <h2 style="color:#ff2a6d;margin:0 0 10px;font-size:1.5rem;">PRISTUP KLUBU JE ZABRANJEN</h2>
        <p style="color:#ddd;font-size:0.95rem;margin-bottom:14px;">Nalog <strong>${ban.name || ""}</strong> je banovan od strane BOSS-a.</p>
        <div style="background:rgba(255,30,86,0.15);border:1px solid #ff1e56;border-radius:10px;padding:12px;margin-bottom:14px;">
          <div style="font-weight:bold;color:#ffd700;margin-bottom:6px;">${durationText}</div>
          <div style="font-size:0.88rem;color:#ff9ebb;">Razlog: ${ban.reason || "Kršenje pravila kluba"}</div>
        </div>
        <button type="button" onclick="localStorage.clear();location.reload();" style="background:#ff1e56;color:#fff;border:none;border-radius:10px;padding:10px 18px;font-weight:bold;cursor:pointer;">Odjavi se</button>
      </div>
    `;
  }

  function injectBossBanControls() {
    const bossModalBox = document.querySelector("#bossModal .modal-box, #bossPanel .modal-box, #bossModal");
    if (!bossModalBox || document.getElementById("bossBanSection")) return;

    const targetContainer = bossModalBox.querySelector(".modal-box") || bossModalBox;
    const section = document.createElement("div");
    section.id = "bossBanSection";
    section.style.cssText = "margin-top:18px;padding:14px;border-radius:14px;background:rgba(45,8,24,0.85);border:1px solid #ff1e56;";

    section.innerHTML = `
      <h3 style="margin:0 0 10px;color:#ff4d79;font-size:1.05rem;">🔨 Banovanje Članova (BOSS)</h3>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <select id="bossBanMemberSelect" style="padding:9px;border-radius:8px;background:#14071d;color:#fff;border:1px solid #ff2a85;">
          <option value="">-- Učitavam spisak članova... --</option>
        </select>
        <input type="text" id="bossBanReasonInput" placeholder="Razlog bana (npr. Vređanje, spam...)" style="padding:9px;border-radius:8px;background:#14071d;color:#fff;border:1px solid #ff2a85;" />
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">
          <button type="button" data-days="1" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:none;background:#ff7b00;color:#fff;font-weight:bold;cursor:pointer;">⏳ Ban 1 Dan</button>
          <button type="button" data-days="2" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:none;background:#ff5500;color:#fff;font-weight:bold;cursor:pointer;">⏳ Ban 2 Dana</button>
          <button type="button" data-days="5" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:none;background:#e60039;color:#fff;font-weight:bold;cursor:pointer;">⏳ Ban 5 Dana</button>
          <button type="button" data-days="perm" class="boss-ban-btn" style="padding:9px;border-radius:8px;border:none;background:#8a0022;color:#fff;font-weight:bold;cursor:pointer;border:1px solid #ff4d79;">⛔ Trajni Ban</button>
        </div>
      </div>
      <div style="margin-top:14px;">
        <div style="font-size:0.85rem;color:#ff9ebb;margin-bottom:6px;font-weight:bold;">Aktivni banovi (klikni da skineš ban):</div>
        <div id="bossActiveBansList" style="display:flex;flex-direction:column;gap:6px;max-height:140px;overflow-y:auto;"></div>
      </div>
    `;

    targetContainer.appendChild(section);

    section.querySelectorAll(".boss-ban-btn").forEach((btn) => {
      btn.onclick = async () => {
        const select = document.getElementById("bossBanMemberSelect");
        const memberName = select?.value;
        if (!memberName) {
          alert("Izaberi člana sa liste!");
          return;
        }
        const daysAttr = btn.dataset.days;
        const reason = document.getElementById("bossBanReasonInput")?.value.trim() || "Kršenje pravila kluba";
        const key = makeSafeKey(memberName);
        const isPerm = daysAttr === "perm";
        const daysNum = isPerm ? 0 : Number(daysAttr);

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
          await fetch(`${DB_URL}/bans/${key}.json`, {
            method: "PUT",
            body: JSON.stringify(banData)
          });
          alert(`✅ Član "${memberName}" je uspešno banovan (${isPerm ? "Trajno" : daysNum + " dan/a"})!`);
          document.getElementById("bossBanReasonInput").value = "";
          refreshBossBanLists();
        } catch (e) {
          alert("Greška pri upisu bana u bazu.");
        }
      };
    });

    document.addEventListener("click", (e) => {
      if (e.target && (e.target.id === "btnOpenBoss" || e.target.closest("#btnOpenBoss"))) {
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
    for (const ep of ["/members.json", "/players.json"]) {
      try {
        const res = await fetch(DB_URL + ep);
        const data = await res.json();
        if (data && typeof data === "object") {
          Object.values(data).forEach((p) => {
            if (p && p.name) names.add(p.name);
          });
        }
      } catch (e) {}
    }

    const sortedNames = Array.from(names).sort((a, b) => a.localeCompare(b));
    select.innerHTML = `<option value="">-- Izaberi člana za ban (${sortedNames.length}) --</option>` +
      sortedNames.map((n) => `<option value="${n}">${n}</option>`).join("");

    try {
      const resBans = await fetch(`${DB_URL}/bans.json`);
      const bansData = await resBans.json();
      bansList.innerHTML = "";

      if (!bansData || typeof bansData !== "object") {
        bansList.innerHTML = `<span style="font-size:0.8rem;opacity:0.6;">Nema banovanih članova.</span>`;
        return;
      }

      const entries = Object.entries(bansData).filter(([, b]) => b && b.active);
      if (entries.length === 0) {
        bansList.innerHTML = `<span style="font-size:0.8rem;opacity:0.6;">Nema banovanih članova.</span>`;
        return;
      }

      entries.forEach(([key, b]) => {
        const label = b.permanent ? "TRAJNO" : formatRemaining(Number(b.until) - Date.now());
        const row = document.createElement("div");
        row.style.cssText = "display:flex;justify-content:space-between;align-items:center;background:rgba(0,0,0,0.45);padding:6px 10px;border-radius:8px;font-size:0.85rem;";
        row.innerHTML = `<span><strong>${b.name}</strong> (${label})</span><button type="button" style="background:#00c853;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:0.78rem;font-weight:bold;cursor:pointer;">Odbanuj</button>`;
        row.querySelector("button").onclick = async () => {
          await fetch(`${DB_URL}/bans/${key}.json`, { method: "DELETE" });
          refreshBossBanLists();
        };
        bansList.appendChild(row);
      });
    } catch (e) {}
  }

  function initBanSystem() {
  function initBanSystem() {
    injectBossBanControls();
    checkIfBanned();
    setInterval(checkIfBanned, 8000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBanSystem);
  } else {
    initBanSystem();
  }
})();
