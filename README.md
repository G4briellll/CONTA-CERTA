# ContaCerta 💰

Organizador simples de contas, gastos e vencimentos para controlar cada mês — renda, contas a pagar, status de pagamento, vencimentos próximos e resumo por categoria em um só lugar.

Projeto feito com **React + Vite + JavaScript puro**, sem backend. Todos os dados ficam salvos no **LocalStorage** do seu navegador.

---

## 🚀 Como rodar o projeto

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).

```bash
# 1. Entre na pasta do projeto
cd contacerta

# 2. Instale as dependências
npm install

# 3. Rode o projeto em modo desenvolvimento
npm run dev
```

Depois disso, abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Outros comandos úteis:

```bash
npm run build     # gera a versão de produção na pasta dist/
npm run preview   # serve a versão de produção localmente, para testar
```

---

## 📁 Estrutura de pastas

```
contacerta/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                 # ponto de entrada do React
    ├── App.jsx                  # componente principal, junta tudo
    ├── styles/
    │   └── index.css            # estilos globais (CSS puro)
    ├── components/
    │   ├── Dashboard.jsx        # cards com o resumo do mês
    │   ├── ContaForm.jsx        # formulário de cadastro/edição de conta
    │   ├── ContaList.jsx        # lista de contas + filtros aplicados
    │   ├── ContaItem.jsx        # um item (linha) da lista de contas
    │   ├── Filtros.jsx          # botões de status, categoria e busca
    │   ├── ResumoCategorias.jsx # total gasto por categoria
    │   ├── RendaForm.jsx        # formulário para editar a renda mensal
    │   ├── Modal.jsx            # janela modal genérica e reutilizável
    │   └── EmptyState.jsx       # mensagem para quando não há contas
    ├── hooks/
    │   └── useLocalStorage.js   # hook que salva o estado no LocalStorage
    └── utils/
        ├── constants.js         # categorias, tipos e chaves do LocalStorage
        ├── formatters.js        # formata moeda (R$) e datas (dd/mm/yyyy)
        ├── monthUtils.js        # controla o mês selecionado e filtra contas por mês
        └── dateUtils.js         # calcula se uma conta está atrasada, vence hoje, etc.
```

---

## 🧠 Como cada parte funciona (explicação simples)


### 0. Seleção de mês — `monthUtils.js` + `App.jsx`
O projeto permite escolher um mês no topo da tela. O `App.jsx` mantém a lista completa de contas, mas envia para o Dashboard, lista e resumo apenas as contas cujo vencimento pertence ao mês selecionado. Isso deixa o controle mais realista, porque gastos de meses diferentes não se misturam.

```js
const contasDoMes = contas.filter((conta) => contaPertenceAoMes(conta, mesSelecionado))
```

### 1. Onde os dados ficam guardados — `useLocalStorage.js`
É um **hook customizado**, parecido com o `useState` do React, só que ele também lê e escreve no `localStorage` do navegador. Assim, toda vez que a renda ou a lista de contas muda, o React já salva automaticamente — e quando você recarrega a página, os dados continuam lá.

```js
const [contas, setContas] = useLocalStorage('contacerta_contas', [])
```

### 2. O "cérebro" da aplicação — `App.jsx`
É o componente principal. Ele guarda o estado da `renda` e das `contas`, e passa essas informações (e funções para alterá-las) para os componentes filhos. Funções importantes:
- `adicionarOuEditarConta` — se o `id` da conta já existe na lista, atualiza; senão, adiciona uma nova.
- `alternarStatus` — troca o status entre "pago" e "pendente".
- `excluirConta` — pede confirmação e remove a conta da lista.

### 3. Calculando atraso e vencimento — `dateUtils.js`
A função `situacaoDaConta(conta)` é o coração das cores e selos que você vê na lista. Ela compara a data de vencimento com a data de hoje e devolve uma destas situações:
- `pago` → já foi paga.
- `atrasada` → venceu e ainda não foi paga.
- `vence_hoje` → vence exatamente hoje.
- `vence_em_breve` → vence nos próximos 3 dias.
- `pendente` → ainda não venceu e não está perto disso.

Essa situação é usada tanto para colorir o item na lista (`ContaItem.jsx`) quanto para contar quantas contas estão atrasadas no `Dashboard.jsx`.

### 4. O Dashboard — `Dashboard.jsx`
Recebe `renda` e `contas` e calcula, com `useMemo` (para não recalcular sem necessidade), os totais: gastos, saldo, pagas, pendentes e atrasadas. Cada número vira um "card" colorido.

### 5. Cadastro de contas — `ContaForm.jsx`
Um único formulário serve tanto para **criar** quanto para **editar** uma conta: se a prop `contaEditando` for passada, o formulário já vem preenchido; senão, começa vazio. Ao salvar, ele gera um `id` único com `crypto.randomUUID()` (apenas para contas novas) e devolve o objeto pronto para o `App.jsx` guardar.

### 6. Filtros e busca — `Filtros.jsx` + `ContaList.jsx`
O `ContaList.jsx` guarda o estado dos filtros (status, categoria, busca) e usa `useMemo` para filtrar e ordenar a lista de contas sempre que algo muda — sem precisar mexer no estado original das contas.

### 7. Resumo por categoria — `ResumoCategorias.jsx`
Agrupa o valor total gasto em cada categoria usando `reduce`, e desenha uma barrinha proporcional ao valor da categoria mais cara, para dar uma noção visual rápida de onde o dinheiro está indo.

### 8. Estilo (CSS puro) — `styles/index.css`
Todo o visual usa **variáveis CSS** (`:root { --cor-primaria: ... }`), o que deixa fácil trocar cores no projeto inteiro mudando um único lugar. O layout principal usa `flexbox` e `grid`, com `@media queries` para se adaptar a telas pequenas (celular).

---

## 💡 Sugestões de melhorias futuras

- [ ] **Contas recorrentes automáticas**: ao marcar uma conta "fixa" como paga, gerar automaticamente a próxima do mês seguinte.
- [ ] **Parcelamento inteligente**: para contas do tipo "parcelado", gerar automaticamente todas as parcelas (ex: 1/12, 2/12...) de uma vez.
- [ ] **Gráficos**: adicionar um gráfico de pizza ou barras para visualizar os gastos por categoria (ex: com a biblioteca `recharts`).
- [x] **Filtro por mês**: permitir navegar entre meses e ver apenas as contas do período selecionado.
- [ ] **Backend real**: migrar do LocalStorage para uma API com banco de dados (Node + Express + PostgreSQL, por exemplo), permitindo acessar os dados de qualquer dispositivo.
- [ ] **Autenticação**: login para múltiplos usuários usarem o mesmo app com dados separados.
- [ ] **Notificações**: avisos (push ou e-mail) quando uma conta estiver perto de vencer.
- [ ] **Exportar dados**: botão para exportar as contas em PDF ou CSV.
- [ ] **Modo escuro**: tema dark usando as mesmas variáveis CSS já preparadas no projeto.
- [ ] **Testes automatizados**: adicionar testes unitários (Vitest) para as funções de `utils/`, que são puras e fáceis de testar.

---

Feito com React + Vite. Sem backend, sem complicação — só o essencial para organizar as contas do mês. ✅


## ✅ Revisão técnica

Esta versão foi revisada para compilar corretamente com `npm run build`. Também foi adicionado um fallback para geração de IDs caso o navegador não suporte `crypto.randomUUID()`.
