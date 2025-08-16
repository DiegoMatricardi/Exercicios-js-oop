import { Pessoa } from "./pessoa.js";

export class PessoaFisica extends Pessoa{

    #cpf;

    constructor(nome, endereco, rendaMensal, cpf){
        super(nome, endereco, rendaMensal);
        this.#cpf = cpf;
    }

    get cpf() {return this.#cpf};
    set cpf(cpf) {this.#cpf = cpf};

    aliquota(){
        const renda = this.rendaMensal
        if(renda <= 2100.00) return 0;
        else if(renda <= 2800.00) return 7.5;
        else if(renda <= 3700.00) return 15;
        else if(renda <= 4600.00) return 22.5;
        else if(renda >= 4600.01) return 27.5;
    }

    calcularImposto(){
        return this.rendaMensal * (this.aliquota()/100);
    }

    imprimir(){
        return `${super.imprimir()}, cpf: ${this.#cpf}, Aliquota: ${this.calcularImposto().toFixed(2)}`;
    }

}