export default class Endereco {
  constructor(numero, rua, bairro, cidade) {
    this.numero = numero;
    this.rua = rua;
    this.bairro = bairro;
    this.cidade = cidade;
  }

  getNumeroUpper() {
    return String(this.numero).toUpperCase();
  }
  getNumeroLower() {
    return String(this.numero).toLowerCase();
  }
  getRuaUpper() {
    return this.rua.toUpperCase();
  }
  getRuaLower() {
    return this.rua.toLowerCase();
  }
  getBairroUpper() {
    return this.bairro.toUpperCase();
  }
  getBairroLower() {
    return this.bairro.toLowerCase();
  }
  getCidadeUpper() {
    return this.cidade.toUpperCase();
  }
  getCidadeLower() {
    return this.cidade.toLowerCase();
  }
}
