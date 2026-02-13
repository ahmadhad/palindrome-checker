let myInput = document.querySelector("#input");
let myButton = document.querySelector("button");
let info = document.querySelector(".text-info");
let filterInput;

myButton.addEventListener("click", () => {
  console.log(filterInput);

  let reserveInput = filterInput.split("").reverse().join("");
  console.log(reserveInput);
  info.style.display = "block";
  if (filterInput !== reserveInput) {
    return (info.innerHTML = `no , <span>${myInput.value}</span> is not palindrome`);
  }
  info.innerHTML = `yes , <span>${myInput.value}</span> is a palindrome`;
});
myInput.addEventListener("keyup", () => {
  filterInput = myInput.value.toLowerCase().replace(/[^A-Z0-9 ]/gi, "");
  if (filterInput) {
    return myButton.classList.add("active");
  }
  info;
  myButton.classList.remove("active");
});
