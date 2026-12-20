// === STRANICA / MODAL SA SPISKOM SVIH ČLANOVA I SLIKAMA IZ FIREBASE-A ===
(function () {
  let cachedMembers = [];

  function initMembersPage() {
    // 1. Dodaj dugme "Članovi" u gornji meni
    const shopBtn = document.querySelector('[data-open="shopModal"], #btnOpenShop');
    const topBar = shopBtn ? shopBtn.parentElement : document.querySelector(".top-bar, header, .nav-actions");

    if (topBar && !document.getElementById("btnOpenMembers")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btnOpenMembers";
      btn.className = shopBtn ? shopBtn.className : "btn-nav";
      btn.innerHTML = "👥 Članovi";
      btn.onclick = openMembersModal;
      topBar.appendChild(btn);
    }

    // 2. Stilovi za kartice i slike članova
    if (!document.getElementById("membersStyles")) {
      const style = document.createElement("style");
      style.id = "membersStyles";
      style.textContent = `
        .members-search {
          width: 100%;
          padding: 10px 14px;
          margin-bottom: 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 42, 133, 0.5);
          background: rgba(15, 8, 28, 0.9);
          color: #fff;
          font-size: 0.95rem;
          outline: none;
        }
        .members-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 14px;
          max-height: 62vh;
          overflow-y: auto;
          padding: 4px;
        }
        .member-card {
          background: rgba(24, 12, 42, 0.9);
          border: 1px solid rgba(255, 42, 133, 0.45);
          border-radius: 14px;
          padding: 12px 8px;
          text-align: center;
          position: relative;
          transition: transform 0.2s ease, border-color 0.2s ease;
        }
        .member-card:hover {
          transform: translateY(-3px);
          border-color: #00f0ff;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.35);
        }
        .member-pic {
          width: 76px;
          height: 76px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #ff2a85;
          margin: 0 auto 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.2rem;
          background: #140924;
        }
        .member-online-dot {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: #00ff66;
          box-shadow: 0 0 8px #00ff66;
        }
        .member-name {
          font-weight: 800;
          font-size: 0.95rem;
          color: #fff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .member-rank {
          font-size: 0.78rem;
          color: #ff85bc;
          margin-top: 3px;
        }
        .member-stats {
          font-size: 0.8rem;
          color: #ffd700;
          margin-top: 5px;
          font-weight: 700;
        }
      `;
      document.head.appendChild(style);
    }

    // 3. Modalni prozor
    if (!document.getElementById("membersModal")) {
      const modal = document.createElement("div");
      modal.id = "membersModal";
      modal.className = "modal-overlay";
      modal.innerHTML = `
        <div class="modal-box wide-modal">
          <div class="modal-header">
            <h2>👥 Članovi Kluba (<span id="membersTotalCount">0</span>)</h2>
            <button type="button" class="close-modal" id="btnCloseMembers">✖</button>
          </div>
          <input type="text" id="memberSearchInput" class="members-search" placeholder="🔍 Pretraži člana po nadimku..." />
          <div id="membersGridList" class="members-grid"></div>
        </div>
      `;
      document.body.appendChild(modal);

      document.getElementById("btnCloseMembers").onclick = () => {
        modal.classList.remove("active");
        modal.style.display = "none";
      };

      document.getElementById("memberSearchInput").oninput = renderMembersGrid;
    }
  }

  async function openMembersModal() {
    const modal = document.getElementById("membersModal");
    const grid = document.getElementById("membersGridList");
    if (!modal) return;

    document.getElementById("memberSearchInput").value = "";
    modal.style.display = "flex";
    modal.classList.add("active");
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;">Učitavanje svih članova iz baze...</p>`;

    try {
      if (typeof DB_URL !== "undefined") {
        const res = await fetch(DB_URL + "/players.json");
        const data = await res.json();
        const list = [];

        if (data && typeof data === "object") {
          Object.keys(data).forEach((key) => {
            const p = data[key];
            if (p && p.name) {
              list.push({ id: key, ...p });
            }
          });
        }

        // Dodaj i trenutnog korisnika ako još nije u listi
        if (typeof currentUser !== "undefined" && currentUser) {
          const exists = list.some(x => x.name === currentUser.name);
          if (!exists) list.unshift(currentUser);
        }

        // Sortiraj po broju poena/zvezdica od najvećeg ka najmanjem
        list.sort((a, b) => (Number(b.points) || 0) - (Number(a.points) || 0));
        cachedMembers = list;
      } else if (typeof players !== "undefined") {
        cachedMembers = [...players];
      }
    } catch (e) {
      console.error("Greška pri učitavanju članova:", e);
    }

    renderMembersGrid();
  }

  function renderMembersGrid() {
    const grid = document.getElementById("membersGridList");
    const countEl = document.getElementById("membersTotalCount");
    const query = (document.getElementById("memberSearchInput")?.value || "").toLowerCase();

    const filtered = cachedMembers.filter(m => (m.name || "").toLowerCase().includes(query));
    if (countEl) countEl.textContent = cachedMembers.length;

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;opacity:0.7;">Nema pronađenih članova.</p>`;
      return;
    }

    const now = Date.now();

    grid.innerHTML = filtered.map(m => {
      const name = m.name || "Član";
      const avatarVal = m.photo || m.avatar || m.picture || m.img || "";
      const isImg = typeof avatarVal === "string" && (avatarVal.startsWith("http") || avatarVal.startsWith("data:image"));
      const avatarHtml = isImg
        ? `<img src="${avatarVal}" alt="${name}" class="member-pic" />`
        : `<div class="member-pic">${avatarVal || "💋"}</div>`;

      const rankId = m.rankId || m.rank || 1;
      const rankText = typeof getRankLabel === "function" ? getRankLabel(rankId, m.gender || "M") : `Rang ${rankId}`;
      const isOnline = m.lastSeen && (now - Number(m.lastSeen) < 120000);

      return `
        <div class="member-card">
          ${isOnline ? `<span class="member-online-dot" title="Trenutno u klubu"></span>` : ""}
          ${avatarHtml}
          <div class="member-name">${name}</div>
          <div class="member-rank">${rankText}</div>
          <div class="member-stats">⭐ ${m.points || 0} • 🎁 ${m.giftsReceived || 0}</div>
        </div>
      `;
    }).join("");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMembersPage);
  } else {
    initMembersPage();
  }
})();
