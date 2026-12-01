import { useState } from 'react'
import { validarLivro } from '../utils/livros'

export default function FormularioLivro({
    valores, editando, salvando, erro, onChange, onSalvar, onCancelar,
}) {
    const [erroLocal, setErroLocal] = useState(null)

    function enviar(event) {
        event.preventDefault()
        try {
            validarLivro(valores)
            setErroLocal(null)
            onSalvar()
        } catch (e) {
            setErroLocal(e.message)
        }
    }

    const mensagem = erroLocal || erro

    return (
        <form onSubmit={enviar} noValidate>
            <h3>{editando ? `Editar livro: ${editando.titulo}` : 'Novo livro'}</h3>

            <label>
                Título:
                <input
                    type="text"
                    value={valores.titulo}
                    onChange={(e) => onChange('titulo', e.target.value)}
                />
            </label>

            <label>
                Autor:
                <input
                    type="text"
                    value={valores.autor}
                    onChange={(e) => onChange('autor', e.target.value)}
                />
            </label>

            <label>
                Editora:
                <input
                    type="text"
                    value={valores.editora}
                    onChange={(e) => onChange('editora', e.target.value)}
                />
            </label>

            <label>
                Exemplares:
                <input
                    type="number"
                    min="0"
                    value={valores.exemplares}
                    onChange={(e) => onChange('exemplares', e.target.value)}
                />
            </label>

            <button type="submit" disabled={salvando}>
                {salvando ? 'Salvando...' : editando ? 'Salvar' : 'Adicionar'}
            </button>
            {editando && (
                <button type="button" onClick={onCancelar} disabled={salvando}>
                    Cancelar
                </button>
            )}

            {mensagem && <p role="alert">{mensagem}</p>}
        </form>
    )
}