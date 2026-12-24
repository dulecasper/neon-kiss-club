function makeSafeFriendKey(name) {
  return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
}

async function sendFriendRequest(targetNick) {
  if (typeof DB_URL === "undefined" || !DB_URL) return;
  const myNick = (typeof currentUser !== "undefined" && currentUser.name) ? currentUser.name : "";
  if (!myNick || !targetNick) return;

  const myKey = makeSafeFriendKey(myNick);
  const targetKey = makeSafeFriendKey(targetNick);

  if (myKey === targetKey) {
    alert("Ne možete poslati zahtev sami sebi!");
    return;
  }

  try {
    const checkRes = await fetch(`${DB_URL}/users/${myKey}/friends/${targetKey}.json`);
    const existingFriend = await checkRes.json();
    if (existingFriend) {
      alert(`Već ste prijatelji sa ${targetNick}!`);
      return;
    }

    await fetch(`${DB_URL}/users/${targetKey}/friendRequests/${myKey}.json`, {
      method: "PUT",
      body: JSON.stringify({
        from: myNick,
        timestamp: Date.now()
      })
    });

    if (typeof sendFriendSystemPvt === "function") {
      sendFriendSystemPvt(myNick, targetNick);
    }
    alert(`Zahtev za prijateljstvo je poslat igraču ${targetNick}!`);
  } catch (e) {
    alert("Greška pri slanju zahteva.");
  }
}

async function loadFriendRequests() {
  const container = document.getElementById("lobby-friend-requests");
  if (!container || typeof DB_URL === "undefined" || !DB_URL) return;
  const myNick = (typeof currentUser !== "undefined" && currentUser.name) ? currentUser.name : "";
  if (!myNick) return;

  const myKey = makeSafeFriendKey(myNick);

  try {
    const res = await fetch(`${DB_URL}/users/${myKey}/friendRequests.json`);
    const requests = await res.json();
    container.innerHTML = "";

    if (!requests) {
      container.innerHTML = "<p style='color:#aaa; font-size:13px;'>Nema novih zahteva za prijateljstvo.</p>";
      return;
    }

    Object.keys(requests).forEach((senderKey) => {
      const req = requests[senderKey];
      const item = document.createElement("div");
      item.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:8px; margin-bottom:6px; background:rgba(255,255,255,0.1); border-radius:6px;";
      item.innerHTML = `
        <span>💖 <strong>${req.from}</strong> želi prijateljstvo</span>
        <div>
          <button onclick="respondFriendRequest('${req.from}', true)" style="background:#00e676; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; margin-right:4px;">Prihvati</button>
          <button onclick="respondFriendRequest('${req.from}', false)" style="background:#ff1744; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">Odbij</button>
        </div>
      `;
      container.appendChild(item);
    });
  } catch (e) {}
}

async function respondFriendRequest(senderNick, accept) {
  if (typeof DB_URL === "undefined" || !DB_URL) return;
  const myNick = (typeof currentUser !== "undefined" && currentUser.name) ? currentUser.name : "";
  if (!myNick) return;

  const myKey = makeSafeFriendKey(myNick);
  const senderKey = makeSafeFriendKey(senderNick);

  await fetch(`${DB_URL}/users/${myKey}/friendRequests/${senderKey}.json`, { method: "DELETE" });

  if (accept) {
    const now = Date.now();
    await fetch(`${DB_URL}/users/${myKey}/friends/${senderKey}.json`, {
      method: "PUT",
      body: JSON.stringify({ nick: senderNick, since: now })
    });
    await fetch(`${DB_URL}/users/${senderKey}/friends/${myKey}.json`, {
      method: "PUT",
      body: JSON.stringify({ nick: myNick, since: now })
    });
    alert(`Sada ste prijatelji sa ${senderNick}!`);
  }

  loadFriendRequests();
}

setInterval(loadFriendRequests, 5000);
