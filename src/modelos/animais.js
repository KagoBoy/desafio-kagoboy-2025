const ANIMAIS = {
  REX: { nome: "Rex", tipo: "cão", brinquedos: ["RATO", "BOLA"] },
  MIMI: { nome: "Mimi", tipo: "gato", brinquedos: ["BOLA", "LASER"] },
  FOFO: { nome: "Fofo", tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
  ZERO: { nome: "Zero", tipo: "gato", brinquedos: ["RATO", "BOLA"] },
  BOLA: { nome: "Bola", tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
  BEBE: { nome: "Bebe", tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
  LOCO: { nome: "Loco", tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
};

const BRINQUEDOS_VALIDOS = [
  "BOLA",
  "LASER",
  "RATO",
  "NOVELO",
  "CAIXA",
  "SKATE",
];

export { ANIMAIS as ANIMAIS, BRINQUEDOS_VALIDOS as BRINQUEDOS_VALIDOS };
