import { Produto } from "./produto.js";

export class Mercado{

    #nome;
    #cnpj;
    #endereco;
    #redeSocial;

    constructor(nome, cnpj, endereco, redeSocial){
        this.#nome = nome;
        this.#cnpj = cnpj;
        this.#endereco = endereco;
        this.#redeSocial = redeSocial;
        this.produtos = [];
    }

    get nome() {return this.#nome};
    set nome(nome) {this.#nome = nome};

    get cnpj() {return this.#cnpj};
    set cnpj(cnpj) {this.#cnpj = cnpj};

    get endereco() {return this.#endereco};
    set endereco(endereco) {this.#endereco = endereco};

    get redeSocial() {return this.#redeSocial};
    set redeSocial(redeSocial) {this.#redeSocial = redeSocial};

    adicionarProduto(produto){
        this.produtos.push(produto);
        return `Produto: ${produto.nome} foi adicionado!`;
    }

    excluirProduto(nome){
        let index = this.produtos.findIndex(produto => produto.nome === nome);
        if(index !== -1){
            this.produtos.splice(index,1);
        }
    }

    buscarProduto(codigo){
        const produto = this.produtos.find(produto => produto.codigo === codigo);
        if(produto === null){
            return `Não encontrado!`;
        }
        return produto;
    }

    encontrarProdutoMaisCaro(){
        if(this.produtos.length === 0) return null;

        let maisCaro = this.produtos[0];

        for(const prod of this.produtos){
            if(prod.preco > maisCaro.preco){
                maisCaro = prod;
            }
        }

        return maisCaro;
    }

    imprimirProdutos(){
        this.produtos.sort(function(a,b){
            return b.preco - a.preco;
        })

        if(this.produtos.length === 0){
            console.log('Não há produtos');
        } else {
            this.produtos.forEach((produto, index) => {
                console.log(`Produto ${index + 1}:`);
                console.log(`Código: ${produto.codigo}`);
                console.log(`Nome: ${produto.nome}`);
                console.log(`Descrição: ${produto.descricao}`);
                console.log(`Marca: ${produto.marca}`);
                console.log(`Quantidade: ${produto.quantidade}`);
                console.log(`Preço: R$${produto.preco}`);
                console.log(`\n`);
            });
        }
    }

    calcularValorMercado(){
        let total = 0;
        this.produtos.forEach(produto =>{
            total = produto.preco * produto.quantidade;
        });
        return total;
    }

    imprimir(){
        console.log(`Nome: ${this.#nome}`);
        console.log(`CNPJ: ${this.#cnpj}`);
        console.log(`Endereco: ${this.#endereco}`);
        console.log(`Rede Social: ${this.#redeSocial}`);
        console.log(`Valor total do mercado: R$: ${this.calcularValorMercado()}`);
        console.log(`Produtos do mercado`);
        console.log(`\n`);
        this.imprimirProdutos();
    }


}