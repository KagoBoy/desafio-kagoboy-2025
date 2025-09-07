import { RegrasAdocao } from "./metodos/regras-adocao";
import { Validador } from "./metodos/validador";

class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      // Processar e validar entradas
      const brinq1 = Validador.validarBrinquedos(brinquedosPessoa1.split(","));
      const brinq2 = Validador.validarBrinquedos(brinquedosPessoa2.split(","));
      const animais = Validador.validarAnimais(ordemAnimais.split(","));

      const resultado = [];
      const animaisPorPessoa = { 1: [], 2: [] };
      const brinquedosPorPessoa = { 1: [...brinq1], 2: [...brinq2] };

      // Processar cada animal
      for (const animal of animais) {
        const podePessoa1 = RegrasAdocao.podeAdotar(
          brinquedosPorPessoa[1],
          animal,
          animal.nome === "Loco"
        );
        const podePessoa2 = RegrasAdocao.podeAdotar(
          brinquedosPorPessoa[2],
          animal,
          animal.nome === "Loco"
        );

        const pessoa = RegrasAdocao.verificarRegrasEspeciais(
          animal,
          podePessoa1,
          podePessoa2,
          animaisPorPessoa,
          brinquedosPorPessoa
        );

        // Verificar limite de animais por pessoa
        if (pessoa > 0 && animaisPorPessoa[pessoa].length >= 3) {
          resultado.push(`${animal.nome} - abrigo`);
        } else if (pessoa > 0) {
          resultado.push(`${animal.nome} - pessoa ${pessoa}`);
          animaisPorPessoa[pessoa].push(animal); // agora salva o objeto inteiro
        } else {
          resultado.push(`${animal.nome} - abrigo`);
        }
      }

      resultado.sort();

      return { lista: resultado, erro: false };
    } catch (erro) {
      return { lista: undefined, erro: erro.message };
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
