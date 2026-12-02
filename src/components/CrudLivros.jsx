import { useEffect, useRef, useState } from 'react'
import { apiGet, apiPost, apiPut, apiDelete, ApiError } from '../api.js'
import { filtrarLivros } from '../utils/livros.js'
import FormularioLivro from './FormularioLivros.jsx'
import CartaoLivro from './CartaoLivros.jsx'

const listarLivros = (signal) => apiGet('/livros', { signal })
const criarLivro = (dados) => apiPost('/livros', dados)
const atualizarLivro = (id, dados) => apiPut(`/livros/${id}`, dados)
const excluirLivro = (id) => apiDelete(`/livros/${id}`)

const FORM_VAZIO = { titulo: '', autor: '', editora: '', exemplares: '' }

function mensagemDeErro(e) {
    if (e instanceof ApiError) return e.message
    return 'Falha de rede: ' + e.message
}

export default function CrudLivros() {
    const [livros, setLivros] = useState([])
    const [loading, setLoading] = useState(true)
    const [erro, setErro] = useState(null)
    const [busca, setBusca] = useState('')

    const [editando, setEditando] = useState(null)
    const [form, setForm] = useState(FORM_VAZIO)
    const [salvando, setSalvando] = useState(false)
    const [erroForm, setErroForm] = useState(null)

    const [excluindoId, setExcluindoId] = useState(null)
    const [erroExclusao, setErroExclusao] = useState(null)

    const controllersRef = useRef(new Set())

    useEffect(() => {
        return () => {
            controllersRef.current.forEach((controller) => controller.abort())
            controllersRef.current.clear()
        }
    }, [])

    useEffect(() => {
        const controller = new AbortController()
        controllersRef.current.add(controller)

        async function buscarLivros() {
            setLoading(true)
            setErro(null)

            try {
                const data = await listarLivros(controller.signal)
                setLivros(data)
            } catch (e) {
                if (e.name === 'AbortError') return
                setErro(mensagemDeErro(e))
            } finally {
                controllersRef.current.delete(controller)
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        buscarLivros()

        return () => controller.abort()
    }, [])

    function editar(livro) {
        setEditando(livro)
        setForm({
            titulo: livro.titulo,
            autor: livro.autor,
            editora: livro.editora,
            exemplares: String(livro.exemplares),
        })
        setErroForm(null)
    }

    function limparForm() {
        setEditando(null)
        setForm(FORM_VAZIO)
        setErroForm(null)
    }

    function handleFormChange(campo, valor) {
        setForm((atual) => ({ ...atual, [campo]: valor }))
    }

    async function salvar() {
        setSalvando(true)
        setErroForm(null)

        const corpo = { ...form, exemplares: Number(form.exemplares) }

        if (editando) {
            const prev = livros

            setLivros((atuais) =>
                atuais.map((l) => (l.id === editando.id ? { ...l, ...corpo } : l))
            )

            try {
                const atualizado = await atualizarLivro(editando.id, corpo)
                setLivros((atuais) =>
                    atuais.map((l) =>
                        l.id === editando.id ? { ...l, ...corpo, ...atualizado } : l
                    )
                )
                limparForm()
            } catch (err) {
                setLivros(prev)
                setErroForm(mensagemDeErro(err))
            } finally {
                setSalvando(false)
            }
        } else {
            try {
                const criado = await criarLivro(corpo)
                setLivros((atuais) => [...atuais, { ...corpo, ...criado }])
                limparForm()
            } catch (err) {
                setErroForm(mensagemDeErro(err))
            } finally {
                setSalvando(false)
            }
        }
    }

    async function tentarExcluir(id) {
        const prev = livros

        setExcluindoId(id)
        setErroExclusao(null)
        setLivros(prev.filter((l) => l.id !== id))

        try {
            await excluirLivro(id)
        } catch (err) {
            setLivros(prev)
            setErroExclusao(mensagemDeErro(err))
        } finally {
            setExcluindoId(null)
        }
    }

    const visiveis = filtrarLivros(livros, busca)

    return (
        <div>
            <h2>Livros</h2>

            <FormularioLivro
                valores={form}
                editando={editando}
                salvando={salvando}
                erro={erroForm}
                onChange={handleFormChange}
                onSalvar={salvar}
                onCancelar={limparForm}
            />

            <input
                type="search"
                placeholder="Buscar por título..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
            />

            {loading && <p>Carregando livros...</p>}
            {erro && <p>Erro: {erro}</p>}
            {erroExclusao && <p>Erro ao excluir: {erroExclusao}</p>}

            {!loading && !erro && livros.length === 0 && <p>Nenhum livro cadastrado.</p>}
            {!loading && livros.length > 0 && visiveis.length === 0 && (
                <p>Nenhum livro encontrado para "{busca}".</p>
            )}

            <div>
                {visiveis.map((livro) => (
                    <CartaoLivro
                        key={livro.id}
                        livro={livro}
                        excluindo={excluindoId === livro.id}
                        onEditar={editar}
                        onExcluir={tentarExcluir}
                    />
                ))}
            </div>
        </div>
    )
}