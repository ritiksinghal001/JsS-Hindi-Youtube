const tinder = new Object()
const tinderUser = {}
tinderUser.name = "Ritik"
tinderUser.id = "123abc"

// console.log(tinder);
// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userFullname: {
            firstname: "Ritik",
            lastname: "Singhal"
        }
    }
}

// console.log(regularUser.fullname.userFullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "c", 4: "d"}

// const obj3 = {obj1, obj2}
const obj3 = Object.assign(obj1, obj2) // this will merge the two objects and return the first object. It will also change the first object. It will not change the second object.
// console.log(obj3);
// console.log(obj1);
// console.log(obj2);
const obj4 = Object.assign({}, obj1, obj2) // this will merge the two objects and return a new object. It will not change the first object or the second object.
// console.log(obj1);
// console.log(obj2);
// console.log(obj4);

const obj5 = {...obj1, ...obj2} // this will merge the two objects and return a new object. It will not change the first object or the second object.
// console.log(obj5);

const users = [
    {
        id: 1,
        email: "some@gmail.com"
    },
    {
        id: 2,
        email: "another@gmail.com"
    },
    {
        id: 3,
        email: "other@gmail.com"
    }
]

// console.log(users[1].email);
// console.log(tinderUser);

// console.log(Object.keys(tinderUser)); // this will return an array of keys of the object.
// console.log(Object.values(tinderUser)); // this will return an array of values of the object.
// console.log(Object.entries(tinderUser)); // this will return an array of key value pairs of the object.


// console.log(tinderUser.hasOwnProperty("name"));

// DESTRUCTURING OBJECTS


const course = {
    coursename: "JavaScript",
    price: 299,
    courseInstructor: "Ritik Singhal"
}

// course.courseInstructor

// const {courseInstructor} = course
// console.log(courseInstructor);
const {courseInstructor: instructor} = course // this will rename the variable to instructor
 
// console.log(instructor);

// Json format 

// {
//     "name": "Ritik",
//     "age": 18,
//     "location": "Faridabad",
//     "email": "some@gmail.com"
// }

// keys are also in string

// or - in the form of array of objects

// [
//     {},
//     {},
//     {}
// ]