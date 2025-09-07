class RegrasAdocao {

  static podeAdotar(brinquedosPessoa, animal, ehLoco = false) {
    if (ehLoco) {
      return animal.brinquedos.every((brinq) =>
        brinquedosPessoa.includes(brinq)
      );
    }

    // Para outros animais: verificar ordem dos brinquedos
    let indiceBrinquedo = 0;

    for (const brinquedo of brinquedosPessoa) {
      if (brinquedo === animal.brinquedos[indiceBrinquedo]) {
        indiceBrinquedo++;
        if (indiceBrinquedo === animal.brinquedos.length) {
          return true;
        }
      }
    }

    return false;
  }


  static verificarRegrasEspeciais(
    animal,
    podePessoa1,
    podePessoa2,
    animaisPorPessoa,
    brinquedosPorPessoa
  ) {
    const { tipo, nome } = animal;

    //Regra para gatos
    if (tipo === "gato") {
      const pessoa1Valida =
        podePessoa1 &&
        animaisPorPessoa[1]?.every((a) =>
          a.brinquedos.every((brinq) => !animal.brinquedos.includes(brinq))
        );

      const pessoa2Valida =
        podePessoa2 &&
        animaisPorPessoa[2]?.every((a) =>
          a.brinquedos.every((brinq) => !animal.brinquedos.includes(brinq))
        );

      if (pessoa1Valida && pessoa2Valida) return 0; 
      if (pessoa1Valida) {
        this.aplicarRestricoesGato(1, animal, brinquedosPorPessoa);
        return 1;
      }
      if (pessoa2Valida) {
        this.aplicarRestricoesGato(2, animal, brinquedosPorPessoa);
        return 2;
      }
      return 0;
    }

    //Regras para Loco
    if (nome === "Loco") {
      const totalPessoa1 = animaisPorPessoa[1] ? animaisPorPessoa[1].length : 0;
      const totalPessoa2 = animaisPorPessoa[2] ? animaisPorPessoa[2].length : 0;

      const pessoa1Valida = podePessoa1 && totalPessoa1 > 0;
      const pessoa2Valida = podePessoa2 && totalPessoa2 > 0;

      if (pessoa1Valida === pessoa2Valida) return 0;
      return pessoa1Valida ? 1 : 2;
    }

    //Regra padrão para outros animais
    if (podePessoa1 === podePessoa2) return 0; 
    return podePessoa1 ? 1 : 2;
  }

  
  static aplicarRestricoesGato(pessoa, animal, brinquedosPorPessoa) {
    if (animal.tipo === "gato") {
      brinquedosPorPessoa[pessoa] = brinquedosPorPessoa[pessoa].filter(
        (brinq) => !animal.brinquedos.includes(brinq)
      );
    }
  }
}

export { RegrasAdocao as RegrasAdocao };
