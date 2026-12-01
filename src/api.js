const BASE_URL = 'http://localhost:3333'

export class ApiError extends Error {
    constructor(status, statusText, message) {
        super(message || `${status} ${statusText}`)
        this.name = 'ApiError'
        this.status = status
        this.statusText = statusText
    }
}

const MENSAGENS = {
    400: 'Dados inválidos.',
    404: 'Livro não encontrado.',
    500: 'Erro no servidor. Tente novamente.',
}

async function requisicao(caminho, opcoes = {}) {
    const { signal, headers: headersDaChamada, body, ...resto } = opcoes

    const configuracoes = {
        ...resto,
        headers: { 'Content-Type': 'application/json', ...headersDaChamada },
        ...(signal ? { signal } : {}),
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    }

    const resp = await fetch(`${BASE_URL}${caminho}`, configuracoes)
    if (!resp.ok) {
        throw new ApiError(resp.status, resp.statusText, MENSAGENS[resp.status])
    }
    if (resp.status === 204) return null
    return await resp.json()
}

export const apiGet = (caminho, opcoes = {}) => requisicao(caminho, { method: 'GET', ...opcoes })
export const apiPost = (caminho, body, opcoes = {}) => requisicao(caminho, { method: 'POST', body, ...opcoes })
export const apiPut = (caminho, body, opcoes = {}) => requisicao(caminho, { method: 'PUT', body, ...opcoes })
export const apiDelete = (caminho, opcoes = {}) => requisicao(caminho, { method: 'DELETE', ...opcoes })