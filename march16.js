function saveText() {
    const text = document.querySelector(".mytext").value;

    localStorage.setItem("userPost", text || "");

    window.location.href = "march16.html";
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