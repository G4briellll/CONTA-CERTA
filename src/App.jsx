import { useMemo, useState } from 'react'
import Dashboard from './components/Dashboard'
import ContaList from './components/ContaList'
import ResumoCategorias from './components/ResumoCategorias'
import Modal from './components/Modal'
import RendaForm from './components/RendaForm'
import ContaForm from './components/ContaForm'
import { useLocalStorage } from './hooks/useLocalStorage'
import { STORAGE_KEYS, STATUS } from './utils/constants'
import { contaPertenceAoMes, formatarMesAno, obterMesAtual } from './utils/monthUtils'

export default function App() {
  const [renda, setRenda] = useLocalStorage(STORAGE_KEYS.RENDA, 0)
  const [contas, setContas] = useLocalStorage(STORAGE_KEYS.CONTAS, [])
  const [mesSelecionado, setMesSelecionado] = useState(obterMesAtual())

  const contasDoMes = useMemo(
    () => contas.filter((conta) => contaPertenceAoMes(conta, mesSelecionado)),
    [contas, mesSelecionado]
  )

  const [modalRendaAberto, setModalRendaAberto] = useState(false)
  const [modalContaAberto, setModalContaAberto] = useState(false)
  const [contaEditando, setContaEditando] = useState(null)

  function adicionarOuEditarConta(contaNova) {
    setContas((anteriores) => {
      const jaExiste = anteriores.some((c) => c.id === contaNova.id)
      if (jaExiste) {
        return anteriores.map((c) => (c.id === contaNova.id ? contaNova : c))
      }
      return [...anteriores, contaNova]
    })
  }

  function alternarStatus(id) {
    setContas((anteriores) =>
      anteriores.map((conta) =>
        conta.id === id
          ? { ...conta, status: conta.status === STATUS.PAGO ? STATUS.PENDENTE : STATUS.PAGO }
          : conta
      )
    )
  }

  function excluirConta(id) {
    const confirmar = window.confirm('Tem certeza que deseja excluir esta conta?')
    if (!confirmar) return
    setContas((anteriores) => anteriores.filter((conta) => conta.id !== id))
  }

  function abrirEdicaoConta(conta) {
    setContaEditando(conta)
    setModalContaAberto(true)
  }

  function abrirNovaConta() {
    setContaEditando(null)
    setModalContaAberto(true)
  }

  return (
    <div className="pagina">
      <header className="cabecalho">
        <div className="cabecalho-conteudo">
          <div className="logo">
            <span className="logo-icone">$</span>
            <span className="logo-texto">ContaCerta</span>
          </div>
          <button type="button" className="botao botao-primario" onClick={abrirNovaConta}>
            + Nova conta
          </button>
        </div>
      </header>

      <main className="conteudo">
        <section className="secao periodo-card">
          <div>
            <span className="periodo-rotulo">Mês selecionado</span>
            <h1 className="periodo-titulo">{formatarMesAno(mesSelecionado)}</h1>
            <p className="periodo-descricao">
              Acompanhe renda, contas e vencimentos do mês escolhido.
            </p>
          </div>
          <div className="periodo-controles">
            <input
              type="month"
              value={mesSelecionado}
              onChange={(e) => setMesSelecionado(e.target.value)}
              aria-label="Selecionar mês"
            />
            <button
              type="button"
              className="botao botao-secundario"
              onClick={() => setMesSelecionado(obterMesAtual())}
            >
              Mês atual
            </button>
          </div>
        </section>

        <Dashboard renda={renda} contas={contasDoMes} onEditarRenda={() => setModalRendaAberto(true)} />

        <div className="grade-principal">
          <ContaList
            contas={contasDoMes}
            onAlternarStatus={alternarStatus}
            onEditar={abrirEdicaoConta}
            onExcluir={excluirConta}
          />
          <ResumoCategorias contas={contasDoMes} />
        </div>
      </main>

      <Modal
        titulo="Renda mensal"
        aberto={modalRendaAberto}
        onFechar={() => setModalRendaAberto(false)}
      >
        <RendaForm renda={renda} onSalvar={setRenda} onFechar={() => setModalRendaAberto(false)} />
      </Modal>

      <Modal
        titulo={contaEditando ? 'Editar conta' : 'Nova conta'}
        aberto={modalContaAberto}
        onFechar={() => setModalContaAberto(false)}
      >
        <ContaForm
          contaEditando={contaEditando}
          mesSelecionado={mesSelecionado}
          onSalvar={adicionarOuEditarConta}
          onFechar={() => setModalContaAberto(false)}
        />
      </Modal>
    </div>
  )
}
