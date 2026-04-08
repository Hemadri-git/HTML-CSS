
// // class Car{
// //     constructor(brand, speed){
// //         this.brand = brand;
// //         this.speed = speed;
// //     }

// //     drive(){
// //         console.log(`${this.brand} is going ${this.speed} km/h`);
// //     }
// // }

// // const myCar = new Car("bmw", 120);
// // myCar.drive();

// class BankAccount {
//    #balance = 0; // Private field

//   deposit(amount) {
//     this.#balance += amount;
//   }

// showBalance() {
//     return this.#balance;
//   }
// }

// const myInfo = new BankAccount();
// myInfo.deposit(2000);
// console.log(myInfo.showBalance());



// class Dog { speak() { return "Woof!"; } }
// class Cat { speak() { return "Meow!"; } }

// const pets = [new Dog(), new Cat()];
// pets.forEach(pet => console.log(pet.speak()));


class BankAccount {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
  }

  // Using a getter
  get balance() {
    return `Your balance is $${this.#balance}`;
  }
}

const myAccount = new BankAccount();
myAccount.deposit(100);

// You don't use () because it's a getter!
console.log(myAccount.balance); // "Your balance is $100"