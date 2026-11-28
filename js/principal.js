// La Suomilandia — pequeños comportamientos de la web.

// 1. Menú en celulares: el botón "Menú" abre y cierra la lista de páginas.
const boton = document.querySelector(".menu-boton");
const menu = document.querySelector(".menu");
if (boton && menu) {
  boton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");
  });
}

// 2. Nieve que cae en la portada (solo si existe el contenedor .nieve).
const nieve = document.querySelector(".nieve");
if (nieve) {
  for (let i = 0; i < 40; i++) {
    const copo = document.createElement("span");
    const tamano = 3 + Math.random() * 5;
    copo.style.left = Math.random() * 100 + "%";
    copo.style.width = copo.style.height = tamano + "px";
    copo.style.opacity = 0.4 + Math.random() * 0.5;
    copo.style.animationDuration = 8 + Math.random() * 10 + "s";
    copo.style.animationDelay = -Math.random() * 18 + "s";
    nieve.appendChild(copo);
  }
}

// 3. Año actual en el pie de página.
document.querySelectorAll(".anio").forEach((el) => (el.textContent = new Date().getFullYear()));

// 4. Lista de aviso de pedidos: guarda el mail en el Google Form de La Suomilandia
//    sin salir de la página. Si no hay JavaScript, el formulario igual se envía a Google.
document.querySelectorAll("form.aviso").forEach((form) => {
  const estado = form.querySelector(".aviso__estado");
  const boton = form.querySelector('button[type="submit"]');
  const avisar = (texto, tipo) => {
    estado.textContent = texto;
    estado.className = "aviso__estado aviso__estado--" + tipo;
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.querySelector(".aviso__trampa").value) return; // trampa para robots
    boton.disabled = true;
    avisar("Anotando…", "ok");
    try {
      // Google no deja leer la respuesta desde otra web ("no-cors"):
      // si el envío no da error de red, el mail quedó guardado.
      await fetch(form.action, { method: "POST", mode: "no-cors", body: new FormData(form) });
      form.reset();
      avisar("¡Listo! Te avisamos apenas abramos los pedidos. 🧁", "ok");
    } catch (err) {
      avisar("Uy, no se pudo anotar ahora. Probá de nuevo en un rato o escribinos a lasuomilandia@gmail.com.", "error");
    } finally {
      boton.disabled = false;
    }
  });
});
