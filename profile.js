// === PRAVI PROFIL ZA IGRAČE (DUGME U MENIJU, STATISTIKA, STATUS, KLAN, SLIKA I VIP 8+ POSETIOCI) ===

// 1. Dodaj dugme "Moj Profil" u gornju traku
(function addMyProfileHeaderBtn() {
  const controls = document.querySelector(".top-controls");
  if (!controls || document.getElementById("btnMyProfile")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "btnMyProfile";
  btn.className = "btn-neon-pink";
  btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>Profil';

  btn.onclick = function() {
    if (currentUser) openPlayerProfile(currentUser);
  };
  controls.insertBefore(btn, controls.firstChild);
})();

// 2. Učitaj sačuvanu sliku iz galerije pri pokretanju
window.addEventListener("load", function() {
  setTimeout(function() {
    if (currentUser && currentUser.storageKey) {
      const pic = localStorage.getItem("nkc_custom_pic_" + currentUser.storageKey);
      if (pic) {
        currentUser.photoUrl = pic;
        if (typeof renderTableSeats === "function") renderTableSeats();
        if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
          fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
            method: "PUT",
            body: JSON.stringify(pic)
          }).catch(function() {});
        }
      }
    }
  }, 800);
});

// Pomoćna funkcija za formatiranje vremena posete
function formatVisitTime(ts) {
  if (!ts) return "Nedavno";
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return "Upravo sada";
  if (diff < 3600) return `Pre ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `Pre ${Math.floor(diff / 3600)} h`;
  const d = new Date(ts);
  return d.toLocaleDateString("sr-RS", { day: "2-digit", month: "2-digit" }) + " u " + d.toLocaleTimeString("sr-RS", { hour: "2-digit", minute: "2-digit" });
}

// 3. Kompletan prikaz profila (za tebe i za druge igrače)
openPlayerProfile = async function(p) {
  const isMe = (p.id === "me") || (typeof myDbKey !== "undefined" && myDbKey && p.id === myDbKey);
  const target = isMe ? currentUser : p;
  const dbId = isMe ? (typeof myDbKey !== "undefined" ? myDbKey : null) : p.id;

  let extra = {
    bio: target.bio || "",
    kissesReceived: target.kissesReceived || 0,
    giftsReceived: target.giftsReceived || 0,
    clan: target.clan || "VELVET",
    photoUrl: target.photoUrl || ""
  };

  // Povuci najsvežije podatke profila iz Firebase baze
  if (typeof DB_URL !== "undefined" && dbId) {
    try {
      const res = await fetch(DB_URL + "/players/" + dbId + ".json");
      const dbData = await res.json();
      if (dbData) {
        if (dbData.bio !== undefined) extra.bio = dbData.bio;
        if (dbData.kissesReceived !== undefined) extra.kissesReceived = dbData.kissesReceived;
        if (dbData.giftsReceived !== undefined) extra.giftsReceived = dbData.giftsReceived;
        if (dbData.clan !== undefined) extra.clan = dbData.clan;
                if (dbData.chatColor !== undefined) extra.chatColor = dbData.chatColor;

        if (dbData.photoUrl !== undefined && dbData.photoUrl !== "") extra.photoUrl = dbData.photoUrl;
      }
    } catch (e) {}

    // Zabeleži posetu u Firebase ako gledamo tuđi profil (a nismo bot/gost bez ključa)
    if (!isMe && typeof myDbKey !== "undefined" && myDbKey && currentUser) {
      fetch(DB_URL + "/players/" + dbId + "/profileViews/" + myDbKey + ".json", {
        method: "PUT",
        body: JSON.stringify({
          id: myDbKey,
          name: currentUser.name || "Igrač",
          rankId: currentUser.rankId || 1,
          gender: currentUser.gender || "M",
          photoUrl: currentUser.photoUrl || "",
          timestamp: Date.now()
        })
      }).catch(function() {});
    }
  }

  if (isMe) {
    currentUser.clan = extra.clan;
    currentUser.bio = extra.bio;
    currentUser.chatColor = extra.chatColor || "";
  }
    


  const badgeHtml = typeof getRankBadgeSVG === "function" ? getRankBadgeSVG(target.rankId) : "";
  const clanObj = (typeof INITIAL_CLANS !== "undefined" ? INITIAL_CLANS : []).find(c => c.tag === extra.clan);
  const clanFullName = clanObj ? `[${clanObj.tag}] ${clanObj.name}` : `[${extra.clan}]`;

  document.getElementById("profName").innerHTML = `${badgeHtml} ${target.name}`;

  const avatarHtml = extra.photoUrl
    ? `<img src="${extra.photoUrl}" style="width:104px;height:104px;border-radius:50%;object-fit:cover;border:3px solid #ff2a85;box-shadow:0 0 18px rgba(255,42,133,0.6);">`
    : `<div style="width:104px;height:104px;border-radius:50%;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:3.2rem;margin:0 auto;border:3px solid #ff2a85;">${target.avatar || "😎"}</div>`;

  document.getElementById("profDetails").innerHTML = `
    <div style="background:linear-gradient(135deg, rgba(255,42,133,0.22), rgba(0,240,255,0.15));border-radius:14px;padding:14px;margin-bottom:12px;text-align:center;">
      ${avatarHtml}
      <div style="margin-top:10px;font-size:1.05rem;font-weight:800;color:#fff;">
        ${getRankLabel(target.rankId, target.gender)}
      </div>
      <div style="margin-top:4px;font-size:0.85rem;color:#00f0ff;font-weight:700;">
        🛡️ Klan: ${clanFullName} • ${target.gender === "F" ? "Žensko ♀️" : "Muško ♂️"}
      </div>
      <div style="margin-top:8px;padding:6px 10px;background:rgba(0,0,0,0.35);border-radius:8px;font-size:0.85rem;color:#ffd1e8;font-style:italic;">
        "${extra.bio ? extra.bio : "Igrač još nije upisao status..."}"
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:12px;">
      <div style="background:rgba(255,255,255,0.06);padding:8px;border-radius:10px;text-align:center;">
        <div style="font-size:0.8rem;opacity:0.8;">💋 Dobijeni poljupci</div>
        <div style="font-size:1.15rem;font-weight:800;color:#ff2a85;">${extra.kissesReceived}</div>
      </div>
      <div style="background:rgba(255,255,255,0.06);padding:8px;border-radius:10px;text-align:center;">
        <div style="font-size:0.8rem;opacity:0.8;">🎁 Dobijeni pokloni</div>
        <div style="font-size:1.15rem;font-weight:800;color:#00f0ff;">${extra.giftsReceived}</div>
      </div>
      <div style="background:rgba(255,255,255,0.06);padding:8px;border-radius:10px;text-align:center;">
        <div style="font-size:0.8rem;opacity:0.8;">⭐ Poeni ranga</div>
        <div style="font-size:1.15rem;font-weight:800;color:#ffd700;">${target.points === undefined ? 0 : target.points}</div>
      </div>
      <div style="background:rgba(255,255,255,0.06);padding:8px;border-radius:10px;text-align:center;">
        <div style="font-size:0.8rem;opacity:0.8;">🪙 Novčići</div>
        <div style="font-size:1.15rem;font-weight:800;color:#00e676;">${target.coins === undefined ? 0 : target.coins}</div>
      </div>
    </div>
  `;

  const actions = document.getElementById("profActions");
  actions.innerHTML = "";

  if (isMe) {
    // === VIP 8+ DUGME: KO MI GLEDA PROFIL (rankId >= 12 pokriva VIP 8, VIP 9, VIP 10, MODERATOR i BOSS) ===
    if ((currentUser.rankId || 1) >= 12) {
      const viewsBtn = document.createElement("button");
      viewsBtn.type = "button";
      viewsBtn.className = "btn-neon-cyan full-width";
      viewsBtn.style.marginBottom = "10px";
      viewsBtn.style.background = "linear-gradient(135deg, #ffd700, #ff8c00)";
      viewsBtn.style.color = "#000";
      viewsBtn.style.fontWeight = "800";
      viewsBtn.style.border = "none";
      viewsBtn.textContent = "👁️ Ko mi gleda profil (VIP 8+)";

      const viewsContainer = document.createElement("div");
      viewsContainer.style.display = "none";
      viewsContainer.style.background = "rgba(0,0,0,0.45)";
      viewsContainer.style.border = "1px solid rgba(255,215,0,0.4)";
      viewsContainer.style.borderRadius = "10px";
      viewsContainer.style.padding = "10px";
      viewsContainer.style.marginBottom = "12px";
      viewsContainer.style.maxHeight = "190px";
      viewsContainer.style.overflowY = "auto";

      viewsBtn.onclick = async function() {
        if (viewsContainer.style.display === "block") {
          viewsContainer.style.display = "none";
          return;
        }
        viewsContainer.style.display = "block";
        viewsContainer.innerHTML = '<div style="text-align:center;font-size:0.85rem;color:#ffd700;">Učitavanje posetilaca...</div>';

        if (typeof DB_URL !== "undefined" && myDbKey) {
          try {
            const vRes = await fetch(DB_URL + "/players/" + myDbKey + "/profileViews.json");
            const vData = await vRes.json();
            if (!vData) {
              viewsContainer.innerHTML = '<div style="text-align:center;font-size:0.85rem;opacity:0.8;">Još niko nije gledao tvoj profil.</div>';
              return;
            }
            const visitorsList = Object.values(vData).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
                        let listHtml = '<div style="font-size:0.8rem;font-weight:700;color:#ffd700;margin-bottom:6px;">Poslednji posetioci (' + visitorsList.length + '):</div>';
            for (let i = 0; i < visitorsList.length; i++) {
              const v = visitorsList[i];
              const vRank = typeof getRankLabel === "function" ? getRankLabel(v.rankId || 1, v.gender || "M") : "";
              const vBadge = typeof getRankBadgeSVG === "function" ? getRankBadgeSVG(v.rankId || 1) : "";

                              const vPic = v.photoUrl
                ? '<img src="' + v.photoUrl + '" style="width:28px;height:28px;border-radius:50%;object-fit:cover;margin-right:8px;">'
                : '<div style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;font-size:0.9rem;margin-right:8px;">👤</div>';

              listHtml += '<div style="display:flex;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid rgba(255,255,255,0.08);">' +
                '<div style="display:flex;align-items:center;">' +
                  vPic +
                  '<div>' +
                    '<div style="font-size:0.85rem;font-weight:700;color:#fff;">' + vBadge + ' ' + v.name + '</div>' +
                    '<div style="font-size:0.72rem;color:#00f0ff;">' + vRank + '</div>' +
                  '</div>' +
                '</div>' +
                '<div style="font-size:0.72rem;opacity:0.75;">' + formatVisitTime(v.timestamp) + '</div>' +
              '</div>';
            }
            viewsContainer.innerHTML = listHtml;
          } catch (err) {
            viewsContainer.innerHTML = '<div style="text-align:center;font-size:0.85rem;color:#ff4d4d;">Greška pri učitavanju liste.</div>';
          }
        }
      };

      actions.appendChild(viewsBtn);
      actions.appendChild(viewsContainer);
    }

    // Upload slike iz galerije
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.style.display = "none";

    const uploadBtn = document.createElement("button");
    uploadBtn.type = "button";
    uploadBtn.className = "btn-neon-pink full-width";
    uploadBtn.textContent = "📷 Promeni sliku iz galerije";
    uploadBtn.onclick = function() { fileInput.click(); };

      fileInput.onchange = function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const saveFinalImage = async (finalDataUrl) => {
      try { localStorage.setItem("nkc_my_saved_photo", finalDataUrl); } catch (e) {}

      currentUser.photoUrl = finalDataUrl;
      if (currentUser.storageKey) {
        try {
          localStorage.setItem("nkc_custom_pic_" + currentUser.storageKey, finalDataUrl);
        } catch (err) {}
      }
      // Odmah osvezi sliku u sobi i cetu bez cekanja
      if (typeof renderTableSeats === "function") renderTableSeats();
      openPlayerProfile(currentUser);

      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        try {
          await fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
            method: "PUT",
            body: JSON.stringify(finalDataUrl)
          });
        } catch (err) {}
      }
    };

    const reader = new FileReader();
    reader.onload = function(ev) {
      // Ako je pokretni GIF, ne diraj ga kroz canvas da ostane animiran!
      if (file.type === "image/gif") {
        saveFinalImage(ev.target.result);
        return;
      }

      // Za sve ostale slike (bilo koje rezolucije), iseci na sredinu kao Facebook
      const img = new Image();
      img.onload = function() {
        const canvas = document.createElement("canvas");
        const size = 200;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        saveFinalImage(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };


    actions.appendChild(fileInput);
    actions.appendChild(uploadBtn);

        // Uređivanje statusa, klana i pola
    const editBox = document.createElement("div");
    editBox.style.marginTop = "12px";
    const clansOptions = (typeof INITIAL_CLANS !== "undefined" ? INITIAL_CLANS : [])
      .map(c => `<option value="${c.tag}" ${c.tag === extra.clan ? "selected" : ""}>[${c.tag}] ${c.name}</option>`)
      .join("");

    const currentGender = target.gender || "M";

    editBox.innerHTML = `
      <label style="font-size:0.82rem;display:block;margin-bottom:4px;opacity:0.9;">✍️ Tvoj status (bio):</label>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <input type="text" id="profBioInput" maxlength="60" value="${extra.bio.replace(/"/g, "&quot;")}" style="flex:1;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:rgba(0,0,0,0.4);color:#fff;">
        <button type="button" id="btnSaveBio" class="btn-neon-cyan">Sačuvaj</button>
      </div>
      <label style="font-size:0.82rem;display:block;margin-bottom:4px;opacity:0.9;">🛡️ Izaberi klan:</label>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <select id="profClanSelect" style="flex:1;padding:8px;border-radius:8px;background:#1a0b2e;color:#fff;border:1px solid rgba(255,255,255,0.2);">
          ${clansOptions}
        </select>
        <button type="button" id="btnSaveClan" class="btn-neon-purple">Promeni</button>
      </div>
      <label style="font-size:0.82rem;display:block;margin-bottom:4px;opacity:0.9;">⚧️ Izaberi pol:</label>
      <div style="display:flex;gap:6px;">
        <select id="profGenderSelect" style="flex:1;padding:8px;border-radius:8px;background:#1a0b2e;color:#fff;border:1px solid rgba(255,255,255,0.2);">
          <option value="M" ${currentGender === "M" ? "selected" : ""}>Muško ♂️</option>
          <option value="F" ${currentGender === "F" ? "selected" : ""}>Žensko ♀️</option>
        </select>
        <button type="button" id="btnSaveGender" class="btn-neon-pink">Promeni</button>
      </div>
    `;
    actions.appendChild(editBox);

    document.getElementById("btnSaveBio").onclick = async function() {
      const newBio = document.getElementById("profBioInput").value.trim();
      currentUser.bio = newBio;
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        await fetch(DB_URL + "/players/" + myDbKey + "/bio.json", {
          method: "PUT",
          body: JSON.stringify(newBio)
        }).catch(() => {});
      }
      alert("✅ Status je sačuvan!");
      openPlayerProfile(currentUser);
    };

    document.getElementById("btnSaveClan").onclick = async function() {
      const newClan = document.getElementById("profClanSelect").value;
      currentUser.clan = newClan;
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        await fetch(DB_URL + "/players/" + myDbKey + "/clan.json", {
          method: "PUT",
          body: JSON.stringify(newClan)
        }).catch(() => {});
      }
      alert("✅ Promenio si klan u [" + newClan + "]!");
      openPlayerProfile(currentUser);
    };

    document.getElementById("btnSaveGender").onclick = async function() {
      const newGender = document.getElementById("profGenderSelect").value;
      currentUser.gender = newGender;
      if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
        await fetch(DB_URL + "/players/" + myDbKey + "/gender.json", {
          method: "PUT",
          body: JSON.stringify(newGender)
        }).catch(() => {});
      }
      if (typeof renderTableSeats === "function") renderTableSeats();
      alert("✅ Pol je promenjen u " + (newGender === "F" ? "Žensko ♀️" : "Muško ♂️") + "!");
      openPlayerProfile(currentUser);
    };
    // === VIP 6+ BOJA TEKSTA U ČETU (BOJE RANGOVA + ZLATNA SAMO ZA BOSS-A) ===
    const uNameBoss = (currentUser.name || "").trim().toLowerCase();
    const isBossAccount = (Number(currentUser.rankId) === 99) || currentUser.isBoss || currentUser.role === "boss" || uNameBoss === "boss" || uNameBoss === "duki";
    const canPickChatColor = (Number(currentUser.rankId) >= 10) || isBossAccount;

    if (canPickChatColor) {
      const VIP_CHAT_COLORS = [
        { name: "Podrazumevana (Crna)", hex: "" },
        { name: "💚 Smaragdno zelena (VIP 6)", hex: "#00897b" },
        { name: "💙 Sajber plava (VIP 7)", hex: "#0066ff" },
        { name: "💜 Kraljevsko ljubičasta (VIP 8)", hex: "#7b1fa2" },
        { name: "💖 Neonsko pink (VIP 9)", hex: "#d81b60" },
        { name: "❤️ Vatreno crvena (VIP 10)", hex: "#d50000" },
        { name: "🩵 Duboko tirkizna (Moderator)", hex: "#00838f" }
      ];

      if (isBossAccount) {
        VIP_CHAT_COLORS.unshift({ name: "👑 Kraljevsko zlatna (Samo BOSS)", hex: "#d4a017" });
      }

      const curColor = isBossAccount && !currentUser.chatColor ? "#d4a017" : (currentUser.chatColor || "");
      const colorOptions = VIP_CHAT_COLORS
        .map(c => `<option value="${c.hex}" ${c.hex === curColor ? "selected" : ""}>${c.name}</option>`)
        .join("");

      const colorBox = document.createElement("div");
      colorBox.style.marginTop = "10px";
      colorBox.innerHTML = `
        <label style="font-size:0.82rem;display:block;margin-bottom:4px;color:#ffd700;font-weight:700;">🎨 Boja teksta u četu (VIP 6+):</label>
        <div style="display:flex;gap:6px;">
          <select id="profChatColorSelect" style="flex:1;padding:8px;border-radius:8px;background:#1a0b2e;color:#fff;border:1px solid rgba(255,215,0,0.4);">
            ${colorOptions}
          </select>
          <button type="button" id="btnSaveChatColor" class="btn-neon-cyan">Sačuvaj</button>
        </div>
      `;
      actions.appendChild(colorBox);

      document.getElementById("btnSaveChatColor").onclick = async function() {
        const chosenColor = document.getElementById("profChatColorSelect").value;
        currentUser.chatColor = chosenColor;
        if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
          await fetch(DB_URL + "/players/" + myDbKey + "/chatColor.json", {
            method: "PUT",
            body: JSON.stringify(chosenColor)
          }).catch(() => {});
        }
        alert("✅ Boja teksta u četu je sačuvana!");
        openPlayerProfile(currentUser);
      };
    }

  } else {
    const dmBtn = document.createElement("button");
    dmBtn.type = "button";
    dmBtn.className = "btn-neon-cyan full-width";
    dmBtn.textContent = "💬 Pošalji privatnu poruku (DM)";
    dmBtn.onclick = function() {
      document.getElementById("profileModal").classList.remove("active");
      openPrivateChat(target);
    };
    actions.appendChild(dmBtn);
      
    

    const friendBtn = document.createElement("button");
    friendBtn.type = "button";
    friendBtn.className = "btn-neon-pink full-width";
    friendBtn.style.marginTop = "8px";
    friendBtn.textContent = "➕ Dodaj prijatelja";
    friendBtn.onclick = function() {
      if (typeof sendFriendRequest === "function") {
        sendFriendRequest(target)
      }
    };
    actions.appendChild(friendBtn);

    const giftFromProfBtn = document.createElement("button");
    giftFromProfBtn.type = "button";
    giftFromProfBtn.className = "btn-neon-pink full-width";
    giftFromProfBtn.style.marginTop = "8px";
    giftFromProfBtn.textContent = "🎁 Pošalji poklon ovom igraču";
    giftFromProfBtn.onclick = function() {
      document.getElementById("profileModal").classList.remove("active");
      selectedTargetPlayer = target;
      const actionBar = document.getElementById("actionBar");
      actionBar.classList.remove("hidden");
      actionBar.style.display = "block";
      document.getElementById("actionPrompt").innerHTML = "Izabran igrač: <strong>" + target.name + "</strong>";
      document.getElementById("btnKiss").style.display = (currentUser.gender === target.gender) ? "none" : "inline-block";
      if (typeof document.getElementById("btnOpenGiftMenu").onclick === "function") {
        document.getElementById("btnOpenGiftMenu").onclick();
      }
    };
    actions.appendChild(giftFromProfBtn);
  }

    const pm = document.getElementById("profileModal");
  if (pm) {
    pm.classList.remove("hidden");
    pm.style.setProperty("display", "flex", "important");
    pm.style.setProperty("opacity", "1", "important");
    pm.style.setProperty("visibility", "visible", "important");
    pm.style.setProperty("pointer-events", "auto", "important");
    pm.style.setProperty("z-index", "999999", "important");
  }


};
// === 4. OBAVEŠTENJE UŽIVO KADA NEKO OTVORI TVOJ PROFIL (VIP 8+) ===
(function startLiveProfileViewWatcher() {
  let lastNotifiedTimestamp = Date.now();
  let isFirstCheck = true;

    // Jače dvostruko VIP zvonce obaveštenja
  function playViewAlertSound() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();

      const notes = [880, 1174.66]; // Dva jasna tona (A5 -> D6)
      notes.forEach(function(freq, index) {
        const startTime = ctx.currentTime + index * 0.14;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "triangle"; // Puniji i prodorniji zvuk od "sine"
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.45, startTime); // Puno jači volumen
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.35);
      });
    } catch (e) {}
  }


  // Prikaz zlatnog neonskog obaveštenja na vrhu ekrana
  function showProfileViewToast(visitor) {
    let oldToast = document.getElementById("liveProfileViewToast");
    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");
    toast.id = "liveProfileViewToast";
    toast.style.cssText = [
      "position:fixed",
      "top:68px",
      "left:50%",
      "transform:translateX(-50%)",
      "z-index:99999",
      "background:linear-gradient(135deg, #1a0b2e, #2d124d)",
      "border:2px solid #ffd700",
      "box-shadow:0 0 20px rgba(255,215,0,0.65)",
      "color:#fff",
      "padding:10px 18px",
      "border-radius:30px",
      "font-size:0.9rem",
      "font-weight:700",
      "display:flex",
      "align-items:center",
      "gap:8px",
      "cursor:pointer",
      "animation:fadeInDown 0.3s ease"
    ].join(";");

    const vRank = typeof getRankLabel === "function" ? getRankLabel(visitor.rankId || 1, visitor.gender || "M") : "";
    toast.innerHTML = `<span>👁️</span><span><strong style="color:#ffd700;">${visitor.name}</strong> (${vRank}) upravo gleda tvoj profil!</span>`;

    toast.onclick = function() {
      toast.remove();
      if (typeof currentUser !== "undefined" && currentUser) {
        openPlayerProfile(currentUser);
      }
    };

    document.body.appendChild(toast);
    playViewAlertSound();

    setTimeout(function() {
      if (toast && toast.parentNode) toast.remove();
    }, 5000);
  }

  setInterval(async function() {
    if (typeof currentUser === "undefined" || !currentUser) return;
    if (typeof DB_URL === "undefined" || typeof myDbKey === "undefined" || !myDbKey) return;

    // Važi za VIP 8+ (rankId >= 12), Moderatora i BOSS-a
    const uName = (currentUser.name || "").trim().toLowerCase();
    const isEligible = (Number(currentUser.rankId) >= 12) || currentUser.isBoss || currentUser.role === "boss" || uName === "boss" || uName === "duki";
    if (!isEligible) return;

    try {
      const res = await fetch(DB_URL + "/players/" + myDbKey + "/profileViews.json");
      const data = await res.json();
      if (!data) {
        isFirstCheck = false;
        return;
      }

      const views = Object.values(data);
      let newest = null;
      for (let i = 0; i < views.length; i++) {
        if (!newest || (views[i].timestamp || 0) > (newest.timestamp || 0)) {
          newest = views[i];
        }
      }

      if (newest && newest.timestamp) {
        if (isFirstCheck) {
          // Pri prvom učitavanju samo zapamtimo poslednje vreme da ne zvoni za stare posete
          lastNotifiedTimestamp = Math.max(lastNotifiedTimestamp, newest.timestamp);
          isFirstCheck = false;
        } else if (newest.timestamp > lastNotifiedTimestamp) {
          lastNotifiedTimestamp = newest.timestamp;
          showProfileViewToast(newest);
        }
      }
    } catch (e) {}
  }, 4000);
})();

