// PADRÃO SINGLETON
// Existe uma única sonda no sistema inteiro.
// Ela também recebe a central de eventos por INJEÇÃO DE DEPENDÊNCIA.
class Sonda {
  static #instancia = null;

  static obterInstancia(eventos) {
    Sonda.#instancia ||= new Sonda(eventos);
    return Sonda.#instancia;
  }

  constructor(eventos) {
    if (Sonda.#instancia) throw new Error('Já existe uma sonda. Use Sonda.obterInstancia().');
    this.eventos = eventos;
    this.reiniciar();
  }

  reiniciar() {
    this.restaurar({ energia: 100, temperatura: 20, integridade: 100, dados: 0, equipamentos: [] });
  }

  // Cópia dos valores atuais, usada para desfazer
  fotografar() {
    const { energia, temperatura, integridade, dados } = this;
    return { energia, temperatura, integridade, dados, equipamentos: [...this.equipamentos] };
  }

  restaurar(foto) {
    Object.assign(this, foto, { equipamentos: [...foto.equipamentos] });
    this.atualizar();
  }

  // Monta a cadeia de decoradores a partir da lista de equipamentos
  get corpo() {
    return this.equipamentos.reduce(
      (corpo, nome) => new EQUIPAMENTOS[nome](corpo),
      new ChassiBasico()
    );
  }

  alterar({ energia = 0, temperatura = 0, integridade = 0, dados = 0 }) {
    const limitar = v => Math.max(0, Math.min(100, v));
    this.energia = limitar(this.energia + energia);
    this.temperatura = limitar(this.temperatura + temperatura);
    this.integridade = limitar(this.integridade + integridade);
    this.dados = limitar(this.dados + dados);
    this.atualizar();
  }

  alternarEquipamento(nome) {
    const instalado = this.equipamentos.includes(nome);
    this.equipamentos = instalado
      ? this.equipamentos.filter(e => e !== nome)
      : [...this.equipamentos, nome];
    this.atualizar();
    return !instalado;
  }

  atualizar() {
    const anterior = this.estado;
    this.estado = estadoPara(this);
    if (anterior && anterior.nome !== this.estado.nome) {
      this.eventos.notificar('estadoMudou', this.estado);
    }
    this.eventos.notificar('sondaMudou', this);
  }
}
