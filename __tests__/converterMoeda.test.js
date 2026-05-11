const { converterMoeda } = require("../src/converterMoeda");

describe("Q4 – converterMoeda", () => {
  test("BRL para USD (padrão)", () => {
    expect(converterMoeda(100, "BRL")).toBe("R$ 100 = 17.54 USD");
  });
  test("BRL para EUR explícito", () => {
    expect(converterMoeda(100, "BRL", "EUR")).toBe("R$ 100 = 16.13 EUR");
  });
  test("BRL para GBP", () => {
    expect(converterMoeda(100, "BRL", "GBP")).toBe("R$ 100 = 14.08 GBP");
  });
  test("valor negativo → Valor inválido.", () => {
    expect(converterMoeda(-50, "BRL")).toBe("Valor inválido.");
  });
  test("valor zero → Valor inválido.", () => {
    expect(converterMoeda(0, "BRL")).toBe("Valor inválido.");
  });
  test("valor string → Valor inválido.", () => {
    expect(converterMoeda("100", "BRL")).toBe("Valor inválido.");
  });
  test("moeda origem diferente de BRL → Moeda de origem inválida.", () => {
    expect(converterMoeda(100, "USD")).toBe("Moeda de origem inválida.");
  });
  test("moeda destino inválida → Moeda de destino inválida.", () => {
    expect(converterMoeda(100, "BRL", "JPY")).toBe("Moeda de destino inválida.");
  });
});
