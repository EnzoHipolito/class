const Cilindro = require('./model/cilindro')
const Cone = require('./model/cone')

function principal(){
    let cilindro = new Cilindro(2,2)
    let cone = new Cone(2,2)
    let areaCil = cilindro.calcularArea()
    let areaCone = cone.calcularArea()
    let volumeCil = cilindro.calcularVolume()
    let volumeCone = cone.calcularVolume()

    console.log(`O valor da área do cilindro é de: ${areaCil.toFixed(2)}`)
    console.log(`O valor da área do Cone é de: ${areaCone.toFixed(2)}`)
    console.log(`O valor do Volume do cilindro é de: ${volumeCil.toFixed(2)}`)
    console.log(`O valor do Volume do Cone é de: ${volumeCone.toFixed(2)}`)
}

principal()