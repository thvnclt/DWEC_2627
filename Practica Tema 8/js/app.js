/*
  Tarea 8 · DWEC · Theo Van Celst
  Formulario de inscripción.

  Cómo usar esta plantilla:
  · Los ejercicios 1 a 3 son HTML: el formulario se valida y se envía solo, sin JavaScript.
  · Desde el ejercicio 4, la validación la haces tú: añade novalidate al <form>.
  · Los errores se escriben debajo de cada campo con mostrarError(); nada de alert().
  · Como en el tema 7: flechas en los callbacks. Dentro de ellos, this NO es el formulario:
    usa e.target o la constante form.
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");

const form = document.querySelector("#inscripcion");
const email = document.querySelector("#email");
const email2 = document.querySelector("#email2");
const comentarios = document.querySelector("#comentarios");
const contador = document.querySelector("#contador");
const nivel = document.querySelector("#nivel");
const valorNivel = document.querySelector("#valorNivel");
const verResumen = document.querySelector("#verResumen");
const avisoResumen = document.querySelector("#avisoResumen");
const resumen = document.querySelector("#resumen");

// ============================================================
// Mostrar y quitar los errores junto al campo
// Cada campo está en un <div class="mb-3"> con su <div class="invalid-feedback">
// ============================================================

// Ya está hecha: es el modelo
function mostrarError(campo, mensaje) {
  campo.classList.add("is-invalid");                         // borde rojo de Bootstrap
  const aviso = campo.closest(".mb-3").querySelector(".invalid-feedback");
  aviso.textContent = mensaje;
  aviso.classList.add("d-block");                            // visible también en los radio
}

function quitarError(campo) {
  if (campo.type === "radio") {
    const radios = form.querySelectorAll(`[name="${campo.name}"]`);
    radios.forEach((item) => {
      item.classList.remove("is-invalid");
    });
  } else {
    campo.classList.remove("is-invalid");
  }

  const grupo = campo.closest(".mb-3");
  if (grupo) {
    const aviso = grupo.querySelector(".invalid-feedback");
    if (aviso) {
      aviso.textContent = "";
      aviso.classList.remove("d-block");
    }
  }
}

// ============================================================
// Ejercicio 4 · El mensaje de cada error
// ============================================================

// El texto de cada campo obligatorio cuando está vacío. La clave es el name (o el id, si no tiene name)
const OBLIGATORIOS = {
  nombre: "Escribe tu nombre y apellidos.",
  email: "Escribe tu correo electrónico.",
  email2: "Escribe tu correo electrónico.",
  nacimiento: "Selecciona tu fecha de nacimiento.",
  modalidad: "Elige una modalidad.",
  taller: "Selecciona un taller de la tarde.",
  condiciones: "Debes aceptar las condiciones."
};

function mensajeDe(campo) {
  const estado = campo.validity;

  if (estado.valueMissing) {
    return OBLIGATORIOS[campo.name || campo.id] || "Este campo es obligatorio.";
  }
  if (estado.customError) {
    return campo.validationMessage;
  }
  if (estado.typeMismatch) {
    return "Introduce un correo electrónico válido.";
  }
  if (estado.tooShort) {
    return `Escribe al menos ${campo.minLength} caracteres.`;
  }
  if (estado.patternMismatch || estado.rangeUnderflow || estado.rangeOverflow) {
    return campo.title;
  }

  return "Revisa este campo.";
}

function comprobarCorreos() {
  if (email2.value !== "" && email2.value !== email.value) {
    email2.setCustomValidity("Los dos correos no coinciden.");
  } else {
    email2.setCustomValidity("");
  }
}

// ============================================================
// Ejercicio 4 · La validación al enviar
// ============================================================

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Comprobando formulario antes de enviar...");

  comprobarCorreos();

  const campos = e.target.querySelectorAll("input, select, textarea");
  let primerFallo = null;

  campos.forEach((campo) => {
    if (campo.checkValidity()) {
      quitarError(campo);
    } else {
      mostrarError(campo, mensajeDe(campo));
      if (primerFallo === null) {
        primerFallo = campo;
      }
    }
  });

  if (primerFallo !== null) {
    console.log("Hay errores. Foco en:", primerFallo.id || primerFallo.name);
    primerFallo.focus();
    return;
  }

  console.log("Todo correcto. Enviando formulario...");
  e.target.submit();
});

// ============================================================
// Ejercicio 5 · Eventos de los campos
// ============================================================

comentarios.addEventListener("input", (e) => {
  contador.textContent = e.target.value.length;
});

nivel.addEventListener("input", (e) => {
  valorNivel.textContent = e.target.value;
});

email.addEventListener("input", () => {
  comprobarCorreos();
  if (email2.value !== "") {
    if (email2.checkValidity()) {
      quitarError(email2);
    } else {
      mostrarError(email2, mensajeDe(email2));
    }
  }
});

email2.addEventListener("input", () => {
  comprobarCorreos();
});

const camposFormulario = form.querySelectorAll("input, select, textarea");
camposFormulario.forEach((campo) => {
  const tipoEvento = (campo.type === "checkbox" || campo.type === "radio" || campo.tagName === "SELECT")
    ? "change"
    : "input";

  campo.addEventListener(tipoEvento, () => {
    if (campo.checkValidity()) {
      quitarError(campo);
    }
  });
});

form.addEventListener("reset", () => {
  console.log("Formulario reiniciado.");
  const camposReset = form.querySelectorAll("input, select, textarea");
  camposReset.forEach((campo) => {
    if (typeof campo.setCustomValidity === "function") {
      campo.setCustomValidity("");
    }
    quitarError(campo);
  });

  contador.textContent = "0";
  valorNivel.textContent = "5";
});

// ============================================================
// Ejercicio 6 · Resumen con FormData
// ============================================================

verResumen.addEventListener("click", () => {
  console.log("Leyendo datos con FormData...");
  const datos = new FormData(form);
  resumen.textContent = "";

  let cantidad = 0;
  for (const [campo, valor] of datos) {
    cantidad++;
    const item = document.createElement("li");
    item.className = "list-group-item d-flex justify-content-between align-items-start gap-2";

    const nombreCampo = document.createElement("strong");
    nombreCampo.textContent = campo;

    const valorCampo = document.createElement("span");
    valorCampo.textContent = valor === "" ? "(vacío)" : valor;

    item.appendChild(nombreCampo);
    item.appendChild(valorCampo);
    resumen.appendChild(item);
  }

  avisoResumen.textContent =
    `${cantidad} datos. «Repite el correo» no sale porque no tiene name, y las condiciones solo salen si están marcadas.`;
});