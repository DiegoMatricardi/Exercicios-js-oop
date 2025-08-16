import { Funcionario } from "./funcionario.js";

export class Diretor extends Funcionario{

    #quantSetoresDir;

    constructor(nome, cpf, salario, anosTrabalho, quantSetoresDir){
        super(nome, cpf, salario, anosTrabalho);
        this.#quantSetoresDir = quantSetoresDir;
    }

    get quantSetoresDir() {
        return this.#quantSetoresDir;
    }

    get salario() {
        return super.salario + this.calcularBonus();
    }

    calcularBonus(){
        return (super.salario * 0.5) + 500.00;
    }

    imprimir(){
        return `${super.imprimir()}, Setores  dirigidos: ${this.#quantSetoresDir}, Salario c/ bonus: ${this.salario.toFixed(2)}`;
    }

}