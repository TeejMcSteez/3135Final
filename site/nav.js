const btn = document.getElementById("hamburger-button");
const content = document.getElementById("hamburger-content");

btn.addEventListener("click", (e) => {
  e.preventDefault();
  const isHidden = getComputedStyle(content).display === "none";
  content.style.display = isHidden ? "block" : "none";
  if (isHidden) {
    content.style.position = "absolute";
    content.style.right = "0";
  }
});
