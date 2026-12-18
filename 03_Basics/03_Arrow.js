const user = {
    username: "Ritik",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this);
        // console.log(typeof(this.welcomeMessage));
    } // here this refers current context (current object)


}

// user.welcomeMessage()
// user.username = "Sam"
// user.welcomeMessage()

// console.log(this);

// function chai(){
//     console.log(this);
// }

// chai()

// function chai(){
//     const username = "Ritik"
//     console.log(this.username);
// }

// chai() // doesnt work in functions but works in objects as above

// const chai = ()=>{
//     const username = "Ritik"
//     console.log(this);
// }

// chai()

/// MORE ABOUT THIS KEYWORD --->

// # `this` Keyword in JavaScript

// `this` is a keyword that refers to the current execution context. Its value depends on how a function is called.

// ### 1. `this` inside an Object
// - When a function is called as an object method, `this` refers to the object calling that method.
// - We can access object properties using `this.propertyName`.

// ```javascript
// const user = {
//     username: "Ritik",

//     welcomeMessage: function() {
//         console.log(this.username);
//     }
// };

// user.welcomeMessage(); // Ritik
// ```

// Here, `this` refers to the `user` object.

// ### 2. `this` inside a Normal Function
// - In a normal function, `this` depends on how the function is called.
// - When called independently in a non-strict browser script, `this` refers to the global `window` object.
// - In strict mode, `this` is `undefined` for an independent function call.

// ```javascript
// function chai() {
//     console.log(this);
// }

// chai();
// ```

// **Important:** A local variable cannot be accessed using `this`.

// ```javascript
// function chai() {
//     const username = "Ritik";
//     console.log(this.username); // undefined
// }
// chai();
// ```

// Here, `username` is a local variable, not a property of the `this` object.

// ### 3. `this` inside an Arrow Function
// - Arrow functions do not have their own `this`.
// - They inherit `this` from their surrounding (lexical) scope.
// - Therefore, `this` inside an arrow function does not automatically refer to the object calling it.

// ```javascript
// const user = {
//     username: "Ritik",

//     welcomeMessage: () => {
//         console.log(this.username);
//     }
// };

// user.welcomeMessage(); // undefined (in a typical browser script)
// ```

// Here, the arrow function inherits `this` from the surrounding scope, not from the `user` object.

// ### 4. Global `this`
// - In a browser's normal script, global `this` refers to the `window` object.
// - In an ES module, top-level `this` is `undefined`.
// - Its behaviour can differ in Node.js.

// ```javascript
// console.log(this);
// ``
// `

// const addTwo = (num1, num2)=> num1+num2
// const addTwo = (num1, num2)=> (num1+num2)
const addTwo = (num1, num2) => ({username: "Ritik"})

console.log(addTwo(3,4));
