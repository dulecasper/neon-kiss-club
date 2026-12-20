(function() {
  // 1. Skloni sve loše nacrtane okvire
  document.querySelectorAll(".nkc-png-frame").forEach(el => el.remove());

  // 2. Sredi raspored slotova na uskom ekranu telefona da se ne sabijaju
  const st = document.createElement("style");
  st.textContent = `
    @media (max-width: 520px) {
      .table-circle {
        height: 360px !important;
      }
      .kiss-grid-seat {
        width: 62px !important;
        height: 62px !important;
        border-radius: 13px !important;
      }
      .kiss-slot-tag {
        font-size: 0.6rem !important;
        padding: 1px 4px !important;
        bottom: -9px !important;
      }
      .kiss-slot-tag svg {
        width: 12px !important;
        height: 12px !important;
      }
    }
  `;
  document.head.appendChild(st);
})();
// === TRAJNO UKLANJANJE "VIP 8" ZA BOSS-A SVUDA (STO, PROFIL, ČET, BAZA) ===
(function eradicateVip8ForBoss() {
  const origGetRankLabel = window.getRankLabel;
  if (typeof origGetRankLabel === "function") {
    window.getRankLabel = function(rankId, gender) {
      if (Number(rankId) === 16 || Number(rankId) === 12 && currentUser && currentUser.coins === Infinity) {
        return "BOSS";
      }
      return origGetRankLabel(rankId, gender);
    };
  }

  function cleanBossEverywhere() {
    if (typeof currentUser !== "undefined" && currentUser && (currentUser.coins === Infinity || currentUser.rankId === 16)) {
      currentUser.rankId = 16;
      currentUser.name = "BOSS";
    }
    if (Array.isArray(players)) {
      players.forEach(p => {
        if (p.coins === Infinity || p.coins === "INF" || p.name === "BOSS" || p.rankId === 16) {
          p.rankId = 16;
          p.name = "BOSS";
        }
      });
    }
    // Ako bilo gde na ekranu piše "VIP 8" pored tvog imena ili u profilu, odmah zameni u "BOSS"
    document.querySelectorAll(".kiss-slot-tag, #profDetails, #profName").forEach(el => {
      if (el.innerHTML.includes("VIP 8") && (el.innerHTML.includes("BOSS") || el.innerHTML.includes("👑"))) {
        el.innerHTML = el.innerHTML.replace(/VIP 8/g, "BOSS");
      }
    });
  }

  cleanBossEverywhere();
  setInterval(cleanBossEverywhere, 1000);
})();
