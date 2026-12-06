const url = "https://j sonplaceholder.typicode.com/users";

const btnCargar = document.querySelector("#btnCargar");
const btnBuscar = document.querySelector("#btnBuscar");
const btnLimpiar = document.querySelector("#btnLimpiar");
const inputId = document.querySelector("#idUsuario");
const contenedor = document.querySelector("#usuarios");
const totalUsuarios = document.querySelector("#totalUsuarios");
const mensaje = document.querySelector("#mensaje");

btnCargar.addEventListener("click", cargarUsuarios);
btnBuscar.addEventListener("click", buscarUsuario);
btnLimpiar.addEventListener("click", limpiarResultados);

function mostrarMensaje(texto, esError = false) {
  mensaje.textContent = texto;
  mensaje.className = esError ? "error" : "";
}

function crearTarjeta(usuario) {
  const tarjeta = document.createElement("article");
  tarjeta.innerHTML = `
    <h2>${usuario.name}</h2>
    <p><strong>ID:</strong> ${usuario.id}</p>
    <p><strong>Usuario:</strong> ${usuario.username}</p>
    <p><strong>Email:</strong> ${usuario.email}</p>
    <p><strong>Teléfono:</strong> ${usuario.phone}</p>
    <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
    <a href="https://${usuario.website}" target="_blank" rel="noopener noreferrer">Visitar sitio</a>
  `;
  return tarjeta;
}

function validarRespuesta(respuesta) {
  if (!respuesta.ok) {
    throw new Error("Error HTTP: " + respuesta.status);
  }
  return respuesta.json();
}

function cargarUsuarios() {
  mostrarMensaje("Cargando usuarios...");
  contenedor.innerHTML = "";
  totalUsuarios.textContent = "";

  fetch(url)
    .then(validarRespuesta)
    .then(datos => {
      mostrarMensaje("");
      contenedor.innerHTML = ""; 
      totalUsuarios.textContent = `Total de usuarios: ${datos.length}`;
      datos.forEach(usuario => {
        contenedor.appendChild(crearTarjeta(usuario));
      });
    })
    .catch(error => {
      console.error("Error al consumir la API:", error);
      totalUsuarios.textContent = "";
      mostrarMensaje("No fue posible cargar los usuarios.", true);
    });
}

function buscarUsuario() {
  const id = inputId.value.trim();

  if (id === "" || Number(id) < 1) {
    mostrarMensaje("Ingrese un ID válido (número mayor a 0).", true);
    return;
  }

  mostrarMensaje("Buscando usuario...");
  contenedor.innerHTML = "";
  totalUsuarios.textContent = "";

  fetch(`${url}/${id}`)
    .then(validarRespuesta)
    .then(usuario => {
      mostrarMensaje("");
      totalUsuarios.textContent = "Total de usuarios: 1";
      contenedor.appendChild(crearTarjeta(usuario));
    })
    .catch(error => {
      console.error("Error al buscar el usuario:", error);
      totalUsuarios.textContent = "";
      mostrarMensaje(`No se encontró el usuario con ID ${id}.`, true);
    });
}

function limpiarResultados() {
  contenedor.innerHTML = "";
  totalUsuarios.textContent = "Total de usuarios: 0";
  mostrarMensaje("");
  inputId.value = "";
}