import { useState } from 'react'
import { CATEGORIAS, TIPOS } from '../utils/constants'

const CONTA_VAZIA = {
  nome: '',
  valor: '',
  categoria: CATEGORIAS[0],
  vencimento: '',
  tipo: 'fixo',
  status: 'pendente',
}

// Formulário usado tanto para cadastrar uma conta nova quanto para editar uma existente.
// Quando `contaEditando` é passada, o formulário já vem preenchido com os dados dela.
function gerarId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export default function ContaForm({ contaEditando, mesSelecionado, onSalvar, onFechar }) {
  const contaInicial = contaEditando || {
    ...CONTA_VAZIA,
    vencimento: mesSelecionado ? `${mesSelecionado}-01` : '',
  }

  const [dados, setDados] = useState(contaInicial)

  function atualizarCampo(campo, valor) {
    setDados((anterior) => ({ ...anterior, [campo]: valor }))
  }

  function aoEnviar(evento) {
    evento.preventDefault()

    const valorNumerico = parseFloat(dados.valor)
    if (!dados.nome.trim() || isNaN(valorNumerico) || !dados.vencimento) return

    const contaFinal = {
      ...dados,
      valor: valorNumerico,
      id: contaEditando ? contaEditando.id : gerarId(),
    }

    onSalvar(contaFinal)
    onFechar()
  }

  return (
    <form className="formulario" onSubmit={aoEnviar}>
      <label htmlFor="nome">Nome da conta</label>
      <input
        id="nome"
        type="text"
        placeholder="Ex: Conta de luz"
        value={dados.nome}
        onChange={(e) => atualizarCampo('nome', e.target.value)}
        autoFocus
        required
      />

      <label htmlFor="valor">Valor (R$)</label>
      <input
        id="valor"
        type="number"
        min="0"
        step="0.01"
        placeholder="Ex: 150.00"
        value={dados.valor}
        onChange={(e) => atualizarCampo('valor', e.target.value)}
        required
      />

      <label htmlFor="categoria">Categoria</label>
      <select
        id="categoria"
        value={dados.categoria}
        onChange={(e) => atualizarCampo('categoria', e.target.value)}
      >
        {CATEGORIAS.map((categoria) => (
          <option key={categoria} value={categoria}>
            {categoria}
          </option>
        ))}
      </select>

      <label htmlFor="vencimento">Data de vencimento</label>
      <input
        id="vencimento"
        type="date"
        value={dados.vencimento}
        onChange={(e) => atualizarCampo('vencimento', e.target.value)}
        required
      />

      <label htmlFor="tipo">Tipo</label>
      <select
        id="tipo"
        value={dados.tipo}
        onChange={(e) => atualizarCampo('tipo', e.target.value)}
      >
        {TIPOS.map((tipo) => (
          <option key={tipo.value} value={tipo.value}>
            {tipo.label}
          </option>
        ))}
      </select>

      <label htmlFor="status">Status</label>
      <select
        id="status"
        value={dados.status}
        onChange={(e) => atualizarCampo('status', e.target.value)}
      >
        <option value="pendente">Pendente</option>
        <option value="pago">Pago</option>
      </select>

      <div className="formulario-acoes">
        <button type="button" className="botao botao-secundario" onClick={onFechar}>
          Cancelar
        </button>
        <button type="submit" className="botao botao-primario">
          {contaEditando ? 'Salvar alterações' : 'Adicionar conta'}
        </button>
      </div>
    </form>
  )
}
