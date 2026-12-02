import "./App.css";
import CrudLivros from "./components/CrudLivros.jsx";

export default function App() {
  return (
    <div className="pagina">
      <main className="app">
        <header className="cabecalho">
          <h1>Biblioteca</h1>
          <span>PTAC4 | acervo de livros</span>
        </header>
        <CrudLivros />
      </main>
    </div>
  );
}
