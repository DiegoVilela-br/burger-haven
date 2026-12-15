// horario.js — mostra se a hamburgueria está aberta agora

// Horários por dia da semana (0 = domingo, 1 = segunda ... 6 = sábado)
// "fecha: 24" significa meia-noite.
const horarios = {
  0: { abre: 18, fecha: 24 },
  1: { abre: 18, fecha: 23 },
  2: { abre: 18, fecha: 23 },
  3: { abre: 18, fecha: 23 },
  4: { abre: 18, fecha: 23 },
  5: { abre: 18, fecha: 24 },
  6: { abre: 18, fecha: 24 },
};

function estaAberto(agora) {
  const hoje = horarios[agora.getDay()];
  const horaAtual = agora.getHours() + agora.getMinutes() / 60;
  return horaAtual >= hoje.abre && horaAtual < hoje.fecha;
}

function atualizarStatus() {
  const elemento = document.getElementById('status-aberto');
  const agora = new Date();
  const hoje = horarios[agora.getDay()];
  const aberto = estaAberto(agora);

  if (aberto) {
    elemento.textContent = 'Aberto agora';
  } else if (agora.getHours() < hoje.abre) {
    elemento.textContent = `Fechado no momento · abre hoje às ${hoje.abre}h`;
  } else {
    const amanha = horarios[(agora.getDay() + 1) % 7];
    elemento.textContent = `Fechado no momento · abre amanhã às ${amanha.abre}h`;
  }

  elemento.classList.toggle('aberto', aberto);
  elemento.classList.toggle('fechado', !aberto);
}

atualizarStatus();                    // roda assim que a página abre
setInterval(atualizarStatus, 60000);  // e repete a cada 60.000 ms (1 minuto)