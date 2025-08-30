// {curly break},
let student = {
  surName: "sarah",
  firstName: "sia",
  age: 16,
  grade: 80,
  gender: "female",
  class: "3a",
};
// object-n property рүү нэвтрэхдээ цэгээр нэвтэрнэ
student.age = 17;

student.status = "active";
console.log(student);

let h1 = {
  name: "Хулан",
  age: 32,
  gender: "female",
  address: {
    city: "Улаанбаатар",
    country: "Монгол",
  },
};
console.log(h1.name + " гэдэг ба " + h1.age + " настай.");

let h2 = {
  name: "Сайхан",
  age: 38,
  gender: "male",
  address: {
    city: "Улаанбаатар",
    country: "Монгол",
  },
};

console.log(h2.name + " гэдэг ба " + h2.age + " настай.");

let c1 = {
  name: "lessons - js",
  lessonCount: 111,
  totalMin: 433,
  author: h1,
  price: 213322,
  discount: 2312,
};

let c2 = {
  name: "lessons - html and css",
  lessonCount: 101,
  totalMin: 933,
  author: h2,
  price: 13322,
  discount: 312,
};

console.log(c2["author"]["address"]["city"]);
console.log(c2.author.address.city);

let aaaa = "author";
let bbbb = "age";
console.log(c2[aaaa]);
console.log(c2[bbbb]);
console.log(c2[aaaa][bbbb]);
