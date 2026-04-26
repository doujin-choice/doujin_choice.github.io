const ageGate = document.getElementById("age-gate");
const enterBtn = document.getElementById("enter-btn");

if (localStorage.getItem("ageVerified") === "true" && ageGate) {
  ageGate.classList.add("hidden");
}

if (enterBtn) {
  enterBtn.addEventListener("click", () => {
    localStorage.setItem("ageVerified", "true");
    ageGate.classList.add("hidden");
  });
}
