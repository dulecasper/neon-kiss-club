// === PRAVI PROFIL ZA IGRAČE (DUGME U MENIJU, STATISTIKA, STATUS, KLAN I SLIKA) ===

// 1. Dodaj dugme "👤 Moj Profil" u gornju traku
(function addMyProfileHeaderBtn() {
  const controls = document.querySelector(".top-controls");
  if (!controls || document.getElementById("btnMyProfile")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "btnMyProfile";
  btn.className = "btn-neon-pink";
      btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Moj Profil';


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

// 3. Kompletan prikaz profila (za tebe i za druge igrače)
openPlayerProfile = async function(p) {
  const isMe = (p.id === "me" || (typeof myDbKey !== "undefined" && myDbKey && p.id === myDbKey));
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
        if (dbData.photoUrl !== undefined && dbData.photoUrl !== "") extra.photoUrl = dbData.photoUrl;
      }
    } catch (e) {}
  }

  if (isMe) {
    currentUser.clan = extra.clan;
    currentUser.bio = extra.bio;
  }

  const badgeHtml = typeof getRankBadgeSVG === "function" ? getRankBadgeSVG(target.rankId) : "";
  const clanObj = (typeof INITIAL_CLANS !== "undefined" ? INITIAL_CLANS : []).find(c => c.tag === extra.clan);
  const clanFullName = clanObj ? `[${clanObj.tag}] ${clanObj.name}` : `[${extra.clan}]`;

  document.getElementById("profName").innerHTML = `${badgeHtml} ${target.name}`;

  const avatarHtml = extra.photoUrl
    ? `<img src="${extra.photoUrl}" style="width:104px;height:104px;border-radius:50%;object-fit:cover;border:4px solid #ff2a85;box-shadow:0 0 18px #ff2a85;display:block;margin:0 auto;" />`
    : `<div style="width:104px;height:104px;border-radius:50%;background:rgba(255,255,255,0.1);border:4px solid #ff2a85;box-shadow:0 0 18px #ff2a85;display:flex;align-items:center;justify-content:center;font-size:2.8rem;margin:0 auto;">${target.avatar || "😎"}</div>`;

  document.getElementById("profDetails").innerHTML = `
    <div style="background:linear-gradient(135deg, rgba(255,42,133,0.22), rgba(0,240,255,0.18));border:1px solid rgba(255,255,255,0.15);border-radius:14px;padding:14px;margin-bottom:12px;text-align:center;">
      ${avatarHtml}
      <div style="margin-top:10px;font-size:1.05rem;font-weight:800;color:#fff;">
        ${getRankLabel(target.rankId, target.gender)}
      </div>
      <div style="margin-top:4px;font-size:0.85rem;color:#00f0ff;font-weight:700;">
        🛡️ Klan: ${clanFullName} • ${target.gender === "F" ? "Žensko ♀️" : "Muško ♂️"}
      </div>
      <div style="margin-top:8px;padding:6px 10px;background:rgba(0,0,0,0.35);border-radius:8px;font-style:italic;color:#ffd1e8;font-size:0.9rem;">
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
        <div style="font-size:1.15rem;font-weight:800;color:#ffd700;">${target.points === Infinity ? "∞" : Number(target.points).toLocaleString()}</div>
      </div>
      <div style="background:rgba(255,255,255,0.06);padding:8px;border-radius:10px;text-align:center;">
        <div style="font-size:0.8rem;opacity:0.8;">🪙 Novčići</div>
        <div style="font-size:1.15rem;font-weight:800;color:#00e676;">${target.coins === Infinity ? "∞" : Number(target.coins).toLocaleString()}</div>
      </div>
    </div>
  `;

  const actions = document.getElementById("profActions");
  actions.innerHTML = "";

  if (isMe) {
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
      const reader = new FileReader();
      reader.onload = function(ev) {
        const img = new Image();
        img.onload = async function() {
          const canvas = document.createElement("canvas");
          const size = 180;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

          const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.8);
          currentUser.photoUrl = compressedDataUrl;

          if (currentUser.storageKey) {
            localStorage.setItem("nkc_custom_pic_" + currentUser.storageKey, compressedDataUrl);
          }

          renderTableSeats();
          openPlayerProfile(currentUser);

          if (typeof DB_URL !== "undefined" && typeof myDbKey !== "undefined" && myDbKey) {
            try {
              await fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
                method: "PUT",
                body: JSON.stringify(compressedDataUrl)
              });
            } catch (err) {}
          }
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };

    actions.appendChild(fileInput);
    actions.appendChild(uploadBtn);

    // Uređivanje statusa i klana
    const editBox = document.createElement("div");
    editBox.style.marginTop = "12px";
    editBox.innerHTML = `
      <label style="font-size:0.82rem;display:block;margin-bottom:4px;opacity:0.9;">✏️ Tvoj status / opis:</label>
      <div style="display:flex;gap:6px;margin-bottom:10px;">
        <input type="text" id="profBioInput" maxlength="60" value="${extra.bio.replace(/"/g, '&quot;')}" placeholder="Napiši svoj status..." style="flex:1;padding:8px;border-radius:8px;border:1px solid #ff2a85;background:#1a0b2e;color:#fff;" />
        <button type="button" id="btnSaveBio" class="btn-neon-cyan">Sačuvaj</button>
      </div>
      <label style="font-size:0.82rem;display:block;margin-bottom:4px;opacity:0.9;">🛡️ Izaberi svoj klan:</label>
      <div style="display:flex;gap:6px;">
        <select id="profClanSelect" style="flex:1;padding:8px;border-radius:8px;background:#1a0b2e;color:#fff;border:1px solid #00f0ff;">
          ${(typeof INITIAL_CLANS !== "undefined" ? INITIAL_CLANS : []).map(c => `<option value="${c.tag}" ${c.tag === extra.clan ? "selected" : ""}>[${c.tag}] ${c.name}</option>`).join("")}
        </select>
        <button type="button" id="btnSaveClan" class="btn-neon-purple">Promeni</button>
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
  } else {
    const dmBtn = document.createElement("button");
    dmBtn.type = "button";
    dmBtn.className = "btn-neon-cyan full-width";
    dmBtn.textContent = "🔒 Pošalji privatnu poruku (DM)";
    dmBtn.onclick = function() {
      document.getElementById("profileModal").classList.remove("active");
      openPrivateChat(target);
    };
    actions.appendChild(dmBtn);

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

  document.getElementById("profileModal").classList.add("active");
};
