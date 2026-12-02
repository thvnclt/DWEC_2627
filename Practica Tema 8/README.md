# Tarea 8 · Formulario de inscripción

**Autor:** Theo Van Celst · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Formulario de inscripción a las Jornadas de Desarrollo Web 2026. Abre `index.html` con **Go Live** y pulsa **F12** para ver la consola.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="Formulario vacío con Theo Van Celst en la barra superior" width="600">

La barra muestra el nombre del autor y el formulario vacío tiene dos grupos, «Tus datos» y «Tu inscripción».

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="Burbuja nativa de Brave con el mensaje Completa este campo" width="600">

Con «Nombre y apellidos» vacío, Brave mostró «Completa este campo». Al quitar `required` del DOM, el navegador permitió el envío con `nombre=`. El servidor debe comprobar ese dato.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="Página de inscripción recibida con los parámetros en la URL y en una tabla" width="600">

Los datos llegan en la URL por GET y `URLSearchParams` permite mostrarlos en la tabla. «Repite el correo» queda fuera porque carece de `name`. Una contraseña en la URL podría quedar en el historial o en los registros.

### d) Ejercicio 4: los errores, junto a cada campo

<img src="capturas/d-ej4-errores.png" alt="Mensajes de validación debajo de los campos incorrectos" width="600">

- Nombre vacío → mensaje de campo obligatorio (`valueMissing`).
- Correo «test» → formato inválido (`typeMismatch`).
- Teléfono «123» → se requieren 9 cifras (`patternMismatch` y `title`).
- Fecha de 1930 → anterior al mínimo (`rangeUnderflow` y `title`).

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="Contador en 44, nivel en 8, correos distintos y resumen con nueve datos" width="600">

El contador marca 44 de 200 y el nivel, 8 de 10. Los correos distintos muestran un aviso y `FormData` lista nueve datos sin enviar el formulario.

## Reflexión

JavaScript muestra los errores junto a cada campo.  
También comprueba si coinciden los correos.  
Los eventos actualizan el contador y el nivel al instante.  
La validación del navegador se puede modificar y el servidor debe volver a comprobar los datos.  
Una función flecha hereda `this` de su contexto. En `submit` uso `e.target` para acceder al formulario.

## Fuentes

- [MDN · Validación de formularios HTML y Constraint Validation API](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)
- [MDN · FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData)

## Uso de IA

Me ayude de la ia por algunos ejercicio que tenio fallo. Tambien por hacer las capturas y las pruebas del formulario.
