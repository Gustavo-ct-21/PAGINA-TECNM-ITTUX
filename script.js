document.addEventListener("DOMContentLoaded", function () {
    const body = document.body;
    const search = document.getElementById("buscadorNoticias");
    const resultado = document.getElementById("resultadoBusqueda");
    const tarjetas = Array.from(document.querySelectorAll(".tarjeta"));
    const increase = document.getElementById("aumentarTexto");
    const decrease = document.getElementById("disminuirTexto");
    const reset = document.getElementById("restaurarTexto");
    const contrast = document.getElementById("contraste");

    // Búsqueda de noticias: filtra las tarjetas visibles por título/contenido.
    function buscarNoticias() {
        const q = search.value.trim().toLowerCase();
        let visibles = 0;
        tarjetas.forEach(card => {
            const texto = card.innerText.toLowerCase();
            const mostrar = !q || texto.includes(q);
            card.style.display = mostrar ? "block" : "none";
            if (mostrar) visibles++;
        });
        if (!q) {
            resultado.textContent = "";
        } else {
            resultado.textContent = visibles + " resultado(s) encontrado(s).";
        }
    }
    search.addEventListener("input", buscarNoticias);
    search.addEventListener("keydown", e => {
        if (e.key === "Enter") buscarNoticias();
    });

    // Accesibilidad de tamaño de texto.
    let escala = 100;
    function aplicarEscala() {
        body.style.fontSize = escala + "%";
    }
    increase.addEventListener("click", () => { escala = Math.min(125, escala + 10); aplicarEscala(); });
    decrease.addEventListener("click", () => { escala = Math.max(85, escala - 10); aplicarEscala(); });
    reset.addEventListener("click", () => { escala = 100; aplicarEscala(); });

    // Modo de contraste visual.
    contrast.addEventListener("click", () => body.classList.toggle("alto-contraste"));

    // Evita navegación en enlaces de demostración que no tienen destino real.
    document.querySelectorAll('a[href="#"]').forEach(enlace => {
        enlace.addEventListener("click", e => e.preventDefault());
    });

    // Cierra/abre visualmente los submenús con teclado y mantiene accesibilidad básica.
    document.querySelectorAll(".menu-dropdown > a").forEach(enlace => {
        enlace.addEventListener("click", e => {
            const menu = enlace.parentElement;
            const dropdown = menu.querySelector(".dropdown-contenido");
            if (dropdown) {
                e.preventDefault();
                const visible = dropdown.style.display === "block";
                document.querySelectorAll(".dropdown-contenido").forEach(d => d.style.display = "none");
                dropdown.style.display = visible ? "none" : "block";
            }
        });
    });

    document.addEventListener("click", e => {
        if (!e.target.closest(".menu-dropdown")) {
            document.querySelectorAll(".dropdown-contenido").forEach(d => d.style.display = "none");
        }
    });
});
