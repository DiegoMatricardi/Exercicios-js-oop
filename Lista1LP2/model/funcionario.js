export class Funcionario{

    #nome;
    #cpf;
    #salario;
    #anosTrabalho;

    constructor(nome, cpf, salario, anosTrabalho){
        this.#nome = nome;
        this.#cpf = cpf;
        this.#salario = salario;
        this.#anosTrabalho = anosTrabalho;
    }

    get nome() {
        return this.#nome;
    }

    set nome(nome) {
        this.#nome = nome;
    }

    get cpf() {
        return this.#cpf;
    }

    set cpf(cpf) {
        this.#cpf = cpf;
    }

    get salario() {
        return this.#salario;
    }

    calcularBonus() {
        return this.#salario * 0.2;
    }

    imprimir(){
        return `Nome: ${this.#nome}, CPF: ${this.#cpf}, Salario: ${this.#salario.toFixed(2)}`;
    }

}