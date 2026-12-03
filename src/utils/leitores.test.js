import { describe, it, expect } from 'vitest'
import { validarLeitor, filtrarLeitores } from './leitores'

const valido = { nome: 'Ana Souza', endereco: 'Rua A, 10', telefone: '67999999999' }

const lista = [
    { id: '1', nome: 'Ana Souza' },
    { id: '2', nome: 'Pedro Oliveira' },
    { id: '3', nome: 'Mariana Costa' }
]

describe('validarLeitor', () => {
    it('devolve true para um leitor completo', () => {
        expect(validarLeitor(valido)).toBe(true)
    })

    it('lança erro quando o nome está vazio', () => {
        expect(() => validarLeitor({ ...valido, nome: '' })).toThrow('nome')
    })

    it('lança erro quando o endereço tem só espaços', () => {
        expect(() => validarLeitor({ ...valido, endereco: '   ' })).toThrow('endereço')
    })
})

describe('filtrarLeitores', () => {
    it('filtra ignorando maiúsculas e minúsculas', () => {
        expect(filtrarLeitores(lista, 'ANA')).toEqual([lista[0], lista[2]])
    })

    it('devolve a lista inteira com termo vazio', () => {
        expect(filtrarLeitores(lista, '   ')).toEqual(lista)
    })

    it('devolve lista vazia quando nada combina', () => {
        expect(filtrarLeitores(lista, 'xyz')).toEqual([])
    })
})