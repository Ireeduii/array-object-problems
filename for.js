// 1-s 100 hurtelh too
let current = 1;
let end = 100;
while (current <= end) {
  if (current % 2 === 0) {
    console.log(current);
  }
  current += 1;
// }
// //  for
// // intialize - run only once
// // condition- body ajillah hesgig shiidne -omno n ajillana
// // update - hamgin suuld
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
//  Hollow Right Triangle Star Pattern
// *
// **
// * *
// *  *
// *****
let size = 5;
for (let z = 1; z <= size; z++) {
  let star = "";

  for (let x = 1; x <= size - z + 1; x++) {
    star += "*";
  }
  console.log(star);
}
