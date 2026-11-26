// PADRÃO FACTORY
// A fábrica concentra a criação dos sons: quem usa só pede pelo nome.
class Som {
  constructor(notas, onda) {
    this.notas = notas; // frequências em Hz, tocadas em sequência
    this.onda = onda;
  }

  tocar(audio) {
    this.notas.forEach((frequencia, i) => {
      const inicio = audio.currentTime + i * 0.12;
      const oscilador = audio.createOscillator();
      const volume = audio.createGain();
      oscilador.type = this.onda;
      oscilador.frequency.value = frequencia;
      volume.gain.setValueAtTime(0.08, inicio);
      volume.gain.exponentialRampToValueAtTime(0.001, inicio + 0.11);
      oscilador.connect(volume).connect(audio.destination);
      oscilador.start(inicio);
      oscilador.stop(inicio + 0.12);
    });
  }
}

class FabricaDeSons {
  criar(tipo) {
    switch (tipo) {
      case 'acao':      return new Som([520], 'sine');
      case 'alerta':    return new Som([440, 330, 440, 330], 'square');
      case 'semEnergia': return new Som([300, 220, 150], 'triangle');
      case 'destruida': return new Som([220, 170, 120, 80], 'sawtooth');
      case 'vitoria':   return new Som([523, 659, 784, 1047], 'triangle');
      default: throw new Error('Som desconhecido: ' + tipo);
    }
  }
}

class TocadorDeSom {
  constructor(fabrica) {
    this.fabrica = fabrica;
    this.ligado = true;
    this.audio = null;
  }

  alternar() {
    this.ligado = !this.ligado;
    return this.ligado;
  }

  tocar(tipo) {
    const Contexto = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!this.ligado || !Contexto) return;
    this.audio ||= new Contexto();
    this.fabrica.criar(tipo).tocar(this.audio);
  }
}
