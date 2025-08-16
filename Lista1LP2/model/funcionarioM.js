export class FuncionarioM{
    
    #matricula;
    #nome;
    #cpf;
    #email;
    #telefone;
    #dataContratacao;
    #salario;

    constructor(matricula, nome, cpf, email, telefone, dataContratacao, salario){
        this.#matricula = matricula;
        this.#nome = nome;
        this.#cpf = cpf;
        this.#email = email;
        this.#telefone = telefone;
        this.#dataContratacao = dataContratacao;
        this.#salario = salario;
    }

    get matricula() {
        return this.#matricula;
    }

    set matricula(matricula) {
        this.#matricula = matricula;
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

    get email() {
        return this.#email;
    }

    set email(email) {
        this.#email = email;
    }

    get telefone() {
        return this.#telefone;
    }

    set telefone(telefone) {
        this.#telefone = telefone;
    }

    get dataContratacao() {
        return this.#dataContratacao;
    }

    set dataContratacao(dataContratacao) {
        this.#dataContratacao = dataContratacao;
    }

    get salario() {
        return this.#salario;
    }

    set salario(salario) {
        this.#salario = salario;
    }

    imprimir(){
        return `Funcionario: ${this.#matricula}, nome: ${this.#nome}, CPF: ${this.#cpf}, E-mail: ${this.#email}, Tel:
        ${this.#telefone}, D/Contratacao: ${this.#dataContratacao}, Salario: ${this.#salario}`
    }
}