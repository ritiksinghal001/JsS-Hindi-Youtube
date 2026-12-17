const myArr = [0, 1, 2, 3, 4, 5, 6];
// console.log(myArr);

// console.log(myArr[0]);

// deep copy - do not share the same reference in memory.

// shallow copy - share the same reference in memory.

// const myHeroes = ["Iron Man", "Thor", "Hulk", "Captain America"];

// const myArr2 = new Array("Hello", "World", "How", "Are", "You");
// console.log(myArr2);


// Array Methods

// myArr.push(6) // adds an element at the end of the array
// myArr.pop() // removes the last element of the array

// myArr.unshift(9) // adds an element at the beginning of the array
// myArr.shift() // removes the first element of the array

// console.log(myArr.includes(9))
// console.log(myArr.indexOf(9));

// const newArr = myArr.join() // converts the array into a string and returns it.

// console.log(myArr);
// console.log(newArr);
// console.log(typeof newArr);

// slice, splice 

// console.log("A", myArr);

const myn1 = myArr.slice(2, 5)
// console.log(myn1);
// console.log("B", myArr);


const myn2 = myArr.splice(2, 4)  // splice(startIndex, deleteCount)
// console.log(myn2);
// console.log("C", myArr);
