const buscador = document.getElementById("buscar");
const boton = document.getElementById("cargar");
const galeria = document.getElementById("galeria");

async function cargarRecetas(texto) {
  try {
    const respuesta = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${texto}`,
    );

    const datos = await respuesta.json();

    galeria.innerHTML = "";

    if (!datos.meals) {
      galeria.innerHTML = `
        <div class="mensaje">
          <p>🍳 No se encontraron recetas para <strong>"${texto}"</strong>.</p>
        </div>
      `;
      return;
    }

    datos.meals.forEach((receta) => {
      // Validamos que no vengan datos nulos de la API
      const categoria = receta.strCategory || "General";
      const origen =
        receta.strArea && receta.strArea !== "Unknown"
          ? receta.strArea
          : "Internacional";

      galeria.innerHTML += `
        <article class="card">
          <h2>${receta.strMeal}</h2>

          <div class="detalle-receta">
            <img
              src="${receta.strMealThumb}"
              alt="${receta.strMeal}"
              loading="lazy"
            />

            <div class="card-info">
              <p><strong>Categoría:</strong> ${categoria}</p>
              <p><strong>Origen:</strong> ${origen}</p>
            </div>
          </div>
        </article>
      `;
    });
  } catch (error) {
    console.error("Error al obtener las recetas:", error);

    galeria.innerHTML = `
      <div class="mensaje">
        <p>⚠️ Hubo un problema al conectar con el servidor. Inténtalo más tarde.</p>
      </div>
    `;
  }
}

async function buscarRecetas() {
  const texto = buscador.value.trim();

  // Si el usuario borra la búsqueda, cargamos recetas por defecto
  if (texto === "") {
    cargarRecetas("a");
    return;
  }

  cargarRecetas(texto);
}

// Event Listeners
boton.addEventListener("click", buscarRecetas);

buscador.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    buscarRecetas();
  }
});

// Carga inicial al abrir la página
cargarRecetas("a");
