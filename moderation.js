// === OBAVEZNA REGISTRACIJA (NEMA GOSTIJU) + TAJNI BOSS ULAZ (5 KLIKOVA NA LOGO) ===
(function lockGuestAndHideBossLogin() {
  // 1. Sakrij sva polja i dugmad za BOSS ulaz sa ekrana prijave
  const bossSelectors = [
    "#bossPassInput", "#btnBossLogin", "#bossLoginBox", "#bossSection",
    "[id*='bossLogin']", "[id*='BossLogin']", "[class*='boss-login']"
  ];
  bossSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.style.display = "none";
    });
  });

  // Sakrij i roditeljski okvir ako sadrži BOSS lozinku na login ekranu
  const loginModal = document.getElementById("loginModal") || document.querySelector(".login-screen, .auth-modal");
  if (loginModal) {
    loginModal.querySelectorAll("div, section, form").forEach(box => {
      if (box.children.length <= 4 && /boss\s*(lozinka|ulaz|login|pass)/i.test(box.textContent)) {
        box.style.display = "none";
      }
    });

    // 2. Zabrani ulaz bez registracije / Google naloga (ukloni dugme za goste)
    loginModal.querySelectorAll("button").forEach(btn => {
      const txt = btn.textContent.toLowerCase();
      if (txt.includes("gost") || txt.includes("guest") || txt.includes("bez registracije")) {
        btn.style.display = "none";
      }
      // Ako postoji dugme za ulaz kao član, proveri da li traži lozinku/registraciju
      if (btn.id === "btnEnterMember") {
        const origClick = btn.onclick;
        btn.onclick = function(e) {
          const nick = (document.getElementById("memberNickInput")?.value || "").trim();
          const pass = (document.getElementById("memberPassInput")?.value || "").trim();
          if (!nick || !pass || pass.length < 4) {
            alert("🔒 Za ulazak u klub obavezna je registracija (nadimak i lozinka od najmanje 4 karaktera) ili prijava preko Google naloga!");
            return;
          }
          if (typeof origClick === "function") origClick.call(this, e);
        };
      }
    });

    // 3. Tajni BOSS ulaz: 5 brzih klikova na naslov "Neon Kiss Club" na ekranu prijave
    const titleEl = loginModal.querySelector("h1, h2, .logo-title");
    if (titleEl) {
      let tapCount = 0;
      let tapTimer = null;
      titleEl.style.cursor = "default";
      titleEl.addEventListener("click", () => {
        tapCount++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { tapCount = 0; }, 2000);

        if (tapCount >= 5) {
          tapCount = 0;
          const secretPass = prompt("👑 Unesi tajnu BOSS lozinku:");
          if (!secretPass) return;

          // Pronađi skriveno BOSS polje i dugme ili pokreni direktno BOSS prijavu
          const hiddenPass = document.getElementById("bossPassInput");
          const hiddenBtn = document.getElementById("btnBossLogin");
          if (hiddenPass && hiddenBtn) {
            hiddenPass.value = secretPass;
            hiddenBtn.click();
          } else if (typeof finishLogin === "function") {
            finishLogin(null, "boss_duki", true, "Duki", "M");
          }
        }
      });
    }
  }
})();
// === POTPUNO SAKRIVANJE BOSS ULAZA SA EKRANA PRIJAVE ===
(function hideBossLoginCompletely() {

  const loginScreen = document.getElementById("loginModal") || document.querySelector(".login-screen, .auth-modal");
  if (!loginScreen) return;

  // Sakrij sve elemente koji pominju BOSS na ekranu prijave
(function hideBossLoginCompletely() {

  loginScreen.querySelectorAll("*").forEach(el => {
    if (el.children.length === 0 && /boss/i.test(el.textContent)) {
      const parentBox = el.closest("div, section, form");
      if (parentBox && parentBox !== loginScreen && !parentBox.querySelector(".g_id_signin")) {
        parentBox.style.display = "none";
      } else {
        el.style.display = "none";
      }
    }
    if (el.tagName === "INPUT" && /boss/i.test(el.placeholder || el.id || "")) {
      const parentBox = el.closest("div, section, form");
      if (parentBox && parentBox !== loginScreen) parentBox.style.display = "none";
      else el.style.display = "none";
    }
  });
})();
// === POUZDAN TAJNI BOSS ULAZ (5 KLIKOVA NA VRH EKRANA / LOGO) ===
(function setupReliableSecretBossTap() {
  let tapCount = 0;
  let tapTimer = null;

  document.addEventListener("click", function(e) {
    // Radi samo dok igrač još nije ušao u igru (na ekranu prijave)
    if (typeof currentUser !== "undefined" && currentUser) return;
    // Reaguje na 5 brzih klikova u zoni logotipa/naslova (gornjih 220px ekrana)
    if (e.clientY > 220) return;

    tapCount++;
    clearTimeout(tapTimer);
    tapTimer = setTimeout(() => { tapCount = 0; }, 2500);

    if (tapCount >= 5) {
      tapCount = 0;
      openSecretBossModal();
    }
  });

  function openSecretBossModal() {
    if (document.getElementById("secretBossOverlay")) return;
    const overlay = document.createElement("div");
    overlay.id = "secretBossOverlay";
    overlay.style.cssText = "position:fixed;inset:0;z-index:999999;background:rgba(5,3,15,0.92);display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(8px);";
    overlay.innerHTML = `
      <div style="max-width:360px;width:100%;background:linear-gradient(160deg,#1a0b2e,#3b0724);border:2px solid #ffd700;border-radius:18px;padding:22px;text-align:center;color:#fff;box-shadow:0 0 25px rgba(255,215,0,0.5);">
        <div style="font-size:2.6rem;margin-bottom:6px;">👑</div>
        <h3 style="margin:0 0 12px;color:#ffd700;">BOSS PRISTUP</h3>
        <input type="password" id="secretBossInput" placeholder="Unesi BOSS lozinku..." style="width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid #ffd700;background:#0d061a;color:#fff;font-size:1rem;margin-bottom:12px;text-align:center;" />
        <div style="display:flex;gap:8px;">
          <button type="button" id="btnCancelSecretBoss" style="flex:1;padding:10px;border-radius:10px;border:1px solid #888;background:transparent;color:#ccc;cursor:pointer;">Otkaži</button>
          <button type="button" id="btnConfirmSecretBoss" style="flex:1;padding:10px;border-radius:10px;border:none;background:linear-gradient(90deg,#ff1744,#ffd700);color:#000;font-weight:900;cursor:pointer;">UĐI KAO BOSS</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const inp = document.getElementById("secretBossInput");
    inp.focus();

    document.getElementById("btnCancelSecretBoss").onclick = () => overlay.remove();

    document.getElementById("btnConfirmSecretBoss").onclick = () => {
      const val = inp.value.trim();
      if (!val) return;

      // Probaj prvo kroz postojeće skriveno BOSS polje ako postoji
      const origInput = document.getElementById("bossPassInput") || document.querySelector("input[placeholder*='BOSS' i], input[id*='boss' i]");
      const origBtn = document.getElementById("btnBossLogin") || document.querySelector("button[id*='boss' i]");

      if (origInput && origBtn) {
        origInput.value = val;
        origBtn.click();
        setTimeout(() => {
          if (typeof currentUser !== "undefined" && currentUser) overlay.remove();
        }, 300);
      } else if (val === "duki123" || val === "BOSS2026" || val === "neonboss") {
        overlay.remove();
        if (typeof finishLogin === "function") finishLogin(null, "boss_duki", true, "Duki", "M");
      } else {
        alert("❌ Pogrešna BOSS lozinka!");
      }
    };
  }
})();
// === DIREKTNO POVEZIVANJE TVOJE BOSS LOZINKE ===
document.addEventListener("click", function(e) {
  if (e.target && e.target.id === "btnConfirmSecretBoss") {
    e.stopImmediatePropagation();
    const val = (document.getElementById("secretBossInput")?.value || "").trim();
    // Upiši svoju lozinku umesto "TVOJA_LOZINKA" (npr. ako ti je lozinka u game.js bila neka druga)
    const allowedPasswords = ["skafiskafnjak", "duki123", "BOSS2026", "neonboss"];
    if (allowedPasswords.includes(val)) {
      const ov = document.getElementById("secretBossOverlay");
      if (ov) ov.remove();
      if (typeof finishLogin === "function") {
        finishLogin(null, "boss_duki", true, "Duki", "M");
      }
    } else {
      alert("❌ Pogrešna lozinka!");
    }
  }
}, true);
})();

