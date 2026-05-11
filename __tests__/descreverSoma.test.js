const { descreverSoma } = require("../src/descreverSoma");

describe("Q1 – descreverSoma", () => {
  test("dois numbers positivos", () => {
    expect(descreverSoma(3, 7)).toBe("A soma de 3 e 7 é 10.");
  });
  test("numbers com resultado negativo", () => {
    expect(descreverSoma(-4, 2)).toBe("A soma de -4 e 2 é -2.");
  });
  test("primeiro é string → inválido", () => {
    expect(descreverSoma("3", 7)).toBe("Valores inválidos.");
  });
  test("segundo é boolean → inválido", () => {
    expect(descreverSoma(5, true)).toBe("Valores inválidos.");
  });
  test("ambos são strings → inválido", () => {
    expect(descreverSoma("a", "b")).toBe("Valores inválidos.");
  });
  test("null e number → inválido", () => {
    expect(descreverSoma(null, 5)).toBe("Valores inválidos.");
  });
});
