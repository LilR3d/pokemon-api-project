const searchBtn = document.getElementById("searchBtn");
const pokemonInput = document.getElementById("pokemonInput");
const pokemonInfo = document.getElementById("pokemonInfo");

searchBtn.addEventListener("click", function () {
  const pokemonName = pokemonInput.value.toLowerCase();

  const apiUrl = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

  fetch(apiUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Pokémon not found");
      }
      return response.json();
    })
    .then((data) => {
      pokemonInfo.innerHTML = `
                <h2>${data.name}</h2>
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <p><strong>Height:</strong> ${data.height}</p>
                <p><strong>Weight:</strong> ${data.weight}</p>
            `;
    })
    .catch((error) => {
      pokemonInfo.innerHTML = "<p>Pokémon not found. Try again.</p>";
    });
});
