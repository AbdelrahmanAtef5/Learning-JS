// const player = {
//   name: "Ali",
//   regular() {
//     console.log(this.name);
//   },
//   arrow: () => {
//     console.log(this.name);
//   }
// };

// player.regular();
// player.arrow();

// const detached = player.regular;
// detached();

// ===================================================

// function intro(role, company) {
//   console.log(this.name + " - " + role + " @ " + company);
// }

// const dev = { name: "Sara" };

// intro.call(dev, "Dev", "ABC");
// intro.apply(dev, ["QA", "XYZ"]);
// const f = intro.bind(dev, "PM");
// f("LMN");

// ===================================================

// const user = {
//   name: "Abdo",
//   greet() {
//     setTimeout(() => {
//       console.log(this.name);
//     }, 1000);
//   },
// };

// user.greet();

// const user = {
//   name: "Abdo",
//   greet() {
//     setTimeout(function() {
//       console.log(this.name);
//     }.bind(this), 1000);
//   },
// };

// user.greet();

// ===================================================

// const car = {
//   brand: "BMW",
//   show() {
//     console.log(this.brand);
//   }
// };

// const truck = { brand: "Volvo", show: car.show };

// car.show();
// truck.show();

// ===================================================

// const obj = {
//   name: "Abdo",
//   regular() { return this.name; },
//   arrow: () => this.name
// };

// console.log(obj.regular());
// console.log(obj.arrow());

// ===================================================

// const vehicle = { wheels: 4 };
// const bike = Object.create(vehicle);
// bike.wheels = 2;
// bike.hasBell = true;

// const bmx = Object.create(bike);

// console.log(bmx.wheels);
// console.log(bmx.hasBell);
// console.log(bmx.engine);
// console.log(bmx.hasOwnProperty("wheels"));
// delete bike.wheels;
// console.log(bmx.wheels);

// ===================================================

// function Car(brand) {
//   this.brand = brand;
// }

// Car.prototype.wheels = 4;
// Car.prototype.describe = function () {
//   return this.brand + " has " + this.wheels + " wheels";
// };

// const a = new Car("BMW");
// const b = new Car("Kia");
// b.wheels = 3;

// console.log(a.describe());
// console.log(b.describe());
// console.log(a.hasOwnProperty("wheels"));
// console.log(b.hasOwnProperty("wheels"));
// console.log(a.describe === b.describe);

// ===================================================

// function Car(brand) {
//   this.brand = brand;
// }

// Car.prototype.describe = function () {
//   return this.brand;
// };

// const a = new Car("BMW");
// const b = new Car("Kia");

// console.log(a.describe === b.describe);
// console.log(a.hasOwnProperty("describe"));

// ===================================================

// function countWords(text) {
//   const counts = Object.create(null);
//   for (const word of text.split(" ")) {
//     if (counts[word]) {
//       counts[word] = counts[word] + 1;
//     } else {
//       counts[word] = 1;
//     }
//   }
//   return counts;
// }

// console.log(countWords("constructor constructor"));

// ===================================================

// class Pet {
//   constructor(name) {
//     this.name = name;
//   }

//   speak() {
//     return this.name + " makes a sound";
//   }
// }

// const p1 = new Pet("Rex");
// const p2 = new Pet("Luna");

// console.log(p1.speak());
// console.log(p1.speak === p2.speak);
// console.log(p2.hasOwnProperty("speak"));
// console.log(p2.hasOwnProperty("name"));

// const fn = p1.speak.bind(p1);
// console.log(fn());

// ===================================================

// class Counter {
//   constructor() {
//     this.count = 0;
//   }

//   increment() {
//     this.count = this.count + 1;
//     console.log(this.count);
//   }
// }

// const c = new Counter();
// setTimeout(c.increment.bind(c), 1000);

// ===================================================

// class Vehicle {
//   constructor(brand) {
//     this.brand = brand;
//   }
//   info() {
//     return "Brand: " + this.brand;
//   }
// }

// class Car extends Vehicle {
//   constructor(brand, doors) {
//     super(brand);
//     this.doors = doors;
//   }
//   info() {
//     return super.info() + ", doors: " + this.doors;
//   }
// }

// const car = new Car("BMW", 4);

// console.log(car.info());
// console.log(car.hasOwnProperty("brand"));
// console.log(car.hasOwnProperty("info"));
// console.log(Object.getPrototypeOf(Car.prototype) === Vehicle.prototype);

// ===================================================

// class Vehicle {
//   constructor(brand) {
//     this.brand = brand;
//   }
// }

// class Car extends Vehicle {
//   constructor(brand, doors) {
//     this.doors = doors;
//     super(brand);
//   }
// }

// const car = new Car("BMW", 4);

// ===================================================

// class Wallet {
//   #money;

//   constructor(money) {
//     this.#money = money;
//   }

//   spend(amount) {
//     if (amount <= this.#money) {
//       this.#money = this.#money - amount;
//       return true;
//     }
//     return false;
//   }

//   show() {
//     return this.#money;
//   }
// }

// const w = new Wallet(100);

// console.log(w.spend(30));
// console.log(w.spend(100));
// console.log(w.show());
// console.log(w.money);
// console.log(w.hasOwnProperty("money"));

// ===================================================

class Account {
  #balance = 0;

  deposit(amount) {
    if (amount > 0) {
      this.#balance = this.#balance + amount;
    }
  }

  getBalance() {
    return this.#balance;
  }
}

class Savings extends Account {
  addInterest() {
    this.deposit(this.getBalance() * 0.5);
  }
}

const s = new Savings();
s.deposit(200);
s.deposit(-50);
s.addInterest();
console.log(s.getBalance());
console.log(s instanceof Account);
console.log(s.hasOwnProperty("deposit"));