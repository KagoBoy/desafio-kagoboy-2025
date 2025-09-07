import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });


  //meus testes
  test('Não deve encontrar pessoa para Loco', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,SKATE', 'Rex,Loco');
      expect(resultado.lista[0]).toBe('Loco - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Pessoa 1 não pode levar mais de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'LASER,SKATE,RATO,BOLA,CAIXA,NOVELO', 'RATO,SKATE', 'Rex,Bola,Bebe,Loco');
      expect(resultado.lista[0]).toBe('Bebe - pessoa 1');
      expect(resultado.lista[1]).toBe('Bola - pessoa 1');
      expect(resultado.lista[2]).toBe('Loco - abrigo');
      expect(resultado.lista[3]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para Loco, mesmo os brinquedos fora de ordem', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,LASER', 'LASER,RATO,SKATE,BOLA', 'Bebe,Loco');
      expect(resultado.lista[0]).toBe('Bebe - pessoa 2');
      expect(resultado.lista[1]).toBe('Loco - pessoa 2');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  }); 


  test('Brinquedo arranhador inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,ARRANHADOR', 'BOLA,RATO', 'Bebe,Loco');
      expect(resultado.erro).toBe('Brinquedo inválido');
      expect(resultado.lista).toBeFalsy();
  });

  test('Brinquedo repetido inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,RATO', 'BOLA,RATO', 'Bebe,Loco');
      expect(resultado.erro).toBe('Brinquedo inválido');
      expect(resultado.lista).toBeFalsy();
  });

  test('Animal repetido inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,LASER', 'BOLA,RATO', 'Bebe,Bebe');
      expect(resultado.erro).toBe('Animal inválido');
      expect(resultado.lista).toBeFalsy();
  });

  test('Não deve encontrar abrigo para Mimi pois as duas pessoas podem adotar', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,NOVELO,RATO,LASER', 
      'BOLA,LASER', 'Mimi,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - pessoa 1');
      expect(resultado.lista[1]).toBe('Mimi - abrigo');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Não deve encontrar abrigo para os dois, pois as duas pessoas podem adotar', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,NOVELO,LASER,RATO,BOLA', 
      'CAIXA,NOVELO,LASER,RATO,BOLA', 'Bola,Bebe');
      expect(resultado.lista[0]).toBe('Bebe - abrigo');
      expect(resultado.lista[1]).toBe('Bola - abrigo');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });


  test('Não deve encontrar abrigo para Fofo pois o Gato Mimi não vai dividir os brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,NOVELO,RATO,LASER', 
      'BOLA,NOVELO', 'Mimi,Fofo');
      console.log(resultado);
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Mimi - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

});
