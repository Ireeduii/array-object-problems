// string
// number
// boolen
// undifined
// null
// object
// array
// console.log(grades.length);

// let grades = [90, 70, 100, 80, 34, 78];
// let sum = 0;
// for (i = 0; i < grades.length; i++) {
//   sum += grades[i];
// }
// console.log("total:", sum);
// let avg = sum / grades.length;
// console.log("average:", avg);

// function
let grades = [100, 90, 80, 50, 60];
let grades2 = [90, 90, 30, 60, 23, 50];

function findAvg(arr) {
  let sum = 0;
  for (i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  let avg = sum / arr.length;
  return avg;
}
// let result = findAvg(grades);
// console.log(result);
console.log(findAvg(grades));
console.log(findAvg(grades2));
// let result = findAvg(grade2);
// console.log(result);

// sum
let numbers = [12, 4, 11, 43];
let sum = 0;

function findSum(arr) {
  for (i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
console.log(findSum(numbers));

// even numbers sum
let num1 = [22, 43, 62, 11];
let evenSum = 0;

function findEvenNum(arr) {
  for (i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenSum += arr[i];
    }
  }
  return evenSum;
}
console.log(findEvenNum(num1));

// min
let num2 = [45, 2, 8, 90, 1];

function findMiNum(arr) {
  let min = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}
console.log(findMiNum(num2));
// max
let num3 = [23, 33, 2, 11, 342];
function findMax(arr) {
  let max = arr[0];

  for (i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(findMax(num3));

// smallest even positive
let num4 = [90, 32, -23, 12, 10];

function minEvenPosNum(arr) {
  let min = arr[0];
  for (i = 0; i < arr.length; i++) {
    if (arr[i] < min && arr[i] % 2 === 0) {
      min = arr[i];
    }
  }
  return min;
}
console.log(minEvenPosNum(num4));

// even numbers avg
let num5 = [32, 21, 22, 3, 9];
let total = 0;
let j = 0;

function evenNumAvg(arr) {
  for (i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      total += arr[i];
      j++;
    }
  }
  return total / j;
}

console.log(evenNumAvg(num5));

// problem1
let num6 = [12, 7, 45, 8, 30, 15, 2];

function numberOfEvenAvg(arr) {
  let whole = 0;
  let evenNum = 0;
  for (i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      whole += arr[i];
      evenNum++;
    }
  }
  return whole / evenNum;
}
console.log(numberOfEvenAvg(num6));

// odd number avg
let num7 = [13, 24, 55, 8, 91, 30, 47];

function oddNumAvg(arr) {
  let full = 0;
  let odd = 0;

  for (i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      full += arr[i];
      odd++;
    }
  }
  return full / odd;
}
console.log(oddNumAvg(num7));

// max even num

// let num8 = [20, 33, 46, 99, 52, 10, 37];
// let max = 0;
// let h = 0;

// function maxEvenNum(arr) {
//   for (i = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       max += arr[i];
//       ma;
//     }
//   }
// }

let num8 = [20, 33, 46, 99, 52, 10, 37];

function maxEvenNum(arr) {
  let max = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      // тэгш тоо мөн бол
      if (arr[i] > max) {
        // max-аас их бол
        max = arr[i]; // max-г шинэчилнэ
      }
    }
  }

  return max;
}
console.log(maxEvenNum(num8));
