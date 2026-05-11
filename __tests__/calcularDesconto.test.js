const { calcularDesconto } = require("../src/calcularDesconto");

describe("Q3 – calcularDesconto", () => {
  test("desconto 20% em 100 → 80.00", () => {
    expect(calcularDesconto(100, 20)).toBe("De R$ 100 por R$ 80.00.");
  });
  test("desconto 10% em 49.9 → 44.91", () => {
    expect(calcularDesconto(49.9, 10)).toBe("De R$ 49.9 por R$ 44.91.");
  });
  test("desconto 0% → preço original", () => {
    expect(calcularDesconto(200, 0)).toBe("De R$ 200 por R$ 200.00.");
  });
  test("desconto 100% → 0.00", () => {
    expect(calcularDesconto(100, 100)).toBe("De R$ 100 por R$ 0.00.");
  });
  test("preco negativo → Preço inválido.", () => {
    expect(calcularDesconto(-10, 20)).toBe("Preço inválido.");
  });
  test("preco zero → Preço inválido.", () => {
    expect(calcularDesconto(0, 20)).toBe("Preço inválido.");
  });
  test("preco string → Preço inválido.", () => {
    expect(calcularDesconto("100", 20)).toBe("Preço inválido.");
  });
  test("desconto 110 → Desconto inválido.", () => {
    expect(calcularDesconto(100, 110)).toBe("Desconto inválido.");
  });
  test("desconto negativo → Desconto inválido.", () => {
    expect(calcularDesconto(100, -5)).toBe("Desconto inválido.");
  });
  test("desconto string → Desconto inválido.", () => {
    expect(calcularDesconto(100, "10")).toBe("Desconto inválido.");
  });
});
