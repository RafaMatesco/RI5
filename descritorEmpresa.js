export default class Descritor {
  descrever(empresa) {
    let string =
      `Razão social: ${empresa.razaoSocial}\n` +
      `Nome fantasia:${empresa.nomeFantasia}\n` +
      `cnpj: ${empresa.cnpj}\n` +
      `Endereco\n` +
      `Rua: ${empresa.endereco.rua} Bairro: ${empresa.endereco.bairro} Cidade: ${empresa.endereco.cidade} numero: ${empresa.endereco.numero}\n`;

    string += `\nfuncionários:\n`;

    empresa.funcionarios.forEach((f) => {
      string +=
        `Nome: ${f.nome}\n` + `matricula: ${f.matricula}\n` + `cpf: ${f.cpf}\n` + `Rua: ${f.endereco.rua} Bairro: ${f.endereco.bairro} Cidade: ${f.endereco.cidade} numero: ${f.endereco.numero}\n`;
    });

    console.log(string);
  }
}
