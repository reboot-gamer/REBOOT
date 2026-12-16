// Menú móvil en Android
const sidebar = document.getElementById('sidebar');
const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');

menuToggle.addEventListener('click', () => {
  sidebar.classList.add('open');
});

closeMenu.addEventListener('click', () => {
  sidebar.classList.remove('open');
});

// Cerrar menú al tocar un enlace en celular
document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', () => {
    sidebar.classList.remove('open');
  });
});

// Scroll suave
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Simulador de Reserva
function confirmarReserva() {
  const fecha = document.getElementById('fechaReserva').value;
  const hora = document.getElementById('horaReserva').value;
  alert(`¡PC Reservada con éxito!\nFecha: ${fecha}\nHorario: ${hora} hs\nTe esperamos en REBOOT.`);
}

// Simulador de Canje de Puntos
let puntosActuales = 250;

function canjear(premio, costo) {
  if (puntosActuales >= costo) {
    puntosActuales -= costo;
    document.getElementById('userPoints').innerText = puntosActuales;
    alert(`¡Canjeaste ${premio}! Te quedan ${puntosActuales} puntos.`);
  } else {
    alert(`No tenés suficientes puntos para ${premio} (necesitás ${costo} pts).`);
  }
}
