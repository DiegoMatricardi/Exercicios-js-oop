import { Pessoa } from "./model/pessoa.js";
import { PessoaFisica } from "./model/pessoaFisica.js";
import { PessoaJuridica } from "./model/pessoaJuridica.js";
import { Produto } from "./model/produto.js";
import { Mercado } from "./model/mercado.js";
import { Gerente } from "./model/gerente.js";
import { Diretor } from "./model/diretor.js";
import { FuncionarioM } from "./model/funcionarioM.js";
import { Medico } from "./model/medico.js";
import { Enfermeiro } from "./model/enfermeiro.js";
import { Hospital } from "./model/hospital.js";

const pessoa1 = new PessoaFisica('Gabriel', 'Avenida Fulano', 4784.03, '123.345.56-01');
const pessoa2 = new PessoaJuridica('Andre', 'Avenida ciclano', 5000.00, '234.456.789-03');

console.log(pessoa1.imprimir());
console.log(pessoa2.imprimir());


//Questão 2
const mercado = new Mercado('Mercadinho LP2', '123-456-789-01', 'Avenida Fulano', '@mercadinhoLP2');
const prod1 = new Produto(1234, 'Papel A4', 'Papel A4', 'Seninha', 20 , 30.00);
const prod2 = new Produto(5678, 'Flauta', 'Intrumento Musica', 'Yamaha', 10, 100.00);

mercado.adicionarProduto(prod1);
mercado.adicionarProduto(prod2);

let prodBusca = mercado.buscarProduto(1234);
console.log(prodBusca.imprimir())

let maisCaro = mercado.encontrarProdutoMaisCaro();
console.log(maisCaro.imprimir());

mercado.imprimirProdutos();

let ValorTotal = mercado.calcularValorMercado();
console.log(`Valor Total: ${ValorTotal}`);

mercado.imprimir();

prod1.aplicarCupomDesconto(5);
let prodComDesc = prod1.imprimir();
console.log(prodComDesc);

//Questao 3
let gerent = new Gerente('Emerson', '123-456-678', 5000.00, 3, 'T.I');
let diretor = new Diretor('Roberto', '234-567-890', 8000.00, 10, 5);

gerent.calcularBonus();
console.log(gerent.imprimir());

diretor.calcularBonus();
console.log(diretor.imprimir());

//Questao 4

const hospital = new Hospital("Santa Casa", "Rua das Flores, 123");

const m1 = new Medico(1, "Carlos", "11111111111", "carlos@email.com", "9999-1111", "2023", 15000, "CRM1234", "Cardiologia");
const m2 = new Medico(2, "Mariana", "22222222222", "mariana@email.com", "9999-2222", "2022", 16000, "CRM5678", "Ortopedia");
const e1 = new Enfermeiro(3, "Ana", "33333333333", "ana@email.com", "9999-3333", "2023", 8000, "CIP9876", true);

hospital.adicionarFuncionario(m1);
hospital.adicionarFuncionario(m2);
hospital.adicionarFuncionario(e1);

console.log("\nBuscar Funcionário: Carlos");
let busca = hospital.buscarFuncionario("Carlos");
console.log(busca.imprimir());

console.log("\nDados do hospital");
hospital.imprimir();

console.log("\nTodos Funcionários");
hospital.exibirTodosFuncionarios();

console.log("\nFuncionários contratados em 2023");
const contratados2023 = hospital.exibirFuncionariosAnoContrato("2023");
contratados2023.forEach(f => console.log(f.imprimir()));


console.log("\nExcluindo funcionário de matrícula 2");
hospital.excluirFuncionario(2);
hospital.exibirTodosFuncionarios();