// INJEÇÃO DE DEPENDÊNCIA
// Aqui, e só aqui, os objetos são criados e entregues a quem precisa deles.
const eventos = new CentralDeEventos();
const tocador = new TocadorDeSom(new FabricaDeSons());
const sonda = Sonda.obterInstancia(eventos);

const facade = new MissaoFacade({
  sonda,
  eventos,
  tocador,
  historico: new Historico(),
  modos: {
    economico: new ModoEconomico(),
    padrao: new ModoPadrao(),
    turbo: new ModoTurbo(),
  },
});

// Observer: o som reage às mudanças de estado e aos comandos
let estadoTocado = false;
eventos.inscrever('estadoMudou', estado => {
  if (estado.som) { tocador.tocar(estado.som); estadoTocado = true; }
});
eventos.inscrever('comandoExecutado', () => {
  if (!estadoTocado) tocador.tocar('acao');
  estadoTocado = false;
});

const tela = new Interface(document, facade, eventos);
tela.iniciar();
// o navegador pode manter o valor antigo do seletor ao recarregar a página
document.getElementById('modo').value = 'padrao';
