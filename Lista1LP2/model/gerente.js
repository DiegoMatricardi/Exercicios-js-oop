import { Funcionario } from "./funcionario.js";

export class Gerente extends Funcionario{

    #setor;

    constructor(nome, cpf, salario, anosTrabalho, setor){
        super(nome, cpf, salario,anosTrabalho);
        this.#setor = setor;
    }

    get setor() {
        return this.#setor;
    }

    set setor(setor) {
        this.#setor = setor;
    }

    get salario() {
        return super.salario + this.calcularBonus();
    }

    calcularBonus(){
        return (super.salario * 0.2) + 250;
    }

    imprimir(){
        return `${super.imprimir()}, Setor: ${this.#setor}, Salario c/ bonus: ${this.salario.toFixed(2)}`;
    }
}