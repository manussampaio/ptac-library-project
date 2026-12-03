import { useState } from "react";
import "./App.css";
import CrudLivros from "./components/Livros.jsx";
import Editoras from "./components/Editoras.jsx";
import Leitores from "./components/Leitores.jsx";
import Emprestimos from "./components/Emprestimos.jsx";

const PAGINAS = ["Livros", "Editoras", "Leitores", "Empréstimos"];

export default function App() {
  const [pagina, setPagina] = useState("Livros");
  const [leitorId, setLeitorId] = useState("");

  function verEmprestimos(id) {
    setLeitorId(id);
    setPagina("Empréstimos");
  }

  function trocarPagina(p) {
    if (p !== "Empréstimos") setLeitorId("");
    setPagina(p);
  }

  return (
    <div className="pagina">
      <main className="app">
        <header className="cabecalho">
          <h1>Biblioteca</h1>

          <nav className="menu">
            {PAGINAS.map((p) => (
              <button
                key={p}
                className={p === pagina ? "ativo" : ""}
                onClick={() => trocarPagina(p)}
              >
                {p}
              </button>
            ))}
          </nav>
        </header>

        {pagina === "Livros" && <CrudLivros />}
        {pagina === "Editoras" && <Editoras />}
        {pagina === "Leitores" && (
          <Leitores onVerEmprestimos={verEmprestimos} />
        )}
        {pagina === "Empréstimos" && <Emprestimos leitorInicial={leitorId} />}
      </main>
    </div>
  );
}
