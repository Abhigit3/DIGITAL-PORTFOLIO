// Simple dark mode toggle
const body = document.body;
const btn = document.createElement("button");
btn.innerText = "Toggle Dark Mode";
btn.style.position = "fixed";
btn.style.bottom = "10px";
btn.style.right = "10px";
document.body.appendChild(btn);

btn.addEventListener("click", () => {
  body.classList.toggle("dark");
});
