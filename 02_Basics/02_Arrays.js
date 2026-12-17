const marvel_heros = ["Thor", "Ironman", "Hulk", "Captain America", "Black Widow", "Hawkeye"];

const dc_heros = ["Superman", "Batman", "Wonder Woman", "Flash", "Aquaman", "Cyborg"];  

// marvel_heros.push(dc_heros); // adds an element at the end of the array
// console.log(marvel_heros);


const newHeros = marvel_heros.concat(dc_heros); // adds an element at the end of the array ---> return an new Array
// console.log(newHeros);

// using spread operator instead of concat method to merge two arrays
const all_newHeros = [...marvel_heros, ...dc_heros];
// console.log(all_newHeros);


const another_array = [1,2,3,4,[5,6,7,[8,9]]];

const real_another_array = another_array.flat(Infinity); // flat method is used to flatten the array. It takes an argument which is the depth of the array to be flattened.
// console.log(real_another_array);

console.log(Array.isArray("Hitesh"));
console.log(Array.from("Hitesh"));
console.log(Array.from({name: "Hitesh"})); // returns an empty array because we didnt say weather to make for each key or value.

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1,score2,score3));