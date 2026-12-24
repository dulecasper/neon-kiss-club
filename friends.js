function makeSafeFriendKey(name) {
  return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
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

    const txt = `💌 Poslao sam ti zahtev za prijateljstvo! Pogledaj svoj Lobi (Profil) da prihvatiš.`;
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
  const container = document.getElementById("lobby-friend-requests");
  if (!container || typeof DB_URL === "undefined" || !DB_URL || typeof myDbKey === "undefined" || !myDbKey) return;

  try {
    const res = await fetch(`${DB_URL}/users/${myDbKey}/friendRequests.json`);
    const requests = await res.json();
    container.innerHTML = "";

    if (!requests) {
      container.innerHTML = "<p style='color:#aaa; font-size:13px;'>Nema novih zahteva za prijateljstvo.</p>";
      return;
    }

    Object.keys(requests).forEach((senderId) => {
      const req = requests[senderId];
      const item = document.createElement("div");
      item.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:8px; margin-bottom:6px; background:rgba(255,255,255,0.1); border-radius:6px;";
      item.innerHTML = `
        <span>💖 <strong>${req.from}</strong> želi prijateljstvo</span>
        <div>
          <button onclick="respondFriendRequest('${senderId}', '${req.from}', true)" style="background:#00e676; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; margin-right:4px;">Prihvati</button>
          <button onclick="respondFriendRequest('${senderId}', '${req.from}', false)" style="background:#ff1744; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">Odbij</button>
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

setInterval(loadFriendRequests, 5000);
