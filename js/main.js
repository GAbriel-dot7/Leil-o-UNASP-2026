// ============================================================
//  COPA UNASP 2026 — Sistema de Leilão
//  Todos os dados e lógica em memória (sem backend)
// ============================================================

// ── Dados iniciais ──────────────────────────────────────────
const SALDO_INICIAL = 100000;

const CRAQUES = [
  {
    id: 1,
    nome: "Araribóia",
    selecao: "Brasil",
    bandeira: "🇧🇷",
    cor: "#009C3B",
    corSec: "#FFDF00",
    emoji: "⚽",
  },
  {
    id: 2,
    nome: "Cruzeirense",
    selecao: "Argentina",
    bandeira: "🇦🇷",
    cor: "#74ACDF",
    corSec: "#FFFFFF",
    emoji: "🏆",
  },
  {
    id: 3,
    nome: "Maracanã",
    selecao: "França",
    bandeira: "🇫🇷",
    cor: "#002395",
    corSec: "#ED2939",
    emoji: "⭐",
  },
  {
    id: 4,
    nome: "Pelezão",
    selecao: "Alemanha",
    bandeira: "🇩🇪",
    cor: "#000000",
    corSec: "#DD0000",
    emoji: "🦅",
  },
  {
    id: 5,
    nome: "Ronaldão",
    selecao: "Espanha",
    bandeira: "🇪🇸",
    cor: "#AA151B",
    corSec: "#F1BF00",
    emoji: "🔥",
  },
  {
    id: 6,
    nome: "Zicozão",
    selecao: "Portugal",
    bandeira: "🇵🇹",
    cor: "#006600",
    corSec: "#FF0000",
    emoji: "🦁",
  },
  {
    id: 7,
    nome: "Falcão",
    selecao: "Holanda",
    bandeira: "🇳🇱",
    cor: "#FF4F00",
    corSec: "#FFFFFF",
    emoji: "🟠",
  },
  {
    id: 8,
    nome: "Romário",
    selecao: "Uruguai",
    bandeira: "🇺🇾",
    cor: "#0038A8",
    corSec: "#FFFFFF",
    emoji: "☀️",
  },
  {
    id: 9,
    nome: "Bebeto",
    selecao: "Itália",
    bandeira: "🇮🇹",
    cor: "#009246",
    corSec: "#CE2B37",
    emoji: "🍕",
  },
];

// ── Estado da aplicação ─────────────────────────────────────
const estado = {
  craques: CRAQUES.map((c) => ({
    ...c,
    saldo: SALDO_INICIAL,
    jogadores: [],
  })),
  historicoGlobal: [],
  craquesSelecionado: null,
  filtroCraque: "todos",
};

// ── Utilitários ─────────────────────────────────────────────
function formatarCreditos(valor) {
  return new Intl.NumberFormat("pt-BR").format(valor) + " cr";
}

function calcularPorcentagem(saldo) {
  return (saldo / SALDO_INICIAL) * 100;
}

function getCorSaldo(saldo) {
  const pct = calcularPorcentagem(saldo);
  if (pct <= 0) return "#e74c3c";
  if (pct <= 20) return "#e74c3c";
  if (pct <= 50) return "#f39c12";
  return "#2ecc71";
}

function getClasseSaldo(saldo) {
  const pct = calcularPorcentagem(saldo);
  if (pct <= 0) return "saldo-zerado";
  if (pct <= 20) return "saldo-critico";
  if (pct <= 50) return "saldo-alerta";
  return "saldo-ok";
}

