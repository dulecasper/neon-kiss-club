// === FACEBOOK MESSENGER STIL PRIVATNIH PORUKA (KOVERTA U VRHU + POSEBAN EKRAN) ===
(function initMessengerSystem() {
  let activeChatUser = null;
  let lastCheckedDmTime = Number(localStorage.getItem("nkc_msg_last_time") || 0);
  let unreadCounts = {}; // { senderId: count }
  let inboxCache = {};   // { senderId: { fromId, fromName, lastText, time } }

  function getThreadId(a, b) {
    return [String(a), String(b)].sort().join("__");
  }

  // 1. Dodaj kovertu ✉️ sa crvenim brojem poruka u gornju traku
  function createEnvelopeButton() {
    const topControls = document.querySelector(".top-controls");
    if (!topControls || document.getElementById("btnMessengerEnvelope")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnMessengerEnvelope";
    btn.style.cssText = "position:relative;background:rgba(255,255,255,0.1);border:1px solid #00f0ff;color:#fff;padding:6px 11px;border-radius:10px;font-size:1.1rem;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;";
    btn.innerHTML = `✉️<span id="envelopeBadge" style="display:none;position:absolute;top:-6px;right:-6px;background:#ff1744;color:#fff;font-size:0.72rem;font-weight:900;min-width:18px;height:18px;line-height:18px;text-align:center;border-radius:50%;padding:0 4px;box-shadow:0 0 8px #ff1744;border:1px solid #fff;">0</span>`;
    btn.onclick = () => openMessengerPage(null);

    topControls.insertBefore(btn, topControls.firstChild);
  }

  function refreshEnvelopeBadge() {
    const badge = document.getElementById("envelopeBadge");
    if (!badge) return;
    const total = Object.values(unreadCounts).reduce((sum, n) => sum + n, 0);
    if (total > 0) {
      badge.textContent = total > 99 ? "99+" : String(total);
      badge.style.display = "block";
    } else {
      badge.style.display = "none";
    }
  }

  // 2. Napravi posebnu stranicu / prozor za Messenger (kao Facebook)
  function ensureMessengerModal() {
    if (document.getElementById("fbMessengerOverlay")) return;

    const overlay = document.createElement("div");
    overlay.id = "fbMessengerOverlay";
    overlay.style.cssText = "display:none;position:fixed;inset:0;z-index:99990;background:rgba(5,8,20,0.96);backdrop-filter:blur(10px);padding:12px;box-sizing:border-box;font-family:'Segoe UI',Roboto,sans-serif;";
    overlay.innerHTML = `
      <div style="max-width:860px;width:100%;height:100%;margin:0 auto;background:#0f172a;border:1px solid #00f0ff;border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 0 30px rgba(0,240,255,0.25);">
        <!-- Zaglavlje Messengera -->
        <div style="padding:12px 16px;background:linear-gradient(90deg,#1e1b4b,#311042);border-bottom:1px solid rgba(255,255,255,0.15);display:flex;justify-content:space-between;align-items:center;">
          <div style="display:flex;align-items:center;gap:8px;font-size:1.1rem;font-weight:800;color:#fff;">
            <span>💬 Privatne poruke (Messenger)</span>
          </div>
          <button type="button" id="btnCloseMessenger" style="background:#ff1744;color:#fff;border:none;border-radius:10px;padding:6px 12px;font-weight:bold;cursor:pointer;">✖ Nazad za sto</button>
        </div>

        <!-- Glavni deo: Levo lista članova, Desno dopisivanje -->
        <div style="flex:1;display:flex;min-height:0;overflow:hidden;">
          <!-- Leva kolona: Kontakti -->
          <div id="msgContactsCol" style="width:36%;min-width:130px;max-width:260px;border-right:1px solid rgba(255,255,255,0.12);background:#0b1120;overflow-y:auto;padding:8px;">
            <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.5px;color:#94a3b8;padding:4px 6px 8px;font-weight:700;">Članovi kluba</div>
            <div id="msgContactsList"></div>
          </div>

          <!-- Desna kolona: Poruke -->
          <div style="flex:1;display:flex;flex-direction:column;background:#0f172a;min-width:0;">
            <div id="msgActiveHeader" style="padding:10px 14px;background:rgba(255,255,255,0.04);border-bottom:1px solid rgba(255,255,255,0.1);font-weight:700;color:#00f0ff;font-size:0.95rem;">
              Izaberi člana sa leve strane za dopisivanje
            </div>

            <div id="msgThreadBody" style="flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;">
              <div style="margin:auto;text-align:center;color:#64748b;font-size:0.9rem;">
                ✉️ Ovde se prikazuju tvoje privatne poruke sa članovima kluba.
              </div>
            </div>

            <div style="padding:10px;background:#0b1120;border-top:1px solid rgba(255,255,255,0.12);display:flex;gap:8px;">
              <input type="text" id="msgComposerInput" placeholder="Napiši privatnu poruku..." style="flex:1;padding:10px 14px;border-radius:20px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:0.95rem;outline:none;" />
              <button type="button" id="btnSendMessenger" style="background:linear-gradient(90deg,#ff2a85,#7b2ff7);color:#fff;border:none;border-radius:20px;padding:0 18px;font-weight:800;cursor:pointer;">Pošalji ➤</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    document.getElementById("btnCloseMessenger").onclick = () => {
      overlay.style.display = "none";
      activeChatUser = null;
    };

    document.getElementById("btnSendMessenger").onclick = submitMessengerMessage;
    document.getElementById("msgComposerInput").onkeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitMessengerMessage();
      }
    };
  }

  // 3. Crtanje liste članova i razgovora sa leve strane
  function renderContactsSidebar() {
    const list = document.getElementById("msgContactsList");
    if (!list) return;
    list.innerHTML = "";

    const contactsMap = {};
    if (Array.isArray(players)) {
      players.forEach(p => {
        const pid = (p.id === "me" && typeof myDbKey !== "undefined") ? myDbKey : p.id;
        if (pid && pid !== myDbKey) {
          contactsMap[pid] = {
            id: pid,
            name: p.name,
            photoUrl: p.photoUrl || "",
            gender: p.gender || "M",
            online: true,
            lastText: inboxCache[pid]?.lastText || ""
          };
        }
      });
    }

    Object.keys(inboxCache).forEach(senderId => {
      if (senderId !== myDbKey && !contactsMap[senderId]) {
        contactsMap[senderId] = {
          id: senderId,
          name: inboxCache[senderId].fromName || "Član",
          photoUrl: "",
          gender: "M",
          online: false,
          lastText: inboxCache[senderId].lastText || ""
        };
      }
    });

    const allContacts = Object.values(contactsMap);
    if (allContacts.length === 0) {
      list.innerHTML = "<div style='padding:10px;font-size:0.82rem;color:#64748b;'>Trenutno nema drugih članova za dopisivanje.</div>";
      return;
    }

    allContacts.forEach(c => {
      const unread = unreadCounts[c.id] || 0;
      const isSelected = activeChatUser && activeChatUser.id === c.id;

      const item = document.createElement("div");
      item.style.cssText = `display:flex;align-items:center;gap:8px;padding:8px;border-radius:12px;margin-bottom:6px;cursor:pointer;background:${isSelected ? "rgba(255,42,133,0.28)" : "rgba(255,255,255,0.04)"};border:1px solid ${isSelected ? "#ff2a85" : "transparent"};`;

      const avatarHtml = c.photoUrl
        ? `<img src="${c.photoUrl}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;flex-shrink:0;" />`
        : `<div style="width:38px;height:38px;border-radius:50%;background:#1e293b;display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0;">${c.gender === "F" ? "👩" : "👨"}</div>`;

      item.innerHTML = `
        <div style="position:relative;">
          ${avatarHtml}
          <span style="position:absolute;bottom:0;right:0;width:10px;height:10px;border-radius:50%;background:${c.online ? "#00e676" : "#64748b"};border:2px solid #0b1120;"></span>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;font-size:0.88rem;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</div>
          <div style="font-size:0.75rem;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.lastText || "Klikni za poruku"}</div>
        </div>
        ${unread > 0 ? `<span style="background:#ff1744;color:#fff;font-size:0.72rem;font-weight:900;padding:2px 6px;border-radius:10px;">${unread}</span>` : ""}
      `;

      item.onclick = () => selectChatPartner(c);
      list.appendChild(item);
    });
  }

  async function selectChatPartner(partner) {
    activeChatUser = partner;
    delete unreadCounts[partner.id];
    refreshEnvelopeBadge();
    renderContactsSidebar();

    const header = document.getElementById("msgActiveHeader");
    if (header) {
      header.innerHTML = `💬 Dopisivanje sa: <span style="color:#fff;">${partner.name}</span>`;
    }

    await fetchActiveThread();
  }

  async function fetchActiveThread() {
    if (!activeChatUser || !myDbKey || typeof DB_URL === "undefined") return;
    const threadId = getThreadId(myDbKey, activeChatUser.id);
    const bodyEl = document.getElementById("msgThreadBody");
    if (!bodyEl) return;

    try {
      const res = await fetch(`${DB_URL}/messenger/${threadId}.json?orderBy="$key"&limitToLast=40`);
      const data = await res.json();
      bodyEl.innerHTML = "";

      if (!data) {
        bodyEl.innerHTML = `<div style="margin:auto;text-align:center;color:#94a3b8;font-size:0.9rem;">Započni razgovor sa <strong>${activeChatUser.name}</strong> 👋</div>`;
        return;
      }

      Object.keys(data).forEach(k => {
        const m = data[k];
        const isMine = m.fromId === myDbKey;
        const bubble = document.createElement("div");
