// PADRÃO STRATEGY
// Cada modo é um algoritmo de exploração diferente, com a mesma interface.
// Trocar o modo muda o comportamento sem nenhum "if" na sonda.
class ModoEconomico {
  nome = 'Econômico';
  explorar() { return { dados: 6, energia: 10, calor: 10, desgaste: 2 }; }
}

class ModoPadrao {
  nome = 'Padrão';
  explorar() { return { dados: 10, energia: 20, calor: 20, desgaste: 5 }; }
}

class ModoTurbo {
  nome = 'Turbo';
  explorar() { return { dados: 20, energia: 30, calor: 35, desgaste: 12 }; }
}
