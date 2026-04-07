const btn = document.getElementById("btn");

btn.addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");
    document.body.classList.toggle("light-theme");
});