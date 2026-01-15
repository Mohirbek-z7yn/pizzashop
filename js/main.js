const burger = document.querySelector(".burger");
const menu = document.querySelector(".header_inner_center_list");

burger.addEventListener("click", () => {
    menu.classList.toggle("active");
});