import { describe, it, expect } from "vitest";
import { validarEmprestimo } from "./emprestimos";

const valido = {
  livro: "6b0b4f67a5feb756ac9107a1",
  leitor: "6b0b4f49a5feb756ac91079f",
  dataEmprestimo: "2026-10-20",
  dataDevolucao: "2026-11-03",
};

describe("validarEmprestimo", () => {
  it("devolve true para um empréstimo completo", () => {
    expect(validarEmprestimo(valido)).toBe(true);
  });

  it("aceita devolução no mesmo dia do empréstimo", () => {
    expect(validarEmprestimo({ ...valido, dataDevolucao: "2026-10-20" })).toBe(
      true,
    );
  });

  it("lança erro quando não escolheu o livro", () => {
    expect(() => validarEmprestimo({ ...valido, livro: "" })).toThrow("livro");
  });

  it("lança erro quando não escolheu o leitor", () => {
    expect(() => validarEmprestimo({ ...valido, leitor: "" })).toThrow(
      "leitor",
    );
  });

  it("lança erro quando a devolução é antes do empréstimo", () => {
    expect(() =>
      validarEmprestimo({ ...valido, dataDevolucao: "2026-10-01" }),
    ).toThrow("antes");
  });
});
