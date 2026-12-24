function makeSafeFriendKey(name) {
  return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
}

function injectLobbyFriendsBox() {
  if (document.getElementById("lobby-friends-section")) return;

  const buttons = Array.from(document.querySelectorAll("button"));
  const leagueBtn = buttons.find(b => b.textContent && b.textContent.includes("Turniri i Liga"));
  if (!leagueBtn) return;

  const parentRow = leagueBtn.parentElement;
  const cardContainer = parentRow ? parentRow.parentElement : null;
  if (!cardContainer) return;

  const box = document.createElement("div");
  box.id = "lobby-friends-section";
  box.style.cssText = "margin-top:14px; padding:12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; text-align:left; color:#1e293b;";
  box.innerHTML = `
    <div style="font-weight:800; font-size:0.95rem; margin-bottom:8px; color:#be185d;">💖 Zahtevi za prijateljstvo</div>
    <div id="lobby-friend-requests"><p style="color:#64748b; font-size:13px; margin:0;">Nema novih zahteva za prijateljstvo.</p></div>
  `;
  cardContainer.appendChild(box);
}

async function sendFriendRequest(target) {
  if (typeof DB_URL === "undefined" || !DB_URL || typeof myDbKey === "undefined" || !myDbKey) return;
  const targetNick = typeof target === "string" ? target : (target?.name || "");
  const targetId = (typeof target === "object" && target?.id && target.id !== "me") ? target.id : makeSafeFriendKey(targetNick);

  if (!targetNick || targetId === myDbKey) {
    alert("Ne možete poslati zahtev sami sebi!");
    return;
  }

  try {
    const checkRes = await fetch(`${DB_URL}/users/${myDbKey}/friends/${targetId}.json`);
    if (await checkRes.json()) {
      alert(`Već ste prijatelji sa ${targetNick}!`);
      return;
    }

    const now = Date.now();
    await fetch(`${DB_URL}/users/${targetId}/friendRequests/${myDbKey}.json`, {
      method: "PUT",
      body: JSON.stringify({ fromId: myDbKey, from: currentUser.name, timestamp: now })
    });

    const txt = `💌 Poslao sam ti zahtev za prijateljstvo! Pogledaj svoj Lobi da prihvatiš.`;
    const tKey = [String(myDbKey), String(targetId)].sort().join("__");
    await fetch(`${DB_URL}/messenger/${tKey}.json`, {
      method: "POST",
      body: JSON.stringify({ fromId: myDbKey, fromName: currentUser.name, text: txt, time: now })
    });
    await fetch(`${DB_URL}/messenger_inbox/${targetId}/${myDbKey}.json`, {
      method: "PUT",
      body: JSON.stringify({ fromId: myDbKey, fromName: currentUser.name, lastText: txt, time: now })
    });

    alert(`Zahtev za prijateljstvo je poslat igraču ${targetNick}!`);
  } catch (e) {
    alert("Greška pri slanju zahteva.");
  }
}

async function loadFriendRequests() {
  injectLobbyFriendsBox();
  const container = document.getElementById("lobby-friend-requests");
  if (!container || typeof DB_URL === "undefined" || !DB_URL || typeof myDbKey === "undefined" || !myDbKey) return;

  try {
    const res = await fetch(`${DB_URL}/users/${myDbKey}/friendRequests.json`);
    const requests = await res.json();
    container.innerHTML = "";

    if (!requests) {
      container.innerHTML = "<p style='color:#64748b; font-size:13px; margin:0;'>Nema novih zahteva za prijateljstvo.</p>";
      return;
    }

    Object.keys(requests).forEach((senderId) => {
      const req = requests[senderId];
      const item = document.createElement("div");
      item.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:8px; margin-bottom:6px; background:#fff; border:1px solid #cbd5e1; border-radius:8px; color:#0f172a;";
      item.innerHTML = `
        <span>💖 <strong>${req.from}</strong> želi prijateljstvo</span>
        <div>
          <button onclick="respondFriendRequest('${senderId}', '${req.from}', true)" style="background:#10b981; color:#fff; border:none; padding:5px 10px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:4px;">Prihvati</button>
          <button onclick="respondFriendRequest('${senderId}', '${req.from}', false)" style="background:#ef4444; color:#fff; border:none; padding:5px 10px; border-radius:6px; cursor:pointer; font-weight:bold;">Odbij</button>
        </div>
      `;
      container.appendChild(item);
    });
  } catch (e) {}
}

async function respondFriendRequest(senderId, senderNick, accept) {
  if (typeof DB_URL === "undefined" || !DB_URL || typeof myDbKey === "undefined" || !myDbKey) return;

  await fetch(`${DB_URL}/users/${myDbKey}/friendRequests/${senderId}.json`, { method: "DELETE" });

  if (accept) {
    const now = Date.now();
    await fetch(`${DB_URL}/users/${myDbKey}/friends/${senderId}.json`, {
      method: "PUT",
      body: JSON.stringify({ id: senderId, nick: senderNick, since: now })
    });
    await fetch(`${DB_URL}/users/${senderId}/friends/${myDbKey}.json`, {
      method: "PUT",
      body: JSON.stringify({ id: myDbKey, nick: currentUser.name, since: now })
    });
    alert(`Sada ste prijatelji sa ${senderNick}!`);
  }

  loadFriendRequests();
}

setInterval(loadFriendRequests, 2500);
