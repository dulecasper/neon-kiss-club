// === STRANICA / MODAL SA TRAJNIM SPISKOM SVIH ČLANOVA I SLIKAMA ===
(function () {
  let cachedMembers = [];

  function makeSafeKey(name) {
    return String(name || "")
      .trim()
      .toLowerCase()
      .replace(/[.#$\[\]\/]/g, "_");
  }

  // Automatski sačuvaj trenutnog člana trajno u /members/ bazu
  async function syncCurrentUserToMembers() {
    if (typeof DB_URL === "undefined" || !DB_URL) return;
    if (typeof currentUser === "undefined" || !currentUser || !currentUser.name) return;

    const key = makeSafeKey(currentUser.name);
    if (!key) return;

    const payload = {
      name: currentUser.name,
      gender: currentUser.gender || "M",
      rankId: currentUser.rankId || 1,
      points: Number(currentUser.points) || 0,
      giftsReceived: Number(currentUser.giftsReceived) || 0,
      kissesReceived: Number(currentUser.kissesReceived) || 0,
      clan: currentUser.clan || "",
      bio: currentUser.bio || "",
      photoUrl: currentUser.photoUrl || "",
      lastSeen: Date.now()
    };

    try {
      await fetch(`${DB_URL}/members/${key}.json`, {
        method: "PATCH",
        body: JSON.stringify(payload)
      });
    } catch (e) {}
  }

  function initMembersPage() {
    const controls = document.querySelector(".top-controls");
    if (controls && !document.getElementById("btnOpenMembers")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btnOpenMembers";
      btn.className = "btn-neon-pink";
      btn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;margin-right:4px;"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> Članovi';

      btn.onclick = openMembersModal;
      controls.appendChild(btn);
    }

    if (!document.getElementById("membersStyles")) {
      const style = document.createElement("style");
      style.id = "membersStyles";
      style.textContent = `
      
        header {
          flex-wrap: wrap !important;
          justify-content: space-between !important;
          gap: 6px !important;
        }
        .top-controls {
          flex-wrap: wrap !important;
          gap: 6px !important;
          max-width: 100% !important;
        }
        .top-controls button, .top-controls .btn-neon-pink {
          padding: 6px 10px !important;
          font-size: 0.82rem !important;
        }
        .league-timer, [id*="timer"], [id*="Timer"] {
          font-variant-numeric: tabular-nums !important;
          display: inline-block !important;
          min-width: 72px !important;
          text-align: center !important;
        }
        header, .top-bar, .top-controls, header * {
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          animation: none !important;
          transition: none !important;
          transform: translateZ(0);
        }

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
          cursor: pointer;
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

    // Periodično čuvanje trenutnog korisnika (slika, poeni, rang) u trajnu listu članova
    setTimeout(syncCurrentUserToMembers, 2500);
    setInterval(syncCurrentUserToMembers, 20000);
  }

  async function openMembersModal() {
    const modal = document.getElementById("membersModal");
    const grid = document.getElementById("membersGridList");
    if (!modal) return;

    document.getElementById("memberSearchInput").value = "";
    modal.style.display = "flex";
    modal.classList.add("active");
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;">Učitavanje članova iz baze...</p>`;

    await syncCurrentUserToMembers();

    const mapByName = new Map();

    if (typeof DB_URL !== "undefined" && DB_URL) {
      // Učitaj trajnu arhivu članova (/members.json) i trenutno aktivne (/players.json)
      const endpoints = ["/members.json", "/players.json"];
      for (const ep of endpoints) {
        try {
          const res = await fetch(DB_URL + ep);
          if (!res.ok) continue;
          const data = await res.json();
          if (data && typeof data === "object") {
            Object.keys(data).forEach((key) => {
              const p = data[key];
              if (p && p.name) {
                const norm = makeSafeKey(p.name);
                const prev = mapByName.get(norm) || {};
                mapByName.set(norm, { id: key, ...prev, ...p });
              }
            });
          }
        } catch (e) {}
      }
    }

    if (typeof players !== "undefined" && Array.isArray(players)) {
      players.forEach((p) => {
        if (p && p.name) {
          const norm = makeSafeKey(p.name);
          const prev = mapByName.get(norm) || {};
          mapByName.set(norm, { ...prev, ...p });
        }
      });
    }

    if (typeof currentUser !== "undefined" && currentUser && currentUser.name) {
      const norm = makeSafeKey(currentUser.name);
      const prev = mapByName.get(norm) || {};
      mapByName.set(norm, { ...prev, ...currentUser });
    }

    const list = Array.from(mapByName.values());
    list.sort((a, b) => (Number(b.points) || 0) - (Number(a.points) || 0));
    cachedMembers = list;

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

    grid.innerHTML = filtered.map((m, idx) => {
      const name = m.name || "Član";
      const avatarVal = m.photoUrl || m.photo || m.avatar || "";
      const isImg = typeof avatarVal === "string" && (avatarVal.startsWith("http") || avatarVal.startsWith("data:image"));
      const avatarHtml = isImg
        ? `<img src="${avatarVal}" alt="${name}" class="member-pic" />`
        : `<div class="member-pic">${avatarVal || "💋"}</div>`;

      const rankId = m.rankId || m.rank || 1;
      const rankText = typeof getRankLabel === "function" ? getRankLabel(rankId, m.gender || "M") : `Rang ${rankId}`;
      const isOnline = m.lastSeen && (now - Number(m.lastSeen) < 180000);

      return `
        <div class="member-card" data-idx="${idx}">
          ${isOnline ? `<span class="member-online-dot" title="Trenutno u klubu"></span>` : ""}
          ${avatarHtml}
          <div class="member-name">${name}</div>
          <div class="member-rank">${rankText}</div>
          <div class="member-stats">⭐ ${m.points || 0} • 🎁 ${m.giftsReceived || 0}</div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".member-card").forEach((card) => {
      card.onclick = () => {
        const member = filtered[Number(card.dataset.idx)];
        if (member && typeof openPlayerProfile === "function") {
          document.getElementById("membersModal").classList.remove("active");
          document.getElementById("membersModal").style.display = "none";
          openPlayerProfile(member);
        }
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMembersPage);
  } else {
    initMembersPage();
  }
    const existingBtn = document.getElementById("btnMembers");
  if (existingBtn) {
    existingBtn.onclick = openMembersModal;
  }

})();
