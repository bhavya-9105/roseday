const petals = document.querySelectorAll(".petal");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const close = document.getElementById("close");

petals.forEach(petal => {
  petal.addEventListener("pointerdown", () => {
    modal.style.display = "block";
    modalImg.src = petal.dataset.img;

    // FORCE SIZE (this is the key)
    modalImg.style.maxWidth = "85vw";
    modalImg.style.maxHeight = "70vh";
    modalImg.style.width = "auto";
    modalImg.style.height = "auto";
    modalImg.style.objectFit = "contain";
    modalImg.style.margin = "10vh auto";
    modalImg.style.display = "block";
  });
});

close.onclick = () => {
  modal.style.display = "none";
};
