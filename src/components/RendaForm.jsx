import { useState } from 'react'

// Pequeno formulário para informar ou editar a renda mensal do usuário.
export default function RendaForm({ renda, onSalvar, onFechar }) {
  const [valor, setValor] = useState(renda || '')

  function aoEnviar(evento) {
    evento.preventDefault()
    const numero = parseFloat(valor)
    if (isNaN(numero) || numero < 0) return
    onSalvar(numero)
    onFechar()
  }

  return (
    <form className="formulario" onSubmit={aoEnviar}>
      <label htmlFor="renda">Renda mensal (R$)</label>
      <input
        id="renda"
        type="number"
        min="0"
        step="0.01"
        placeholder="Ex: 3500.00"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        autoFocus
        required
      />
      <div className="formulario-acoes">
        <button type="button" className="botao botao-secundario" onClick={onFechar}>
          Cancelar
        </button>
        <button type="submit" className="botao botao-primario">
          Salvar renda
        </button>
      </div>
    </form>
  )
}
