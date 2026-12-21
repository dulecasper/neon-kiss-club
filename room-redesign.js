// === NEON KISS CLUB - MODERN MOBILE SPIN ROOM (KORAK 1: SOBA I STO) ===
(function initModernSpinRoom() {
  const style = document.createElement("style");
  style.id = "modernSpinRoomStyle";
  style.textContent = `
    body {
      background: radial-gradient(circle at 50% 25%, #163b66 0%, #0b1b36 55%, #060d1f 100%) !important;
      color: #ffffff !important;
      overflow-x: hidden !important;
    }

    /* Gornji moderni bar */
    header, .club-header {
      background: rgba(8, 18, 40, 0.72) !important;
      backdrop-filter: blur(12px) !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
      padding: 8px 10px !important;
    }

    .league-banner {
      background: linear-gradient(90deg, rgba(45, 27, 105, 0.9), rgba(118, 38, 168, 0.9)) !important;
      border: 1px solid rgba(255, 255, 255, 0.18) !important;
      border-radius: 22px !important;
      padding: 6px 14px !important;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.35) !important;
    }

    .top-controls button {
      border-radius: 20px !important;
      background: rgba(20, 35, 70, 0.85) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.3) !important;
      font-weight: 700 !important;
    }

    /* Arena stola - raspored po ivicama ekrana sa čistom sredinom */
    .table-arena {
      position: relative !important;
      width: 100% !important;
      max-width: 520px !important;
      margin: 0 auto !important;
      padding: 6px 8px !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }

    .room-info {
      background: rgba(10, 22, 48, 0.65) !important;
      border: 1px solid rgba(255, 255, 255, 0.12) !important;
      border-radius: 20px !important;
      padding: 4px 12px !important;
      margin-bottom: 8px !important;
      font-size: 0.78rem !important;
    }

    .table-circle {
      position: relative !important;
      width: 100% !important;
      height: 430px !important;
      border-radius: 28px !important;
      background: radial-gradient(circle at 50% 45%, rgba(36, 98, 158, 0.35) 0%, rgba(10, 24, 52, 0.55) 70%, rgba(6, 14, 34, 0.8) 100%) !important;
      border: 1px solid rgba(120, 190, 255, 0.18) !important;
      box-shadow: inset 0 0 45px rgba(0, 180, 255, 0.12), 0 10px 30px rgba(0, 0, 0, 0.45) !important;
      margin: 0 auto !important;
    }

    /* Sredina ekrana - flaša i dugme */
    .bottle-wrapper {
      position: absolute !important;
      top: 43% !important;
      left: 50% !important;
      margin-left: -26px !important;
      margin-top: -55px !important;
      z-index: 15 !important;
      filter: drop-shadow(0 0 14px rgba(0, 220, 255, 0.6)) !important;
    }

    #btnSpin.btn-spin {
      position: absolute !important;
      top: 63% !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      z-index: 20 !important;
      background: linear-gradient(135deg, #7c4dff, #651fff) !important;
      border: 1px solid rgba(255, 255, 255, 0.28) !important;
      border-radius: 24px !important;
      padding: 10px 22px !important;
      font-size: 0.9rem !important;
      font-weight: 800 !important;
      color: #fff !important;
      box-shadow: 0 6px 20px rgba(101, 31, 255, 0.55) !important;
      white-space: nowrap !important;
    }

    /* Kvadratni portreti igrača uz ivice ekrana */
    .seat {
      position: absolute !important;
      width: 74px !important;
      height: 86px !important;
      transform: translate(-50%, -50%) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: flex-start !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      z-index: 10 !important;
      transition: transform 0.2s ease !important;
    }

    .seat.target-active {
      transform: translate(-50%, -50%) scale(1.1) !important;
      z-index: 25 !important;
    }

    .seat-avatar-box {
      position: relative !important;
      width: 66px !important;
      height: 66px !important;
      border-radius: 14px !important;
      background: rgba(15, 30, 65, 0.85) !important;
      border: 2px solid rgba(130, 180, 255, 0.45) !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      overflow: hidden !important;
      font-size: 1.9rem !important;
    }

    .seat.target-active .seat-avatar-box {
      border-color: #ffd700 !important;
      box-shadow: 0 0 18px rgba(255, 215, 0, 0.85) !important;
    }

    .seat-avatar-box img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      border-radius: 12px !important;
    }

    .seat-crown-badge {
      position: absolute !important;
      top: -6px !important;
      right: -6px !important;
      background: linear-gradient(135deg, #ffd700, #ff9800) !important;
      color: #1a0b2e !important;
      font-size: 0.65rem !important;
      font-weight: 900 !important;
      padding: 1px 5px !important;
      border-radius: 8px !important;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.6) !important;
      z-index: 5 !important;
    }

    .seat-name-tag {
      margin-top: 3px !important;
      background: rgba(8, 16, 36, 0.82) !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
      border-radius: 8px !important;
      padding: 1px 6px !important;
      font-size: 0.68rem !important;
      font-weight: 700 !important;
      color: #fff !important;
      max-width: 76px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      text-align: center !important;
    }
  `;
  document.head.appendChild(style);

  // Koordinate za 10 mesta uz ivice ekrana (4 gore, 2 levo, 2 desno, 2 dole)
  const EDGE_POSITIONS = [
    { x: 14, y: 12 }, // 0: Gore levo
    { x: 38, y: 12 }, // 1: Gore sredina-levo
    { x: 62, y: 12 }, // 2: Gore sredina-desno
    { x: 86, y: 12 }, // 3: Gore desno
    { x: 13, y: 37 }, // 4: Levo gore
    { x: 87, y: 37 }, // 5: Desno gore
    { x: 13, y: 63 }, // 6: Levo dole
    { x: 87, y: 63 }, // 7: Desno dole
    { x: 26, y: 88 }, // 8: Dole levo
    { x: 74, y: 88 }  // 9: Dole desno
  ];

  const origRender = window.renderTableSeats;
  window.renderTableSeats = function() {
    const container = document.getElementById("seatsContainer");
    if (!container || typeof players === "undefined") {
      if (typeof origRender === "function") origRender();
      return;
    }

    container.innerHTML = "";

    for (let idx = 0; idx < 10; idx++) {
      const pos = EDGE_POSITIONS[idx];
      const p = players[idx];
      const seat = document.createElement("div");
      seat.style.left = pos.x + "%";
      seat.style.top = pos.y + "%";

      if (p) {
        const isTarget = typeof selectedTargetPlayer !== "undefined" && selectedTargetPlayer && selectedTargetPlayer.id === p.id;
        seat.className = "seat" + (isTarget ? " target-active" : "");

        const rId = Number(p.rankId) || 1;
        const pLow = (p.name || "").trim().toLowerCase();
        const isBoss = rId === 99 || p.isBoss || pLow === "boss" || pLow === "duki";

        let badge = "";
        if (isBoss) badge = `<span class="seat-crown-badge">👑 BOSS</span>`;
        else if (rId === 15) badge = `<span class="seat-crown-badge" style="background:#00e5ff;">🛡️ MOD</span>`;
        else if (rId >= 7) badge = `<span class="seat-crown-badge">VIP ${rId - 4}</span>`;

        const avatarContent = ((p.photo && p.photo.startsWith("data:")) || (p.photo && p.photo.startsWith("http")))
          ? `<img src="${p.photo}" alt="${p.name}">`
          : `<span>${p.avatar || "😎"}</span>`;

        seat.innerHTML = `
          <div class="seat-avatar-box">
            ${avatarContent}
          </div>
          ${badge}
          <div class="seat-name-tag" style="${isBoss ? "color:#ffd700;border-color:#ffd700;" : ""}">${p.name}</div>
        `;

        seat.onclick = function() {
          if (typeof openPlayerProfile === "function") openPlayerProfile(p);
        };
      } else {
        seat.className = "seat seat-empty";
        seat.innerHTML = `
          <div class="seat-avatar-box" style="background:rgba(255,255,255,0.06) !important;border:1px dashed rgba(255,255,255,0.22) !important;color:rgba(255,255,255,0.35);font-size:1.6rem;">+</div>
        `;
      }

      container.appendChild(seat);
    }
  };

  setTimeout(() => {
    if (typeof renderTableSeats === "function") renderTableSeats();
  }, 400);
})();
