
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
console.log(role)
console.log(age)
