/* =========================
   script.js (com salvar + carregar + excluir)
   Cole este arquivo por cima do seu JS atual
   ========================= */
// ativa drag & drop + preview em caixas de upload
function initUploadBox(id, inputName, previewId) {
  const box = document.getElementById(id);
  if (!box) return;
  const input = box.querySelector(`input[name="${inputName}"]`);
  const img = document.getElementById(previewId);
  const placeholder = box.querySelector(".upload-placeholder");

  // clique na área abre input
  box.addEventListener("click", () => input.click());

  // drag & drop
  box.addEventListener("dragover", e => {
    e.preventDefault();
    box.classList.add("dragover");
  });
  box.addEventListener("dragleave", e => {
    e.preventDefault();
    box.classList.remove("dragover");
  });
  box.addEventListener("drop", e => {
    e.preventDefault();
    box.classList.remove("dragover");
    if (e.dataTransfer.files.length) {
      input.files = e.dataTransfer.files;
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
  });

  // preview
  input.addEventListener("change", () => {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = ev => {
        img.src = ev.target.result;
        img.style.display = "block";
        if (placeholder) placeholder.style.display = "none";
      };
      reader.readAsDataURL(input.files[0]);
    }
  });
}

// ativar caixas quando DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
  // Novo registro (com drag & drop)
  initUploadBox("dropAntes", "fotoAntes", "img-fotoGaleria");
  initUploadBox("dropDepois", "fotoDepois", "img-fotoGaleria2");

  // Edição (apenas input file + preview direto)
  const editAntes = document.getElementById("editFotoAntes");
  const editDepois = document.getElementById("editFotoDepois");

  if (editAntes) {
    editAntes.addEventListener("change", e => {
      if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = ev => {
          document.getElementById("previewAntesEdit").src = ev.target.result;
        };
        reader.readAsDataURL(e.target.files[0]);
      }
    });
  }

  if (editDepois) {
    editDepois.addEventListener("change", e => {
      if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = ev => {
          document.getElementById("previewDepoisEdit").src = ev.target.result;
        };
        reader.readAsDataURL(e.target.files[0]);
      }
    });
  }

  carregarGaleria();
});

function mostrarSecao(secao) {
    // Controla qual seção principal é visível
    ['novo', 'galeria', 'lista'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = id === secao ? 'block' : 'none';
    });

    // Ativa o botão correto
    document.querySelectorAll('.top-bar button').forEach(btn => btn.classList.remove('active'));
    const idx = ['novo', 'galeria', 'lista'].indexOf(secao);
    if (idx >= 0) document.querySelectorAll('.top-bar button')[idx].classList.add('active');

    // Ações específicas por seção
    if (secao === 'novo') {
        document.getElementById('formNovo').style.display = 'block';
        document.getElementById('cardsGaleria').style.display = 'none';
        document.getElementByClassName('lista-item').style.display = 'none';
    }

    if (secao === 'galeria') {
        document.getElementById('formNovo').style.display = 'none';
        document.getElementById('cardsGaleria').style.display = 'block';
        document.getElementByClassName('lista-item').style.display = 'none';
    }

    if (secao === 'lista') {
        document.getElementById('formNovo').style.display = 'none';
        document.getElementById('cardsGaleria').style.display = 'none';
        document.getElementByClassName('lista-item').style.display = 'block';
    }
}   
/*
// --- Controle de Swipe para abas e páginas ---
document.addEventListener("DOMContentLoaded", function () {
  const secoes = ["novo", "galeria", "lista"];
  let currentIndex = 0;

  // pega o index da seção já ativa
  document.querySelectorAll(".top-bar button").forEach((btn, i) => {
    if (btn.classList.contains("active")) currentIndex = i;
  });

  let startX = 0;

  document.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
  });

  document.addEventListener("touchend", function (e) {
    const endX = e.changedTouches[0].clientX;

    if (startX > endX + 50 && currentIndex < secoes.length - 1) {
      // swipe → (próxima aba)
      currentIndex++;
      mostrarSecao(secoes[currentIndex]);
    } 
    else if (startX < endX - 50 && currentIndex > 0) {
      // swipe ← (aba anterior)
      currentIndex--;
      mostrarSecao(secoes[currentIndex]);
    }
  });
});*/

/* =========================
   Swipe inteligente (substitua seu bloco antigo por este)
   - detecta abas (.top-bar button) dinamicamente
   - detecta menu de páginas (.menu a) dinamicamente
   - troca abas chamando button.click() (mantém sua lógica existente)
   - se estiver no limite das abas, muda de página via menu
   - evita ativar quando o gesto é principalmente vertical
   - curto cooldown para evitar duplo-trigger
   ========================= */

