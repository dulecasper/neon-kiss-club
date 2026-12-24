/* jshint esversion: 11 */
(function buildCleanKissKissRoom() {
  "use strict";

  // 1. Cist CSS koji rasporedjuje sobu identicno kao Kiss Kiss (bez diranja lobija)
  const style = document.createElement("style");
  style.id = "cleanKissKissRoomStyle";
  style.textContent = `
    /* Gornja traka u sobi */
    header.top-bar {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 900 !important;
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
      padding: 6px 10px !important;
      background: linear-gradient(180deg, rgba(12, 8, 24, 0.94), rgba(12, 8, 24, 0.45), transparent) !important;
      border: none !important;
    }
    header.top-bar .brand h1 {
      font-size: 14px !important;
      margin: 0 !important;
    }
    header.top-bar .league-banner {
      padding: 4px 12px !important;
      border-radius: 18px !important;
      background: linear-gradient(90deg, #321b6b, #6e2cf2, #2b185a) !important;
      border: 1px solid rgba(255, 255, 255, 0.25) !important;
      font-size: 11px !important;
      cursor: pointer !important;
    }
    header.top-bar .top-controls {
      display: flex !important;
      align-items: center !important;
      gap: 5px !important;
      flex-wrap: wrap !important;
    }
    header.top-bar .top-controls button {
      padding: 5px 9px !important;
      border-radius: 16px !important;
      font-size: 11px !important;
    }

    /* Centralna arena i sto */
    main.club-layout {
      position: fixed !important;
      inset: 0 !important;
      display: block !important;
      padding: 0 !important;
      margin: 0 !important;
      overflow: hidden !important;
    }
    section.table-arena {
      position: fixed !important;
      top: 56px !important;
      bottom: 145px !important;
      left: 0 !important;
      right: 0 !important;
      width: 100% !important;
      height: auto !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    #tableCircle {
      position: relative !important;
      width: 100% !important;
      height: 100% !important;
      max-width: none !important;
      max-height: none !important;
      border-radius: 0 !important;
      border: none !important;
      box-shadow: none !important;
      background: transparent !important;
    }
    .room-info {
      position: fixed !important;
      top: 54px !important;
      left: 10px !important;
      z-index: 850 !important;
      font-size: 11px !important;
      background: rgba(15, 10, 30, 0.72) !important;
      padding: 3px 9px !important;
      border-radius: 12px !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
    }

    /* Flasa u sredini - bez rucnog dugmeta Zavrti */
    #bottleWrapper {
      position: absolute !important;
      top: 48% !important;
      left: 50% !important;
      transform: translate(-50%, -50%) scale(1.35) !important;
      z-index: 30 !important;
    }
    #btnSpin {
      display: none !important;
    }
    #kkTableStatus {
      position: absolute !important;
      top: 63% !important;
      left: 50% !important;
      transform: translate(-50%, -50%) !important;
      background: rgba(16, 10, 32, 0.78) !important;
      border: 1px solid rgba(255, 205, 95, 0.35) !important;
      color: #fff !important;
      font-size: 12px !important;
      font-weight: 700 !important;
      padding: 5px 14px !important;
      border-radius: 16px !important;
      pointer-events: none !important;
      z-index: 25 !important;
      white-space: nowrap !important;
    }

    /* 10 FIKSNIH KVADRATNIH SEDISTA (3 gore, 2 levo, 2 desno, 3 dole) */
    #seatsContainer {
      position: absolute !important;
      inset: 0 !important;
      pointer-events: none !important;
    }
    #seatsContainer .seat {
      position: absolute !important;
      transform: translate(-50%, -50%) !important;
      width: 78px !important;
      height: 90px !important;
      pointer-events: auto !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      margin: 0 !important;
    }
    #seatsContainer .seat .seat-avatar-box,
    #seatsContainer .seat .avatar-box {
      width: 74px !important;
      height: 74px !important;
      border-radius: 15px !important;
      border: 2.5px solid #f5b942 !important;
      background: rgba(20, 12, 36, 0.8) !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.65), inset 0 0 10px rgba(255, 215, 0, 0.3) !important;
      overflow: hidden !important;
    }
    #seatsContainer .seat:nth-child(1)  { left: 26% !important; top: 12% !important; }
    #seatsContainer .seat:nth-child(2)  { left: 50% !important; top: 12% !important; }
    #seatsContainer .seat:nth-child(3)  { left: 74% !important; top: 12% !important; }
    #seatsContainer .seat:nth-child(4)  { left: 13% !important; top: 38% !important; }
    #seatsContainer .seat:nth-child(5)  { left: 87% !important; top: 38% !important; }
    #seatsContainer .seat:nth-child(6)  { left: 13% !important; top: 65% !important; }
    #seatsContainer .seat:nth-child(7)  { left: 87% !important; top: 65% !important; }
    #seatsContainer .seat:nth-child(8)  { left: 26% !important; top: 89% !important; }
    #seatsContainer .seat:nth-child(9)  { left: 50% !important; top: 89% !important; }
    #seatsContainer .seat:nth-child(10) { left: 74% !important; top: 89% !important; }

    /* Akcioni bar (Poljubi / Poklon / Preskoci) u centru iznad ceta */
    #actionBar {
      position: fixed !important;
      left: 50% !important;
      bottom: 165px !important;
      transform: translateX(-50%) !important;
      z-index: 960 !important;
      background: rgba(18, 11, 34, 0.94) !important;
      border: 1.5px solid #f5b942 !important;
      border-radius: 18px !important;
      padding: 10px 14px !important;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.75) !important;
    }

    /* Plutajuci javni cet i donja traka za unos */
    aside.chat-panel {
      position: fixed !important;
      left: 8px !important;
      right: 8px !important;
      bottom: 8px !important;
      width: auto !important;
      height: auto !important;
      max-height: 150px !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      z-index: 940 !important;
      display: flex !important;
      flex-direction: column !important;
      justify-content: flex-end !important;
      pointer-events: none !important;
    }
    aside.chat-panel .chat-tabs {
      pointer-events: auto !important;
      align-self: flex-end !important;
      margin-bottom: 4px !important;
      background: rgba(16, 10, 30, 0.85) !important;
      border-radius: 12px !important;
      padding: 2px !important;
    }
    aside.chat-panel .chat-tabs button {
      padding: 4px 10px !important;
      font-size: 11px !important;
      border-radius: 10px !important;
    }
    #publicChatView.active,
    #privateChatView.active {
      display: flex !important;
      flex-direction: column !important;
      gap: 4px !important;
    }
    #publicMessages,
    #privateMessages {
      pointer-events: auto !important;
      max-height: 92px !important;
      overflow-y: auto !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 3px !important;
      padding: 2px 4px !important;
      background: transparent !important;
    }
    #publicMessages > div,
    #privateMessages > div {
      background: rgba(16, 11, 30, 0.78) !important;
      border: 1px solid rgba(255, 195, 90, 0.25) !important;
      border-radius: 11px !important;
      padding: 4px 9px !important;
      font-size: 12px !important;
      color: #fff !important;
      width: fit-content !important;
      max-width: 92% !important;
    }
    aside.chat-panel .chat-input-row {
      pointer-events: auto !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
      background: rgba(14, 10, 26, 0.94) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      border-radius: 22px !important;
      padding: 4px 8px !important;
    }
    aside.chat-panel .chat-input-row input {
      flex: 1 !important;
      background: rgba(255, 255, 255, 0.1) !important;
      border: none !important;
      border-radius: 16px !important;
      padding: 7px 12px !important;
      color: #fff !important;
      font-size: 13px !important;
    }
    aside.chat-panel .chat-input-row button {
      border-radius: 50% !important;
      width: 34px !important;
      height: 34px !important;
      padding: 0 !important;
      flex-shrink: 0 !important;
    }
  `;
  document.head.appendChild(style);

  // 2. Dodajemo statusnu traku ispod flase (umesto rucnog dugmeta Zavrti)
  function initTableStatus() {
    const circle = document.getElementById("tableCircle");
    if (circle && !document.getElementById("kkTableStatus")) {
      const status = document.createElement("div");
      status.id = "kkTableStatus";
      status.textContent = "Sačekajte, igrači se pripremaju...";
      circle.appendChild(status);
    }
  }

  // 3. Automatski skroluje najnovije poruke na dno
  function keepChatAtBottom() {
    const pub = document.getElementById("publicMessages");
    if (pub) pub.scrollTop = pub.scrollHeight;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTableStatus);
  } else {
    initTableStatus();
  }
  setInterval(keepChatAtBottom, 1000);
})();

