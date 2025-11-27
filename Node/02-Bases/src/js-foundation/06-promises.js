export const GetpokemonById = async (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Pokémon con id ${id} no existe`);
    }

    const pokemon = await response.json();
    console.log(pokemon.name);
  } catch (error) {
    console.error("Error:", error.message);
  }
};
