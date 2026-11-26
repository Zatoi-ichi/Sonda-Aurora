# Sonda Aurora - Controle de Missão

App web de página única, em HTML, CSS e JavaScript puro, sem instalação.
Objetivo: coletar 100% dos dados científicos sem perder a sonda.

**App no ar:** (cole o link aqui)

## Como rodar
Abra o arquivo `index.html` no navegador.

## Padrões utilizados

| Padrão | Arquivo | Onde aparece |
|---|---|---|
| Singleton | `js/singleton.js` | `Sonda.obterInstancia()`: uma única sonda |
| Facade | `js/facade.js` | `MissaoFacade`: todos os botões passam por ela |
| Observer | `js/observer.js` | `CentralDeEventos`: tela, diário e som reagem a eventos |
| Command | `js/command.js` | Uma classe por botão, com desfazer |
| Factory | `js/factory.js` | `FabricaDeSons.criar(tipo)` |
| Strategy | `js/strategy.js` | Modos Econômico, Padrão e Turbo |
| Decorator | `js/decorator.js` | Painel solar, escudo e antena mudam efeitos e desenho |
| State | `js/state.js` | Operacional, Superaquecida, Sem energia, Destruída, Missão cumprida |
| Dependency Injection | `js/main.js` | Objetos criados em um só lugar e passados por construtor |

O seletor de modo também chama a fachada, mas não é um comando (não entra no desfazer).
