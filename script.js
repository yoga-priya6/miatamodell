// -------------------------------
// Real Time Currency Converter
// -------------------------------

let currentRates = {};
let currentCurrency = "GBP";

// Fetch live exchange rates (base GBP)
async function fetchRates() {
    try {
        const response = await fetch("https://api.exchangerate-api.com/v4/latest/GBP");
        const data = await response.json();
        return data.rates;
    } catch (error) {
        console.log("Error fetching rates:", error);
        return {}; // fallback
    }
}

// Load rates when page loads + set default flag
document.addEventListener("DOMContentLoaded", async () => {
    currentRates = await fetchRates();
    setDefaultFlag(); // show UK flag & GBP default
});

// Show UK flag initially
function setDefaultFlag() {
    const flagImg = document.getElementById("selected-flag");
    flagImg.src = "https://flagcdn.com/24x18/gb.png";
    flagImg.style.display = "inline";
}

// Toggle dropdown visibility
function toggleDropdown() {
    const dropdown = document.getElementById("countryDropdown");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
}

// Convert and update values based on selected currency
async function changeCurrency(currencyCode, flagCode) {
    const symbols = { GBP: "£", INR: "₹", USD: "$", AUD: "$", CAD: "C$", EUR: "€" };

    if (!currentRates[currencyCode]) {
        alert("Current rates unavailable for selected region.");
        return;
    }

    const symbol = symbols[currencyCode];
    const rate = currentRates[currencyCode];

    // Update all fee values
    document.querySelectorAll("td[data-fee]").forEach(cell => {
        const base = Number(cell.dataset.fee);
        const convertedAmount = base * rate;
        cell.textContent = symbol + Math.round(convertedAmount).toLocaleString();
    });

    // Update flag display
    const flagImg = document.getElementById("selected-flag");
    flagImg.src = `https://flagcdn.com/24x18/${flagCode}.png`;
    flagImg.style.display = "inline";

    // Close dropdown after selection
    document.getElementById("countryDropdown").style.display = "none";

    currentCurrency = currencyCode;
    console.log("Currency changed to:", currentCurrency);
}
