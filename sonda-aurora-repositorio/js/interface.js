// Interface: só conversa com a fachada e escuta os eventos.
class Interface {
  constructor(documento, facade, eventos) {
    this.doc = documento;
    this.facade = facade;
    this.eventos = eventos;
  }

  el(id) { return this.doc.getElementById(id); }

  iniciar() {
    this.doc.querySelectorAll('[data-acao]').forEach(botao =>
      botao.addEventListener('click', () => this.facade[botao.dataset.acao]()));
    this.doc.querySelectorAll('[data-equipar]').forEach(botao =>
      botao.addEventListener('click', () => this.facade.equipar(botao.dataset.equipar)));
    this.el('desfazer').addEventListener('click', () => this.facade.desfazer());
    this.el('reiniciar').addEventListener('click', () => this.facade.reiniciar());
    this.el('som').addEventListener('click', () => this.facade.alternarSom());
    this.el('modo').addEventListener('change', e => this.facade.mudarModo(e.target.value));

    // Observer: a tela reage sozinha às mudanças
    this.eventos.inscrever('sondaMudou', () => this.desenhar());
    this.eventos.inscrever('diario', texto => this.registrar(texto));
    this.eventos.inscrever('diarioLimpo', () => this.el('diario').replaceChildren());
    this.eventos.inscrever('somAlternado', ligado =>
      this.el('som').textContent = `Som: ${ligado ? 'ligado' : 'desligado'}`);

    this.desenhar();
    this.registrar('Sonda Aurora pronta para a missão.');
  }

  desenhar() {
    const s = this.facade.consultar();
    for (const campo of ['energia', 'temperatura', 'integridade', 'dados']) {
      this.el(campo).value = s[campo];
      this.el('v-' + campo).textContent = s[campo] + (campo === 'temperatura' ? '°' : '%');
    }
    this.el('estado').textContent = s.estado;
    this.el('mensagem').textContent = s.aviso;
    this.el('imagem').innerHTML =
      `<svg viewBox="0 0 300 200" role="img" aria-label="Sonda: ${s.estado}">${s.desenho}</svg>`;

    this.doc.querySelectorAll('[data-acao]').forEach(botao =>
      botao.disabled = !s.permitido(botao.dataset.acao));
    this.doc.querySelectorAll('[data-equipar]').forEach(botao => {
      const instalado = s.equipamentos.includes(botao.dataset.equipar);
      botao.disabled = !s.permitido('equipar');
      botao.setAttribute('aria-pressed', instalado);
      botao.textContent = botao.textContent.replace('✓ ', '');
      if (instalado) botao.textContent = '✓ ' + botao.textContent;
    });
    this.el('desfazer').disabled = !s.podeDesfazer;
  }

  registrar(texto) {
    const item = this.doc.createElement('li');
    item.textContent = texto;
    this.el('diario').prepend(item);
  }
}