// ── Renderização dos Cartões ────────────────────────────────
function renderizarCartoes() {
  const grid = document.getElementById("grid-craques");
  grid.innerHTML = "";

  estado.craques.forEach((craque) => {
    const pct = calcularPorcentagem(craque.saldo);
    const corSaldo = getCorSaldo(craque.saldo);
    const classeSaldo = getClasseSaldo(craque.saldo);

    const jogadoresHTML =
      craque.jogadores.length === 0
        ? `<p class="sem-jogadores">Nenhum jogador ainda</p>`
        : craque.jogadores
            .map(
              (j) => `
          <div class="jogador-item">
            <span class="jogador-nome">${getPosicaoIcon(j.posicao)} ${j.nome}</span>
            <div class="jogador-right">
              <span class="jogador-badge posicao-${(j.posicao||'').toLowerCase().replace('ô','o')}">${j.posicao || '—'}</span>
              <span class="jogador-valor">${formatarCreditos(j.valor)}</span>
            </div>
          </div>`
            )
            .join("");

    const card = document.createElement("div");
    card.className = `craque-card ${classeSaldo}`;
    card.dataset.id = craque.id;
    card.style.setProperty("--cor-selecao", craque.cor);
    card.style.setProperty("--cor-sec", craque.corSec);

    card.innerHTML = `
      <div class="card-header">
        <div class="bandeira-circle">${craque.bandeira}</div>
        <div class="card-info">
          <h3 class="craque-nome">${craque.nome}</h3>
          <p class="craque-selecao">${craque.emoji} ${craque.selecao}</p>
        </div>
        <div class="card-badge">#${craque.id}</div>
      </div>

      <div class="saldo-section">
        <span class="saldo-label">SALDO DISPONÍVEL</span>
        <span class="saldo-valor ${classeSaldo}" style="color:${corSaldo}">${formatarCreditos(craque.saldo)}</span>
        <div class="barra-saldo">
          <div class="barra-fill" style="width:${Math.max(0, pct)}%; background:${corSaldo}"></div>
        </div>
        <span class="saldo-pct">${pct.toFixed(1)}% restante</span>
      </div>

      <div class="jogadores-section">
        <h4 class="jogadores-titulo">
          <span>Elenco (${craque.jogadores.length})</span>
          <span class="total-gasto">${formatarCreditos(SALDO_INICIAL - craque.saldo)} gastos</span>
        </h4>
        <div class="jogadores-lista">${jogadoresHTML}</div>
      </div>

      <button class="btn-selecionar" onclick="selecionarCraque(${craque.id})">
        ${estado.craquesSelecionado === craque.id ? "✓ Selecionado" : "Selecionar para Compra"}
      </button>
    `;

    if (estado.craquesSelecionado === craque.id) {
      card.classList.add("selecionado");
    }

    grid.appendChild(card);
  });

  atualizarChart();
}

// ── Seleção de Craque ───────────────────────────────────────
function selecionarCraque(id) {
  estado.craquesSelecionado = id;
  const craque = estado.craques.find((c) => c.id === id);

  // Atualiza dropdown
  const select = document.getElementById("select-craque");
  select.value = id;

  // Scroll para o formulário
  document.getElementById("form-compra").scrollIntoView({ behavior: "smooth", block: "center" });

  renderizarCartoes();
  atualizarInfoCraque();
}

function atualizarInfoCraque() {
  const id = parseInt(document.getElementById("select-craque").value);
  if (!id) return;

  const craque = estado.craques.find((c) => c.id === id);
  estado.craquesSelecionado = id;

  const info = document.getElementById("craque-info");
  if (craque) {
    info.innerHTML = `${craque.bandeira} <strong>${craque.nome}</strong> — Saldo: <strong style="color:${getCorSaldo(craque.saldo)}">${formatarCreditos(craque.saldo)}</strong>`;
    info.style.display = "block";
  }

  renderizarCartoes();
}

// ── Posição ────────────────────────────────────────────────
function getPosicaoIcon(pos) {
  if (pos === "Fixo") return "🧱";
  if (pos === "Ala")  return "⚡";
  if (pos === "Pivô") return "🎯";
  return "⚽";
}

function selecionarPosicao(pos) {
  document.getElementById("posicao-jogador").value = pos;
  document.querySelectorAll(".btn-posicao").forEach(b => {
    b.classList.toggle("ativo", b.dataset.posicao === pos);
  });
}

// ── Registro de Compra ──────────────────────────────────────
function registrarCompra(e) {
  e.preventDefault();

  const craqueId = parseInt(document.getElementById("select-craque").value);
  const nomeJogador = document.getElementById("nome-jogador").value.trim();
  const valorInput = parseInt(document.getElementById("valor-compra").value);

  const posicao = document.getElementById("posicao-jogador").value;

  // Validações
  if (!craqueId) {
    mostrarToast("⚠️ Selecione um craque!", "erro");
    return;
  }
  if (!nomeJogador) {
    mostrarToast("⚠️ Insira o nome do jogador!", "erro");
    return;
  }
  if (!posicao) {
    mostrarToast("⚠️ Selecione a posição do jogador!", "erro");
    return;
  }
  if (!valorInput || valorInput <= 0) {
    mostrarToast("⚠️ Valor inválido!", "erro");
    return;
  }

  const craque = estado.craques.find((c) => c.id === craqueId);

  if (valorInput > craque.saldo) {
    mostrarToast(`❌ Saldo insuficiente! ${craque.nome} tem apenas ${formatarCreditos(craque.saldo)}`, "erro");
    return;
  }

  // Registrar compra
  craque.saldo -= valorInput;
  craque.jogadores.push({ nome: nomeJogador, posicao, valor: valorInput, timestamp: new Date() });

  estado.historicoGlobal.unshift({
    craque: craque.nome,
    selecao: craque.selecao,
    bandeira: craque.bandeira,
    jogador: nomeJogador,
    posicao,
    valor: valorInput,
    timestamp: new Date(),
  });

  // Limpar form
  document.getElementById("nome-jogador").value = "";
  document.getElementById("valor-compra").value = "";
  document.getElementById("posicao-jogador").value = "";
  document.querySelectorAll(".btn-posicao").forEach(b => b.classList.remove("ativo"));

  mostrarToast(`✅ ${nomeJogador} (${posicao}) comprado por ${craque.nome} — ${formatarCreditos(valorInput)}!`, "sucesso");

  renderizarCartoes();
  renderizarHistorico();
  atualizarInfoCraque();
}

