export function validarLeitor({ nome, endereco }) {
    if (!nome?.trim()) throw new Error('Informe o nome.')
    if (!endereco?.trim()) throw new Error('Informe o endereço.')
    return true
}

export function filtrarLeitores(lista, termo) {
    const t = termo.trim().toLowerCase()
    if (!t) return lista
    return lista.filter((l) => l.nome.toLowerCase().includes(t))
}