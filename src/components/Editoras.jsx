import { useEffect, useState } from 'react'
import { apiGet, ApiError } from '../api.js'
import { formatarData } from '../utils/datas.js'

function mensagemDeErro(e) {
    if (e instanceof ApiError) return e.message
    return 'Falha de rede: ' + e.message
}

export default function Editoras() {
    const [editoras, setEditoras] = useState([])
    const [loading, setLoading] = useState(true)
    const [erro, setErro] = useState(null)
    const [busca, setBusca] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        async function buscar() {
            setLoading(true)
            setErro(null)
            try {
                const data = await apiGet('/editoras', { signal: controller.signal })
                setEditoras(data)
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

    const termo = busca.trim().toLowerCase()
    const visiveis = termo
        ? editoras.filter((e) => e.nome.toLowerCase().includes(termo))
        : editoras

    return (
        <section className="lista">
            <h2>Editoras ({visiveis.length})</h2>

            <input
                type="search"
                placeholder="Buscar por nome..."
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
            />

            {loading && <p>Carregando editoras...</p>}
            {erro && <p>Erro: {erro}</p>}
            {!loading && !erro && editoras.length === 0 && <p>Nenhuma editora cadastrada.</p>}

            <div className="cartoes">
                {visiveis.map((e) => (
                    <article key={e.id}>
                        <h3>{e.nome}</h3>
                        <p>E-mail: {e.email}</p>
                        <p>Telefone: {e.telefone}</p>
                        <p>Cidade: {e.cidade}</p>
                    </article>
                ))}
            </div>
        </section>
    )
}