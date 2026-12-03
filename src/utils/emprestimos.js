export function validarEmprestimo({
  livro,
  leitor,
  dataEmprestimo,
  dataDevolucao,
}) {
  if (!livro) throw new Error("Escolha o livro.");
  if (!leitor) throw new Error("Escolha o leitor.");
  if (!dataEmprestimo) throw new Error("Informe a data do empréstimo.");
  if (!dataDevolucao) throw new Error("Informe a data de devolução.");
  if (dataDevolucao < dataEmprestimo) {
    throw new Error("A devolução não pode ser antes do empréstimo.");
  }
  return true;
}
