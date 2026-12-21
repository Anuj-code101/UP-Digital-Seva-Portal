
function searchServices() {
    const input = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const cards = document.querySelectorAll(".service-card");
    let count = 0;

    cards.forEach(card => {
        const match = card.innerText.toLowerCase().includes(input);

        card.style.display = match ? "flex" : "none";

        if (match) count++;
    });

    document.getElementById("noResult").style.display =
        count === 0 ? "block" : "none";
}

document.getElementById("searchInput").addEventListener("input", searchServices);

function updateLiveClock() {
    const now = new Date();

    document.getElementById("liveTime").textContent =
        now.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata"
        });

    document.getElementById("liveDate").textContent =
        now.toLocaleDateString("hi-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Asia/Kolkata"
        });
}

updateLiveClock();
setInterval(updateLiveClock, 1000);
