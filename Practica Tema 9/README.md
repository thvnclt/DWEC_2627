# Tarea 9 · Laboratorio de eventos

**Autor:** Theo Van Celst · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 9.** Cómo usarla:
>
> 1. Copia esta carpeta en tu repositorio de DWEC y cámbiale el nombre a `tema09`.
> 2. `index.html` ya está maquetado: una card por ejercicio. No cambies los `id` ni el `onclick` del primer botón.
> 3. `js/app.js` trae hechas las funciones que pintan (`anotar1()`, `anotar3()`, `actualizarTotal()`…), `guardarCookie()` y la expresión del DNI como modelo. El resto, con `TODO`.
> 4. Los eventos, con `addEventListener`. Flechas en los callbacks y, dentro de ellos, `e.target` o `e.currentTarget` en vez de `this`. Nada de `alert()`.
> 5. Ábrela siempre con Live Server: con doble clic (`file://`) las cookies del ejercicio 6 no se guardan.
> 6. Sustituye las imágenes de `capturas/` por las tuyas, **con el mismo nombre**.
> 7. Todo lo que va entre [corchetes] es un hueco: cámbialo por lo tuyo. Al terminar, borra este aviso.

[Una o dos líneas: qué hay en esta carpeta y cómo se ve. Por ejemplo: abrir la carpeta en VS Code, pulsar **Go Live** y probarla con la consola abierta (F12).]

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Inicio: Se ven las seis tarjetas y mi nombre en la barra superior.

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Eventos y teclado: El registro muestra los cuatro botones y la tecla Mayús+A.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Propagación e ideas: El clic se detiene en la caja del medio y la idea nueva aparece tachada.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Expresiones regulares: Se marcan los campos válidos e inválidos y se ocultan tres teléfonos.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Cookies: El saludo y el tema oscuro se mantienen al recargar.

## Reflexión

El burbujeo hace que los clics de cada idea lleguen al manejador de la lista.
Así puedo tachar o borrar ideas nuevas con el mismo manejador.
Una expresión regular comprueba si un dato tiene el formato esperado.
El servidor también debe validarlo porque la comprobación del navegador se puede saltar.
En una cookie guardaría una preferencia como el tema claro u oscuro.
Nunca guardaría una contraseña en una cookie.

## Fuentes

http://127.0.0.1:5500/Practica%20Tema%209/index.html

## Uso de IA

Si he usado IA para ayudarme por cada parte que no funciona y resolver algunas parte.
