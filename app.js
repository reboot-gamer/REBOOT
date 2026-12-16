const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');

if (menuToggle && sidebar) {
  menuToggle.addEventListener('click', () => {
    sidebar.classList.add('open');
  });
}

if (closeMenu && sidebar) {
  closeMenu.addEventListener('click', () => {
    sidebar.classList.remove('open');
  });
}

document.querySelectorAll('.nav-item').forEach((link) => {
  link.addEventListener('click', () => {
    if (sidebar) {
      sidebar.classList.remove('open');
    }
  });
});

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

function actualizarTotalReserva() {
  const selectPc = document.getElementById('tipoPc');
  const selectHoras = document.getElementById('horasReserva');
  const totalEl = document.getElementById('totalReserva');

  if (!selectPc || !selectHoras || !totalEl) return;

  const precioHora = Number(selectPc.value) || 0;
  const horas = Number(selectHoras.value) || 1;
  const total = precioHora * horas;

  totalEl.textContent = '$' + total.toLocaleString('es-AR');
}

function confirmarReserva() {
  const selectPc = document.getElementById('tipoPc');
  const selectHoras = document.getElementById('horasReserva');
  const fechaEl = document.getElementById('fechaReserva');
  const horaEl = document.getElementById('horaReserva');

  const precioHora = Number(selectPc.value) || 0;
  const horas = Number(selectHoras.value) || 1;
  const total = precioHora * horas;
  const nombrePc =
    selectPc.options[selectPc.selectedIndex]?.dataset?.nombre ||
    (precioHora === 12000 ? 'PC Gamer' : 'PC Estándar');

  alert(
    `¡PC Reservada con éxito!\n` +
      `Equipo: ${nombrePc}\n` +
      `Fecha: ${fechaEl.value} a las ${horaEl.value} hs\n` +
      `Duración: ${horas} ${horas === 1 ? 'hora' : 'horas'}\n` +
      `Total: $${total.toLocaleString('es-AR')}\n` +
      `Te esperamos en REBOOT.`
  );
}

let puntosActuales = 250;

function canjear(premio, costo) {
  if (puntosActuales >= costo) {
    puntosActuales -= costo;
    document.getElementById('userPoints').textContent = puntosActuales;
    alert(`¡Canjeaste ${premio}! Te quedan ${puntosActuales} puntos.`);
  } else {
    alert(`No tenés suficientes puntos para ${premio} (necesitás ${costo} pts).`);
  }
}

// Escuchar cambios y calcular al cargar
document.addEventListener('DOMContentLoaded', () => {
  const selectPc = document.getElementById('tipoPc');
  const selectHoras = document.getElementById('horasReserva');

  if (selectPc) selectPc.addEventListener('change', actualizarTotalReserva);
  if (selectHoras) selectHoras.addEventListener('change', actualizarTotalReserva);

  actualizarTotalReserva();
});
