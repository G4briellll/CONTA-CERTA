import { useMemo } from 'react'
import { formatarMoeda } from '../utils/formatters'
import { situacaoDaConta } from '../utils/dateUtils'

// Calcula os números do dashboard a partir da renda e da lista de contas.
function calcularResumo(renda, contas) {
  const totalGastos = contas.reduce((soma, conta) => soma + conta.valor, 0)
  const totalPagas = contas
    .filter((c) => c.status === 'pago')
    .reduce((soma, conta) => soma + conta.valor, 0)
  const totalPendentes = contas
    .filter((c) => c.status === 'pendente')
    .reduce((soma, conta) => soma + conta.valor, 0)
  const totalAtrasadas = contas.filter((c) => situacaoDaConta(c) === 'atrasada').length
  const saldo = renda - totalGastos

  return { totalGastos, totalPagas, totalPendentes, totalAtrasadas, saldo }
}

// Cards principais do topo da aplicação, com a visão geral do mês.
export default function Dashboard({ renda, contas, onEditarRenda }) {
  const resumo = useMemo(() => calcularResumo(renda, contas), [renda, contas])

  const cards = [
    { titulo: 'Renda mensal', valor: formatarMoeda(renda), classe: 'card-renda' },
    { titulo: 'Total de gastos', valor: formatarMoeda(resumo.totalGastos), classe: 'card-gastos' },
    {
      titulo: 'Saldo restante',
      valor: formatarMoeda(resumo.saldo),
      classe: resumo.saldo < 0 ? 'card-saldo-negativo' : 'card-saldo',
    },
    { titulo: 'Contas pagas', valor: formatarMoeda(resumo.totalPagas), classe: 'card-pagas' },
    { titulo: 'Contas pendentes', valor: formatarMoeda(resumo.totalPendentes), classe: 'card-pendentes' },
    { titulo: 'Contas atrasadas', valor: String(resumo.totalAtrasadas), classe: 'card-atrasadas' },
  ]

  return (
    <section className="secao">
      <div className="dashboard-cabecalho">
        <h2 className="secao-titulo">Visão geral do mês</h2>
        <button type="button" className="botao botao-link" onClick={onEditarRenda}>
          {renda ? 'Editar renda' : 'Informar renda'}
        </button>
      </div>

      <div className="cards-grade">
        {cards.map((card) => (
          <div key={card.titulo} className={`card ${card.classe}`}>
            <span className="card-titulo">{card.titulo}</span>
            <span className="card-valor">{card.valor}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
