const { lancarDados } = require("../src/lancarDados");

describe("Q6 – lancarDados", () => {
  test("formato da string correto para n=5", () => {
    const resultado = lancarDados(5);
    expect(resultado.startsWith("Lançamentos: 5")).toBe(true);
    expect(resultado.includes("Soma:")).toBe(true);
    expect(resultado.includes("Maior:")).toBe(true);
    expect(resultado.includes("Menor:")).toBe(true);
  });
  test("soma dentro dos limites para n=10", () => {
    const resultado = lancarDados(10);
    const soma = Number(resultado.split("Soma: ")[1].split(" ")[0]);
    expect(soma).toBeGreaterThanOrEqual(10);
    expect(soma).toBeLessThanOrEqual(60);
  });
  test("maior entre 1 e 6", () => {
    const resultado = lancarDados(20);
    const maior = Number(resultado.split("Maior: ")[1].split(" ")[0]);
    expect(maior).toBeGreaterThanOrEqual(1);
    expect(maior).toBeLessThanOrEqual(6);
  });
  test("menor entre 1 e 6", () => {
    const resultado = lancarDados(20);
    const menor = Number(resultado.split("Menor: ")[1]);
    expect(menor).toBeGreaterThanOrEqual(1);
    expect(menor).toBeLessThanOrEqual(6);
  });
  test("n=1 → maior igual a menor", () => {
    const resultado = lancarDados(1);
    const maior = Number(resultado.split("Maior: ")[1].split(" ")[0]);
    const menor = Number(resultado.split("Menor: ")[1]);
    expect(maior).toBe(menor);
  });
  test("n=0 → Inválido.", () => {
    expect(lancarDados(0)).toBe("Inválido.");
  });
  test("n decimal → Inválido.", () => {
    expect(lancarDados(3.5)).toBe("Inválido.");
  });
  test("n string → Inválido.", () => {
    expect(lancarDados("5")).toBe("Inválido.");
  });
  test("n negativo → Inválido.", () => {
    expect(lancarDados(-3)).toBe("Inválido.");
  });
});
