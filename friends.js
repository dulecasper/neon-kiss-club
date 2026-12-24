function sendFriendRequest(targetNick) {
    const myNick = (typeof currentUser !== 'undefined' && currentUser.nick) ? currentUser.nick : localStorage.getItem("current_nick");
    if (!myNick) return;
    const myKey = myNick.toLowerCase();
    const targetKey = targetNick.toLowerCase();

    if (myKey === targetKey) {
        alert("Ne možete poslati zahtev sami sebi!");
        return;
    }

    const db = firebase.database();

    db.ref(`users/${myKey}/friends/${targetKey}`).once("value", (snap) => {
        if (snap.exists()) {
            alert(`Već ste prijatelji sa ${targetNick}!`);
            return;
        }

        db.ref(`users/${targetKey}/friendRequests/${myKey}`).set({
            from: myNick,
            timestamp: Date.now()
        }).then(() => {
            sendFriendSystemPvt(myNick, targetNick);
            alert(`Zahtev za prijateljstvo je poslat igraču ${targetNick}!`);
        });
    });
}

function sendFriendSystemPvt(senderNick, receiverNick) {
    const db = firebase.database();
    const chatRoomId = [senderNick.toLowerCase(), receiverNick.toLowerCase()].sort().join("_");

    db.ref(`privateChats/${chatRoomId}/messages`).push({
        sender: "SISTEM 💌",
        text: `Igrač ${senderNick} vam je poslao zahtev za prijateljstvo! Pogledajte svoj Lobi da prihvatite ili odbijete.`,
        timestamp: Date.now(),
        isSystem: true
    });
}

function listenForFriendRequests(myNick) {
    const container = document.getElementById("lobby-friend-requests");
    if (!container || !myNick) return;

    const myKey = myNick.toLowerCase();
    const db = firebase.database();

    db.ref(`users/${myKey}/friendRequests`).on("value", (snapshot) => {
        container.innerHTML = "";
        const requests = snapshot.val();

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
                    <button onclick="respondFriendRequest('${myNick}', '${req.from}', true)" style="background:#00e676; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; margin-right:4px;">Prihvati</button>
                    <button onclick="respondFriendRequest('${myNick}', '${req.from}', false)" style="background:#ff1744; color:#fff; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">Odbij</button>
                </div>
            `;
            container.appendChild(item);
        });
    });
}

function respondFriendRequest(myNick, senderNick, accept) {
    const myKey = myNick.toLowerCase();
    const senderKey = senderNick.toLowerCase();
    const db = firebase.database();

    db.ref(`users/${myKey}/friendRequests/${senderKey}`).remove();

    if (accept) {
        const now = Date.now();
        db.ref(`users/${myKey}/friends/${senderKey}`).set({ nick: senderNick, since: now });
        db.ref(`users/${senderKey}/friends/${myKey}`).set({ nick: myNick, since: now });
        alert(`Sada ste prijatelji sa ${senderNick}!`);
    }
}

