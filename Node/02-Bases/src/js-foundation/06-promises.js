export const GetpokemonById = async (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

  return fetch( url )
  .then((resp)  => resp.json())
  .then( ( pokemon ) => pokemon.name );
};

export const GetpokemonById2 = async (id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

  const resp = await fetch(url);
  const pokemon = await resp.json();

  throw new Error('Pokemon no existe');

  return pokemon.name
};
