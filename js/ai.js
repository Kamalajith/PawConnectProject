// ai.js

document.addEventListener("DOMContentLoaded", () => {
    const savedHistory = JSON.parse(localStorage.getItem("aiQuestions")) || [
        "My cat is sneezing a lot, what should I do?",
        "How often should I feed my puppy?",
        "My dog seems lethargic, should I be worried?"
    ];

    updateHistory(savedHistory);
});

function getAIResponse() {
    const questionInput = document.getElementById("aiQuestion");
    const q = questionInput.value.trim();
    if (!q) return;

    // Show AI response
    document.getElementById("aiResponse").innerText =
        "🤖 This is general pet-care advice. If symptoms persist, please consult a certified veterinarian.";

    // Save to localStorage
    const savedHistory = JSON.parse(localStorage.getItem("aiQuestions")) || [];
    savedHistory.push(q);
    localStorage.setItem("aiQuestions", JSON.stringify(savedHistory));

    // Update history
    updateHistory(savedHistory);

    // Clear input
    questionInput.value = "";
}

// Helper function to render question history
function updateHistory(historyArray) {
    let historyList = document.getElementById("aiHistory");
    if (!historyList) {
        historyList = document.createElement("ul");
        historyList.id = "aiHistory";
        document.getElementById("aiResponse").appendChild(historyList);
    }

    historyList.innerHTML = "";

    historyArray.forEach(q => {
        const li = document.createElement("li");
        li.innerText = `💬 ${q}`;
        historyList.appendChild(li);
    });
}