(function () {
  let startX = 0, startY = 0;
  let lastHandled = 0;
  const COOLDOWN = 450; // ms
  const MIN_SWIPE = 50; // px

  // util: pega botões da top-bar (em ordem no DOM)
  function getTopBarButtons() {
    return Array.from(document.querySelectorAll('.top-bar button'));
  }

  // util: pega links de menu (em ordem)
  function getMenuLinks() {
    return Array.from(document.querySelectorAll('.menu a'));
  }

  // util: encontra índice ativo nos botões (procura class 'active' ou 'ativo')
  function getActiveTopIndex(buttons) {
    if (!buttons || !buttons.length) return -1;
    for (let i = 0; i < buttons.length; i++) {
      const b = buttons[i];
      if (b.classList.contains('active') || b.classList.contains('ativo')) return i;
    }
    // fallback: tenta inferir por seção visível (se os buttons chamam mostrarSecao)
    const ids = buttons.map(btn => {
      // tenta extrair seção do onclick (ex: mostrarSecao('galeria')) - se não conseguir, retorna null
      const oc = btn.getAttribute('onclick') || '';
      const m = oc.match(/['"]([a-zA-Z0-9_-]+)['"]/);
      return m ? m[1] : null;
    });
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      if (!id) continue;
      const el = document.getElementById(id);
      if (el && window.getComputedStyle(el).display !== 'none') return i;
    }
    // default: 0
    return 0;
  }

  // util: encontra índice ativo no menu (vários critérios)
  function getActiveMenuIndex(links) {
    if (!links || !links.length) return -1;
    for (let i = 0; i < links.length; i++) {
      const a = links[i];
      if (a.classList.contains('active') || a.classList.contains('ativo')) return i;
    }
    // fallback: match de URL
    const current = location.href.split('#')[0];
    for (let i = 0; i < links.length; i++) {
      try {
        const href = new URL(links[i].href, location.origin).href.split('#')[0];
        if (current === href || current.startsWith(href)) return i;
      } catch (e) { /* ignore */ }
    }
    return -1;
  }

  // muda aba chamando botão .click() (mantém a lógica existente do seu projeto)
  function activateTopIndex(buttons, idx) {
    if (!buttons || !buttons.length) return;
    const btn = buttons[idx];
    if (!btn) return;
    try {
      btn.click();
    } catch (e) {
      // fallback: adiciona class localmente se click não estiver presente
      buttons.forEach(b => b.classList.remove('active', 'ativo'));
      btn.classList.add('active');
    }
  }

  // muda página usando menu links (redireciona)
  function changePageByMenu(links, idx) {
    if (!links || !links.length) return;
    const target = links[idx];
    if (!target) return;
    // usa href diretamente
    window.location.href = target.href;
  }

  // principal: executa ação de next/prev
  function doSwipeAction(direction) {
    const now = Date.now();
    if (now - lastHandled < COOLDOWN) return; // evita triggers repetidos
    lastHandled = now;

    const topButtons = getTopBarButtons();
    const menuLinks = getMenuLinks();

    if (topButtons.length) {
      const activeIdx = getActiveTopIndex(topButtons);
      if (direction === 'next') {
        if (activeIdx < topButtons.length - 1) {
          activateTopIndex(topButtons, activeIdx + 1);
          return;
        }
      } else {
        if (activeIdx > 0) {
          activateTopIndex(topButtons, activeIdx - 1);
          return;
        }
      }
    }

    // se chegou aqui, não conseguiu trocar aba -> tenta trocar página
    if (menuLinks.length) {
      const activeMenuIdx = getActiveMenuIndex(menuLinks);
      if (activeMenuIdx === -1) return;
      if (direction === 'next' && activeMenuIdx < menuLinks.length - 1) {
        changePageByMenu(menuLinks, activeMenuIdx + 1);
      } else if (direction === 'prev' && activeMenuIdx > 0) {
        changePageByMenu(menuLinks, activeMenuIdx - 1);
      }
    }
  }

  // touch handlers: detecta se é horizontal e com força suficiente
  document.addEventListener('touchstart', function (ev) {
    if (!ev.changedTouches || !ev.changedTouches[0]) return;
    startX = ev.changedTouches[0].clientX;
    startY = ev.changedTouches[0].clientY;
  }, {passive: true});

  document.addEventListener('touchend', function (ev) {
    if (!ev.changedTouches || !ev.changedTouches[0]) return;
    const endX = ev.changedTouches[0].clientX;
    const endY = ev.changedTouches[0].clientY;
    const dx = endX - startX;
    const dy = endY - startY;

    // ignora quando vertical predominante
    if (Math.abs(dx) < Math.abs(dy)) return;

    if (Math.abs(dx) < MIN_SWIPE) return;

    if (dx > 0) {
      doSwipeAction('prev'); // swipe para a direita -> aba/página anterior
    } else {
      doSwipeAction('next'); // swipe para a esquerda -> próxima
    }
  }, {passive: true});
})();


/* alias simples */
function alternarListaGaleria(secao) {
  mostrarSecao(secao);
}

/* utilitário seguro */
function escapeHtml(str) {
  if (!str && str !== 0) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* =========================
   Carrega galeria + lista do servidor (única fonte)
   ========================= */
async function carregarGaleria() {
  const galeriaContainer = document.getElementById("cardsGaleria");
  const listaContainer = document.getElementById("lista");

  if (!galeriaContainer || !listaContainer) {
    console.error("Containers não encontrados (#cardsGaleria ou #lista).");
    return;
  }

  galeriaContainer.innerHTML = "Carregando...";
  listaContainer.innerHTML = "";

  try {
    const res = await fetch("php/exibir_galeria.php", {
      cache: "no-store"
    });
    const json = await res.json();

    if (json.status !== "sucesso") {
      galeriaContainer.innerHTML = "Erro ao carregar galeria.";
      console.error(json.msg);
      return;
    }

    const dados = Array.isArray(json.dados) ? json.dados : [];

    galeriaContainer.innerHTML = "";
    listaContainer.innerHTML = "";

    if (dados.length === 0) {
      galeriaContainer.innerHTML = "<div style='padding:20px;color:#666;'>Nenhum registro encontrado.</div>";
      listaContainer.innerHTML = "<div style='padding:10px;color:#666;'>Nenhum registro.</div>";
      return;
    }

    dados.forEach(item => {
      // --- Galeria ---
      const galeriaItem = document.createElement("div");
      galeriaItem.className = "galeria-item";
      galeriaItem.id = "galeria-item-" + item.id;
      galeriaItem.innerHTML = `
        <div class="comparador">
          <div class="imagem antes"><img src="imagens/galeria/${escapeHtml(item.foto_antes)}" alt="Antes"></div>
          <div class="imagem depois"><img src="imagens/galeria/${escapeHtml(item.foto_depois)}" alt="Depois"></div>
          <input type="range" min="0" max="100" value="50" class="slider">
        </div>
        <div class="info">
          <h3>${escapeHtml(item.titulo)}</h3>
          <small>${escapeHtml(item.data)}</small>
          <p>${escapeHtml(item.descricao)}</p>
        </div>
      `;
      galeriaContainer.appendChild(galeriaItem);

      // --- Lista ---
      const listaItem = document.createElement("div");
      listaItem.className = "lista-item";
      listaItem.innerHTML = `
        <div class="lista-top">
          <img src="imagens/galeria/${escapeHtml(item.foto_antes)}" alt="Antes">
          <img src="imagens/galeria/${escapeHtml(item.foto_depois)}" alt="Depois">
          <h3>
            <a href="#galeria-item-${item.id}" onclick="mostrarItemGaleria('${item.id}');return false;">
              ${escapeHtml(item.titulo)}
            </a>
          <small>${escapeHtml(item.data)}</small>
          </h3>
          
        </div>
        <div class="lista-text">
          <p>${escapeHtml(item.descricao)}</p>
        </div>
        <div class="lista-acoes">
          <button class="btn-editar" title= "Editar item"onclick="abrirModalEdicao(${item.id}, '${item.titulo}', '${item.data}', \`${item.descricao}\`, '${item.foto_antes}', '${item.foto_depois}')">✏️ Editar</button>
          <button class="btn-excluir" title= "Excluir item"onclick="excluirItem(${item.id})">🗑️ Excluir</button>
        </div>
      `;
      listaContainer.appendChild(listaItem);
    });

    // ativa sliders (após DOM criado)
    galeriaContainer.querySelectorAll(".comparador").forEach(comp => {
      const slider = comp.querySelector(".slider");
      const depois = comp.querySelector(".depois");
      if (!slider || !depois) return;
      // posição inicial
      depois.style.clipPath = `inset(0 0 0 ${slider.value}%)`;
      slider.addEventListener("input", e => {
        depois.style.clipPath = `inset(0 0 0 ${e.target.value}%)`;
      });
    });

  } catch (err) {
    galeriaContainer.innerHTML = "Erro ao carregar galeria.";
    console.error("carregarGaleria erro:", err);
  }
}
/*----Modal Edição----*/
function abrirModalEdicao(id, titulo, data, descricao, fotoAntes, fotoDepois) {
  const modal = document.getElementById("modalEdicao");
  modal.style.display = "flex";

  // Preenche os campos
  document.getElementById("editId").value = id;
  document.getElementById("editTitulo").value = titulo;
  document.getElementById("editData").value = data;
  document.getElementById("editDescricao").value = descricao;

  // Previews iniciais (fotos atuais do banco)
  document.getElementById("previewAntesEdit").src = "imagens/galeria/" + fotoAntes + "?t=" + Date.now();
  document.getElementById("previewDepoisEdit").src = "imagens/galeria/" + fotoDepois + "?t=" + Date.now();

}

function fecharModalEdicao() {
  document.getElementById("modalEdicao").style.display = "none";
}

document.getElementById("formEditar").addEventListener("submit", async function(e) {
  e.preventDefault();

  const form = e.target;
  const formData = new FormData(form);

  try {
    const res = await fetch("php/editar_galeria.php", {
      method: "POST",
      body: formData
    });
    const json = await res.json();

    if (json.status === "sucesso") {
      alert("✅ Alterações salvas!");
      fecharModalEdicao();
      carregarGaleria(); // recarrega lista+galeria
    } else {
      alert("⚠️ " + json.msg);
    }
  } catch (err) {
    console.error(err);
    alert("Erro ao salvar edição.");
  }
});

/* ---- Extras: ESC + clique fora ---- */
window.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    fecharModalEdicao();
  }
});

