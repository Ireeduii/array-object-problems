// 1. Array of Objects - Array дотор Object
// Хэзээ ашиглах вэ:
// - Хэд хэдэн ижил төрлийн өгөгдлийг жагсаах үед (жишээ: оюутнууд, бараанууд гэх мэт).
// Жишээ:
// let students = [
//   { name: "Naraa", age: 20 },
//   { name: "Bataa", age: 22 }
// ];
// → students[0].name → "Naraa"

// 2. Object with Array - Object дотор Array
// Хэзээ ашиглах вэ:
// - Нэг өгөгдлийн дотор олон утга багтаах шаардлагатай үед (жишээ: нэг багш хэд хэдэн сурагчтай).
// Жишээ:
// let classroom = {
//   teacher: "Oyuka",
//   students: ["Naraa", "Bataa", "Boldoo"]
// };
// → classroom.students[1] → "Bataa"

// 3. Object of Objects - Object дотор Object
// Хэзээ ашиглах вэ:
// - Нэг зүйлийн мэдээллийг дотор нь бүлэглэж ангилах хэрэгтэй үед (жишээ: хүний холбоо барих мэдээлэл).
// Жишээ:
// let person = {
//   name: "Anu",
//   contact: {
//     phone: "99998888",
//     email: "anu@example.com"
//   }
// };
// → person.contact.email → "anu@example.com"

// 4. Array of Arrays - Array дотор Array
// Хэзээ ашиглах вэ:
// - Хүснэгт, матриц зэрэг олон мөртэй, олон баганатай өгөгдөл хадгалах үед.
// Жишээ:
// let numbers = [
//   [1, 2, 3],
//   [4, 5, 6]
// ];
// → numbers[1][2] → 6

// Хураангуй ялгаа ба ашиглах нөхцөл:

// Төрөл               | Ашиглах нөхцөл                                 | Жишээ
// --------------------|------------------------------------------------|--------------------------
// Array of Objects    | Ижил бүтэцтэй олон зүйлийг хадгалах           | students[1].name
// Object with Array   | Нэг зүйлд холбоотой олон утга багтаах         | classroom.students[2]
// Object of Objects   | Дотоод мэдээллийг ангилан бүлэглэх            | person.contact.phone
// Array of Arrays     | Хоёр хэмжээст өгөгдөл (хүснэгт гэх мэт)       | numbers[1][0]
let students = [
  { name: "Suren", age: 23, balance: 2300, grade: 60 },
  { name: "Naran", age: 53, balance: 690, grade: 90 },
  { name: "Hulan", age: 34, balance: 1200, grade: 80 },
];
function topStudent(arr) {
  let topStu = arr[0];
  for (i = 0; i < arr.length; i++) {
    if (topStu.grade < arr[i].grade) {
      topStu = arr[i];
    }
  }
  return topStu;
}
console.log(topStudent(students));

// find min balance
let learner = [
  { name: "Suren", age: 43, balance: 2300, grade: 60 },
  { name: "Naran", age: 53, balance: 690, grade: 90 },
  { name: "Dorjo", age: 34, balance: 1200, grade: 80 },
];
function minBalance(arr) {
  let minBal = arr[0];
  for (i = 0; i < arr.length; i++) {
    if (minBal.balance > arr[i].balance) {
      minBal = arr[i];
    }
  }
  return minBal;
}
console.log(minBalance(learner));

// avg age
let learners = [
  { name: "Suren", age: 40, balance: 2300, grade: 60 },
  { name: "Naran", age: 50, balance: 690, grade: 90 },
  { name: "Dorjo", age: 30, balance: 1200, grade: 80 },
];
function findAvgAge(arr) {
  let sum = 0;
  for (i = 0; i < arr.length; i++) {
    sum += arr[i].age;
  }
  return sum / [i];
}
console.log(findAvgAge(learners));

// nasand hursen surgachdin balance-n dundaj
let trainee = [
  { name: "Suren", age: 30, balance: 2300, grade: 60 },
  { name: "Jargal", age: 10, balance: 690, grade: 90 },
  { name: "Dorjo", age: 54, balance: 120, grade: 80 },
  { name: "Dorjo", age: 9, balance: 1200, grade: 30 },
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
console.log(avgBalance(trainee));

// eregtei suragcdig oldog function bich
let collegian = [
  { name: "Suren", age: 30, balance: 2300, gender: "female", grade: 60 },
  { name: "Jargal", age: 10, balance: 690, gender: "male", grade: 90 },
  { name: "Dorjo", age: 54, balance: 120, gender: "male", grade: 80 },
  { name: "Domboo", age: 9, balance: 1200, gender: "male", grade: 30 },
];
function findMaleStudents(arr) {
  let maleStudent = [];

  for (i = 0; i < arr.length; i++) {
    if (arr[i].gender === "male") {
      maleStudent++;
    }
  }
  return maleStudent;
}
console.log(findMaleStudents(collegian));

// function
