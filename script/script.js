document.addEventListener("DOMContentLoaded", function () {
  const updateTotal = () => {
    let total = 0;
    document.querySelectorAll(".cart-item").forEach(item => {
      const price = parseFloat(item.querySelector(".price").textContent.replace("$", ""));
      const qty = parseInt(item.querySelector(".qty").textContent);
      total += price * qty;
    });
    document.getElementById("total").textContent = "$" + total.toFixed(2);
  };

  document.querySelectorAll(".plus").forEach(btn => {
    btn.addEventListener("click", function () {
      const qtyElem = this.parentElement.querySelector(".qty");
      qtyElem.textContent = parseInt(qtyElem.textContent) + 1;
      updateTotal();
    });
  });

  document.querySelectorAll(".minus").forEach(btn => {
    btn.addEventListener("click", function () {
      const qtyElem = this.parentElement.querySelector(".qty");
      const currentQty = parseInt(qtyElem.textContent);
      if (currentQty > 1) {
        qtyElem.textContent = currentQty - 1;
        updateTotal();
      }
    });
  });

  document.querySelectorAll(".delete").forEach(btn => {
    btn.addEventListener("click", function () {
      const item = this.closest(".cart-item");
      item.remove();
      updateTotal();
    });
  });

  document.querySelectorAll(".like").forEach(btn => {
    btn.addEventListener("click", function () {
      this.classList.toggle("liked");
    });
  });

  updateTotal();
});
