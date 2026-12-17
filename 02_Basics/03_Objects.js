// singleton
// literal dec - not singleton
// constructor se singleton banta hai 

// Objects Literals 
// Object.create(null) // creates an Singleton object
const JsUser = {
    name:"Ritik",
    age: 18,
    location: "Faridabad",
    email: "ritik.singhal_cs25@gla.ac.in",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Tuesday", "Wednesday"],
    score: {
        facebook: 100,
        instagram: 200,
        youtube: 300
    }
}
 
// console.log(JsUser.email);
// console.log(JsUser["email"]);

// key is processed as string but we dont write this.
// ket can be any.

// Object.freeze(JsUser) // this will freeze the object and we cannot add or delete any property from the object. It will also prevent us from changing the value of any property of the object.

JsUser.greeting = function(){
    console.log("Hello");
}

// console.log(JsUser.greeting);
// console.log(JsUser.greeting());

JsUser.greeting2 = function(){
    console.log(`Hello Js User, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greeting2());