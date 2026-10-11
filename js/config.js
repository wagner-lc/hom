
document.addEventListener("DOMContentLoaded", () => {
  
  // Carregar preferências iniciais vindas do PHP
  const currentLang = document.body.dataset.lang;
  const currentTheme = document.body.dataset.theme;

  document.getElementById("lang-select").value = currentLang;
  document.getElementById("theme-switch").checked = currentTheme === "dark";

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