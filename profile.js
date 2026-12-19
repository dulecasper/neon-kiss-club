window.addEventListener("load", function() {
  setTimeout(function() {
    if (currentUser && currentUser.storageKey) {
      const pic = localStorage.getItem("nkc_custom_pic_" + currentUser.storageKey);
      if (pic) {
        currentUser.photoUrl = pic;
        if (typeof renderTableSeats === "function") renderTableSeats();
        if (typeof myDbKey !== "undefined" && myDbKey) {
          fetch(DB_URL + "/players/" + myDbKey + "/photoUrl.json", {
            method: "PUT",
            body: JSON.stringify(pic)
          }).catch(function() {});
        }
      }
    }
  }, 800);
});

openPlayerProfile = function(p) {
  const isMe = (p.id === "me" || (typeof myDbKey !== "undefined" && myDbKey && p.id === myDbKey));
  const target = isMe ? currentUser : p;

  const badgeHtml = typeof getRankBadgeSVG === "function" ? getRankBadgeSVG(target.rankId) : "";
  document.getElementById("profName").innerHTML = badgeHtml + " " + target.name + " [" + target.clan + "]";

  let avatarPreview = "";
  if (target.photoUrl) {
    avatarPreview = '<img src="' + target.photoUrl + '" style="width:96px;height:96px;border-radius:50%;object-fit:cover;border:3px solid #ff2a85;display:block;margin:0 auto 12px;" />';
  } else {
    avatarPreview = '<div style="width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,0.08);border:3px solid #ff2a85;display:flex;align-items:center;justify-content:center;font-size:2.4rem;margin:0 auto 12px;">' + (target.avatar || "😎") + '</div>';
  }

  document.getElementById("profDetails").innerHTML =
    avatarPreview +
    "<p style='text-align:center;'><strong>Rang:</strong> " + getRankLabel(target.rankId, target.gender) + "</p>" +
    "<p style='text-align:center;'><strong>Poeni:</strong> " + (target.points === Infinity ? "∞" : Number(target.points).toLocaleString()) + " ⭐</p>" +
    "<p style='text-align:center;'><strong>Novčići:</strong> " + (target.coins === Infinity ? "∞" : Number(target.coins).toLocaleString()) + " 🪙</p>";

  const actions = document.getElementById("profActions");
  actions.innerHTML = "";

  if (isMe) {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.style.display = "none";

    const uploadBtn = document.createElement("button");
    uploadBtn.type = "button";
    uploadBtn.className = "btn-neon-pink full-width";
    uploadBtn.style.marginTop = "10px";
    uploadBtn.textContent = "📷 Ubaci sliku iz galerije";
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

          if (typeof myDbKey !== "undefined" && myDbKey) {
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
  } else {
    const dmBtn = document.createElement("button");
    dmBtn.type = "button";
    dmBtn.className = "btn-neon-cyan full-width";
    dmBtn.style.marginTop = "10px";
    dmBtn.textContent = "🔒 Pošalji privatnu poruku (DM)";
    dmBtn.onclick = function() {
      document.getElementById("profileModal").classList.remove("active");
      openPrivateChat(target);
    };
    actions.appendChild(dmBtn);
  }

  document.getElementById("profileModal").classList.add("active");
};

