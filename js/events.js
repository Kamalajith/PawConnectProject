const events = [
    "🐾 Free Vaccination Camp – Feb 20",
    "🐾 Dog Walk Meetup – Feb 25",
    "🐾 Pet Adoption Drive – March 5"
];

window.onload = () => {
    const list = document.getElementById("eventList");
    events.forEach(e => {
        const li = document.createElement("li");
        li.innerText = e;
        list.appendChild(li);
    });
};
