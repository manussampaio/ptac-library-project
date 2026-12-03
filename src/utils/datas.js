export function formatarData(texto) {
  if (!texto) return "";
  return texto.slice(0, 10).split("-").reverse().join("/");
}
