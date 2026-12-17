//  function sayMyName(){
//     console.log("Ritik Singhal");
//  }

//  sayMyName();

//  function addTwoNumbers(num1, num2){ // parameters
//     console.log(num1 + num2);
//  }

function addTwoNumbers(num1, num2){ // parameters
    return num1 + num2;
 }

 const result = addTwoNumbers(3, 3); // arguments
//  console.log("Result: ", result);

 // if value is not passed and parameters are defined in the function then it will return NaN. So we can set default values for parameters in the function.
//  function loginUserMessage(username){
//     return `Welcome ${username}`;
//  }

//  console.log(loginUserMessage()); // undefined for username

// function loginUserMessage(username){
//     if(!username){
//         console.log("Username is Undefined");
//         return 
//     }
//     return `${username} just logged in.`
// }

// or handle it by default parameter

function loginUserMessage(username = ""){
    return `${username} just logged in.`
}
console.log(loginUserMessage())


// function calculateCartPrice(num1){
//     return num1;
// }

// calculateCartPrice(200, 100, 300);
// here i passed 3 arguments but the function has 3 parameter so to fix this situation i will use an rest operator.

// function calculateCartPrice(...num1){ // converts to an array 
//     return num1;
// }

// console.log(calculateCartPrice(200, 100, 300))

function calculateCartPrice(num1, num2, ...num3){
    return num3;
}

console.log(calculateCartPrice(200, 100, 100, 500, 200))


const user = {
    username: "Ritik",
    price: 199
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and the price is ${anyObject.price}`)
}   

handleObject(user)