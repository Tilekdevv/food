function orderTask(product) {
  let data = JSON.parse(localStorage.getItem("order")) || [];

  let exist = data.find((item) => item.id === product.id);

  if (exist) {
    exist.quantity += 1;
  } else {
    product.quantity = 1;
    data.push(product);
  }

  localStorage.setItem("order", JSON.stringify(data));
  alert("дабовлен карзину");
}

let cart = document.querySelector(".cart");

function readCart() {
  let data = JSON.parse(localStorage.getItem("order")) || [];
  cart.innerHTML = "";

  data.forEach((el) => {
    let div = document.createElement("div");
    let name = document.createElement("h3");
    let price = document.createElement("h3");
    let img = document.createElement("img");
    let count = document.createElement("h3");

    let plus = document.createElement("button");
    let minus = document.createElement("button");

    name.textContent = el.name;
    price.textContent = el.price * el.quantity;
    img.src = el.img;
    count.textContent = "Количество: " + el.quantity || 1;

    plus.textContent = "+";
    minus.textContent = "-";

    plus.addEventListener("click", () => {
      el.quantity++;
      localStorage.setItem("order", JSON.stringify(data));
      readCart();
    });

    minus.addEventListener("click", () => {
      if (el.quantity > 1) {
        el.quantity--;
      } else {
        data = data.filter((item) => item.id !== el.id);
      }

      localStorage.setItem("order", JSON.stringify(data));
      readCart();
    });

    div.append(img, name, price, count, plus, minus);
    cart.append(div);
  });
}

readCart();
