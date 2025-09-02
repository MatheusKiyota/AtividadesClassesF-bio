
class Produto {
  constructor(nome, preco, quantidade) {
    this.nome = nome;
    this .preco = preco;
    this.quantidade = quantidade;
  }
  //a
  valorTotal() {
    let Valor = this.preco * this.quantidade;
    return Valor;
  }

  //b
  atualizarQuant(quantidade) {
    return (this.quantidade += quantidade);
  }

  //c
  verificarDisponibilidade() {
    if (this.quantidade == 0) {
      return "Não Há produtos!";
    } else {
      return "Há produtos!";
    }
  }

  //d
  aplicarDesconto(preço) {
    return this.preco - preço;
  }

  //e
  calcularPreçoTotal(numeroDeprodutos) {
    return this.preco * numeroDeprodutos;
  }

  //f
  verificarDesconto(valorMinimo) {
    if (this.preco <= valorMinimo) {
      return "O produto está em promoção!";
    } else {
      return "O produto não está em promoção";
    }
  }
  //g
  removerEstoque(qtdRemover) {
    if (qtdRemover > this.quantidade) {
      this.quantidade - qtdRemover;
       return ("g) Quantidade inválida.");
    } else {
       return (`g) Unidades removidas: ${qtdRemover} `);
      
    }
  }

  //h
  aumentarPrecoPorcentual(porcentual) {
    let aumento = (this.preco * porcentual) / 100;
    return this.preco += aumento;
  }

  //i
  calcularPrecoUnitario() {
    if (this.quantidade > 0) {
      return this.preco / this.quantidade;
    } else {
      return 0;
    }
  }

  //j
  verificarEsoqMinimo(estoqueMin) {
    if (estoqueMin < 5) {
      return "Precisa-se repor o estoque!";
    } else {
      return "Não é necessário repor o estoque";
    }
  }

  //k
  duplicarEstoque() {
    return this.quantidade * 2;
  }

  //L
  calcularValorVenda(margemLucro) {
    let lucro = this.preco * (margemLucro / 100);
    return lucro + this.preco;
  }

  //m
  calcularValorTotalEstoque() {
    return this.preco * this.quantidade;
  }
  //n
  verificarEstoqueBaixo(limiar) {
    if (this.quantidade >= limiar) {
      return "Estoque abaixo do limiar";
    } else {
      return "Estoque acima do limiar";
    }
  }
  //o
  reiniciarEstoque() {
    return (this.quantidade = 0);
  }

  //p
  reabastecerEstoque(repor) {
    return this.quantidade + repor;
  }

  //q
  calcularValorMedio(){
   if (this.quantidade == 0){
    return ("Valor não compatível")
   } else {
    return this.preco / this.quantidade;
   }
  }

  //r
  calcularImposto(imposto){
    return this.preco * (1 + imposto / 100)
  }
}

//produtos
let carburador = new Produto("Carburador", 400, 20);
let bateria = new Produto("Bateria", 250, 5);
let velaDeIgnicao = new Produto("Vela de Ignição", 30, 12);
let amortecedor = new Produto("Amortecedor", 180, 8);
let filtroDeAr = new Produto("Filtro de Ar", 20, 15);
let correiaDentada = new Produto("Correia Dentada", 40, 10);
let oleoDeMotor = new Produto("Óleo de Motor", 50, 20);
let discoDeFreio = new Produto("Disco de Freio", 120, 500);
let pastilhaDeFreio = new Produto("Pastilha de Freio", 100, 10);
let lampadaFarol = new Produto("Lâmpada Farol", 10, 25);
let liquidoDeArrefecimento = new Produto("Líquido de Arrefecimento", 15, 18);
let filtroDeOleo = new Produto("Filtro de Óleo", 25, 14);
let embreagem = new Produto("Embreagem", 200, 4);
let radiador = new Produto("Radiador", 300, 2);
let palhetaDoLimpador = new Produto("Palheta do Limpador", 15, 6);
let sensorDeOxigenio = new Produto("Sensor de Oxigênio", 80, 9);
let termostato = new Produto("Termostato", 40, 11);
let correiaPolyV = new Produto("Correia Poly-V", 30, 13);

//imprimindo resultados
console.log("a) Valor total: " + bateria.valorTotal());

console.log("b) Quantidade atualizada: " + velaDeIgnicao.atualizarQuant(6));

console.log("c) " + amortecedor.verificarDisponibilidade());

console.log("d) Valor produto descontado " + filtroDeAr.aplicarDesconto(5));

console.log("e) Preço total: " + correiaDentada.calcularPreçoTotal(5));

console.log("f) " + oleoDeMotor.verificarDesconto(5));

console.log(discoDeFreio.removerEstoque(495));

console.log("h) Preço aumentado: "+ pastilhaDeFreio.aumentarPrecoPorcentual(40));

console.log("i) Preço unitário: " + lampadaFarol.calcularPrecoUnitario());

console.log("j) " + liquidoDeArrefecimento.verificarEsoqMinimo(4));

console.log("k) Estoque duplicado: " + filtroDeOleo.duplicarEstoque());

console.log("l) Valor da venda da embreagem: " + embreagem.calcularValorVenda(40));

console.log("m) Valor total do estoque: " + radiador.calcularValorTotalEstoque());

console.log("n) " + palhetaDoLimpador.verificarEstoqueBaixo(12));

console.log("o) Estoque reiniciado: " + sensorDeOxigenio.reiniciarEstoque());

console.log("p) Estoque reabastecido: " + termostato.reabastecerEstoque(200));

console.log("q) Valor médio: " + carburador.calcularValorMedio());

console.log("r) Imposto calculado: " + correiaPolyV.calcularImposto(50));


