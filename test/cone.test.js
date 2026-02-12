const Cone = require("../model/cone")

describe("Teste da classe cone", () =>{
    test("Teste de Calcular Area", () =>{
        const raio = 3, altura = 3
        const cone = new Cone(raio, altura)
        const resposta = 28.274
        // const resposta = 28.774

        expect(cone.calcularArea()).toBeCloseTo(resposta, 3)
    })
    test("Teste calcular Volume", () =>{
        const raio = 3, altura = 3
        const cone = new Cone(raio, altura)
        const area = cone.calcularArea()
        const resposta = 28.274

        expect(cone.calcularVolume()).toBeCloseTo(resposta, 3)
    })
})