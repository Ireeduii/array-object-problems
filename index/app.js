let numInput = document.getElementById("num");
let showBtn = document.getElementById("showBtn");
let output = document.getElementById("output");

showBtn.addEventListener("click", () => {
  let a = parseInt(numInput.value);
  let consequence = "";

  for (let b = 1; b <= a; b++) {
    consequence += b + " ";
  }

  output.innerText = consequence;
});
