import { useEffect, useState } from 'react'
import { apiGet, apiPost, apiPut, apiDelete, ApiError } from '../api.js'
import { validarLeitor, filtrarLeitores } from '../utils/leitores.js'

const FORM_VAZIO = { nome: '', endereco: '', telefone: '' }

function mensagemDeErro(e) {
    if (e instanceof ApiError) return e.message
    return 'Falha de rede: ' + e.message
}

export default function Leitores({ onVerEmprestimos }) {
    const [leitores, setLeitores] = useState([])
    const [loading, setLoading] = useState(true)
    const [erro, setErro] = useState(null)
    const [busca, setBusca] = useState('')

    const [editando, setEditando] = useState(null)
    const [form, setForm] = useState(FORM_VAZIO)
    const [salvando, setSalvando] = useState(false)
    const [erroForm, setErroForm] = useState(null)
    const [erroExclusao, setErroExclusao] = useState(null)

    useEffect(() => {
        const controller = new AbortController()

        async function buscar() {
            setLoading(true)
            setErro(null)
            try {
                const data = await apiGet('/leitores', { signal: controller.signal })
                setLeitores(data)
            } catch (e) {
                if (e.name === 'AbortError') return
                setErro(mensagemDeErro(e))
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        buscar()
        return () => controller.abort()
    }, [])

    // a lista só traz id e nome, então buscamos o leitor completo para editar
    async function editar(leitor) {
        setErroForm(null)
        try {
            const completo = await apiGet(`/leitores/${leitor.id}`)
            setEditando(leitor)
            setForm({
                nome: completo.nome ?? '',
                endereco: completo.endereco ?? '',
                telefone: completo.telefone ?? '',
            })
        } catch (e) {
            setErroForm(mensagemDeErro(e))
        }
    }

    function limparForm() {
        setEditando(null)
        setForm(FORM_VAZIO)
        setErroForm(null)
    }

    async function salvar(event) {
        event.preventDefault()
        setErroForm(null)

        try {
            validarLeitor(form) // lança erro antes de chamar a API
        } catch (e) {
            setErroForm(e.message)
            return
        }

        setSalvando(true)
        try {
            if (editando) {
                const atualizado = await apiPut(`/leitores/${editando.id}`, form)
                setLeitores((atuais) =>
                    atuais.map((l) =>
                        l.id === editando.id ? { ...l, ...form, ...atualizado } : l
                    )
                )
            } else {
                const criado = await apiPost('/leitores', form)
                setLeitores((atuais) => [...atuais, { ...form, ...criado }])
            }
            limparForm()
        } catch (e) {
            setErroForm(mensagemDeErro(e))
        } finally {
            setSalvando(false)
        }
    }

    async function excluir(id) {
        setErroExclusao(null)
        try {
            await apiDelete(`/leitores/${id}`)
            setLeitores((atuais) => atuais.filter((l) => l.id !== id))
        } catch (e) {
            setErroExclusao(mensagemDeErro(e))
        }
    }

    const visiveis = filtrarLeitores(leitores, busca)

    return (
        <div className="conteudo">
            <section className="painel">
                <form onSubmit={salvar} noValidate>
                    <h3>{editando ? `Editar leitor: ${editando.nome}` : 'Novo leitor'}</h3>

                    <label>
                        Nome:
                        <input
                            type="text"
                            value={form.nome}
                            onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        />
                    </label>

                    <label>
                        Endereço:
                        <input
                            type="text"
                            value={form.endereco}
                            onChange={(e) => setForm({ ...form, endereco: e.target.value })}
                        />
                    </label>

                    <label>
                        Telefone:
                        <input
                            type="text"
                            value={form.telefone}
                            onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                        />
                    </label>

                    <button type="submit" disabled={salvando}>
                        {salvando ? 'Salvando...' : editando ? 'Salvar' : 'Adicionar'}
                    </button>
                    {editando && (
                        <button type="button" onClick={limparForm} disabled={salvando}>
                            Cancelar
                        </button>
                    )}

                    {erroForm && <p role="alert">{erroForm}</p>}
                </form>
            </section>

            <section className="lista">
                <h2>Leitores ({visiveis.length})</h2>

                <input
                    type="search"
                    placeholder="Buscar por nome..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />

                {loading && <p>Carregando leitores...</p>}
                {erro && <p>Erro: {erro}</p>}
                {erroExclusao && <p>Erro ao excluir: {erroExclusao}</p>}
                {!loading && !erro && leitores.length === 0 && <p>Nenhum leitor cadastrado.</p>}
                {!loading && leitores.length > 0 && visiveis.length === 0 && (
                    <p>Nenhum leitor encontrado para "{busca}".</p>
                )}

                <div className="cartoes">
                    {visiveis.map((l) => (
                        <article key={l.id}>
                            <h3>{l.nome}</h3>
                            <button onClick={() => editar(l)}>Editar</button>
                            <button onClick={() => excluir(l.id)}>Excluir</button>
                            <button onClick={() => onVerEmprestimos(l.id)}>Ver Empréstimos</button>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    )
}