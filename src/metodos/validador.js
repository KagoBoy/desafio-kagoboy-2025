import { ANIMAIS, BRINQUEDOS_VALIDOS } from "../modelos/animais.js";

class Validador {
  static validarBrinquedos(brinquedos) {
    const brinquedosUnicos = new Set();

    for (const brinquedo of brinquedos) {
      const brinquedoNormalizado = brinquedo.trim().toUpperCase();

      if (!BRINQUEDOS_VALIDOS.includes(brinquedoNormalizado)) {
        throw new Error("Brinquedo inválido");
      }

      if (brinquedosUnicos.has(brinquedoNormalizado)) {
        throw new Error("Brinquedo inválido");
      }

      brinquedosUnicos.add(brinquedoNormalizado);
    }

    return Array.from(brinquedosUnicos);
  }

  static validarAnimais(animaisInput) {
    const animaisProcessados = [];
    const nomesAnimais = new Set();

    for (const animalNome of animaisInput) {
      const nomeNormalizado = animalNome.trim();

      if (!ANIMAIS[nomeNormalizado.toUpperCase()]) {
        throw new Error("Animal inválido");
      }

      if (nomesAnimais.has(nomeNormalizado)) {
        throw new Error("Animal inválido");
      }

      nomesAnimais.add(nomeNormalizado);
      animaisProcessados.push(ANIMAIS[nomeNormalizado.toUpperCase()]);
    }

    return animaisProcessados;
  }
}

export { Validador as Validador };
