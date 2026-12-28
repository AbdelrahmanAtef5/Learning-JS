// function printPrice(price) {
//   console.log(price);
// }

// function getPrice(callback) {
//   setTimeout(() => {
//     const price = 300;
//     callback(price);
//   }, 1000);
// }

// getPrice(printPrice);

// ====================================================

// function getUser() {
//   return Promise.reject(new Error("no user"));
// }

// async function showUser() {
//   try {
//     const user = await getUser();
//     console.log("user is", user);
//   } catch (error) {
//     console.log(error.message);
//   } finally {
//     console.log("end");
//   }
// }

// showUser();
// ====================================================

// function wait(value, ms) {
//   return new Promise(function (resolve) {
//     setTimeout(function () {
//       console.log(value);
//       resolve(value);
//     }, ms);
//   });
// }

// async function main() {
//   const results = await Promise.all([
//     wait("A", 300),
//     wait("B", 100),
//     wait("C", 200),
//   ]);
//   console.log(results);
// }

// main();
// ====================================================

function wait(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
}

async function run() {
  const result = await wait(100, "X");
  console.log(result);
  try {
    const results = await Promise.all([wait(300, "Slow"), wait(100, "Fast")]);
    console.log(results);
    await Promise.reject(new Error("Error"));
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Finally");
  }
}

run();
