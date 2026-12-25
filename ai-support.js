(function () {
  const DB_BASE = typeof DB_URL !== "undefined" ? DB_URL : "https://firebasedatabase.app";
  const AI_WORKER_URL = "https://workers.dev";
  let chatHistory = [];

  const KNOWLEDGE = [
    {
      keys: ["flas", "igra", "kako se igra", "pravil", "poljub", "vrti"],
      answer: "🍾 **Igra sa flašom:** Flaša u sredini stola se vrti potpuno automatski kada su za stolom bar dva igrača. Kada se zaustavi na nekom, pojavljuju se opcije za poljubac, piće ili poklon!"
    },
    {
      keys: ["novcic", "paric", "pare", "kako da zarad", "coins", "rulet", "vock"],
      answer: "🪙 **Novčići i igre:** Novčiće osvajaš u mini-igrama (**Voćkice / Rulet**) u donjem meniju, dnevnim nagradama ili ih možeš dobiti direktno od BOSS-a. Novčiće trošiš u Prodavnici za poklone, pića i ramove!"
    },
    {
      keys: ["vip", "rang", "titul", "nivo", "moderator", "boss"],
      answer: "👑 **VIP Rangovi i Titule:** VIP statusi (VIP 1–10) donose ekskluzivne svetleće ramove, posebne bedževe u četu i uvid u to ko ti gleda profil. VIP 5+ može da menja i pozadinu glavne sobe!"
    },
    {
      keys: ["poklon", "gift", "ram", "prodavnic", "shop"],
      answer: "🎁 **Pokloni i Ramovi:** Klikni na igrača za stolom i izaberi 'Pošalji poklon' da ga iznenadiš! Svoj izgled možeš ulepšati u meniju pod opcijom Ramovi i Prodavnica."
    },
    {
      keys: ["privat", "poruk", "pvt", "inbox", "cet", "chat"],
      answer: "💬 **Privatne poruke:** Klikni na kovertu dole pored četa ili na profil bilo kog igrača da započneš privatni razgovor."
    },
    {
      keys: ["ban", "prijav", "problem", "bag", "gresk", "uvred", "spam"],
      answer: "🛡️ **Prijava problema:** Ako te neko vređa, spamuje ili si primetio grešku na sajtu, klikni na **'📩 Piši BOSS-u'** ispod — poruka stiže direktno vlasniku kluba!"
    }
  ];

  function getFallbackReply(text) {
    const q = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    for (const item of KNOWLEDGE) {
      if (item.keys.some(k => q.includes(k))) {
        return item.answer;
      }
    }
    return "🤖 Trenutno imam mali prekid veze sa AI serverom, ali možeš odmah poslati poruku **BOSS-u** klikom na dugme **📩 Piši BOSS-u** ispod!";
  }

  async function askNeonAi(userText) {
    const userName = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "Gost";
    const userRank = (typeof currentUser !== "undefined" && currentUser && currentUser.rankId) ? currentUser.rankId : 1;
    const userPoints = (typeof currentUser !== "undefined" && currentUser && currentUser.points) ? currentUser.points : 0;

    const contextPrefix = "[Korisnik: " + userName + ", rankId: " + userRank + ", poeni: " + userPoints + "] ";
    chatHistory.push({
      role: "user",
      parts: [{ text: (chatHistory.length === 0 ? contextPrefix : "") + userText }]
    });

    if (chatHistory.length > 16) {
      chatHistory = chatHistory.slice(chatHistory.length - 16);
    }

    try {
      const res = await fetch(AI_WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history: chatHistory })
      });
      const data = await res.json();
      if (data && data.reply && data.reply.trim()) {
        const cleanReply = data.reply.trim();
        chatHistory.push({
          role: "model",
          parts: [{ text: cleanReply }]
        });
        return cleanReply;
      }
    } catch (e) {}

    return getFallbackReply(userText);
  }

  function createSupportBox() {
    if (document.getElementById("neonAiBotBox")) return;

    const box = document.createElement("div");
    box.id = "neonAiBotBox";
    box.style.cssText = "display:none;position:fixed;inset:0;z-index:999999;background:rgba(8,4,18,0.92);backdrop-filter:blur(8px);align-items:center;justify-content:center;padding:12px;box-sizing:border-box;";

    box.innerHTML =
      '<div style="width:100%;max-width:440px;height:82vh;max-height:620px;background:#140c26;border:2px solid #ff2a85;border-radius:18px;box-shadow:0 0 30px rgba(255,42,133,0.4);display:flex;flex-direction:column;overflow:hidden;font-family:sans-serif;color:#fff;">' +
        '<div style="padding:14px 16px;background:linear-gradient(135deg,#241142,#3b1347);border-bottom:1px solid rgba(255,42,133,0.4);display:flex;justify-content:space-between;align-items:center;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="ai-icon.png" style="width:32px;height:32px;border-radius:50%;border:1.5px solid #ff2a85;object-fit:cover;">' +
            '<div>' +
              '<div style="font-weight:bold;font-size:15px;color:#fff;">Neon AI Podrška ✨</div>' +
              '<div style="font-size:11px;color:#4ade80;">● Pametni AI Asistent Kluba</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" id="closeAiSupport" style="background:#ff3b5c;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-weight:bold;cursor:pointer;">✖</button>' +
        '</div>' +

        '<div id="aiChatMessages" style="flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;font-size:13.5px;line-height:1.45;">' +
          '<div style="background:rgba(255,42,133,0.16);border:1px solid rgba(255,42,133,0.35);padding:10px 12px;border-radius:12px 12px 12px 2px;align-self:flex-start;max-width:88%;">' +
            'Ćao! Ja sam <b>Neon AI</b> sa pravim AI mozgom. Pitaj me bilo šta — o igri, VIP rangovima, prijateljima, savetima za flert ili ćaskaj sa mnom! ✨' +
          '</div>' +
        '</div>' +

        '<div style="padding:8px 12px;display:flex;gap:6px;overflow-x:auto;border-top:1px solid rgba(255,255,255,0.08);background:#10091f;">' +
          '<button type="button" class="ai-quick-btn" data-q="Kako se igra flaša?" style="white-space:nowrap;background:#261645;color:#f9a8d4;border:1px solid #ff2a85;border-radius:20px;padding:5px 10px;font-size:12px;cursor:pointer;">🍾 Pravila igre</button>' +
          '<button type="button" class="ai-quick-btn" data-q="Kako da zaradim novčiće?" style="white-space:nowrap;background:#261645;color:#fde047;border:1px solid #eab308;border-radius:20px;padding:5px 10px;font-size:12px;cursor:pointer;">🪙 Novčići</button>' +
          '<button type="button" class="ai-quick-btn" data-q="Šta donosi VIP 5 i više?" style="white-space:nowrap;background:#261645;color:#93c5fd;border:1px solid #3b82f6;border-radius:20px;padding:5px 10px;font-size:12px;cursor:pointer;">👑 VIP Rangovi</button>' +
          '<button type="button" id="btnForwardToBoss" style="white-space:nowrap;background:linear-gradient(135deg,#f59e0b,#d97706);color:#000;font-weight:bold;border:none;border-radius:20px;padding:5px 10px;font-size:12px;cursor:pointer;">📩 Piši BOSS-u</button>' +
        '</div>' +

        '<div style="padding:10px;background:#0d0719;display:flex;gap:8px;border-top:1px solid rgba(255,255,255,0.1);">' +
          '<input type="text" id="aiSupportInput" placeholder="Pitaj Neon AI bilo šta..." style="flex:1;padding:10px 12px;border-radius:10px;border:1px solid #3b2366;background:#1a1033;color:#fff;font-size:13px;outline:none;">' +
          '<button type="button" id="aiSupportSend" style="padding:0 16px;border:none;border-radius:10px;background:linear-gradient(135deg,#ff2a85,#9333ea);color:#fff;font-weight:bold;cursor:pointer;">➤</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(box);

    const msgBox = document.getElementById("aiChatMessages");
    const input = document.getElementById("aiSupportInput");

    function formatReply(text) {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
        .replace(/\n/g, "<br>");
    }

    function addMsg(html, isUser, isTyping) {
      const div = document.createElement("div");
      if (isTyping) div.id = "aiTypingIndicator";
      div.style.cssText = isUser
        ? "background:linear-gradient(135deg,#9333ea,#ff2a85);color:#fff;padding:10px 12px;border-radius:12px 12px 2px 12px;align-self:flex-end;max-width:85%;"
        : "background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);padding:10px 12px;border-radius:12px 12px 12px 2px;align-self:flex-start;max-width:88%;";
      div.innerHTML = isUser ? formatReply(html) : formatReply(html);
      msgBox.appendChild(div);
      msgBox.scrollTop = msgBox.scrollHeight;
      return div;
    }

    async function handleSend(customText) {
      const text = (customText || input.value).trim();
      if (!text) return;
      addMsg(text, true, false);
      if (!customText) input.value = "";

      const typingEl = addMsg("✨ Neon AI kuca...", false, true);
      const reply = await askNeonAi(text);
      if (typingEl && typingEl.parentNode) typingEl.remove();
      addMsg(reply, false, false);
    }

    document.getElementById("closeAiSupport").onclick = (e) => {
      e.stopPropagation();
      box.style.display = "none";
    };

    document.getElementById("aiSupportSend").onclick = () => handleSend();
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleSend();
    });

    box.querySelectorAll(".ai-quick-btn").forEach(btn => {
      btn.onclick = () => handleSend(btn.getAttribute("data-q"));
    });

        document.getElementById("btnForwardToBoss").onclick = async () => {
      const sender = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "Gost";
      const senderKey = (typeof myDbKey !== "undefined" && myDbKey) ? myDbKey : sender.toLowerCase().replace(/[^a-z0-9_]/g, "");
      const note = prompt("Napiši kratku poruku ili prijavu koja ide direktno BOSS-u:");
      if (!note || !note.trim()) return;
      const now = Date.now();
      const fullText = "[AI PODRŠKA] " + note.trim();
      const bossKey = "boss";
      const tKey = [String(senderKey), bossKey].sort().join("__");

      try {
        await fetch(DB_BASE + "/messenger/" + tKey + ".json", {
          method: "POST",
          body: JSON.stringify({
            fromId: senderKey,
            fromName: sender,
            text: fullText,
            time: now
          })
        });
        await fetch(DB_BASE + "/messenger_inbox/" + bossKey + "/" + senderKey + ".json", {
          method: "PUT",
          body: JSON.stringify({
            fromId: senderKey,
            fromName: sender,
            lastText: fullText,
            time: now
          })
        });
        addMsg("✅ Tvoja poruka je uspešno poslata direktno **BOSS-u**! Odgovoriće ti čim bude online.", false, false);
      } catch (err) {
        addMsg("⚠️ Došlo je do greške pri slanju. Pokušaj ponovo za trenutak.", false, false);
      }
    };

      const sender = (typeof currentUser !== "undefined" && currentUser && currentUser.name) ? currentUser.name : "Gost";
      const note = prompt("Napiši kratku poruku ili prijavu koja ide direktno BOSS-u:");
      if (!note || !note.trim()) return;
      try {
        const chatId = "boss_" + sender.toLowerCase().replace(/[^a-z0-9_]/g, "");
        await fetch(DB_BASE + "/messenger/" + chatId + ".json", {
          method: "POST",
          
    
          body: JSON.stringify({
            from: sender,
            to: "BOSS",
            text: "[AI PODRŠKA] " + note.trim(),
            time: Date.now()
          })
        });
        addMsg("✅ Tvoja poruka je uspešno poslata direktno **BOSS-u**! Odgovoriće ti čim bude online.", false, false);
      } catch (err) {
        addMsg("⚠️ Došlo je do greške pri slanju. Pokušaj ponovo za trenutak.", false, false);
      }
    };
  }

  window.openAiSupport = function () {
    createSupportBox();
    const box = document.getElementById("neonAiBotBox");
    if (box) box.style.display = "flex";
  };

  document.addEventListener("DOMContentLoaded", () => {
    createSupportBox();
    const btn = document.getElementById("btnAiSupport");
    if (btn) btn.onclick = window.openAiSupport;
  });
})();
