import { useEffect } from 'react'

// Modal simples e reutilizável. Fecha ao clicar fora ou pressionar Esc.
export default function Modal({ titulo, aberto, onFechar, children }) {
  useEffect(() => {
    function aoApertarTecla(evento) {
      if (evento.key === 'Escape') onFechar()
    }
    if (aberto) document.addEventListener('keydown', aoApertarTecla)
    return () => document.removeEventListener('keydown', aoApertarTecla)
  }, [aberto, onFechar])

  if (!aberto) return null

  return (
    <div className="modal-overlay" onClick={onFechar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-cabecalho">
          <h2>{titulo}</h2>
          <button
            type="button"
            className="modal-fechar"
            onClick={onFechar}
            aria-label="Fechar"
          >
            ×
          </button>
        </div>
        <div className="modal-corpo">{children}</div>
      </div>
    </div>
  )
}
