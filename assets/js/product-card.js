const quantityOutput = document.querySelector(".number");
const cartCount = document.querySelector(".cart-item");
const message = document.querySelector(".message");
const addToCartButton = document.querySelector("#btn");

let quantity = 1;
let totalItems = 0;
let messageTimeout;

document.querySelector('[data-action="increase"]').addEventListener("click", () => {
  quantity += 1;
  quantityOutput.value = quantity;
});

document.querySelector('[data-action="decrease"]').addEventListener("click", () => {
  quantity = Math.max(1, quantity - 1);
  quantityOutput.value = quantity;
});

addToCartButton.addEventListener("click", () => {
  totalItems += quantity;
  cartCount.textContent = totalItems;
  cartCount.classList.add("cart-item-active");
  message.textContent =
    quantity === 1
      ? "Added 1 item to your cart."
      : `Added ${quantity} items to your cart.`;
  message.classList.add("message-active");

  window.clearTimeout(messageTimeout);
  messageTimeout = window.setTimeout(() => {
    message.classList.remove("message-active");
  }, 2000);
});
