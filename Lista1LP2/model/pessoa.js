export class Pessoa{

    #nome
    #endereco
    #rendaMensal

    constructor(nome, endereco, renda){
        this.#nome = nome;
        this.#endereco = endereco;
        this.#rendaMensal = renda;
    }

    get nome() {return this.#nome};
    set nome(nome) {this.#nome = nome};

    get endereco() {return this.#endereco};
    set endereco(endereco) {this.#endereco = endereco};

    get rendaMensal() {return this.#rendaMensal};
    set rendaMensal(renda) {this.#rendaMensal = renda};

    imprimir(){
        return `Pessoa: ${this.#nome}, endereco: ${this.#endereco}, Renda Mensal: ${this.#rendaMensal}`;
    }
}