window.addEventListener("click", function(e) {
  const modal = document.getElementById("modalEdicao");
  if (e.target === modal) {
    fecharModalEdicao();
  }
});


/* =========================
   Mostrar item específico (a partir da lista)
   ========================= */
function mostrarItemGaleria(id) {
  mostrarSecao("galeria");
  setTimeout(() => {
    const el = document.getElementById("galeria-item-" + id);
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      el.classList.add("destaque");
      setTimeout(() => el.classList.remove("destaque"), 1500);
    }
  }, 100);
}

/* =========================
   Excluir item (chama PHP)
   ========================= */
async function excluirItem(id) {
  if (!confirm("Tem certeza que deseja excluir este item?")) return;

  try {
    const res = await fetch("php/excluir_galeria.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: "id=" + encodeURIComponent(id)
    });
    const json = await res.json();

    if (json.status === "sucesso") {
      alert("✅ " + json.msg);
      carregarGaleria();
    } else {
      alert("⚠️ " + json.msg);
    }
  } catch (err) {
    console.error(err);
    alert("Erro ao excluir. Veja console.");
  }
}

/* =========================
   Envio do form (salvar)
   ========================= */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formNovo");
  if (form) {
    form.addEventListener("submit", async function(e) {
      e.preventDefault();

      // pega campos por name (compatível com seu HTML)
      const titulo = form.querySelector('[name="titulo"]') ? form.querySelector('[name="titulo"]').value.trim() : "";
      const data = form.querySelector('[name="data"]') ? form.querySelector('[name="data"]').value : "";
      const descricao = form.querySelector('[name="descricao"]') ? form.querySelector('[name="descricao"]').value.trim() : "";
      const antes = form.querySelector('[name="fotoAntes"]') ? form.querySelector('[name="fotoAntes"]').files[0] : null;
      const depois = form.querySelector('[name="fotoDepois"]') ? form.querySelector('[name="fotoDepois"]').files[0] : null;

      if (!titulo || !data || !antes || !depois) {
        alert("Por favor preencha título, data e escolha as duas fotos.");
        return;
      }

      const formData = new FormData();
      formData.append("titulo", titulo);
      formData.append("data", data);
      formData.append("descricao", descricao);
      formData.append("fotoAntes", antes);
      formData.append("fotoDepois", depois);

      // enviar para o PHP de salvar — mantive o caminho que você usava
      try {
        const res = await fetch("/php/editar_galeria.php", {
          method: "POST",
          body: formData
        });
        const json = await res.json();
        console.log("Resposta do servidor (salvar):", json);

        if (json.status === "sucesso") {
          alert("✅ " + json.msg);
          form.reset();
          // reset previews se existirem
          const img1 = document.getElementById('img-fotoGaleria');
          if (img1) img1.src = 'default.jpg';
          const img2 = document.getElementById('img-fotoGaleria2');
          if (img2) img2.src = 'default.jpg';
          mostrarSecao('galeria');
          // espera um pouquinho e recarrega a galeria do servidor
          setTimeout(carregarGaleria, 300);
        } else {
          alert("⚠️ " + (json.msg || "Erro ao salvar"));
          console.warn("Detalhes:", json);
        }
      } catch (err) {
        console.error("Erro no envio:", err);
        alert("Erro na requisição. Veja console.");
      }
    });
  }

  // inicializa visual
  carregarGaleria();

  // fechar modal se você usar modal clicando fora (se aplicável)
  const modal = document.getElementById("modalNovo");
  if (modal) modal.addEventListener("click", e => {
    if (e.target === modal) modal.style.display = 'none';
  });
});