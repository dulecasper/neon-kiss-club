(function() {
  let activeChat = null;
  let lastTime = Number(localStorage.getItem("nkc_msg_t") || 0);
  let unread = {};
  let inboxData = {};

  function threadKey(a, b) { return [String(a), String(b)].sort().join("__"); }

  function updateBadge() {
    const b = document.getElementById("envBadge");
    if (!b) return;
    const total = Object.values(unread).reduce((x, y) => x + y, 0);
    b.textContent = total > 99 ? "99+" : total;
    b.style.display = total > 0 ? "block" : "none";
  }

    function addEnvelope() {
    const chatInput = document.getElementById("chatInput") || document.querySelector("input[placeholder*='Poruka']");
    const targetParent = chatInput ? chatInput.parentElement : document.body;
    if (!targetParent || document.getElementById("btnEnv")) return;

    // Sakrij stari oblacic ako ga je room-redesign nacrtao
    targetParent.querySelectorAll("button").forEach(b => {
      if (b.id !== "btnSend" && b.id !== "btnEmoji" && !b.classList.contains("emoji-btn") && b.querySelector("#envBadge, .msg-badge")) {
        b.style.display = "none";
      }
    });

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnEnv";
    btn.title = "Privatne poruke (PVT)";
    btn.style.cssText = "position:relative;width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#240b4c,#581c87);border:1.5px solid #ff2a85;box-shadow:0 0 10px rgba(255,42,133,0.6);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 36px;margin-left:4px;";
    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f9a8d4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="3"></rect>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
      </svg>
      <span id="envBadge" style="display:none;position:absolute;top:-4px;right:-4px;background:#ff1744;color:#fff;font-size:10px;font-weight:bold;min-width:16px;height:16px;line-height:16px;text-align:center;border-radius:999px;padding:0 4px;box-shadow:0 0 6px #ff1744;">0</span>
    `;
    btn.onclick = () => {
      if (typeof window.openMessengerPage === "function") window.openMessengerPage(null);
    };

    const lastBtn = targetParent.lastElementChild;
    if (lastBtn) {
      targetParent.insertBefore(btn, lastBtn);
    } else {
      targetParent.appendChild(btn);
    }
    updateBadge();
  }


  function buildModal() {
    if (document.getElementById("msgModal")) return;
    const ov = document.createElement("div");
    ov.id = "msgModal";
    ov.style.cssText = "display:none;position:fixed;inset:0;z-index:99990;background:rgba(5,8,20,0.97);padding:10px;box-sizing:border-box;font-family:sans-serif;";
    ov.innerHTML = `
      <div style="max-width:840px;width:100%;height:100%;margin:0 auto;background:#0f172a;border:1px solid #00f0ff;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;">
        <div style="padding:10px 14px;background:#1e1b4b;display:flex;justify-content:space-between;align-items:center;color:#fff;font-weight:800;">
          <span>💬 Privatne poruke</span>
          <button type="button" id="btnCloseMsg" style="background:#ff1744;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:bold;cursor:pointer;">✖ Nazad</button>
        </div>
        <div style="flex:1;display:flex;min-height:0;">
          <div id="msgContacts" style="width:35%;max-width:230px;border-right:1px solid #334155;background:#0b1120;overflow-y:auto;padding:6px;"></div>
          <div style="flex:1;display:flex;flex-direction:column;min-width:0;">
            <div id="msgHeader" style="padding:8px 12px;background:#1e293b;color:#00f0ff;font-weight:700;font-size:0.9rem;">Izaberi člana levo</div>
            <div id="msgBody" style="flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:6px;"></div>
            <div style="padding:8px;background:#0b1120;display:flex;gap:6px;">
              <input type="text" id="msgInp" placeholder="Napiši poruku..." style="flex:1;padding:9px 12px;border-radius:18px;border:1px solid #334155;background:#1e293b;color:#fff;" />
              <button type="button" id="btnSendMsg" style="background:#ff2a85;color:#fff;border:none;border-radius:18px;padding:0 16px;font-weight:bold;cursor:pointer;">➤</button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(ov);
    document.getElementById("btnCloseMsg").onclick = () => { ov.style.display = "none"; activeChat = null; };
    document.getElementById("btnSendMsg").onclick = sendMsg;
    document.getElementById("msgInp").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); sendMsg(); } };
  }

  function renderContacts() {
    const box = document.getElementById("msgContacts");
    if (!box) return;
    box.innerHTML = "";
    const map = {};
    (players || []).forEach(p => {
      const id = p.id === "me" ? myDbKey : p.id;
      if (id && id !== myDbKey) map[id] = { id, name: p.name, photo: p.photoUrl || "", last: inboxData[id]?.lastText || "" };
    });
    Object.keys(inboxData).forEach(id => {
      if (id !== myDbKey && !map[id]) map[id] = { id, name: inboxData[id].fromName || "Član", photo: "", last: inboxData[id].lastText || "" };
    });
    Object.values(map).forEach(c => {
      const u = unread[c.id] || 0;
      const sel = activeChat && activeChat.id === c.id;
      const row = document.createElement("div");
      row.style.cssText = `padding:8px;border-radius:10px;margin-bottom:5px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;background:${sel ? "rgba(255,42,133,0.3)" : "rgba(255,255,255,0.05)"};color:#fff;`;
      row.innerHTML = `<div style="overflow:hidden;"><div style="font-weight:bold;font-size:0.85rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</div><div style="font-size:0.72rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.last}</div></div>${u > 0 ? `<span style="background:#ff1744;padding:2px 6px;border-radius:10px;font-size:0.72rem;font-weight:bold;">${u}</span>` : ""}`;
      row.onclick = () => selectUser(c);
      box.appendChild(row);
    });
  }

  async function selectUser(u) {
    activeChat = u;
    delete unread[u.id];
    updateBadge();
    renderContacts();
    document.getElementById("msgHeader").textContent = "💬 " + u.name;
    await loadThread();
  }

  async function loadThread() {
    if (!activeChat || !myDbKey) return;
    const res = await fetch(`${DB_URL}/messenger/${threadKey(myDbKey, activeChat.id)}.json?orderBy="$key"&limitToLast=35`).catch(() => null);
    const data = res ? await res.json() : null;
    const body = document.getElementById("msgBody");
    if (!body) return;
    body.innerHTML = "";
    if (!data) return;
    Object.values(data).forEach(m => {
      const mine = m.fromId === myDbKey;
      const b = document.createElement("div");
      b.style.cssText = `max-width:78%;padding:8px 12px;border-radius:14px;font-size:0.9rem;word-wrap:break-word;${mine ? "align-self:flex-end;background:#ff2a85;color:#fff;" : "align-self:flex-start;background:#1e293b;color:#fff;"}`;
      b.textContent = m.text;
      body.appendChild(b);
    });
    body.scrollTop = body.scrollHeight;
  }

  async function sendMsg() {
    const inp = document.getElementById("msgInp");
    const txt = inp ? inp.value.trim() : "";
    if (!txt || !activeChat || !myDbKey) return;
    inp.value = "";
    const now = Date.now();
    await fetch(`${DB_URL}/messenger/${threadKey(myDbKey, activeChat.id)}.json`, {
      method: "POST",
      body: JSON.stringify({ fromId: myDbKey, fromName: currentUser.name, text: txt, time: now })
    }).catch(() => {});
    await fetch(`${DB_URL}/messenger_inbox/${activeChat.id}/${myDbKey}.json`, {
      method: "PUT",
      body: JSON.stringify({ fromId: myDbKey, fromName: currentUser.name, lastText: txt, time: now })
    }).catch(() => {});
    inboxData[activeChat.id] = { fromId: activeChat.id, fromName: activeChat.name, lastText: txt, time: now };
    renderContacts();
    await loadThread();
  }

  window.openMessengerPage = async function(target) {
    buildModal();
    document.getElementById("msgModal").style.display = "block";
    renderContacts();
    if (target) {
      const id = target.id === "me" ? myDbKey : target.id;
      if (id && id !== myDbKey) await selectUser({ id, name: target.name });
    }
  };
  window.openPrivateChat = window.openMessengerPage;

  setInterval(async () => {
    if (!currentUser || !myDbKey || typeof DB_URL === "undefined") return;
    addEnvelope();
    const oldTab = document.getElementById("tabPrivate") || document.querySelector("[data-tab='private']");
    if (oldTab) oldTab.style.display = "none";

    const res = await fetch(`${DB_URL}/messenger_inbox/${myDbKey}.json`).catch(() => null);
    const inbox = res ? await res.json() : null;
    if (!inbox) return;
    let changed = false;
    const isOpen = document.getElementById("msgModal")?.style.display === "block";
    for (const sid in inbox) {
      const m = inbox[sid];
      if (!m || !m.time) continue;
      inboxData[sid] = m;
      if (m.time > lastTime) {
        if (isOpen && activeChat && activeChat.id === sid) await loadThread();
        else unread[sid] = (unread[sid] || 0) + 1;
        lastTime = m.time;
        localStorage.setItem("nkc_msg_t", String(lastTime));
        changed = true;
      }
    }
    if (changed) { updateBadge(); if (isOpen) renderContacts(); }
  }, 2000);
})();
// === MOBILNI PRIKAZ MESSENGERA (USPRAVNI TELEFON BEZ ROTIRANJA) ===
(function fixMessengerMobileLayout() {
  const st = document.createElement("style");
  st.textContent = `
    #msgInp {
      min-width: 0 !important;
      width: 100% !important;
      box-sizing: border-box !important;
    }
    #btnSendMsg {
      flex-shrink: 0 !important;
      min-width: 48px !important;
      height: 40px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    @media (max-width: 650px) {
      #msgModal > div > div:nth-child(2) {
        flex-direction: column !important;
      }
      #msgContacts {
        width: 100% !important;
        max-width: 100% !important;
        max-height: 78px !important;
        border-right: none !important;
        border-bottom: 1px solid #334155 !important;
        display: flex !important;
        flex-direction: row !important;
        gap: 6px !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        box-sizing: border-box !important;
      }
      #msgContacts > div {
        flex-shrink: 0 !important;
        min-width: 115px !important;
        margin-bottom: 0 !important;
      }
    }
  `;
  document.head.appendChild(st);
})();
