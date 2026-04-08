//normal if-else

let age = 128;

if (age < 17) {
  console.log("lience rejected");
} else {
  console.log("lience accepted");
}

//ternary
const lienceCheck = age >= 18 ? "Approved" : "Rejected";
console.log(lienceCheck);

let isPowerOn = true;

console.log(`the power is ${isPowerOn ? "on" : "off"}`);

//nested ternaries

const score = 78;

const grade = score >= 90 ? "A" : score >= 80 ? "B" : score >= 70 ? "c" : "f";

console.log(grade);


//nullish coalescing

let input = undefined;
const Name = input ? input : "guest";
console.log(Name)
const name = input ?? "Guest";