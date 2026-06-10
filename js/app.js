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
        <p>No se encontraron recetas para "${texto}".</p>
      `;
      return;
    }

    datos.meals.forEach((receta) => {
      galeria.innerHTML += `
        <div class="card">
          <h2>${receta.strMeal}</h2>

          <div class="detalle-receta">
            <img
              src="${receta.strMealThumb}"
              alt="${receta.strMeal}"
            />

            <p>
              <strong>Categoría:</strong> ${receta.strCategory}<br><br>

              <strong>Origen:</strong> ${receta.strArea}
            </p>
          </div>
        </div>
      `;
    });
  } catch (error) {
    console.error(error);

    galeria.innerHTML = `
      <p>Error al conectar con la API.</p>
    `;
  }
}

async function buscarRecetas() {
  const texto = buscador.value.trim();

  // Si el usuario no escribe nada,
  // volvemos a mostrar las recetas destacadas
  // en lugar de dejar la página vacía.
  if (texto === "") {
    cargarRecetas("a");
    return;
  }

  cargarRecetas(texto);
}

boton.addEventListener("click", buscarRecetas);

buscador.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    buscarRecetas();
  }
});

// Recetas de portada al abrir la página
cargarRecetas("a");
