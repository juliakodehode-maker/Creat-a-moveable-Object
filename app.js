const box = document.getElementById("box");
const step = 50; // Hvor mye boksen flyttes per tastetrykk

// Flytting med piltaster
document.addEventListener("keydown", function (event) {

  let top = box.offsetTop;  // default box position top
  let left = box.offsetLeft; // default box position left

  if (event.key === "ArrowUp") { // Key up minus 50px to top
    top -= step;
  }
  if (event.key === "ArrowDown") { // Key down pluss 50px down
    top += step;
  }
  if (event.key === "ArrowLeft") { // Key up minus 50px  left
    left -= step;
  }
  if (event.key === "ArrowRight") { // Key right pluss 50px  right
    left += step;
  }

  moveBox(left, top);
});

// Flytting ved museklikk
document.addEventListener("click", function (event) {
  let x = event.clientX - box.offsetWidth / 2;
  let y = event.clientY - box.offsetHeight / 2;

  moveBox(x, y);
});

// Funksjon som sørger for at boksen holder seg innenfor skjermen
function moveBox(x, y) {
  const maxX = window.innerWidth - box.offsetWidth;
  const maxY = window.innerHeight - box.offsetHeight;

  if (x < 0) x = 0;
  if (y < 0) y = 0;
  if (x > maxX) x = maxX;
  if (y > maxY) y = maxY;

  box.style.left = x + "px";
  box.style.top = y + "px";
}
