import { CATEGORIAS } from '../utils/constants'

const OPCOES_STATUS = [
  { value: 'todas', label: 'Todas' },
  { value: 'pago', label: 'Pagas' },
  { value: 'pendente', label: 'Pendentes' },
  { value: 'atrasada', label: 'Atrasadas' },
]

// Controles de filtro (status + categoria) e busca por nome.
export default function Filtros({ filtros, onMudarFiltros }) {
  return (
    <div className="filtros">
      <div className="filtros-status">
        {OPCOES_STATUS.map((opcao) => (
          <button
            key={opcao.value}
            type="button"
            className={`filtro-chip ${filtros.status === opcao.value ? 'filtro-chip-ativo' : ''}`}
            onClick={() => onMudarFiltros({ ...filtros, status: opcao.value })}
          >
            {opcao.label}
          </button>
        ))}
      </div>

      <div className="filtros-linha">
        <select
          className="filtros-categoria"
          value={filtros.categoria}
          onChange={(e) => onMudarFiltros({ ...filtros, categoria: e.target.value })}
        >
          <option value="todas">Todas as categorias</option>
          {CATEGORIAS.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>

        <input
          type="text"
          className="filtros-busca"
          placeholder="Buscar conta pelo nome..."
          value={filtros.busca}
          onChange={(e) => onMudarFiltros({ ...filtros, busca: e.target.value })}
        />
      </div>
    </div>
  )
}
