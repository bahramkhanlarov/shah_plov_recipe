function scrollToIngredients() {
    document.getElementById("ingredients").scrollIntoView({
        behavior: "smooth"
    });
}

const tipsBtn = document.getElementById("tipsBtn");
const tipsBox = document.getElementById("tipsBox");

tipsBtn.addEventListener("click", () => {
    tipsBox.classList.toggle("hidden");
    tipsBtn.textContent = tipsBox.classList.contains("hidden")
        ? "Show Cooking Tips"
        : "Hide Cooking Tips";
});
