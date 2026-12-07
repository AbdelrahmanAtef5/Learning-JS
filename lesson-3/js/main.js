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
