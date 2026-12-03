// ----- data-----

// ----- elements-----



// ----- functions-----


// ----- listeners-----


// ----- run on load-----


import { restaurantFetch,menuFetch,categoriesFetch } from "./dataservices.js";
import { Categories,Category,Restaurant,Menu } from "./types.js";


console.log(categoriesFetch());
console.log(restaurantFetch());
console.log(menuFetch());
