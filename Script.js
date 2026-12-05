// Base de datos inicial (se combina con los registros guardados en localStorage)
const tecnicosBase = [
  {
    id: 1,
    nombre: "Jorge Hernán Restrepo",
    categoria: "plomeria",
    telefono: "3104567890",
    barrio: "Álamos / Circunvalar",
    descripcion: "Detección de fugas, destape de cañerías con sonda eléctrica e instalación de grifería.",
    verificado: true
  },
  {
    id: 2,
    nombre: "Andrés Felipe Giraldo",
    categoria: "electricidad",
    telefono: "3129876543",
    barrio: "Cuba / El Jardín",
    descripcion: "Cortocircuitos, cambio de breakers, cableado estructurado e iluminación LED.",
    verificado: true
  },
  {
    id: 3,
    nombre: "Cerrajería Express Eje",
    categoria: "cerrajeria",
    telefono: "3152345678",
    barrio: "Centro / Dosquebradas",
    descripcion: "Apertura de puertas residenciales y vehículos 24 horas, cambio de guardas de seguridad.",
    verificado: true
  },
  {
    id: 4,
    nombre: "Luis Eduardo Montoya",
    categoria: "reparaciones",
    telefono: "3208765432",
    barrio: "Pinares / Cerritos",
    descripcion: "Instalación de soportes de TV, drywall, pintura y arreglos locativos generales.",
    verificado: true
  }
];

// Cargar datos guardados en el navegador o usar los base
let tecnicos = JSON.parse(localStorage.getItem("directorio_pereira")) || tecnicosBase;

// Referencias al DOM
const gridTecnicos = document.getElementById("grid-tecnicos");
const inputBusqueda = document.getElementById("input-busqueda");
const botonesCategoria = document.querySelectorAll(".btn-cat");
const modal = document.getElementById("modal-registro");
const btnAbrirModal = document.getElementById("btn-abrir-modal");
const btnCerrarModal = document.getElementById("btn-cerrar-modal");
const formTecnico = document.getElementById("form-tecnico");

let categoriaActual = "todos";

// Función para generar enlace directo a WhatsApp (Colombia +57)
function generarEnlaceWhatsApp(tecnico) {
  const mensaje = `Hola ${tecnico.nombre}, vi tu perfil en el Directorio de Servicios Pereira y necesito ayuda con un servicio de ${tecnico.categoria}.`;
  return `https://wa.me/57${tecnico.telefono}?text=${encodeURIComponent(mensaje)}`;
}

// Renderizar tarjetas en pantalla
function renderizarTecnicos() {
  const textoFiltro = inputBusqueda.value.toLowerCase().trim();
  gridTecnicos.innerHTML = "";

  const filtrados = tecnicos.filter(t => {
    const coincideCategoria = categoriaActual === "todos" || t.categoria === categoriaActual;
    const coincideTexto = t.nombre.toLowerCase().includes(textoFiltro) || 
                          t.barrio.toLowerCase().includes(textoFiltro) ||
                          t.descripcion.toLowerCase().includes(textoFiltro);
    return coincideCategoria && coincideTexto;
  });

  if (filtrados.length === 0) {
    gridTecnicos.innerHTML = `<p style="color: #94a3b8;">No se encontraron técnicos con esos criterios de búsqueda.</p>`;
    return;
  }

  filtrados.forEach(tecnico => {
    const card = document.createElement("article");
    card.className = "tarjeta";

    const estadoVerificado = tecnico.verificado 
      ? `<span class="badge-verificado">✔ Verificado</span>` 
      : `<span style="color: #facc15; font-size: 0.8rem;">⏳ Nuevo</span>`;

    card.innerHTML = `
      <div>
        <div class="tarjeta-header">
          <span class="badge-cat">${tecnico.categoria}</span>
          ${estadoVerificado}
        </div>
        <h3>${tecnico.nombre}</h3>
        <p class="barrio">📍 Zona: ${tecnico.barrio}</p>
        <p class="desc" style="margin-top: 0.6rem;">${tecnico.descripcion}</p>
      </div>
      <a href="${generarEnlaceWhatsApp(tecnico)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp">
        Contactar por WhatsApp
      </a>
    `;

    gridTecnicos.appendChild(card);
  });
}

// Eventos de filtros
botonesCategoria.forEach(btn => {
  btn.addEventListener("click", () => {
    botonesCategoria.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");
    categoriaActual = btn.dataset.categoria;
    renderizarTecnicos();
  });
});

inputBusqueda.addEventListener("input", renderizarTecnicos);

// Eventos del Modal
btnAbrirModal.addEventListener("click", () => modal.classList.remove("oculto"));
btnCerrarModal.addEventListener("click", () => modal.classList.add("oculto"));
window.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("oculto");
});

// Registro de nuevo técnico con validación
formTecnico.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const categoria = document.getElementById("categoria").value;
  const telefono = document.getElementById("telefono").value.trim();
  const barrio = document.getElementById("barrio").value.trim();
  const descripcion = document.getElementById("descripcion").value.trim();

  // Validación estricta de 10 dígitos numéricos
  if (!/^\d{10}$/.test(telefono)) {
    alert("Por favor ingresa un número de celular válido de 10 dígitos.");
    return;
  }

  const nuevoTecnico = {
    id: Date.now(),
    nombre,
    categoria,
    telefono,
    barrio,
    descripcion,
    verificado: false
  };

  tecnicos.unshift(nuevoTecnico);
  localStorage.setItem("directorio_pereira", JSON.stringify(tecnicos));

  formTecnico.reset();
  modal.classList.add("oculto");
  renderizarTecnicos();
});

// Inicializar vista
renderizarTecnicos();
