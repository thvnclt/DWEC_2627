/*
  Tarea 8 · DWEC · Theo Van Celst
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

const consulta = document.querySelector("#consulta");
const cuerpoTabla = document.querySelector("#datos");

consulta.textContent = location.search || "(Sin parámetros en la URL)";

const parametros = new URLSearchParams(location.search);
console.log("Ha llegado:", location.search);
let tieneDatos = false;

for (const [clave, valor] of parametros) {
  tieneDatos = true;
  const fila = document.createElement("tr");

  const celdaClave = document.createElement("td");
  celdaClave.textContent = clave;

  const celdaValor = document.createElement("td");
  celdaValor.textContent = valor;

  fila.appendChild(celdaClave);
  fila.appendChild(celdaValor);
  cuerpoTabla.appendChild(fila);
}

if (!tieneDatos) {
  const fila = document.createElement("tr");
  const celda = document.createElement("td");
  celda.colSpan = 2;
  celda.className = "text-body-secondary";
  celda.textContent = "No ha llegado ningún dato en la URL.";
  fila.appendChild(celda);
  cuerpoTabla.appendChild(fila);
}

console.log("nombre =", parametros.get("nombre"));