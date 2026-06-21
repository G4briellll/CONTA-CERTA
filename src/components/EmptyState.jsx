// Mensagem amigável exibida quando não há contas para mostrar.
export default function EmptyState({ mensagem, dica }) {
  return (
    <div className="estado-vazio">
      <p className="estado-vazio-mensagem">{mensagem}</p>
      {dica && <p className="estado-vazio-dica">{dica}</p>}
    </div>
  )
}
