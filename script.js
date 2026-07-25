// APPROACH: Toggle visibility of the "moreInfo" div when button is clicked
const btn = document.getElementById("toggleBtn");
const moreInfo = document.getElementById("moreInfo");

btn.addEventListener("click", function() {
  if (moreInfo.style.display === "none") {
    moreInfo.style.display = "block";
    btn.textContent = "Show Less";
  } else {
    moreInfo.style.display = "none";
    btn.textContent = "Show More About Me";
  }
});