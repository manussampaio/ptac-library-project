export default function CartaoLivro({ livro, excluindo, onEditar, onExcluir }) {
    return (
        <article>
            <h3>{livro.titulo}</h3>
            <p>Autor: {livro.autor}</p>
            <p>Editora: {livro.editora}</p>
            <p>Exemplares: {livro.exemplares}</p>
            {onEditar && <button onClick={() => onEditar(livro)}>Editar</button>}
            {onExcluir && (
                <button onClick={() => onExcluir(livro.id)} disabled={excluindo}>
                    {excluindo ? 'Excluindo...' : 'Excluir'}
                </button>
            )}
        </article>
    )
}