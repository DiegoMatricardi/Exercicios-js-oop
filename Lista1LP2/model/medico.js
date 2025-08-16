import { FuncionarioM } from "./funcionarioM.js";

export class Medico extends FuncionarioM{ 

    #crm;
    #especialidade;

    constructor(matricula, nome, cpf, email, telefone, dataContratacao, salario, crm, especialidade){
        super(matricula, nome, cpf, email, telefone, dataContratacao, salario);
        this.#crm = crm;
        this.#especialidade = especialidade;
    }

    get crm() {
        return this.#crm;
    }

    set crm(crm) {
        this.#crm = crm;
    }

    get especialidade() {
        return this.#especialidade;
    }

    set especialidade(especialidade) {
        this.#especialidade = especialidade;
    }

    imprimir(){
        return `${super.imprimir()}, crm: ${this.#crm}, especialidade: ${this.#especialidade}`;
    }
}