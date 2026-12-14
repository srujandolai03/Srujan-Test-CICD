const themeButton = document.getElementById("theme-button");
const countButton = document.getElementById("count-button");
let count = 0;

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

countButton.addEventListener("click", () => {
  count += 1;
  countButton.textContent = `Clicked ${count} ${count === 1 ? "time" : "times"}`;
});
