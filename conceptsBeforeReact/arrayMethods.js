const numbers = [1, 2, 4, 3];

// const doubled = numbers.map(x => x*2);
// const evens = numbers.filter(n => n%2 ===0);
// const total = numbers.reduce((sum,n)  => sum + n, 0 );

// console.log(total);
// console.log(doubled);
// console.log(evens);

// numbers.push(5)
// numbers.pop();
// numbers.unshift(0)
// numbers.shift();
// numbers.splice(1, 2, 7, 9, 10)
// let find = numbers.find(n => n<2);
// console.log(find)
// let findindex = numbers.findIndex(x => x>2);
// console.log(findindex)
// let having = numbers.includes(0);
// console.log(having)
// let indexof = numbers.indexOf(4);
// console.log(indexof)
// let some = numbers.some(x => x>5);
// console.log(some)
// let every = numbers.every(x => x%2 ===0)
// console.log(every)
// let slice = numbers.slice(1,3)
// console.log(slice);
// let merge = numbers.concat([7,8])
// console.log(merge)

// let join = numbers.join('-');
// console.log(join)

// let reversed = numbers.reverse();
// console.log(reversed)

// let sorted = numbers.sort((a,b) => a-b);
// console.log(sorted);

// console.log([1, [2, [3]]].flat(2)); // [1, 2, 3])

// numbers.forEach(n => console.log(n));

// let names = ['sesh', 'leo', 'messi'];
// names.forEach(name => console.log(name));

let arr = [1, "a", 4, "f", 3, 4];
let nums = [];
let chars = [];
for (let i = 0; i < arr.length; i++) {
  if (typeof arr[i] === typeof 1) {
    nums.push(arr[i]);
  } else {
    chars.push(arr[i]);
  }
}
console.log(nums, chars);
