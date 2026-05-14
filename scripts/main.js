const modal = document.querySelector("[data-modal]");
const openButton = document.querySelector("[data-open-modal]");
const closeButtons = document.querySelectorAll("[data-close-modal]");
const firstInput = document.querySelector("#name");

function openModal() {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  window.setTimeout(() => firstInput.focus(), 0);
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  openButton.focus();
}

openButton.addEventListener("click", openModal);

closeButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});
