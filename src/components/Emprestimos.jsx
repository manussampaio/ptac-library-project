import { useEffect, useState } from "react";
import { apiGet, apiPost, apiPut, ApiError } from "../api.js";
import { formatarData } from "../utils/datas.js";
import { validarEmprestimo } from "../utils/emprestimos.js";

const FORM_VAZIO = {
  livro: "",
  leitor: "",
  dataEmprestimo: "",
  dataDevolucao: "",
};

function mensagemDeErro(e) {
  if (e instanceof ApiError) return e.message;
  return "Falha de rede: " + e.message;
}

export default function Emprestimos({ leitorInicial = "" }) {
  const [leitores, setLeitores] = useState([]);
  const [livros, setLivros] = useState([]);
  const [leitorId, setLeitorId] = useState(leitorInicial);
  const [emprestimos, setEmprestimos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);
  const [devolvendoId, setDevolvendoId] = useState(null);
  const [erroDevolucao, setErroDevolucao] = useState(null);

  const [form, setForm] = useState(FORM_VAZIO);
  const [salvando, setSalvando] = useState(false);
  const [erroForm, setErroForm] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function buscarBase() {
      try {
        const [dadosLeitores, dadosLivros] = await Promise.all([
          apiGet("/leitores", { signal: controller.signal }),
          apiGet("/livros", { signal: controller.signal }),
        ]);
        setLeitores(dadosLeitores);
        setLivros(dadosLivros);
      } catch (e) {
        if (e.name === "AbortError") return;
        setErro(mensagemDeErro(e));
      }
    }

    buscarBase();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!leitorId) {
      setEmprestimos([]);
      return;
    }
    const controller = new AbortController();

    async function buscarEmprestimos() {
      setLoading(true);
      setErro(null);
      try {
        const data = await apiGet(`/emprestimos/leitor/${leitorId}`, {
          signal: controller.signal,
        });
        setEmprestimos(data);
      } catch (e) {
        if (e.name === "AbortError") return;
        setErro(mensagemDeErro(e));
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    buscarEmprestimos();
    return () => controller.abort();
  }, [leitorId]);

  async function salvar(event) {
    event.preventDefault();
    setErroForm(null);

    try {
      validarEmprestimo(form); // lança erro antes de chamar a API
    } catch (e) {
      setErroForm(e.message);
      return;
    }

    setSalvando(true);
    try {
      const corpo = { ...form, devolvido: false };
      const criado = await apiPost("/emprestimos", corpo);

      if (form.leitor === leitorId) {
        // já estamos vendo esse leitor: só acrescenta na lista
        setEmprestimos((atuais) => [...atuais, { ...corpo, ...criado }]);
      } else {
        // muda para o leitor do empréstimo; o useEffect busca a lista dele
        setLeitorId(form.leitor);
      }
      setForm(FORM_VAZIO);
    } catch (e) {
      setErroForm(mensagemDeErro(e));
    } finally {
      setSalvando(false);
    }
  }

  async function devolver(id) {
    setDevolvendoId(id);
    setErroDevolucao(null);
    try {
      const atualizado = await apiPut(`/emprestimos/${id}`);
      setEmprestimos((atuais) =>
        atuais.map((emp) => (emp.id === id ? { ...emp, ...atualizado } : emp)),
      );
    } catch (e) {
      setErroDevolucao(mensagemDeErro(e));
    } finally {
      setDevolvendoId(null);
    }
  }

  function tituloDoLivro(id) {
    const livro = livros.find((l) => l.id === id);
    return livro ? livro.titulo : "Livro não encontrado";
  }

  return (
    <div className="conteudo">
      <section className="painel">
        <form onSubmit={salvar} noValidate>
          <h3>Novo empréstimo</h3>

          <label>
            Livro:
            <select
              value={form.livro}
              onChange={(e) => setForm({ ...form, livro: e.target.value })}
            >
              <option value="">Escolha um livro...</option>
              {livros.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.titulo}
                </option>
              ))}
            </select>
          </label>

          <label>
            Leitor:
            <select
              value={form.leitor}
              onChange={(e) => setForm({ ...form, leitor: e.target.value })}
            >
              <option value="">Escolha um leitor...</option>
              {leitores.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.nome}
                </option>
              ))}
            </select>
          </label>

          <label>
            Data do empréstimo:
            <input
              type="date"
              value={form.dataEmprestimo}
              onChange={(e) =>
                setForm({ ...form, dataEmprestimo: e.target.value })
              }
            />
          </label>

          <label>
            Data de devolução:
            <input
              type="date"
              value={form.dataDevolucao}
              onChange={(e) =>
                setForm({ ...form, dataDevolucao: e.target.value })
              }
            />
          </label>

          <button type="submit" disabled={salvando}>
            {salvando ? "Salvando..." : "Emprestar"}
          </button>

          {erroForm && <p role="alert">{erroForm}</p>}
        </form>
      </section>

      <section className="lista">
        <h2>Empréstimos por leitor</h2>

        <select value={leitorId} onChange={(e) => setLeitorId(e.target.value)}>
          <option value="">Escolha um leitor...</option>
          {leitores.map((l) => (
            <option key={l.id} value={l.id}>
              {l.nome}
            </option>
          ))}
        </select>

        {loading && <p>Carregando empréstimos...</p>}
        {erro && <p>Erro: {erro}</p>}
        {erroDevolucao && <p>Erro ao devolver: {erroDevolucao}</p>}
        {leitorId && !loading && !erro && emprestimos.length === 0 && (
          <p>Este leitor não tem empréstimos.</p>
        )}

        <div className="cartoes">
          {emprestimos.map((emp) => (
            <article key={emp.id}>
              <h3>{tituloDoLivro(emp.livro)}</h3>
              <p>Empréstimo: {formatarData(emp.dataEmprestimo)}</p>
              <p>Devolução prevista: {formatarData(emp.dataDevolucao)}</p>
              <p>Situação: {emp.devolvido ? "Devolvido" : "Em aberto"}</p>
              {!emp.devolvido && (
                <button
                  onClick={() => devolver(emp.id)}
                  disabled={devolvendoId === emp.id}
                >
                  {devolvendoId === emp.id ? "Devolvendo..." : "Devolver"}
                </button>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
