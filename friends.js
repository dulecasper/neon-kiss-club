function makeSafeFriendKey(name) {
  return String(name || "").trim().toLowerCase().replace(/[.#$\[\]\/]/g, "_");
}

function getMyFriendKeys() {
  const keys = [];
  if (typeof currentUser !== "undefined" && currentUser && currentUser.name) {
    keys.push(makeSafeFriendKey(currentUser.name));
  }
  if (typeof myDbKey !== "undefined" && myDbKey && myDbKey !== "me") {
    const k = makeSafeFriendKey(myDbKey);
    if (!keys.includes(k)) keys.push(k);
  }
  return keys;
}

function injectLobbyFriendsBox() {
  if (document.getElementById("lobby-friends-section")) return;

  const allEls = Array.from(document.querySelectorAll("button, a, div, span"));
  const leagueBtn = allEls.find(el =>
    el.children.length <= 2 &&
    el.textContent &&
    el.textContent.trim().includes("Turniri i Liga")
  );
  if (!leagueBtn) return;

  const row = leagueBtn.closest("div") || leagueBtn.parentElement;
  const card = row && row.parentElement ? row.parentElement : row;
  if (!card) return;

  const box = document.createElement("div");
  box.id = "lobby-friends-section";
  box.style.cssText = "margin-top:14px; padding:12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; text-align:left; color:#1e293b; width:100%; box-sizing:border-box;";
  box.innerHTML =
    '<div style="font-weight:800; font-size:0.95rem; margin-bottom:8px; color:#be185d;">💖 Zahtevi za prijateljstvo</div>' +
    '<div id="lobby-friend-requests"><p style="color:#64748b; font-size:13px; margin:0;">Nema novih zahteva.</p></div>' +
    '<div style="font-weight:800; font-size:0.95rem; margin:12px 0 6px; color:#0f172a; border-top:1px solid #e2e8f0; padding-top:10px;">👥 Moji prijatelji</div>' +
    '<div id="lobby-friends-list"><p style="color:#64748b; font-size:13px; margin:0;">Lista prijatelja je prazna.</p></div>';
  card.appendChild(box);
}

async function sendFriendRequest(target) {
  if (typeof DB_URL === "undefined" || !DB_URL) return;
  const myKeys = getMyFriendKeys();
  const myPrimaryKey = myKeys[0];
  if (!myPrimaryKey) return;

  const targetNick = typeof target === "string" ? target : (target && target.name ? target.name : "");
  const targetNameKey = makeSafeFriendKey(targetNick);
  const targetId = (typeof target === "object" && target && target.id && target.id !== "me") ? target.id : targetNameKey;

  if (!targetNick || myKeys.includes(targetNameKey) || myKeys.includes(targetId)) {
    alert("Ne možete poslati zahtev sami sebi!");
    return;
  }

  try {
    const checkRes = await fetch(DB_URL + "/members/" + myPrimaryKey + "/friends/" + targetNameKey + ".json");
    if (await checkRes.json()) {
      alert("Već ste prijatelji sa " + targetNick + "!");
      return;
    }

    const now = Date.now();
    const reqPayload = JSON.stringify({ fromId: myPrimaryKey, from: currentUser.name, timestamp: now });

    const putRes = await fetch(DB_URL + "/members/" + targetNameKey + "/friendRequests/" + myPrimaryKey + ".json", {
      method: "PUT",
      body: reqPayload
    });

    if (!putRes.ok) {
      alert("Firebase pravila blokiraju upis zahteva (greška " + putRes.status + ").");
      return;
    }

    const txt = "💌 Poslao sam ti zahtev za prijateljstvo! Otvori svoj Lobi da prihvatiš.";
    const receiverForPvt = targetId || targetNameKey;
    const senderForPvt = (typeof myDbKey !== "undefined" && myDbKey) ? myDbKey : myPrimaryKey;
    const tKey = [String(senderForPvt), String(receiverForPvt)].sort().join("__");

    await fetch(DB_URL + "/messenger/" + tKey + ".json", {
      method: "POST",
      body: JSON.stringify({ fromId: senderForPvt, fromName: currentUser.name, text: txt, time: now })
    });
    await fetch(DB_URL + "/messenger_inbox/" + receiverForPvt + "/" + senderForPvt + ".json", {
      method: "PUT",
      body: JSON.stringify({ fromId: senderForPvt, fromName: currentUser.name, lastText: txt, time: now })
    });

    alert("Zahtev za prijateljstvo je poslat igraču " + targetNick + "!");
  } catch (e) {
    alert("Greška pri slanju zahteva.");
  }
}

async function loadFriendRequests() {
  injectLobbyFriendsBox();
  const reqBox = document.getElementById("lobby-friend-requests");
  const listBox = document.getElementById("lobby-friends-list");
  if (!reqBox || typeof DB_URL === "undefined" || !DB_URL) return;

  const myKeys = getMyFriendKeys();
  if (!myKeys.length) return;

  try {
    const mergedReqs = {};
    const mergedFriends = {};

    for (const k of myKeys) {
      const r1 = await fetch(DB_URL + "/members/" + k + "/friendRequests.json").then(r => r.json()).catch(() => null);
      if (r1 && !r1.error) Object.assign(mergedReqs, r1);

      const r2 = await fetch(DB_URL + "/members/" + k + "/friends.json").then(r => r.json()).catch(() => null);
      if (r2 && !r2.error) Object.assign(mergedFriends, r2);
    }

    reqBox.innerHTML = "";
    const reqKeys = Object.keys(mergedReqs);
    if (!reqKeys.length) {
      reqBox.innerHTML = '<p style="color:#64748b; font-size:13px; margin:0;">Nema novih zahteva.</p>';
    } else {
      reqKeys.forEach((senderKey) => {
        const req = mergedReqs[senderKey];
        const item = document.createElement("div");
        item.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:8px; margin-bottom:6px; background:#fff; border:1px solid #cbd5e1; border-radius:8px; color:#0f172a;";
        item.innerHTML =
          '<span>💖 <strong>' + req.from + '</strong> želi prijateljstvo</span>' +
          '<div>' +
          '<button onclick="respondFriendRequest(\'' + senderKey + '\', \'' + req.from + '\', true)" style="background:#10b981; color:#fff; border:none; padding:5px 10px; border-radius:6px; cursor:pointer; font-weight:bold; margin-right:4px;">Prihvati</button>' +
          '<button onclick="respondFriendRequest(\'' + senderKey + '\', \'' + req.from + '\', false)" style="background:#ef4444; color:#fff; border:none; padding:5px 10px; border-radius:6px; cursor:pointer; font-weight:bold;">Odbij</button>' +
          '</div>';
        reqBox.appendChild(item);
      });
    }

        if (listBox) {
      listBox.innerHTML = "";
      const fKeys = Object.keys(mergedFriends);
      if (!fKeys.length) {
        listBox.innerHTML = '<p style="color:#64748b; font-size:13px; margin:0;">Lista prijatelja je prazna.</p>';
      } else {
        listBox.style.cssText = "display:grid; grid-template-columns:repeat(auto-fill, minmax(95px, 1fr)); gap:8px; margin-top:6px;";
        for (const fk of fKeys) {
          const f = mergedFriends[fk];
          const memberData = await fetch(DB_URL + "/members/" + fk + ".json").then(r => r.json()).catch(() => null);
          const displayName = (memberData && memberData.name) || f.nick || fk;
          const photo = (memberData && (memberData.photoUrl || memberData.photo || memberData.avatar)) || "";
          const isImg = typeof photo === "string" && (photo.startsWith("http") || photo.startsWith("data:image"));

          const card = document.createElement("div");
          card.style.cssText = "background:#fff; border:1px solid #e2e8f0; border-radius:10px; padding:8px 6px; text-align:center; cursor:pointer; box-shadow:0 1px 3px rgba(0,0,0,0.06);";
          card.innerHTML =
            (isImg
              ? '<img src="' + photo + '" style="width:52px; height:52px; border-radius:50%; object-fit:cover; border:2px solid #ec4899; margin:0 auto 5px; display:block;" />'
              : '<div style="width:52px; height:52px; border-radius:50%; background:#fdf2f8; border:2px solid #ec4899; margin:0 auto 5px; display:flex; align-items:center; justify-content:center; font-size:1.5rem;">' + (photo || "💋") + '</div>') +
            '<div style="font-weight:700; font-size:0.82rem; color:#0f172a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">' + displayName + '</div>';

          card.onclick = function () {
            const targetObj = Object.assign({ id: fk, name: displayName }, memberData || {});
            if (typeof openPlayerProfile === "function") {
              openPlayerProfile(targetObj);
            }
          };
          listBox.appendChild(card);
        }
      }
    }

  } catch (e) {}
}

async function respondFriendRequest(senderKey, senderNick, accept) {
  if (typeof DB_URL === "undefined" || !DB_URL) return;
  const myKeys = getMyFriendKeys();
  const myPrimaryKey = myKeys[0];
  if (!myPrimaryKey) return;

  for (const k of myKeys) {
    await fetch(DB_URL + "/members/" + k + "/friendRequests/" + senderKey + ".json", { method: "DELETE" }).catch(() => {});
  }

  if (accept) {
    const now = Date.now();
    const myName = (typeof currentUser !== "undefined" && currentUser.name) ? currentUser.name : myPrimaryKey;
    await fetch(DB_URL + "/members/" + myPrimaryKey + "/friends/" + senderKey + ".json", {
      method: "PUT",
      body: JSON.stringify({ id: senderKey, nick: senderNick, since: now })
    });
    await fetch(DB_URL + "/members/" + senderKey + "/friends/" + myPrimaryKey + ".json", {
      method: "PUT",
      body: JSON.stringify({ id: myPrimaryKey, nick: myName, since: now })
    });
    alert("Sada ste prijatelji sa " + senderNick + "!");
  }

  loadFriendRequests();
}

setInterval(loadFriendRequests, 2500);
