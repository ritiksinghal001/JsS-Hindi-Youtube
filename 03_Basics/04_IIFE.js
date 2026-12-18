// Immediately Invoked Function Expression 

// Global scope ke pollution se bachne ke liye

//(function defination)(function call)

// (function chai(){
    // named iifi hai yah wala.
//     console.log(`DB Connected`);
// })();

// Yahan first IIFE ke baad ; lagaya taaki JavaScript ko pata chale ki first statement complete ho gaya hai.


( ()=>{
    console.log(`DB Connected`);
})()

