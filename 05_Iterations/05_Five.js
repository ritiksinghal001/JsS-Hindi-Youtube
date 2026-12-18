const coding = ["js", "ruby", "cpp"]

// coding.forEach(callback function)

// coding.forEach(function (val){
//     console.log(val);
// })

// coding.forEach((val)=>{
//     console.log(val);
// })

function printMe(item){
    console.log(item);
}

// coding.forEach(printMe)

// coding.forEach((item, index, array)=>{
//     console.log(item, index, array);
// })

const myCoding = [
    {
        languageName : "Javascript",
        languageFileName : "js"
    },
    {
        languageName : "ruby",
        languageFileName : "rb"
    },
    {
        languageName : "c++",
        languageFileName : "cpp"
    },
    {
        languageName : "Python",
        languageFileName : "py"
    }
]

myCoding.forEach((item)=>{
    console.log(item.languageName);
})