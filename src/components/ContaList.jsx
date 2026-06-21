import { useMemo, useState } from 'react'
import ContaItem from './ContaItem'
import Filtros from './Filtros'
import EmptyState from './EmptyState'
import { situacaoDaConta } from '../utils/dateUtils'

const FILTROS_INICIAIS = { status: 'todas', categoria: 'todas', busca: '' }

// Lista principal de contas: aplica filtros de status, categoria e busca por nome.
export default function ContaList({ contas, onAlternarStatus, onEditar, onExcluir }) {
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)

  const contasFiltradas = useMemo(() => {
    return contas
      .filter((conta) => {
        if (filtros.status === 'todas') return true
        if (filtros.status === 'atrasada') return situacaoDaConta(conta) === 'atrasada'
        return conta.status === filtros.status
      })
      .filter((conta) => filtros.categoria === 'todas' || conta.categoria === filtros.categoria)
      .filter((conta) =>
        conta.nome.toLowerCase().includes(filtros.busca.trim().toLowerCase())
      )
      .sort((a, b) => a.vencimento.localeCompare(b.vencimento))
  }, [contas, filtros])

  return (
    <section className="secao">
      <h2 className="secao-titulo">Suas contas</h2>

      <Filtros filtros={filtros} onMudarFiltros={setFiltros} />

      {contas.length === 0 ? (
        <EmptyState
          mensagem="Você ainda não cadastrou nenhuma conta."
          dica="Clique em “Nova conta” para começar a organizar o seu mês."
        />
      ) : contasFiltradas.length === 0 ? (
        <EmptyState
          mensagem="Nenhuma conta encontrada com esses filtros."
          dica="Tente mudar o status, a categoria ou o termo buscado."
        />
      ) : (
        <ul className="conta-lista">
          {contasFiltradas.map((conta) => (
            <ContaItem
              key={conta.id}
              conta={conta}
              onAlternarStatus={onAlternarStatus}
              onEditar={onEditar}
              onExcluir={onExcluir}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
