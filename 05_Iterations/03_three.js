// for of

// ["", "", "", ""]
// [{}, {}, {}, {}]

const arr = [1,2,3,4,5]

// for(const iterator of object){

// }

// for(const num of arr){
//     console.log(num);
// }

const greetings = "Hello world!"

// for(const greet of greetings){
//     console.log(`Each char is ${greet}`);
// }

// Maps 

const map = new Map() // unique value and order is maintaned 
map.set('In', "India")
map.set('USA', "United States of America")

// console.log(map);
map.set('In', "India")
// console.log(map);


// for(const key of map){
//     console.log(key);
// }

// for(const [key, value] of map){ // destructuring in array 
//     console.log(`Key is : ${key} Value is : ${value}`); 
// }


const myObject = {
    'game1' : 'NFS',
    'game2' : 'Spiderman'
}

// for(const [key, value] of myObject){
//     console.log(key + " " + value);
// }  // but this way of destructuring does'nt work in object

