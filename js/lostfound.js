// lostfound.js

// Load reports from localStorage on page load
document.addEventListener("DOMContentLoaded", () => {
    const savedReports = JSON.parse(localStorage.getItem("lostPetReports")) || [];
    const lostList = document.getElementById("lostList");
    lostList.innerHTML = ""; // clear placeholder

    if (savedReports.length === 0) {
        lostList.innerHTML = "<li>No reports yet. Be the first to help!</li>";
    } else {
        savedReports.forEach(report => {
            const li = document.createElement("li");
            li.innerText = `🐾 ${report.name} – Last seen at ${report.location}`;
            lostList.appendChild(li);
        });
    }
});

function reportPet(event) {
    event.preventDefault(); // Prevent page reload

    const name = document.getElementById("petName").value.trim();
    const location = document.getElementById("petLocation").value.trim();

    if (!name || !location) {
        alert("Please fill all details");
        return;
    }

    const li = document.createElement("li");
    li.innerText = `🐾 ${name} – Last seen at ${location}`;
    const lostList = document.getElementById("lostList");

    // Remove placeholder if exists
    if (lostList.children.length === 1 && lostList.children[0].innerText.includes("No reports yet")) {
        lostList.innerHTML = "";
    }

    lostList.appendChild(li);

    // Save to localStorage
    const savedReports = JSON.parse(localStorage.getItem("lostPetReports")) || [];
    savedReports.push({ name, location });
    localStorage.setItem("lostPetReports", JSON.stringify(savedReports));

    // Clear input fields
    document.getElementById("petName").value = "";
    document.getElementById("petLocation").value = "";

    // Scroll to latest report
    li.scrollIntoView({ behavior: "smooth" });
}
