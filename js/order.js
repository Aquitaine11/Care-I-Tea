const cards = document.querySelectorAll(".order-card");
const totalEl = document.getElementById("totalPrice");
const form = document.getElementById("orderForm");

function updateTotal() {
  let total = 0;
  cards.forEach(card => {
    const price = +card.dataset.price;
    const qty = +card.querySelector(".qty").innerText;
    total += price * qty;
  });
  totalEl.innerText = "₱" + total;
  return total;
}

cards.forEach(card => {
  const minus = card.querySelector(".minus");
  const plus = card.querySelector(".plus");
  const qtyEl = card.querySelector(".qty");

  plus.onclick = () => {
    qtyEl.innerText = +qtyEl.innerText + 1;
    updateTotal();
  };

  minus.onclick = () => {
    if (+qtyEl.innerText > 0) {
      qtyEl.innerText = +qtyEl.innerText - 1;
      updateTotal();
    }
  };
});

form.addEventListener("submit", e => {
  e.preventDefault();

  const items = [];
  cards.forEach(card => {
    const qty = +card.querySelector(".qty").innerText;
    if (qty > 0) {
      items.push({
        name: card.querySelector("h4").innerText,
        qty,
        total: qty * card.dataset.price
      });
    }
  });

  const orderData = {
    name: form.querySelector('input[placeholder="Full Name"]').value,
    number: form.querySelector('input[placeholder="Mobile Number"]').value,
    zip: form.querySelector('input[placeholder="Zip Code"]').value,
    address: form.querySelector("textarea").value,
    payment: form.querySelector("select").value,
    items,
    grandTotal: updateTotal()
  };

  localStorage.setItem("orderData", JSON.stringify(orderData));

  window.location.href = "order-success.html";
});
