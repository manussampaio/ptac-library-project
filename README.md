# Biblioteca (PTAC4)

**Tema:** Biblioteca. O app gerencia o acervo de livros (cadastrar, editar, excluir, buscar) e consome o recurso `/livros` da nossa API Express + MongoDB.

Além do CRUD de livros, o front tem páginas extras que exploram o restante da API: **Editoras** (consulta com busca), **Leitores** (CRUD) e **Empréstimos** (cadastro, consulta por leitor e devolução).

> Trabalho prático de PTAC4. 
> Por Manuella Silva Sampaio e Giovana Barbosa - INFO 6B.

## API usada

API Express própria, feita no PTAS3 (MongoDB).

- **Base URL:** `http://localhost:3333`
- **Repositório da API:** `COLE AQUI O LINK DO REPOSITÓRIO DA API` (ou pasta `server/` neste repositório)
- **CORS:** liberado para `http://localhost:5173`
- As listas voltam como **array direto** (sem envelope `{ data, meta }`) e as rotas não usam o prefixo `/api/v1`.

## Recurso principal: livros

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/livros` | Lista os livros |
| POST | `/livros` | Cadastra um livro |
| PUT | `/livros/:id` | Atualiza um livro |
| DELETE | `/livros/:id` | Exclui um livro |

| Campo | Tipo | Observação |
| --- | --- | --- |
| `id` | string (24 hex) | Gerado pelo MongoDB |
| `titulo` | string | Obrigatório |
| `autor` | string | Obrigatório |
| `editora` | string | Obrigatório |
| `exemplares` | número | Inteiro maior ou igual a 0 |

## Rotas das páginas extras

| Página | Método e rota | Campos |
| --- | --- | --- |
| Editoras | `GET /editoras` | `id`, `nome`, `email`, `telefone`, `cidade` |
| Leitores | `GET /leitores` | `id`, `nome` |
| Leitores | `GET /leitores/:id` | `nome`, `endereco`, `telefone` |
| Leitores | `POST /leitores`, `PUT /leitores/:id`, `DELETE /leitores/:id` | `nome`, `endereco`, `telefone` |
| Empréstimos | `GET /emprestimos/leitor/:id` | `id`, `livro`, `leitor`, `dataEmprestimo`, `dataDevolucao`, `devolvido` |
| Empréstimos | `POST /emprestimos` | `livro` (id), `leitor` (id), `dataEmprestimo`, `dataDevolucao`, `devolvido` |
| Empréstimos | `PUT /emprestimos/:id` | Marca o empréstimo como devolvido |

## Como rodar

### API

Requer Node.js 18+ e MongoDB rodando em `localhost:27017`.

```bash
cd library-api-rest
npm install
npm start
```

A API sobe em `http://localhost:3333`.

### Cliente

```bash
npm install
npm run dev
```

Abra `http://localhost:5173`.

### Testes e build

```bash
npm test
npm run build
```

## Testes automatizados

Feitos com **Vitest** e **React Testing Library**.

| Arquivo | Tipo | O que testa |
| --- | --- | --- |
| `src/utils/livros.test.js` | Unidade | `validarLivro` (com `toThrow`) e `filtrarLivros` |
| `src/utils/leitores.test.js` | Unidade | `validarLeitor` (com `toThrow`) e `filtrarLeitores` |
| `src/utils/emprestimos.test.js` | Unidade | `validarEmprestimo` (com `toThrow`) |
| `src/utils/datas.test.js` | Unidade | `formatarData` |
| `src/components/CartaoLivro.test.jsx` | Componente | Renderização dos campos e botões |
| `src/components/FormularioLivro.test.jsx` | Componente | Mensagem de validação, modo edição e modo cadastro |

Os testes de componente não chamam a API: eles testam apenas a tela, com as props prontas.

## Estrutura

```
src/
  api.js                 helper de API (apiGet, apiPost, apiPut, apiDelete, ApiError)
  App.jsx                cabeçalho, menu e troca de página
  App.css
  components/
    CrudLivros.jsx       CRUD de livros
    FormularioLivro.jsx  formulário de criar e editar
    CartaoLivro.jsx      cartão de um livro
    Editoras.jsx
    Leitores.jsx
    Emprestimos.jsx
  utils/                 funções puras (validação, filtro, datas)
  test/setup.js
```

- **`src/api.js`** é o único arquivo que chama `fetch`. Ele centraliza a `BASE_URL`, o `Content-Type: application/json` e o tratamento de erro por status (`response.ok`, `ApiError` com mensagens como "Livro não encontrado." para 404).
- **Validação** (`validarLivro`) roda no formulário antes de qualquer requisição: se houver campo vazio, mostra a mensagem e não chama a API.
- **Busca** (`filtrarLivros`) filtra no cliente, sem nova requisição.
- O GET inicial usa `AbortController` e ignora o `AbortError`.

## NoSQL vs SQL

Exemplo de documento real devolvido pela API em `GET /livros`:

```json
{
  "id": "6b0b4b6a2c8fd47730cf251a",
  "titulo": "O Pequeno Príncipe",
  "exemplares": 3,
  "editora": "HarperCollins",
  "autor": "Antoine de Saint-Exupéry"
}
```

No MongoDB, um **documento** é um registro em formato JSON/BSON, como o livro acima, com seus campos e valores. Uma **coleção** é o conjunto de documentos do mesmo tipo (aqui, a coleção `livros`), parecida com uma tabela do SQL, mas sem um esquema fixo: cada documento poderia ter campos diferentes.

O identificador do MongoDB é o `_id`, um `ObjectId` de **24 caracteres hexadecimais** gerado pelo próprio banco. No SQL (e no JSONPlaceholder) o `id` costuma ser um **número inteiro sequencial** (1, 2, 3...). O `ObjectId` não é sequencial e pode ser gerado sem consultar o banco, o que ajuda em bancos distribuídos.

Na minha API, o `_id` do Mongo é convertido para texto com `toHexString()` e devolvido como `id`. Por isso o front usa `livro.id`, e não `livro._id`.

## Observações

- O CRUD completo exigido no enunciado é o de **livros**. Leitores também tem CRUD completo. Editoras é só consulta, e Empréstimos tem cadastro, consulta por leitor e devolução.
- Empréstimos guardam apenas os **ids** de livro e leitor, então a tela busca os livros para trocar o id pelo título.


