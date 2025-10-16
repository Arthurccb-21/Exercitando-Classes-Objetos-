class Carro {
    constructor(marca, modelo, ano) {
          this.marca = marca
          this.modelo = modelo
          this.ano = ano

    }
    
   escrever(){ console.log(`Marca: ${this.marca}; Modelo: ${this.modelo}; Ano: ${this.ano} `)
}
}


let informacoesCarro = new Carro ( " fiat", "Argo", 2020)
let informacoesCarro2 = new Carro ("Volkswagen", "Nivus", 2024)
informacoesCarro.escrever()
informacoesCarro2.escrever()
 