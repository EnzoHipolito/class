const Cilindro = require("../model/cilindro")

describe("Teste da classe cilindro", () =>{
    test("Teste de Calcular Area", () =>{
        const raio = 3, altura = 3
        const cilindro = new Cilindro(raio, altura)
        const resposta = 28.274
        // const resposta = 28.774

        expect(cilindro.calcularArea()).toBeCloseTo(resposta, 3)
    })
    test("Teste calcular Volume", () =>{
        const raio = 3, altura = 3
        const cilindro = new Cilindro(raio, altura)
        const area = cilindro.calcularArea()
        const resposta = 28.274

        expect(cilindro.calcularArea()).toBeCloseTo(resposta, 3)
    })
})