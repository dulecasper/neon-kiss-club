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
