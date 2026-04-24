let name = document.querySelector("#name");
let price = document.querySelector("#price");
let img = document.querySelector("#img");
let btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  let data = JSON.parse(localStorage.getItem("p")) || [];
  let obj = {
    name: name.value,
    price: price.value,
    img: img.value,
    id: Date.now(),
  };
  data.push(obj);
  localStorage.setItem("p", JSON.stringify(data));
});
