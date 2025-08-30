// nas ogohod torson oniig gargaj ireh
function birthYear(age) {
  console.log(2025 - age);
}
birthYear(23);

// ner ogohod console.log der "sain bnu (name) hevleh"
function sayGreeting(name) {
  console.log("Hello " + name);
}
sayGreeting("ireedui");

// // 3 to avaad function, console.log min
function findMiNum(a, b, c) {
  if (a < b && a < c) {
    console.log(a);
  } else if (b < a && b < c) {
    console.log(b);
  } else {
    console.log(c);
  }
}
findMiNum(45, 33, 21);

// 4 tooni hamgin ih utga
function findMaxNum(a, b, c, d) {
  if (a > b && a > c && a > d) {
    console.log(a);
  } else if (b > a && b > c && b > d) {
    console.log(b);
  } else if (c > a && c > b && c > d) {
    console.log(c);
  } else {
    console.log(d);
  }
}
findMaxNum(34, 21, 33, 50);

// 1-s n hurtelh toonudig hevleh
function consecutiveNumbers(n) {
  for (let i = 1; i <= n; i++) {
    console.log(i);
  }
}
consecutiveNumbers(9);
// 1-s p hurtelh tegsh too hvleh
function findEvenNum(p) {
  for (let j = 1; j <= p; j++) {
    if (j % 2 === 0) {
      console.log(j);
    }
  }
}
findEvenNum(6);

// 1-s k hurtelh toni nilber
function findSum(k) {
  let total = 0;
  for (let i = 1; i <= k; i++) {
    total += i;
  }
  console.log(total);
}
findSum(4);

// 1-s n hurtelh sondgoi tooni nilber
function oddNum(t) {
  let totality = 0;
  for (let i = 1; i <= t; i++) {
    if (i % 2 !== 0) {
      totality += i;
    }
  }
  console.log(totality);
}
oddNum(6);

// 1-s n hurtel tegsh too nilber
function evenNumber(m) {
  let whole = 0;
  for (let j = 1; j <= m; j++) {
    if (j % 2 === 0) {
      whole += j;
    }
  }
  console.log(whole);
}
evenNumber(4);

// hurd ajillulah
function multiplicationTable(v) {
  let t;
  for (let i = 1; i <= v; i++) {
    t = v * i;
    console.log(`${v} x ${i} = ${t}`);
  }
}
multiplicationTable(5);

// too hden orontoig oloh programm bicih
function countDigit(num) {
  return Math.floor(Math.log10(num) + 1);
}
console.log(countDigit(7790));

function digitCount(num) {
  let count = 0;

  while (num !== 0) {
    num = Math.floor(num / 10);
    count++;
  }

  console.log(count);
}
digitCount(3432);
