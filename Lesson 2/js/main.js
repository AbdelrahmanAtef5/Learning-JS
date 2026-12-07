function makeAdder(num) {
  return function (n) {
    return num + n;
  }
}

const add5 = makeAdder(5);
console.log(add5(10));

// ================================================

// var fns = [];

// for (var i = 1; i <= 3; i++) {
//   (function (j) {
//     fns.push(function () {
//       return j * 10;
//     });
//   })(i);
// }

// console.log(fns[0]());
// console.log(fns[1]());
// console.log(fns[2]());

var fns = [];

for (var i = 1; i <= 3; i++) {
  fns.push(function () {
    return i * 10;
  });
}

console.log(fns[0]());
console.log(fns[1]());
console.log(fns[2]());

// ================================================

function countWords(s) {
  let words = s.split(" ");
  const counts = {};
  for (let i = 0; i < words.length; i++) {
    if (counts[words[i]] === undefined) {
      counts[words[i]] = 1;
    } else {
      counts[words[i]] += 1;
    }
  }
  return counts;
}

console.log(countWords("constructor constructor"));