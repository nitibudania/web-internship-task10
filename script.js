const button = document.getElementById("getQuoteBtn");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const loading = document.getElementById("loading");
const errorMsg = document.getElementById("errorMsg");

// Button click event
button.addEventListener("click", fetchQuote);

// Fetch quote from public API
function fetchQuote() {
    // Reset UI
    loading.classList.remove("hidden");
    errorMsg.textContent = "";
    quoteText.textContent = "";
    quoteAuthor.textContent = "";

    // ZenQuotes public API (no API key required)
    fetch("https://zenquotes.io/api/random")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network error");
            }
            return response.json();
        })
        .then(data => {
            // API returns an array
            quoteText.textContent = `"${data[0].q}"`;
            quoteAuthor.textContent = `— ${data[0].a}`;
        })
        .catch(error => {
            errorMsg.textContent = "Something went wrong. Please try again.";
            console.error("Fetch error:", error);
        })
        .finally(() => {
            loading.classList.add("hidden");
        });
}
