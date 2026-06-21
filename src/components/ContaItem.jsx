import { formatarMoeda, formatarData } from '../utils/formatters'
import { situacaoDaConta } from '../utils/dateUtils'

const ROTULOS_SITUACAO = {
  pago: { texto: 'Pago', classe: 'situacao-pago' },
  atrasada: { texto: 'Atrasada', classe: 'situacao-atrasada' },
  vence_hoje: { texto: 'Vence hoje', classe: 'situacao-hoje' },
  vence_em_breve: { texto: 'Vence em breve', classe: 'situacao-em-breve' },
  pendente: { texto: 'Pendente', classe: 'situacao-pendente' },
}

const ROTULOS_TIPO = {
  fixo: 'Fixo',
  variavel: 'Variável',
  parcelado: 'Parcelado',
}

// Exibe uma conta na lista, com ações de marcar pago/pendente, editar e excluir.
export default function ContaItem({ conta, onAlternarStatus, onEditar, onExcluir }) {
  const situacao = situacaoDaConta(conta)
  const rotulo = ROTULOS_SITUACAO[situacao]

  return (
    <li className={`conta-item ${rotulo.classe}`}>
      <div className="conta-item-info">
        <div className="conta-item-topo">
          <span className="conta-item-nome">{conta.nome}</span>
          <span className={`selo ${rotulo.classe}`}>{rotulo.texto}</span>
        </div>
        <div className="conta-item-detalhes">
          <span>{conta.categoria}</span>
          <span>·</span>
          <span>{ROTULOS_TIPO[conta.tipo]}</span>
          <span>·</span>
          <span>Vence em {formatarData(conta.vencimento)}</span>
        </div>
      </div>

      <div className="conta-item-valor">{formatarMoeda(conta.valor)}</div>

      <div className="conta-item-acoes">
        <button
          type="button"
          className={`botao botao-pequeno ${conta.status === 'pago' ? 'botao-secundario' : 'botao-sucesso'}`}
          onClick={() => onAlternarStatus(conta.id)}
        >
          {conta.status === 'pago' ? 'Marcar pendente' : 'Marcar pago'}
        </button>
        <button
          type="button"
          className="botao botao-pequeno botao-secundario"
          onClick={() => onEditar(conta)}
        >
          Editar
        </button>
        <button
          type="button"
          className="botao botao-pequeno botao-perigo"
          onClick={() => onExcluir(conta.id)}
        >
          Excluir
        </button>
      </div>
    </li>
  )
}
