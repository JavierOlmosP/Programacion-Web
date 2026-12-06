const url = "https://jsonplaceholder.typicode.com/users";
const cabeceras = { "Content-Type": "application/json; charset=UTF-8" };

const btnCargar = document.querySelector("#btnCargar");
const btnBuscar = document.querySelector("#btnBuscar");
const btnLimpiar = document.querySelector("#btnLimpiar");
const inputId = document.querySelector("#idUsuario");
const contenedor = document.querySelector("#usuarios");
const totalUsuarios = document.querySelector("#totalUsuarios");
const mensaje = document.querySelector("#mensaje");
const formulario = document.querySelector("#formUsuario");
const tituloForm = document.querySelector("#tituloForm");
const btnGuardar = document.querySelector("#btnGuardar");
const btnCancelar = document.querySelector("#btnCancelar");
const campos = {
  nombre: document.querySelector("#nombre"),
  username: document.querySelector("#username"),
  email: document.querySelector("#email"),
  telefono: document.querySelector("#telefono"),
  sitioWeb: document.querySelector("#sitioWeb"),
  ciudad: document.querySelector("#ciudad")
};
let editando = null;

btnCargar.addEventListener("click", cargarUsuarios);
btnBuscar.addEventListener("click", buscarUsuario);
btnLimpiar.addEventListener("click", limpiarResultados);
formulario.addEventListener("submit", guardarUsuario);
btnCancelar.addEventListener("click", cancelarEdicion);

function mostrarMensaje(texto, tipo = "") {
  mensaje.textContent = texto;
  mensaje.className = tipo;
}

function actualizarTotal() {
  totalUsuarios.textContent = `Total de usuarios: ${contenedor.children.length}`;
}

function crearTarjeta(usuario) {
  const tarjeta = document.createElement("article");
  tarjeta.dataset.id = usuario.id;
  tarjeta.innerHTML = `
    <h2>${usuario.name}</h2>
    ${usuario.local ? '<span class="etiqueta-local">Registro local (no existe en la API)</span>' : ""}
    <p><strong>ID:</strong> ${usuario.id}</p>
    <p><strong>Usuario:</strong> ${usuario.username}</p>
    <p><strong>Email:</strong> ${usuario.email}</p>
    <p><strong>Teléfono:</strong> ${usuario.phone}</p>
    <p><strong>Ciudad:</strong> ${usuario.address.city}</p>
    <a href="https://${usuario.website}" target="_blank" rel="noopener noreferrer">Visitar sitio</a>
    <div class="botones">
      <button class="btnEditar">Editar</button>
      <button class="btnEliminar peligro">Eliminar</button>
    </div>
  `;

  tarjeta.querySelector(".btnEditar").addEventListener("click", () => iniciarEdicion(usuario, tarjeta));
  tarjeta.querySelector(".btnEliminar").addEventListener("click", () => eliminarUsuario(usuario, tarjeta));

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
      contenedor.innerHTML = "";
      datos.forEach(usuario => {
        contenedor.appendChild(crearTarjeta(usuario));
      });
      actualizarTotal();
      mostrarMensaje(`Se cargaron ${datos.length} usuarios correctamente.`, "ok");
    })
    .catch(error => {
      console.error("Error al consumir la API:", error);
      totalUsuarios.textContent = "";
      mostrarMensaje("No fue posible cargar los usuarios.", "error");
    });
}

function buscarUsuario() {
  const id = inputId.value.trim();

  if (id === "" || Number(id) < 1) {
    mostrarMensaje("Ingrese un ID válido (número mayor a 0).", "error");
    return;
  }

  mostrarMensaje("Buscando usuario...");
  contenedor.innerHTML = "";
  totalUsuarios.textContent = "";

  fetch(`${url}/${id}`)
    .then(validarRespuesta)
    .then(usuario => {
      contenedor.appendChild(crearTarjeta(usuario));
      actualizarTotal();
      mostrarMensaje(`Usuario con ID ${id} encontrado.`, "ok");
    })
    .catch(error => {
      console.error("Error al buscar el usuario:", error);
      totalUsuarios.textContent = "";
      mostrarMensaje(`No se encontró el usuario con ID ${id}.`, "error");
    });
}

function leerFormulario() {
  let valido = true;

  Object.values(campos).forEach(campo => {
    campo.classList.remove("invalido");
    if (campo.value.trim() === "") {
      campo.classList.add("invalido");
      valido = false;
    }
  });
  if (!campos.email.value.includes("@")) {
    campos.email.classList.add("invalido");
    valido = false;
  }
  if (!valido) {
    return null;
  }

  return {
    name: campos.nombre.value.trim(),
    username: campos.username.value.trim(),
    email: campos.email.value.trim(),
    phone: campos.telefono.value.trim(),
    website: campos.sitioWeb.value.trim(),
    address: { city: campos.ciudad.value.trim() }
  };
}

