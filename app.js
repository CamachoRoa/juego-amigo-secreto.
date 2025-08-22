// Lógica del juego "Amigo Secreto"

// Array para almacenar los nombres
const amigos = [];

// Referencias a elementos del DOM
const input = document.getElementById("amigo");
const listaAmigos = document.getElementById("listaAmigos");
const resultado = document.getElementById("resultado");

// Agrega un nombre a la lista
function agregarAmigo() {
  const nombre = (input.value || "").trim();

  if (!nombre) {
    alert("Ingrese un nombre");
    input.focus();
    return;
  }

  amigos.push(nombre);
  actualizarLista();
  input.value = "";
  input.focus();
}

// Actualiza visualmente la lista de amigos
function actualizarLista() {
  // Limpiar contenido anterior
  listaAmigos.innerHTML = "";

  // Crear un <li> por cada nombre
  amigos.forEach((nombre) => {
    const li = document.createElement("li");
    li.textContent = nombre;
    li.setAttribute("role", "listitem");
    listaAmigos.appendChild(li);
  });
}

// Sortea un amigo aleatoriamente
function sortearAmigo() {
  // Limpiamos resultado anterior
  resultado.innerHTML = "";

  if (amigos.length === 0) {
    alert("Agrega al menos un nombre antes de sortear");
    input.focus();
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  const seleccionado = amigos[indice];

  const li = document.createElement("li");
  li.textContent = `🎉 ${seleccionado} 🎉`;
  li.classList.add("resultado-sorteo"); // estilo llamativo
  li.setAttribute("role", "status");

  resultado.appendChild(li);
}

// Permitir agregar con Enter en la caja de texto
document.addEventListener("DOMContentLoaded", () => {
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        agregarAmigo();
      }
    });
  }
});

// Exponer funciones globalmente para los botones con onclick en el HTML
window.agregarAmigo = agregarAmigo;
window.sortearAmigo = sortearAmigo;
