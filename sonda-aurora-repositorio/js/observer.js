// PADRÃO OBSERVER
// Quem publica um evento não sabe quem está ouvindo.
class CentralDeEventos {
  constructor() {
    this.observadores = {};
  }

  inscrever(evento, funcao) {
    (this.observadores[evento] ||= []).push(funcao);
  }

  notificar(evento, dados) {
    (this.observadores[evento] || []).forEach(funcao => funcao(dados));
  }
}