// ── Histórico ───────────────────────────────────────────────
function renderizarHistorico() {
  const tbody = document.getElementById("historico-tbody");
  const filtro = document.getElementById("filtro-historico").value;

  let lista = estado.historicoGlobal;
  if (filtro !== "todos") {
    lista = lista.filter((h) => h.craque === filtro);
  }

  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" class="vazio">Nenhuma compra registrada ainda</td></tr>`;
    return;
  }

  tbody.innerHTML = lista
    .map(
      (h, i) => `
    <tr class="${i % 2 === 0 ? "par" : "impar"}">
      <td>${h.bandeira} ${h.craque}</td>
      <td>${h.selecao}</td>
      <td><strong>${h.jogador}</strong></td>
      <td><span class="jogador-badge posicao-${(h.posicao||'').toLowerCase().replace('ô','o')}">${h.posicao || '—'}</span></td>
      <td class="valor-cell">${formatarCreditos(h.valor)}</td>
      <td class="hora-cell">${h.timestamp.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</td>
    </tr>`
    )
    .join("");
}

function atualizarFiltroHistorico() {
  const select = document.getElementById("filtro-historico");
  select.innerHTML = `<option value="todos">Todos os craques</option>` +
    estado.craques.map((c) => `<option value="${c.nome}">${c.bandeira} ${c.nome}</option>`).join("");
}

