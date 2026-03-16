# ⚽ Copa UNASP 2026 — Sistema de Leilão

> Sistema web para gerenciamento de leilão de jogadores em tempo real. Desenvolvido para a Copa UNASP 2026, funciona 100% no navegador, sem necessidade de servidor ou banco de dados.

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Funcionalidades](#-funcionalidades)
- [Como Usar](#-como-usar)
- [Estrutura de Arquivos](#-estrutura-de-arquivos)
- [Como Personalizar](#-como-personalizar)
- [Detalhes Técnicos](#-detalhes-técnicos)

---

## 🌐 Visão Geral

O sistema foi criado para ser usado **ao vivo durante o leilão**, com um operador registrando as compras conforme elas acontecem. Todos os dados ficam em memória no navegador — basta abrir o arquivo `index.html` e começar a usar.

**Não precisa de:**
- Servidor (Node, Apache, etc.)
- Banco de dados
- Conexão com internet (após carregamento inicial das fontes)
- Instalação de dependências

**Precisa apenas de:**
- Um navegador moderno (Chrome, Edge ou Firefox)
- Os 3 arquivos do projeto na estrutura correta

---

## ✨ Funcionalidades

### 🏷️ Registro de Compras
- Selecione o craque comprador via **dropdown** ou clicando diretamente no **cartão**
- Informe o nome do jogador, a **posição** (Fixo, Ala ou Pivô) e o valor
- O saldo é subtraído automaticamente ao confirmar
- Validação impede compra caso o valor ultrapasse o saldo disponível

### 🃏 Cartões dos Craques
- Grade 3×3 com um cartão por craque
- Cada cartão exibe: bandeira da seleção, saldo atual, barra de progresso e elenco completo
- A **cor da barra e do saldo** muda conforme o dinheiro acaba:
  - 🟢 Verde — acima de 50%
  - 🟡 Laranja — entre 20% e 50%
  - 🔴 Vermelho — abaixo de 20%
- Jogadores listados com badge colorido da posição

### 📊 Gráfico Comparativo
- Gráfico de barras mostrando o saldo de todos os craques lado a lado
- Atualizado em tempo real a cada compra registrada

### 📋 Histórico de Compras
- Tabela com todas as compras em ordem cronológica reversa (mais recente no topo)
- Colunas: Craque, Seleção, Jogador, Posição, Valor, Hora
- **Filtro por craque** para visualizar apenas as compras de um participante específico

### 📈 Barra de Estatísticas
Exibida no topo da página, atualizada automaticamente:
| Estatística | Descrição |
|---|---|
| Total Gasto | Soma de todos os créditos gastos no leilão |
| Jogadores Comprados | Quantidade total de jogadores leiloados |
| Média de Saldo | Média dos saldos restantes de todos os craques |
| Mais Rico | Craque com maior saldo disponível no momento |

### 📄 Relatório Final
- Botão **"Gerar Relatório Final do Leilão"** no rodapé da página
- Abre um modal com texto formatado contendo:
  - Resumo geral (total movimentado, jogadores, destaques)
  - Ranking dos elencos ordenado por quem mais gastou (🥇🥈🥉)
  - Lista de cada jogador com posição e valor pago
- Botão **"Copiar Texto"** para colar direto no WhatsApp ou qualquer grupo

---

## 🚀 Como Usar

### 1. Abrir o sistema
Baixe os arquivos, mantenha a estrutura de pastas e abra o `index.html` em um navegador moderno. Nenhuma configuração adicional é necessária.

### 2. Registrar uma compra

**Opção A — pelo formulário:**
1. No painel **"Registrar Compra"**, selecione o craque no dropdown
2. Digite o nome do jogador
3. Clique na posição: **🧱 Fixo**, **⚡ Ala** ou **🎯 Pivô**
4. Informe o valor em créditos
5. Clique em **"⚽ REGISTRAR COMPRA"**

**Opção B — pelo cartão:**
1. Role até a grade de cartões
2. Clique em **"Selecionar para Compra"** no cartão do craque desejado
3. A página rola automaticamente para o formulário com o craque já selecionado
4. Preencha os demais campos e registre

### 3. Acompanhar o leilão
- Os cartões atualizam instantaneamente após cada compra
- O gráfico e a barra de stats também são atualizados em tempo real
- Consulte o histórico para ver todas as transações

### 4. Gerar o relatório final
1. Após encerrar o leilão, clique no botão roxo **"📄 Gerar Relatório Final do Leilão"**
2. Leia o relatório no modal
3. Clique em **"📋 Copiar Texto"** para copiar tudo para a área de transferência
4. Cole no grupo do WhatsApp, e-mail ou onde preferir

> ⚠️ **Atenção:** os dados ficam apenas na memória do navegador. Se a página for recarregada, todas as compras são perdidas. Gere o relatório antes de fechar!

---

## 📁 Estrutura de Arquivos

```
copa-unasp-2026/
│
├── index.html          # Página principal — estrutura e layout
│
├── css/
│   └── style.css       # Todos os estilos — tema, cartões, modal, responsivo
│
└── js/
    └── main.js         # Toda a lógica — dados, registro, relatório, gráfico
```

> A pasta `img/brasoes/` é opcional — o sistema usa emojis de bandeiras por padrão, não são necessárias imagens externas.

---

## 🎨 Como Personalizar

Toda a personalização é feita no arquivo **`js/main.js`**. Não é necessário mexer no HTML ou CSS para as configurações mais comuns.

---

### 👤 Alterar os Craques

Localize o array `CRAQUES` no início de `main.js` (por volta da linha 9) e edite os dados de cada craque:

```js
const CRAQUES = [
  {
    id: 1,                      // ← ID único, não repita
    nome: "Araribóia",          // ← Nome do craque
    selecao: "Brasil",          // ← Nome da seleção (apenas visual)
    bandeira: "🇧🇷",            // ← Emoji da bandeira
    cor: "#009C3B",             // ← Cor primária da seleção (barra no topo do cartão)
    corSec: "#FFDF00",          // ← Cor secundária da seleção
    emoji: "⚽",                // ← Emoji decorativo no cartão
  },
  // ... demais craques
];
```

**Como encontrar o emoji da bandeira:** pesquise pelo nome do país em [emojipedia.org](https://emojipedia.org) ou simplesmente copie de qualquer mensagem de WhatsApp.

**Como encontrar o código da cor:** use o [Google Color Picker](https://g.co/kgs/colorpicker) ou sites como [coolors.co](https://coolors.co).

---

### ➕ Adicionar ou Remover Craques

**Para adicionar** um novo craque, insira um novo objeto no array `CRAQUES` com um `id` único:

```js
{
  id: 10,               // ← Use o próximo número disponível
  nome: "Novo Craque",
  selecao: "México",
  bandeira: "🇲🇽",
  cor: "#006847",
  corSec: "#CE1126",
  emoji: "🦅",
},
```

**Para remover**, apague o objeto correspondente do array. O sistema se ajusta automaticamente — a grade de cartões, o dropdown, o gráfico e o relatório são todos gerados dinamicamente.

> 💡 A grade usa CSS Grid e se adapta ao número de craques. Para um número diferente de 9, considere ajustar o `grid-template-columns` em `style.css` (busque por `.grid-craques`).

---

### 💰 Alterar o Saldo Inicial

Na linha 7 de `main.js`, altere o valor da constante:

```js
const SALDO_INICIAL = 100000;  // ← Mude para o valor desejado
```

Todos os craques receberão o novo saldo ao abrir o sistema. Os cálculos de porcentagem e relatório se ajustam automaticamente.

---

### 🎨 Alterar as Cores do Tema

As cores principais do sistema são definidas como variáveis CSS no início de `style.css`:

```css
:root {
  --vermelho: #E8003D;   /* Cor de destaque, botão registrar, badges */
  --azul:     #0033A0;   /* Header, gradientes de fundo               */
  --amarelo:  #FFD100;   /* Títulos, saldos, valores em destaque       */
  --roxo:     #6B1FA8;   /* Botão de relatório, gradientes            */
}
```

Altere qualquer valor hexadecimal para mudar a cor em todo o sistema de uma vez.

---

### 🏷️ Alterar as Posições

As posições disponíveis (Fixo, Ala, Pivô) estão no HTML em `index.html`. Para adicionar, remover ou renomear posições, localize o trecho abaixo e edite:

```html
<div class="posicao-btns">
  <button type="button" class="btn-posicao" data-posicao="Fixo" onclick="selecionarPosicao('Fixo')">🧱 Fixo</button>
  <button type="button" class="btn-posicao" data-posicao="Ala"  onclick="selecionarPosicao('Ala')">⚡ Ala</button>
  <button type="button" class="btn-posicao" data-posicao="Pivô" onclick="selecionarPosicao('Pivô')">🎯 Pivô</button>
</div>
```

Para cada nova posição adicionada, crie também um estilo de badge correspondente em `style.css`:

```css
/* Exemplo: nova posição "Goleiro" */
.posicao-goleiro {
  background: rgba(46, 204, 113, 0.15);
  border: 1px solid rgba(46, 204, 113, 0.4);
  color: #2ecc71;
}
```

E adicione o ícone na função `getPosicaoIcon` em `main.js`:

```js
function getPosicaoIcon(pos) {
  if (pos === "Fixo")    return "🧱";
  if (pos === "Ala")     return "⚡";
  if (pos === "Pivô")    return "🎯";
  if (pos === "Goleiro") return "🧤";  // ← nova posição
  return "⚽";
}
```

---

### 📝 Alterar o Título e Nome do Evento

No `index.html`, localize o header e edite os textos:

```html
<div class="header-logo">Copa<br>UNASP</div>   <!-- ← Logo/título principal -->

<h2>Sistema de Leilão — 2026</h2>              <!-- ← Subtítulo -->
<p>Gerencie as compras dos craques em tempo real</p>  <!-- ← Descrição -->
```

---

## 🔧 Detalhes Técnicos

| Item | Detalhe |
|---|---|
| Linguagens | HTML5, CSS3, JavaScript (ES6+) |
| Dependências externas | [Chart.js 4.4.1](https://www.chartjs.org/) (gráfico de barras) |
| Fontes | Google Fonts — Bebas Neue, Barlow, Barlow Condensed |
| Persistência | Nenhuma — dados em memória (RAM) |
| Compatibilidade | Chrome 90+, Edge 90+, Firefox 88+ |
| Responsividade | Desktop e tablet (3 colunas → 2 colunas → 1 coluna) |

### Funcionamento interno

Toda a aplicação segue um fluxo simples:

```
Ação do usuário
      ↓
Atualização do objeto em estado.craques[]
      ↓
renderizarCartoes() → reconstrói o DOM dos cartões
      ↓
atualizarChart()    → redesenha o gráfico
      ↓
atualizarStats()    → recalcula a barra de estatísticas
```

O objeto `estado` centraliza todos os dados em tempo de execução:

```js
estado = {
  craques: [          // Array com os 9 craques + saldo + jogadores
    {
      id, nome, selecao, bandeira, cor, corSec, emoji,
      saldo: 100000,
      jogadores: [
        { nome, posicao, valor, timestamp }
      ]
    }
  ],
  historicoGlobal: [], // Todas as compras em ordem cronológica reversa
  craquesSelecionado: null,
}
```

---

## 🤝 Créditos

Desenvolvido para a **Copa UNASP 2026**.

---

*Feito com ⚽ e muito JavaScript.*
