//requiere el archivo js
// import { emailTemplate } from "./js-foundation/01-template.js";
// import { Procesos } from "./js-foundation/02-destructuring.js";
// import { getUserById } from "./js-foundation/03-callbacks.js";
// import { getNameUser } from "./js-foundation/04-ArrowFuction.js";
// import { angel } from './js-foundation/05-factory.js';
import {
  GetpokemonById,
  GetpokemonById2,
} from "./js-foundation/06-promises.js";

// console.log(angel);

// console.log(Procesos.saludar());

// console.log(emailTemplate);

// getUserById(1, (error, user) => {
//   if (error) {
//     throw new Error(error);
//   }
//   console.log(user);
// });

// getNameUser("juan", (error, user) => {
//   if (error) {
//     throw new Error(error);
//   }
//   console.log(user);
// });

GetpokemonById(2).then((pokemon) => console.log(pokemon));

GetpokemonById2(1).then((pokemon) => console.log(pokemon));
