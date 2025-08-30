// problem2- find max balance
let learner = [
  { name: "Suren", age: 23, balance: 2300, grade: 60 },
  { name: "Naran", age: 53, balance: 690, grade: 90 },
  { name: "Hulan", age: 34, balance: 1200, grade: 80 },
];
function findMaxBalance(arr) {
  let maxBalance = arr[0];
  for (i = 0; i < arr.length; i++) {
    if (maxBalance.balance < arr[i].balance) {
      maxBalance = arr[i];
    }
    return maxBalance;
  }
}
console.log(findMaxBalance(learner));

// buh suragcdin dundaj nas oldog function
// nasand hursen suragchin dundaj balance-g oldog function bich
// suragch object der gender gsen property nem, male esvel female gsen utga og
// eregtei suragcdig oldog function bich
// emegtei suragcid niit suragcdin heden huviig ezeldeg function bich

let learners = [
  { name: "Suren", age: 28, balance: 20, grade: 80 },
  { name: "Jargal", age: 20, balance: 2300, grade: 60 },
  { name: "Namuun", age: 12, balance: 290, grade: 100 },
];
function findAvgAge(arr) {
  let sum = 0;
  for (i = 0; i < arr.length; i++) {
    sum += arr[i].age;
  }
  return sum / arr.length;
}
console.log(findAvgAge(learners));

// // nasand hursen suragchin dundaj balance-g oldog function bich
let student = [
  { name: "Suren", age: 87, balance: 900, grade: 70 },
  { name: "Saihan", age: 18, balance: 10, grade: 80 },
  { name: "Bold", age: 90, balance: 800, grade: 23 },
];
function avgBalance(arr) {
  let total = 0;
  let k = 0;
  for (i = 0; i < arr.length; i++) {
    if (arr[i].age > 18) {
      k++;

      total += arr[i].balance;
    }
  }
  return total / k;
}
console.log(avgBalance(student));

// suragch object der gender gsen property nem, male esvel female gsen utga og
// eregtei suragcdig oldog function bich
// emegtei suragcid niit suragcdin heden huviig ezeldeg function bich
let scholar = [
  { name: "Saihan", age: 18, gender: "female", grade: 80 },
  { name: "Boroo", age: 28, gender: "male", grade: 90 },
  { name: "Ceceg", age: 88, gender: "female", grade: 20 },
];
function findMaleStudent(arr) {
  let whole = 0;

  for (i = 0; i < arr.length; i++) {
    if (arr[i].gender === "male") {
      whole += 1;
    }
  }
  return whole;
}
console.log(findMaleStudent(scholar));

//emegtei suragcid niit suragcdin heden huviig ezeldeg function bich
let collegian = [
  { name: "Bataa", age: 78, gender: "male", grade: 90 },
  { name: "Huslen", age: 34, gender: "female", grade: 30 },
  { name: "Ceceg", age: 11, gender: "female", grade: 10 },
  { name: "Nymka", age: 21, gender: "female", grade: 80 },
];
function percentFemaleStudents(arr) {
  let femaleCount = 0;
  for (i = 0; i < arr.length; i++) {
    if (arr[i].gender === "female") {
      femaleCount++;
    }
  }
  let total = arr.length;
  let percent = (femaleCount / total) * 100;
  return percent;
}
console.log("Нийт % :", percentFemaleStudents(collegian));
