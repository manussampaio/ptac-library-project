export function validarLivro({ titulo, autor, editora, exemplares }) {
    if (!titulo?.trim()) throw new Error('Informe o título.')
    if (!autor?.trim()) throw new Error('Informe o autor.')
    if (!editora?.trim()) throw new Error('Informe a editora.')
    const n = Number(exemplares)
    if (exemplares === '' || exemplares == null || !Number.isInteger(n) || n < 0) {
        throw new Error('Informe um número de exemplares válido.')
    }
    return true
}

export function filtrarLivros(lista, termo) {
    const t = termo.trim().toLowerCase()
    if (!t) return lista
    return lista.filter((l) => l.titulo.toLowerCase().includes(t))
}