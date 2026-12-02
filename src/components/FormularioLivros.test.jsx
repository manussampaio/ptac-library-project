import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FormularioLivro from "./FormularioLivros.jsx";

const VAZIO = { titulo: "", autor: "", editora: "", exemplares: "" };
const LIVRO = { id: "1", titulo: "Dom Casmurro" };

describe("FormularioLivro", () => {
  it("mostra mensagem de validação ao enviar vazio", () => {
    render(
      <FormularioLivro
        valores={VAZIO}
        editando={null}
        salvando={false}
        erro={null}
        onChange={() => {}}
        onSalvar={() => {}}
        onCancelar={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));
    expect(screen.getByText("Informe o título.")).toBeInTheDocument();
  });

  it("não mostra mensagem de erro antes de enviar", () => {
    render(
      <FormularioLivro
        valores={VAZIO}
        editando={null}
        salvando={false}
        erro={null}
        onChange={() => {}}
        onSalvar={() => {}}
        onCancelar={() => {}}
      />,
    );
    expect(screen.queryByText("Informe o título.")).not.toBeInTheDocument();
  });

  it("mostra o botão Salvar no modo edição", () => {
    render(
      <FormularioLivro
        valores={VAZIO}
        editando={LIVRO}
        salvando={false}
        erro={null}
        onChange={() => {}}
        onSalvar={() => {}}
        onCancelar={() => {}}
      />,
    );
    expect(screen.getByRole("button", { name: "Salvar" })).toBeInTheDocument();
    expect(screen.getByText("Cancelar")).toBeInTheDocument();
  });

  it("não mostra o botão Cancelar no modo cadastro", () => {
    render(
      <FormularioLivro
        valores={VAZIO}
        editando={null}
        salvando={false}
        erro={null}
        onChange={() => {}}
        onSalvar={() => {}}
        onCancelar={() => {}}
      />,
    );
    expect(screen.queryByText("Cancelar")).not.toBeInTheDocument();
  });
});
