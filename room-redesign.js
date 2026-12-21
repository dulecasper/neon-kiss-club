// === NEON KISS CLUB - FULLSCREEN MOBILE GAME ROOM (PO UZORU NA REFERENTNU SLIKU) ===
(function buildFullscreenGameRoom() {
  const style = document.createElement("style");
  style.id = "fullscreenGameRoomCSS";
  style.textContent = `
    /* 1. Fullscreen noćna pozadina grada, mosta i mora (bez bočnih panela) */
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      width: 100% !important;
      height: 100% !important;
      overflow: hidden !important;
      background:
        radial-gradient(circle at 50% 35%, rgba(30, 95, 160, 0.42) 0%, rgba(10, 25, 58, 0.78) 60%, rgba(5, 11, 28, 0.96) 100%),
        url('https://unsplash.com') center/cover no-repeat fixed !important;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif !important;
      color: #fff !important;
    }

    /* Sakrij stari pretrpani header i stari desni chat panel */
    header, .club-header, .chat-panel, .right-panel, aside, #chatSection {
      display: none !important;
    }

    /* Glavni kontejner ide preko celog ekrana */
    main, .game-container, .club-layout, .app-container {
      display: block !important;
      width: 100vw !important;
      height: 100vh !important;
      max-width: 100vw !important;
      margin: 0 !important;
      padding: 0 !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }

    /* 2. Novi čist GORNJI BAR (kao u mobilnoj igri) */
    #nkTopHud {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 100 !important;
      padding: 8px 12px !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 6px !important;
      pointer-events: none !important;
    }
    #nkTopHud * {
      pointer-events: auto !important;
    }
    .nk-hud-row1 {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 6px !important;
    }
    .nk-coin-pill {
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      background: rgba(12, 22, 48, 0.82) !important;
      border: 1px solid rgba(255, 215, 0, 0.45) !important;
      border-radius: 20px !important;
      padding: 4px 6px 4px 10px !important;
      font-weight: 800 !important;
      font-size: 0.85rem !important;
      color: #ffd700 !important;
      box-shadow: 0 3px 10px rgba(0,0,0,0.4) !important;
    }
    .nk-plus-btn {
      background: linear-gradient(135deg, #00e676, #00c853) !important;
      color: #052010 !important;
      border: none !important;
      border-radius: 50% !important;
      width: 22px !important;
      height: 22px !important;
      font-weight: 900 !important;
      font-size: 1rem !important;
      line-height: 1 !important;
      cursor: pointer !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    .nk-badges-group {
      display: flex !important;
      align-items: center !important;
      gap: 6px !important;
    }
    .nk-stat-card {
      background: rgba(14, 26, 56, 0.82) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      border-radius: 12px !important;
      padding: 3px 9px !important;
      text-align: center !important;
      font-size: 0.72rem !important;
      font-weight: 800 !important;
      line-height: 1.15 !important;
      cursor: pointer !important;
      box-shadow: 0 3px 10px rgba(0,0,0,0.35) !important;
    }
    .nk-stat-card small {
      display: block !important;
      font-size: 0.6rem !important;
      opacity: 0.75 !important;
      font-weight: 600 !important;
    }
    .nk-events-bar {
      align-self: center !important;
      background: linear-gradient(90deg, rgba(66, 39, 138, 0.88), rgba(142, 45, 198, 0.88)) !important;
      border: 1px solid rgba(255, 255, 255, 0.22) !important;
      border-radius: 20px !important;
      padding: 4px 16px !important;
      font-size: 0.78rem !important;
      font-weight: 800 !important;
      color: #fff !important;
      box-shadow: 0 4px 14px rgba(0,0,0,0.4) !important;
      cursor: pointer !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 8px !important;
    }

    /* 3. STO PREKO CELOG EKRANA (bez ljubičastog okvira) */
    .table-arena {
      position: fixed !important;
      top: 72px !important;
      bottom: 64px !important;
      left: 0 !important;
      right: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
      height: auto !important;
      margin: 0 !important;
      padding: 0 !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }

    .room-info {
      position: fixed !important;
      bottom: 14px !important;
      left: 12px !important;
      z-index: 90 !important;
      background: rgba(10, 18, 40, 0.72) !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
      border-radius: 16px !important;
      padding: 4px 10px !important;
      font-size: 0.7rem !important;
      margin: 0 !important;
    }

    .table-circle {
      position: relative !important;
      width: 100% !important;
      height: 100% !important;
      max-width: 680px !important;
      margin: 0 auto !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      border-radius: 0 !important;
    }

    /* Sredina stola: flaša + dugme */
    .bottle-wrapper {
      position: absolute !important;
      top: 44% !important;
      left: 50% !important;
      margin-left: -26px !important;
      margin-top: -55px !important;
      z-index: 20 !important;
      filter: drop-shadow(0 0 18px rgba(0, 229, 255, 0.75)) !important;
    }

    #btnSpin.btn-spin, .action-bar {
      position: absolute !important;
      top: 63% !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      z-index: 25 !important;
      background: linear-gradient(135deg, #7c4dff, #651fff) !important;
      border: 1px solid rgba(255, 255, 255, 0.3) !important;
      border-radius: 24px !important;
      padding: 9px 22px !important;
      font-size: 0.88rem !important;
      font-weight: 800 !important;
      color: #fff !important;
      box-shadow: 0 6px 20px rgba(101, 31, 255, 0.6) !important;
      white-space: nowrap !important;
    }

    /* 10 KVADRATNIH AVATARA UZ IVICE EKRANA */
    .seat {
      position: absolute !important;
      width: 72px !important;
      height: 84px !important;
      transform: translate(-50%, -50%) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      z-index: 15 !important;
      cursor: pointer !important;
    }

    .seat-avatar-box {
      position: relative !important;
      width: 64px !important;
      height: 64px !important;
      border-radius: 14px !important;
      background: rgba(14, 28, 60, 0.78) !important;
      border: 2px solid rgba(140, 195, 255, 0.5) !important;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.6) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      overflow: hidden !important;
      font-size: 1.85rem !important;
    }

    .seat.target-active .seat-avatar-box {
      border-color: #ffd700 !important;
      box-shadow: 0 0 20px rgba(255, 215, 0, 0.9) !important;
    }

    .seat-avatar-box img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
    }

    .seat-crown-badge {
      position: absolute !important;
      top: -6px !important;
      right: -6px !important;
      background: linear-gradient(135deg, #ffd700, #ff9800) !important;
      color: #1a0b2e !important;
      font-size: 0.62rem !important;
      font-weight: 900 !important;
      padding: 1px 5px !important;
      border-radius: 8px !important;
      box-shadow: 0 2px 6px rgba(0,0,0,0.6) !important;
      z-index: 5 !important;
    }

    .seat-name-tag {
      margin-top: 3px !important;
      background: rgba(8, 16, 36, 0.85) !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      border-radius: 8px !important;
      padding: 1px 6px !important;
      font-size: 0.66rem !important;
      font-weight: 700 !important;
      color: #fff !important;
      max-width: 74px !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }

    /* 4. DONJE 3 IKONICE DOLE DESNO (Poklon, Čet, Meni) + POPUP ČET */
    #nkBottomDock {
      position: fixed !important;
      bottom: 12px !important;
      right: 12px !important;
      z-index: 120 !important;
      display: flex !important;
      align-items: center !important;
      gap: 10px !important;
    }
    .nk-dock-btn {
      width: 46px !important;
      height: 46px !important;
      border-radius: 14px !important;
      background: rgba(14, 26, 56, 0.88) !important;
      border: 1px solid rgba(255, 255, 255, 0.22) !important;
      color: #fff !important;
      font-size: 1.3rem !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      box-shadow: 0 4px 14px rgba(0,0,0,0.5) !important;
    }

    /* Čet na izvlačenje (otvara se klikom na 💬) */
    #nkDrawerChat {
      position: fixed !important;
      bottom: 66px !important;
      right: 12px !important;
      left: 12px !important;
