const { calcularMulta } = require("../src/calcularMulta");

describe("Q5 – calcularMulta (debug)", () => {
  test("3 dias de atraso → soma 3x R$10", () => {
    expect(calcularMulta(100, 3)).toBe("Total: R$ 130.00");
  });
  test("1 dia de atraso → soma R$10", () => {
    expect(calcularMulta(200, 1)).toBe("Total: R$ 210.00");
  });
  test("0 dias de atraso → sem multa", () => {
    expect(calcularMulta(50, 0)).toBe("Total: R$ 50.00");
  });
  test("valorOriginal negativo → Valor inválido.", () => {
    expect(calcularMulta(-10, 3)).toBe("Valor inválido.");
  });
  test("diasAtraso negativo → Valor inválido.", () => {
    expect(calcularMulta(100, -1)).toBe("Valor inválido.");
  });
  test("valorOriginal string → Valor inválido.", () => {
    expect(calcularMulta("100", 3)).toBe("Valor inválido.");
  });
  test("diasAtraso string → Valor inválido.", () => {
    expect(calcularMulta(100, "3")).toBe("Valor inválido.");
  });
  test("retorna string, não number", () => {
    expect(typeof calcularMulta(100, 3)).toBe("string");
  });
  test("retorna 2 casas decimais", () => {
    expect(calcularMulta(100, 3)).toBe("Total: R$ 130.00");
  });
});