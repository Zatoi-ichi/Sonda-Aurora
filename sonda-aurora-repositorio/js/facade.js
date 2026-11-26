// PADRÃO FACADE
// Único ponto de contato da interface com o sistema.
// Todas as dependências são injetadas (nada de "new Sonda" aqui dentro).
class MissaoFacade {
  constructor({ sonda, historico, eventos, tocador, modos }) {
    this.deps = { sonda, historico, eventos, tocador };
    this.modos = modos;
    this.modo = modos.padrao;
  }

  explorar() { return new ComandoExplorar(this.deps, this.modo).executar(); }
  recarregar() { return new ComandoRecarregar(this.deps).executar(); }
  resfriar() { return new ComandoResfriar(this.deps).executar(); }
  reparar() { return new ComandoReparar(this.deps).executar(); }
  tempestade() { return new ComandoTempestade(this.deps).executar(); }
  equipar(nome) { return new ComandoEquipar(this.deps, nome).executar(); }
  desfazer() { return new ComandoDesfazer(this.deps).executar(); }
  reiniciar() { return new ComandoReiniciar(this.deps).executar(); }
  alternarSom() { return new ComandoAlternarSom(this.deps).executar(); }

  mudarModo(nome) {
    this.modo = this.modos[nome];
    this.deps.eventos.notificar('diario', `Modo alterado para ${this.modo.nome}.`);
  }

  // Dados prontos para a tela, sem expor os objetos internos
  consultar() {
    const { sonda, historico } = this.deps;
    return {
      ...sonda.fotografar(),
      estado: sonda.estado.nome,
      aviso: sonda.estado.aviso,
      desenho: sonda.corpo.desenhar(sonda.estado.cor),
      permitido: acao => sonda.estado.permite(acao),
      podeDesfazer: !historico.vazio,
    };
  }
}
