// let a = 10;
// const b = 20;
// var c = 30;

// console.log(a);
// console.log(b);
// console.log(c);

// var c = 300
let a  = 300

if(true){
    let a = 10;
    const b = 20;
    // var c = 30;
    // console.log(a)
}

// console.log(a);
// console.log(b);
// console.log(a);

// browser console scope and nodde environment scope is different

// nested scopes

function one(){
    const username = "Ritik"

    function two(){
        const website = "Youtube"
        // console.log(username);
    }

    // console.log(website);

    // two()

    //nested functions mai child function parent function variables ko access kar leta hai

}

// one()

if(true){
    const username = "Ritik"
    if(username === "Ritik"){
        const website  = "Youtube"
        // console.log(username + website);
    }
    // console.log(website);
}

// console.log(username);


// +++++++++++++++++++++ INTERESTING ++++++++++++++++++++++++++

console.log(addone(5))
function addone(num){
    return num+1;
}


// addTwo(5) -- gives error
const addTwo = function(num){
    return num+2;
}

console.log(addTwo);