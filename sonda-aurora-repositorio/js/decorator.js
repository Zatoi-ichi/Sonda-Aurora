// PADRÃO DECORATOR
// Cada equipamento "embrulha" o anterior, somando comportamento e desenho.
class ChassiBasico {
  recarga(valor) { return valor; }
  calor(valor) { return valor; }
  dano(valor) { return valor; }
  dados(valor) { return valor; }

  desenhar(cor) {
    return `
      <rect x="120" y="70" width="60" height="60" rx="10" fill="#c9d1e8"/>
      <circle cx="150" cy="100" r="16" fill="${cor}"/>
      <path d="M130 130 L115 160 M170 130 L185 160" stroke="#c9d1e8" stroke-width="5"/>`;
  }
}

// Decorador base: repassa tudo para o objeto embrulhado
class Equipamento {
  constructor(sonda) { this.sonda = sonda; }
  recarga(valor) { return this.sonda.recarga(valor); }
  calor(valor) { return this.sonda.calor(valor); }
  dano(valor) { return this.sonda.dano(valor); }
  dados(valor) { return this.sonda.dados(valor); }
  desenhar(cor) { return this.sonda.desenhar(cor); }
}

class PainelSolar extends Equipamento {
  recarga(valor) { return super.recarga(valor) + 20; }
  desenhar(cor) {
    return super.desenhar(cor) + `
      <path d="M120 100 H40 M180 100 H260" stroke="#c9d1e8" stroke-width="4"/>
      <rect x="30" y="80" width="65" height="40" fill="#2f6fd6" stroke="#9cc0ff"/>
      <rect x="205" y="80" width="65" height="40" fill="#2f6fd6" stroke="#9cc0ff"/>`;
  }
}

class EscudoTermico extends Equipamento {
  calor(valor) { return Math.round(super.calor(valor) * 0.6); }
  dano(valor) { return Math.round(super.dano(valor) * 0.5); }
  desenhar(cor) {
    return super.desenhar(cor) + `
      <circle cx="150" cy="105" r="75" fill="none" stroke="#ffb347" stroke-width="4" stroke-dasharray="12 6"/>`;
  }
}

class Antena extends Equipamento {
  dados(valor) { return Math.round(super.dados(valor) * 1.5); }
  desenhar(cor) {
    return super.desenhar(cor) + `
      <path d="M150 70 V38" stroke="#c9d1e8" stroke-width="4"/>
      <path d="M128 28 Q150 55 172 28 Z" fill="#e8ecf8"/>`;
  }
}

const EQUIPAMENTOS = { painel: PainelSolar, escudo: EscudoTermico, antena: Antena };
