// // function greet(){
// //     console.log('hi this hemadri');
// // }

// // greet();

// // function add(a,b){
// //     return a+b;
// // }
// // let ans = add(2,3)

// // console.log(ans)

// // const add = (a,b) => a+b;
// // let sum = add(1,4);
// // console.log(add(34,33));

// // const greet = function(){
// //     console.log("hi");
// // };

// // greet();

// const greet = (name) =>{
//     console.log("Hello! " + name);
// };

// greet("hema");

// const square = (n) => n*n;
// console.log(square(24));

// const cube = (n) => {
//     return n*n*n;
// }
// console.log(cube(98));

// const numbers = [1, 2, 3];
// numbers.forEach(n => console.log(n));
// const res = numbers.map(num => num * 2);
// const greter = numbers.filter(numbers => numbers > 2);
// console.log(iterate);
// console.log(greter);
// console.log(res);

// setTimeout(function(){
//     console.log(232)
// }, 2000);

// setTimeout( () => console.log("hello"), 3000);

// setInterval(() => console.log("Hi, Hemadri" ) , 1000);

// const greet = (name = "user") => console.log(name);
// greet("hema");

// const sum = (...nums) => {
//   return nums.reduce((a, b) => a + b, 8);
// };
// console.log(sum(54, 3, 5, 5));

// const mul = (...nums) => {
//     return nums.reduce((a,b) => a*b , 1);
// }

// const sub = (...nums) => nums.reduce((a,b) => a-b);
// console.log(sub(42, 21, 11));
// console.log(mul(1, 2, 3, 4));

// // const sum = (...nums) =>

//double
const arr = [1, 2, 3, 4];
const ans = arr.map((n) => n * 2);
console.log(ans);

//Filter Even Numbers
const arr2 = [3, 4, 5, 6, 7, 8, 9];
const filter = arr2.filter((n) => n % 2 === 0);
console.log(filter);

// Get Names from Objects
const obj1 = [
  { id: 1, name: "hemadri" },
  { id: 2, name: "seshu" },
];

const res = obj1.map((n) => n.name);
const res1 = obj1.map(({ name }) => name);
const id = obj1.map(({id}) => id);
console.log(res1);
console.log(id);
