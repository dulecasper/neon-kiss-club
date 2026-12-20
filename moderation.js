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

