import { describe, it, expect } from "vitest";
import { validarLivro, filtrarLivros } from "./livros";

const valido = {
  titulo: "Dom Casmurro",
  autor: "Machado de Assis",
  editora: "Principis",
  exemplares: 2,
};

const lista = [
  { id: "1", titulo: "Dom Casmurro" },
  { id: "2", titulo: "O Pequeno Príncipe" },
  { id: "3", titulo: "A Revolução dos Bichos" },
];

describe("validarLivro", () => {
  it("devolve true para um livro completo", () => {
    expect(validarLivro(valido)).toBe(true);
  });

  it("aceita exemplares como texto numérico", () => {
    expect(validarLivro({ ...valido, exemplares: "3" })).toBe(true);
  });

  it("lança erro quando o título está vazio", () => {
    expect(() => validarLivro({ ...valido, titulo: "" })).toThrow("título");
  });

  it("lança erro quando o título tem só espaços", () => {
    expect(() => validarLivro({ ...valido, titulo: "   " })).toThrow("título");
  });

  it("lança erro quando exemplares é negativo", () => {
    expect(() => validarLivro({ ...valido, exemplares: -1 })).toThrow(
      "exemplares",
    );
  });
});

describe("filtrarLivros", () => {
  it("filtra ignorando maiúsculas e minúsculas", () => {
    expect(filtrarLivros(lista, "DOM")).toEqual([lista[0]]);
  });

  it("devolve a lista inteira com termo vazio", () => {
    expect(filtrarLivros(lista, "   ")).toEqual(lista);
  });

  it("devolve lista vazia quando nada combina", () => {
    expect(filtrarLivros(lista, "xyz")).toEqual([]);
  });
});
