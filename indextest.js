const groups = document.querySelectorAll(".group");
let currentGroupIndex = 0;

groups[0].classList.add("active");

document.addEventListener("click", () => {

  if (currentGroupIndex === groups.length - 1) return;

  groups[currentGroupIndex].classList.remove("active");

  currentGroupIndex++;

  groups[currentGroupIndex].classList.add("active");

});

function saveText() {
    const text = document.querySelector(".mytext").value;

    localStorage.setItem("userPost", text || "");

    window.location.href = "feed.html";
}

window.addEventListener("DOMContentLoaded", () => {
    const output = document.getElementById("output");
    const savedText = localStorage.getItem("userPost");

    if (savedText && savedText.trim() !== "") {
        output.innerText = savedText;
    } else {
        output.innerText = "Nothing posted yet.";
    }
});