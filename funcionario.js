export default class Funcionario {
  constructor(nome, matricula, cpf, endereco, telefone) {
    this.nome = nome;
    this.matricula = matricula;
    this.cpf = cpf;
    this.endereco = endereco;
    this.telefone = telefone;
  }

  getNomeUpper() {
    return this.nome.toUpperCase();
  }
  getNomeLower() {
    return this.nome.toLowerCase();
  }
  getMatriculaUpper() {
    return this.matricula.toUpperCase();
  }
  getMatriculaLower() {
    return this.matricula.toLowerCase();
  }
  getCpfUpper() {
    return this.cpf.toUpperCase();
  }
  getCpfLower() {
    return this.cpf.toLowerCase();
  }
}
