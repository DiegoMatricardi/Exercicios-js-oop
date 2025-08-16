import { FuncionarioM } from "./funcionarioM.js";
import { Medico } from "./medico.js";
import { Enfermeiro } from "./enfermeiro.js";

export class Hospital{

    #nomeH;
    #endereco;

    constructor(nomeH, endereco){
        this.#nomeH = nomeH;
        this.#endereco = endereco;
        this.funcionarios = [];
    }

    get nomeH() {
        return this.#nomeH;
    }

    set nomeH(nomeH) {
        this.#nomeH = nomeH;
    }

    get endereco() {
        return this.#endereco;
    }

    set endereco(endereco) {
        this.#endereco = endereco;
    }

    adicionarFuncionario(funcionario){
        this.funcionarios.push(funcionario);
    }

    excluirFuncionario(matricula){
        let index = this.funcionarios.findIndex(funcionario => funcionario.matricula === matricula);
        if(index !== -1){
            this.funcionarios.splice(index,1);
        }
    }

    buscarFuncionario(nomeFunc){
        const funcionario = this.funcionarios.find(funcionario => funcionario.nome === nomeFunc);
        if(!funcionario){
            return `Não encontrado`;
        }
        return funcionario;
    }

    exibirTodosFuncionarios(){
        if(this.funcionarios.length === 0){
            return `Não ha funcionarios!`;
        }else{
            this.funcionarios.forEach((funcionario, index) => {
                console.log(`Funcionario: ${index +1}, ${funcionario.imprimir()}`)
            })
        }
    }

    exibirFuncionariosAnoContrato(anoContrato){
        this.funcAno = [];

       const func = this.funcionarios.filter(funcionario => funcionario.dataContratacao === anoContrato);

       this.funcAno.push(...func);

       return this.funcAno;
    }

    imprimir() {
    console.log(`Hospital: ${this.#nomeH}`);
    console.log(`Endereço: ${this.#endereco}`);

    if (this.funcionarios.length === 0) {
        console.log("Não há funcionários!");
    } else {
        this.funcionarios.forEach((funcionario, index) => {
            console.log(`${index + 1}. ${funcionario.imprimir()}`);
        });
    }
}

}