const btn = document.getElementById("messageBtn");
const popup = document.getElementById("popup");

btn.addEventListener("click", () => {
    popup.style.display = "block";

    setTimeout(() => {
        popup.style.display = "none";
    }, 5000);
});