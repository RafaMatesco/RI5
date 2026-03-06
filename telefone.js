export default class Telefone {
  constructor(ddd, numero) {
    this.ddd = ddd;
    this.numero = numero;
  }

  getDddUpper() {
    return this.ddd.toUpperCase();
  }
  getDddLower() {
    return this.ddd.toLowerCase();
  }
  getNumeroUpper() {
    return this.numero.toUpperCase();
  }
  getNumeroLower() {
    return this.numero.toLowerCase();
  }
}
