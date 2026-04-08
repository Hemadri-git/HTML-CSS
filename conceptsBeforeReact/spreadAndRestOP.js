

// //spread operator
// const original = [1, 2, 3, 4]
// const duplicate = [...original ];
// duplicate.unshift(16);
// duplicate.push(65);
// console.log(original)
// console.log(duplicate)


// //rest operator

// const array = [1, 2, 3, 4, 5, 6];
// const [ head, middle, ...last] = array;
// console.log(head, middle, last);


// // merging

// const parts = ['eyes', 'nose'];
// const body = ['head', ...parts, 'and', 'legs'];

// console.log(body);

// //objects
// const user = {
//     name : 'leo',
//     age : 23
// };

// const updatedUser = {
//     ...user,
//     location: 'italy',
//     age : 28
// };

// console.log(updatedUser);



// //max numbers -> function calls

// const numbers = [5, 2, 8, 130, 22];
// let max = Math.max(...numbers);
// console.log(max);

//diff
// const [first, ...others] = [1, 2, 3]; // Rest: gathering the "rest" into an array
// const newArray = [first, ...others];  // Spread: unpacking them back out

//------------rest-----------------

// function print(...nums){
//     console.log(nums);
// }

// print(1, 2, 3, 4, 5, 6, 7)


//sum
// function sum(...numbers){
//     return numbers.reduce((acc, curr) => acc+curr, 0);

// }
// console.log(sum(122,2, 3, 4));

//sub

// function sub(...numbers){
//     return numbers.reduce((acc, curr) => acc - curr);

// }
// console.log(sub(14,2, 3, 4));


//mul
// function mul(...numbers){
//     return numbers.reduce((acc, curr) => acc * curr, 1);
// }
// console.log(mul(14,2, 3, 4));


const user = {
  id: 101,
  username: 'js_pro',
  email: 'hello@example.com',
  level: 'Admin'
};

const { username, ...accountInfo } = user;

console.log(username);    // 'js_pro'
console.log(accountInfo); // { id: 101, email: 'hello@example.com', level: 'Admin' }