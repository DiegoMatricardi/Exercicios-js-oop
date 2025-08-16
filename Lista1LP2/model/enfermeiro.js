import { FuncionarioM } from "./funcionarioM.js";

export class Enfermeiro extends FuncionarioM{

    #cip;
    #ehChefe;

    constructor(matricula, nome, cpf, email, telefone, dataContratacao, salario, cip, ehChefe){
        super(matricula, nome, cpf, email, telefone, dataContratacao, salario);
        this.#cip = cip;
        this.#ehChefe = ehChefe;
    }

    get cip() {
        return this.#cip;
    }

    set cip(cip) {
        this.#cip = cip;
    }

    get ehChefe() {
        return this.#ehChefe;
    }

    set ehChefe(ehChefe) {
        this.#ehChefe = ehChefe;
    }

    imprimir(){
        return `${super.imprimir()}, CIP: ${this.#cip}, Chefe: ${this.#ehChefe}`;
    }
}