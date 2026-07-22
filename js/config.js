

document.addEventListener("DOMContentLoaded", () => {
  
  // Carregar preferências iniciais vindas do PHP
  const currentLang = document.body.dataset.lang;
  const currentTheme = document.body.dataset.theme;

  document.getElementById("lang-select").value = currentLang;
  document.getElementById("theme-switch").checked = currentTheme === "dark";

  // Mudar idioma
document.querySelectorAll(".btn-lang").forEach(btn => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;

    // marcar visualmente o botão ativo
    document.querySelectorAll(".btn-lang").forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");

    // salvar e aplicar tradução
    savePreference("language", lang);
    doTranslate(lang);
  });
});

// marcar botão ativo ao carregar
document.addEventListener("DOMContentLoaded", () => {
  const currentLang = document.body.dataset.lang;
  const activeBtn = document.querySelector(`.btn-lang[data-lang="${currentLang}"]`);
  if (activeBtn) activeBtn.classList.add("ativo");
});


  // Mudar tema
  document.getElementById("theme-switch").addEventListener("change", () => {
    const theme = document.getElementById("theme-switch").checked ? "dark" : "light";
    document.documentElement.classList.toggle("dark", theme === "dark");
    savePreference("theme", theme);
  });
});

function savePreference(key, value) {
  fetch("php/salvar_config.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: key + "=" + value
  })
  .then(r => r.text())
  .then(console.log)
  .catch(console.error);
}



function doTranslate(lang) {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "flex";

  const tryTranslate = () => {
    const select = document.querySelector("select.goog-te-combo");
    if (!select) {
      // Google Translate ainda não carregou
      setTimeout(tryTranslate, 800);
      return;
    }

    try {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
      console.log("🌐 Tradução aplicada para:", lang);

      // esconder o loader quando carregar
      const check = setInterval(() => {
        const frame = document.querySelector(".goog-te-banner-frame");
        if (frame && frame.offsetHeight > 0) {
          if (loader) loader.style.display = "none";
          clearInterval(check);
        }
      }, 700);
    } catch (err) {
      console.warn("⚠️ Erro aplicando tradução:", err);
      if (loader) loader.style.display = "none";
    }
  };

  // Se o Google estiver bloqueado, não trava a página
  try {
    if (typeof google !== "undefined" && google.translate) {
      tryTranslate();
    } else {
      console.warn("⚠️ Google Translate não disponível (bloqueador?)");
      if (loader) loader.style.display = "none";
    }
  } catch (err) {
    console.warn("⚠️ Google bloqueado:", err);
    if (loader) loader.style.display = "none";
  }
}
function reloadGoogleTranslate() {
  const scriptId = "google-translate-script";
  const oldScript = document.getElementById(scriptId);
  if (oldScript) oldScript.remove();

  const s = document.createElement("script");
  s.id = scriptId;
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  document.body.appendChild(s);
}
document.querySelectorAll(".btn-lang").forEach(btn => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;

    document.querySelectorAll(".btn-lang").forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");

    savePreference("language", lang);

    // Recarrega o tradutor e aplica
    reloadGoogleTranslate();
    setTimeout(() => doTranslate(lang), 1200);
  });
});



// Traduzindo...

function hideLoaderWhenTranslated() {
  const check = setInterval(() => {
    const frame = document.querySelector(".goog-te-banner-frame");
    if (frame) {
      document.getElementById("loader").style.display = "none";
      clearInterval(check);
    }
  }, 500);
}

hideLoaderWhenTranslated();

// Remover o balão de tradução
function disableTranslateTooltip() {
    const iframes = document.querySelectorAll('iframe.goog-te-menu-frame, iframe.goog-te-banner-frame');
    iframes.forEach(frame => {
        frame.addEventListener('load', () => {
            try {
                frame.contentDocument.querySelectorAll('[title]').forEach(el => el.removeAttribute('title'));
            } catch(e) { /* cross-origin, ignora */ }
        });
    });
}

// Chamar ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(disableTranslateTooltip, 1500); // espera o Google carregar
});

document.addEventListener("DOMContentLoaded", () => {
  const switchInput = document.getElementById("theme-switch");
  const themeText = document.getElementById("theme-text");

  // Carregar preferência (ou seguir tema do sistema)
  const pref = localStorage.getItem("gatman-darkmode");
  if (pref === "on" || (!pref && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.body.classList.add("dark-mode");
    switchInput.checked = true;
    themeText.textContent = "Modo Claro";
  } else {
    themeText.textContent = "Modo Dark";
  }

  // Alternar ao clicar
  switchInput.addEventListener("change", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("gatman-darkmode", isDark ? "on" : "off");
    themeText.textContent = isDark ? "Modo Claro" : "Modo Dark";
  });
});