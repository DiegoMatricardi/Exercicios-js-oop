import { Pessoa } from "./pessoa.js";

export class PessoaJuridica extends Pessoa{

    #cnpj

    constructor(nome, endereco, rendaMensal, cnpj){
        super(nome,endereco,rendaMensal);
        this.#cnpj = cnpj;
    }

    get cnpj() { return this.#cnpj};
    set cnpj(cnpj) {this.#cnpj = cnpj};

    aliquota(){
        return 15;
    }

    calcularImposto(){
        return this.rendaMensal * (this.aliquota()/100)
    }

    imprimir(){
        return `${super.imprimir()}, cnpj: ${this.#cnpj}, Aliquota: ${this.calcularImposto().toFixed(2)}`;
    }
}