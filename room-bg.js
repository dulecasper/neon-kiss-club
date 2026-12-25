(function () {
  let currentAppliedBg = "";

  function canChangeRoomBg() {
    if (typeof currentUser === "undefined" || !currentUser) return false;
    return Number(currentUser.rankId || 1) >= 9;
  }

    function injectRoomBgButton() {
    if (!canChangeRoomBg()) return;
    if (document.getElementById("btnRoomBgVip")) return;

    const arena = document.querySelector(".table-arena");
    if (!arena) return;

    if (getComputedStyle(arena).position === "static") {
      arena.style.position = "relative";
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnRoomBgVip";
    btn.className = "btn-neon-pink";
    btn.textContent = "🖼️ Pozadina";
    btn.style.cssText = "position:absolute; top:38px; right:10px; z-index:40; padding:5px 10px; font-size:0.78rem; border-radius:10px;";
    btn.onclick = openRoomBgModal;
    arena.appendChild(btn);
  }


  function openRoomBgModal() {
    let modal = document.getElementById("roomBgModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "roomBgModal";
      modal.className = "modal-overlay";
      modal.innerHTML =
        '<div class="modal-box" style="max-width:420px; text-align:center;">' +
          '<div class="modal-header">' +
            '<h2>🖼️ Pozadina glavne sobe (VIP 5+)</h2>' +
            '<button type="button" class="close-modal" id="btnCloseRoomBg">✖</button>' +
          '</div>' +
          '<p style="font-size:0.88rem; color:#cbd5e1; margin-bottom:12px;">Izaberi sliku iz galerije ili nalepi link. Svi igrači u sobi će je odmah videti.</p>' +
          '<label style="display:block; width:100%; padding:11px; background:linear-gradient(90deg,#ff2a85,#9333ea); color:#fff; border-radius:10px; font-weight:bold; cursor:pointer; margin-bottom:10px; box-sizing:border-box;">' +
            '📁 Izaberi sliku sa telefona / računara' +
            '<input type="file" id="roomBgFileInput" accept="image/*" style="display:none;" />' +
          '</label>' +
          '<div style="display:flex; gap:6px; margin-bottom:12px;">' +
            '<input type="text" id="roomBgUrlInput" placeholder="Ili nalepi https:// link slike..." style="flex:1; padding:9px 12px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />' +
            '<button type="button" id="btnSaveRoomBgUrl" class="btn-neon-cyan">Postavi</button>' +
          '</div>' +
          '<button type="button" id="btnResetRoomBg" class="btn-neon-pink" style="width:100%; opacity:0.85;">🔄 Vrati podrazumevanu pozadinu</button>' +
        '</div>';
      document.body.appendChild(modal);

      document.getElementById("btnCloseRoomBg").onclick = function () {
        modal.classList.remove("active");
        modal.style.display = "none";
      };

      document.getElementById("btnSaveRoomBgUrl").onclick = function () {
        const url = document.getElementById("roomBgUrlInput").value.trim();
        if (!url) return;
        saveRoomBgToFirebase(url);
        modal.classList.remove("active");
        modal.style.display = "none";
      };

      document.getElementById("btnResetRoomBg").onclick = function () {
        saveRoomBgToFirebase("");
        modal.classList.remove("active");
        modal.style.display = "none";
      };

      document.getElementById("roomBgFileInput").onchange = function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressAndUploadBg(file);
        modal.classList.remove("active");
        modal.style.display = "none";
      };
    }

    modal.style.display = "flex";
    modal.classList.add("active");
  }

  function compressAndUploadBg(file) {
    const reader = new FileReader();
    reader.onload = function (ev) {
      const img = new Image();
      img.onload = function () {
        const maxW = 1080;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.72);
        saveRoomBgToFirebase(compressedDataUrl);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  async function saveRoomBgToFirebase(bgValue) {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    if (!canChangeRoomBg()) return;

    const payload = {
      image: bgValue,
      changedBy: currentUser.name || "VIP",
      updatedAt: Date.now()
    };

    try {
      const res = await fetch(DB_URL + "/members/_room_bg.json", {
        method: "PUT",
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        alert("Firebase pravila blokiraju upis pozadine (greška " + res.status + ").");
        return;
      }
      applyRoomBg(bgValue);
    } catch (e) {
      alert("Greška pri čuvanju pozadine.");
    }
  }

    function applyRoomBg(bgValue) {
    if (bgValue === currentAppliedBg) return;
    currentAppliedBg = bgValue;

    let styleTag = document.getElementById("vipCustomRoomBgStyle");
    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "vipCustomRoomBgStyle";
      document.head.appendChild(styleTag);
    }

    if (!bgValue) {
      styleTag.textContent = "";
      return;
    }

    styleTag.textContent =
      '.table-arena, .club-layout {' +
        'background-image: linear-gradient(rgba(10, 5, 24, 0.35), rgba(10, 5, 24, 0.45)), url("' + bgValue + '") !important;' +
        'background-size: cover !important;' +
        'background-position: center !important;' +
        'background-repeat: no-repeat !important;' +
      '}';
  }


  async function pollRoomBg() {
    injectRoomBgButton();
    if (typeof DB_URL === "undefined" || !DB_URL) return;

    try {
      const res = await fetch(DB_URL + "/members/_room_bg.json");
      const data = await res.json();
      if (data && typeof data.image === "string") {
        applyRoomBg(data.image);
      }
    } catch (e) {}
  }

  setInterval(pollRoomBg, 3000);
})();
