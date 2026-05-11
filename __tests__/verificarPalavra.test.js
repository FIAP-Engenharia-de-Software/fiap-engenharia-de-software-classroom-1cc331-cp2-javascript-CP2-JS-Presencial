const { verificarPalavra } = require("../src/verificarPalavra");

describe("Q2 – verificarPalavra", () => {
  test("frase com menos de 5 caracteres → muito curta", () => {
    expect(verificarPalavra("Olá", "olá")).toBe("A frase é muito curta");
  });
  test("frase com exatamente 4 caracteres → muito curta", () => {
    expect(verificarPalavra("Java", "java")).toBe("A frase é muito curta");
  });
  test("espaços extras removidos antes de verificar comprimento", () => {
    expect(verificarPalavra("  Hi  ", "hi")).toBe("A frase é muito curta");
  });
  test("frase contém a palavra (mesmo case)", () => {
    expect(verificarPalavra("JavaScript é incrível", "JavaScript")).toBe(
      "A frase contém a palavra de busca"
    );
  });
  test("busca case insensitive → contém", () => {
    expect(verificarPalavra("JavaScript é incrível", "javascript")).toBe(
      "A frase contém a palavra de busca"
    );
  });
  test("espaços extras removidos antes da busca", () => {
    expect(verificarPalavra("  JavaScript é incrível  ", "javascript")).toBe(
      "A frase contém a palavra de busca"
    );
  });
  test("frase não contém a palavra", () => {
    expect(verificarPalavra("JavaScript é incrível", "python")).toBe(
      "A frase não contém a palavra de busca"
    );
  });
  test("frase com 5 caracteres exatos → verifica conteúdo", () => {
    expect(verificarPalavra("Hello", "hello")).toBe(
      "A frase contém a palavra de busca"
    );
  });
});