function guardarUsuario(evento) {
  evento.preventDefault();
  const datos = leerFormulario();

  if (datos === null) {
    mostrarMensaje("Complete todos los campos con datos válidos.", "error");
    return;
  }

  if (editando === null) {
    crearUsuario(datos);
  } else {
    actualizarUsuario(datos);
  }
}

function iniciarEdicion(usuario, tarjeta) {
  editando = { usuario, tarjeta };
  campos.nombre.value = usuario.name;
  campos.username.value = usuario.username;
  campos.email.value = usuario.email;
  campos.telefono.value = usuario.phone;
  campos.sitioWeb.value = usuario.website;
  campos.ciudad.value = usuario.address.city;

  tituloForm.textContent = `Editar usuario #${usuario.id}`;
  btnGuardar.textContent = "Guardar cambios";
  btnCancelar.hidden = false;
  mostrarMensaje(`Editando al usuario con ID ${usuario.id}.`);
  formulario.scrollIntoView({ behavior: "smooth" });
}

function cancelarEdicion() {
  editando = null;
  formulario.reset();
  Object.values(campos).forEach(campo => campo.classList.remove("invalido"));
  tituloForm.textContent = "Crear usuario";
  btnGuardar.textContent = "Crear usuario";
  btnCancelar.hidden = true;
}

function idLibre(idApi) {
  const ids = Array.from(contenedor.children).map(tarjeta => Number(tarjeta.dataset.id));
  return ids.includes(idApi) ? Math.max(0, ...ids) + 1 : idApi;
}

function crearUsuario(datos) {
  mostrarMensaje("Creando usuario...");

  fetch(url, {
    method: "POST",
    headers: cabeceras,
    body: JSON.stringify(datos)
  })
    .then(validarRespuesta)
    .then(respuesta => {
      console.log("Respuesta del POST:", respuesta);
      const nuevo = { ...datos, id: idLibre(respuesta.id), local: true };
      contenedor.appendChild(crearTarjeta(nuevo));
      actualizarTotal();
      cancelarEdicion();
      mostrarMensaje(`Usuario creado (la API respondió con id ${respuesta.id}).`, "ok");
    })
    .catch(error => {
      console.error("Error al crear el usuario:", error);
      mostrarMensaje("No fue posible crear el usuario.", "error");
    });
}

function actualizarUsuario(datos) {
  const { usuario, tarjeta } = editando;
  const actualizado = {
    ...usuario,
    ...datos,
    address: { ...usuario.address, ...datos.address }
  };

  mostrarMensaje("Actualizando usuario...");

  const solicitud = usuario.local
    ? Promise.resolve(actualizado)
    : fetch(`${url}/${usuario.id}`, {
        method: "PUT",
        headers: cabeceras,
        body: JSON.stringify(actualizado)
      }).then(validarRespuesta);

  solicitud
    .then(respuesta => {
      console.log("Respuesta del PUT:", respuesta);
      tarjeta.replaceWith(crearTarjeta(actualizado));
      cancelarEdicion();
      mostrarMensaje(
        usuario.local
          ? `Usuario ${usuario.id} actualizado solo en pantalla (registro local).`
          : `Usuario ${usuario.id} actualizado correctamente (PUT).`,
        "ok"
      );
    })
    .catch(error => {
      console.error("Error al actualizar el usuario:", error);
      mostrarMensaje(`No fue posible actualizar el usuario ${usuario.id}.`, "error");
    });
}

function eliminarUsuario(usuario, tarjeta) {
  if (!confirm(`¿Eliminar al usuario con ID ${usuario.id}?`)) {
    return;
  }

  mostrarMensaje("Eliminando usuario...");

  const solicitud = usuario.local
    ? Promise.resolve({})
    : fetch(`${url}/${usuario.id}`, { method: "DELETE" }).then(validarRespuesta);

  solicitud
    .then(respuesta => {
      console.log("Respuesta del DELETE:", respuesta);
      tarjeta.remove();
      actualizarTotal();
      if (editando !== null && editando.usuario === usuario) {
        cancelarEdicion();
      }
      mostrarMensaje(`Usuario ${usuario.id} eliminado correctamente.`, "ok");
    })
    .catch(error => {
      console.error("Error al eliminar el usuario:", error);
      mostrarMensaje(`No fue posible eliminar el usuario ${usuario.id}.`, "error");
    });
}

function limpiarResultados() {
  contenedor.innerHTML = "";
  totalUsuarios.textContent = "Total de usuarios: 0";
  mostrarMensaje("");
  inputId.value = "";
  cancelarEdicion();
}