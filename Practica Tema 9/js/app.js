// Tarea 9 · Laboratorio de eventos · Theo Van Celst

console.log("app.js cargado");

// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1("atributo onclick", "mezcla HTML y JavaScript; solo se ve en código antiguo");
}

const btnPropiedad = document.querySelector("#btnPropiedad");
btnPropiedad.onclick = () => anotar1("propiedad onclick", "primer manejador");
btnPropiedad.onclick = () => anotar1("propiedad onclick", "segundo manejador");

const btnListener = document.querySelector("#btnListener");
btnListener.addEventListener("click", () => anotar1("addEventListener", "primer manejador"));
btnListener.addEventListener("click", () => anotar1("addEventListener", "segundo manejador"));

document.querySelector("#btnUnaVez").addEventListener("click", (e) => {
  anotar1("once", "solo se ejecuta una vez");
  console.log("Ejercicio 1 · target y currentTarget:", e.target, e.currentTarget);
  e.currentTarget.textContent = "Ya no responde";
}, { once: true });

// Ya está hecha: vacía el registro (también la usa el atajo del ejercicio 2)
function limpiarRegistro1() {
  registro1.textContent = "";
}

document.querySelector("#limpiar1").addEventListener("click", () => {
  limpiarRegistro1();
  console.log("Ejercicio 1 · Registro limpio");
});


// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

const mayus = document.querySelector("#mayus");
const ctrl = document.querySelector("#ctrl");
const alt = document.querySelector("#alt");

teclas.addEventListener("keydown", (e) => {
  tecla.textContent = e.key;
  codigo.textContent = e.code;
  marcar(mayus, e.shiftKey);
  marcar(ctrl, e.ctrlKey);
  marcar(alt, e.altKey);
  console.log("Ejercicio 2 · Tecla y código:", e.key, e.code);
});

const aviso2 = document.querySelector("#aviso2");
document.querySelector("#soloCifras").addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/^[0-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    aviso2.textContent = `«${e.key}» no es una cifra: no se escribe.`;
    console.log("Ejercicio 2 · Carácter bloqueado:", e.key);
    return;
  }
  aviso2.textContent = "";
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  limpiarRegistro1();
  document.querySelector("#registro3").textContent = "";
  teclas.value = "";
  tecla.textContent = "–";
  codigo.textContent = "–";
  [mayus, ctrl, alt].forEach((etiqueta) => marcar(etiqueta, false));
  console.log("Ejercicio 2 · Registros y teclado reiniciados");
});


// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

document.querySelectorAll("#exterior, #medio, #interior").forEach((caja) => {
  caja.addEventListener("click", (e) => {
    if (verCaptura.checked) anotar3(e, "captura");
  }, true);

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");
    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();
      registro3.lastElementChild.append(" → stopPropagation()");
      console.log("Ejercicio 3 · Propagación detenida en medio");
    }
  });
});


// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent = `${hechas} de ${ideas.children.length}`;
}

function crearIdea(texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");
  const span = document.createElement("span");
  span.classList.add("flex-grow-1");
  span.textContent = texto;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.classList.add("btn-close");
  boton.setAttribute("aria-label", "Borrar");
  li.append(span, boton);
  ideas.append(li);
}

document.querySelector("#formIdea").addEventListener("submit", (e) => {
  e.preventDefault();
  const texto = idea.value.trim();
  idea.classList.toggle("is-invalid", texto === "");
  if (texto === "") {
    console.log("Ejercicio 4 · Idea vacía");
    return;
  }
  crearIdea(texto);
  e.target.reset();
  actualizarTotal();
  console.log("Ejercicio 4 · Idea añadida:", texto);
});

idea.addEventListener("input", (e) => e.target.classList.remove("is-invalid"));

ideas.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  if (e.target.closest(".btn-close")) {
    li.remove();
    console.log("Ejercicio 4 · Idea borrada");
  } else {
    const hecha = li.classList.toggle("text-decoration-line-through");
    li.classList.toggle("text-body-secondary", hecha);
    console.log("Ejercicio 4 · Idea hecha:", hecha);
  }
  actualizarTotal();
});

actualizarTotal();


// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i,
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4} ?[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[A-Z]{2,}$/i
};

const comprobador = document.querySelector("#comprobador");
const patron = document.querySelector("#patron");
comprobador.addEventListener("input", (e) => {
  const campo = e.target;
  const expresion = REGLAS[campo.id];
  if (!expresion) return;
  const valor = campo.value.trim();
  const valido = valor !== "" && expresion.test(valor);
  patron.textContent = String(expresion);
  campo.classList.toggle("is-valid", valido);
  campo.classList.toggle("is-invalid", valor !== "" && !valido);
  console.log("Ejercicio 5 · Campo y estado:", campo.id, valor === "" ? "vacío" : valido);
});

comprobador.addEventListener("submit", (e) => e.preventDefault());

document.querySelector("#ocultar").addEventListener("click", () => {
  const texto = document.querySelector("#texto5").value;
  const telefono = /[6789][0-9]{8}/g;
  const coincidencias = texto.match(telefono);
  const total = coincidencias === null ? 0 : coincidencias.length;
  document.querySelector("#resultado5").textContent = texto.replace(telefono, "*********");
  document.querySelector("#aviso5").textContent = `Teléfonos ocultados: ${total}.`;
  console.log("Ejercicio 5 · Teléfonos ocultados:", total);
});


// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30;                      // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

function leerCookie(nombre) {
  const prefijo = `${nombre}=`;
  const cookie = document.cookie.split("; ").find((parte) => parte.startsWith(prefijo));
  if (cookie === undefined) return null;
  try {
    return decodeURIComponent(cookie.slice(prefijo.length));
  } catch {
    return null;
  }
}

function borrarCookie(nombre) {
  document.cookie = `${nombre}=; max-age=0; path=/; SameSite=Lax`;
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute("data-bs-theme", tema === "oscuro" ? "dark" : "light");
}

function mostrarPreferencias() {
  const nombre = leerCookie("nombre");
  const tema = leerCookie("tema") === "oscuro" ? "oscuro" : "claro";
  aplicarTema(tema);
  document.querySelector("#temaClaro").checked = tema === "claro";
  document.querySelector("#temaOscuro").checked = tema === "oscuro";
  nombre6.value = nombre ?? "";
  document.querySelector("#saludo").textContent = nombre
    ? `Hola, ${nombre}. Tu tema es el ${tema}.`
    : "No hay preferencias guardadas.";
  document.querySelector("#verCookies").textContent = document.cookie || "(vacío)";
  console.log("Ejercicio 6 · Preferencias aplicadas:", tema);
}

formPrefs.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = nombre6.value.trim();
  nombre6.classList.toggle("is-invalid", nombre === "");
  if (nombre === "") {
    console.log("Ejercicio 6 · Nombre vacío");
    return;
  }
  const tema = e.target.querySelector("[name='tema']:checked").value;
  guardarCookie("nombre", nombre);
  guardarCookie("tema", tema);
  mostrarPreferencias();
  console.log("Ejercicio 6 · Preferencias guardadas");
});

nombre6.addEventListener("input", (e) => e.target.classList.remove("is-invalid"));

document.querySelector("#borrarPrefs").addEventListener("click", () => {
  borrarCookie("nombre");
  borrarCookie("tema");
  formPrefs.reset();
  nombre6.classList.remove("is-invalid");
  mostrarPreferencias();
  console.log("Ejercicio 6 · Preferencias borradas");
});

// Al cargar la página: lo que haya guardado de la otra vez
mostrarPreferencias();
