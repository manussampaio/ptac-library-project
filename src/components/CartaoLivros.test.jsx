import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import CartaoLivro from "./CartaoLivros.jsx";

const livro = {
  id: "6b0b4f67a5feb756ac9107a1",
  titulo: "Dom Casmurro",
  autor: "Machado de Assis",
  editora: "Principis",
  exemplares: 2,
};

describe("CartaoLivro", () => {
  it("renderiza os campos do livro", () => {
    render(<CartaoLivro livro={livro} />);
    expect(screen.getByText("Dom Casmurro")).toBeInTheDocument();
    expect(screen.getByText(/Machado de Assis/)).toBeInTheDocument();
    expect(screen.getByText(/Principis/)).toBeInTheDocument();
    expect(screen.getByText(/Exemplares: 2/)).toBeInTheDocument();
  });

  it("não mostra os botões quando não recebe as funções", () => {
    render(<CartaoLivro livro={livro} />);
    expect(screen.queryByText("Editar")).not.toBeInTheDocument();
    expect(screen.queryByText("Excluir")).not.toBeInTheDocument();
  });
});
