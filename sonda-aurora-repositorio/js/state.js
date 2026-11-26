// PADRÃO STATE
// Cada estado decide o que é permitido e como a sonda se apresenta.
class EstadoSonda {
  acoes = [];
  som = null;
  permite(acao) { return this.acoes.includes(acao); }
}

class Operacional extends EstadoSonda {
  nome = 'Operacional';
  cor = '#4ade80';
  aviso = 'Todos os sistemas funcionando.';
  acoes = ['explorar', 'recarregar', 'resfriar', 'reparar', 'tempestade', 'equipar'];
}

class Superaquecida extends EstadoSonda {
  nome = 'Superaquecida';
  cor = '#fb7a3c';
  aviso = 'Temperatura crítica! Resfrie antes de continuar.';
  som = 'alerta';
  acoes = ['resfriar', 'tempestade', 'equipar'];
}

class SemEnergia extends EstadoSonda {
  nome = 'Sem energia';
  cor = '#64748b';
  aviso = 'Bateria fraca. Recarregue.';
  som = 'semEnergia';
  acoes = ['recarregar', 'tempestade', 'equipar'];
}

class Destruida extends EstadoSonda {
  nome = 'Destruída';
  cor = '#ef4444';
  aviso = 'A sonda foi perdida. Desfaça ou inicie uma nova missão.';
  som = 'destruida';
}

class MissaoCumprida extends EstadoSonda {
  nome = 'Missão cumprida';
  cor = '#facc15';
  aviso = 'Você coletou 100% dos dados!';
  som = 'vitoria';
}

// A ordem das regras define a prioridade
function estadoPara({ integridade, dados, temperatura, energia }) {
  if (integridade <= 0) return new Destruida();
  if (dados >= 100) return new MissaoCumprida();
  if (temperatura >= 80) return new Superaquecida();
  if (energia < 20) return new SemEnergia();
  return new Operacional();
}
