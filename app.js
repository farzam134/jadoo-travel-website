const openBtn = document.getElementById("open");
const closeBtn = document.getElementById("close");
const sidebar = document.getElementById("sidebar");

openBtn.addEventListener("click", () => {
    sidebar.style.left = "0";
});

closeBtn.addEventListener("click", () => {
    sidebar.style.left = "-250px";
});