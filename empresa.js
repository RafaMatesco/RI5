export default class Empresa {
  constructor(funcionarios, endereco, razaoSocial, nomeFantasia, cnpj, telefones) {
    this.funcionarios = funcionarios;
    this.endereco = endereco;
    this.razaoSocial = razaoSocial;
    this.nomeFantasia = nomeFantasia;
    this.cnpj = cnpj;
    this.telefones = telefones;
  }

  getRazaoSocialUpper() {
    return this.razaoSocial.toUpperCase();
  }
  getRazaoSocialLower() {
    return this.razaoSocial.toLowerCase();
  }
  getNomeFantasiaUpper() {
    return this.nomeFantasia.toUpperCase();
  }
  getNomeFantasiaLower() {
    return this.nomeFantasia.toLowerCase();
  }
  getCnpjUpper() {
    return this.cnpj.toUpperCase();
  }
  getCnpjLower() {
    return this.cnpj.toLowerCase();
  }
}