// ── Toast ───────────────────────────────────────────────────
function mostrarToast(msg, tipo) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast toast-${tipo}`;
  toast.textContent = msg;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 10);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ── Chart ───────────────────────────────────────────────────
let chartInstance = null;

function atualizarChart() {
  const ctx = document.getElementById("chart-saldos");
  if (!ctx) return;

  const labels = estado.craques.map((c) => `${c.bandeira} ${c.nome}`);
  const saldos = estado.craques.map((c) => c.saldo);
  const cores = estado.craques.map((c) => getCorSaldo(c.saldo));

  if (chartInstance) {
    chartInstance.data.datasets[0].data = saldos;
    chartInstance.data.datasets[0].backgroundColor = cores;
    chartInstance.update();
    return;
  }

  chartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Saldo (créditos)",
          data: saldos,
          backgroundColor: cores,
          borderRadius: 8,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => formatarCreditos(ctx.raw),
          },
        },
      },
      scales: {
        x: {
          ticks: { color: "#ccc", font: { size: 11 } },
          grid: { color: "rgba(255,255,255,0.05)" },
        },
        y: {
          min: 0,
          max: SALDO_INICIAL,
          ticks: {
            color: "#ccc",
            callback: (v) => (v / 1000).toFixed(0) + "k",
          },
          grid: { color: "rgba(255,255,255,0.1)" },
        },
      },
    },
  });
}

// ── Inicialização ───────────────────────────────────────────
function popularSelectCraques() {
  const select = document.getElementById("select-craque");
  select.innerHTML = `<option value="">— Escolha o craque —</option>` +
    estado.craques.map((c) => `<option value="${c.id}">${c.bandeira} ${c.nome} (${c.selecao})</option>`).join("");
}

function init() {
  popularSelectCraques();
  atualizarFiltroHistorico();
  renderizarCartoes();
  renderizarHistorico();

  // Event listeners
  document.getElementById("form-compra").addEventListener("submit", registrarCompra);
  document.getElementById("select-craque").addEventListener("change", atualizarInfoCraque);
  document.getElementById("filtro-historico").addEventListener("change", renderizarHistorico);

  // Animação de entrada
  document.querySelectorAll(".craque-card").forEach((card, i) => {
    card.style.animationDelay = `${i * 0.07}s`;
  });
}

document.addEventListener("DOMContentLoaded", init);

// ── Relatório Final ─────────────────────────────────────────
function gerarTextoRelatorio() {
  const agora = new Date();
  const dataHora = agora.toLocaleString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit"
  });

  const totalJogadores = estado.craques.reduce((acc, c) => acc + c.jogadores.length, 0);
  const totalGasto = estado.craques.reduce((acc, c) => acc + (SALDO_INICIAL - c.saldo), 0);
  const craquesMaisGastou = [...estado.craques].sort((a, b) => (SALDO_INICIAL - b.saldo) - (SALDO_INICIAL - a.saldo))[0];
  const craqueMaisJogadores = [...estado.craques].sort((a, b) => b.jogadores.length - a.jogadores.length)[0];
  const craqueMaisRico = [...estado.craques].sort((a, b) => b.saldo - a.saldo)[0];

  const linha = "═".repeat(48);
  const linhafina = "─".repeat(48);

  let txt = "";
  txt += `${linha}\n`;
  txt += `       ⚽  COPA UNASP 2026 — LEILÃO FINAL  ⚽\n`;
  txt += `${linha}\n`;
  txt += `  📅 Data: ${dataHora}\n`;
  txt += `${linhafina}\n\n`;

  txt += `📊 RESUMO GERAL\n`;
  txt += `${linhafina}\n`;
  txt += `  💰 Total movimentado : ${formatarCreditos(totalGasto)}\n`;
  txt += `  ⚽ Jogadores leiloados: ${totalJogadores}\n`;
  txt += `  🏆 Mais rico          : ${craqueMaisRico.bandeira} ${craqueMaisRico.nome} (${formatarCreditos(craqueMaisRico.saldo)} restante)\n`;
  txt += `  🛒 Mais gastou        : ${craquesMaisGastou.bandeira} ${craquesMaisGastou.nome} (${formatarCreditos(SALDO_INICIAL - craquesMaisGastou.saldo)} gastos)\n`;
  txt += `  📋 Maior elenco       : ${craqueMaisJogadores.bandeira} ${craqueMaisJogadores.nome} (${craqueMaisJogadores.jogadores.length} jogador${craqueMaisJogadores.jogadores.length !== 1 ? "es" : ""})\n\n`;

  txt += `${linha}\n`;
  txt += `           🗂️  ELENCOS POR CRAQUE\n`;
  txt += `${linha}\n\n`;

  const ordenados = [...estado.craques].sort((a, b) => (SALDO_INICIAL - b.saldo) - (SALDO_INICIAL - a.saldo));

  ordenados.forEach((craque, idx) => {
    const gasto = SALDO_INICIAL - craque.saldo;
    const pct = calcularPorcentagem(craque.saldo).toFixed(1);
    const medalha = idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `${idx + 1}º`;

    txt += `${medalha} ${craque.bandeira} ${craque.nome.toUpperCase()} — ${craque.selecao}\n`;
    txt += `   💵 Saldo restante : ${formatarCreditos(craque.saldo)} (${pct}%)\n`;
    txt += `   💸 Total gasto    : ${formatarCreditos(gasto)}\n`;
    txt += `   👥 Jogadores (${craque.jogadores.length})\n`;

    if (craque.jogadores.length === 0) {
      txt += `      • Nenhum jogador comprado\n`;
    } else {
      craque.jogadores.forEach((j) => {
        const posTag = j.posicao ? `[${j.posicao}]`.padEnd(8) : "        ";
        txt += `      • ${posTag} ${j.nome.padEnd(20)} ${formatarCreditos(j.valor)}\n`;
      });
    }
    txt += `\n`;
  });

  txt += `${linha}\n`;
  txt += `    Sistema de Leilão — Copa UNASP 2026 ⚽\n`;
  txt += `${linha}\n`;

  return txt;
}

function abrirRelatorio() {
  const texto = gerarTextoRelatorio();
  document.getElementById("relatorio-texto").textContent = texto;
  document.getElementById("copiado-msg").style.opacity = "0";
  document.getElementById("modal-relatorio").classList.add("ativo");
  document.body.style.overflow = "hidden";
}

function fecharRelatorio() {
  document.getElementById("modal-relatorio").classList.remove("ativo");
  document.body.style.overflow = "";
}

function fecharModalFora(e) {
  if (e.target.id === "modal-relatorio") fecharRelatorio();
}

function copiarRelatorio() {
  const texto = document.getElementById("relatorio-texto").textContent;
  navigator.clipboard.writeText(texto).then(() => {
    const msg = document.getElementById("copiado-msg");
    msg.style.opacity = "1";
    setTimeout(() => msg.style.opacity = "0", 2500);
  });
}