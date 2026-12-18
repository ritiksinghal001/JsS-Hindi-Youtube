const array1 = [1,2,3,4]

const initialValue = 0
const sumWithInitial = array1.reduce(
    (accumulator, currentValue) =>
        accumulator+currentValue , initialValue
)

// first time jab loop chalega toh yah initial value accumulator mai chali jati hai 

// console.log(sumWithInitial);


const myNums = [1,2,3]

const myTotal = myNums.reduce(function (acc, currVal){
    return (acc + currVal)
}, 0)

console.log(myTotal);