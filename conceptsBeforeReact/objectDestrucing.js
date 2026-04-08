/*
const obj = {
    name : 'hemadri',
    age: 23,
    role: 'dev'
}

//old way
// const a = obj.name;
// const b = obj.age
// console.log(a , b);

//new destructuring
const{age, role} = obj;
// console.log(role)
// console.log(age)

*/

//array destructuring

const arr = [1, 2, 4, 5, 7, 6];

//old way - time consuming
const a1 = arr[0];
const a2 = arr[4];

// console.log(a1, a2);

//new way - efficient

const [a, , vm , eee] = arr;
console.log(a, vm)


const person = ['sesh', 12]
const[name = 'Guest', age = 18] = person;
console.log(age);

//swap 
let x = 1;
let y = 2;
[x,y] = [y,x];
console.log(x);
console.log(y);

