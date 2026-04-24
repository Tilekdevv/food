let blog = document.querySelector(".blog");

function readTask() {
  let data = JSON.parse(localStorage.getItem("p")) || [];
  blog.innerHTML = "";

  data.forEach((el) => {
    let name = document.createElement("h3");
    let price = document.createElement("h3");
    let btn = document.createElement("button");
    let img = document.createElement("img");
    let div = document.createElement("div");

    name.textContent = el.name;
    price.textContent = el.price;
    img.src = el.img;
    btn.textContent = "to order";

    btn.addEventListener("click", () => {
      orderTask(el);
    });

    div.append(name, price, img, btn);
    blog.append(div);
  });
}

readTask();

function orderTask(product) {
  let data = JSON.parse(localStorage.getItem("order")) || [];

  data.push(product);

  localStorage.setItem("order", JSON.stringify(data));

  readTask();

  alert("дабовлен карзину");
}
