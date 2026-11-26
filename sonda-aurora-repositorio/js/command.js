// PADRÃO COMMAND
// Cada botão vira uma classe. As dependências chegam pelo construtor.
class Historico {
  pilha = [];
  guardar(foto) { this.pilha.push(foto); }
  retirar() { return this.pilha.pop(); }
  limpar() { this.pilha = []; }
  get vazio() { return this.pilha.length === 0; }
}

// Base dos comandos que mexem na sonda e podem ser desfeitos
class ComandoDaSonda {
  constructor({ sonda, historico, eventos }) {
    Object.assign(this, { sonda, historico, eventos });
  }

  executar() {
    if (!this.sonda.estado.permite(this.acao)) return false;
    // guarda no histórico antes de mudar, para a tela já saber que dá para desfazer
    this.historico.guardar(this.sonda.fotografar());
    this.eventos.notificar('diario', this.aplicar());
    this.eventos.notificar('comandoExecutado', this.acao);
    return true;
  }
}

class ComandoExplorar extends ComandoDaSonda {
  acao = 'explorar';
  constructor(deps, modo) { super(deps); this.modo = modo; }
  aplicar() {
    const r = this.modo.explorar(); // Strategy
    const corpo = this.sonda.corpo; // Decorator
    const dados = corpo.dados(r.dados);
    this.sonda.alterar({
      dados,
      energia: -r.energia,
      temperatura: corpo.calor(r.calor),
      integridade: -corpo.dano(r.desgaste),
    });
    return `Exploração no modo ${this.modo.nome}: +${dados} de dados.`;
  }
}

class ComandoRecarregar extends ComandoDaSonda {
  acao = 'recarregar';
  aplicar() {
    const energia = this.sonda.corpo.recarga(30);
    this.sonda.alterar({ energia, temperatura: -5 });
    return `Bateria recarregada: +${energia} de energia.`;
  }
}

class ComandoResfriar extends ComandoDaSonda {
  acao = 'resfriar';
  aplicar() {
    this.sonda.alterar({ temperatura: -35, energia: -5 });
    return 'Sistema de resfriamento acionado.';
  }
}

class ComandoReparar extends ComandoDaSonda {
  acao = 'reparar';
  aplicar() {
    this.sonda.alterar({ integridade: 25, energia: -15 });
    return 'Reparos realizados no casco.';
  }
}

class ComandoTempestade extends ComandoDaSonda {
  acao = 'tempestade';
  aplicar() {
    const corpo = this.sonda.corpo;
    const dano = corpo.dano(20);
    this.sonda.alterar({ integridade: -dano, temperatura: corpo.calor(25) });
    return `Tempestade solar! -${dano} de integridade.`;
  }
}

class ComandoEquipar extends ComandoDaSonda {
  acao = 'equipar';
  constructor(deps, nome) { super(deps); this.nome = nome; }
  aplicar() {
    const instalado = this.sonda.alternarEquipamento(this.nome);
    return `Equipamento "${this.nome}" ${instalado ? 'instalado' : 'removido'}.`;
  }
}

class ComandoDesfazer {
  constructor({ sonda, historico, eventos }) {
    Object.assign(this, { sonda, historico, eventos });
  }
  executar() {
    const foto = this.historico.retirar();
    if (!foto) return false;
    this.sonda.restaurar(foto);
    this.eventos.notificar('diario', 'Último comando desfeito.');
    return true;
  }
}

class ComandoReiniciar {
  constructor({ sonda, historico, eventos }) {
    Object.assign(this, { sonda, historico, eventos });
  }
  executar() {
    this.historico.limpar();
    this.sonda.reiniciar();
    this.eventos.notificar('diarioLimpo');
    this.eventos.notificar('diario', 'Nova missão iniciada.');
    return true;
  }
}

class ComandoAlternarSom {
  constructor({ tocador, eventos }) {
    Object.assign(this, { tocador, eventos });
  }
  executar() {
    this.eventos.notificar('somAlternado', this.tocador.alternar());
    return true;
  }
}
