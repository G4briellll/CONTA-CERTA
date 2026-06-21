import { useMemo } from 'react'
import { formatarMoeda } from '../utils/formatters'
import EmptyState from './EmptyState'

// Agrupa o valor total gasto em cada categoria e mostra uma barra proporcional.
export default function ResumoCategorias({ contas }) {
  const resumo = useMemo(() => {
    const totais = {}
    let maiorValor = 0

    contas.forEach((conta) => {
      totais[conta.categoria] = (totais[conta.categoria] || 0) + conta.valor
      if (totais[conta.categoria] > maiorValor) maiorValor = totais[conta.categoria]
    })

    return Object.entries(totais)
      .map(([categoria, total]) => ({
        categoria,
        total,
        percentual: maiorValor > 0 ? (total / maiorValor) * 100 : 0,
      }))
      .sort((a, b) => b.total - a.total)
  }, [contas])

  return (
    <section className="secao">
      <h2 className="secao-titulo">Gastos por categoria</h2>

      {resumo.length === 0 ? (
        <EmptyState mensagem="Cadastre contas para ver o resumo por categoria." />
      ) : (
        <ul className="resumo-categorias">
          {resumo.map((item) => (
            <li key={item.categoria} className="resumo-categoria-item">
              <div className="resumo-categoria-cabecalho">
                <span>{item.categoria}</span>
                <span>{formatarMoeda(item.total)}</span>
              </div>
              <div className="resumo-categoria-barra-fundo">
                <div
                  className="resumo-categoria-barra-preenchimento"
                  style={{ width: `${item.percentual}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
